/**
 * What a member adds for Ask Nimbus (publicProfiles.nimbus, a JSON string).
 * Shown on the profile and used by Ask Nimbus. All optional, all public once published.
 */
export interface NimbusExtra {
  proud: string;
  /** The member's own questions and answers. */
  qa: { q: string; a: string }[];
  /** Keep the learning streak off the public profile. */
  hideStreak: boolean;
}
export const EXTRA_LIMITS = { proud: 240, q: 100, a: 300, qa: 4, json: 4000 } as const;

const t = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

export function cleanExtra(h: any): NimbusExtra {
  const L = EXTRA_LIMITS;
  return {
    proud: t(h?.proud, L.proud),
    qa: (Array.isArray(h?.qa) ? h.qa : []).map((x: any) => ({ q: t(x?.q, L.q), a: t(x?.a, L.a) })).filter((x: { q: string; a: string }) => x.q && x.a).slice(0, L.qa),
    hideStreak: h?.hideStreak === true,
  };
}
export function parseExtra(s = ''): NimbusExtra {
  try { return cleanExtra(JSON.parse(s || '{}')); } catch { return cleanExtra({}); }
}
/** Only what is filled in; '' when there is nothing. */
export function serializeExtra(h: Partial<NimbusExtra>): string {
  const out = Object.fromEntries(Object.entries(cleanExtra(h)).filter(([, v]) => (Array.isArray(v) ? v.length : v)));
  const s = JSON.stringify(out);
  return s === '{}' || s.length > EXTRA_LIMITS.json ? '' : s;
}
