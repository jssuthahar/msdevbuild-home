/**
 * AIS-104 customer support agent: types for the live support queue (SupportSim).
 * Tickets of different kinds arrive; six policies and the number of human agents decide whether
 * the AI resolves a ticket, hands it to a person, or produces a bad outcome.
 */
import type { ArchNode, ArchStep } from '../mobile/types';

export type SupPolicy = 'conf' | 'limit' | 'mood' | 'verify' | 'shield' | 'summary';
export type TicketKind = 'wismo' | 'refund-small' | 'refund-big' | 'angry' | 'account' | 'bug' | 'legal' | 'inject' | 'outage';

export interface TicketType {
  kind: TicketKind;
  icon: string;
  /** Short subject shown on the card. */
  subject: string;
  /** What the AI can do with it when everything goes right. */
  aiAction: string;
}

export interface SupScenario {
  id: string;
  icon: string;
  title: string;
  teaches: string;
  /** Relative weights of ticket kinds arriving. */
  mix: Partial<Record<TicketKind, number>>;
  /** Share of account tickets that are takeover attempts, refund-big that are fraud. */
  takeover?: number;
  fraud?: number;
  /** Policies off at start (to show what breaks) and humans on shift. */
  off?: SupPolicy[];
  humans?: number;
}

export interface SupportDesign {
  types: TicketType[];
  scenarios: SupScenario[];
  nodes: ArchNode[];
  steps: ArchStep[];
  buildSlots: string[];
}
