/**
 * Python course → the shared learning-screen shape (@msdevbuild/config/learn),
 * the same sidebar, lesson shell, learner card and curriculum Azure Academy uses.
 */
import type { LearnCourse } from '@msdevbuild/config/learn';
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
    final: { href: `/python/exam/${c.slug}/`, label: 'Practice exam' },
    tools: [
      { icon: '📊', label: 'Learning dashboard', href: `${x}/learn/` },
      ...c.labs.filter((l) => l.href && !l.href.includes('#')).map((l) => ({ icon: '🎮', label: l.title.replace(/^Game lab: /, ''), href: l.href! })),
      ...(c.exam ? [{ icon: '⏱', label: 'Practice exam', href: `/python/exam/${c.slug}/` }] : []),
    ],
    sections: c.modules.map((m, i) => ({
      id: m.id,
      badge: String(i + 1),
      title: m.title,
      heading: `Module ${i + 1}: ${m.title}`,
      items: lessons.filter((r) => r.module.id === m.id).map((r) => ({
        key: `${c.slug}/${r.lesson.slug}`,
        title: r.lesson.title,
        href: r.href,
        desc: plain(r.lesson.answer.split(/(?<=\.)\s/)[0]),
        tags: [['▶', 'Live code'], ['🔍', 'Visualiser'], ['🎯', 'Challenge'], ['✅', `${r.lesson.quiz.length}-question quiz`]],
      })),
    })),
  };
}
