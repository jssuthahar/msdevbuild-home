/**
 * Professional profiles (LinkedIn-style) at msdevbuild.com/u/{username}.
 *
 * - Parsing the stored fields (skills, experience, education, achievements).
 * - profileHtml(): THE renderer, used for the static page at build time, the
 *   live refresh, and the 404 fallback for profiles newer than the last build.
 *   It returns a string with every value escaped, and only https links.
 * - SEO/AEO: summarySentence() and personSchema().
 * - Achievements imported from the owner's Azure Academy data (users/{uid},
 *   owner-only) and from Python Academy in this browser (src/lib/python/achievements.ts). Practice results only, always labelled as such: MSDEVBUILD
 *   practice certificates are self-assessed and are not Microsoft certifications.
 * - Profile strength and LinkedIn links.
 */
import type { PublicProfile } from './public-profile';
import { PRO_LIMITS } from './public-profile';

export const AZURE = 'https://azure.msdevbuild.com';
export const SITE_URL = 'https://www.msdevbuild.com';

/* ------------------------------------------------------------ escaping */

const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const httpsOnly = (u: unknown) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : '');
/** Achievement links may only point at an MSDEVBUILD academy. */
const academyOnly = (u: unknown) => (typeof u === 'string' && (u.startsWith(`${AZURE}/`) || u.startsWith(`${SITE_URL}/python/`)) && /^[^\s"'<>]+$/.test(u) ? u : '');
/** Which academy an achievement comes from: Python Academy course slugs start with "py-". */
export const isPython = (a: { exam: string }) => a.exam.startsWith('py-');
export const academyName = (a: { exam: string }) => (isPython(a) ? 'Python Academy' : 'Azure Academy');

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
  return jsonList(s).slice(0, 12).map((a) => ({
    kind: (['cert', 'mock', 'learning'].includes(a?.kind) ? a.kind : 'learning') as AchievementKind,
    exam: str(a?.exam, 12), code: str(a?.code, 12), title: str(a?.title, 90), detail: str(a?.detail, 90),
    date: /^\d{4}-\d{2}-\d{2}$/.test(a?.date) ? a.date : '', url: academyOnly(a?.url), id: a?.id ? str(a.id, 40) : undefined,
  })).filter((a) => a.title);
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
function duration(start: string, end: string) {
  if (!start) return '';
  const [sy, sm = '01'] = start.split('-');
  const now = new Date();
  const [ey, em] = end ? end.split('-') : [String(now.getFullYear()), String(now.getMonth() + 1)];
  let months = (Number(ey) - Number(sy)) * 12 + (Number(em ?? '12') - Number(sm)) + 1;
  if (months < 1) return '';
  const y = Math.floor(months / 12), mo = months % 12;
  return [y && `${y} yr${y > 1 ? 's' : ''}`, mo && `${mo} mo${mo > 1 ? 's' : ''}`].filter(Boolean).join(' ');
}
const range = (start = '', end = '') => (start ? `${fmtMonth(start)} – ${end ? fmtMonth(end) : 'Present'}` : end ? fmtMonth(end) : '');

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

export function personSchema(p: PublicProfile, url: string, countryName: (c: string) => string) {
  const roles = parseRoles(p.experience);
  const cur = roles.find((r) => !r.end);
  const schools = parseSchools(p.education);
  const ach = parseAchievements(p.achievements);
  const sameAs = [p.linkedin, p.github, p.website].map(httpsOnly).filter(Boolean);
  return {
    '@type': 'ProfilePage',
    '@id': `${url}#page`,
    url,
    name: `${p.name} on MSDEVBUILD`,
    ...(p.updatedAt && { dateModified: p.updatedAt }),
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: {
      '@type': 'Person',
      '@id': `${url}#person`,
      name: p.name,
      alternateName: `@${p.username}`,
      identifier: p.username,
      url,
      description: summarySentence(p, countryName),
      ...(p.headline && { jobTitle: cur?.role || p.headline }),
      ...(cur?.org && { worksFor: { '@type': 'Organization', name: cur.org } }),
      ...(p.photo && { image: p.photo }),
      ...((p.city || p.country) && { homeLocation: { '@type': 'Place', name: place(p, countryName) } }),
      ...(parseSkills(p.skills).length && { knowsAbout: parseSkills(p.skills) }),
      ...(schools.length && { alumniOf: schools.map((s) => ({ '@type': 'EducationalOrganization', name: s.school })) }),
      ...(ach.some((a) => a.kind === 'cert') && {
        hasCredential: ach.filter((a) => a.kind === 'cert').map((a) => ({
          '@type': 'EducationalOccupationalCredential', name: a.title, credentialCategory: isPython(a) ? 'Course completion certificate' : 'Practice certificate',
          recognizedBy: { '@id': `${SITE_URL}/#organization` }, url: a.url, ...(a.date && { dateCreated: a.date }),
        })),
      }),
      ...(sameAs.length && { sameAs }),
      memberOf: { '@id': `${SITE_URL}/#organization` },
    },
  };
}

/* ------------------------------------------------------------ rendering */

export interface RenderOpts {
  countryName: (code: string) => string;
  flag: (code: string) => string;
  /** The owner is looking: show edit pencils linking to the editor sections. */
  owner?: boolean;
}

const pencil = (section: string, label: string) =>
  `<a class="pp-edit" href="/profile/#${section}" aria-label="Edit ${esc(label)}" title="Edit ${esc(label)}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4Z M13.5 6.5l4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></a>`;
const ICON: Record<AchievementKind, string> = { cert: '🏅', mock: '✅', learning: '📘' };

/** The whole public profile as HTML (escaped). */
export function profileHtml(p: PublicProfile, o: RenderOpts): string {
  const roles = parseRoles(p.experience);
  const schools = parseSchools(p.education);
  const skills = parseSkills(p.skills);
  const ach = parseAchievements(p.achievements);
  const cur = roles.find((r) => !r.end);
  const where = place(p, o.countryName);
  const links = ([['linkedin', 'LinkedIn'], ['github', 'GitHub'], ['website', 'Website']] as const)
    .map(([k, label]) => ({ label, href: httpsOnly(p[k]) })).filter((l) => l.href);
  const initial = esc((p.name || '?').trim().charAt(0).toUpperCase());
  const avatar = httpsOnly(p.photo)
    ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" width="152" height="152" referrerpolicy="no-referrer" data-initial="${initial}">`
    : `<span>${initial}</span>`;
  const card = (id: string, title: string, body: string, editLabel = title) =>
    `<section class="pp-card" id="${id}" aria-labelledby="${id}-h"><div class="pp-card-h"><h2 id="${id}-h">${esc(title)}</h2>${o.owner ? pencil(id, editLabel) : ''}</div>${body}</section>`;

  const header = `
<section class="pp-card pp-top" aria-label="${esc(p.name)}">
  <div class="pp-cover" style="background:${coverCss(p.cover)}">${o.owner ? pencil('intro', 'intro') : ''}</div>
  <div class="pp-top-body">
    <div class="avatar pp-avatar">${avatar}</div>
    <div class="pp-id">
      <h1 class="pp-name">${esc(p.name)}</h1>
      ${p.headline ? `<p class="pp-headline">${esc(p.headline)}</p>` : ''}
      <p class="pp-meta">${[where && `${p.country ? `${o.flag(p.country)} ` : ''}${esc(where)}`, `@${esc(p.username)}`].filter(Boolean).join(' · ')}</p>
      ${cur?.org ? `<p class="pp-meta"><b>${esc(cur.org)}</b>${schools[0] ? ` · ${esc(schools[0].school)}` : ''}</p>` : schools[0] ? `<p class="pp-meta">${esc(schools[0].school)}</p>` : ''}
      ${p.openTo ? `<p class="pp-open"><b>Open to</b> ${esc(p.openTo)}</p>` : ''}
      ${links.length ? `<p class="pp-links">${links.map((l) => `<a class="chip" href="${esc(l.href)}" rel="nofollow ugc noopener me" target="_blank">${l.label}</a>`).join('')}</p>` : ''}
    </div>
  </div>
</section>`;

  const about = p.bio ? card('about', 'About', `<p class="pp-text">${esc(p.bio)}</p>`) : o.owner ? card('about', 'About', '<p class="pp-empty">Add a short summary of what you do and what you are learning.</p>') : '';

  const exp = roles.length
    ? card('experience', 'Experience', `<ol class="pp-list">${roles.map((r) => `
<li class="pp-item"><span class="pp-logo" aria-hidden="true">${esc((r.org || r.role).charAt(0).toUpperCase())}</span><div>
  <h3>${esc(r.role)}</h3>
  ${r.org || r.type ? `<p>${esc([r.org, r.type].filter(Boolean).join(' · '))}</p>` : ''}
  ${r.start ? `<p class="pp-sub">${esc(range(r.start, r.end))}${duration(r.start, r.end) ? ` · ${esc(duration(r.start, r.end))}` : ''}</p>` : ''}
  ${r.location ? `<p class="pp-sub">${esc(r.location)}</p>` : ''}
  ${r.summary ? `<p class="pp-text">${esc(r.summary)}</p>` : ''}
</div></li>`).join('')}</ol>`)
    : o.owner ? card('experience', 'Experience', '<p class="pp-empty">Add your current and past roles.</p>') : '';

  const edu = schools.length
    ? card('education', 'Education', `<ol class="pp-list">${schools.map((e) => `
<li class="pp-item"><span class="pp-logo" aria-hidden="true">🎓</span><div>
  <h3>${esc(e.school)}</h3>
  ${e.degree ? `<p>${esc(e.degree)}</p>` : ''}
  ${e.start || e.end ? `<p class="pp-sub">${esc([fmtMonth(e.start), fmtMonth(e.end)].filter(Boolean).join(' – '))}</p>` : ''}
</div></li>`).join('')}</ol>`)
    : o.owner ? card('education', 'Education', '<p class="pp-empty">Add your school, college or university.</p>') : '';

  const certs = ach.length
    ? card('certifications', 'Licenses & certifications', `<ol class="pp-list">${ach.map((a) => `
<li class="pp-item"><span class="pp-logo pp-logo-ms" aria-hidden="true">${ICON[a.kind]}</span><div>
  <h3>${esc(a.title)}</h3>
  <p>MSDEVBUILD ${academyName(a)}</p>
  <p class="pp-sub">${esc([a.date && `${a.kind === 'learning' ? 'Last studied' : a.kind === 'mock' ? 'Passed' : 'Issued'} ${fmtMonth(a.date.slice(0, 7))}`, a.detail].filter(Boolean).join(' · '))}</p>
  ${a.url ? `<a class="pp-btn" href="${esc(a.url)}" target="_blank" rel="noopener">${a.kind === 'cert' ? 'Show credential' : `View on ${academyName(a)}`} ↗</a>` : ''}
</div></li>`).join('')}</ol><p class="pp-note">Results from MSDEVBUILD ${[...new Set(ach.map(academyName))].join(' and ')}. Not Microsoft, Python Software Foundation or other vendor certifications.</p>`)
    : o.owner ? card('certifications', 'Licenses & certifications', '<p class="pp-empty">Finish a lesson, pass an exam or earn a certificate on Azure Academy or Python Academy and it shows here.</p>') : '';

  const sk = skills.length
    ? card('skills', 'Skills', `<ul class="pp-skills">${skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`)
    : o.owner ? card('skills', 'Skills', '<p class="pp-empty">Add the skills you want to be found for.</p>') : '';

  const facts = `
<aside class="pp-side" aria-label="Quick facts">
  <section class="pp-card">
    <h2 class="pp-side-h">Quick facts</h2>
    <p class="pp-text">${esc(summarySentence(p, o.countryName))}</p>
    <dl class="pp-facts">
      ${cur ? `<div><dt>Current role</dt><dd>${esc(cur.role)}${cur.org ? ` · ${esc(cur.org)}` : ''}</dd></div>` : ''}
      ${where ? `<div><dt>Location</dt><dd>${esc(where)}</dd></div>` : ''}
      ${skills.length ? `<div><dt>Top skills</dt><dd>${esc(skills.slice(0, 5).join(' · '))}</dd></div>` : ''}
      ${ach.length ? `<div><dt>Achievements</dt><dd>${ach.length} on MSDEVBUILD academies</dd></div>` : ''}
      ${p.updatedAt ? `<div><dt>Updated</dt><dd><time datetime="${esc(p.updatedAt)}">${esc(new Date(p.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }))}</time></dd></div>` : ''}
    </dl>
  </section>
</aside>`;

  return `<div class="pp">${header}<div class="pp-grid"><div class="pp-main">${about}${exp}${certs}${edu}${sk}</div>${facts}</div></div>`;
}

/* ------------------------------------------------- Azure Academy import */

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
    { id: 'certs', label: 'Earn an academy achievement', done: parseAchievements(p.achievements).length >= 1, section: 'certifications' },
    { id: 'links', label: 'Link LinkedIn or GitHub', done: !!(p.linkedin || p.github), section: 'links' },
  ];
  const score = Math.round((checks.filter((c) => c.done).length / checks.length) * 100);
  const level = score === 100 ? 'All-star' : score >= 70 ? 'Advanced' : score >= 40 ? 'Intermediate' : 'Beginner';
  return { score, level, checks };
}

/* ------------------------------------------------------------ LinkedIn */

export const linkedInShareUrl = (url: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

/** LinkedIn "Add to profile → Licenses & certifications", as on Azure Academy's certificate page. */
export function linkedInAddCertUrl(a: Achievement, courseName: string) {
  const [y, m] = a.date.split('-');
  const q = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME', name: isPython(a) ? `${a.code} ${courseName} (Python Academy)` : `${a.code} Ready (${courseName.replace(/^Microsoft /, '')} practice)`, organizationName: 'MSDEVBUILD',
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
    skills.length ? `\nSkills: ${skills.join(', ')}.` : '',
    `\n${url}`,
    `\n#MSDEVBUILD ${ach.some(isPython) ? '#Python ' : ''}#Azure #LearningInPublic`,
  ].filter(Boolean).join('\n').trim();
}
