/**
 * Certifications the member adds themselves, from any provider (publicProfiles.certifications, a JSON
 * string; the limit matches firestore.rules). MSDEVBUILD results are not here: those come from real
 * exam results (`achievements`) and cannot be typed in.
 *
 * Written by the member, so everything is cleaned again on every read.
 */
import { projectLink } from './projects';

export interface Cert { name: string; provider: string; other: string; id: string; issued: string; expires: string; url: string }
export const CERT_LIMITS = { count: 20, name: 100, other: 40, id: 60, link: 250, json: 6000 } as const;

/** `hosts`: the issuer's own sites, where a certificate link can be checked. Credly counts for everyone. */
export const PROVIDERS: Record<string, { label: string; mark: string; color: string; hosts: string[] }> = {
  microsoft: { label: 'Microsoft', mark: 'MS', color: '#0067b8', hosts: ['learn.microsoft.com'] },
  aws: { label: 'AWS', mark: 'AWS', color: '#232f3e', hosts: ['certmetrics.com', 'aws.amazon.com'] },
  google: { label: 'Google Cloud', mark: 'GC', color: '#1a5fcf', hosts: ['cloudskillsboost.google', 'skills.google', 'google.accredible.com', 'cloud.google.com'] },
  github: { label: 'GitHub', mark: 'GH', color: '#24292f', hosts: [] },
  oracle: { label: 'Oracle', mark: 'OR', color: '#a62b23', hosts: ['education.oracle.com', 'catalog-education.oracle.com'] },
  cisco: { label: 'Cisco', mark: 'CI', color: '#0b5f86', hosts: ['cisco.com'] },
  coursera: { label: 'Coursera', mark: 'CO', color: '#0056d2', hosts: ['coursera.org'] },
  udemy: { label: 'Udemy', mark: 'UD', color: '#7a27c9', hosts: ['udemy.com', 'ude.my'] },
  linkedin: { label: 'LinkedIn Learning', mark: 'IN', color: '#0a5fb4', hosts: ['linkedin.com'] },
  other: { label: 'Other', mark: '', color: '#475569', hosts: [] },
};
const SHARED = ['credly.com'];
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const t = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const month = (v: unknown) => (typeof v === 'string' && MONTH.test(v) ? v : '');
const certLink = (v: unknown) => projectLink(v, CERT_LIMITS.link);

const onHost = (url: string, hosts: string[]) => {
  try { const u = new URL(url); return u.pathname.length > 1 && hosts.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`)); } catch { return false; }
};
/** The provider a pasted link belongs to, or ''. A Credly link does not say which one. */
export const providerOfLink = (v: unknown) => { const u = certLink(v); return u ? Object.keys(PROVIDERS).find((k) => onHost(u, PROVIDERS[k].hosts)) ?? '' : ''; };
export const providerName = (c: Cert) => (c.provider === 'other' ? c.other || 'Other providers' : PROVIDERS[c.provider].label);

export function cleanCerts(list: unknown): Cert[] {
  const L = CERT_LIMITS;
  return (Array.isArray(list) ? list : []).map((c: any) => {
    const url = certLink(c?.url);
    const provider = Object.hasOwn(PROVIDERS, c?.provider ?? '') ? String(c.provider) : providerOfLink(url) || 'other';
    return { name: t(c?.name, L.name), provider, other: provider === 'other' ? t(c?.other, L.other) : '', id: t(c?.id, L.id), issued: month(c?.issued), expires: month(c?.expires), url };
  }).filter((c) => c.name).slice(0, L.count);
}
export function parseCerts(s = ''): Cert[] {
  try { return cleanCerts(JSON.parse(s || '[]')); } catch { return []; }
}
/** Leaves out empty values, and certificates from the end when the text would pass the rules' limit. */
export function serializeCerts(list: Cert[]): string {
  const clean = cleanCerts(list).map((c) => Object.fromEntries(Object.entries(c).filter(([, v]) => v)));
  for (let n = clean.length; n > 0; n--) { const s = JSON.stringify(clean.slice(0, n)); if (s.length <= CERT_LIMITS.json) return s; }
  return '';
}

/** Valid to the end of its last month. "Soon" is this month and the next two. */
export function certState(c: Cert, now = new Date()): 'expired' | 'soon' | 'ok' {
  if (!c.expires) return 'ok';
  const [y, m] = c.expires.split('-').map(Number);
  const left = (y - now.getUTCFullYear()) * 12 + (m - 1 - now.getUTCMonth());
  return left < 0 ? 'expired' : left <= 2 ? 'soon' : 'ok';
}
/** The link opens a page on the issuer's own site (or Credly), not one the member controls. */
export const certVerifiable = (c: Cert) => !!c.url && onHost(c.url, [...PROVIDERS[c.provider].hosts, ...SHARED]);

/** Grouped by provider, in the order the member put them. */
export function certGroups(list: Cert[]): { name: string; provider: string; items: Cert[] }[] {
  const out = new Map<string, { name: string; provider: string; items: Cert[] }>();
  for (const c of list) {
    const name = providerName(c);
    const k = name.toLowerCase();
    if (!out.has(k)) out.set(k, { name, provider: c.provider, items: [] });
    out.get(k)!.items.push(c);
  }
  return [...out.values()];
}

/** What the editor tells the member about entries that would not show as typed. */
export function certProblem(list: Cert[]): string {
  for (const [i, c] of list.entries()) {
    const n = c.name.trim() || `Certificate ${i + 1}`;
    if (!c.name.trim()) { if ([c.provider, c.other, c.id, c.issued, c.expires, c.url].some((x) => x?.trim())) return `${n} needs a name to show.`; continue; }
    if (c.url?.trim() && !certLink(c.url)) return `${n}: use a full https:// link, up to ${CERT_LIMITS.link} characters.`;
    if (c.issued && c.expires && c.expires < c.issued) return `${n}: it expires before it was issued. Check the dates.`;
    if (!c.provider) return `${n}: choose a provider.`;
    if (c.provider === 'other' && !c.other.trim()) return `${n}: write who issued it.`;
  }
  return parseCerts(serializeCerts(list)).length < cleanCerts(list).length ? 'Too much text: the last certificate will not show. Shorten a name or link.' : '';
}
