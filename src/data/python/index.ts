/** Python Academy lookups: courses, their lessons in order, and the exam question pool. */
import { PY_COURSES, type PyCourse, type PyModule } from './courses';
import { PY101_LESSONS } from './lessons/py-101';
import type { Lesson, McqQuestion } from './lessons/types';

export * from './courses';
export * from './robot';
export type { Lesson, McqQuestion } from './lessons/types';

const BY_COURSE: Record<string, Lesson[]> = { 'py-101': PY101_LESSONS };

export interface LessonRef { course: PyCourse; module: PyModule; lesson: Lesson; index: number; href: string }

/** Every lesson of a live course, in order, with its module. Throws if the outline names a missing lesson. */
export function courseLessons(course: PyCourse): LessonRef[] {
  const pool = BY_COURSE[course.slug] ?? [];
  const out: LessonRef[] = [];
  for (const module of course.modules) {
    for (const slug of module.lessons ?? []) {
      const lesson = pool.find((l) => l.slug === slug);
      if (!lesson) throw new Error(`[python] ${course.code} lists lesson "${slug}" but src/data/python/lessons has no such lesson`);
      out.push({ course, module, lesson, index: out.length, href: `/python/${course.slug}/${slug}/` });
    }
  }
  return out;
}

export function allLessonRefs() {
  return PY_COURSES.filter((c) => c.status === 'live').flatMap(courseLessons);
}

export function questionPool(course: PyCourse): (McqQuestion & { from: string })[] {
  return courseLessons(course).flatMap((r) => r.lesson.quiz.map((q) => ({ ...q, from: r.lesson.title })));
}

/** Prose with `code` and **bold** to safe HTML. */
export function rich(s: string) {
  return s
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

/** Plain text (for schema and llms.txt). */
export const plain = (s: string) => s.replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');

/** Minutes to work through a lesson: reading plus the editor, quiz and challenge. */
export const lessonMinutes = (l: Lesson) => Math.max(8, Math.round((l.explain.join(' ').split(/\s+/).length + l.why.split(/\s+/).length) / 180) + 8);
