/**
 * AIS-103 RAG knowledge assistant (/system-design/ai/rag-assistant/): answers from company
 * documents with citations and permissions. Animation first: RagSim in every lesson.
 */
import type { SdDomain } from '../mobile';
import { RAG_LESSONS, RAG_DEEP, RAG_INTERVIEW } from './lessons';

export { RAG_DESIGN, RAG_EVAL_ROWS } from './design';
export type { RagLesson } from './lessons';

export const RAG_ASSISTANT: SdDomain = {
  slug: 'rag-assistant',
  base: '/system-design/ai/rag-assistant/',
  hub: { label: 'AI System Design', crumb: 'AI', href: '/system-design/ai/' },
  code: 'AIS-103',
  icon: '📚',
  title: 'RAG knowledge assistant',
  line: 'Answers from company documents, with citations and access control.',
  teaches: ['Chunking', 'Hybrid search', 'Citations', 'Permissions'],
  exam: { questions: 20, minutes: 25, pass: 70 },
  page: {
    heading: 'RAG knowledge assistant: the full system design',
    subtitle: 'Design an assistant that answers employee questions from company documents: chunking, hybrid search, permissions, freshness, citations and evaluation. Learn it by running questions through a live RAG pipeline and switching its safeguards off.',
    objectives: [
      'Design the ingest and query pipelines',
      'Chunk documents by structure with overlap',
      'Retrieve with hybrid search and reranking',
      'Enforce permissions with security trimming',
      'Keep answers current with incremental indexing',
      'Cite every claim, refuse when sources don’t answer',
      'Evaluate retrieval and answers separately',
    ],
    hours: 2,
    updated: '2026-12-09',
  },
  modules: [
    { id: 'rag-design', title: 'The RAG design', lessons: RAG_LESSONS },
    { id: 'deep-dives', title: 'Deep dives', lessons: RAG_DEEP },
    { id: 'interview', title: 'Interview mastery', lessons: RAG_INTERVIEW },
  ],
};
