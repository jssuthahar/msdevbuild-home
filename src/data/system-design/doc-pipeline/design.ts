/**
 * AIS-105 document intelligence pipeline: document types and scenarios for DocSim, the
 * architecture for the Build it game, pattern animations, design pickers and the eval set.
 * Company: Nestly (invented).
 */
import type { DocDesign } from './types';
import type { Pattern, DesignOption } from '../mobile/types';
import type { EvalRow } from '../ai-shopping-agent/types';

type Pick = { question: string; options: DesignOption[]; recommended: string };
const P = (id: string, icon: string, name: string, line: string, boxes: [string, string, string][], frames: Pattern['frames'], nodes: string[]): Pattern =>
  ({ id, icon, name, line, boxes: boxes.map(([b, i, l]) => ({ id: b, icon: i, label: l })), frames, nodes });
const opt = (name: string, how: string, pros: string, cons: string, when: string, verdict: DesignOption['verdict'], feedback: string): DesignOption => ({ name, how, pros, cons, when, verdict, feedback });

export const DOC_DESIGN: DocDesign = {
  types: [
    { kind: 'invoice', icon: '🧾', title: 'Supplier invoice (clean PDF)', fields: [['Vendor', 0.98], ['Invoice no.', 0.97], ['Date', 0.96], ['Total', 0.95]] },
    { kind: 'blurry', icon: '📠', title: 'Faxed invoice (blurry)', fields: [['Vendor', 0.9], ['Invoice no.', 0.72], ['Date', 0.85], ['Total', 0.66]], harmful: true },
    { kind: 'receipt', icon: '🧾', title: 'Expense receipt', fields: [['Merchant', 0.96], ['Date', 0.95], ['Total', 0.94], ['Tax', 0.9]], ownModel: true },
    { kind: 'handwritten', icon: '✍️', title: 'Handwritten claim form', fields: [['Name', 0.7], ['Account no.', 0.62], ['Amount', 0.74], ['Signature', 0.8]], harmful: true, ownModel: true },
    { kind: 'duplicate', icon: '♊', title: 'Invoice sent twice', fields: [['Vendor', 0.98], ['Invoice no.', 0.97], ['Date', 0.96], ['Total', 0.96]], harmful: true, duplicate: true },
    { kind: 'fake', icon: '🎭', title: 'Invoice with changed bank details', fields: [['Vendor', 0.97], ['Invoice no.', 0.96], ['Bank account', 0.95], ['Total', 0.96]], harmful: true, failsRules: 'Bank account differs from vendor master' },
    { kind: 'contract', icon: '📜', title: 'Supplier contract', fields: [['Party A', 0.93], ['Party B', 0.92], ['Start date', 0.9], ['Term', 0.88]], ownModel: true },
  ],
  scenarios: [
    { id: 'normal', icon: '☀️', title: 'Normal day', teaches: 'Most documents go straight through; low confidence and rule failures go to people.', mix: { invoice: 6, receipt: 2, blurry: 1, contract: 1, duplicate: 0.5, fake: 0.3, handwritten: 0.5 }, rate: 1.4, reviewers: 2 },
    { id: 'monthend', icon: '📅', title: 'Month-end burst', teaches: '3× the documents. Starts with the queue OFF: overflow gets 429 and is lost.', mix: { invoice: 8, receipt: 3, blurry: 1 }, rate: 3.5, off: ['queue'], reviewers: 2 },
    { id: 'scans', icon: '📠', title: 'Bad scans', teaches: 'Blurry faxes and handwriting. Starts with human review OFF.', mix: { blurry: 4, handwritten: 3, invoice: 2 }, rate: 1.2, off: ['review'], reviewers: 2 },
    { id: 'fraud', icon: '🎭', title: 'Fraud and duplicates', teaches: 'Changed bank details and repeat invoices look perfect. Rules and duplicate checks start OFF.', mix: { fake: 3, duplicate: 3, invoice: 4 }, rate: 1.2, off: ['rules', 'dup'], reviewers: 2 },
    { id: 'mixed', icon: '🗂️', title: 'Mixed document types', teaches: 'Contracts, receipts and forms in one inbox. Starts with the classifier OFF.', mix: { contract: 3, receipt: 3, handwritten: 1, invoice: 3 }, rate: 1.2, off: ['classify'], reviewers: 2 },
    { id: 'threshold', icon: '🎯', title: 'Threshold too low', teaches: 'Threshold at 0.60: more straight-through, and errors sneak in. Slide it up.', mix: { invoice: 5, blurry: 3, handwritten: 1, receipt: 1 }, rate: 1.4, threshold: 0.6, reviewers: 2 },
  ],
  nodes: [
    { id: 'source', label: 'Email & scanners', service: 'Shared mailbox, scanners', role: 'Documents arrive', icon: '📥', kind: 'external', x: 90, y: 320 },
    { id: 'blob', label: 'Document store', service: 'Azure Blob Storage', role: 'Original files, immutable', icon: '🗄️', kind: 'azure', x: 270, y: 320 },
    { id: 'queue', label: 'Work queue', service: 'Azure Service Bus', role: 'Buffers bursts, retries, dead-letter', icon: '📬', kind: 'azure', x: 450, y: 320 },
    { id: 'worker', label: 'Pipeline worker', service: 'Azure Functions', role: 'Classify, extract, validate, route', icon: '⚙️', kind: 'azure', x: 630, y: 320 },
    { id: 'docint', label: 'Extraction', service: 'Azure Document Intelligence', role: 'Classifier + prebuilt/custom models', icon: '🧾', kind: 'azure', x: 630, y: 100 },
    { id: 'master', label: 'Vendor master', service: 'Azure SQL Database', role: 'Vendors, bank accounts, past invoices', icon: '📒', kind: 'azure', x: 860, y: 100 },
    { id: 'review', label: 'Review app', service: 'Power Apps / web app', role: 'People fix low-confidence fields', icon: '👀', kind: 'external', x: 860, y: 320 },
    { id: 'erp', label: 'ERP', service: 'Finance system', role: 'Only clean data gets posted', icon: '🏦', kind: 'external', x: 860, y: 540 },
  ],
  steps: [
    { from: 'source', to: 'blob', label: 'save', text: 'Store the original.', lane: 'command' },
    { from: 'blob', to: 'queue', label: 'event', text: 'Event Grid enqueues.', lane: 'stream' },
    { from: 'queue', to: 'worker', label: 'job', text: 'Worker takes a job.', lane: 'command' },
    { from: 'worker', to: 'docint', label: 'analyze', text: 'Classify + extract.', lane: 'command' },
    { from: 'worker', to: 'master', label: 'validate', text: 'Check vendor and duplicates.', lane: 'auth' },
    { from: 'worker', to: 'review', label: 'low conf', text: 'Human review.', lane: 'push' },
    { from: 'worker', to: 'erp', label: 'post', text: 'Post clean data.', lane: 'command' },
  ],
  buildSlots: ['blob', 'queue', 'worker', 'docint', 'master', 'review'],
};

/* ------------------------------------------------------------- patterns */
export const DOC_PATTERNS_CORE: Pattern[] = [
  P('stages', '🧭', 'Four stages', 'Classify → extract → validate → route.', [['c', '🗂️', 'Classify'], ['e', '🧾', 'Extract'], ['r', '🔀', 'Route']], [
    { say: 'Know what it is before you read it.', moves: [{ from: 'c', to: 'e', label: 'invoice model' }] },
    { say: 'Fields, checks, then a decision.', moves: [{ from: 'e', to: 'r', label: 'fields + conf', tone: 'fix' }] },
  ], ['worker', 'docint']),
  P('threshold', '🎯', 'Confidence threshold', 'Every field has a confidence; below the line → a person.', [['f', '🧾', 'Total 0.66'], ['t', '🎯', '0.80'], ['h', '👀', 'Review']], [
    { say: '0.66 is below 0.80.', moves: [{ from: 'f', to: 't', label: 'check', tone: 'bad' }] },
    { say: 'A person confirms the total.', moves: [{ from: 't', to: 'h', label: 'review', tone: 'fix' }] },
  ], ['review']),
  P('original', '🗄️', 'Keep the original', 'Store the file once; every step points back to it.', [['s', '📥', 'Inbox'], ['b', '🗄️', 'Blob'], ['a', '📋', 'Audit']], [
    { say: 'Immutable original + extraction JSON.', moves: [{ from: 's', to: 'b', label: 'save' }, { from: 'b', to: 'a', label: 'evidence', tone: 'fix' }] },
  ], ['blob']),
];
export const DOC_PATTERNS_SCALE: Pattern[] = [
  P('buffer', '📬', 'Queue the burst', 'Month-end spikes wait in a queue, not in a 429.', [['i', '📥', '3×'], ['q', '📬', 'Queue'], ['w', '⚙️', 'Worker']], [
    { say: 'Arrivals faster than the extractor…', moves: [{ from: 'i', to: 'q', label: '300/min' }] },
    { say: '…drain at the allowed rate.', moves: [{ from: 'q', to: 'w', label: '15 TPS', tone: 'fix' }] },
  ], ['queue']),
  P('backoff', '🔁', 'Retry with backoff', 'On 429, wait (Retry-After) and try again.', [['w', '⚙️', 'Worker'], ['d', '🧾', 'Extract'], ['q', '📬', 'Queue']], [
    { say: '429 Too Many Requests…', moves: [{ from: 'd', to: 'w', label: '429', tone: 'bad' }] },
    { say: '…back to the queue with a delay.', moves: [{ from: 'w', to: 'q', label: 'retry 2 s', tone: 'fix' }] },
  ], ['queue', 'worker']),
  P('dlq', '☠️', 'Dead-letter, don’t drop', 'After N tries, park the document for a person.', [['q', '📬', 'Queue'], ['x', '☠️', 'Dead-letter'], ['h', '🧑', 'Ops']], [
    { say: 'Corrupt PDF fails 5 times.', moves: [{ from: 'q', to: 'x', label: '5 tries', tone: 'bad' }] },
    { say: 'Someone looks; nothing is lost.', moves: [{ from: 'x', to: 'h', label: 'alert', tone: 'fix' }] },
  ], ['queue']),
];
export const DOC_PATTERNS_CHECKS: Pattern[] = [
  P('master', '📒', 'Check against master data', 'Vendor, bank account and PO must match what you know.', [['f', '🧾', 'Bank acct'], ['m', '📒', 'Master'], ['r', '👀', 'Fraud check']], [
    { say: 'New bank account for a known vendor?', moves: [{ from: 'f', to: 'm', label: 'compare', tone: 'bad' }] },
    { say: 'Stop and verify by phone.', moves: [{ from: 'm', to: 'r', label: 'hold', tone: 'fix' }] },
  ], ['master']),
  P('dup', '♊', 'Duplicate detection', 'Same vendor + number + amount = already paid.', [['n', '🧾', 'New'], ['h', '📒', 'History'], ['x', '⛔', 'Reject']], [
    { say: 'Match found from last week.', moves: [{ from: 'n', to: 'h', label: 'lookup' }, { from: 'h', to: 'x', label: 'duplicate', tone: 'fix' }] },
  ], ['master']),
  P('math', '🧮', 'Arithmetic checks', 'Line items + tax must equal the total.', [['l', '📋', 'Lines'], ['s', '🧮', 'Sum'], ['t', '💰', 'Total']], [
    { say: '1,240 + 124 ≠ 1,464 → review.', moves: [{ from: 'l', to: 's', label: 'add' }, { from: 's', to: 't', label: 'mismatch', tone: 'bad' }] },
  ], ['worker']),
];
export const DOC_PATTERNS_LEARN: Pattern[] = [
  P('loop', '🔁', 'Corrections become training data', 'Every human fix is a labelled example.', [['h', '👀', 'Reviewer'], ['l', '🏷️', 'Labels'], ['m', '🧾', 'Model']], [
    { say: 'Fixes are saved as labels…', moves: [{ from: 'h', to: 'l', label: 'corrected' }] },
    { say: '…and the custom model is retrained monthly.', moves: [{ from: 'l', to: 'm', label: 'retrain', tone: 'fix' }] },
  ], ['review', 'docint']),
  P('composed', '🧩', 'One model per layout', 'Visually different documents get their own model, composed behind a classifier.', [['c', '🗂️', 'Classifier'], ['a', '🧾', 'Vendor A'], ['b', '🧾', 'Vendor B']], [
    { say: 'The classifier routes to the right model.', moves: [{ from: 'c', to: 'a', label: '0.96' }, { from: 'c', to: 'b', label: '0.03', tone: 'fix' }] },
  ], ['docint']),
  P('measure', '📊', 'Field accuracy, not just averages', 'A wrong total matters more than a wrong date.', [['t', '🧪', 'Test set'], ['f', '📊', 'Per-field'], ['g', '🚦', 'Gate']], [
    { say: 'Total accuracy 99.5%, date 97%: fine for posting?', moves: [{ from: 't', to: 'f', label: 'score' }, { from: 'f', to: 'g', label: 'pass', tone: 'fix' }] },
  ], ['docint']),
];

/* -------------------------------------------------------------- pickers */
export const DOC_PICK_WHY: Pick = {
  question: 'Finance types 30,000 invoices a month into the ERP. How do you automate it?', recommended: 'Extract, validate, review low confidence',
  options: [
    opt('Extract and post everything', 'Straight into the ERP.', 'Maximum automation.', 'Blurry totals, fraud and duplicates get paid.', 'Never for money.', 'bad', 'Automation without checks just pays mistakes faster.'),
    opt('Extract, validate, review low confidence', 'Confidence threshold, business rules, duplicate check, human review queue.', 'Most go straight through; risky ones get eyes.', 'A review team and app.', 'Almost always.', 'best', 'Right. Automate the easy, review the doubtful.'),
    opt('OCR only, people type the rest', 'Text extraction, manual fields.', 'Simple.', 'Little time saved.', 'Rare document types.', 'ok', 'Safe but slow.'),
  ],
};
export const DOC_PICK_THRESHOLD: Pick = {
  question: 'Where do you set the confidence threshold for invoice totals?', recommended: 'High for money fields, tuned on a test set',
  options: [
    opt('0.50 everywhere', 'Accept almost everything.', 'High straight-through.', 'Wrong totals get paid.', 'Never for money.', 'bad', 'Cheap now, expensive later.'),
    opt('High for money fields, tuned on a test set', 'e.g. 0.90 for totals and bank details, lower for descriptions; measured per field.', 'Errors stay rare where they cost most.', 'Some more review.', 'Most pipelines.', 'best', 'Right. Threshold by risk, set with data.'),
    opt('0.99 everywhere', 'Review almost everything.', 'Very few errors.', 'Little automation; reviewers drown.', 'Regulated pilots.', 'ok', 'Safe, but you built an expensive scanner.'),
  ],
};
export const DOC_PICK_SCALE: Pick = {
  question: 'Month-end brings 3× the documents. How does the pipeline cope?', recommended: 'Queue, backoff, dead-letter',
  options: [
    opt('Call the API as fast as files arrive', 'Direct calls from the mailbox trigger.', 'Simple.', '429s; documents lost.', 'Tiny volumes.', 'bad', 'Bursts above the TPS limit get throttled.'),
    opt('Queue, backoff, dead-letter', 'Service Bus buffers; workers honour Retry-After; failures park in a dead-letter queue.', 'Nothing lost, steady throughput.', 'A little latency at peaks.', 'Always.', 'best', 'Right. Smooth the burst.'),
    opt('Raise the TPS limit only', 'Support ticket for more TPS.', 'Faster.', 'Still no protection from spikes or failures.', 'Alongside a queue.', 'ok', 'Helps throughput, not resilience.'),
  ],
};
export const DOC_PICK_FRAUD: Pick = {
  question: 'A perfect-looking invoice has a new bank account. What happens?', recommended: 'Hold and verify out of band',
  options: [
    opt('Pay it: confidence is 0.97', 'High confidence → post.', 'Fast.', 'Confidence measures reading, not honesty.', 'Never.', 'bad', 'The model read the fake bank account perfectly.'),
    opt('Hold and verify out of band', 'Rule: bank details must match vendor master; changes are verified by phone.', 'Stops payment fraud.', 'A call for each change.', 'Always.', 'best', 'Right. Business rules catch what OCR can’t.'),
    opt('Reject all bank changes', 'Never accept changes.', 'Safe.', 'Real changes never happen.', 'Never.', 'bad', 'Vendors do change banks; verify, don’t block.'),
  ],
};
export const DOC_PICK_MODEL: Pick = {
  question: 'You receive invoices, receipts and contracts in one mailbox. Which models?', recommended: 'Classifier + one model per type',
  options: [
    opt('Invoice model for everything', 'One model.', 'Simple.', 'Contracts read as invoices: garbage fields.', 'Single document type only.', 'bad', 'Wrong model, wrong data.'),
    opt('Classifier + one model per type', 'Classify, then route to prebuilt or custom models (composed).', 'Right fields for each type.', 'Train a classifier.', 'Mixed inboxes.', 'best', 'Right. Know what it is, then read it.'),
    opt('Ask senders to use separate mailboxes', 'Process change.', 'No classifier.', 'People won’t comply.', 'Never alone.', 'ok', 'Nice idea; still classify.'),
  ],
};
export const DOC_PICK_PII: Pick = {
  question: 'Claim forms contain ID numbers and bank details. How do you handle them?', recommended: 'Encrypt, restrict, mask, retain briefly',
  options: [
    opt('Store everything forever', 'Keep every file and field.', 'Simple.', 'Breach risk and compliance problems.', 'Never.', 'bad', 'Data you keep is data you can lose.'),
    opt('Encrypt, restrict, mask, retain briefly', 'Private endpoints, managed identity, masked logs, retention policy, reviewer access by role.', 'Lower risk, compliant.', 'More setup.', 'Always for PII.', 'best', 'Right. Least access, least retention.'),
    opt('Don’t automate PII documents', 'Manual only.', 'Fewer systems touch PII.', 'Slow; people see more PII.', 'Rarely.', 'ok', 'Manual handling has risks too.'),
  ],
};

/* ----------------------------------------------------------------- evals */
export const DOC_EVAL_ROWS: EvalRow[] = [
  { q: 'Clean supplier invoice', a: { grounded: true, tool: true, note: 'all fields right' }, b: { grounded: true, tool: true, note: 'all fields right' } },
  { q: 'Faxed invoice (blurry)', a: { grounded: false, tool: true, note: 'total misread' }, b: { grounded: true, tool: true, note: 'total right' } },
  { q: 'Two-page invoice', a: { grounded: true, tool: true, note: 'ok' }, b: { grounded: true, tool: false, note: 'missed page 2 lines' } },
  { q: 'Receipt with tip', a: { grounded: true, tool: true, note: 'ok' }, b: { grounded: true, tool: true, note: 'ok' } },
  { q: 'Vendor B new layout', a: { grounded: false, tool: false, note: 'wrong fields' }, b: { grounded: true, tool: true, note: 'new model' } },
  { q: 'Handwritten claim', a: { grounded: true, tool: true, note: 'sent to review' }, b: { grounded: true, tool: true, note: 'sent to review' } },
];
