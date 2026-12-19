/**
 * What a member adds for Ask Nimbus (publicProfiles.nimbus, a JSON string).
 * Shown on the profile and used by Ask Nimbus. All optional, all public once published:
 * `only` keeps an answer off the page and out of search data, but Nimbus tells it to anyone who asks.
 */
export interface OwnAnswer { q: string; a: string; /** Only Nimbus gives this answer: never on the page. */ only?: true }
export interface NimbusExtra {
  proud: string;
  /** The member's own questions and answers. */
  qa: OwnAnswer[];
  /** Keep the learning streak off the public profile. */
  hideStreak: boolean;
}
export const EXTRA_LIMITS = { proud: 240, q: 100, a: 300, qa: 6, json: 4000 } as const;
/** Suggested questions, for the editor and the guided setup. */
export const QA_IDEAS = ['What are you working on now?', 'What kind of team suits you?', 'What is the best way to contact you?', 'What do you enjoy building most?', 'What are you learning this year?', 'What should people ask you about?'];

const t = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

export function cleanExtra(h: any): NimbusExtra {
  const L = EXTRA_LIMITS;
  return {
    proud: t(h?.proud, L.proud),
    qa: (Array.isArray(h?.qa) ? h.qa : []).map((x: any) => ({ q: t(x?.q, L.q), a: t(x?.a, L.a), ...(x?.only === true ? { only: true as const } : {}) })).filter((x: { q: string; a: string }) => x.q && x.a).slice(0, L.qa),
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
/** The answers anyone can read on the page and in search data. */
export const shownAnswers = (s?: string) => parseExtra(s).qa.filter((x) => !x.only);
/** The stored value without the "only Nimbus" answers, for the built HTML. */
export const withoutNimbusOnly = (s?: string) => { const x = parseExtra(s); return serializeExtra({ ...x, qa: x.qa.filter((y) => !y.only) }); };
