/**
 * AI System Design track (/system-design/ai/): System Design → AI → case-study course → lessons.
 * Same shape as Mobile System Design: each course is an SdDomain with its own base URL.
 * A course without lessons is listed as "coming soon". Built one course at a time.
 */
import type { SdDomain } from '../mobile';
import { AI_SHOPPING_AGENT } from '../ai-shopping-agent';

export const AI_HUB = { label: 'AI System Design', crumb: 'AI', href: '/system-design/ai/' };

const planned = (slug: string, code: string, icon: string, title: string, line: string, teaches: string[]): SdDomain =>
  ({ slug, code, icon, title, line, teaches, modules: [], base: `/system-design/ai/${slug}/`, hub: AI_HUB });

export const AI_COURSES: SdDomain[] = [
  AI_SHOPPING_AGENT,
  planned('llm-gateway', 'AIS-102', '🚪', 'LLM gateway platform', 'One front door for every model: quotas, routing, caching, safety.', ['Token limits', 'Routing', 'Semantic cache', 'Failover']),
  planned('rag-assistant', 'AIS-103', '📚', 'RAG knowledge assistant', 'Answers from company documents, with citations and access control.', ['Chunking', 'Hybrid search', 'Citations', 'Permissions']),
  planned('support-agent', 'AIS-104', '🎧', 'Customer support agent', 'Resolves tickets, hands off to humans, never promises what it can’t do.', ['Handoff', 'Escalation', 'Actions', 'Evaluation']),
  planned('doc-pipeline', 'AIS-105', '🧾', 'Document intelligence pipeline', 'Reads invoices and forms at scale, with human review for low confidence.', ['Extraction', 'Confidence', 'Queues', 'Review loop']),
];
