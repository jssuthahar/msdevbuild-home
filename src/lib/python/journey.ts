/**
 * The learner's journey through Python Academy, for Ask Nimbus and the "Continue learning" cards.
 *
 *   Server:  journeyMap() in journey-map.ts: every live course → modules → lessons, as JSON for the page
 *   Client:  journeyState(map, p)    current course and module, progress, next lesson
 *            downloadReminder(...)   a daily calendar reminder (.ics), no account or server needed
 *            shareText(...)          native share sheet, or copy to the clipboard
 *
 * "Current course" is the course of the page you are on, otherwise the course of the last lesson
 * you opened, otherwise Python Core. Progress keys match lib/python/progress.ts (course/slug).
 */
import type { Progress } from './progress';

export interface JLesson { k: string; t: string; u: string }
export interface JModule { id: string; n: number; title: string; lessons: JLesson[] }
export interface JCourse { slug: string; code: string; name: string; icon: string; modules: JModule[] }

export interface JourneyState {
  course: JCourse;
  done: number;
  total: number;
  pct: number;
  /** Lesson to do next: the last one opened if unfinished, else the first unfinished one. */
  next: JLesson | null;
  /** Module of `next` (or of the last lesson when the course is finished). */
  module: JModule;
  moduleDone: number;
  started: boolean;
  lastTitle?: string;
}

const courseOf = (map: JCourse[], path: string) => map.find((c) => path.startsWith(`/python/${c.slug}/`));

export function journeyState(map: JCourse[], p: Progress, path = location.pathname): JourneyState | null {
  const course = courseOf(map, path) ?? (p.last ? courseOf(map, p.last.href) : undefined) ?? map[0];
  if (!course) return null;
  const isDone = (k: string) => !!p.lessons[k]?.done;
  const all = course.modules.flatMap((m) => m.lessons);
  const done = all.filter((l) => isDone(l.k)).length;
  const last = p.last ? all.find((l) => l.u === p.last!.href && !isDone(l.k)) : undefined;
  const next = last ?? all.find((l) => !isDone(l.k)) ?? null;
  const module = course.modules.find((m) => m.lessons.some((l) => l.u === (next ?? all[all.length - 1]).u)) ?? course.modules[0];
  const started = all.some((l) => p.lessons[l.k]) || (!!p.last && !!courseOf(map, p.last.href));
  return {
    course, done, total: all.length, pct: all.length ? Math.round((done * 100) / all.length) : 0,
    next, module, moduleDone: module.lessons.filter((l) => isDone(l.k)).length, started, lastTitle: p.last?.title,
  };
}

/** The module a lesson page belongs to, with each lesson's done state. */
export function moduleFor(map: JCourse[], path: string) {
  for (const c of map) for (const m of c.modules) if (m.lessons.some((l) => l.u === path)) return { course: c, module: m };
  return null;
}

/* ---------------- Reminders: a daily repeating calendar event the learner adds to their own calendar. */

const pad = (n: number) => String(n).padStart(2, '0');

export function reminderIcs(hour: number, s: JourneyState, origin = location.origin) {
  const d = new Date();
  if (d.getHours() >= hour) d.setDate(d.getDate() + 1);
  const day = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const url = `${origin}${s.next?.u ?? `/python/${s.course.slug}/learn/`}`;
  const esc = (t: string) => t.replace(/[\\;,]/g, (m) => `\\${m}`).replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MSDEVBUILD//Python Academy//EN', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:python-${s.course.slug}-${hour}@msdevbuild.com`,
    `DTSTAMP:${stamp}`,
    // Floating local time: the reminder follows the learner's own time zone.
    `DTSTART:${day}T${pad(hour)}0000`,
    'DURATION:PT20M',
    'RRULE:FREQ=DAILY',
    `SUMMARY:${esc(`🐍 ${s.course.code}: 20 minutes of Python`)}`,
    `DESCRIPTION:${esc(`Pick up where you left off${s.next ? `: ${s.next.t}` : ''}.\n${url}`)}`,
    `URL:${url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Time for Python', 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
}

export function downloadReminder(hour: number, s: JourneyState) {
  const blob = new Blob([reminderIcs(hour, s)], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `python-${s.course.slug}-reminder.ics`;
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

/* ---------------- Sharing */

export function shareMessage(s: JourneyState, origin = location.origin) {
  const url = `${origin}/python/${s.course.slug}/`;
  const text = s.started
    ? `I'm learning Python on MSDEVBUILD: ${s.course.code} ${s.course.name}, ${s.pct}% done (module ${s.module.n}: ${s.module.title}). Free, and every lesson runs real Python in the browser. Learn with me:`
    : `Learning Python free on MSDEVBUILD: ${s.course.code} ${s.course.name}. Every lesson runs real Python in the browser.`;
  return { title: `${s.course.code} ${s.course.name}`, text, url };
}

/** Native share sheet where there is one, otherwise copy to the clipboard. Resolves to what happened. */
export async function shareText(m: { title: string; text: string; url: string }): Promise<'shared' | 'copied' | 'failed'> {
  try {
    if (navigator.share) { await navigator.share(m); return 'shared'; }
  } catch (e) {
    if ((e as DOMException)?.name === 'AbortError') return 'failed';
  }
  try { await navigator.clipboard.writeText(`${m.text} ${m.url}`); return 'copied'; } catch { return 'failed'; }
}
