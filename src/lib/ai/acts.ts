/** Learn-by-doing progress for AI section lessons: browser only, no account. */
const KEY = 'aic-acts';
type Store = Record<string, { xp: number; at: number }>;

export function loadActs(): Store {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') as Store; } catch { return {}; }
}

/** Mark `<lesson>#<id>` done with the XP earned; keeps the best score. */
export function finishAct(lesson: string, id: string, xp: number): number {
  const s = loadActs();
  const k = `${lesson}#${id}`;
  const best = Math.max(xp, s[k]?.xp ?? 0);
  s[k] = { xp: best, at: Date.now() };
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ }
  window.dispatchEvent(new CustomEvent('aic-acts-change'));
  return best;
}

export const actDone = (s: Store, lesson: string, id: string) => Boolean(s[`${lesson}#${id}`]);
