/**
 * The sealed exam paper for a course: fetched by the exam page after the
 * candidate starts. Answer keys are hashed and explanations encoded
 * (@msdevbuild/config/exam/build), so neither page source nor this file
 * shows the answers in plain text.
 */
import type { APIRoute } from 'astro';
import { PY_COURSES, courseLessons } from '../../../../data/python';
import { EXAMS } from '../../../../data/python/exam';
import { sealPaper } from '@msdevbuild/config/exam/build';

export function getStaticPaths() {
  return PY_COURSES.filter((c) => c.status === 'live' && EXAMS[c.slug]).map((course) => ({ params: { course: course.slug }, props: { course } }));
}

export const GET: APIRoute = ({ props }) => {
  const course = (props as { course: (typeof PY_COURSES)[number] }).course;
  const modules = Object.fromEntries(course.modules.map((m) => [m.id, m.title]));
  const lessons = Object.fromEntries(courseLessons(course).map((r) => [r.lesson.slug, r.lesson.title]));
  const paper = sealPaper(EXAMS[course.slug], modules, lessons);
  return new Response(JSON.stringify(paper), { headers: { 'Content-Type': 'application/json' } });
};
