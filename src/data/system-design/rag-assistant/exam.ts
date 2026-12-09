/** AIS-103 RAG knowledge assistant: certification exam bank. Original questions. Build-time only. */
import type { ExamQuestion, ExamSpec } from '@msdevbuild/config/exam/types';

const R = { author: 'MSDEVBUILD System Design draft 2026-12-09' };
type Q = ExamQuestion extends infer T ? (T extends ExamQuestion ? Omit<T, 'review' | 'lesson'> : never) : never;
const q = (x: Q): ExamQuestion => ({ ...x, lesson: x.module, review: R }) as ExamQuestion;

const BANK: ExamQuestion[] = [
  q({ id: 'ais103-ov-01', module: 'overall-design', difficulty: 1, type: 'single', objective: 'RAG basics', prompt: 'How does a RAG assistant answer from company documents?', options: ['The model was trained on them', 'It retrieves relevant chunks per question and answers from them', 'It reads every document each time', 'It guesses'], answer: 1, why: 'Retrieve, then generate.' }),
  q({ id: 'ais103-ov-02', module: 'overall-design', difficulty: 2, type: 'order', objective: 'Query path', prompt: 'Order the query path.', items: ['Read the user’s groups', 'Rewrite the question', 'Filtered hybrid search', 'Rerank and keep the top 3', 'Answer with citations'], why: 'Identity, query, retrieve, rank, answer.' }),
  q({ id: 'ais103-ov-03', module: 'overall-design', difficulty: 2, type: 'match', objective: 'Map services', prompt: 'Match each job to the service.', pairs: [['Chunk index with filters', 'Azure AI Search'], ['Headings and tables from PDFs', 'Document Intelligence'], ['User groups', 'Microsoft Entra ID']], extra: ['Azure Front Door'], why: 'One job each.' }),
  q({ id: 'ais103-ch-01', module: 'ingestion-and-chunking', difficulty: 2, type: 'single', objective: 'Chunk size', prompt: 'A good starting point for chunking policy documents?', options: ['100 characters', 'By section, around 512 tokens, ~25% overlap', 'One chunk per document', 'One sentence each, no overlap'], answer: 1, why: 'Coherent chunks, tuned later.' }),
  q({ id: 'ais103-ch-02', module: 'ingestion-and-chunking', difficulty: 2, type: 'multi', objective: 'Chunk metadata', prompt: 'Which fields should every chunk carry? Choose all that apply.', options: ['Document title', 'Version or date', 'Permitted groups', 'The user’s password', 'Source link'], answer: [0, 1, 2, 4], why: 'Citations, freshness, security.' }),
  q({ id: 'ais103-ch-03', module: 'ingestion-and-chunking', difficulty: 2, type: 'scenario', objective: 'Split answers', prompt: 'Answers often miss the second half of a step. Likely cause?', options: ['Model too small', 'Chunks too small and cut mid-answer', 'Too many replicas', 'Wrong region'], answer: 1, why: 'Fix chunking and overlap.' }),
  q({ id: 'ais103-hy-01', module: 'hybrid-retrieval', difficulty: 2, type: 'scenario', objective: 'Codes', prompt: 'Users ask about error codes and get the wrong code. Fix?', options: ['Bigger embeddings', 'Hybrid search with keyword matching', 'More chunks', 'Lower temperature'], answer: 1, why: 'Exact tokens need keywords.' }),
  q({ id: 'ais103-hy-02', module: 'hybrid-retrieval', difficulty: 2, type: 'single', objective: 'Follow-ups', prompt: 'Why rewrite “and for kids?” before searching?', options: ['Shorter', 'It lacks context on its own', 'Security', 'Cost'], answer: 1, why: 'Standalone queries retrieve.' }),
  q({ id: 'ais103-hy-03', module: 'hybrid-retrieval', difficulty: 2, type: 'single', objective: 'k', prompt: 'How many chunks should usually go to the model?', options: ['1', '3–5 after reranking', '50', 'All'], answer: 1, why: 'Precision over volume.' }),
  q({ id: 'ais103-pm-01', module: 'permissions', difficulty: 2, type: 'single', objective: 'Enforcement', prompt: 'Where must document permissions be enforced?', options: ['System prompt', 'Search query filter', 'Output scan', 'Client UI'], answer: 1, why: 'Restricted chunks never reach the prompt.' }),
  q({ id: 'ais103-pm-02', module: 'permissions', difficulty: 2, type: 'error', objective: 'Spot the leak', prompt: 'Which line causes a data leak?', code: 'groups = entra.groups(user)\nquery = rewrite(question)\nresults = search(query, top=3)\nanswer = llm(results, question)', line: 3, why: 'No group filter on the search.' }),
  q({ id: 'ais103-pm-03', module: 'permissions', difficulty: 3, type: 'multi', objective: 'Testing', prompt: 'Which tests belong in a permissions release check? Choose all that apply.', options: ['Allowed user gets the answer', 'Denied user gets a refusal', 'Permission change is reflected after re-index', 'Only admin accounts'], answer: [0, 1, 2], why: 'Both sides and changes.' }),
  q({ id: 'ais103-ci-01', module: 'citations-and-grounding', difficulty: 1, type: 'single', objective: 'Refusal', prompt: 'Retrieved chunks don’t answer the question. The assistant should…', options: ['Answer from memory', 'Say it can’t find it, offer sources', 'Pick the closest chunk anyway', 'Retry forever'], answer: 1, why: 'Cite or refuse.' }),
  q({ id: 'ais103-ci-02', module: 'citations-and-grounding', difficulty: 2, type: 'single', objective: 'Groundedness', prompt: 'A groundedness check verifies…', options: ['Latency', 'That claims are supported by the sources', 'Spelling', 'Token count'], answer: 1, why: 'Support for claims.' }),
  q({ id: 'ais103-fr-01', module: 'freshness-and-updates', difficulty: 2, type: 'scenario', objective: 'Stale policy', prompt: 'The bot quotes last year’s policy. Fix?', options: ['Fine-tune', 'Version metadata + superseded filter', 'Bigger model', 'Delete the index'], answer: 1, why: 'Prefer current versions.' }),
  q({ id: 'ais103-fr-02', module: 'freshness-and-updates', difficulty: 2, type: 'match', objective: 'Freshness tools', prompt: 'Match each problem to the fix.', pairs: [['Edits take a week to appear', 'Change tracking'], ['Deleted docs still answer', 'Deletion detection'], ['Old and new versions both rank', 'Superseded filter']], extra: ['More replicas'], why: 'Each has its own mechanism.' }),
  q({ id: 'ais103-ev-01', module: 'evaluation', difficulty: 2, type: 'single', objective: 'Recall', prompt: 'Recall@3 measures…', options: ['Answer style', 'Whether the right chunk is in the top 3', 'Latency', 'Cost'], answer: 1, why: 'Retrieval quality.' }),
  q({ id: 'ais103-ev-02', module: 'evaluation', difficulty: 2, type: 'scenario', objective: 'Debug', prompt: 'Recall@3 is 95% but answers are often wrong. Look at…', options: ['Chunking', 'The prompt and generation', 'The indexer', 'Replicas'], answer: 1, why: 'Retrieval is fine; generation isn’t.' }),
  q({ id: 'ais103-co-01', module: 'cost-and-scale', difficulty: 2, type: 'single', objective: 'Cost driver', prompt: 'Main driver of RAG answer cost?', options: ['Index size', 'Chunks per answer × chunk size', 'Number of users', 'Region'], answer: 1, why: 'Tokens per answer.' }),
  q({ id: 'ais103-co-02', module: 'cost-and-scale', difficulty: 2, type: 'match', objective: 'Scaling', prompt: 'Match the need to the Azure AI Search unit.', pairs: [['More queries per second', 'Replicas'], ['Bigger index', 'Partitions']], extra: ['Indexers'], why: 'Replicas for QPS, partitions for size.' }),
  q({ id: 'ais103-ms-01', module: 'multi-step-questions', difficulty: 2, type: 'single', objective: 'Decompose', prompt: '“Compare leave in Malaysia and the UK.” Best approach?', options: ['One search', 'Decompose into two filtered sub-queries, then combine', 'Fine-tune', 'Ask the user to split it'], answer: 1, why: 'One lookup per part.' }),
  q({ id: 'ais103-iv-01', module: 'design-a-rag-assistant', difficulty: 2, type: 'multi', objective: 'Strong answer', prompt: 'Which belong in a strong RAG design answer? Choose all that apply.', options: ['Security trimming', 'Freshness SLA', 'Golden-set evaluation', 'Fine-tuning on all documents', 'Cite or refuse'], answer: [0, 1, 2, 4], why: 'Fine-tuning isn’t how facts get in.' }),
  q({ id: 'ais103-iv-02', module: 'design-a-rag-assistant', difficulty: 3, type: 'order', objective: 'Interview flow', prompt: 'Order a 45-minute answer.', items: ['Sources, users, permissions', 'Ingestion pipeline', 'Query pipeline', 'Deep dive', 'Evaluation and cost'], why: 'Scope, ingest, query, dive, operate.' }),
];

export const AIS103_EXAM: ExamSpec = {
  course: 'rag-assistant',
  title: 'AIS-103 RAG Knowledge Assistant Certification Exam',
  modes: {
    cert: { label: 'Certification', questions: 20, minutes: 25, pass: 70, allowBack: false, showCount: false, review: 'summary', partial: true, certifies: true },
    practice: { label: 'Practice', questions: 12, minutes: 15, pass: 70, allowBack: true, showCount: true, review: 'full', partial: true, certifies: false },
  },
  blueprint: {
    'overall-design': 2, 'ingestion-and-chunking': 3, 'hybrid-retrieval': 2, permissions: 3, 'citations-and-grounding': 2,
    'freshness-and-updates': 2, evaluation: 2, 'cost-and-scale': 2, 'multi-step-questions': 1, 'design-a-rag-assistant': 1,
  },
  bank: BANK,
};
