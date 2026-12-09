/**
 * AIS-105 document intelligence pipeline: types for the live pipeline simulation (DocSim).
 * Documents arrive; a classifier picks the model, fields come back with confidence, rules
 * validate them, and the router posts, sends to review, or rejects. Switches and a confidence
 * threshold decide how many go straight through and how many errors reach the ERP.
 */
import type { ArchNode, ArchStep } from '../mobile/types';

export type DocSwitch = 'classify' | 'rules' | 'dup' | 'review' | 'queue';
export type DocKind = 'invoice' | 'blurry' | 'receipt' | 'handwritten' | 'duplicate' | 'fake' | 'contract';

export interface DocType {
  kind: DocKind;
  icon: string;
  title: string;
  /** Fields with their typical confidence when the right model reads a clean copy. */
  fields: [string, number][];
  /** Posting it automatically would put wrong data in the ERP (unless a check stops it). */
  harmful?: boolean;
  /** Fails a business rule (vendor master, totals) when rules are on. */
  failsRules?: string;
  /** Is a repeat of an earlier document. */
  duplicate?: boolean;
  /** Needs its own model; with the invoice model the fields are nonsense. */
  ownModel?: boolean;
}

export interface DocScenario {
  id: string;
  icon: string;
  title: string;
  teaches: string;
  mix: Partial<Record<DocKind, number>>;
  /** Documents arriving per tick. */
  rate: number;
  off?: DocSwitch[];
  threshold?: number;
  reviewers?: number;
}

export interface DocDesign {
  types: DocType[];
  scenarios: DocScenario[];
  nodes: ArchNode[];
  steps: ArchStep[];
  buildSlots: string[];
}
