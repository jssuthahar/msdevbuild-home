/**
 * The sealed exam paper for a Mobile System Design domain, fetched after the candidate starts.
 * Answer keys hashed, explanations encoded (@msdevbuild/config/exam/build). Areas are lessons.
 */
import type { APIRoute } from 'astro';
import { MOBILE_DOMAINS, domainLessons, type SdDomain } from '../../../../../data/system-design/mobile';
import { SD_EXAMS } from '../../../../../data/system-design/mobile/exam';
import { sealPaper } from '@msdevbuild/config/exam/build';

export function getStaticPaths() {
  return MOBILE_DOMAINS.filter((d) => SD_EXAMS[d.slug]).map((d) => ({ params: { domain: d.slug }, props: { d } }));
}

export const GET: APIRoute = ({ props }) => {
  const d = (props as { d: SdDomain }).d;
  const lessons = Object.fromEntries(domainLessons(d).map((r) => [r.lesson.slug, r.lesson.title]));
  const paper = sealPaper(SD_EXAMS[d.slug], lessons, lessons);
  return new Response(JSON.stringify(paper), { headers: { 'Content-Type': 'application/json' } });
};
