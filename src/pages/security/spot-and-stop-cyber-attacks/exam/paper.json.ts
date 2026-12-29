/**
 * The sealed AIC-101 exam paper, fetched after the candidate starts.
 * Answer keys hashed, explanations encoded (@msdevbuild/config/exam/build). Areas are lessons.
 */
import type { APIRoute } from 'astro';
import { domainLessons } from '../../../../data/system-design/mobile';
import type { SdDomain } from '../../../../data/system-design/mobile';

import { SEC_COURSE } from '../../../../data/security';
import { SEC_EXAM } from '../../../../data/security/exam';
import { sealPaper } from '@msdevbuild/config/exam/build';


export const GET: APIRoute = () => {
  const d: SdDomain = SEC_COURSE;
  const lessons = Object.fromEntries(domainLessons(d).map((r) => [r.lesson.slug, r.lesson.title]));
  const paper = sealPaper(SEC_EXAM, lessons, lessons);
  return new Response(JSON.stringify(paper), { headers: { 'Content-Type': 'application/json' } });
};
