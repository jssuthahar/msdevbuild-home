/**
 * Python course → the shared learning-screen shape (@msdevbuild/config/learn),
 * the same sidebar, lesson shell, learner card and curriculum Azure Academy uses.
 */
import type { LearnCourse, LearnItem } from '@msdevbuild/config/learn';
import { courseLessons, plain, type PyCourse } from '../../data/python';

export function pyLearnCourse(c: PyCourse): LearnCourse {
  const lessons = courseLessons(c);
  const x = `/python/${c.slug}`;
  return {
    code: c.code,
    title: `${c.code} Python Tutorial`,
    href: `${x}/`,
    progressHref: `${x}/learn/`,
    learner: { icon: '🥚', name: 'Python Hatchling' },
    toolsTitle: 'Practice & exam',
    toolsMeta: 'Game lab, practice exam',
    final: { href: c.exam ? `/python/exam/${c.slug}/` : `${x}/learn/`, label: c.exam ? 'Practice exam' : 'Dashboard' },
    tools: [
      { icon: '📊', label: 'Learning dashboard', href: `${x}/learn/` },
      { icon: '▶', label: 'Python playground', href: '/python/playground/' },
      ...c.labs.filter((l) => l.href && !l.href.includes('#')).map((l) => ({ icon: '🎮', label: l.title.replace(/^Game lab: /, ''), href: l.href! })),
      ...(c.exam ? [{ icon: '⏱', label: 'Practice exam', href: `/python/exam/${c.slug}/` }, { icon: '🏆', label: 'Certificate', href: '/python/certificate/' }] : []),
    ],
    sections: c.modules.map((m, i) => ({
      id: m.id,
      badge: String(i + 1),
      title: m.title,
      heading: `Module ${i + 1}: ${m.title}`,
      items: lessons.filter((r) => r.module.id === m.id).map((r): LearnItem => ({
        key: `${c.slug}/${r.lesson.slug}`,
        title: r.lesson.title,
        href: r.href,
        desc: plain(r.lesson.answer.split(/(?<=\.)\s/)[0]),
        tags: [['🎬', 'Watch it come alive'], ['▶', 'Live code'], ['🎯', 'Challenge'], ['✅', `${r.lesson.quiz.length}-question quiz`]],
      })).concat(
        // Topics still being written: listed as "coming next", like Azure Academy's unwritten lessons.
        (m.outline ?? []).map((t, k): LearnItem => ({ key: `${c.slug}/next-${m.id}-${k}`, title: t })),
      ),
    })),
  };
}

/** The course menu that replaces the site menu inside a course (lessons, dashboard, exam). */
export function pyLearnChrome(c: PyCourse) {
  const x = `/python/${c.slug}/`;
  return {
    code: c.code,
    title: c.name,
    icon: c.icon,
    href: x,
    progressKey: c.slug,
    total: courseLessons(c).length,
    menu: [
      { icon: '🧭', label: 'Overview', href: `${x}learn/` },
      { icon: '📘', label: 'Lessons', items: [
        { icon: '🗂️', label: 'All lessons', href: `${x}learn/#curriculum`, desc: `${courseLessons(c).length} lessons in order, with your progress` },
        ...c.modules.map((m, i) => ({ icon: String(i + 1), label: m.title, href: `${x}learn/#${m.id}`, desc: `Module ${i + 1} · ${(m.lessons ?? m.outline ?? []).length} lessons` })),
      ] },
      { icon: '🎯', label: 'Practice', items: [
        { icon: '▶', label: 'Python playground', href: '/python/playground/', desc: 'Full editor: several files, numpy, pandas, charts' },
        ...(courseLessons(c).some((r) => r.lesson.slug === 'variables') ? [{ icon: '🎮', label: 'Lesson quest', href: `${x}variables/#quest`, desc: 'Watch, drag, predict and code (Variables)' }] : []),
        ...c.labs.filter((l) => l.href && !l.href.includes('#')).map((l) => ({ icon: '🎮', label: l.title.replace(/^Game lab: /, ''), href: l.href!, desc: l.text })),
      ] },
      ...(c.exam ? [{ icon: '⏱', label: 'Final exam', href: `/python/exam/${c.slug}/` }] : []),
      { icon: '📚', label: 'Resources', items: [
        { icon: '🏆', label: 'Certificate', href: '/python/certificate/', desc: `Pass the final exam, download a verifiable certificate` },
        { icon: '🐍', label: 'Official Python docs ↗', href: 'https://docs.python.org/3/', desc: 'Opens in a new tab, your lesson stays open' },
      ] },
    ],
    exit: { label: 'Exit to Python', href: '/python/' },
  };
}
