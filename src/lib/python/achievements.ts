/**
 * Python → MSDEVBUILD profile.
 *
 * Python progress and certificates live in this browser (progress.ts, certificate.ts),
 * on the same origin as /profile, so the profile reads them directly: no import step.
 *
 *   pythonAchievements()  what this browser has earned, as profile achievements
 *   mergeAchievements()   adds new ones, refreshes changed ones, skips ones the owner hid
 *   pushToPublicProfile() called after a pass or a new certificate: updates the owner's
 *                         public profile at once when they are signed in and published
 */
import { livePyCourses } from '../../data/python/courses';
import { SD_TRACKS } from '../../data/system-design/mobile/tracks';
import { parseExtra } from '../nimbus-extra';
import { load } from './progress';
import { bestPass, loadCert, certUrl, brandFor } from './certificate';
import { SITE_URL, serializeAchievements, parseAchievements, type Achievement, type AchievementKind } from '../pro';

const PY = `${SITE_URL}/python`;

export function pythonAchievements(): Achievement[] {
  const p = load();
  const out: Achievement[] = [];
  for (const c of livePyCourses) {
    const total = c.modules.reduce((n, m) => n + (m.lessons?.length ?? 0), 0);
    const cert = loadCert(c.slug);
    if (cert) {
      out.push({ kind: 'cert', exam: c.slug, code: c.code, id: cert.id, date: cert.date, title: `${c.code} ${c.name}: course certificate`, detail: `Final exam ${cert.percent}%`, url: certUrl(cert, SITE_URL) });
    } else {
      const pass = bestPass(c.slug);
      if (pass) out.push({ kind: 'mock', exam: c.slug, code: c.code, date: pass.at.slice(0, 10), title: `Passed the ${c.code} ${c.name} final exam`, detail: `${pass.pct}% · certificate ready to claim`, url: `${PY}/certificate/?course=${c.slug}` });
    }
    const done = Object.entries(p.lessons).filter(([k, v]) => k.startsWith(`${c.slug}/`) && v.done);
    if (!done.length) continue;
    const last = done.map(([, v]) => v.at ?? '').sort().pop() || new Date().toISOString();
    out.push({
      kind: 'learning', exam: c.slug, code: c.code, date: last.slice(0, 10),
      title: total && done.length >= total ? `Completed ${c.code}: ${c.name}` : `${c.code}: ${c.name}`,
      detail: total ? `${Math.min(done.length, total)} of ${total} lessons` : `${done.length} lessons`, url: `${PY}/${c.slug}/`,
    });
  }
  // Mobile System Design domains: same store, same certificate flow.
  for (const t of SD_TRACKS) {
    const home = `${SITE_URL}${t.base}`;
    const cert = loadCert(t.slug);
    if (cert) out.push({ kind: 'cert', exam: t.slug, code: t.code, id: cert.id, date: cert.date, title: `${t.code} ${t.name}: course certificate`, detail: `Final exam ${cert.percent}%`, url: certUrl(cert, SITE_URL) });
    else {
      const pass = bestPass(t.slug);
      if (pass) out.push({ kind: 'mock', exam: t.slug, code: t.code, date: pass.at.slice(0, 10), title: `Passed the ${t.code} final exam`, detail: `${pass.pct}% · certificate ready to claim`, url: `${SITE_URL}${brandFor(t.slug).path}` });
    }
    const done = Object.entries(p.lessons).filter(([k, v]) => k.startsWith(`${t.slug}/`) && v.done);
    if (!done.length) continue;
    const last = done.map(([, v]) => v.at ?? '').sort().pop() || new Date().toISOString();
    out.push({ kind: 'learning', exam: t.slug, code: t.code, date: last.slice(0, 10), title: done.length >= t.lessons ? `Completed ${t.code}: ${t.name}` : `${t.code}: ${t.name}`, detail: `${Math.min(done.length, t.lessons)} of ${t.lessons} lessons`, url: home });
  }
  return out;
}

export const achKey = (a: Pick<Achievement, 'kind' | 'exam'>) => `${a.kind}:${a.exam}`;
const RANK: Record<AchievementKind, number> = { cert: 0, mock: 1, learning: 2 };

/** Achievements the owner unticked in /profile, so a sync never adds them back. */
const HIDDEN = (uid: string) => `msdb-pro-hidden:${uid}`;
export function hiddenKeys(uid: string): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(HIDDEN(uid)) || '[]')); } catch { return new Set(); }
}
export function setHidden(uid: string, keys: Set<string>) {
  try { localStorage.setItem(HIDDEN(uid), JSON.stringify([...keys])); } catch { /* blocked */ }
}

/**
 * Fresh results win over stored ones with the same key; a passed exam gives way to its
 * certificate. Certificates first, then passes, then course progress, newest first.
 */
export function mergeAchievements(current: Achievement[], fresh: Achievement[], hidden: Set<string>): Achievement[] {
  const map = new Map(current.map((a) => [achKey(a), a]));
  const lessons = (a?: Achievement) => Number(a?.detail.match(/^\d+/)?.[0] ?? 0);
  for (const a of fresh) {
    if (hidden.has(achKey(a))) continue;
    const old = map.get(achKey(a));
    // Another device may know about fewer lessons: never lower the count.
    if (old && a.kind === 'learning' && lessons(old) > lessons(a)) continue;
    map.set(achKey(a), a);
  }
  for (const a of [...map.values()]) if (a.kind === 'cert') map.delete(achKey({ kind: 'mock', exam: a.exam }));
  return [...map.values()].sort((x, y) => RANK[x.kind] - RANK[y.kind] || y.date.localeCompare(x.date));
}

/** Update the signed-in owner's public profile with this browser's Python results. Quiet on failure. */
export async function pushToPublicProfile(): Promise<'updated' | 'same' | 'skipped'> {
  try {
    const a = window.msdbAccount;
    const u = a?.user();
    if (!u || !(await a?.idToken())) return 'skipped';
    const { getPublicByUid, publishPublic, bestStreak } = await import('../public-profile');
    const pub = await getPublicByUid(u.uid);
    if (!pub) return 'skipped';
    const before = pub.achievements ?? '';
    const after = serializeAchievements(mergeAchievements(parseAchievements(before), pythonAchievements(), hiddenKeys(u.uid)));
    if (after === before && (parseExtra(pub.nimbus).hideStreak ? '' : bestStreak(pub.streak)) === (pub.streak ?? '')) return 'same';
    await publishPublic({ ...pub, achievements: after }, pub.username);
    return 'updated';
  } catch { return 'skipped'; }
}
