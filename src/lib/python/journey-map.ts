/** Build-time: every live Python course → modules → lessons, as the small JSON the journey helpers read. */
import { PY_COURSES, courseLessons } from '../../data/python';
import type { JCourse } from './journey';

export function journeyMap(): JCourse[] {
  return PY_COURSES.filter((c) => c.status === 'live').map((c) => {
    const refs = courseLessons(c);
    return {
      slug: c.slug, code: c.code, name: c.name, icon: c.icon,
      modules: c.modules.map((m, i) => ({
        id: m.id, n: i + 1, title: m.title,
        lessons: refs.filter((r) => r.module.id === m.id).map((r) => ({ k: `${c.slug}/${r.lesson.slug}`, t: r.lesson.title, u: r.href })),
      })).filter((m) => m.lessons.length),
    };
  });
}
