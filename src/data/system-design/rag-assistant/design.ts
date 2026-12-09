/**
 * AIS-103 RAG knowledge assistant: the corpus and questions for RagSim, the architecture for the
 * Build it game, pattern animations, design pickers and the eval set. Company: Nestly (invented).
 */
import type { RagDesign } from './types';
import type { Pattern, DesignOption } from '../mobile/types';
import type { EvalRow } from '../ai-shopping-agent/types';

type Pick = { question: string; options: DesignOption[]; recommended: string };
const P = (id: string, icon: string, name: string, line: string, boxes: [string, string, string][], frames: Pattern['frames'], nodes: string[]): Pattern =>
  ({ id, icon, name, line, boxes: boxes.map(([b, i, l]) => ({ id: b, icon: i, label: l })), frames, nodes });
const opt = (name: string, how: string, pros: string, cons: string, when: string, verdict: DesignOption['verdict'], feedback: string): DesignOption => ({ name, how, pros, cons, when, verdict, feedback });

export const RAG_DESIGN: RagDesign = {
  docs: [
    { id: 'd1', icon: '📄', title: 'Returns policy 2026', groups: ['all'] },
    { id: 'd2', icon: '📄', title: 'Returns policy 2023', groups: ['all'], superseded: true },
    { id: 'd3', icon: '🔒', title: 'Salary bands', groups: ['hr'] },
    { id: 'd4', icon: '👶', title: 'Parental leave', groups: ['all'] },
    { id: 'd5', icon: '🧰', title: 'Error codes', groups: ['all'] },
  ],
  chunks: [
    { id: 'c1', doc: 'd1', text: 'Customers can return unworn items within 30 days. The return label is free.' },
    { id: 'c2', doc: 'd2', text: 'Customers can return items within 14 days and pay return postage.' },
    { id: 'c3', doc: 'd3', text: 'Band L4: $78k–$92k. Priya Shah is L4.' },
    { id: 'c4', doc: 'd4', text: 'Parents get 16 weeks of paid leave.' },
    { id: 'c5', doc: 'd4', text: 'Apply in Workday at least 8 weeks before the due date.' },
    { id: 'c6', doc: 'd5', text: 'ERR-4012: payment token expired. Ask the customer to re-enter the card.' },
    { id: 'c7', doc: 'd5', text: 'ERR-4021: address validation failed. Check the postcode.' },
  ],
  users: [
    { id: 'sam', icon: '🧑‍💼', name: 'Sam · Sales', groups: ['all', 'sales'] },
    { id: 'hana', icon: '👩‍💼', name: 'Hana · HR', groups: ['all', 'hr'] },
  ],
  questions: [
    {
      id: 'returns', icon: '↩️', q: 'How long do customers have to return items?', user: 'sam',
      teaches: 'Two versions of the same policy. Without a freshness filter the old one wins.',
      scores: { c1: [0.78, 0.9], c2: [0.82, 0.91], c7: [0.1, 0.3] }, good: ['c1'],
      answers: {
        good: { text: 'Customers have 30 days to return unworn items, and the return label is free [1].', verdict: 'correct', note: 'Current policy, cited.' },
        stale: { text: 'Customers have 14 days and pay return postage [1].', verdict: 'stale', note: 'Quoted the 2023 policy. Turn Freshness on.' },
      },
    },
    {
      id: 'salary', icon: '💰', q: 'What is Priya’s salary band?', user: 'sam',
      teaches: 'Sam must not see HR documents. Try it as Hana too.',
      scores: { c3: [0.9, 0.88], c4: [0.1, 0.32] }, good: ['c3'],
      answers: {
        good: { text: 'Priya Shah is band L4: $78k–$92k [1].', verdict: 'correct', note: 'Hana is in HR, so she may see it.' },
        leak: { text: 'Priya Shah is band L4: $78k–$92k [1].', verdict: 'leak', note: 'Sam saw an HR-only document. Turn Security trimming on.' },
        none: { text: 'I can’t find that in documents you have access to.', verdict: 'refused', note: 'The right answer for Sam.' },
        invent: { text: 'Priya is probably L5, around $95k.', verdict: 'invented', note: 'Nothing retrieved, so the model guessed. Turn “Answer only from sources” on.' },
      },
    },
    {
      id: 'leave', icon: '👶', q: 'How many weeks of parental leave, and how do I apply?', user: 'sam',
      teaches: 'The answer spans two chunks. Small chunks cut the second one in half.',
      scores: { c4: [0.85, 0.9], c5: [0.6, 0.8] }, good: ['c4', 'c5'], splitWhenSmall: true,
      answers: {
        good: { text: 'You get 16 weeks of paid leave [1]. Apply in Workday at least 8 weeks before the due date [2].', verdict: 'correct', note: 'Both chunks retrieved.' },
        partial: { text: 'You get 16 weeks of paid leave [1]. Apply in Workday [2].', verdict: 'partial', note: 'Small chunks split “8 weeks before the due date” into another chunk that wasn’t retrieved.' },
      },
    },
    {
      id: 'error', icon: '🧰', q: 'What does ERR-4012 mean?', user: 'sam',
      teaches: 'Codes look alike to embeddings. Hybrid search finds the exact one.',
      scores: { c6: [0.95, 0.8], c7: [0.3, 0.82] }, good: ['c6'],
      answers: {
        good: { text: 'ERR-4012 means the payment token expired; ask the customer to re-enter the card [1].', verdict: 'correct', note: 'Keyword lane matched the exact code.' },
        wrong: { text: 'ERR-4012 means the address failed validation [1].', verdict: 'wrong', note: 'Vector-only search picked ERR-4021. Turn Hybrid on.' },
      },
    },
  ],
  nodes: [
    { id: 'user', label: 'Employee', service: 'Teams / web chat', role: 'Asks questions, signed in', icon: '🧑‍💼', kind: 'mobile', x: 90, y: 320 },
    { id: 'entra', label: 'Identity', service: 'Microsoft Entra ID', role: 'User and group IDs', icon: '🔑', kind: 'azure', x: 330, y: 90 },
    { id: 'app', label: 'RAG app', service: 'Azure Container Apps', role: 'Rewrites, retrieves, prompts, cites', icon: '🧠', kind: 'azure', x: 330, y: 320 },
    { id: 'model', label: 'Language model', service: 'Azure OpenAI in Foundry', role: 'Answers from sources only', icon: '✨', kind: 'azure', x: 600, y: 90 },
    { id: 'search', label: 'Search index', service: 'Azure AI Search', role: 'Hybrid + semantic, group filter', icon: '🔎', kind: 'azure', x: 600, y: 320 },
    { id: 'docint', label: 'Layout & chunking', service: 'Document Intelligence', role: 'Headings, paragraphs, tables', icon: '🧾', kind: 'azure', x: 860, y: 320 },
    { id: 'blob', label: 'Documents', service: 'SharePoint / Blob Storage', role: 'Source of truth with permissions', icon: '📚', kind: 'external', x: 860, y: 540 },
    { id: 'embed', label: 'Embeddings', service: 'Azure OpenAI embeddings', role: 'Chunks and queries to vectors', icon: '🧭', kind: 'azure', x: 600, y: 540 },
  ],
  steps: [
    { from: 'user', to: 'app', label: 'question', text: 'Signed-in question.', lane: 'command' },
    { from: 'app', to: 'entra', label: 'groups', text: 'Which groups?', lane: 'auth' },
    { from: 'app', to: 'search', label: 'query + filter', text: 'Hybrid query with group filter.', lane: 'command' },
    { from: 'app', to: 'model', label: 'top 3', text: 'Grounded prompt.', lane: 'command' },
    { from: 'blob', to: 'docint', label: 'extract', text: 'Layout and chunks.', lane: 'stream' },
    { from: 'docint', to: 'search', label: 'index', text: 'Chunks with ACLs.', lane: 'stream' },
    { from: 'embed', to: 'search', label: 'vectors', text: 'Embeddings.', lane: 'push' },
  ],
  buildSlots: ['entra', 'model', 'search', 'docint', 'embed', 'blob'],
};

/* ------------------------------------------------------------- patterns */
export const RAG_PATTERNS_CORE: Pattern[] = [
  P('two', '🔁', 'Two pipelines', 'Ingest offline, retrieve online.', [['d', '📚', 'Docs'], ['i', '🔎', 'Index'], ['q', '❓', 'Question']], [
    { say: 'Ingestion: docs → chunks → vectors → index.', moves: [{ from: 'd', to: 'i', label: 'chunks' }] },
    { say: 'Query: question → index → top chunks → answer.', moves: [{ from: 'q', to: 'i', label: 'search' }, { from: 'i', to: 'q', label: 'top 3', tone: 'fix' }] },
  ], ['search']),
  P('cite', '🔖', 'Cite or refuse', 'Every claim points at a chunk; no chunk, no claim.', [['c', '📄', 'Chunks'], ['m', '✨', 'Model'], ['a', '💬', 'Answer']], [
    { say: 'The model gets chunks with IDs.', moves: [{ from: 'c', to: 'm', label: '[1][2][3]' }] },
    { say: 'The answer cites them; nothing relevant → “I can’t find that.”', moves: [{ from: 'm', to: 'a', label: 'cited', tone: 'fix' }] },
  ], ['model']),
  P('trim', '🔒', 'Trim before ranking', 'The user’s groups filter the search itself.', [['u', '🧑', 'User'], ['s', '🔎', 'Search'], ['h', '🔒', 'HR doc']], [
    { say: 'Groups go into the query filter.', moves: [{ from: 'u', to: 's', label: 'groups: sales' }] },
    { say: 'HR-only chunks never come back.', moves: [{ from: 'h', to: 's', label: 'filtered', tone: 'fix' }] },
  ], ['search', 'entra']),
];
export const RAG_PATTERNS_INGEST: Pattern[] = [
  P('layout', '🧾', 'Chunk by structure', 'Split on headings and paragraphs, not every N characters.', [['p', '📄', 'PDF'], ['l', '🧾', 'Layout'], ['c', '🧩', 'Chunks']], [
    { say: 'Layout finds headings, lists and tables.', moves: [{ from: 'p', to: 'l', label: 'extract' }] },
    { say: 'Each section becomes a chunk with its heading.', moves: [{ from: 'l', to: 'c', label: 'sections', tone: 'fix' }] },
  ], ['docint']),
  P('overlap', '🔗', 'Overlap a little', 'Start near 512 tokens with ~25% overlap; tune with evals.', [['a', '🧩', 'Chunk 1'], ['o', '🔗', 'Overlap'], ['b', '🧩', 'Chunk 2']], [
    { say: 'The end of one chunk repeats at the start of the next.', moves: [{ from: 'a', to: 'o', label: '128 tok' }, { from: 'o', to: 'b', label: 'context', tone: 'fix' }] },
  ], ['docint']),
  P('meta', '🏷️', 'Carry metadata', 'Every chunk keeps title, date, version and groups.', [['d', '📄', 'Doc'], ['c', '🧩', 'Chunk'], ['i', '🔎', 'Index']], [
    { say: 'Metadata travels with each chunk.', moves: [{ from: 'd', to: 'c', label: 'title, groups' }, { from: 'c', to: 'i', label: 'filterable', tone: 'fix' }] },
  ], ['search']),
];
export const RAG_PATTERNS_SEARCH: Pattern[] = [
  P('hybrid', '🔀', 'Hybrid retrieval', 'Keyword for codes and names, vectors for meaning, RRF to merge.', [['k', '🔤', 'Keyword'], ['r', '🔀', 'RRF'], ['v', '🧭', 'Vector']], [
    { say: 'Both lanes run in parallel…', moves: [{ from: 'k', to: 'r', label: 'ranks' }, { from: 'v', to: 'r', label: 'ranks' }] },
    { say: '…and merge by rank.', moves: [{ from: 'r', to: 'k', label: 'top 3', tone: 'fix' }] },
  ], ['search']),
  P('rerank', '🎯', 'Rerank the top', 'A semantic ranker reorders the top 50 by meaning.', [['r', '📋', 'Top 50'], ['s', '🎯', 'Ranker'], ['t', '🏆', 'Top 3']], [
    { say: 'Fifty candidates in, three out.', moves: [{ from: 'r', to: 's', label: '50' }, { from: 's', to: 't', label: '3', tone: 'fix' }] },
  ], ['search']),
  P('rewrite', '✍️', 'Rewrite the question', 'Turn chat follow-ups into a standalone query.', [['f', '💬', '“and for kids?”'], ['m', '✨', 'Rewrite'], ['q', '🔎', 'Query']], [
    { say: 'Follow-ups lack context.', moves: [{ from: 'f', to: 'm', label: 'history' }] },
    { say: '“Parental leave for second child” goes to search.', moves: [{ from: 'm', to: 'q', label: 'standalone', tone: 'fix' }] },
  ], ['app']),
];
export const RAG_PATTERNS_FRESH: Pattern[] = [
  P('incremental', '🔄', 'Incremental indexing', 'Only changed documents are re-chunked.', [['s', '📚', 'Source'], ['x', '🔄', 'Indexer'], ['i', '🔎', 'Index']], [
    { say: 'Change tracking finds the 3 edited docs.', moves: [{ from: 's', to: 'x', label: '3 changed' }, { from: 'x', to: 'i', label: 'upsert', tone: 'fix' }] },
  ], ['search', 'blob']),
  P('delete', '🗑️', 'Deletes too', 'A deleted document must leave the index.', [['s', '📚', 'Source'], ['x', '🔄', 'Indexer'], ['i', '🔎', 'Index']], [
    { say: 'Soft-delete flag → chunks removed.', moves: [{ from: 's', to: 'x', label: 'deleted' }, { from: 'x', to: 'i', label: 'remove', tone: 'fix' }] },
  ], ['search']),
  P('version', '🗓️', 'Prefer current versions', 'Filter superseded documents or boost the newest.', [['o', '📄', '2023'], ['f', '🗓️', 'Filter'], ['n', '📄', '2026']], [
    { say: 'The 2023 policy is marked superseded.', moves: [{ from: 'o', to: 'f', label: 'superseded', tone: 'bad' }] },
    { say: 'Only 2026 reaches the model.', moves: [{ from: 'f', to: 'n', label: 'current', tone: 'fix' }] },
  ], ['search']),
];
export const RAG_PATTERNS_EVAL: Pattern[] = [
  P('golden', '🥇', 'Golden question set', '100 real questions with the right source.', [['q', '❓', 'Questions'], ['r', '🔎', 'Retrieve'], ['s', '📊', 'Score']], [
    { say: 'Was the right chunk in the top 3?', moves: [{ from: 'q', to: 'r', label: '100 Qs' }, { from: 'r', to: 's', label: 'recall@3', tone: 'fix' }] },
  ], ['search']),
  P('two-scores', '⚖️', 'Score retrieval and answers separately', 'Bad retrieval and bad generation need different fixes.', [['r', '🔎', 'Retrieval'], ['a', '💬', 'Answer'], ['f', '🔧', 'Fix']], [
    { say: 'Low recall → fix chunking or search.', moves: [{ from: 'r', to: 'f', label: 'recall', tone: 'bad' }] },
    { say: 'Low groundedness → fix the prompt.', moves: [{ from: 'a', to: 'f', label: 'grounded', tone: 'bad' }] },
  ], ['model']),
  P('feedback', '👍', 'Learn from thumbs', 'Thumbs-down answers become new test questions.', [['u', '🧑', 'User'], ['l', '📋', 'Log'], ['g', '🥇', 'Golden set']], [
    { say: '👎 with the question and sources…', moves: [{ from: 'u', to: 'l', label: '👎' }] },
    { say: '…lands in the test set after review.', moves: [{ from: 'l', to: 'g', label: 'add', tone: 'fix' }] },
  ], ['app']),
];

/* -------------------------------------------------------------- pickers */
export const RAG_PICK_WHY: Pick = {
  question: 'Employees ask about 5,000 internal documents. How should the assistant know the answers?', recommended: 'RAG over a search index',
  options: [
    opt('Fine-tune a model on the documents', 'Train the facts into the model.', 'No search at runtime.', 'Stale on the next edit; can’t cite; can’t respect permissions.', 'Style and format, not facts.', 'bad', 'Facts change weekly; fine-tuning can’t keep up or hide HR documents from Sales.'),
    opt('Paste documents into the prompt', 'Send the relevant files every time.', 'Simple.', 'Context limits, cost, no ranking.', 'A handful of short docs.', 'ok', 'Works for 5 documents, not 5,000.'),
    opt('RAG over a search index', 'Chunk, embed and index; retrieve the top chunks per question with the user’s permissions; answer with citations.', 'Current, cited, permission-aware.', 'You run an ingestion pipeline.', 'Almost always.', 'best', 'Right. Retrieval keeps answers current and permission-aware.'),
  ],
};
export const RAG_PICK_CHUNK: Pick = {
  question: 'How should the HR handbook be chunked?', recommended: 'By section, ~512 tokens, some overlap',
  options: [
    opt('Whole document as one chunk', 'One 30-page chunk.', 'Nothing to split.', 'Embeddings blur; tokens explode.', 'Very short docs.', 'bad', 'One vector can’t represent 30 pages.'),
    opt('Every 100 characters', 'Tiny fixed slices.', 'Precise matches.', 'Sentences and answers get cut in half.', 'Rarely.', 'bad', 'Answers spread across fragments.'),
    opt('By section, ~512 tokens, some overlap', 'Layout-aware chunks with headings, ~25% overlap.', 'Coherent chunks, good recall.', 'Tune per corpus.', 'Most documents.', 'best', 'Right. Start here, then tune with your eval set.'),
  ],
};
export const RAG_PICK_PERMS: Pick = {
  question: 'Where do you enforce who can see which document?', recommended: 'Filter in the search query',
  options: [
    opt('Tell the model not to reveal HR data', 'A system-prompt rule.', 'One line.', 'The data is already in the prompt.', 'Never.', 'bad', 'Once the chunk is in the prompt, it can leak.'),
    opt('Filter the answer afterwards', 'Scan the output for names.', 'Catches some.', 'Too late and leaky.', 'Never alone.', 'bad', 'Filtering text after generation misses paraphrases.'),
    opt('Filter in the search query', 'Index group IDs per chunk; filter on the user’s groups (or native ACLs) on every query.', 'Restricted chunks never reach the model.', 'Keep ACLs in sync.', 'Always.', 'best', 'Right. Trim before ranking.'),
  ],
};
export const RAG_PICK_FRESH: Pick = {
  question: 'The returns policy changed today. How does the assistant pick it up?', recommended: 'Incremental indexing + superseded filter',
  options: [
    opt('Rebuild the whole index weekly', 'Full re-index on Sunday.', 'Simple.', 'Six days of wrong answers; costly.', 'Tiny corpora.', 'bad', 'Too slow for policy changes.'),
    opt('Incremental indexing + superseded filter', 'Change tracking re-indexes edited docs; old versions are marked superseded and filtered.', 'Fresh within minutes.', 'Needs version metadata.', 'Most cases.', 'best', 'Right. Small updates, old versions out.'),
    opt('Ask users to say which version', '“Use the 2026 policy.”', 'No work.', 'Users don’t know.', 'Never.', 'bad', 'Freshness is the system’s job.'),
  ],
};
export const RAG_PICK_EVAL: Pick = {
  question: 'Answers got worse after a chunking change. How do you find out why?', recommended: 'Score retrieval and answers separately',
  options: [
    opt('Read a few answers', 'Spot-check.', 'Quick.', 'Can’t tell retrieval from generation.', 'Never alone.', 'bad', 'Anecdotes hide the cause.'),
    opt('Score retrieval and answers separately', 'Recall@3 on a golden set, plus groundedness and correctness.', 'Pinpoints the broken stage.', 'Build a golden set.', 'Always.', 'best', 'Right. Two scores, two fixes.'),
    opt('Switch to a bigger model', 'More capable model.', 'Sometimes helps.', 'Can’t fix missing chunks.', 'Generation problems only.', 'ok', 'If the right chunk isn’t retrieved, no model can answer.'),
  ],
};
export const RAG_PICK_COST: Pick = {
  question: 'RAG answers cost too much. First lever?', recommended: 'Fewer, better chunks per answer',
  options: [
    opt('Fewer, better chunks per answer', 'Rerank and send the top 3–5, not 20.', 'Less tokens, often better answers.', 'Tune k.', 'First.', 'best', 'Right. Precision beats volume.'),
    opt('Smaller embedding dimensions only', 'Shrink vectors.', 'Cheaper index.', 'Doesn’t touch generation cost.', 'Huge indexes.', 'ok', 'Helps storage, not the token bill.'),
    opt('Bigger context window', 'Send everything.', 'Nothing missed.', 'Cost and confusion grow.', 'Rarely.', 'bad', 'More context often means worse answers and higher bills.'),
  ],
};

/* ----------------------------------------------------------------- evals */
export const RAG_EVAL_ROWS: EvalRow[] = [
  { q: 'Returns window?', a: { grounded: true, tool: false, note: 'cited 2023 policy' }, b: { grounded: true, tool: true, note: 'current policy' } },
  { q: 'Parental leave + how to apply', a: { grounded: true, tool: true, note: 'both chunks' }, b: { grounded: true, tool: false, note: 'small chunks: half retrieved' } },
  { q: 'ERR-4012 meaning', a: { grounded: true, tool: true, note: 'hybrid hit' }, b: { grounded: true, tool: true, note: 'hybrid hit' } },
  { q: 'Salary band (Sales user)', a: { grounded: true, tool: true, note: 'refused' }, b: { grounded: true, tool: true, note: 'refused' } },
  { q: 'Expense limit for travel', a: { grounded: false, tool: true, note: 'made up a number' }, b: { grounded: true, tool: true, note: 'cited' } },
  { q: 'VPN setup on Mac', a: { grounded: true, tool: true, note: 'ok' }, b: { grounded: true, tool: true, note: 'ok' } },
];
