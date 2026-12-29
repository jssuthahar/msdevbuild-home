/**
 * Profile badges: earned from what is on the public profile, so anyone can see why
 * a badge was given (a certificate link, a score, a skill list). Shown on /u/{name},
 * on its share image, in the LinkedIn post text and in the Person schema (award).
 *
 * Badges never claim more than the data shows: course badges need an achievement
 * with a link, experience badges need dated roles.
 */
import type { PublicProfile } from './public-profile';
import { parseAchievements, parseRoles, parseSkills, strength, areaOf, careerYears, achievementPct, SITE_URL, type Achievement } from './pro';

export type Tier = 'gold' | 'silver' | 'bronze' | 'blue';
/** Where a badge belongs: the filter tabs on the profile. The blog keeps no per-member activity, so it has no badges. */
export type BadgeArea = 'courses' | 'python' | 'system-design' | 'ai' | 'security' | 'azure' | 'community';
export const BADGE_AREAS: Record<BadgeArea, string> = {
  courses: 'Courses', python: 'Python', 'system-design': 'System Design', ai: 'AI', security: 'Security', azure: 'Azure', community: 'Community',
};
export interface Badge {
  id: string;
  area: BadgeArea;
  /** YYYY-MM-DD of the result that earned it. Left out when the data holds no date (profile badges). */
  date?: string;
  label: string;
  /** A short glyph drawn inside the medal (plain text, also used in the share image). */
  glyph: string;
  tier: Tier;
  /** Why it was earned ("Holds 2 MSDEVBUILD certificates"). */
  why: string;
  /** How to earn it, shown to the owner while it is locked. */
  how: string;
  earned: boolean;
  /** Where the owner goes to earn it. */
  href: string;
}

const AZ = 'https://azure.msdevbuild.com/';
const PY = '/python/';

export function badges(p: PublicProfile): Badge[] {
  const ach = parseAchievements(p.achievements);
  const roles = parseRoles(p.experience);
  const skills = parseSkills(p.skills);
  const certs = ach.filter((a) => a.kind === 'cert');
  const passes = ach.filter((a) => a.kind !== 'learning');
  const best = Math.max(0, ...passes.map((a) => achievementPct(a) ?? 0));
  const inArea = (area: string) => passes.filter((a) => areaOf(a) === area);
  const azure = inArea('azure');
  const py = inArea('python');
  const sd = inArea('system-design');
  const ai = inArea('ai');
  const sec = inArea('security');
  const codes = (l: Achievement[]) => [...new Set(l.map((a) => a.code))].join(', ');
  /** The first result that earned the badge; `nth` when it takes more than one. */
  const when = (l: Achievement[], nth = 1) => l.map((a) => a.date).filter(Boolean).sort()[nth - 1];
  const perCourse = [...new Set(ach.map((a) => a.exam))].map((e) => ({ date: when(ach.filter((a) => a.exam === e)) ?? '' }) as Achievement);
  const finished = ach.filter((a) => a.kind === 'learning' && a.title.startsWith('Completed'));
  const studying = new Set(ach.map((a) => a.exam)).size;
  const years = careerYears(roles);
  const s = strength(p).score;
  const mentor = /mentor/i.test(p.openTo ?? '') && !/finding a mentor/i.test(p.openTo ?? '');
  const n = (k: number, one: string, many = `${one}s`) => `${k} ${k === 1 ? one : many}`;

  return [
    { id: 'certified', area: 'courses', date: when(certs), label: 'Certified', glyph: 'CERT', tier: 'gold', earned: certs.length > 0,
      why: `Holds ${n(certs.length, 'MSDEVBUILD certificate')} with a verifiable link`, how: 'Earn a certificate in any MSDEVBUILD course', href: PY },
    { id: 'ace', area: 'courses', date: when(passes.filter((a) => (achievementPct(a) ?? 0) >= 90)), label: 'Exam ace', glyph: '90+', tier: 'gold', earned: best >= 90,
      why: `Scored ${best}% on an MSDEVBUILD exam`, how: 'Score 90% or more on a final or full mock exam', href: AZ },
    { id: 'azure', area: 'azure', date: when(azure), label: 'Azure ready', glyph: 'AZ', tier: 'blue', earned: azure.length > 0,
      why: `Passed ${codes(azure)} on Azure`, how: 'Pass a full mock exam on Azure', href: AZ },
    { id: 'python', area: 'python', date: when(py), label: 'Pythonista', glyph: 'PY', tier: 'blue', earned: py.length > 0,
      why: `Passed ${codes(py)} on Python`, how: 'Pass the PY-101 final exam on Python', href: PY },
    { id: 'architect', area: 'system-design', date: when(sd), label: 'System designer', glyph: 'SD', tier: 'blue', earned: sd.length > 0,
      why: `Passed ${codes(sd)} in System Design`, how: 'Pass the final exam of any System Design course', href: '/system-design/' },
    { id: 'ai', area: 'ai', date: when(ai), label: 'AI optimizer', glyph: 'AI', tier: 'blue', earned: ai.length > 0,
      why: `Passed ${codes(ai)} in AI`, how: 'Pass the AIC-101 AI cost optimization exam', href: '/ai/cost-optimization/' },
    { id: 'defender', area: 'security', date: when(sec), label: 'Cyber defender', glyph: 'SEC', tier: 'blue', earned: sec.length > 0,
      why: `Passed ${codes(sec)} in Security`, how: 'Pass the SEC-101 Spot and stop cyber attacks exam', href: '/security/spot-and-stop-cyber-attacks/' },
    { id: 'finisher', area: 'courses', date: when(finished), label: 'Course finisher', glyph: '100%', tier: 'silver', earned: finished.length > 0,
      why: `Completed every lesson of ${codes(finished)}`, how: 'Finish every lesson in a course', href: PY },
    { id: 'learner', area: 'courses', date: when(perCourse, 2), label: 'Lifelong learner', glyph: 'LRN', tier: 'silver', earned: studying >= 2,
      why: `Learning across ${n(studying, 'course')} on MSDEVBUILD`, how: 'Study two or more courses', href: PY },
    { id: 'veteran', area: 'community', label: years >= 10 ? 'Industry veteran' : 'Seasoned pro', glyph: `${years >= 10 ? 10 : 5}+`, tier: years >= 10 ? 'gold' : 'silver', earned: years >= 5,
      why: `${years} years of experience`, how: 'Add dated roles covering 5+ years', href: '/profile/#experience' },
    { id: 'versatile', area: 'community', label: 'Versatile', glyph: 'SKL', tier: 'bronze', earned: skills.length >= 8,
      why: `${skills.length} skills listed`, how: 'List 8 or more skills', href: '/profile/#skills' },
    { id: 'mentor', area: 'community', label: 'Mentor', glyph: 'MNT', tier: 'bronze', earned: mentor,
      why: 'Open to mentoring others', how: 'Add "Mentoring" to Open to', href: '/profile/#intro' },
    { id: 'allstar', area: 'community', label: 'All-star profile', glyph: '★', tier: 'gold', earned: s === 100,
      why: 'Every profile section complete', how: 'Complete every section of your profile', href: '/profile/' },
  ];
}

export const badgePath = (username: string, id: string) => `/u/${username}/badge/${id}/`;
export const badgeUrl = (username: string, id: string) => `${SITE_URL}${badgePath(username, id)}`;
export const earnedBadges = (p: PublicProfile) => badges(p).filter((b) => b.earned);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** One medal as inline SVG markup (HTML page and the share image use the same drawing). */
export function medalSvg(b: Pick<Badge, 'glyph' | 'tier'>, size = 64) {
  const C: Record<Tier, [string, string, string]> = {
    gold: ['#fde68a', '#d97706', '#92400e'], silver: ['#f1f5f9', '#94a3b8', '#334155'],
    bronze: ['#fed7aa', '#c2410c', '#7c2d12'], blue: ['#bae6fd', '#0078d4', '#0c3d6e'],
  };
  const [hi, mid, ink] = C[b.tier];
  const id = `m${b.tier}`;
  const fs = b.glyph.length >= 4 ? 13 : b.glyph.length === 3 ? 15 : 19;
  return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>`
    + `<path d="M32 2l7.5 5.2 9-.6 3.4 8.4 7.7 4.7-1.6 8.9 4 8.1-6.3 6.5-.9 9-8.8 2.2-5.4 7.3L32 58l-8.6 3.3-5.4-7.3-8.8-2.2-.9-9L2 36.3l4-8.1-1.6-8.9 7.7-4.7 3.4-8.4 9 .6z" fill="url(#${id})"/>`
    + `<circle cx="32" cy="32" r="19" fill="none" stroke="${ink}" stroke-opacity=".35" stroke-width="1.5"/>`
    + `<text x="32" y="${32 + fs * 0.36}" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-weight="800" font-size="${fs}" fill="${ink}">${esc(b.glyph)}</text></svg>`;
}
