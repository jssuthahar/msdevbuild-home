/**
 * AIS-104 customer support agent (/system-design/ai/support-agent/): resolves routine tickets with
 * capped actions and hands off the rest. Animation first: the live support queue in every lesson.
 */
import type { SdDomain } from '../mobile';
import { SUP_LESSONS, SUP_DEEP, SUP_INTERVIEW } from './lessons';

export { SUPPORT_DESIGN, SUP_EVAL_ROWS } from './design';
export type { SupLesson } from './lessons';

export const SUPPORT_AGENT: SdDomain = {
  slug: 'support-agent',
  base: '/system-design/ai/support-agent/',
  hub: { label: 'AI System Design', crumb: 'AI', href: '/system-design/ai/' },
  code: 'AIS-104',
  icon: '🎧',
  title: 'Customer support agent',
  line: 'Resolves tickets, hands off to humans, never promises what it can’t do.',
  teaches: ['Handoff', 'Escalation', 'Actions', 'Evaluation'],
  exam: { questions: 20, minutes: 25, pass: 70 },
  page: {
    heading: 'Customer support agent: the full system design',
    subtitle: 'Design an AI support agent that resolves routine tickets with capped actions, hands risky ones to people with a summary, stays safe against fraud and takeovers, and is measured by real resolution. Learn it by running a live ticket queue.',
    objectives: [
      'Split tickets between AI and humans by risk',
      'Give the agent actions with caps and rules',
      'Design warm handoffs with summaries and routing',
      'Escalate on sentiment, repeats and legal words',
      'Verify identity and resist prompt injection',
      'Measure resolution, reopen rate and CSAT',
      'Staff for peaks and run incident mode',
    ],
    hours: 2,
    updated: '2026-12-09',
  },
  modules: [
    { id: 'support-design', title: 'The support agent design', lessons: SUP_LESSONS },
    { id: 'deep-dives', title: 'Deep dives', lessons: SUP_DEEP },
    { id: 'interview', title: 'Interview mastery', lessons: SUP_INTERVIEW },
  ],
};
