/**
 * The sealed ASA-101 exam paper, fetched after the candidate starts.
 * Answer keys hashed, explanations encoded (@msdevbuild/config/exam/build). Areas are lessons.
 */
import type { APIRoute } from 'astro';
import { domainLessons } from '../../../../data/system-design/mobile';
import { AI_SHOPPING_AGENT as d } from '../../../../data/system-design/ai-shopping-agent';
import { SD_EXAMS } from '../../../../data/system-design/mobile/exam';
import { sealPaper } from '@msdevbuild/config/exam/build';


export const GET: APIRoute = () => {
  const lessons = Object.fromEntries(domainLessons(d).map((r) => [r.lesson.slug, r.lesson.title]));
  const paper = sealPaper(SD_EXAMS[d.slug], lessons, lessons);
  return new Response(JSON.stringify(paper), { headers: { 'Content-Type': 'application/json' } });
};
