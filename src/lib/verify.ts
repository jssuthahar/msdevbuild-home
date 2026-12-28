/**
 * Checks behind /verify/?id=…&u=…: an MSDEVBUILD certificate.
 *
 * Signed certificates (the server marked the exam, src/lib/signed-cert.ts) are checked with the
 * public key: only these may be called "digitally signed". All others are looked up on the holder's
 * live public profile and compared with the check code made when it was issued (Python, System Design and AI:
 * src/lib/python/certificate.ts; Azure: that site's src/lib/certificate.ts, same method).
 *
 * What the second kind proves: the record exists now, nothing in it was edited, and the score is a
 * pass. The check code has no secret, so it is not a signature. Neither kind is a supervised exam.
 */
import { httpsOnly, parseAchievements, AZURE, SITE_URL, type Achievement } from './pro';
import { certFromUrl, fnv, type Cert } from './python/certificate';
import { getSigned } from './signed-cert';
import { getPublicByUid, getPublicByUsername, listPublicProfiles, USERNAME_RE, type PublicProfile } from './public-profile';

export const CERT_ID = /^MSDB-[A-Z0-9]{3,10}-[A-Z0-9]{7}$/;
/** What the page knows about a course. Names come from here, never from the link. */
export interface KnownCourse { code: string; name: string; area: string; href: string; learned: string[]; practice?: boolean }
export interface Check { ok: boolean; title: string; text: string }
/** p is null when the holder of a signed certificate has no public profile. jws: the signed record. */
export interface Verified { p: PublicProfile | null; jws?: string; course: KnownCourse; cert: Cert; checks: Check[]; ok: boolean; sameName: boolean }

/** The certificate inside its own link, when the link is one this site or Azure makes. */
function read(a: Achievement): { cert: Cert; valid: boolean; passed: boolean } | null {
  const raw = httpsOnly(a.url);
  if (!raw) return null;
  const u = new URL(raw);
  if (u.origin === SITE_URL) {
    const r = certFromUrl(u.search);
    return r && { cert: r.cert, valid: r.valid, passed: r.cert.percent >= 70 };
  }
  if (u.origin !== AZURE) return null;
  const q = u.searchParams;
  const name = q.get('n'), id = q.get('id'), date = q.get('d');
  if (!name || !id || !date) return null;
  const course = q.get('x') ?? 'az-900', percent = Number(q.get('p')), scaled = Number(q.get('s'));
  const sum = fnv(`msdevbuild-${course.replace(/-/g, '')}-ready|${name}|${id}|${percent}|${scaled}|${date}`);
  return { cert: { name, id, course, code: course.toUpperCase(), title: '', percent, date }, valid: q.get('c') === sum, passed: scaled >= 700 };
}

const words = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, '').split(/\s+/).filter(Boolean);
/** "Julian Wanjiru" and "Julian Wambui Wanjiru" are the same name; one shared word of several is not. */
export function namesMatch(a: string, b: string) {
  const [x, y] = [words(a), words(b)].sort((p, q) => p.length - q.length);
  return x.length > 0 && x.every((w) => y.includes(w));
}

export function checkCert(p: PublicProfile, id: string, courses: Record<string, KnownCourse>): Verified | null {
  const a = parseAchievements(p.achievements).find((x) => x.kind === 'cert' && x.id === id);
  if (!a) return null;
  const r = read(a);
  const course = courses[r?.cert.course ?? a.exam];
  if (!course) return null;
  const cert: Cert = { ...(r?.cert ?? { name: p.name, id, course: a.exam, percent: 0, date: a.date }), code: course.code, title: course.name };
  // The ID names the course too: MSDB-PY101-… belongs to PY-101 only.
  const intact = !!r && r.valid && r.cert.id === id && r.cert.date === a.date && r.cert.course === a.exam && id.split('-')[1] === course.code.replace(/-/g, '');
  // A score only counts when nothing around it was edited.
  const passed = intact && r!.passed;
  const checks: Check[] = [
    { ok: true, title: 'Record found', text: `This ID is on ${p.name}'s public MSDEVBUILD profile right now.` },
    { ok: intact, title: intact ? 'Details not changed' : 'Details do not match', text: intact ? 'Name, course, score, date and ID match the check code made when it was issued.' : 'The name, course, score, date or ID does not match the check code. Do not rely on this certificate.' },
    { ok: passed, title: passed ? 'Passing score' : 'Score not confirmed', text: passed ? `Final exam passed with ${cert.percent}%.` : intact ? 'The record holds no passing exam score.' : 'The score cannot be trusted when the details do not match.' },
  ];
  return { p, course, cert, checks, ok: checks.every((c) => c.ok), sameName: namesMatch(cert.name, p.name) };
}

async function checkSigned(id: string, courses: Record<string, KnownCourse>): Promise<Verified | null> {
  const s = await getSigned(id);
  if (!s) return null;
  const { cert: c, valid, revoked } = s;
  const course = courses[c.course] ?? { code: c.code, name: '', area: '', href: '/courses/', learned: [] };
  // The profile only adds a photo and links: without it the certificate is just as valid.
  const p = valid ? await getPublicByUid(c.uid).catch(() => null) : null;
  const checks: Check[] = [
    { ok: valid, title: valid ? 'Signature is valid' : 'Signature is not valid', text: valid ? 'Signed with the private key only MSDEVBUILD holds. Nothing in it changed since.' : 'This record was not signed by MSDEVBUILD, or it was changed. Do not rely on it.' },
    { ok: valid, title: valid ? 'Marked by the server' : 'Score not confirmed', text: valid ? `The MSDEVBUILD server chose the questions, kept the time and marked the exam: ${c.pct}%.` : 'The score cannot be trusted without a valid signature.' },
    { ok: !revoked, title: revoked ? 'Withdrawn' : 'Not withdrawn', text: revoked ? 'MSDEVBUILD has withdrawn this certificate.' : 'MSDEVBUILD has not withdrawn this certificate.' },
  ];
  return { p, jws: s.jws, course, checks, ok: checks.every((k) => k.ok), sameName: !p || namesMatch(c.name, p.name),
    cert: { name: c.name, id, course: c.course, code: course.code, title: course.name, percent: c.pct, date: c.date, signed: true } };
}

/** null = no public record has this ID. Throws when the records cannot be reached. */
export async function verify(id: string, username: string, courses: Record<string, KnownCourse>): Promise<Verified | null> {
  const signed = await checkSigned(id, courses);
  if (signed) return signed;
  if (USERNAME_RE.test(username)) {
    const p = await getPublicByUsername(username);
    const v = p && checkCert(p, id, courses);
    if (v) return v;
  }
  // Only the ID was typed, or the member changed username since.
  for (const p of await listPublicProfiles(2000, true)) { const v = checkCert(p, id, courses); if (v) return v; }
  return null;
}
