/**
 * The sealed AIC-101 exam paper, fetched after the candidate starts.
 * Answer keys hashed, explanations encoded (@msdevbuild/config/exam/build). Areas are lessons.
 */
import type { APIRoute } from 'astro';
import { domainLessons } from '../../../../data/system-design/mobile';
import type { SdDomain } from '../../../../data/system-design/mobile';

import { AIC_COURSE } from '../../../../data/ai/cost-optimization';
import { AIC_EXAM } from '../../../../data/ai/cost-optimization/exam';
import { sealPaper } from '@msdevbuild/config/exam/build';


export const GET: APIRoute = () => {
  const d: SdDomain = AIC_COURSE;
  const lessons = Object.fromEntries(domainLessons(d).map((r) => [r.lesson.slug, r.lesson.title]));
  const paper = sealPaper(AIC_EXAM, lessons, lessons);
  return new Response(JSON.stringify(paper), { headers: { 'Content-Type': 'application/json' } });
};
