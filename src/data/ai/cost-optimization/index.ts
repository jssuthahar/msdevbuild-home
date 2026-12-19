/**
 * AIC-101 AI cost optimization (/ai/cost-optimization/): the first course of the AI section.
 * Same course shape as the AI System Design courses (SdDomain), so it reuses the shared lesson page,
 * sidebar, progress, quizzes and learn dashboard; its hub is /ai/ instead of System Design.
 * Simulation first: the live AI bill (CostSim) opens the course page and most lessons.
 * Modules without written lessons list their planned lessons as `outline`.
 */
import type { SdDomain } from '../../system-design/mobile';
import { AIC_BASICS } from './lessons';
import { AIC_M2A } from './lessons-m2a';
import { AIC_M2B } from './lessons-m2b';
import { AIC_M3 } from './lessons-m3';
import { AIC_M4 } from './lessons-m4';
import { AIC_M5 } from './lessons-m5';

export * from './sim';
export type { AicLesson } from './lessons';

export const AIC_COURSE: SdDomain = {
  slug: 'cost-optimization',
  base: '/ai/cost-optimization/',
  hub: { label: 'AI', crumb: 'AI', href: '/ai/' },
  code: 'AIC-101',
  icon: '💰',
  title: 'AI cost optimization',
  line: 'Cut the AI bill without cutting quality: caching, compression, routing and agent budgets.',
  teaches: ['Token billing', 'Caching', 'Model routing', 'Agent budgets'],
  // Same numbers as AIC_EXAM.modes.cert (exam.ts).
  exam: { questions: 25, minutes: 30, pass: 70 },
  tools: [{ icon: '🎮', label: 'Free playground', href: '/ai/cost-optimization/playground/' }],
  page: {
    heading: 'AI cost optimization: cut the bill, keep the quality',
    subtitle: 'Learn where every cent of an AI bill comes from, then remove it lever by lever: prompt and semantic caching, context compression, output caps, model routing with evals, batch jobs, and budgets that stop runaway agents. Learn it by running a live token bill and switching the levers yourself.',
    objectives: [
      'Read an AI bill: input, cached, output and reasoning tokens',
      'Attribute cost to each feature, team and user',
      'Put a gateway in front of every model to measure and control spend',
      'Choose between prompt caching, exact and semantic caching',
      'Compress context without losing the answer',
      'Route easy requests to small models and prove it with evals',
      'Stop runaway agent loops with step and dollar budgets',
      'Run AI FinOps: budgets, alerts, chargeback and unit economics',
    ],
    hours: 4,
    updated: '2026-12-13',
  },
  modules: [
    { id: 'where-money-goes', title: 'Where the money goes', lessons: AIC_BASICS },
    // Each module lists its planned titles until its lessons are written (lessons-*.ts).
    { id: 'fewer-tokens', title: 'Spend fewer tokens', lessons: [...AIC_M2A, ...AIC_M2B], outline: AIC_M2A.length + AIC_M2B.length ? undefined : ['Prompt caching', 'Exact and semantic caching', 'Context compression', 'Output control', 'Batch and off-peak work', 'Distillation and small models'] },
    { id: 'right-model', title: 'The right model for each request', lessons: AIC_M3, outline: AIC_M3.length ? undefined : ['Model and reasoning-effort economics', 'Model routing and cascades', 'Routing evals', 'Reserved capacity versus pay-as-you-go'] },
    { id: 'agents', title: 'Agents without runaway bills', lessons: AIC_M4, outline: AIC_M4.length ? undefined : ['Why agents cost more', 'Runaway loops and state hygiene', 'Planning, parallel tools and speed', 'Capstone: rescue a research agent'] },
    { id: 'finops', title: 'AI FinOps and interviews', lessons: AIC_M5, outline: AIC_M5.length ? undefined : ['Budgets, alerts and chargeback', 'Interview: design a cost-efficient AI platform'] },
  ],
};

/** Written plus planned lessons. */
export const aicLessonCount = () => AIC_COURSE.modules.reduce((n, m) => n + m.lessons.length + (m.outline?.length ?? 0), 0);
export const aicLiveCount = () => AIC_COURSE.modules.reduce((n, m) => n + m.lessons.length, 0);
