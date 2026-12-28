/**
 * The exam pages' client code: mounts the shared exam, stores results for certificates, and, when
 * signing is set up (src/data/cert-keys.json), lets the admin api choose the questions, mark the
 * exam and sign the certificate (msdevbuild-admin/api/src/certs.js).
 */
import { mountExam, type ExamOptions, type SignedExam } from '@msdevbuild/config/exam';
import { signingOn, readJws, getSigned } from '../signed-cert';
import { saveBadge } from '../badge-file';
import { update, XP } from './progress';
import { pushToPublicProfile } from './achievements';
import { issueCert, saveCert, badgeSvg, downloadPng, type Cert } from './certificate';
import type { ExamAttempt } from './progress';

const API = import.meta.env.PUBLIC_CERT_API || 'https://admin.msdevbuild.com/api/certs';

/** Throws when the server cannot be reached; { ok: false, reason } is the server's own answer. */
async function api(action: string, body: object) {
  const idToken = await window.msdbAccount?.idToken();
  if (!idToken) return { ok: false, reason: 'signin' };
  // text/plain: no preflight. The first call after a quiet hour can take a while.
  const r = await fetch(`${API}/${action}`, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ idToken, ...body }), signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`certs ${r.status}`);
  return r.json();
}

const signed: SignedExam = {
  start: async (course) => {
    const r = await api('start', { course });
    return r.ok ? { session: r.session, qs: r.qs } : { reason: r.reason };
  },
  submit: async (session, answers) => {
    for (let n = 0; ; n++) {
      try {
        const r = await api('submit', { session, answers });
        if (r.ok) return { pct: r.pct, passed: r.passed };
        if (r.reason !== 'server' || n === 2) return null;
      } catch { if (n === 2) return null; }
      await new Promise((ok) => setTimeout(ok, 1500 * (n + 1)));
    }
  },
};

export function startExam(options: Pick<ExamOptions, 'highlight'> = {}) {
  mountExam({
    ...options,
    ...(signingOn ? { signed } : {}),
    // Certification results feed the course certificate (certificate.ts).
    onResult: ({ course, certifies, result }) => {
      if (!certifies) return;
      update((p) => {
        const firstPass = result.passed && !(p.exams[course] ?? []).some((a) => a.passed);
        (p.exams[course] ??= []).push({ score: result.score, total: result.max, pct: result.pct, passed: result.passed, secs: result.secs, at: result.at, ...(result.session ? { session: result.session } : {}) });
        if (firstPass) p.xp += XP.examPass;
      });
      if (result.passed) void pushToPublicProfile();
    },
  });
}

/**
 * The certificate for a passed attempt: signed by the server when it marked that attempt, otherwise
 * made here. A signed one that cannot be fetched right now returns null with a message in the form,
 * never an unsigned certificate in its place.
 */
export async function claimCert(form: HTMLFormElement, name: string, course: { slug: string; code: string; title: string }, a: ExamAttempt): Promise<Cert | null> {
  if (!a.session) return issueCert(name, course, a);
  const say = (t: string) => {
    let p = form.parentElement!.querySelector<HTMLElement>('[data-claim-msg]');
    if (!p) { p = document.createElement('p'); p.dataset.claimMsg = ''; p.className = 'mt-3 font-semibold'; p.setAttribute('role', 'status'); form.after(p); }
    p.textContent = t;
  };
  const btn = form.querySelector('button')!;
  btn.disabled = true;
  say('Signing your certificate…');
  try {
    const r = await api('issue', { session: a.session, name });
    if (!r.ok) {
      say(r.reason === 'name' ? 'Type your full name, at least 2 letters.' : r.reason === 'signin' ? 'Sign in with the account you used for the exam, then try again.' : 'The certificate could not be signed. Try again in a moment.');
      return null;
    }
    const { cert: c, valid } = await readJws(r.jws);
    if (!valid) { say('The signature did not match, so no certificate was made. Contact MSDEVBUILD support.'); return null; }
    say('');
    return saveCert({ name: c.name, id: c.id, course: course.slug, code: course.code, title: course.title, percent: c.pct, date: c.date, signed: true });
  } catch {
    say('The signing server could not be reached. Your pass is saved: try again in a moment.');
    return null;
  } finally { btn.disabled = false; }
}

/** The badge picture; for a signed certificate, with the signature inside (Open Badges 3.0). */
export async function downloadBadge(btn: HTMLElement, c: Cert) {
  if (!c.signed) return downloadPng(badgeSvg(c), `${c.code}-badge.png`, 600, 600);
  const label = btn.textContent;
  try {
    const s = await getSigned(c.id);
    if (!s?.valid || s.revoked) throw new Error('not signed');
    await saveBadge(c.course, c.id, s.jws);
  } catch { btn.textContent = 'Not loaded, try again'; setTimeout(() => { btn.textContent = label; }, 2500); }
}
