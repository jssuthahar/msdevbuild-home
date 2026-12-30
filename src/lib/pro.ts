/**
 * Professional profiles (LinkedIn-style) at msdevbuild.com/u/{username}.
 *
 * - Parsing the stored fields (skills, experience, education, achievements).
 * - profileHtml(): THE renderer, used for the static page at build time, the
 *   live refresh, and the 404 fallback for profiles newer than the last build.
 *   It returns a string with every value escaped, and only https links.
 * - SEO/AEO: summarySentence() and personSchema().
 * - Achievements imported from the owner's Azure data (users/{uid},
 *   owner-only) and from Python in this browser (src/lib/python/achievements.ts). Practice results only, always labelled as such: MSDEVBUILD
 *   practice certificates are self-assessed and are not Microsoft certifications.
 * - Profile strength and LinkedIn links.
 */
import { badges as allBadges } from './badges';
import type { PublicProfile } from './public-profile';
import { PRO_LIMITS } from './public-profile';
import { shownAnswers } from './nimbus-extra';
import { certState, parseCerts, providerName } from './certifications';
import { parseProjects } from './projects';
import { SD_TRACKS } from '../data/system-design/mobile/tracks';

export const AZURE = 'https://azure.msdevbuild.com';
export const SITE_URL = 'https://www.msdevbuild.com';

/* ------------------------------------------------------------ escaping */

export const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
export const httpsOnly = (u: unknown) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : '');
/** Achievement links may only point at an MSDEVBUILD course site. */
const academyOnly = (u: unknown) => (typeof u === 'string' && [`${AZURE}/`, `${SITE_URL}/python/`, `${SITE_URL}/system-design/`, `${SITE_URL}/ai/`, `${SITE_URL}/security/`].some((b) => u.startsWith(b)) && /^[^\s"'<>]+$/.test(u) ? u : '');
/** Which part of MSDEVBUILD an achievement comes from, read from its course slug. */
export type CourseArea = 'azure' | 'python' | 'system-design' | 'ai' | 'security';
const AREA_NAME: Record<CourseArea, string> = { azure: 'Azure', python: 'Python', 'system-design': 'System Design', ai: 'AI', security: 'Security' };
const homeTrack = (exam: string) => SD_TRACKS.find((t) => t.slug === exam);
export const isPython = (a: { exam: string }) => a.exam.startsWith('py-');
export function areaOf(a: { exam: string }): CourseArea {
  if (isPython(a)) return 'python';
  const t = homeTrack(a.exam);
  return !t ? 'azure' : t.base.startsWith('/ai/') ? 'ai' : t.base.startsWith('/security/') ? 'security' : 'system-design';
}
export const academyName = (a: { exam: string }) => AREA_NAME[areaOf(a)];
/**
 * Slugs used to be cut to 12 characters when saved ("ai-shopping-agent" → "ai-shopping-"), which
 * broke their label and link and added a duplicate on every sync. Read those back as the full slug.
 */
function fullSlug(exam: string) {
  if (exam.length !== 12 || homeTrack(exam)) return exam;
  const m = SD_TRACKS.filter((t) => t.slug.startsWith(exam));
  return m.length === 1 ? m[0].slug : exam;
}

/* ------------------------------------------------------------ covers */

export const COVERS: Record<string, { label: string; css: string }> = {
  azure: { label: 'Azure', css: 'linear-gradient(120deg,#0078d4,#4b3fc0 60%,#8a3ffc)' },
  ocean: { label: 'Ocean', css: 'linear-gradient(120deg,#005a9e,#00a3c4)' },
  forest: { label: 'Forest', css: 'linear-gradient(120deg,#0b6e4f,#2fa36b)' },
  sunset: { label: 'Sunset', css: 'linear-gradient(120deg,#c2410c,#db2777)' },
  slate: { label: 'Slate', css: 'linear-gradient(120deg,#1f2937,#475569)' },
  aurora: { label: 'Aurora', css: 'linear-gradient(120deg,#4b3fc0,#0ea5e9 55%,#22c55e)' },
};
export const coverCss = (id?: string) => (COVERS[id ?? ''] ?? COVERS.azure).css;

/* ------------------------------------------------------------ fields */

export interface Role { role: string; org: string; type?: string; start: string; end: string; location?: string; summary?: string }
export interface School { school: string; degree?: string; start?: string; end?: string }
export type AchievementKind = 'cert' | 'mock' | 'learning';
export interface Achievement { kind: AchievementKind; exam: string; code: string; title: string; detail: string; date: string; url: string; id?: string }

const MONTH = /^\d{4}(-\d{2})?$/;
const str = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);

export function parseSkills(s = ''): string[] {
  const seen = new Set<string>();
  return s.split(/[,\n]/).map((x) => x.trim().slice(0, 30)).filter((x) => {
    const k = x.toLowerCase();
    if (!x || seen.has(k)) return false;
    seen.add(k);
    return true;
  }).slice(0, 15);
}
export const serializeSkills = (list: string[]) => parseSkills(list.join(',')).join(', ').slice(0, PRO_LIMITS.skills);

const jsonList = (s = ''): any[] => { try { const v = JSON.parse(s); return Array.isArray(v) ? v : []; } catch { return []; } };

export function parseRoles(s = ''): Role[] {
  return jsonList(s).slice(0, 6).map((r) => ({
    role: str(r?.role, 80), org: str(r?.org, 80), type: str(r?.type, 30), location: str(r?.location, 60), summary: str(r?.summary, 300),
    start: MONTH.test(r?.start) ? r.start : '', end: MONTH.test(r?.end) ? r.end : '',
  })).filter((r) => r.role);
}
export function parseSchools(s = ''): School[] {
  return jsonList(s).slice(0, 3).map((e) => ({
    school: str(e?.school, 80), degree: str(e?.degree, 100), start: MONTH.test(e?.start) ? e.start : '', end: MONTH.test(e?.end) ? e.end : '',
  })).filter((e) => e.school);
}
export function parseAchievements(s = ''): Achievement[] {
  const seen = new Set<string>();
  return jsonList(s).slice(0, 30).map((a) => {
    const kind = (['cert', 'mock', 'learning'].includes(a?.kind) ? a.kind : 'learning') as AchievementKind;
    const exam = fullSlug(str(a?.exam, 24));
    const t = homeTrack(exam);
    return {
      kind, exam, code: str(a?.code, 12), title: str(a?.title, 90), detail: str(a?.detail, 90),
      date: /^\d{4}-\d{2}-\d{2}$/.test(a?.date) ? a.date : '', id: a?.id ? str(a.id, 40) : undefined,
      // Course progress can always link to its course; a certificate only ever links to its own verify page.
      url: academyOnly(a?.url) || (kind === 'learning' && t ? `${SITE_URL}${t.base}` : ''),
    };
  }).filter((a) => {
    const k = `${a.kind}:${a.exam}`;
    if (!a.title || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Serialize a list, dropping items from the end until it fits the rules' limit. */
function fit<T>(list: T[], max: number): string {
  for (let n = list.length; n > 0; n--) { const s = JSON.stringify(list.slice(0, n)); if (s.length <= max) return s; }
  return '';
}
export const serializeRoles = (l: Role[]) => fit(l.filter((r) => r.role.trim()), PRO_LIMITS.experience);
export const serializeSchools = (l: School[]) => fit(l.filter((e) => e.school.trim()), PRO_LIMITS.education);
export const serializeAchievements = (l: Achievement[]) => fit(l, PRO_LIMITS.achievements);

/* ------------------------------------------------------------ dates */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtMonth = (m?: string) => (!m ? '' : m.length === 4 ? m : `${MONTHS[Number(m.slice(5, 7)) - 1] ?? ''} ${m.slice(0, 4)}`.trim());
/** What a member types for a date, "Jan 2020", "01/2020", "2020-01" or "2020", as stored; null when it is not a date. */
export function parseMonth(v: string): string | null {
  const s = v.trim().toLowerCase();
  if (!s || /^(present|now|current|today)$/.test(s)) return '';
  const y = s.match(/\b(19|20)\d{2}\b/)?.[0];
  if (!y) return null;
  const rest = s.replace(y, '').replace(/[\s,./-]+/g, '');
  if (!rest) return y;
  const n = /^\d{1,2}$/.test(rest) ? Number(rest) : /^[a-z]{3,9}$/.test(rest) ? MONTHS.findIndex((m) => rest.startsWith(m.toLowerCase())) + 1 : 0;
  return n >= 1 && n <= 12 ? `${y}-${String(n).padStart(2, '0')}` : null;
}
/** What the editor tells the member about jobs and schools that would not be saved as typed. */
export function roleProblem(l: Role[]): string {
  const i = l.findIndex((r) => !r.role.trim() && [r.org, r.type, r.start, r.end, r.location, r.summary].some((x) => x?.trim()));
  if (i >= 0) return `${l[i].org.trim() || `Job ${i + 1}`} needs a title. Without one it is not saved.`;
  return parseRoles(serializeRoles(l)).length < l.filter((r) => r.role.trim()).length ? 'Too much text: the last job is not saved. Shorten a description.' : '';
}
export function schoolProblem(l: School[]): string {
  const i = l.findIndex((e) => !e.school.trim() && [e.degree, e.start, e.end].some((x) => x?.trim()));
  return i >= 0 ? `${l[i].degree?.trim() || `School ${i + 1}`} needs a school name. Without one it is not saved.` : '';
}
export function duration(start: string, end: string) {
  if (!start) return '';
  const [sy, sm = '01'] = start.split('-');
  const now = new Date();
  const [ey, em] = end ? end.split('-') : [String(now.getFullYear()), String(now.getMonth() + 1)];
  let months = (Number(ey) - Number(sy)) * 12 + (Number(em ?? '12') - Number(sm)) + 1;
  if (months < 1) return '';
  const y = Math.floor(months / 12), mo = months % 12;
  return [y && `${y} yr${y > 1 ? 's' : ''}`, mo && `${mo} mo${mo > 1 ? 's' : ''}`].filter(Boolean).join(' ');
}
export const range = (start = '', end = '') => (start ? `${fmtMonth(start)} – ${end ? fmtMonth(end) : 'Present'}` : end ? fmtMonth(end) : '');

export const currentRole = (p: PublicProfile) => parseRoles(p.experience).find((r) => !r.end);
export const place = (p: PublicProfile, countryName: (c: string) => string) => [p.city, p.country ? countryName(p.country) : ''].filter(Boolean).join(', ');

/* ------------------------------------------------------------ SEO / AEO */

/**
 * "Asha Rao is a Cloud engineer at Contoso, based in Kuala Lumpur, Malaysia,
 * with skills in Azure, Bicep and C#." The direct answer to "Who is Asha Rao?",
 * used as the meta description and shown on the page (Quick facts).
 */
export function summarySentence(p: PublicProfile, countryName: (c: string) => string) {
  const cur = currentRole(p);
  const what = cur ? `${cur.role}${cur.org ? ` at ${cur.org}` : ''}` : p.headline;
  const where = place(p, countryName);
  const skills = parseSkills(p.skills).slice(0, 3);
  const skillText = skills.length > 1 ? `${skills.slice(0, -1).join(', ')} and ${skills.at(-1)}` : skills[0];
  let s = `${p.name}${what ? ` is ${/^[aeiou]/i.test(what) ? 'an' : 'a'} ${what}` : ' is a member of MSDEVBUILD'}`;
  if (where) s += `, based in ${where}`;
  if (skillText) s += `, with skills in ${skillText}`;
  return `${s}.`;
}

/**
 * The first role in a headline: "Data Scientist/Analyst · Python" → "Data Scientist".
 * A slash splits only between two whole words, so "CI/CD" and "UI/UX" stay together.
 */
export function primaryRole(p: PublicProfile) {
  const line = p.headline.trim() || currentRole(p)?.role || '';
  return line.split(/\s*[·|•]\s*|\s+\/\s+|(?<=[a-z]{3})\/(?=[A-Z][a-z]{2})/)[0].trim();
}
/** "Asha Rao – Cloud engineer", short enough that " | MSDEVBUILD" still fits in 60 characters. Whole words only. */
export function pageTitle(p: PublicProfile) {
  const max = 60 - ' | MSDEVBUILD'.length;
  let role = primaryRole(p);
  while (role && `${p.name} – ${role}`.length > max) role = role.includes(' ') ? role.slice(0, role.lastIndexOf(' ')) : '';
  if (role !== primaryRole(p)) role = role.replace(/(\s+(at|and|of|in|for|the|a|an|with|to|&|-|–))+$/i, '').replace(/[,;:&–-]+$/, '').trim();
  // A shortened headline can lose its point ("Cloud, AI & Mobile"): a job title that fits whole is clearer.
  const job = currentRole(p)?.role ?? '';
  if (job && role !== primaryRole(p) && `${p.name} – ${job}`.length <= max) role = job;
  const handle = `${p.name} (@${p.username})`;
  return role ? `${p.name} – ${role}` : handle.length <= max ? handle : p.name;
}

const article = (s: string) => (/^[aeiou]/i.test(s) ? 'an' : 'a');
/**
 * Search and share description, 155 characters at most: "Asha Rao is a Cloud engineer at Contoso in
 * Penang, skilled in Azure, Bicep and C#. Connect on LinkedIn." Skills go first when it is too long.
 */
export function metaDescription(p: PublicProfile, countryName: (c: string) => string) {
  const cur = currentRole(p);
  const role = cur?.role || primaryRole(p);
  const where = p.city || (p.country ? countryName(p.country) : '');
  const end = httpsOnly(p.linkedin) ? ' Connect on LinkedIn.' : ' See the full profile on MSDEVBUILD.';
  const who = `${p.name} is ${role ? `${article(role)} ${role}` : 'a member of MSDEVBUILD'}`;
  const skills = parseSkills(p.skills).slice(0, 3);
  for (const base of [`${who}${cur?.org ? ` at ${cur.org}` : ''}${where ? ` in ${where}` : ''}`, `${who}${where ? ` in ${where}` : ''}`, who]) {
    for (let n = skills.length; n >= 0; n--) {
      const list = skills.slice(0, n);
      const s = `${base}${n ? `, skilled in ${n > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0]}` : ''}.${end}`;
      if (s.length <= 155) return s;
    }
  }
  return `${p.name} on MSDEVBUILD.${end}`.slice(0, 155);
}
/** The line under the name: the headline, else "Cloud engineer specialising in Azure and Bicep". Whole words, 120 characters. */
export function valueLine(p: PublicProfile) {
  const skills = parseSkills(p.skills).slice(0, 2).join(' and ');
  const role = currentRole(p)?.role ?? '';
  const line = p.headline.trim() || (role && skills ? `${role} specialising in ${skills}` : role || (skills ? `Building skills in ${skills}` : ''));
  return line.length > 120 ? `${line.slice(0, 120).replace(/\s+\S*$/, '')}…` : line;
}
/** Title and text of the share card: same as the page title and description, and the preview in the share panel. */
export function shareCard(p: PublicProfile, countryName: (c: string) => string) {
  return { title: `${pageTitle(p)} | MSDEVBUILD`, description: metaDescription(p, countryName) };
}
/** A LinkedIn profile link that tells the member's own LinkedIn analytics where the visitor came from. */
export function trackedLinkedIn(href: string, username: string) {
  try {
    const u = new URL(href);
    for (const [k, v] of [['utm_source', 'msdevbuild'], ['utm_medium', 'profile'], ['utm_campaign', username]]) u.searchParams.set(k, v);
    return u.href;
  } catch { return href; }
}
/** The member's own links, short enough to read on a card: LinkedIn "in/asha-rao", GitHub "asha", "asha.dev". */
export function shortLinks(p: PublicProfile): { label: 'LinkedIn' | 'GitHub' | 'Website'; text: string; href: string }[] {
  return ([['LinkedIn', p.linkedin], ['GitHub', p.github], ['Website', p.website]] as const).flatMap(([label, raw]) => {
    const href = httpsOnly(raw);
    if (!href) return [];
    try {
      const u = new URL(href);
      let path = u.pathname.replace(/^\/+|\/+$/g, '');
      try { path = decodeURIComponent(path); } catch { /* keep it encoded */ }
      const host = u.hostname.replace(/^www\./, '');
      // Only the real site gets the short form, so a card never passes another address off as LinkedIn.
      const known = label === 'LinkedIn' ? /(^|\.)linkedin\.com$/.test(host) : label === 'GitHub' && host === 'github.com';
      return [{ label, href, text: known && path ? path : label === 'Website' || !path ? host : `${host}/${path}` }];
    } catch { return []; }
  });
}
/** The message prefilled in WhatsApp, X, email and the device share sheet. */
export function shareText(p: PublicProfile) {
  const n = allBadges(p).filter((b) => b.earned).length;
  return `Check out ${p.name}'s learning journey on MSDEVBUILD${n ? ` — ${n} badge${n > 1 ? 's' : ''} earned` : ''}`;
}

/**
 * Short questions and answers about the person, written from their own profile.
 * Shown on the page ("Quick answers") and as FAQPage data, so AI answers and
 * search can quote a direct, sourced sentence.
 */
export function profileQa(p: PublicProfile, countryName: (c: string) => string): { q: string; a: string }[] {
  const first = p.name.split(' ')[0] || p.name;
  const roles = parseRoles(p.experience);
  const cur = roles.find((r) => !r.end);
  const skills = parseSkills(p.skills);
  const ach = parseAchievements(p.achievements).filter((a) => a.kind !== 'learning');
  const earned = allBadges(p).filter((b) => b.earned);
  const where = place(p, countryName);
  const join = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0] ?? '');
  const out = [{ q: `Who is ${p.name}?`, a: summarySentence(p, countryName) }];
  if (cur) out.push({ q: `What does ${first} do?`, a: `${first} works as ${/^[aeiou]/i.test(cur.role) ? 'an' : 'a'} ${cur.role}${cur.org ? ` at ${cur.org}` : ''}${cur.start ? `, since ${fmtMonth(cur.start)}` : ''}.${roles.length > 1 ? ` Earlier roles include ${join(roles.filter((r) => r !== cur).slice(0, 2).map((r) => `${r.role}${r.org ? ` at ${r.org}` : ''}`))}.` : ''}` });
  if (skills.length) out.push({ q: `What are ${first}'s skills?`, a: `${first}'s skills include ${join(skills.slice(0, 8))}.` });
  const built = parseProjects(p.projects);
  if (built.length) out.push({ q: `What has ${first} built?`, a: `${first}'s featured projects: ${built.slice(0, 4).map((x) => `${x.name}${x.summary ? ` (${x.summary.replace(/[.\s]+$/, '')})` : ''}`).join('; ')}.` });
  const held = parseCerts(p.certifications).filter((c) => certState(c) !== 'expired');
  const holds = held.length ? `${first} lists ${join(held.slice(0, 5).map((c) => `${c.name}${c.provider === 'other' && !c.other ? '' : ` (${providerName(c)})`}`))}${held.length > 5 ? `, and ${held.length - 5} more` : ''}.` : '';
  if (held.length && !ach.length) out.push({ q: `What certifications does ${first} have?`, a: holds });
  if (ach.length) out.push({ q: `What certifications does ${first} have?`, a: `${holds ? `${holds} ` : ''}${first}'s MSDEVBUILD results: ${ach.slice(0, 4).map((a) => `${a.title}${a.detail ? ` (${a.detail.split(' · ')[0]})` : ''}`).join('; ')}. Each one links to a page anyone can check.` });
  if (earned.length) out.push({ q: `What badges has ${first} earned?`, a: `${first} has earned ${earned.length} MSDEVBUILD badge${earned.length > 1 ? 's' : ''}: ${join(earned.map((b) => `${b.label} (${b.why.charAt(0).toLowerCase()}${b.why.slice(1)})`))}.` });
  if (where) out.push({ q: `Where is ${first} based?`, a: `${first} is based in ${where}.` });
  if (p.openTo) out.push({ q: `Is ${first} open to opportunities?`, a: `Yes. ${first} is open to: ${p.openTo}. Use the LinkedIn or GitHub links on this profile to get in touch.` });
  out.push(...shownAnswers(p.nimbus));
  return out;
}

export function personSchema(p: PublicProfile, url: string, countryName: (c: string) => string) {
  const roles = parseRoles(p.experience);
  const cur = roles.find((r) => !r.end);
  const schools = parseSchools(p.education);
  const ach = parseAchievements(p.achievements);
  const projects = parseProjects(p.projects);
  const held = parseCerts(p.certifications).filter((c) => certState(c) !== 'expired');
  const sameAs = [p.linkedin, p.github, p.website].map(httpsOnly).filter(Boolean);
  const address = { '@type': 'PostalAddress', ...(p.city && { addressLocality: p.city }), ...(p.country && { addressCountry: p.country }) };
  return {
    '@type': 'ProfilePage',
    '@id': `${url}#page`,
    url,
    name: `${p.name} on MSDEVBUILD`,
    ...(p.updatedAt && { dateModified: p.updatedAt }),
    isPartOf: { '@id': `${SITE_URL}/#website` },
    ...(projects.length && { hasPart: projects.map((x) => ({ '@type': 'CreativeWork', name: x.name, ...(x.summary && { description: x.summary }), ...((x.url || x.repo) && { url: x.url || x.repo }), ...(x.tech && { keywords: x.tech }), creator: { '@id': `${url}#person` } })) }),
    mainEntity: {
      '@type': 'Person',
      '@id': `${url}#person`,
      name: p.name,
      alternateName: `@${p.username}`,
      identifier: p.username,
      url,
      description: summarySentence(p, countryName),
      ...((cur?.role || p.headline) && { jobTitle: cur?.role || p.headline }),
      ...(cur?.org && { worksFor: { '@type': 'Organization', name: cur.org } }),
      // The saved Google photo is 96px wide: too small for a search result.
      ...(p.photo && { image: p.photo.replace(/=s\d+(-c)?$/, '=s480-c') }),
      ...((p.city || p.country) && { address, homeLocation: { '@type': 'Place', name: place(p, countryName), address } }),
      ...(cur && { hasOccupation: { '@type': 'Occupation', name: cur.role, ...(parseSkills(p.skills).length && { skills: parseSkills(p.skills).join(', ') }), ...(p.country && { occupationLocation: { '@type': 'Country', name: countryName(p.country) } }) } }),
      ...(allBadges(p).some((b) => b.earned) && { award: allBadges(p).filter((b) => b.earned).map((b) => `MSDEVBUILD ${b.label} badge: ${b.why}`) }),
      ...(p.openTo && { seeks: { '@type': 'Demand', description: p.openTo } }),
      ...(parseSkills(p.skills).length && { knowsAbout: parseSkills(p.skills) }),
      ...(schools.length && { alumniOf: schools.map((s) => ({ '@type': 'EducationalOrganization', name: s.school })) }),
      ...((held.length || ach.some((a) => a.kind === 'cert')) && {
        hasCredential: [...held.map((c) => ({
          '@type': 'EducationalOccupationalCredential', name: c.name, credentialCategory: 'Certification',
          ...((c.provider !== 'other' || c.other) && { recognizedBy: { '@type': 'Organization', name: providerName(c) } }),
          ...(c.url && { url: c.url }), ...(c.issued && { dateCreated: c.issued }), ...(c.expires && { expires: c.expires }), ...(c.id && { identifier: c.id }),
        })), ...ach.filter((a) => a.kind === 'cert').map((a) => ({
          '@type': 'EducationalOccupationalCredential', name: a.title, credentialCategory: areaOf(a) !== 'azure' ? 'Course completion certificate' : 'Practice certificate',
          recognizedBy: { '@id': `${SITE_URL}/#organization` }, ...(a.url && { url: a.url }), ...(a.date && { dateCreated: a.date }),
        }))],
      }),
      ...(sameAs.length && { sameAs }),
      memberOf: { '@id': `${SITE_URL}/#organization` },
    },
  };
}

/** Skills a course result shows you have. */
export function skillsFromAchievements(list: Achievement[]): string[] {
  const out = new Set<string>();
  for (const a of list) {
    const area = areaOf(a);
    if (area === 'python') { out.add('Python'); continue; }
    if (area === 'system-design') { out.add('System design'); continue; }
    if (area === 'ai') { out.add('AI cost optimization'); continue; }
    out.add('Microsoft Azure');
    if (/^AI-/i.test(a.code)) out.add('Azure AI');
    if (/^DP-/i.test(a.code)) out.add('Data engineering');
    if (/^AZ-(104|305)/i.test(a.code)) out.add('Cloud administration');
    if (/^AZ-204/i.test(a.code)) out.add('Azure development');
    if (/^AZ-400/i.test(a.code)) out.add('Azure DevOps');
    if (/^AZ-500|SC-/i.test(a.code)) out.add('Security');
  }
  return [...out];
}

/** A result that backs a skill. `passed`: an exam passed or a whole course finished, not just some lessons. */
export interface SkillProof { skill: string; text: string; url: string; passed: boolean }
const skillKey = (s: string) => { const k = s.toLowerCase().trim(); return k === 'azure' ? 'microsoft azure' : k; };
/** The strongest result behind each listed skill. Skills without one are left out. */
export function skillProofs(skills: string[], list: Achievement[]): SkillProof[] {
  const finished = (a: Achievement) => a.kind === 'learning' && achievementPct(a) === 100;
  const rank = (a: Achievement) => (a.kind === 'cert' ? 3000 : a.kind === 'mock' ? 2000 : finished(a) ? 1000 : 0) + (achievementPct(a) ?? 0);
  const ranked = [...list].sort((a, b) => rank(b) - rank(a));
  return skills.flatMap((skill) => {
    const a = ranked.find((x) => skillsFromAchievements([x]).some((s) => skillKey(s) === skillKey(skill)));
    if (!a) return [];
    const pct = achievementPct(a);
    const exam = a.kind !== 'learning';
    return [{ skill, url: a.url, passed: exam || finished(a), text: exam ? `Passed ${a.code}${pct !== null ? ` with ${pct}%` : ''}` : finished(a) ? `Completed ${a.code}` : `Learning: ${a.code}, ${a.detail}` }];
  });
}

/* ------------------------------------------------------------ rendering */

export interface RenderOpts {
  countryName: (code: string) => string;
  flag: (code: string) => string;
  /** The owner is looking: show edit pencils linking to the editor sections. */
  owner?: boolean;
  /** Owner only: days in a row in this browser, which can be ahead of the published streak. */
  streak?: number;
}

/** Whole years since the earliest role start, or 0 when no role has a start date. */
export function careerYears(roles: Role[]) {
  const starts = roles.map((r) => r.start).filter(Boolean).sort();
  if (!starts[0]) return 0;
  const [y, m = '01'] = starts[0].split('-');
  const now = new Date();
  return Math.max(0, Math.floor(((now.getFullYear() - Number(y)) * 12 + now.getMonth() + 1 - Number(m)) / 12));
}

/** A score out of 100 from an achievement detail ("Final exam 87%", "870/1000", "12 of 60 lessons"). */
export function achievementPct(a: Achievement): number | null {
  const d = a.detail ?? '';
  let m = d.match(/(\d+)\s*\/\s*1000/); if (m) return Math.min(100, Math.round(Number(m[1]) / 10));
  m = d.match(/(\d+)\s*%/); if (m) return Math.min(100, Number(m[1]));
  m = d.match(/(\d+) of (\d+) lessons/); if (m && Number(m[2])) return Math.min(100, Math.round((Number(m[1]) / Number(m[2])) * 100));
  return null;
}

/* ------------------------------------------------- Azure import */

function fnv(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}
interface AzureCert { name: string; id: string; percent: number; scaled: number; date: string; exam?: string }
/** Same link format and checksum as azure.msdevbuild.com src/lib/certificate.ts certUrl(). */
function certUrl(c: AzureCert) {
  const salt = `msdevbuild-${(c.exam ?? 'az-900').replace(/-/g, '')}-ready`;
  const sum = fnv(`${salt}|${c.name}|${c.id}|${c.percent}|${c.scaled}|${c.date}`);
  const q = new URLSearchParams({ n: c.name, id: c.id, p: String(c.percent), s: String(c.scaled), d: c.date, ...(c.exam ? { x: c.exam } : {}), c: sum });
  return `${AZURE}/certificate/?${q}`;
}

export interface CourseInfo { code: string; name: string; lessons: number }

export async function importAzureAchievements(courses: Record<string, CourseInfo>, firestoreRest: string): Promise<Achievement[]> {
  const a = window.msdbAccount;
  const u = a?.user();
  const token = await a?.idToken();
  if (!u || !token) throw new Error('signed-out');
  const r = await fetch(`${firestoreRest}/users/${u.uid}`, { headers: { Authorization: `Bearer ${token}` } });
  if (r.status === 404) return [];
  if (!r.ok) throw new Error(`users ${r.status}`);
  const v = (await r.json())?.fields?.v?.mapValue?.fields ?? {};
  const json = <T>(k: string): T | null => { try { return JSON.parse(v[k]?.stringValue ?? 'null'); } catch { return null; } };
  const info = (slug: string) => courses[slug] ?? { code: slug.toUpperCase(), name: slug.toUpperCase(), lessons: 0 };
  const out: Achievement[] = [];

  const cert = json<AzureCert>('cert');
  if (cert?.id && cert.scaled >= 700) {
    const ex = cert.exam ?? 'az-900';
    out.push({ kind: 'cert', exam: ex, code: info(ex).code, id: cert.id, date: cert.date, title: `${info(ex).code} Ready: practice certificate`, detail: `Full mock exam ${cert.scaled}/1000`, url: certUrl(cert) });
  }
  const progress = json<{ done?: Record<string, string>; mocks?: { scaled: number; mode: string; at: string; exam?: string }[] }>('progress');
  const best = new Map<string, { scaled: number; at: string }>();
  for (const m of progress?.mocks ?? []) {
    const ex = m.exam ?? 'az-900';
    if (m.mode !== 'full' || m.scaled < 700) continue;
    if (!best.has(ex) || m.scaled > best.get(ex)!.scaled) best.set(ex, { scaled: m.scaled, at: m.at });
  }
  for (const [ex, m] of best) {
    if (out.some((x) => x.kind === 'cert' && x.exam === ex)) continue;
    out.push({ kind: 'mock', exam: ex, code: info(ex).code, date: m.at.slice(0, 10), title: `Passed the ${info(ex).code} full mock exam`, detail: `${m.scaled}/1000`, url: `${AZURE}/${ex}/mock-exam/` });
  }
  // Lesson keys are "<exam>/<module>/<topic>"; older AZ-900 keys have no exam prefix.
  const perExam = new Map<string, { n: number; last: string }>();
  for (const [key, at] of Object.entries(progress?.done ?? {})) {
    const first = key.split('/')[0];
    const ex = courses[first] ? first : 'az-900';
    const cur = perExam.get(ex) ?? { n: 0, last: '' };
    perExam.set(ex, { n: cur.n + 1, last: at > cur.last ? at : cur.last });
  }
  for (const [ex, { n, last }] of perExam) {
    if (n < 3) continue;
    const total = info(ex).lessons;
    out.push({
      kind: 'learning', exam: ex, code: info(ex).code, date: last.slice(0, 10),
      title: total && n >= total ? `Completed ${info(ex).code}: ${info(ex).name}` : `${info(ex).code}: ${info(ex).name}`,
      detail: total ? `${Math.min(n, total)} of ${total} lessons` : `${n} lessons`, url: `${AZURE}/${ex}/`,
    });
  }
  const rank: Record<AchievementKind, number> = { cert: 0, mock: 1, learning: 2 };
  return out.sort((x, y) => rank[x.kind] - rank[y.kind] || y.date.localeCompare(x.date)).slice(0, 8);
}

/* ------------------------------------------------------------ strength */

export interface Check { id: string; label: string; done: boolean; section: string }
export function strength(p: PublicProfile) {
  const checks: Check[] = [
    { id: 'photo', label: 'Add a photo', done: !!p.photo, section: 'intro' },
    { id: 'headline', label: 'Write a headline', done: p.headline.trim().length >= 15, section: 'intro' },
    { id: 'location', label: 'Add your location', done: !!(p.city || p.country), section: 'intro' },
    { id: 'about', label: 'Write an About (80+ characters)', done: p.bio.trim().length >= 80, section: 'about' },
    { id: 'experience', label: 'Add a role', done: parseRoles(p.experience).length >= 1, section: 'experience' },
    { id: 'education', label: 'Add education', done: parseSchools(p.education).length >= 1, section: 'education' },
    { id: 'skills', label: 'Add 5+ skills', done: parseSkills(p.skills).length >= 5, section: 'skills' },
    { id: 'certs', label: 'Add or earn a certificate', done: parseAchievements(p.achievements).length + parseCerts(p.certifications).length >= 1, section: 'certifications' },
    { id: 'links', label: 'Link LinkedIn or GitHub', done: !!(p.linkedin || p.github), section: 'links' },
  ];
  const score = Math.round((checks.filter((c) => c.done).length / checks.length) * 100);
  const level = score === 100 ? 'All-star' : score >= 70 ? 'Advanced' : score >= 40 ? 'Intermediate' : 'Beginner';
  return { score, level, checks };
}

/* ------------------------------------------------------------ LinkedIn */

export const linkedInShareUrl = (url: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

/** LinkedIn "Add to profile → Licenses & certifications", as on Azure's certificate page. */
export function linkedInAddCertUrl(a: Achievement, courseName: string) {
  const [y, m] = a.date.split('-');
  const q = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME', name: areaOf(a) !== 'azure' ? `${a.code} ${courseName} (${academyName(a)})` : `${a.code} Ready (${courseName.replace(/^Microsoft /, '')} practice)`, organizationName: 'MSDEVBUILD',
    ...(y ? { issueYear: y } : {}), ...(m ? { issueMonth: String(Number(m)) } : {}), certUrl: a.url, ...(a.id ? { certId: a.id } : {}),
  });
  return `https://www.linkedin.com/profile/add?${q}`;
}

export function linkedInPost(p: PublicProfile, url: string) {
  const ach = parseAchievements(p.achievements);
  const skills = parseSkills(p.skills).slice(0, 5);
  return [
    `My professional profile is live on MSDEVBUILD 🚀`,
    p.headline ? `\n${p.headline}.` : '',
    ach.length ? `\nHighlights: ${ach.slice(0, 3).map((a) => a.title).join('; ')}.` : '',
    allBadges(p).some((b) => b.earned) ? `\n🏅 Badges: ${allBadges(p).filter((b) => b.earned).map((b) => b.label).join(' · ')}.` : '',
    skills.length ? `\nSkills: ${skills.join(', ')}.` : '',
    `\n${url}`,
    `\n#MSDEVBUILD ${ach.some(isPython) ? '#Python ' : ''}#Azure #LearningInPublic`,
  ].filter(Boolean).join('\n').trim();
}
