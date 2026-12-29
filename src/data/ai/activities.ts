/**
 * "Learn by doing" activities for AI section lessons, in the same shape as the AZ-900 lessons:
 * small cards placed between the explanation sections, each with an XP chip and a ✓ Done tick.
 * Progress stays in this browser (localStorage "aic-acts").
 */

export interface ActChoice { text: string; why: string }

/** Where a card sits in the lesson. */
export type ActSpot = 'hero' | 'story' | 'eli10' | 'technical' | 'scenario';

interface Base { id: string; title: string; intro?: string; after: ActSpot; xp?: number }

/** Predict before you learn: a situation, a guess, then the reveal. */
export interface PredictAct extends Base {
  kind: 'predict';
  scenario: string;
  question: string;
  options: ActChoice[];
  answer: number;
  reveal: string;
}

/** Quick check: true or false statements, one tap each. */
export interface CheckAct extends Base {
  kind: 'check';
  items: { text: string; ok: boolean; why: string }[];
}

/** What happens if? Pick a change and watch the bar move against the starting point. */
export interface WhatIfAct extends Base {
  kind: 'whatif';
  unit: string;
  base: { label: string; value: number };
  cases: { label: string; value: number; note: string }[];
}

/** Put the steps in order: tap them one by one. `items` is written in the correct order; the card shuffles it. */
export interface OrderAct extends Base {
  kind: 'order';
  items: string[];
  why: string;
}

export type AicAct = PredictAct | CheckAct | WhatIfAct | OrderAct;

/** Problem → Solution card under the lesson's animated picture. */
export interface AicProblem {
  problem: string;
  solution: string;
  pairs: { icon: string; pain: string; fix: string }[];
  tool: string;
}

/** Short animated video (an MSDevBuild reel, built by msdevbuild-video) played under the lesson picture. */
export interface AicVideo { src: string; title: string; seconds: number; learn: string[] }

export interface LessonActs { problem?: AicProblem; video?: AicVideo; acts: AicAct[] }

export const ACT_KIND: Record<AicAct['kind'], { icon: string; label: string; xp: number }> = {
  predict: { icon: '🔮', label: 'Predict before you learn', xp: 15 },
  check: { icon: '✅', label: 'Quick check', xp: 10 },
  whatif: { icon: '📈', label: 'What happens if?', xp: 20 },
  order: { icon: '🔢', label: 'Put it in order', xp: 20 },
};

export const actXp = (a: AicAct) => a.xp ?? ACT_KIND[a.kind].xp;

/**
 * Practice Lab: the lesson's own tool with goals for this topic, checked live from the tool's numbers
 * (each tool fires a `tool-state` event). A goal is met when every check holds at the same moment.
 */
export interface LabCheck { key: string; op: '<' | '<=' | '>' | '>=' | '==' | '!='; value: number | string | boolean }
export interface AicLab {
  /** calc | logs | bill | gateway, or a custom tool in src/components/ai/tools/<id>.astro. */
  tool: string;
  intro: string;
  levers?: import('./cost-optimization/sim').CostLever[];
  /** Starting point for a custom tool. */
  preset?: Record<string, unknown>;
  /** Starting point for the tool (TokenCalc preset, CostSim scenario ids, GatewaySim scenario ids). */
  calc?: { model?: 'small' | 'large' | 'reason'; inT?: number; cachedT?: number; outT?: number; thinkT?: number; perDay?: number };
  aic?: string[];
  gw?: string[];
  goals: { text: string; hint: string; checks: LabCheck[] }[];
}
