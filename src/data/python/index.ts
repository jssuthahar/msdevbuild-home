/** Python Academy lookups: courses, their lessons in order, and the exam question pool. */
import { PY_COURSES, type PyCourse, type PyModule } from './courses';
import { PY101_LESSONS } from './lessons/py-101';
import { CONTROL_LESSONS } from './lessons/py-101-control';
import { FUNCTION_LESSONS } from './lessons/py-101-functions';
import { COLLECTION_LESSONS } from './lessons/py-101-collections';
import { TEXT_FILE_LESSONS } from './lessons/py-101-text-files';
import { MODULE_LESSONS, ADVANCED_LESSONS, TESTING_LESSONS } from './lessons/py-101-pro';
import { OOP_LESSONS } from './lessons/py-101-oop';
import { NUMPY_LESSONS } from './lessons/py-401-numpy';
import { PANDAS_LESSONS } from './lessons/py-401-pandas';
import { CLEANING_LESSONS } from './lessons/py-401-cleaning';
import { SUMMARISE_LESSONS } from './lessons/py-401-summarise';
import { VIZ_LESSONS } from './lessons/py-401-viz';
import { ANALYSIS_LESSONS } from './lessons/py-401-analysis';
import { PY101_STEPS, PY101_QUESTS } from './steps/py-101';
import type { Lesson, McqQuestion } from './lessons/types';

export * from './courses';
export * from './robot';
export * from './playground';
export * from './careers';
export * from './tools';
export * from './roadmaps';
export type { Lesson, McqQuestion, Step, Quest } from './lessons/types';

const BY_COURSE: Record<string, Lesson[]> = {
  'py-101': [...PY101_LESSONS, ...CONTROL_LESSONS, ...FUNCTION_LESSONS, ...COLLECTION_LESSONS, ...TEXT_FILE_LESSONS, ...MODULE_LESSONS, ...OOP_LESSONS, ...ADVANCED_LESSONS, ...TESTING_LESSONS].map((l) => ({ ...l, steps: l.steps ?? PY101_STEPS[l.slug], quest: l.quest ?? PY101_QUESTS[l.slug] })),
  'py-401': [...NUMPY_LESSONS, ...PANDAS_LESSONS, ...CLEANING_LESSONS, ...SUMMARISE_LESSONS, ...VIZ_LESSONS, ...ANALYSIS_LESSONS],
};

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
