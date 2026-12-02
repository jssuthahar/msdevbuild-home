/**
 * Mobile System Design domains with an exam, as a tiny list for client scripts (profile sync).
 * Kept separate from index.ts so the browser never bundles lesson data. Keep `lessons` in step
 * with the domain's live lessons (checked at build time in pages/system-design/mobile/[domain]/certificate.astro).
 */
export const SD_TRACKS = [
  { slug: 'taxi-booking', code: 'MSD-101', name: 'Taxi booking mobile system design', lessons: 14 },
] as const;
