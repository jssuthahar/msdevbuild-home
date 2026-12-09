/**
 * The sealed exam paper of an AI-track course, fetched after the candidate starts.
 * Answer keys hashed, explanations encoded (@msdevbuild/config/exam/build). Areas are lessons.
 */
import type { APIRoute } from 'astro';
import { domainLessons } from '../../../../../data/system-design/mobile';
import { aiTrackCourses } from '../../../../../data/system-design/ai';
import type { SdDomain } from '../../../../../data/system-design/mobile';

export function getStaticPaths() {
  return aiTrackCourses().filter((d) => d.exam).map((d) => ({ params: { course: d.slug }, props: { d } }));
}
import { SD_EXAMS } from '../../../../../data/system-design/mobile/exam';
import { sealPaper } from '@msdevbuild/config/exam/build';


export const GET: APIRoute = ({ props }) => {
  const d = (props as { d: SdDomain }).d;
  const lessons = Object.fromEntries(domainLessons(d).map((r) => [r.lesson.slug, r.lesson.title]));
  const paper = sealPaper(SD_EXAMS[d.slug], lessons, lessons);
  return new Response(JSON.stringify(paper), { headers: { 'Content-Type': 'application/json' } });
};
