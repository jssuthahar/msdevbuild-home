/**
 * Mobile System Design lesson: one domain (taxi booking, food delivery…), one design topic.
 * Series theme: "AI writes the code. You design the system." Lessons teach decisions, not syntax.
 * Prose fields accept `inline code` and **bold** (rendered by `rich()` from data/python).
 */
import type { McqQuestion } from '../../python/lessons/types';

export type NodeKind = 'user' | 'mobile' | 'azure' | 'external';

/** A box in the architecture diagram. x/y are the box centre in a 1000 × 640 viewBox. */
export interface ArchNode {
  id: string;
  /** Max 4 words. */
  label: string;
  /** Azure service (or "iOS / Android" for the phone). */
  service: string;
  /** One line: what this box does in this design. */
  role: string;
  icon: string;
  kind: NodeKind;
  x: number;
  y: number;
}

/** One numbered arrow in the request flow. */
export interface ArchStep {
  from: string;
  to: string;
  /** Short label on the arrow (≤ 4 words). */
  label: string;
  /** Sentence shown under the diagram when this step plays. */
  text: string;
  /** stream = live data (can lose a point), command = must happen once, push = wake-up, auth = sign-in. */
  lane: 'stream' | 'command' | 'push' | 'auth';
}

/** One architecture pattern, taught by a short animation (MiniFlow). */
export interface Pattern {
  id: string;
  icon: string;
  name: string;
  /** One line: the idea. */
  line: string;
  /** Boxes of the mini animation, left to right. */
  boxes: { id: string; icon: string; label: string }[];
  /** Each frame plays its moves one after another, with a caption. */
  frames: { say: string; moves: { from: string; to: string; label: string; tone?: 'ok' | 'bad' | 'fix' }[] }[];
  /** Diagram boxes to highlight with "Show in the diagram". */
  nodes: string[];
}

/** One country in the "one app, many countries" switcher. */
export interface Country {
  code: string;
  flag: string;
  name: string;
  /** Azure region that serves this country (a full regional copy of the backend). */
  region: string;
  currency: string;
  /** BCP 47 locale for number/currency formatting. */
  locale: string;
  /** Example fare for the same 12 km trip, in local currency. */
  fare: number;
  dir: 'ltr' | 'rtl';
  language: string;
  /** "Finding your driver…" in the local language. */
  searching: string;
  rideTypes: string[];
  payments: string[];
  /** Feature flags turned on for this country (remote config, same app binary). */
  flags: string[];
  /** One line on data and rules for this market. */
  note: string;
}

/** Rider or driver app anatomy. */
export interface AppSpec {
  name: string;
  icon: string;
  /** Screen flow, played on the phone mock. */
  screens: { icon: string; title: string; line: string; cta: string; countdown?: boolean }[];
  modules: { icon: string; name: string; what: string }[];
}

/** An AI feature inside the product, designed like any other component. */
export interface AiFeature { icon: string; name: string; what: string; azure: string; guardrail: string }

/** A scripted run of the AI booking assistant (no live model on the page). */
export interface AssistantExample {
  say: string;
  /** The structured tool call the model returns. */
  tool: string;
  args: Record<string, string | number | boolean>;
  /** What the app shows for the rider to confirm. */
  confirm: string;
  /** What happens if the rider confirms (or why the app refuses). */
  outcome: string;
  safe: boolean;
}

/** "Your turn" design challenge: the same domain with a different use or problem. */
export interface DesignChallenge {
  id: string;
  icon: string;
  title: string;
  /** What is different from the base design (one or two sentences). */
  problem: string;
  /** Building blocks to choose from; `right` ones belong in the design. */
  picks: { label: string; right: boolean; why: string }[];
  /** Compared with the base design. */
  changes: { keep: string[]; add: string[]; drop: string[] };
  /** Model answer, 2–4 short lines. */
  answer: string[];
}

/** Where a pattern from this lesson shows up in other apps. */
export interface PatternReuse { icon: string; pattern: string; apps: { icon: string; app: string; use: string }[] }

/** "What breaks?" scenario for the failure simulator. */
export interface Failure {
  id: string;
  icon: string;
  title: string;
  /** The hops of the request, left to right; `breakAt` is the link (0 = first arrow) that fails. */
  hops: string[];
  breakAt: number;
  /** Phone screen without the fix (red) and with it (green). */
  without: { screen: string; result: string };
  with: { screen: string; result: string; steps: string[] };
}

export interface DesignOption {
  name: string;
  how: string;
  pros: string;
  cons: string;
  when: string;
  /** Feedback when the learner picks this option in the trade-off picker. */
  verdict: 'best' | 'ok' | 'bad';
  feedback: string;
}

/** The Try it tabs a lesson can show (SimTabs), each backed by an interactive component. */
export type SimId =
  | 'azure' | 'playground' | 'load' | 'pick-comm'
  | 'apps' | 'pick-apps'
  | 'countries'
  | 'flow' | 'patterns' | 'build'
  | 'breaks'
  | 'assistant' | 'ai-review'
  | 'lab' | 'reuse'
  | 'agent-run' | 'tool-call' | 'tool-list' | 'pick-tools' | 'grounding' | 'cost' | 'evals' | 'gateway' | 'user-flow' | 'use-cases' | 'rag' | 'support' | 'docs' | 'bill' | 'calc' | 'logs';

/**
 * Everything a domain design is made of (diagram, patterns, failures, apps, countries, AI…).
 * Lessons pick from it through their Try it tabs, so one design feeds every lesson.
 */
export interface DomainDesign {
  app: string;
  requirements: {
    functional: string[];
    nonFunctional: { icon: string; label: string; target: string; why: string }[];
  };
  constraints: { icon: string; title: string; text: string }[];
  comm: { question: string; options: DesignOption[]; recommended: string };
  nodes: ArchNode[];
  steps: ArchStep[];
  buildSlots: string[];
  mobileParts: { icon: string; name: string; role: string }[];
  patterns: Pattern[];
  failures: Failure[];
  apps: { rider: AppSpec; driver: AppSpec; compare: { aspect: string; rider: string; driver: string }[] };
  appsPick: { question: string; options: DesignOption[]; recommended: string };
  global: { principles: { icon: string; title: string; text: string }[]; countries: Country[]; traveller: string[] };
  aiFeatures: AiFeature[];
  assistant: AssistantExample[];
  ai: { prompt: string; mistakes: { title: string; text: string }[]; checklist: string[] };
  challenges: DesignChallenge[];
  reuse: PatternReuse[];
}

/**
 * One lesson, in the fixed MSDEVBUILD lesson flow (same as Azure and Python):
 * 30-second answer → Try it tabs → Start with a question → Explain it like I'm 10 →
 * The technical explanation → Real-world scenario → Pro tip → Test yourself →
 * Questions people ask → Interview questions → Quick revision → Official documentation.
 * Prose accepts `inline code` and **bold**.
 */
export interface SdLesson {
  slug: string;
  title: string;
  /** <title> before " | MSDEVBUILD", ≤ 47 characters. */
  seoTitle: string;
  /** 120–160 characters. */
  description: string;
  minutes: number;
  /** ≤ 3 sentences; sentence one defines the topic. */
  answer: string;
  learn: string[];
  /** Try it tabs, in order. */
  tabs: SimId[];
  /** Which Simulate on Azure JSON the 'azure' tab shows (src/data/sims/<id>.json). Default: global-taxi. */
  sim?: string;
  /** Start with a question: a short real situation. */
  story: string;
  why: string;
  eli10: string;
  /** Optional stick-figure scene under "Explain it like I'm 10" (msdevbuild-config scenes/<id>.js). */
  scene?: { id: string; caption: string };
  explain: string[];
  table?: { head: string[]; rows: string[][] };
  realWorld: string;
  tip: string;
  /** One line to remember (quick revision). */
  rule: string;
  quiz: McqQuestion[];
  /** Includes what people ask search engines and AI assistants about the topic. */
  faq: { q: string; a: string }[];
  interview: { level: 'beginner' | 'intermediate' | 'advanced'; q: string; a: string }[];
  /** `by` = who publishes it; default Microsoft Learn. */
  docs: { label: string; href: string; by?: string }[];
  /** 1200×630 share card (site path under public/, ending in /og.png) and its alt text. Default: og-default.png. */
  og?: ShareCard;
}

/** A share card: `image` is a site path such as /og/system-design/mobile/<domain>/<lesson>/og.png. */
export interface ShareCard { image: string; alt: string }
