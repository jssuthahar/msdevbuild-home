/**
 * Learning progress for a public profile, worked out from its stored achievements.
 * Schema and rules: docs/profile-achievements.md.
 *
 * Nothing here is stored separately: lessons, exams and dates come from the public
 * `achievements` field, so the page never shows a number a visitor could not trace.
 */
import type { PublicProfile } from './public-profile';
import { parseAchievements, academyName, areaOf, type CourseArea } from './pro';
import { XP } from './python/progress';

export interface TrackProgress {
  id: string;
  code: string;
  title: string;
  area: CourseArea;
  areaName: string;
  completed: number;
  total: number;
  pct: number;
  /** YYYY-MM-DD, '' when unknown. */
  lastActivity: string;
  url: string;
  certified: boolean;
}
export interface MemberProgress {
  tracks: TrackProgress[];
  inProgress: number;
  completed: number;
  /** Lessons done across every started track, as a percentage. null = no track started. */
  overall: number | null;
  xp: number;
  level: { n: number; name: string; next: number | null };
}

const LEVELS: [number, string][] = [[0, 'Newcomer'], [60, 'Explorer'], [400, 'Builder'], [1200, 'Specialist'], [2400, 'Expert']];

export function memberProgress(p: PublicProfile): MemberProgress {
  const ach = parseAchievements(p.achievements);
  const tracks = ach.flatMap((a): TrackProgress[] => {
    const m = a.kind === 'learning' && a.detail.match(/^(\d+) of (\d+) lessons/);
    if (!m || !Number(m[2])) return [];
    const total = Number(m[2]);
    const completed = Math.min(Number(m[1]), total);
    const certified = ach.some((c) => c.kind === 'cert' && c.exam === a.exam);
    return [{
      id: a.exam, code: a.code, title: a.title.replace(/^(Completed )?[A-Z0-9-]+:\s*/, ''), area: areaOf(a), areaName: academyName(a),
      // Only 100% when every lesson is done: 119 of 120 must not round up to "complete".
      completed, total, pct: completed === total ? 100 : Math.min(99, Math.round((completed / total) * 100)),
      lastActivity: ach.filter((x) => x.exam === a.exam).map((x) => x.date).sort().pop() ?? '', url: a.url, certified,
    }];
  }).sort((x, y) => y.lastActivity.localeCompare(x.lastActivity));
  const done = tracks.reduce((n, t) => n + t.completed, 0);
  const all = tracks.reduce((n, t) => n + t.total, 0);
  const passed = new Set(ach.filter((a) => a.kind !== 'learning').map((a) => a.exam)).size;
  const xp = done * XP.lesson + passed * XP.examPass;
  const i = LEVELS.reduce((n, [min], j) => (xp >= min ? j : n), 0);
  return {
    tracks, inProgress: tracks.filter((t) => t.pct < 100).length, completed: tracks.filter((t) => t.pct === 100).length,
    overall: all ? (done === all ? 100 : Math.min(99, Math.round((done / all) * 100))) : null,
    xp, level: { n: i + 1, name: LEVELS[i][1], next: LEVELS[i + 1]?.[0] ?? null },
  };
}
