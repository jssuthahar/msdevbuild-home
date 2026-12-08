/**
 * AIS-102 LLM gateway platform: types for the live gateway simulation (GatewaySim).
 * A scenario sets traffic per app (requests/s), the share of repeated FAQ prompts and attacks,
 * and which backends are down. Policies (auth, limit, cache, safety, router, metrics) are switches.
 */
import type { ArchNode, ArchStep, Pattern } from '../mobile/types';

export type GwPolicy = 'auth' | 'limit' | 'cache' | 'safety' | 'router' | 'metrics';
export type GwBackend = 'ptu' | 'east' | 'sweden';

export interface GwScenario {
  id: string;
  icon: string;
  title: string;
  /** One line: what to watch. */
  teaches: string;
  /** Requests per second per app. `leak` = traffic from a leaked key (no valid subscription). */
  rates: { shop: number; support: number; batch: number; leak?: number };
  /** Share of requests that repeat a common question (0–1). */
  faq: number;
  /** Share of requests carrying a prompt attack (0–1). */
  attack: number;
  /** Backends that are down in this scenario. */
  down?: GwBackend[];
  /** Policies to switch off when the scenario starts (to show what breaks). */
  off?: GwPolicy[];
}

export interface GatewayDesign {
  nodes: ArchNode[];
  steps: ArchStep[];
  buildSlots: string[];
  scenarios: GwScenario[];
  patterns: Pattern[];
}
