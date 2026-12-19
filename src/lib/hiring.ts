/**
 * Extra details a member adds for recruiters (publicProfiles.nimbus, a JSON string).
 * Shown on the profile and used by Ask Nimbus. All optional, all public once published.
 */
export interface Hiring {
  mode: string;
  notice: string;
  relocate: string;
  languages: string;
  proud: string;
  /** The member's own questions and answers. */
  qa: { q: string; a: string }[];
  /** Keep the learning streak off the public profile. */
  hideStreak: boolean;
}
export const HIRING_LIMITS = { mode: 40, notice: 40, relocate: 60, languages: 80, proud: 240, q: 100, a: 300, qa: 4, json: 4000 } as const;
export const WORK_MODES = ['Remote', 'Hybrid', 'On-site', 'Remote or hybrid', 'Flexible'] as const;

const t = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

export function cleanHiring(h: any): Hiring {
  const L = HIRING_LIMITS;
  return {
    mode: t(h?.mode, L.mode), notice: t(h?.notice, L.notice), relocate: t(h?.relocate, L.relocate), languages: t(h?.languages, L.languages), proud: t(h?.proud, L.proud),
    qa: (Array.isArray(h?.qa) ? h.qa : []).map((x: any) => ({ q: t(x?.q, L.q), a: t(x?.a, L.a) })).filter((x: { q: string; a: string }) => x.q && x.a).slice(0, L.qa),
    hideStreak: h?.hideStreak === true,
  };
}
export function parseHiring(s = ''): Hiring {
  try { return cleanHiring(JSON.parse(s || '{}')); } catch { return cleanHiring({}); }
}
/** Only what is filled in; '' when there is nothing. */
export function serializeHiring(h: Partial<Hiring>): string {
  const out = Object.fromEntries(Object.entries(cleanHiring(h)).filter(([, v]) => (Array.isArray(v) ? v.length : v)));
  const s = JSON.stringify(out);
  return s === '{}' || s.length > HIRING_LIMITS.json ? '' : s;
}
/** Label and value pairs for the profile page and Nimbus. */
export const hiringFacts = (h: Hiring): [string, string][] =>
  ([['Work mode', h.mode], ['Notice period', h.notice], ['Relocation', h.relocate], ['Languages', h.languages]] as [string, string][]).filter(([, v]) => v);
