/**
 * Featured projects on a member profile (publicProfiles.projects, a JSON string; the limits match
 * firestore.rules). Written by the member, so everything is cleaned again on every read.
 */
export interface Project { name: string; category: string; summary: string; tech: string; url: string; repo: string }
export const PROJECT_LIMITS = { count: 6, name: 60, category: 30, summary: 220, tech: 100, link: 150, json: 4000 } as const;

const t = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

/** "github.com/asha/app" → "https://github.com/asha/app"; '' when it is not a usable https link. */
export function projectLink(v: unknown, max: number = PROJECT_LIMITS.link): string {
  const raw = typeof v === 'string' ? v.trim() : '';
  if (!raw || raw.length > max || /[\s"'<>]/.test(raw)) return '';
  const full = /^[a-z][a-z0-9+.-]*:/i.test(raw) && !/^[^/]+\.[^/]+:\d/.test(raw) ? raw : `https://${raw}`;
  try {
    const u = new URL(full);
    return u.protocol === 'https:' && u.hostname.includes('.') && !u.username && !u.password ? u.href : '';
  } catch { return ''; }
}

export function cleanProjects(list: unknown): Project[] {
  const L = PROJECT_LIMITS;
  return (Array.isArray(list) ? list : []).map((p: any) => ({
    name: t(p?.name, L.name), category: t(p?.category, L.category), summary: t(p?.summary, L.summary), tech: t(p?.tech, L.tech),
    url: projectLink(p?.url), repo: projectLink(p?.repo),
  })).filter((p) => p.name).slice(0, L.count);
}
export function parseProjects(s = ''): Project[] {
  try { return cleanProjects(JSON.parse(s || '[]')); } catch { return []; }
}
/** Leaves out empty values, and projects from the end when the text would pass the rules' limit. */
export function serializeProjects(list: Project[]): string {
  const clean = cleanProjects(list).map((p) => Object.fromEntries(Object.entries(p).filter(([, v]) => v)));
  for (let n = clean.length; n > 0; n--) { const s = JSON.stringify(clean.slice(0, n)); if (s.length <= PROJECT_LIMITS.json) return s; }
  return '';
}
export const projectTech = (p: Project) => [...new Set(p.tech.split(',').map((x) => x.trim()).filter(Boolean))].slice(0, 6);

/** What the editor tells the member about entries that would not show as typed. */
export function projectProblem(list: Project[]): string {
  for (const [i, p] of list.entries()) {
    const n = p.name.trim() || `Project ${i + 1}`;
    if (!p.name.trim() && [p.category, p.summary, p.tech, p.url, p.repo].some((x) => x?.trim())) return `${n} needs a name to show.`;
    for (const k of ['url', 'repo'] as const) if (p[k]?.trim() && !projectLink(p[k])) return `${n}: use a full https:// link, up to ${PROJECT_LIMITS.link} characters.`;
  }
  return parseProjects(serializeProjects(list)).length < cleanProjects(list).length ? 'Too much text: the last project will not show. Shorten a description.' : '';
}
