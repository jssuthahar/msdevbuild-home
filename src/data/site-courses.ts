/**
 * Every live course hosted on www.msdevbuild.com in the SdDomain shape (System Design, AI, Security).
 * The one list behind the course cards, the home and /courses/ totals, Ask Nimbus and llms.txt.
 *
 * New course: add it here once and every count and list follows. Python courses come from
 * PY_COURSES and Azure courses from azure.msdevbuild.com/catalog.json, so they need nothing here.
 * The build stops if a course with a certificate (SD_TRACKS) is missing.
 */
import { MOBILE_DOMAINS, isLive, type SdDomain } from './system-design/mobile';
import { SD_TRACKS } from './system-design/mobile/tracks';
import { AI_COURSES } from './system-design/ai';
import { AIC_COURSE } from './ai/cost-optimization';
import { SEC_COURSE } from './security';

export interface SiteCourse { course: SdDomain; section: 'mobile' | 'ai-design' | 'ai' | 'security' }

const all: SiteCourse[] = [
  ...MOBILE_DOMAINS.map((course) => ({ course, section: 'mobile' as const })),
  ...AI_COURSES.map((course) => ({ course, section: 'ai-design' as const })),
  { course: AIC_COURSE, section: 'ai' },
  { course: SEC_COURSE, section: 'security' },
];

export const SITE_COURSES = all.filter((c) => isLive(c.course));

const missing = SD_TRACKS.filter((t) => !SITE_COURSES.some((c) => c.course.code === t.code)).map((t) => t.code);
if (missing.length) throw new Error(`[site-courses] ${missing.join(', ')} has a certificate but is not listed in src/data/site-courses.ts, so the course counts would be wrong.`);
