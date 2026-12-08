/**
 * Mobile System Design domains with an exam, as a tiny list for client scripts (profile sync).
 * Kept separate from index.ts so the browser never bundles lesson data. Keep `lessons` in step
 * with the domain's live lessons (checked at build time in pages/system-design/mobile/[domain]/certificate.astro).
 */
export const SD_TRACKS: readonly { slug: string; code: string; name: string; lessons: number; base: string; track: string }[] = [
  { slug: 'taxi-booking', code: 'MSD-101', name: 'Taxi booking mobile system design', lessons: 14, base: '/system-design/mobile/taxi-booking/', track: 'Mobile System Design' },
  { slug: 'ai-shopping-agent', code: 'ASA-101', name: 'AI shopping agent system design', lessons: 12, base: '/system-design/ai-shopping-agent/', track: 'AI System Design' },
];
