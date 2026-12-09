/**
 * AIS-102 LLM gateway platform (/system-design/ai/llm-gateway/): one front door for every model.
 * Animation first: every lesson opens with the live gateway simulation (GatewaySim).
 */
import type { SdDomain } from '../mobile';
import { GW_LESSONS, GW_DEEP, GW_INTERVIEW } from './lessons';

export { GATEWAY_DESIGN, GW_SCENARIOS, GW_EVAL_ROWS } from './design';
export type { GwLesson } from './lessons';

export const LLM_GATEWAY: SdDomain = {
  slug: 'llm-gateway',
  base: '/system-design/ai/llm-gateway/',
  hub: { label: 'AI System Design', crumb: 'AI', href: '/system-design/ai/' },
  code: 'AIS-102',
  icon: '🚪',
  title: 'LLM gateway platform',
  line: 'One front door for every model: quotas, routing, caching, safety.',
  teaches: ['Token limits', 'Routing', 'Semantic cache', 'Failover'],
  exam: { questions: 20, minutes: 25, pass: 70 },
  page: {
    heading: 'LLM gateway platform: the full system design',
    subtitle: 'Design the front door every AI app goes through: identity, token limits, semantic cache, safety, PTU spillover, failover and cost per team. Learn it by running live traffic and switching policies off.',
    objectives: [
      'Explain why many AI apps need one gateway',
      'Limit tokens per app and per team',
      'Route PTU first, spill to pay-as-you-go, fail over across regions',
      'Design a semantic cache that never leaks personal answers',
      'Shield prompts and remove model keys from apps',
      'Measure tokens per team and charge back',
      'Roll out new model versions with aliases and canaries',
    ],
    hours: 2,
    updated: '2026-12-09',
  },
  modules: [
    { id: 'gateway-design', title: 'The gateway design', lessons: GW_LESSONS },
    { id: 'deep-dives', title: 'Deep dives', lessons: GW_DEEP },
    { id: 'interview', title: 'Interview mastery', lessons: GW_INTERVIEW },
  ],
};
