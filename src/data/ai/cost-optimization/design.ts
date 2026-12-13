/**
 * AIC-101 design kit: the cost-aware AI platform for the Build it game, pattern animations per
 * lesson, user flows and use cases. Same shapes as the AI System Design courses. The company is
 * invented (Brightdesk, a help-desk SaaS); numbers are illustrative.
 */
import type { ArchNode, ArchStep, Pattern } from '../../system-design/mobile/types';
import type { UserFlowDef } from '../../../components/sysdesign/UserFlow.astro';
import type { UseCase } from '../../../components/sysdesign/UseCases.astro';

const P = (id: string, icon: string, name: string, line: string, boxes: [string, string, string][], frames: Pattern['frames'], nodes: string[]): Pattern =>
  ({ id, icon, name, line, boxes: boxes.map(([b, i, l]) => ({ id: b, icon: i, label: l })), frames, nodes });

export const AIC_DESIGN: { nodes: ArchNode[]; steps: ArchStep[]; buildSlots: string[] } = {
  nodes: [
    { id: 'apps', label: 'Apps & agents', service: 'Chat, doc Q&A, agent', role: 'Every feature calls one endpoint', icon: '🧩', kind: 'mobile', x: 90, y: 320 },
    { id: 'apim', label: 'AI gateway', service: 'Azure API Management', role: 'Tags, limits, cache, routing', icon: '🚪', kind: 'azure', x: 330, y: 320 },
    { id: 'redis', label: 'Semantic cache', service: 'Azure Managed Redis', role: 'Repeated questions answered for free', icon: '⚡', kind: 'azure', x: 330, y: 560 },
    { id: 'small', label: 'Small model', service: 'Azure OpenAI (mini)', role: 'Easy requests, a fraction of the price', icon: '🐇', kind: 'azure', x: 640, y: 120 },
    { id: 'large', label: 'Large model', service: 'Azure OpenAI (standard)', role: 'Hard requests only', icon: '🐘', kind: 'azure', x: 640, y: 320 },
    { id: 'batch', label: 'Batch jobs', service: 'Azure OpenAI Batch', role: 'Work that can wait, at a discount', icon: '🌙', kind: 'azure', x: 640, y: 520 },
    { id: 'appi', label: 'Token metrics', service: 'Application Insights', role: 'Tokens and $ per feature, team, user', icon: '📈', kind: 'azure', x: 330, y: 90 },
    { id: 'budget', label: 'Budgets & alerts', service: 'Cost Management', role: 'Budgets, anomaly alerts, chargeback', icon: '🔔', kind: 'azure', x: 900, y: 90 },
  ],
  steps: [
    { from: 'apps', to: 'apim', label: 'request + tags', text: 'Every call carries feature, team and user.', lane: 'command' },
    { from: 'apim', to: 'redis', label: 'seen it?', text: 'A repeated question is answered from cache.', lane: 'stream' },
    { from: 'apim', to: 'small', label: 'easy', text: 'Easy requests go to the small model.', lane: 'command' },
    { from: 'apim', to: 'large', label: 'hard', text: 'Hard requests go to the large model.', lane: 'command' },
    { from: 'apim', to: 'batch', label: 'can wait', text: 'Night jobs go to batch at half price.', lane: 'push' },
    { from: 'apim', to: 'appi', label: 'tokens · $', text: 'Tokens and cost logged with the tags.', lane: 'stream' },
    { from: 'appi', to: 'budget', label: 'spend', text: 'Budgets and alerts watch the spend.', lane: 'push' },
  ],
  buildSlots: ['apim', 'redis', 'small', 'large', 'batch', 'appi', 'budget'],
};

/* ------------------------------------------------------------- patterns */
export const AIC_PATTERNS_BILL: Pattern[] = [
  P('meters', '🧾', 'Four meters', 'Input, cached input, output, reasoning: each has its own price.', [['p', '📥', 'Prompt'], ['m', '✨', 'Model'], ['r', '🧾', 'Receipt']], [
    { say: '3,000 tokens in: everything you send is billed.', moves: [{ from: 'p', to: 'm', label: '3,000 in' }] },
    { say: '600 tokens out, at 4× the price.', moves: [{ from: 'm', to: 'r', label: '600 out', tone: 'bad' }] },
    { say: 'Receipt: 1.35 ¢. Output is 17% of tokens, 44% of cost.', moves: [{ from: 'r', to: 'p', label: '$0.0135', tone: 'fix' }] },
  ], ['large']),
  P('resend', '🔁', 'You pay for repeats', 'The same system prompt is billed on every call.', [['a', '🧩', 'App'], ['m', '✨', 'Model']], [
    { say: 'Call 1: system prompt + question.', moves: [{ from: 'a', to: 'm', label: '2,000 + 200' }] },
    { say: 'Call 2: the same 2,000 again.', moves: [{ from: 'a', to: 'm', label: '2,000 + 200', tone: 'bad' }] },
    { say: 'Prompt caching bills the repeat at a fraction (Module 2).', moves: [{ from: 'a', to: 'm', label: 'cached', tone: 'fix' }] },
  ], ['apim']),
  P('think', '🧠', 'Hidden thinking', 'Reasoning tokens are billed as output, though nobody sees them.', [['q', '❓', 'Question'], ['t', '🧠', 'Thinking'], ['a', '💬', 'Answer']], [
    { say: 'A simple question…', moves: [{ from: 'q', to: 't', label: '“hello”' }] },
    { say: '…2,000 thinking tokens, then a 20-token answer.', moves: [{ from: 't', to: 'a', label: '2,020 out', tone: 'bad' }] },
    { say: 'Use a reasoning model only where it is needed.', moves: [{ from: 'q', to: 'a', label: 'small model', tone: 'fix' }] },
  ], ['small', 'large']),
];
export const AIC_PATTERNS_UNIT: Pattern[] = [
  P('per-user', '👤', 'Cost per user', 'Cost per request × requests per user per month.', [['r', '🧾', '2 ¢ / ask'], ['u', '👤', '3 asks/day'], ['m', '📅', 'Month']], [
    { say: '2 ¢ × 3 a day × 30 days…', moves: [{ from: 'r', to: 'u', label: '× 3' }, { from: 'u', to: 'm', label: '× 30' }] },
    { say: '…= $1.78 a month in a $12 plan. Healthy.', moves: [{ from: 'm', to: 'r', label: '$1.78', tone: 'fix' }] },
  ], ['apps']),
  P('heavy', '🐋', 'The heavy tail', 'A few heavy users make most of the calls.', [['l', '🙂', '95% users'], ['h', '🐋', '5% users'], ['b', '💸', 'Bill']], [
    { say: 'Most users: a few calls each.', moves: [{ from: 'l', to: 'b', label: '45%' }] },
    { say: 'Heavy users: the other half of the bill.', moves: [{ from: 'h', to: 'b', label: '55%', tone: 'bad' }] },
    { say: 'Fair-use limit + Pro tier.', moves: [{ from: 'h', to: 'b', label: 'capped', tone: 'fix' }] },
  ], ['apim']),
  P('margin', '⚖️', 'Margin check', 'AI cost per user ÷ revenue per user.', [['c', '💸', 'AI cost'], ['r', '💰', 'Revenue'], ['v', '⚖️', 'Verdict']], [
    { say: '$1.78 of $12 = 15%: fine.', moves: [{ from: 'c', to: 'v', label: '15%', tone: 'fix' }] },
    { say: '$24 of $12 = 200%: every heavy user loses money.', moves: [{ from: 'r', to: 'v', label: '200%', tone: 'bad' }] },
  ], []),
];
export const AIC_PATTERNS_OBS: Pattern[] = [
  P('tag', '🏷️', 'Tag every call', 'feature · team · user · prompt version on each request.', [['a', '🧩', 'App'], ['g', '🚪', 'Gateway'], ['i', '📈', 'Metrics']], [
    { say: 'The call arrives…', moves: [{ from: 'a', to: 'g', label: 'POST /chat' }] },
    { say: '…the gateway adds the tags and the token counts.', moves: [{ from: 'g', to: 'i', label: 'doc-qa · Sales · u-7', tone: 'fix' }] },
  ], ['apim', 'appi']),
  P('usage', '📋', 'Log real usage', 'Take token counts from the response, not from a guess.', [['m', '✨', 'Model'], ['g', '🚪', 'Gateway'], ['l', '📋', 'Log']], [
    { say: 'Response includes usage: 6,512 in · 344 out.', moves: [{ from: 'm', to: 'g', label: 'usage' }] },
    { say: 'Priced at log time: $0.0197.', moves: [{ from: 'g', to: 'l', label: '$0.0197', tone: 'fix' }] },
  ], ['appi']),
  P('alert', '🚨', 'Alert on spikes', 'Per-run caps and daily baselines fire the same day.', [['l', '📋', 'Log'], ['a', '🚨', 'Alert'], ['o', '🧑‍💻', 'On-call']], [
    { say: 'One agent run costs $1.27.', moves: [{ from: 'l', to: 'a', label: '> $0.50', tone: 'bad' }] },
    { say: 'Alert at 14:17, fixed by 15:00.', moves: [{ from: 'a', to: 'o', label: 'page', tone: 'fix' }] },
  ], ['budget']),
];
export const AIC_PATTERNS_GATEWAY: Pattern[] = [
  P('door', '🚪', 'One door for every call', 'Apps call one endpoint; the gateway meters and controls.', [['a', '🧩', '8 apps'], ['g', '🚪', 'Gateway'], ['m', '✨', 'Models']], [
    { say: 'Every app, one endpoint.', moves: [{ from: 'a', to: 'g', label: 'all calls' }] },
    { say: 'Tags, limits, cache, routing in one place.', moves: [{ from: 'g', to: 'm', label: 'controlled', tone: 'fix' }] },
  ], ['apim']),
  P('alias', '🏷️', 'Model alias', 'Apps call “chat-default”; the gateway picks the model.', [['a', '🧩', 'App'], ['g', '🚪', 'Alias'], ['n', '🆕', 'New model']], [
    { say: 'App asks for chat-default.', moves: [{ from: 'a', to: 'g', label: 'chat-default' }] },
    { say: 'Cheaper model released: change one alias, no app deploys.', moves: [{ from: 'g', to: 'n', label: '-50%', tone: 'fix' }] },
  ], ['apim', 'small', 'large']),
  P('split', '✂️', 'Gateway vs app', 'Gateway: meter, limit, cache, route. App: trim prompt, shorten answers.', [['g', '🚪', 'Gateway'], ['x', '🧩', 'App'], ['s', '💰', 'Savings']], [
    { say: 'Gateway saves on every app at once…', moves: [{ from: 'g', to: 's', label: 'cache · route', tone: 'fix' }] },
    { say: '…the app trims what only it understands.', moves: [{ from: 'x', to: 's', label: 'trim · cap', tone: 'fix' }] },
  ], ['apim', 'apps']),
];

/* ------------------------------------------------------------- user flows */
export const AIC_FLOWS: UserFlowDef[] = [
  {
    id: 'receipt', icon: '🧾', persona: 'One chat’s receipt', goal: 'A customer asks Brightdesk’s help chat how to reset a password.',
    outcome: '1.1 seconds, 0.4 ¢, every token logged with its tags.',
    steps: [
      { screen: '💬', title: 'Ask', user: 'Types “How do I reset my password?”', system: 'App sends prompt + tags: help-chat · Support · u-1.', services: ['API Management'], ms: 10 },
      { screen: '⚡', title: 'Cache', user: '—', system: 'Similar question asked 40 times today: no exact match, close enough? No.', services: ['Azure Managed Redis'], ms: 8 },
      { screen: '🔀', title: 'Route', user: '—', system: 'Easy how-to: small model.', services: ['API Management'], ms: 2, tone: 'fix' },
      { screen: '🐇', title: 'Answer', user: 'Gets 4 short steps.', system: '2,400 in (2,000 cached) · 180 out.', services: ['Azure OpenAI (mini)'], ms: 900, tone: 'fix' },
      { screen: '📈', title: 'Log', user: '—', system: 'Tokens and $0.004 stored with the tags.', services: ['Application Insights'], ms: 2 },
    ],
  },
  {
    id: 'finance', icon: '💼', persona: 'Finance asks “who spent it?”', goal: 'The AI line doubled this month. The CFO wants names by Friday.',
    outcome: 'Answer in 10 minutes, fix in one day.',
    steps: [
      { screen: '📊', title: 'Open', user: 'Opens the AI cost dashboard.', system: 'Cost by feature, last 30 days.', services: ['Application Insights'], ms: 0 },
      { screen: '🔎', title: 'Drill', user: 'Clicks the biggest bar: research-agent.', system: 'Split by user: u-7 is 82% since the 12th.', services: ['Application Insights'], ms: 0, tone: 'bad' },
      { screen: '🧑‍💻', title: 'Fix', user: 'Research team caps steps per run.', system: 'Cost per run back to $0.13.', services: ['API Management'], ms: 0, tone: 'fix' },
      { screen: '🔔', title: 'Guard', user: 'Adds an alert.', system: 'Any run over $0.50 pages the owner.', services: ['Cost Management'], ms: 0, tone: 'fix' },
    ],
  },
  {
    id: 'heavy', icon: '🐋', persona: 'The heavy customer', goal: 'A law firm on the $12 plan asks 400 questions a day.',
    outcome: 'The firm upgrades; margin back to healthy.',
    steps: [
      { screen: '📈', title: 'Spot', user: '—', system: 'Per-tenant cost: $237 this month on a $12 plan.', services: ['Application Insights'], ms: 0, tone: 'bad' },
      { screen: '🎟️', title: 'Limit', user: 'Hits the fair-use limit at 100 a day.', system: 'Gateway quota per tenant.', services: ['API Management'], ms: 0 },
      { screen: '⬆️', title: 'Upgrade', user: 'Moves to Pro at $199.', system: 'Higher quota for the Pro plan.', services: ['API Management'], ms: 0, tone: 'fix' },
    ],
  },
];

export const AIC_USECASES: UseCase[] = [
  { icon: '💬', title: 'Help chat', who: 'SaaS support', problem: 'Every chat on the large model, long answers.', solution: 'Small model for how-tos, shorter answers.', metric: { label: 'Cost per chat', before: 1.4, after: 0.4, unit: '¢', better: 'lower' }, patterns: ['Model routing', 'Output cap', 'Four meters'] },
  { icon: '📄', title: 'Ask your documents', who: 'B2B knowledge tool', problem: 'Heavy tenants cost more than they pay.', solution: 'Cost per tenant, fair use, Pro tier.', metric: { label: 'Margin on heavy tenants', before: -100, after: 40, unit: '%', better: 'higher' }, patterns: ['Cost per user', 'Heavy tail', 'Quota'] },
  { icon: '🔎', title: 'Research agent', who: 'Analytics team', problem: 'One looping run cost $29 in an afternoon.', solution: 'Tags, per-run alert, step cap.', metric: { label: 'Cost per run', before: 1.27, after: 0.13, unit: '$', better: 'lower' }, patterns: ['Tag every call', 'Alert on spikes'] },
  { icon: '🏢', title: 'Eight teams, one bill', who: 'Platform team', problem: 'Nobody knew who spent what.', solution: 'One gateway, tags, chargeback.', metric: { label: 'Spend you can explain', before: 20, after: 100, unit: '%', better: 'higher' }, patterns: ['One door', 'Tag every call'] },
  { icon: '🆕', title: 'Cheaper model release', who: 'Any team', problem: 'Switching models meant 8 app deploys.', solution: 'Model alias at the gateway.', metric: { label: 'Days to switch', before: 21, after: 1, unit: 'days', better: 'lower' }, patterns: ['Model alias'] },
  { icon: '📊', title: 'Nightly reports', who: 'Finance ops', problem: 'Real-time prices for work read next morning.', solution: 'Batch jobs at a discount.', metric: { label: 'Report cost', before: 100, after: 50, unit: '%', better: 'lower' }, patterns: ['Batch jobs'] },
];
