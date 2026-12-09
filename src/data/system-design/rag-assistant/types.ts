/**
 * AIS-103 RAG knowledge assistant: types for the RAG simulation (RagSim).
 * A small corpus of chunks with access groups and versions; questions score each chunk for
 * keyword and vector relevance; switches (trimming, freshness, hybrid, grounding rule, chunk size)
 * decide which chunks reach the model and what the answer is.
 */
import type { ArchNode, ArchStep } from '../mobile/types';

export type RagChunkSize = 'small' | 'medium' | 'large';
export type RagSwitch = 'trim' | 'fresh' | 'hybrid' | 'ground';

export interface RagDoc { id: string; icon: string; title: string; groups: string[]; superseded?: boolean }
export interface RagChunk { id: string; doc: string; text: string }

export interface RagUser { id: string; icon: string; name: string; groups: string[] }

/** An answer and how to judge it. */
export interface RagAnswer { text: string; verdict: 'correct' | 'refused' | 'leak' | 'stale' | 'wrong' | 'partial' | 'invented'; note: string }

export interface RagQuestion {
  id: string;
  icon: string;
  q: string;
  /** Who asks by default. */
  user: string;
  /** Relevance per chunk id: [keyword score 0–1, vector score 0–1]. Missing = not relevant. */
  scores: Record<string, [number, number]>;
  /** The chunk(s) that hold the true answer for a user allowed to see them. */
  good: string[];
  /** Answers by outcome. The sim picks one from the retrieved chunks and switches. */
  answers: Partial<Record<'good' | 'leak' | 'stale' | 'wrong' | 'none' | 'invent' | 'partial', RagAnswer>>;
  /** With small chunks the answer is split and only half is retrieved. */
  splitWhenSmall?: boolean;
  teaches: string;
}

export interface RagDesign {
  docs: RagDoc[];
  chunks: RagChunk[];
  users: RagUser[];
  questions: RagQuestion[];
  nodes: ArchNode[];
  steps: ArchStep[];
  buildSlots: string[];
}
