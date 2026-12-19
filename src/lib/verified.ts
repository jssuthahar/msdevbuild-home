/**
 * "Verified by MSDEVBUILD results": the one rule for it, and the words that explain it.
 * Nobody is verified by hand, and it cannot be bought. It is about learning results: not an
 * identity check, and not a check of jobs, skills or other providers' certificates.
 */
import type { PublicProfile } from './public-profile';
import { achievementPct, parseAchievements } from './pro';
import { memberProgress } from './member-progress';

/** What earned it, in words; empty = not verified. */
export function verifiedBy(p: PublicProfile): string[] {
  const certs = parseAchievements(p.achievements).filter((a) => a.kind === 'cert');
  const done = memberProgress(p).tracks.filter((t) => t.completed === t.total);
  return [
    ...certs.map((a) => `Earned the ${a.code} certificate${achievementPct(a) !== null ? ` with ${achievementPct(a)}%` : ''}`),
    ...done.map((t) => `Completed all ${t.total} lessons of ${t.code}`),
  ];
}
export const VERIFIED_HOW = ['Pass the final exam of any MSDEVBUILD course and claim the certificate', 'Or complete every lesson of a course'];
export const VERIFIED_MEANS = 'It shows learning results from MSDEVBUILD. It is not an identity check, and jobs, skills and other certificates are added by the member.';
/** The started course that is closest to done, for "how far am I". */
export function verifiedNext(p: PublicProfile): { text: string; href: string } {
  const t = memberProgress(p).tracks.sort((a, b) => (a.total - a.completed) - (b.total - b.completed))[0];
  return t ? { text: `Continue ${t.code}: ${t.total - t.completed} lesson${t.total - t.completed === 1 ? '' : 's'} left`, href: t.url } : { text: 'Choose a free course', href: '/courses/' };
}
