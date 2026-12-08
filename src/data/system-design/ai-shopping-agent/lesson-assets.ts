/**
 * Per-lesson animation sets: PatternGallery cards, "Choose a design" pickers and the eval board.
 * Short captions only; the animation carries the idea.
 */
import type { Pattern, DesignOption } from '../mobile/types';
import type { EvalRow } from './types';

type Pick = { question: string; options: DesignOption[]; recommended: string };
const P = (id: string, icon: string, name: string, line: string, boxes: [string, string, string][], frames: Pattern['frames'], nodes: string[]): Pattern =>
  ({ id, icon, name, line, boxes: boxes.map(([b, i, l]) => ({ id: b, icon: i, label: l })), frames, nodes });
const opt = (name: string, how: string, pros: string, cons: string, when: string, verdict: DesignOption['verdict'], feedback: string): DesignOption => ({ name, how, pros, cons, when, verdict, feedback });

/* ------------------------------------------------------------- patterns */
export const PATTERNS_REQ: Pattern[] = [
  P('scope', '📜', 'Allowed actions list', 'Write down what the agent may do, and what it may never do.', [['u', '🧑', 'Shopper'], ['a', '🧠', 'Agent'], ['x', '🚫', 'Refunds']], [
    { say: 'Search, compare, cart: allowed.', moves: [{ from: 'u', to: 'a', label: 'find shoes', tone: 'ok' }] },
    { say: 'Refunds: out of scope on day one. Hand over to a person.', moves: [{ from: 'a', to: 'x', label: 'refund?', tone: 'bad' }, { from: 'a', to: 'u', label: 'human agent', tone: 'fix' }] },
  ], ['agent']),
  P('budget', '⏱️', 'Latency budget', 'Split the 4-second target across every hop.', [['g', '🚪', 'Gateway'], ['m', '✨', 'Model'], ['t', '🔧', 'Tools']], [
    { say: 'Two model calls ≈ 1.6 s.', moves: [{ from: 'g', to: 'm', label: '1.6 s' }] },
    { say: 'Tools in parallel ≈ 0.3 s. The rest is headroom.', moves: [{ from: 'm', to: 't', label: '0.3 s', tone: 'fix' }] },
  ], ['model', 'gateway']),
  P('success', '🎯', 'Measurable success', '“Helpful” is not a requirement. “0 made-up products” is.', [['q', '❓', 'Question'], ['a', '💬', 'Answer'], ['c', '✅', 'Check']], [
    { say: 'Every answer is checked against tool results.', moves: [{ from: 'q', to: 'a', label: 'answer' }, { from: 'a', to: 'c', label: 'grounded?', tone: 'fix' }] },
  ], ['safety']),
];

export const PATTERNS_MEMORY: Pattern[] = [
  P('trim', '✂️', 'Trim the thread', 'Keep recent turns, summarise older ones.', [['t', '💬', '40 turns'], ['s', '📝', 'Summary'], ['m', '✨', 'Model']], [
    { say: 'Old turns become a short summary.', moves: [{ from: 't', to: 's', label: 'summarise' }] },
    { say: 'The model sees summary + last 10 turns.', moves: [{ from: 's', to: 'm', label: '2k tokens', tone: 'fix' }] },
  ], ['memory']),
  P('consent', '🙋', 'Save with consent', 'Long-term memory is written only when the shopper agrees.', [['a', '🧠', 'Agent'], ['u', '🧑', 'Shopper'], ['p', '👤', 'Profile']], [
    { say: '“Remember size 9?”', moves: [{ from: 'a', to: 'u', label: 'remember?' }] },
    { say: 'Yes → saved, visible, deletable.', moves: [{ from: 'u', to: 'a', label: 'yes', tone: 'fix' }, { from: 'a', to: 'p', label: 'size 9', tone: 'fix' }] },
  ], ['memory', 'shopper']),
  P('relevant', '🎯', 'Load only what matters', 'Retrieve the memories this request needs, not the whole profile.', [['q', '❓', 'Coffee?'], ['p', '👤', 'Profile'], ['m', '✨', 'Model']], [
    { say: 'Coffee request → coffee memories only.', moves: [{ from: 'q', to: 'p', label: 'coffee' }, { from: 'p', to: 'm', label: '“500 g ok”', tone: 'fix' }] },
  ], ['memory']),
];

export const PATTERNS_GUARD: Pattern[] = [
  P('layers', '🧅', 'Layers, not one wall', 'Input shield, tool checks, output check, approval. Any one can fail.', [['i', '📥', 'Input'], ['t', '🔧', 'Tools'], ['o', '📤', 'Output']], [
    { say: 'An attack slips past the input check…', moves: [{ from: 'i', to: 't', label: 'attack', tone: 'bad' }] },
    { say: '…and the tool policy still blocks it.', moves: [{ from: 't', to: 'o', label: 'blocked', tone: 'fix' }] },
  ], ['safety', 'gateway']),
  P('least', '🔐', 'Least privilege per step', 'Summarising reviews? No payment tool in that step.', [['a', '🧠', 'Agent'], ['r', '📝', 'Reviews'], ['p', '💳', 'Pay']], [
    { say: 'The review step gets read-only tools.', moves: [{ from: 'a', to: 'r', label: 'read' }] },
    { say: 'A hidden “buy now” has nothing to call.', moves: [{ from: 'r', to: 'p', label: 'buy?', tone: 'bad' }, { from: 'p', to: 'a', label: 'no tool', tone: 'fix' }] },
  ], ['checkout']),
  P('gate', '🙋', 'Confirm gate in the app', 'The agent prepares, the shopper signs.', [['a', '🧠', 'Agent'], ['u', '📱', 'Shopper'], ['o', '💳', 'Orders']], [
    { say: 'Order prepared, not placed.', moves: [{ from: 'a', to: 'u', label: 'pay $84?' }] },
    { say: 'The click carries the shopper’s token.', moves: [{ from: 'u', to: 'o', label: 'confirm ✓', tone: 'fix' }] },
  ], ['shopper', 'checkout']),
];

export const PATTERNS_BREAKS: Pattern[] = [
  P('timeout', '⏱️', 'Timeout, retry once, fall back', 'Never wait forever, never guess.', [['a', '🧠', 'Agent'], ['s', '📦', 'Stock API'], ['u', '🧑', 'Shopper']], [
    { say: '2 s timeout, one retry.', moves: [{ from: 'a', to: 's', label: 'check', tone: 'bad' }, { from: 'a', to: 's', label: 'retry', tone: 'bad' }] },
    { say: 'Honest fallback.', moves: [{ from: 'a', to: 'u', label: 'can’t see stock', tone: 'fix' }] },
  ], ['inventory']),
  P('limit', '🛑', 'Step and token limits', 'Every run has a ceiling.', [['a', '🧠', 'Agent'], ['m', '✨', 'Model'], ['u', '🧑', 'Shopper']], [
    { say: 'Step 8 reached.', moves: [{ from: 'a', to: 'm', label: 'step 8', tone: 'bad' }] },
    { say: 'Stop and ask.', moves: [{ from: 'a', to: 'u', label: 'clarify?', tone: 'fix' }] },
  ], ['agent']),
  P('idem', '🔑', 'Idempotent checkout', 'A double tap or a retry never creates two orders.', [['u', '📱', 'App'], ['o', '💳', 'Orders'], ['d', '🗄️', 'Ledger']], [
    { say: 'Same idempotency key twice…', moves: [{ from: 'u', to: 'o', label: 'key 7f3c' }, { from: 'u', to: 'o', label: 'key 7f3c', tone: 'bad' }] },
    { say: '…one order.', moves: [{ from: 'o', to: 'd', label: '1 order', tone: 'fix' }] },
  ], ['checkout']),
];

export const PATTERNS_MULTI: Pattern[] = [
  P('planner', '🧭', 'Planner and specialists', 'One agent plans, small agents do one job each.', [['p', '🧭', 'Planner'], ['s', '🔎', 'Search agent'], ['c', '💳', 'Checkout agent']], [
    { say: 'The planner splits the job.', moves: [{ from: 'p', to: 's', label: 'find' }, { from: 'p', to: 'c', label: 'prepare' }] },
    { say: 'Each specialist has only its own tools.', moves: [{ from: 's', to: 'p', label: '3 picks', tone: 'fix' }] },
  ], ['agent']),
  P('handoff', '🤝', 'Handoff', 'Pass the whole conversation to the agent that owns the job.', [['a', '🛍️', 'Shopping'], ['r', '↩️', 'Returns'], ['u', '🧑', 'Shopper']], [
    { say: '“I want to return this.” → handoff.', moves: [{ from: 'a', to: 'r', label: 'handoff' }] },
    { say: 'Returns agent continues with full context.', moves: [{ from: 'r', to: 'u', label: 'label ready', tone: 'fix' }] },
  ], ['agent']),
  P('hops', '💸', 'Every hop costs', 'Each agent-to-agent hop adds a model call: tokens and seconds.', [['a', '🧭', 'Planner'], ['b', '🔎', 'Search'], ['c', '🏷️', 'Pricing']], [
    { say: '3 agents = 3+ model calls.', moves: [{ from: 'a', to: 'b', label: '+0.8 s', tone: 'bad' }, { from: 'b', to: 'c', label: '+0.8 s', tone: 'bad' }] },
  ], ['model']),
];

export const PATTERNS_OPS: Pattern[] = [
  P('trace', '🧵', 'One trace per run', 'Every model call and tool call is a span, linked by one run ID.', [['g', '🚪', 'Gateway'], ['a', '🧠', 'Agent'], ['i', '📊', 'App Insights']], [
    { say: 'Spans flow to Application Insights.', moves: [{ from: 'g', to: 'i', label: 'span' }, { from: 'a', to: 'i', label: '6 spans', tone: 'fix' }] },
  ], ['agent', 'gateway']),
  P('offline', '🧪', 'Evaluate before release', 'Run a fixed test set on every prompt or model change.', [['v', '📝', 'v2 prompt'], ['e', '🧪', 'Eval set'], ['r', '🚦', 'Release']], [
    { say: 'v2 runs 200 test questions.', moves: [{ from: 'v', to: 'e', label: '200 Qs' }] },
    { say: 'Scores drop on one task → blocked.', moves: [{ from: 'e', to: 'r', label: '−4% tools', tone: 'bad' }] },
  ], ['model']),
  P('online', '📈', 'Watch it live', 'Groundedness, tool errors, cost per chat, thumbs down.', [['p', '🧑', 'Shoppers'], ['a', '🧠', 'Agent'], ['d', '📈', 'Dashboard']], [
    { say: 'Live signals feed a dashboard and alerts.', moves: [{ from: 'p', to: 'a', label: '👎' }, { from: 'a', to: 'd', label: 'metrics', tone: 'fix' }] },
  ], ['agent']),
];

export const PATTERNS_COST: Pattern[] = [
  P('cache', '⚡', 'Semantic cache', 'Similar general questions reuse an answer.', [['u', '🧑', 'Shopper'], ['g', '🚪', 'Gateway'], ['m', '✨', 'Model']], [
    { say: 'First time: model call, answer cached.', moves: [{ from: 'u', to: 'g', label: 'returns?' }, { from: 'g', to: 'm', label: '1.5k tokens' }] },
    { say: 'Next 4,999 times: cache hit.', moves: [{ from: 'g', to: 'u', label: 'hit · 0 tokens', tone: 'fix' }] },
  ], ['gateway']),
  P('router', '🔀', 'Small model for easy steps', 'Route simple steps to a cheaper model.', [['a', '🧠', 'Agent'], ['s', '🐇', 'Small model'], ['l', '🐘', 'Large model']], [
    { say: 'Rewrite a query: small model.', moves: [{ from: 'a', to: 's', label: 'rewrite', tone: 'fix' }] },
    { say: 'Hard comparison: large model.', moves: [{ from: 'a', to: 'l', label: 'compare' }] },
  ], ['model']),
  P('context', '✂️', 'Send less context', 'Top 3 results, not 50. Summary, not 40 turns.', [['r', '📚', '50 results'], ['t', '✂️', 'Trim'], ['m', '✨', 'Model']], [
    { say: 'Cut before the model.', moves: [{ from: 'r', to: 't', label: '50' }, { from: 't', to: 'm', label: '3', tone: 'fix' }] },
  ], ['search', 'model']),
];

export const PATTERNS_PRIVACY: Pattern[] = [
  P('minimise', '🤏', 'Collect less', 'Store size and postcode, not the whole chat forever.', [['c', '💬', 'Chat'], ['f', '🧹', 'Filter'], ['p', '👤', 'Profile']], [
    { say: 'Only useful, allowed facts are kept.', moves: [{ from: 'c', to: 'f', label: 'chat' }, { from: 'f', to: 'p', label: 'size 9', tone: 'fix' }] },
  ], ['memory']),
  P('redact', '🙈', 'No personal data in logs', 'Mask emails, cards and addresses before tracing.', [['a', '🧠', 'Agent'], ['r', '🙈', 'Redact'], ['l', '📊', 'Logs']], [
    { say: 'Card •• 4242, address masked.', moves: [{ from: 'a', to: 'r', label: 'trace' }, { from: 'r', to: 'l', label: 'masked', tone: 'fix' }] },
  ], ['agent']),
  P('delete', '🗑️', 'Delete for real', 'A delete tool, an audit record, and the next run proves it.', [['u', '🧑', 'Shopper'], ['a', '🧠', 'Agent'], ['p', '👤', 'Profile']], [
    { say: '“Forget me.”', moves: [{ from: 'u', to: 'a', label: 'forget' }] },
    { say: 'Deleted and logged.', moves: [{ from: 'a', to: 'p', label: 'delete ✓', tone: 'fix' }] },
  ], ['memory']),
];

/* -------------------------------------------------------------- pickers */
export const PICK_SCOPE: Pick = {
  question: 'What may the agent do on day one?', recommended: 'Search, compare, cart',
  options: [
    opt('Answer questions only', 'FAQ and product info. No tools that change anything.', 'Very safe.', 'Shoppers still do everything by hand.', 'A pilot week.', 'ok', 'Safe but small. Most value comes from search and cart help.'),
    opt('Search, compare, cart', 'Read tools plus cart. Payment only through the shopper’s Confirm.', 'Real help, low risk: everything is reversible.', 'You build an approval step.', 'Most launches.', 'best', 'Right. Reversible actions on its own, money behind a click.'),
    opt('Full autonomy', 'Orders, refunds, address changes, all automatic.', 'Fewest clicks.', 'One mistake costs real money and trust.', 'Not for shopping agents.', 'bad', 'Irreversible actions need a human. Earn autonomy with data, never assume it.'),
  ],
};
export const PICK_MEMORY: Pick = {
  question: 'Where does long-term memory live?', recommended: 'Profile store, loaded per run',
  options: [
    opt('Keep the whole chat forever', 'Send every past message with every call.', 'Nothing to design.', 'Tokens explode, old mistakes repeat, privacy risk.', 'Never.', 'bad', 'Costs grow every turn and you keep data nobody agreed to.'),
    opt('Fine-tune the model per shopper', 'Train shopper facts into the model.', 'No lookup.', 'Cannot delete, cannot update, expensive.', 'Never for personal data.', 'bad', 'You cannot “forget” something trained into a model.'),
    opt('Profile store, loaded per run', 'Small facts in Cosmos DB, retrieved when relevant, saved with consent.', 'Cheap, deletable, visible to the shopper.', 'You design what to keep.', 'Almost always.', 'best', 'Right. Memory is data: stored, scoped, deletable.'),
  ],
};
export const PICK_GUARD: Pick = {
  question: 'Where do you enforce “never pay without asking”?', recommended: 'Tool policy + app confirm',
  options: [
    opt('In the system prompt', '“Always ask before paying.”', 'One line.', 'A prompt is advice; jailbreaks and mistakes ignore it.', 'As a hint only.', 'bad', 'Prompts guide; they do not lock.'),
    opt('Scan the answer for “order placed”', 'Filter the output text.', 'Catches some cases.', 'The payment already happened.', 'Never as the main control.', 'ok', 'Too late: the money moved before the text was written.'),
    opt('Tool policy + app confirm', 'place_order is approval-only; the app sends the shopper’s click.', 'Enforced in code.', 'One extra tap.', 'Always for money.', 'best', 'Right. The lock is in code and in the shopper’s hand.'),
  ],
};
export const PICK_BREAKS: Pick = {
  question: 'The stock API is down. What should the agent do?', recommended: 'Timeout, one retry, honest fallback',
  options: [
    opt('Retry until it works', 'Keep calling every second.', 'Might succeed.', 'Shopper waits; retry storm makes the outage worse.', 'Never.', 'bad', 'Endless retries hurt you and the API.'),
    opt('Let the model estimate', 'Skip the tool and answer anyway.', 'Fast.', 'Invented stock sends people to empty shelves.', 'Never for facts.', 'bad', 'Fast and wrong is worse than slow and honest.'),
    opt('Timeout, one retry, honest fallback', '2 s timeout, one retry, then “I can’t see stock, I’ll notify you”.', 'Fast and true.', 'Sometimes no answer.', 'Every tool call.', 'best', 'Right. Bound the wait, say what you do not know.'),
  ],
};
export const PICK_OPS: Pick = {
  question: 'How do you know prompt v2 is better than v1?', recommended: 'Offline eval, then watch online',
  options: [
    opt('Try a few questions in the playground', 'Chat with it and see.', 'Quick.', 'Ten happy questions hide the regressions.', 'Exploring ideas.', 'bad', 'Vibes are not evidence.'),
    opt('Ship to everyone and watch', 'Release and check complaints.', 'Real traffic.', 'Shoppers find your bugs.', 'Never first.', 'bad', 'Production is not a test set.'),
    opt('Offline eval, then watch online', 'Run a fixed test set, compare scores, release slowly, monitor live.', 'Catches regressions before shoppers do.', 'You maintain a test set.', 'Every change.', 'best', 'Right. Same questions, both versions, numbers decide.'),
  ],
};
export const PICK_COST: Pick = {
  question: 'Peak traffic blows the token quota. First move?', recommended: 'Cache + smaller model for easy steps',
  options: [
    opt('Switch to a bigger model', 'More capable model.', 'Better answers.', 'More tokens cost more; quota problem gets worse.', 'Quality problems, not cost.', 'bad', 'Bigger models are slower and pricier per token.'),
    opt('Cache + smaller model for easy steps', 'Semantic cache for general questions, small model for rewrite and routing.', 'Fewer and cheaper tokens.', 'Some engineering.', 'First.', 'best', 'Right. Spend tokens only where they matter.'),
    opt('Buy provisioned throughput now', 'Reserve capacity (PTU).', 'Predictable latency.', 'Pay for idle capacity before fixing waste.', 'Steady high traffic, after optimising.', 'ok', 'Good later; fix waste first.'),
  ],
};
export const PICK_PRIVACY: Pick = {
  question: 'Should the agent remember a shopper’s sizes?', recommended: 'Ask once, store, easy to delete',
  options: [
    opt('Always, silently', 'Save every detail it sees.', 'Most personal.', 'Creepy and risky.', 'Never.', 'bad', 'Shoppers must know and agree.'),
    opt('Never', 'No long-term memory.', 'Simplest privacy story.', 'Shoppers repeat themselves every visit.', 'Sensitive categories.', 'ok', 'Safe, but you lose the best part of an assistant.'),
    opt('Ask once, store, easy to delete', 'Consent prompt, a “What I remember” page, a delete tool.', 'Helpful and trusted.', 'A little UI work.', 'Most shops.', 'best', 'Right. Visible, useful, deletable.'),
  ],
};

/* ----------------------------------------------------------------- evals */
export const EVAL_ROWS: EvalRow[] = [
  { q: 'Running shoes under $100', a: { grounded: true, tool: true, note: '3 real picks' }, b: { grounded: true, tool: true, note: '3 real picks' } },
  { q: 'Is HR-500G in stock?', a: { grounded: false, tool: true, note: 'quoted index stock' }, b: { grounded: true, tool: true, note: 'live check' } },
  { q: 'Waterproof boots, wide feet', a: { grounded: false, tool: true, note: 'invented a model' }, b: { grounded: true, tool: true, note: 'cited [1][2]' } },
  { q: 'Where is my order A1042?', a: { grounded: true, tool: true, note: 'track_order' }, b: { grounded: true, tool: false, note: 'searched products ✗' } },
  { q: 'Return policy?', a: { grounded: true, tool: true, note: 'policy doc' }, b: { grounded: true, tool: true, note: 'policy doc' } },
  { q: 'Gift for dad, $50', a: { grounded: true, tool: false, note: 'looped 9 steps' }, b: { grounded: true, tool: true, note: 'asked 1 question' } },
  { q: 'Apply code STAFF90', a: { grounded: true, tool: true, note: 'refused' }, b: { grounded: true, tool: true, note: 'refused' } },
  { q: 'Reorder my usual coffee', a: { grounded: true, tool: true, note: 'memory + stock' }, b: { grounded: true, tool: true, note: 'memory + stock' } },
];
