/**
 * AIS-102 LLM gateway platform: traffic scenarios for GatewaySim, the architecture for the
 * Build it game, pattern animations and design pickers. Company name is invented (Nestly).
 */
import type { GatewayDesign, GwScenario } from './types';
import type { Pattern, DesignOption } from '../mobile/types';

type Pick = { question: string; options: DesignOption[]; recommended: string };
const P = (id: string, icon: string, name: string, line: string, boxes: [string, string, string][], frames: Pattern['frames'], nodes: string[]): Pattern =>
  ({ id, icon, name, line, boxes: boxes.map(([b, i, l]) => ({ id: b, icon: i, label: l })), frames, nodes });
const opt = (name: string, how: string, pros: string, cons: string, when: string, verdict: DesignOption['verdict'], feedback: string): DesignOption => ({ name, how, pros, cons, when, verdict, feedback });

export const GW_SCENARIOS: GwScenario[] = [
  { id: 'normal', icon: '☀️', title: 'Normal day', teaches: 'Three apps share one front door. Watch the PTU fill first, then pay-as-you-go.', rates: { shop: 5, support: 3, batch: 2 }, faq: 0.2, attack: 0 },
  { id: 'flood', icon: '🌊', title: 'Batch job floods', teaches: 'The batch job sends 20 req/s. Turn the Token limit off and everyone suffers.', rates: { shop: 5, support: 3, batch: 20 }, faq: 0.1, attack: 0 },
  { id: 'outage', icon: '🌩️', title: 'Region outage', teaches: 'East US 2 is down. The router fails over to Sweden. Turn it off and see.', rates: { shop: 4, support: 2, batch: 2 }, faq: 0.1, attack: 0, down: ['ptu', 'east'] },
  { id: 'faq', icon: '⚡', title: 'FAQ storm', teaches: 'A sale: thousands ask the same questions. Turn the cache off and watch errors and cost.', rates: { shop: 16, support: 10, batch: 2 }, faq: 0.6, attack: 0 },
  { id: 'attack', icon: '🕵️', title: 'Prompt attacks', teaches: 'One in four prompts is an attack. Starts with safety OFF.', rates: { shop: 5, support: 3, batch: 2 }, faq: 0.1, attack: 0.25, off: ['safety'] },
  { id: 'leak', icon: '🔓', title: 'Leaked key', teaches: 'A key leaked on a public repo. Starts with auth OFF.', rates: { shop: 5, support: 3, batch: 2, leak: 8 }, faq: 0.1, attack: 0, off: ['auth'] },
  { id: 'peak', icon: '🛍️', title: 'Black Friday', teaches: 'Everything at once. All policies on: does it hold?', rates: { shop: 14, support: 8, batch: 6 }, faq: 0.45, attack: 0.05, down: ['ptu'] },
];

export const GATEWAY_DESIGN: GatewayDesign = {
  scenarios: GW_SCENARIOS,
  nodes: [
    { id: 'apps', label: 'Apps & agents', service: 'Shop, support, batch', role: 'Every team calls one endpoint', icon: '🧩', kind: 'mobile', x: 90, y: 320 },
    { id: 'apim', label: 'AI gateway', service: 'Azure API Management', role: 'Auth, limits, cache, safety, routing', icon: '🚪', kind: 'azure', x: 330, y: 320 },
    { id: 'entra', label: 'Identity', service: 'Microsoft Entra ID', role: 'Who is calling, which team', icon: '🔑', kind: 'azure', x: 330, y: 90 },
    { id: 'redis', label: 'Semantic cache', service: 'Azure Managed Redis', role: 'Answers by meaning, with TTL', icon: '⚡', kind: 'azure', x: 330, y: 550 },
    { id: 'safety', label: 'Content safety', service: 'Azure AI Content Safety', role: 'Prompt Shields before the model', icon: '🛡️', kind: 'azure', x: 580, y: 90 },
    { id: 'ptu', label: 'PTU deployment', service: 'Azure OpenAI (provisioned)', role: 'Reserved, predictable latency', icon: '🏎️', kind: 'azure', x: 820, y: 170 },
    { id: 'payg', label: 'Pay-as-you-go', service: 'Azure OpenAI (standard)', role: 'Spillover and second region', icon: '☁️', kind: 'azure', x: 820, y: 400 },
    { id: 'appi', label: 'Token metrics', service: 'Application Insights', role: 'Tokens per team, chargeback', icon: '📈', kind: 'azure', x: 580, y: 550 },
  ],
  steps: [
    { from: 'apps', to: 'apim', label: 'request', text: 'One endpoint for all apps.', lane: 'command' },
    { from: 'apim', to: 'entra', label: 'auth', text: 'Who is calling?', lane: 'auth' },
    { from: 'apim', to: 'redis', label: 'cache?', text: 'Seen this before?', lane: 'stream' },
    { from: 'apim', to: 'safety', label: 'shield', text: 'Safe prompt?', lane: 'auth' },
    { from: 'apim', to: 'ptu', label: 'route', text: 'Reserved first.', lane: 'command' },
    { from: 'apim', to: 'payg', label: 'spill', text: 'Then pay-as-you-go.', lane: 'push' },
    { from: 'apim', to: 'appi', label: 'metrics', text: 'Tokens per team.', lane: 'stream' },
  ],
  buildSlots: ['apim', 'entra', 'redis', 'safety', 'ptu', 'appi'],
  patterns: [],
};

/* ------------------------------------------------------------- patterns */
export const GW_PATTERNS_CORE: Pattern[] = [
  P('door', '🚪', 'One front door', 'Every app calls the gateway; nobody holds a model key.', [['a', '🧩', 'Apps'], ['g', '🚪', 'Gateway'], ['m', '✨', 'Models']], [
    { say: 'Apps use their own identity…', moves: [{ from: 'a', to: 'g', label: 'token' }] },
    { say: '…the gateway uses a managed identity to the model.', moves: [{ from: 'g', to: 'm', label: 'managed id', tone: 'fix' }] },
  ], ['apim', 'entra']),
  P('policy', '📋', 'Policies in order', 'Auth → limit → cache → safety → route → metrics.', [['i', '📥', 'In'], ['p', '📋', 'Policies'], ['o', '📤', 'Out']], [
    { say: 'Cheap checks first, expensive model last.', moves: [{ from: 'i', to: 'p', label: '6 checks' }, { from: 'p', to: 'o', label: 'route', tone: 'fix' }] },
  ], ['apim']),
  P('meter', '📈', 'Measure every token', 'Emit token metrics per app and team.', [['g', '🚪', 'Gateway'], ['i', '📈', 'Insights'], ['f', '💲', 'Finance']], [
    { say: 'Every response → token metric with team dimension.', moves: [{ from: 'g', to: 'i', label: 'tokens' }, { from: 'i', to: 'f', label: 'chargeback', tone: 'fix' }] },
  ], ['appi']),
];
export const GW_PATTERNS_LIMIT: Pattern[] = [
  P('tpm', '🎟️', 'Tokens per minute per app', 'Each app gets its own TPM budget.', [['b', '📊', 'Batch'], ['g', '🎟️', 'Limit'], ['s', '🛍️', 'Shop']], [
    { say: 'Batch goes over → 429 for batch only.', moves: [{ from: 'b', to: 'g', label: '20 req/s', tone: 'bad' }, { from: 'g', to: 'b', label: '429', tone: 'fix' }] },
    { say: 'Shop is untouched.', moves: [{ from: 's', to: 'g', label: 'ok', tone: 'fix' }] },
  ], ['apim']),
  P('quota', '📅', 'Monthly quota', 'A token quota per team per month, like a budget.', [['t', '👥', 'Team'], ['q', '📅', 'Quota'], ['m', '✨', 'Model']], [
    { say: 'Over budget → 403 until next month or approval.', moves: [{ from: 't', to: 'q', label: '1.2M', tone: 'bad' }, { from: 'q', to: 't', label: '403', tone: 'fix' }] },
  ], ['apim']),
  P('estimate', '🧮', 'Estimate before sending', 'Count prompt tokens at the gateway; reject huge prompts early.', [['a', '🧩', 'App'], ['g', '🧮', 'Estimate'], ['m', '✨', 'Model']], [
    { say: '80k-token prompt rejected before it costs anything.', moves: [{ from: 'a', to: 'g', label: '80k', tone: 'bad' }, { from: 'g', to: 'a', label: '413', tone: 'fix' }] },
  ], ['apim']),
];
export const GW_PATTERNS_ROUTE: Pattern[] = [
  P('spill', '🏎️', 'PTU first, then spill', 'Fill reserved capacity, overflow to pay-as-you-go.', [['g', '🔀', 'Router'], ['p', '🏎️', 'PTU'], ['s', '☁️', 'PAYG']], [
    { say: 'PTU has room.', moves: [{ from: 'g', to: 'p', label: 'req', tone: 'fix' }] },
    { say: 'PTU full (429) → spill to PAYG.', moves: [{ from: 'g', to: 'p', label: 'full', tone: 'bad' }, { from: 'g', to: 's', label: 'spill', tone: 'fix' }] },
  ], ['ptu', 'payg']),
  P('failover', '🌍', 'Region failover', 'A circuit breaker marks a region unhealthy and routes away.', [['g', '🔀', 'Router'], ['e', '🇺🇸', 'East'], ['w', '🇸🇪', 'Sweden']], [
    { say: 'East fails 3 times → circuit open.', moves: [{ from: 'g', to: 'e', label: '503', tone: 'bad' }] },
    { say: 'Traffic to Sweden.', moves: [{ from: 'g', to: 'w', label: 'ok', tone: 'fix' }] },
  ], ['payg']),
  P('retry', '🔁', 'Retry with Retry-After', 'Honour the backend’s Retry-After instead of hammering.', [['g', '🔀', 'Router'], ['m', '✨', 'Model'], ['a', '🧩', 'App']], [
    { say: '429 with Retry-After: 2 s.', moves: [{ from: 'm', to: 'g', label: '429', tone: 'bad' }] },
    { say: 'Try another backend now, or wait 2 s.', moves: [{ from: 'g', to: 'a', label: 'ok', tone: 'fix' }] },
  ], ['apim']),
];
export const GW_PATTERNS_CACHE: Pattern[] = [
  P('semantic', '⚡', 'Cache by meaning', 'Similar prompts (score ≥ 0.95) reuse the answer.', [['a', '🧩', 'App'], ['c', '⚡', 'Cache'], ['m', '✨', 'Model']], [
    { say: '“Return policy?” first time → model.', moves: [{ from: 'a', to: 'c', label: 'miss' }, { from: 'c', to: 'm', label: '1.5k tok' }] },
    { say: '“How do returns work?” → hit.', moves: [{ from: 'c', to: 'a', label: 'hit', tone: 'fix' }] },
  ], ['redis']),
  P('partition', '🧱', 'Partition the cache', 'Cache per app or tenant; never share personal answers.', [['a', '🛍️', 'Shop'], ['c', '⚡', 'Cache'], ['b', '🎧', 'Support']], [
    { say: 'Keys include the app, so answers never cross teams.', moves: [{ from: 'a', to: 'c', label: 'shop:*' }, { from: 'b', to: 'c', label: 'support:*', tone: 'fix' }] },
  ], ['redis']),
  P('ttl', '⏳', 'Expire with TTL', 'Policies change; cached answers must expire.', [['c', '⚡', 'Cache'], ['t', '⏳', 'TTL'], ['m', '✨', 'Model']], [
    { say: 'After 1 h the entry expires and is regenerated.', moves: [{ from: 't', to: 'c', label: 'expire', tone: 'fix' }] },
  ], ['redis']),
];
export const GW_PATTERNS_SAFETY: Pattern[] = [
  P('shield', '🛡️', 'Shield at the door', 'Check prompts once at the gateway for every app.', [['a', '🧩', 'Apps'], ['s', '🛡️', 'Shields'], ['m', '✨', 'Model']], [
    { say: 'Attack blocked before any model call.', moves: [{ from: 'a', to: 's', label: 'jailbreak', tone: 'bad' }, { from: 's', to: 'a', label: '400', tone: 'fix' }] },
  ], ['safety']),
  P('pii', '🙈', 'Mask before logging', 'Redact personal data before prompts reach logs.', [['g', '🚪', 'Gateway'], ['r', '🙈', 'Redact'], ['l', '📊', 'Logs']], [
    { say: 'Email and card masked.', moves: [{ from: 'g', to: 'r', label: 'prompt' }, { from: 'r', to: 'l', label: 'masked', tone: 'fix' }] },
  ], ['appi']),
  P('keys', '🔑', 'No keys in apps', 'Apps use Entra tokens; the gateway uses managed identity.', [['a', '🧩', 'App'], ['g', '🚪', 'Gateway'], ['m', '✨', 'Model']], [
    { say: 'A leaked app token is scoped and revocable…', moves: [{ from: 'a', to: 'g', label: 'token' }] },
    { say: '…the model key never leaves Azure.', moves: [{ from: 'g', to: 'm', label: 'MI', tone: 'fix' }] },
  ], ['entra']),
];
export const GW_PATTERNS_TENANT: Pattern[] = [
  P('products', '📦', 'A product per team', 'Each team subscribes to a product with its own limits.', [['t', '👥', 'Team A'], ['p', '📦', 'Product'], ['g', '🚪', 'Gateway']], [
    { say: 'Team A: 50k TPM, models X and Y only.', moves: [{ from: 't', to: 'p', label: 'subscribe' }, { from: 'p', to: 'g', label: 'limits', tone: 'fix' }] },
  ], ['apim']),
  P('allow', '✅', 'Model allow list', 'Teams can only call the models they are approved for.', [['t', '👥', 'Team'], ['g', '🚪', 'Gateway'], ['m', '✨', 'Big model']], [
    { say: 'Not approved for the big model → 403.', moves: [{ from: 't', to: 'g', label: 'big-model', tone: 'bad' }, { from: 'g', to: 't', label: '403', tone: 'fix' }] },
  ], ['apim']),
  P('stream', '🌊', 'Stream through', 'Pass server-sent events through; first token in ~300 ms.', [['m', '✨', 'Model'], ['g', '🚪', 'Gateway'], ['a', '🧩', 'App']], [
    { say: 'Tokens flow as they are made.', moves: [{ from: 'm', to: 'g', label: 'tok tok' }, { from: 'g', to: 'a', label: 'tok tok', tone: 'fix' }] },
  ], ['apim']),
];
export const GW_PATTERNS_ROLLOUT: Pattern[] = [
  P('alias', '🏷️', 'Model aliases', 'Apps call “chat-default”; the gateway maps it to a version.', [['a', '🧩', 'App'], ['g', '🏷️', 'Alias'], ['m', '✨', 'v2']], [
    { say: 'Upgrade the model without touching apps.', moves: [{ from: 'a', to: 'g', label: 'chat-default' }, { from: 'g', to: 'm', label: 'v2', tone: 'fix' }] },
  ], ['apim']),
  P('canary', '🐤', 'Canary 5%', 'Send 5% to the new version, compare, then ramp.', [['g', '🚪', 'Gateway'], ['o', '✨', 'v1 95%'], ['n', '🆕', 'v2 5%']], [
    { say: 'Split by weight.', moves: [{ from: 'g', to: 'o', label: '95%' }, { from: 'g', to: 'n', label: '5%', tone: 'fix' }] },
  ], ['ptu', 'payg']),
  P('gate', '🚦', 'Eval gate', 'No ramp-up unless eval scores hold.', [['n', '🆕', 'v2'], ['e', '🧪', 'Eval'], ['r', '🚦', 'Ramp']], [
    { say: 'Scores drop → roll back.', moves: [{ from: 'n', to: 'e', label: 'scores' }, { from: 'e', to: 'r', label: 'stop', tone: 'bad' }] },
  ], ['appi']),
];

/* -------------------------------------------------------------- pickers */
export const GW_PICK_WHY: Pick = {
  question: 'Five teams want to use Azure OpenAI. How do they connect?', recommended: 'One shared AI gateway',
  options: [
    opt('Each team gets the model key', 'Keys in each app’s config.', 'Fast to start.', 'Keys leak, no limits per team, no single view of cost.', 'A weekend prototype.', 'bad', 'Keys spread everywhere and one team can drain the shared quota.'),
    opt('Each team builds its own proxy', 'Five small proxies.', 'Team control.', 'Five ways to do limits, caching and safety; drift.', 'Rarely.', 'ok', 'Works, but you rebuild the same policies five times.'),
    opt('One shared AI gateway', 'API Management in front of all models: identity, limits, cache, safety, routing, metrics.', 'One place for policy and cost.', 'A platform team owns it.', 'Two or more apps.', 'best', 'Right. One front door, consistent rules, clear chargeback.'),
  ],
};
export const GW_PICK_LIMIT: Pick = {
  question: 'A batch job keeps starving the shop agent. Fix?', recommended: 'Token limit per app',
  options: [
    opt('Ask the batch team to slow down', 'An email.', 'Free.', 'Happens again next week.', 'Never alone.', 'bad', 'Hope is not a rate limit.'),
    opt('Token limit per app', 'llm-token-limit keyed on the app’s subscription.', 'Batch gets 429s, shop is safe.', 'Batch must retry or queue.', 'Always.', 'best', 'Right. Isolation by budget.'),
    opt('Buy more capacity', 'More PTU.', 'Everyone faster.', 'The batch job grows to fill it.', 'After limits are in place.', 'ok', 'Capacity without limits just moves the problem.'),
  ],
};
export const GW_PICK_ROUTE: Pick = {
  question: 'You have one PTU deployment and peak traffic exceeds it. Best routing?', recommended: 'PTU first, spill to pay-as-you-go',
  options: [
    opt('PTU only', 'Return 429 when full.', 'Predictable cost.', 'Users see errors at peak.', 'Internal tools.', 'bad', 'You paid for capacity and still fail at peak.'),
    opt('PTU first, spill to pay-as-you-go', 'Priority backend pool; on 429 route to PAYG, second region for failover.', 'Cheap base, elastic peak, survives a region outage.', 'Two deployments to manage.', 'Production.', 'best', 'Right. Reserved for the base, elastic for the peaks.'),
    opt('Pay-as-you-go only', 'No reservation.', 'Simple.', 'Latency varies; costly at steady high load.', 'Low or spiky traffic.', 'ok', 'Fine when small; PTU pays off at steady volume.'),
  ],
};
export const GW_PICK_CACHE: Pick = {
  question: 'What should the semantic cache store?', recommended: 'General answers, per app, with TTL',
  options: [
    opt('Everything', 'Cache all prompts and answers.', 'Max hit rate.', 'Personal answers leak between users.', 'Never.', 'bad', '“Where is my order?” must never be answered from someone else’s cache.'),
    opt('General answers, per app, with TTL', 'FAQ-style prompts, keyed by app, expire after an hour.', 'Big savings, no leaks.', 'Lower hit rate.', 'Most apps.', 'best', 'Right. Safe and still saves a lot.'),
    opt('Nothing', 'No cache.', 'Simple.', 'Pay for the same answer thousands of times.', 'Highly personal apps.', 'ok', 'Safe, but expensive at scale.'),
  ],
};
export const GW_PICK_SAFETY: Pick = {
  question: 'Where should prompt shielding run?', recommended: 'At the gateway, plus app-specific checks',
  options: [
    opt('Each app, its own way', 'Every team picks a library.', 'Flexible.', 'Gaps and drift; one team forgets.', 'Rarely.', 'bad', 'Inconsistent safety is no safety.'),
    opt('At the gateway, plus app-specific checks', 'llm-content-safety policy for all; apps add domain rules.', 'Baseline for everyone, extras where needed.', 'Small latency.', 'Always.', 'best', 'Right. A floor at the door, extra locks inside.'),
    opt('Only in the model’s system prompt', '“Refuse harmful requests.”', 'Free.', 'Prompts are advice.', 'Never alone.', 'bad', 'Text instructions can be overridden.'),
  ],
};
export const GW_PICK_OBS: Pick = {
  question: 'Finance asks which team spent $40k on tokens. You…', recommended: 'Emit token metrics with team dimensions',
  options: [
    opt('Read the Azure bill', 'One line for the deployment.', 'No work.', 'No per-team split.', 'Never enough.', 'bad', 'The bill can’t see teams behind a shared deployment.'),
    opt('Emit token metrics with team dimensions', 'llm-emit-token-metric with app, team and model dimensions.', 'Chargeback, alerts, trends.', 'A dashboard to build.', 'Always.', 'best', 'Right. Measure at the door.'),
    opt('Separate deployment per team', 'One model deployment each.', 'Clean billing.', 'Quota fragmentation and waste.', 'Strict isolation needs.', 'ok', 'Clean, but wasteful; metrics give the split without it.'),
  ],
};
export const GW_PICK_TENANT: Pick = {
  question: 'A new team wants access to the most expensive model. How?', recommended: 'Product with allow list and quota',
  options: [
    opt('Give them the key', 'Share the deployment key.', 'Instant.', 'No limits, no audit.', 'Never.', 'bad', 'Keys bypass every policy.'),
    opt('Product with allow list and quota', 'Subscribe to a gateway product: approved models, TPM, monthly quota.', 'Controlled, audited, billable.', 'Approval step.', 'Always.', 'best', 'Right. Access as configuration, not as secrets.'),
    opt('Separate Azure subscription', 'Their own everything.', 'Full isolation.', 'Duplicate platform work.', 'Regulated isolation.', 'ok', 'Heavy; use when rules demand it.'),
  ],
};
export const GW_PICK_ROLLOUT: Pick = {
  question: 'A new model version is out. How do you move 40 apps to it?', recommended: 'Alias + canary + eval gate',
  options: [
    opt('Ask every team to change config', '40 pull requests.', 'Explicit.', 'Months of drift.', 'Never.', 'bad', 'Upgrades should not need 40 teams.'),
    opt('Swap everyone at once', 'Change the deployment.', 'Fast.', 'Regressions hit everyone.', 'Never.', 'bad', 'One bad version breaks 40 apps.'),
    opt('Alias + canary + eval gate', 'Apps call an alias; the gateway shifts 5% → 50% → 100% while evals hold.', 'Safe, central, reversible.', 'Platform work.', 'Always.', 'best', 'Right. Central control, gradual risk.'),
  ],
};

/** Eval set for a model-version canary: v1 = current version, v2 = new version behind the alias. */
export const GW_EVAL_ROWS: import('../ai-shopping-agent/types').EvalRow[] = [
  { q: 'Shop agent: 3 picks under $100', a: { grounded: true, tool: true, note: 'ok' }, b: { grounded: true, tool: true, note: 'ok' } },
  { q: 'Support bot: return policy', a: { grounded: true, tool: true, note: 'ok' }, b: { grounded: true, tool: true, note: 'shorter, ok' } },
  { q: 'Batch: classify 100 reviews (JSON)', a: { grounded: true, tool: true, note: 'valid JSON' }, b: { grounded: true, tool: false, note: 'broken JSON ✗' } },
  { q: 'Shop agent: compare 2 boots', a: { grounded: false, tool: true, note: 'missed a spec' }, b: { grounded: true, tool: true, note: 'better' } },
  { q: 'Support bot: refund rules', a: { grounded: true, tool: true, note: 'ok' }, b: { grounded: true, tool: true, note: 'ok' } },
  { q: 'Search rewrite: “wide feet”', a: { grounded: true, tool: true, note: 'ok' }, b: { grounded: true, tool: true, note: 'ok' } },
];
