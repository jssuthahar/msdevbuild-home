/**
 * AI System Design track (/system-design/ai/): System Design → AI → case-study course → lessons.
 * Same shape as Mobile System Design: each course is an SdDomain with its own base URL.
 * A course without lessons is listed as "coming soon". Built one course at a time.
 */
import type { SdDomain } from '../mobile';
import { AI_SHOPPING_AGENT } from '../ai-shopping-agent';
import { LLM_GATEWAY } from '../llm-gateway';
import { RAG_ASSISTANT } from '../rag-assistant';
import { SUPPORT_AGENT } from '../support-agent';
import { DOC_PIPELINE } from '../doc-pipeline';

/** Courses with their own pages under /system-design/ai/[course]/ (ASA-101 keeps its own URL). */
export const aiTrackCourses = () => AI_COURSES.filter((d) => d.slug !== 'ai-shopping-agent' && d.modules.some((m) => m.lessons.length));

export const AI_HUB = { label: 'AI System Design', crumb: 'AI', href: '/system-design/ai/' };


export const AI_COURSES: SdDomain[] = [
  AI_SHOPPING_AGENT,
  LLM_GATEWAY,
  RAG_ASSISTANT,
  SUPPORT_AGENT,
  DOC_PIPELINE,
];
