/**
 * Mobile System Design domain → the shared learning-screen shapes (@msdevbuild/config/learn),
 * the same sidebar, lesson shell, learner card and curriculum as Azure and Python.
 * Progress keys are `<domain>/<lesson>` in the site progress store (lib/python/progress),
 * so lessons count toward the same XP and streak.
 */
import type { LearnCourse, LearnItem } from '@msdevbuild/config/learn';
import { domainHref, domainLessons, hubOf, type SdDomain } from '../../data/system-design/mobile';

export function sdLearnCourse(d: SdDomain): LearnCourse {
  const x = domainHref(d);
  const lessons = domainLessons(d);
  return {
    code: d.code,
    title: `${d.code} ${d.title}`,
    href: x,
    progressHref: `${x}learn/`,
    learner: hubOf(d).href.startsWith('/security/') ? { icon: '🛡️', name: 'Defender' } : hubOf(d).href.startsWith('/ai/') ? { icon: '🌱', name: 'AI Starter' } : { icon: '🧭', name: 'System designer' },
    toolsTitle: hubOf(d).href.startsWith('/system-design/') ? 'Practice & playground' : 'Tools',
    toolsMeta: hubOf(d).href.startsWith('/system-design/') ? 'Playground, exam, certificate' : 'Dashboard and live tools',
    final: d.exam ? { href: `${x}exam/`, label: 'Exam' } : { href: `${x}learn/`, label: 'Dashboard' },
    tools: [
      { icon: '📊', label: 'Learning dashboard', href: `${x}learn/` },
      ...(d.design ? [{ icon: '🎮', label: 'City playground', href: `${x}playground/` }] : []),
      ...(d.tools ?? []),
      ...(d.exam ? [{ icon: '⏱', label: 'Final exam', href: `${x}exam/` }, { icon: '🏆', label: 'Certificate', href: `${x}certificate/` }] : []),
      { icon: d.hub ? '🏛️' : '📱', label: hubOf(d).label, href: hubOf(d).href },
    ],
    sections: d.modules.map((m, i) => ({
      id: m.id,
      badge: String(i + 1),
      title: m.title,
      heading: `Module ${i + 1}: ${m.title}`,
      items: lessons.filter((r) => r.module.id === m.id).map((r): LearnItem => ({
        key: `${d.slug}/${r.lesson.slug}`,
        title: r.lesson.title,
        href: r.href,
        desc: r.lesson.answer.replace(/\*\*|`/g, '').split(/(?<=\.)\s/)[0],
        tags: [['🎮', 'Try it'], ['⏱', `${r.lesson.minutes} min`], ['✅', `${r.lesson.quiz.length}-question quiz`]],
      })).concat((m.outline ?? []).map((t, k): LearnItem => ({ key: `${d.slug}/next-${m.id}-${k}`, title: t }))),
    })),
  };
}

/** The course menu that replaces the site menu inside the domain (lessons, dashboard, playground). */
export function sdLearnChrome(d: SdDomain) {
  const x = domainHref(d);
  const lessons = domainLessons(d);
  return {
    code: d.code,
    title: d.title,
    icon: d.icon,
    href: x,
    progressKey: d.slug,
    total: lessons.length,
    menu: [
      { icon: '🧭', label: 'Overview', href: `${x}learn/` },
      { icon: '📘', label: 'Lessons', items: [
        { icon: '🗂️', label: 'All lessons', href: `${x}learn/#curriculum`, desc: `${lessons.length} lessons in order, with your progress` },
        ...lessons.map((r, i) => ({ icon: String(i + 1), label: r.lesson.title, href: r.href, desc: `${r.lesson.minutes} min` })),
      ] },
      ...(d.design || d.tools?.some((t) => t.href === `${x}playground/`) ? [{ icon: '🎮', label: 'Playground', href: `${x}playground/` }] : []),
      ...(d.exam ? [{ icon: '⏱', label: 'Final exam', href: `${x}exam/` }] : []),
      { icon: '📚', label: 'Resources', items: [
        ...(d.exam ? [{ icon: '🏆', label: 'Certificate', href: `${x}certificate/`, desc: 'Pass the final exam, download a verifiable certificate' }] : []),
        { icon: d.hub ? '🏛️' : '📱', label: hubOf(d).label, href: hubOf(d).href, desc: d.hub ? 'All topics' : 'All domains' },
        ...(hubOf(d).href.startsWith('/system-design/') ? [{ icon: '🏛️', label: 'System Design hub', href: '/system-design/', desc: 'Fundamentals, patterns, case studies' }] : []),
      ] },
    ],
    exit: { label: `Exit to ${hubOf(d).href.startsWith('/system-design/') ? 'System Design' : hubOf(d).label}`, href: hubOf(d).href },
  };
}
