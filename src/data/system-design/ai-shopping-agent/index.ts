/**
 * AI Shopping Agent System Design (/system-design/ai-shopping-agent/): a case-study course on
 * designing an AI agent that searches, compares, fills a cart and hands payment to the shopper.
 * Animation first: every lesson opens with an agent run you can play, step and break.
 * It reuses the System Design course machinery (SdDomain, learn-course, SdLessonPage) with its own base URL.
 */
import type { SdDomain } from '../mobile';
import { AGENT_LESSONS, AGENT_DEEP, AGENT_INTERVIEW } from './lessons';

export { AGENT_DESIGN, SHOP, AGENT } from './design';
export type { AgentScenario, AgentStep, AgentDesign, AiLesson } from './types';

export const AI_SHOPPING_AGENT: SdDomain = {
  slug: 'ai-shopping-agent',
  base: '/system-design/ai-shopping-agent/',
  hub: { label: 'AI System Design', crumb: 'AI', href: '/system-design/ai/' },
  code: 'ASA-101',
  icon: '🛍️',
  title: 'AI shopping agent',
  line: 'An agent that searches, compares and fills a cart, safely.',
  teaches: ['Agent loop', 'Tool calling', 'Grounding', 'Guardrails'],
  exam: { questions: 25, minutes: 30, pass: 70 },
  page: {
    heading: 'AI shopping agent: the full system design',
    subtitle: 'Design a real AI agent that helps people shop: it plans, calls tools for search, stock and prices, remembers what shoppers allow, and never pays on its own. Learn it by watching agent runs play out, then breaking them.',
    objectives: [
      'Explain the agent loop: plan, call a tool, read the result, repeat',
      'Design typed tools for search, stock, prices and cart',
      'Ground every answer in tool results, not model memory',
      'Design short-term and long-term memory with consent',
      'Stop prompt injection hidden in reviews and product text',
      'Put a human confirm step in front of anything that costs money',
      'Handle slow tools with timeouts, retries and honest fallbacks',
      'Map every box to an Azure service: Foundry, AI Search, Cosmos DB, API Management, Content Safety',
    ],
    hours: 3,
    updated: '2026-12-08',
  },
  modules: [
    { id: 'full-design', title: 'The full agent design', lessons: AGENT_LESSONS },
    { id: 'deep-dives', title: 'Deep dives', lessons: AGENT_DEEP },
    { id: 'interview', title: 'Interview mastery', lessons: AGENT_INTERVIEW },
  ],
};
