/**
 * Mobile System Design domains with an exam, as a tiny list for client scripts (profile sync).
 * Kept separate from index.ts so the browser never bundles lesson data. Keep `lessons` in step
 * with the domain's live lessons (checked at build time in pages/system-design/mobile/[domain]/certificate.astro).
 */
export const SD_TRACKS: readonly { slug: string; code: string; name: string; lessons: number; base: string; track: string }[] = [
  { slug: 'taxi-booking', code: 'MSD-101', name: 'Taxi booking mobile system design', lessons: 14, base: '/system-design/mobile/taxi-booking/', track: 'Mobile System Design' },
  { slug: 'ai-shopping-agent', code: 'ASA-101', name: 'AI shopping agent system design', lessons: 12, base: '/system-design/ai-shopping-agent/', track: 'AI System Design' },
  { slug: 'llm-gateway', code: 'AIS-102', name: 'LLM gateway platform system design', lessons: 10, base: '/system-design/ai/llm-gateway/', track: 'AI System Design' },
  { slug: 'rag-assistant', code: 'AIS-103', name: 'RAG knowledge assistant system design', lessons: 10, base: '/system-design/ai/rag-assistant/', track: 'AI System Design' },
  { slug: 'support-agent', code: 'AIS-104', name: 'Customer support agent system design', lessons: 10, base: '/system-design/ai/support-agent/', track: 'AI System Design' },
  { slug: 'cost-optimization', code: 'AIC-101', name: 'AI cost optimization', lessons: 20, base: '/ai/cost-optimization/', track: 'AI' },
  { slug: 'doc-pipeline', code: 'AIS-105', name: 'Document intelligence pipeline system design', lessons: 10, base: '/system-design/ai/doc-pipeline/', track: 'AI System Design' },
  { slug: 'cyber-attacks', code: 'SEC-101', name: 'Spot and stop cyber attacks', lessons: 15, base: '/security/spot-and-stop-cyber-attacks/', track: 'Security' },
];
