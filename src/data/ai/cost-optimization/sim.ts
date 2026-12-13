/**
 * AIC-101 simulation data: levers, scenarios and illustrative model prices for CostSim and TokenCalc.
 * Prices are illustrative (per 1M tokens), chosen to keep the ratios real: small ≈ 1/15 of large,
 * output ≈ 4× input, cached input ≈ 10% of input, batch ≈ 50% off.
 */

export type CostLever = 'pcache' | 'scache' | 'trim' | 'cap' | 'route' | 'batch' | 'guard';
export type CostApp = 'chat' | 'docs' | 'agent' | 'report';

export interface CostScenario {
  id: string;
  icon: string;
  title: string;
  /** One line: what to watch. */
  teaches: string;
  /** Requests (agent: runs) per day per app. */
  volume: Record<CostApp, number>;
  /** Share of chat/docs questions that repeat a recent one (semantic cache can serve them). */
  repeat: number;
  /** Chat history tokens sent with each turn. */
  history: number;
  /** Agent steps per run when no loop guard is on. */
  agentSteps: number;
  /** Levers switched on when the scenario starts. */
  on?: CostLever[];
}

export const COST_LEVERS: { id: CostLever; icon: string; name: string; line: string }[] = [
  { id: 'pcache', icon: '📌', name: 'Prompt caching', line: 'The fixed system prompt is billed at ~10% when it repeats.' },
  { id: 'scache', icon: '⚡', name: 'Semantic cache', line: 'A repeated question gets a stored answer: no model call.' },
  { id: 'trim', icon: '✂️', name: 'Trim context', line: 'Summarise old chat, send 4 best chunks instead of 8.' },
  { id: 'cap', icon: '📏', name: 'Cap output', line: 'Max tokens and “answer briefly”: shorter answers.' },
  { id: 'route', icon: '🔀', name: 'Model router', line: 'Easy requests go to the small model; hard ones stay large.' },
  { id: 'batch', icon: '🌙', name: 'Batch jobs', line: 'Nightly reports run in a batch: half price, no rush.' },
  { id: 'guard', icon: '🛑', name: 'Agent budget', line: 'An agent run stops at 10 steps or $0.50.' },
];

export const COST_SCENARIOS: CostScenario[] = [
  { id: 'normal', icon: '☀️', title: 'Normal day', teaches: 'Every lever is off: this is the bill a first launch sends. Switch them on one at a time and watch the daily cost fall.', volume: { chat: 20000, docs: 5000, agent: 300, report: 2000 }, repeat: 0.25, history: 2400, agentSteps: 8 },
  { id: 'long-chats', icon: '🧵', title: 'Long chats', teaches: 'Users keep talking. Every turn resends the whole history, so input tokens grow with each message. Try “Trim context”.', volume: { chat: 20000, docs: 5000, agent: 300, report: 2000 }, repeat: 0.2, history: 9000, agentSteps: 8 },
  { id: 'faq', icon: '📣', title: 'FAQ flood', teaches: 'A product launch: thousands ask the same five questions. Which lever pays here?', volume: { chat: 70000, docs: 4000, agent: 300, report: 2000 }, repeat: 0.6, history: 1500, agentSteps: 8 },
  { id: 'runaway', icon: '🌀', title: 'Runaway agent', teaches: 'The research agent loops: it searches, rereads, searches again. Each step resends a growing context.', volume: { chat: 20000, docs: 5000, agent: 300, report: 2000 }, repeat: 0.25, history: 2400, agentSteps: 60 },
  { id: 'month-end', icon: '📊', title: 'Month-end reports', teaches: 'Finance runs 20,000 reports overnight. Nobody needs them in a second.', volume: { chat: 20000, docs: 5000, agent: 300, report: 20000 }, repeat: 0.25, history: 2400, agentSteps: 8 },
];

/** Illustrative prices in $ per 1M tokens. */
export const COST_MODELS = {
  small: { name: 'Small model', in: 0.15, out: 0.6, ms: 400 },
  large: { name: 'Large model', in: 2.5, out: 10, ms: 1400 },
  reason: { name: 'Reasoning model', in: 2, out: 8, ms: 4000 },
} as const;
