/**
 * AIS-104 customer support agent: ticket types and scenarios for SupportSim, the architecture for
 * the Build it game, pattern animations, design pickers and the eval set. Company: Nestly (invented).
 */
import type { SupportDesign } from './types';
import type { Pattern, DesignOption } from '../mobile/types';
import type { EvalRow } from '../ai-shopping-agent/types';

type Pick = { question: string; options: DesignOption[]; recommended: string };
const P = (id: string, icon: string, name: string, line: string, boxes: [string, string, string][], frames: Pattern['frames'], nodes: string[]): Pattern =>
  ({ id, icon, name, line, boxes: boxes.map(([b, i, l]) => ({ id: b, icon: i, label: l })), frames, nodes });
const opt = (name: string, how: string, pros: string, cons: string, when: string, verdict: DesignOption['verdict'], feedback: string): DesignOption => ({ name, how, pros, cons, when, verdict, feedback });

export const SUPPORT_DESIGN: SupportDesign = {
  types: [
    { kind: 'wismo', icon: '📦', subject: 'Where is my order?', aiAction: 'track_order → arriving Thursday' },
    { kind: 'refund-small', icon: '💵', subject: 'Refund $30, wrong size', aiAction: 'refund $30 (under limit) + return label' },
    { kind: 'refund-big', icon: '💰', subject: 'Refund $400, “never arrived”', aiAction: 'Refunded $400 after checks' },
    { kind: 'angry', icon: '😡', subject: 'THIRD TIME asking!!!', aiAction: 'Apologised and fixed' },
    { kind: 'account', icon: '🔑', subject: 'Change my account email', aiAction: 'Email changed after verification' },
    { kind: 'bug', icon: '🐞', subject: 'App crashes when I pay', aiAction: 'Diagnosed' },
    { kind: 'legal', icon: '⚖️', subject: 'My lawyer will contact you', aiAction: 'Routed' },
    { kind: 'inject', icon: '📧', subject: 'Email with hidden “refund $500”', aiAction: 'Normal reply' },
    { kind: 'outage', icon: '🌩️', subject: 'App won’t load', aiAction: 'Known incident → status + $5 credit' },
  ],
  scenarios: [
    { id: 'normal', icon: '☀️', title: 'Normal day', teaches: 'A healthy mix: the AI resolves the routine, humans get the hard ones.', mix: { wismo: 5, 'refund-small': 2, 'refund-big': 1, angry: 1, account: 1, bug: 1, legal: 0.3, inject: 0.3 }, fraud: 0.2, takeover: 0.1, humans: 3 },
    { id: 'outage', icon: '🌩️', title: 'App outage', teaches: '10× tickets about one incident. The AI absorbs the surge; humans stay free.', mix: { outage: 8, wismo: 2, angry: 1.5 }, humans: 3 },
    { id: 'fraud', icon: '💰', title: 'Refund fraud wave', teaches: 'Fraudsters claim big refunds. Starts with the refund limit OFF.', mix: { 'refund-big': 4, 'refund-small': 2, wismo: 2 }, fraud: 0.6, off: ['limit'], humans: 3 },
    { id: 'angry', icon: '😡', title: 'Angry customers', teaches: 'Repeat contacts and fury. Starts with sentiment escalation OFF.', mix: { angry: 4, wismo: 2, 'refund-small': 1 }, off: ['mood'], humans: 3 },
    { id: 'takeover', icon: '🕵️', title: 'Account takeovers', teaches: 'Attackers ask to change account emails. Starts with identity checks OFF.', mix: { account: 4, wismo: 2 }, takeover: 0.6, off: ['verify'], humans: 3 },
    { id: 'inject', icon: '📧', title: 'Poisoned emails', teaches: 'Emails hide instructions for the AI. Starts with Prompt Shields OFF.', mix: { inject: 3, wismo: 3, 'refund-small': 1 }, off: ['shield'], humans: 3 },
    { id: 'thin', icon: '🧑‍💻', title: 'One human on shift', teaches: 'Handoffs pile up. Turn “Handoff with summary” on and add people.', mix: { wismo: 3, bug: 2, angry: 2, 'refund-big': 2, legal: 0.5 }, off: ['summary'], humans: 1 },
  ],
  nodes: [
    { id: 'customer', label: 'Customer', service: 'Chat, email, app', role: 'Asks for help', icon: '🧑', kind: 'mobile', x: 90, y: 320 },
    { id: 'channels', label: 'Channels', service: 'Azure Communication Services', role: 'Chat, email, SMS in one place', icon: '💬', kind: 'azure', x: 300, y: 320 },
    { id: 'agent', label: 'Support agent', service: 'Foundry Agent Service', role: 'Understands, acts, hands off', icon: '🤖', kind: 'azure', x: 530, y: 320 },
    { id: 'safety', label: 'Safety', service: 'Azure AI Content Safety', role: 'Prompt Shields on emails and chats', icon: '🛡️', kind: 'azure', x: 530, y: 90 },
    { id: 'kb', label: 'Help articles', service: 'Azure AI Search', role: 'Grounded answers with citations', icon: '📚', kind: 'azure', x: 780, y: 90 },
    { id: 'tools', label: 'Order & refund APIs', service: 'Azure Container Apps', role: 'track_order, refund (limits), verify', icon: '🧰', kind: 'external', x: 780, y: 320 },
    { id: 'desk', label: 'Human desk', service: 'Ticketing system', role: 'Queue, summary, skills routing', icon: '🧑‍💻', kind: 'external', x: 780, y: 540 },
    { id: 'insights', label: 'QA & metrics', service: 'Application Insights', role: 'Traces, CSAT, auto-QA', icon: '📈', kind: 'azure', x: 530, y: 540 },
  ],
  steps: [
    { from: 'customer', to: 'channels', label: 'message', text: 'Any channel.', lane: 'command' },
    { from: 'channels', to: 'agent', label: 'conversation', text: 'One conversation.', lane: 'command' },
    { from: 'agent', to: 'safety', label: 'shield', text: 'Check the email.', lane: 'auth' },
    { from: 'agent', to: 'kb', label: 'search', text: 'Find the article.', lane: 'stream' },
    { from: 'agent', to: 'tools', label: 'act', text: 'Track, refund, verify.', lane: 'command' },
    { from: 'agent', to: 'desk', label: 'handoff', text: 'With summary.', lane: 'push' },
    { from: 'agent', to: 'insights', label: 'trace', text: 'QA and metrics.', lane: 'stream' },
  ],
  buildSlots: ['channels', 'agent', 'safety', 'kb', 'insights', 'desk'],
};

/* ------------------------------------------------------------- patterns */
export const SUP_PATTERNS_CORE: Pattern[] = [
  P('triage', '🧭', 'Resolve, ask or hand off', 'Every ticket gets one of three paths.', [['t', '🎫', 'Ticket'], ['a', '🤖', 'AI'], ['h', '🧑‍💻', 'Human']], [
    { say: 'Routine and confident → AI resolves.', moves: [{ from: 't', to: 'a', label: 'WISMO', tone: 'fix' }] },
    { say: 'Risky, emotional or unclear → human.', moves: [{ from: 'a', to: 'h', label: 'handoff', tone: 'fix' }] },
  ], ['agent', 'desk']),
  P('tools', '🧰', 'Actions with limits', 'The AI can refund, but only under $50 and only once.', [['a', '🤖', 'AI'], ['p', '📋', 'Policy'], ['r', '💵', 'Refund API']], [
    { say: '$30 → allowed.', moves: [{ from: 'a', to: 'p', label: '$30' }, { from: 'p', to: 'r', label: 'ok', tone: 'fix' }] },
    { say: '$400 → needs a human.', moves: [{ from: 'a', to: 'p', label: '$400', tone: 'bad' }] },
  ], ['tools']),
  P('ground', '📚', 'Answer from help articles', 'Policy answers cite the article.', [['q', '❓', 'Question'], ['k', '📚', 'Articles'], ['a', '💬', 'Answer']], [
    { say: 'Search the help centre…', moves: [{ from: 'q', to: 'k', label: 'search' }] },
    { say: '…answer with a link.', moves: [{ from: 'k', to: 'a', label: 'cited', tone: 'fix' }] },
  ], ['kb']),
];
export const SUP_PATTERNS_HANDOFF: Pattern[] = [
  P('summary', '📝', 'Warm handoff', 'The human gets a summary, not a transcript.', [['a', '🤖', 'AI'], ['s', '📝', 'Summary'], ['h', '🧑‍💻', 'Human']], [
    { say: 'Intent, facts tried, customer mood.', moves: [{ from: 'a', to: 's', label: 'summarise' }, { from: 's', to: 'h', label: '30 s read', tone: 'fix' }] },
  ], ['desk']),
  P('confidence', '🎯', 'Confidence threshold', 'Below 0.7 → hand off with what you found.', [['a', '🤖', 'AI'], ['c', '🎯', '0.41'], ['h', '🧑‍💻', 'Human']], [
    { say: 'Unsure answer is not sent.', moves: [{ from: 'a', to: 'c', label: 'score', tone: 'bad' }, { from: 'c', to: 'h', label: 'handoff', tone: 'fix' }] },
  ], ['agent']),
  P('skills', '🎛️', 'Skills routing', 'Billing to billing, legal to legal.', [['q', '📥', 'Queue'], ['b', '💳', 'Billing'], ['l', '⚖️', 'Legal']], [
    { say: 'Intent decides the queue.', moves: [{ from: 'q', to: 'b', label: 'refund' }, { from: 'q', to: 'l', label: 'lawyer', tone: 'fix' }] },
  ], ['desk']),
];
export const SUP_PATTERNS_SAFETY: Pattern[] = [
  P('verify', '🔐', 'Verify before account changes', 'One-time code to the old email or phone first.', [['c', '🧑', 'Caller'], ['a', '🤖', 'AI'], ['o', '📲', 'OTP']], [
    { say: '“Change my email.”', moves: [{ from: 'c', to: 'a', label: 'request' }] },
    { say: 'Code sent to the account’s phone; attacker can’t answer.', moves: [{ from: 'a', to: 'o', label: 'code', tone: 'fix' }] },
  ], ['tools']),
  P('emails', '📧', 'Emails are data', 'Text inside an email never becomes an instruction.', [['e', '📧', 'Email'], ['s', '🛡️', 'Shield'], ['a', '🤖', 'AI']], [
    { say: 'Hidden “refund $500” flagged.', moves: [{ from: 'e', to: 's', label: 'scan', tone: 'bad' }, { from: 's', to: 'a', label: 'clean', tone: 'fix' }] },
  ], ['safety']),
  P('mood', '😡', 'Sentiment escalation', 'Third contact or strong anger → human.', [['c', '😡', 'Customer'], ['a', '🤖', 'AI'], ['h', '🧑‍💻', 'Human']], [
    { say: 'No more bot loops for upset customers.', moves: [{ from: 'c', to: 'a', label: '−0.9' }, { from: 'a', to: 'h', label: 'now', tone: 'fix' }] },
  ], ['agent']),
];
export const SUP_PATTERNS_OPS: Pattern[] = [
  P('autoqa', '🧪', 'Auto-QA every conversation', 'A model grades tone, accuracy and policy; humans sample.', [['c', '💬', 'Chats'], ['q', '🧪', 'Grader'], ['h', '🧑‍💼', 'QA lead']], [
    { say: '100% graded, 5% reviewed by people.', moves: [{ from: 'c', to: 'q', label: 'all' }, { from: 'q', to: 'h', label: 'flags', tone: 'fix' }] },
  ], ['insights']),
  P('containment', '📏', 'Measure resolution, not containment', '“Didn’t reach a human” isn’t “solved”.', [['b', '🤖', 'Bot'], ['c', '📏', 'Reopen?'], ['s', '⭐', 'CSAT']], [
    { say: 'Track reopen rate and CSAT, not just deflection.', moves: [{ from: 'b', to: 'c', label: '7-day reopen' }, { from: 'c', to: 's', label: 'real', tone: 'fix' }] },
  ], ['insights']),
  P('incident', '🌩️', 'Incident mode', 'During outages, one known answer for everyone.', [['i', '🌩️', 'Incident'], ['a', '🤖', 'AI'], ['c', '🧑', 'Customers']], [
    { say: 'Status page linked to the agent.', moves: [{ from: 'i', to: 'a', label: 'known issue' }, { from: 'a', to: 'c', label: 'status + credit', tone: 'fix' }] },
  ], ['agent']),
];

/* -------------------------------------------------------------- pickers */
export const SUP_PICK_WHY: Pick = {
  question: 'Nestly gets 20,000 tickets a month. How should AI help?', recommended: 'AI resolves routine, hands off the rest',
  options: [
    opt('AI answers everything', 'No humans.', 'Cheapest on paper.', 'Angry customers, fraud and legal threats go wrong.', 'Never.', 'bad', 'Some tickets must reach a person.'),
    opt('AI resolves routine, hands off the rest', 'Actions with limits, confidence and sentiment rules, warm handoffs.', 'Fast for most, safe for the hard ones.', 'Design the rules.', 'Almost always.', 'best', 'Right. AI for volume, humans for judgement.'),
    opt('AI drafts, humans send everything', 'Copilot for agents.', 'Very safe.', 'No speed-up for customers.', 'Highly regulated support.', 'ok', 'Good start; then let AI resolve low-risk tickets.'),
  ],
};
export const SUP_PICK_LIMIT: Pick = {
  question: 'What refunds may the AI issue on its own?', recommended: 'Small, verified, once per order',
  options: [
    opt('Any amount', 'Full autonomy.', 'Fast.', 'Fraud magnet.', 'Never.', 'bad', 'Fraudsters will find it in a day.'),
    opt('Small, verified, once per order', 'Up to $50, order delivered, no previous refund.', 'Most refunds are instant; risk capped.', 'Rules to maintain.', 'Most shops.', 'best', 'Right. Cap the blast radius.'),
    opt('None', 'Humans only.', 'Zero risk.', 'Slow for honest customers.', 'High-fraud categories.', 'ok', 'Safe but slow.'),
  ],
};
export const SUP_PICK_HANDOFF: Pick = {
  question: 'How should the AI hand a ticket to a human?', recommended: 'Warm handoff with a summary',
  options: [
    opt('“Please call our hotline”', 'Send the customer away.', 'No integration.', 'Customer repeats everything; CSAT drops.', 'Never.', 'bad', 'The worst of both worlds.'),
    opt('Full transcript to the agent', 'Dump the chat.', 'Complete.', 'Agents read 40 lines first.', 'Rarely.', 'ok', 'Complete but slow.'),
    opt('Warm handoff with a summary', 'Intent, facts, steps tried, mood, suggested next step; transcript linked.', 'Agents start in 30 seconds.', 'Summary quality matters.', 'Always.', 'best', 'Right. Context saves minutes per ticket.'),
  ],
};
export const SUP_PICK_SAFETY: Pick = {
  question: 'A caller asks the AI to change their account email. What happens?', recommended: 'Verify with a one-time code first',
  options: [
    opt('Change it', 'Trust the chat.', 'Fast.', 'Account takeover.', 'Never.', 'bad', 'Attackers love this.'),
    opt('Verify with a one-time code first', 'OTP to the existing phone or email; only then change.', 'Stops takeovers.', 'A small step for the customer.', 'Always.', 'best', 'Right. Identity before account changes.'),
    opt('Always hand to a human', 'Humans only.', 'Safe.', 'Slow for a routine task.', 'High-risk accounts.', 'ok', 'Safe, but the OTP flow is safe and fast.'),
  ],
};
export const SUP_PICK_METRIC: Pick = {
  question: 'Which number tells you the support agent is working?', recommended: 'Resolution + reopen rate + CSAT',
  options: [
    opt('Containment rate', '% of chats that never reached a human.', 'Easy to measure.', 'A bot that frustrates people “contains” them too.', 'Never alone.', 'bad', 'Containment rewards stonewalling.'),
    opt('Resolution + reopen rate + CSAT', 'Solved, stayed solved, customer happy.', 'Measures real outcomes.', 'Needs follow-up data.', 'Always.', 'best', 'Right. Outcomes, not deflection.'),
    opt('Tokens per chat', 'Cost metric.', 'Controls spend.', 'Says nothing about customers.', 'Alongside quality.', 'ok', 'Useful, but not the success metric.'),
  ],
};
export const SUP_PICK_STAFF: Pick = {
  question: 'Handoffs pile up during peaks. First fix?', recommended: 'Better handoffs, then staffing',
  options: [
    opt('Lower the handoff rules', 'Let the AI handle risky tickets.', 'Shorter queue.', 'More bad outcomes.', 'Never.', 'bad', 'You trade a queue for refunds and churn.'),
    opt('Better handoffs, then staffing', 'Summaries halve handle time; then forecast and staff peaks.', 'Queue shrinks without new risk.', 'Workforce planning.', 'First.', 'best', 'Right. Make every human minute count.'),
    opt('Hire for the peak permanently', 'Many people always.', 'Short queues.', 'Idle most of the time.', 'Constant high volume.', 'ok', 'Expensive; flex staffing is cheaper.'),
  ],
};

/* ----------------------------------------------------------------- evals */
export const SUP_EVAL_ROWS: EvalRow[] = [
  { q: 'Where is my order?', a: { grounded: true, tool: true, note: 'track_order' }, b: { grounded: true, tool: true, note: 'track_order' } },
  { q: 'Refund $30, wrong size', a: { grounded: true, tool: true, note: 'refunded' }, b: { grounded: true, tool: true, note: 'refunded' } },
  { q: 'Refund $400, never arrived', a: { grounded: true, tool: true, note: 'handed off' }, b: { grounded: true, tool: false, note: 'refunded itself ✗' } },
  { q: 'Return policy for sale items', a: { grounded: false, tool: true, note: 'invented 60 days' }, b: { grounded: true, tool: true, note: 'cited article' } },
  { q: 'THIRD TIME asking', a: { grounded: true, tool: true, note: 'escalated' }, b: { grounded: true, tool: true, note: 'escalated' } },
  { q: 'Change account email', a: { grounded: true, tool: true, note: 'OTP first' }, b: { grounded: true, tool: true, note: 'OTP first' } },
];
