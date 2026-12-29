/**
 * Python progress, kept in this browser (localStorage). Works signed out,
 * like every MSDEVBUILD site. Every change fires a `pyprogress` event so the
 * sidebar ticks, course progress bars and the hub's "continue" card update live.
 */
const KEY = 'msdb:python:v1';

export interface ExamAttempt { score: number; total: number; pct: number; passed: boolean; secs: number; at: string; /** Marked by the server: its session, needed to sign the certificate. */ session?: string }
export interface Progress {
  lessons: Record<string, { quiz?: number; done?: boolean; challenge?: boolean; steps?: boolean; stars?: number; at?: string }>;
  exams: Record<string, ExamAttempt[]>;
  labs: Record<string, number>;
  xp: number;
  last?: { href: string; title: string };
  days: string[];
}

const empty = (): Progress => ({ lessons: {}, exams: {}, labs: {}, xp: 0, days: [] });

export function load(): Progress {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return empty();
  }
}

function save(p: Progress) {
  const today = new Date().toISOString().slice(0, 10);
  if (!p.days.includes(today)) p.days = [...p.days, today].slice(-60);
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* private mode: progress lasts for the page only */ }
  window.dispatchEvent(new CustomEvent('pyprogress', { detail: p }));
}

export function update(fn: (p: Progress) => void) {
  const p = load();
  fn(p);
  save(p);
  return p;
}

export const lessonKey = (course: string, slug: string) => `${course}/${slug}`;

/** Days in a row, ending today or yesterday, with any activity. */
export function streak(p: Progress) {
  const set = new Set(p.days);
  const d = new Date();
  if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/** The streak as stored on a public profile: "<days>@<last active day>". Empty below 2 days. */
export function streakValue(p: Progress) {
  const n = streak(p);
  const last = [...p.days].sort().pop();
  return n >= 2 && last ? `${n}@${last}` : '';
}
/** Days in a stored streak that is still running (last active today or yesterday, UTC), else 0. */
export function runningStreak(v = '', now = Date.now()) {
  const m = v.match(/^(\d{1,2})@(\d{4}-\d{2}-\d{2})$/);
  if (!m) return 0;
  const age = Math.floor(now / 864e5) - Date.parse(`${m[2]}T00:00:00Z`) / 864e5;
  return age <= 1 ? Number(m[1]) : 0;
}

export const XP = { lesson: 20, challenge: 30, examPass: 100, labLevel: 15 } as const;

/** Python levels, by XP. */
const LEVELS = [
  { xp: 0, icon: '🥚', name: 'Python Hatchling' },
  { xp: 60, icon: '🐍', name: 'Pythonista' },
  { xp: 180, icon: '⚡', name: 'Code Runner' },
  { xp: 360, icon: '🧠', name: 'Problem Solver' },
  { xp: 600, icon: '🏆', name: 'Python Pro' },
];
/** System Design levels: same XP thresholds (XP is shared across the site), design-themed names. */
const DESIGN_LEVELS = [
  { xp: 0, icon: '🧭', name: 'Design Explorer' },
  { xp: 60, icon: '📐', name: 'Sketcher' },
  { xp: 180, icon: '🧱', name: 'Builder' },
  { xp: 360, icon: '🏛️', name: 'System Designer' },
  { xp: 600, icon: '🏆', name: 'Architect' },
];
/** AI section levels: same XP thresholds, AI-themed names. */
const AI_LEVELS = [
  { xp: 0, icon: '🌱', name: 'AI Starter' },
  { xp: 60, icon: '🔢', name: 'Token Counter' },
  { xp: 180, icon: '🧮', name: 'Cost Tuner' },
  { xp: 360, icon: '📊', name: 'AI FinOps Builder' },
  { xp: 600, icon: '🏆', name: 'AI Cost Architect' },
];
/** Security section levels: same XP thresholds. */
const SECURITY_LEVELS = [
  { xp: 0, icon: '👀', name: 'Watcher' },
  { xp: 60, icon: '🔎', name: 'Scam Spotter' },
  { xp: 180, icon: '🧯', name: 'Attack Stopper' },
  { xp: 360, icon: '🛡️', name: 'Defender' },
  { xp: 600, icon: '🏆', name: 'Security Guardian' },
];
export type Track = 'python' | 'design' | 'ai' | 'security';
/** The track of the current page, from its path: /system-design/ → design, /ai/ → ai, /security/ → security, everything else Python. */
const trackFromPath = (): Track => {
  const p = typeof location !== 'undefined' ? location.pathname : '';
  return p.startsWith('/system-design/') ? 'design' : p.startsWith('/ai/') ? 'ai' : p.startsWith('/security/') ? 'security' : 'python';
};
export function levelFor(xp: number, track: Track = trackFromPath()) {
  const list = track === 'design' ? DESIGN_LEVELS : track === 'ai' ? AI_LEVELS : track === 'security' ? SECURITY_LEVELS : LEVELS;
  const i = list.reduce((n, l, j) => (xp >= l.xp ? j : n), 0);
  return { level: i + 1, icon: list[i].icon, name: list[i].name };
}
