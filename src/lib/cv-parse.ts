/**
 * Turns the lines of a CV or LinkedIn PDF into profile fields. Plain rules, no AI service:
 * it copies what the text says and leaves out what it is not sure of. Email, phone, birth date and
 * home address are never copied. The member reviews everything before it is used.
 */
import type { Role, School } from './pro';
import { cleanCerts, type Cert } from './certifications';
import type { CvText, Line } from './cv-read';

export interface CvResult {
  name: string; headline: string; bio: string; city: string; country: string;
  linkedin: string; github: string; website: string;
  roles: Role[]; schools: School[]; skills: string[]; certs: Cert[];
}

const norm = (s: string) => s.replace(/[\t ]+/g, ' ').trim();
const BULLET = /^\s*[•●▪■◦‣∙·*➢✓➤o–—-]\s+/;
const unbullet = (s: string) => s.replace(BULLET, '').trim();
const EMAIL = /[^\s@]+@[^\s@]+\.[a-z]{2,}/i;
const hasContact = (s: string) => EMAIL.test(s) || (s.match(/\+?\(?\d[\d\s().-]{7,}\d/g) ?? []).some((x) => x.replace(/\D/g, '').length >= 9);
/** Leaves out every sentence that holds an email address or a phone number. */
const withoutContact = (s: string) => s.split(/(?<=[.!?])\s+/).filter((x) => !hasContact(x)).join(' ');
/** Whole sentences up to `max` characters, or a cut at a word. */
export function clip(s: string, max: number): string {
  const t = norm(s);
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const at = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return at > max * 0.4 ? cut.slice(0, at + 1) : cut.slice(0, Math.max(cut.lastIndexOf(' '), 1)).replace(/[\s,;:|·-]+$/, '');
}

/* ------------------------------------------------------------ sections */

type Section = 'top' | 'summary' | 'experience' | 'education' | 'skills' | 'certs' | 'other';
const HEADINGS: [Section, RegExp][] = [
  ['summary', /^((professional|career|executive|personal) )?(summary|profile|objective|overview)$|^about( me)?$|^career objective$/],
  ['experience', /^((work|professional|relevant|industry|career) )?(experience|history)$|^employment( history| details)?$|^(work|professional) (experience|history) .{0,12}$|^experience details$/],
  ['education', /^(education|educational|academic)( (and|&) (training|certifications?)| background| qualifications?| details| history)?$|^qualifications?$/],
  ['skills', /^((technical|key|top|core|professional|it) )?(skills?|competenc(y|ies)|expertise|proficienc(y|ies))( (summary|set|(and|&) (tools|technologies|expertise|interests)))?$|^(technologies|tech stack|tools (and|&) technologies|skillset)$/],
  ['certs', /^((professional|technical) )?(certifications?|certificates?|licen[cs]es?)( (and|&) (certifications?|licen[cs]es?|courses|training))?$/],
  ['other', /^(contact( (info|information|details|me))?|languages?|(personal|key|academic|selected|notable)? ?projects?|(honou?rs|awards|achievements)([ -](and|&)?[ -]?(awards|honou?rs|achievements))?|key achievements|publications?|patents?|(hobbies|interests)( (and|&) (hobbies|interests))?|references?|referees|volunteer(ing)?( experience)?|organi[sz]ations|memberships?|personal (details|information|data)|declaration|courses|training|extracurricular activities|activities|social|links|conferences|speaking)$/],
];
const headingOf = (l: string): Section | null => {
  const k = norm(l).toLowerCase().replace(/[^\p{L}& -]/gu, '').replace(/ +/g, ' ').trim();
  // "S K I L L S"
  const c = /^(\p{L} ){3,}\p{L}$/u.test(k) ? k.replace(/ /g, '') : k;
  return c.length > 42 || /^[a-z]/.test(norm(l)) ? null : HEADINGS.find(([, re]) => re.test(c))?.[0] ?? null;
};

/* ------------------------------------------------------------ dates */

const MON = 'jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
const DATE = `(?:(?:${MON})\\.?,?[ '’-]*(?:(?:19|20)\\d{2}|\\d{2})\\b|(?:0?[1-9]|1[0-2])[/.](?:19|20)\\d{2}|(?:19|20)\\d{2}(?:[-/.](?:0[1-9]|1[0-2])\\b)?)`;
const RANGE = new RegExp(`\\(?\\b(${DATE})\\s*(?:-|–|—|−|to|until|till)\\s*(${DATE}|present|current(?:ly)?|now|ongoing|today|(?:till )?date)\\b\\)?`, 'i');
const SINGLE = new RegExp(`\\b${DATE}`, 'i');
/** "Jan 2020", "01/2020", "2020-01" or "2020" → "2020-01" or "2020"; '' for "present". */
export function month(s = ''): string {
  const y = s.match(/(?:19|20)\d{2}/)?.[0] ?? (s.match(/[a-z][^\d]*(\d{2})$/i)?.[1] ? `20${s.match(/(\d{2})$/)![1]}` : '');
  if (!y) return '';
  const name = s.match(new RegExp(`^(${MON})`, 'i'))?.[0].slice(0, 3).toLowerCase();
  const n = name ? ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(name) + 1 : Number(s.match(/^(\d{1,2})[/.]/)?.[1] ?? s.match(/^\d{4}[-/.](\d{2})/)?.[1] ?? 0);
  return n ? `${y}-${String(n).padStart(2, '0')}` : y;
}
const TOTAL = /^\(?(\d+ (years?|yrs?))?\s*(\d+ (months?|mos?))?\)?$/i;

/* ------------------------------------------------------------ words */

const JOB = /\b(engineer|developer|manager|lead|leader|architect|consultant|analyst|intern|internship|administrator|admin|designer|director|specialist|officer|trainer|teacher|lecturer|professor|tutor|scientist|programmer|tester|head|founder|co-founder|owner|president|vp|cto|ceo|cio|coo|associate|executive|assistant|technician|coordinator|supervisor|support|freelancer?|researcher|trainee|apprentice|evangelist|advocate|strategist|writer|editor|accountant|nurse|doctor|recruiter|mentor|speaker|mvp|sre|devops|qa)\b/i;
const SCHOOL = /\b(university|universit[ieyàä]\w*|college|institut\w*|school|academy|polytechnic|politeknik|faculty|iit|nit|mit)\b/i;
const DEGREE = /\b(bachelors?|masters?|doctor(ate)?|diploma|degree|associate|certificate|foundation|higher secondary|high school|b\.? ?sc|m\.? ?sc|b\.? ?e|m\.? ?e|b\.? ?tech|m\.? ?tech|bca|mca|bba|mba|b\.? ?com|m\.? ?com|b\.?a|m\.?a|b\.?eng|m\.?eng|ph\.? ?d|hnd|spm|stpm|a-levels?|hsc|sslc)\b/i;

/** Skills found anywhere in the text: [name on the profile, what to look for]. */
const SKILLS: [string, RegExp][] = ([
  ['Microsoft Azure', /\bazure\b(?! (devops|openai|functions|bicep|ai search|data factory))/gi], ['AWS', /\baws\b|amazon web services/gi], ['Google Cloud', /\bgcp\b|google cloud/gi],
  ['C#', /\bc#/gi], ['.NET', /(^|[^\w])(asp)?\.net( core)?\b(?! maui)/gi], ['Java', /\bjava\b/gi], ['Python', /\bpython\b/gi], ['JavaScript', /\bjavascript\b/gi], ['TypeScript', /\btypescript\b/gi], ['Go', /\bgolang\b/gi], ['PHP', /\bphp\b/gi], ['Kotlin', /\bkotlin\b/gi], ['Swift', /\bswift(ui)?\b/gi], ['C++', /\bc\+\+/gi], ['Rust', /\brust\b/gi],
  ['React', /\breact(\.?js)?\b(?! native)/gi], ['React Native', /\breact native\b/gi], ['Angular', /\bangular(js)?\b/gi], ['Vue', /\bvue(\.?js)?\b/gi], ['Node.js', /\bnode(\.?js)\b/gi], ['Blazor', /\bblazor\b/gi], ['HTML & CSS', /\bhtml5?\b/gi], ['Spring Boot', /\bspring boot\b/gi], ['Django', /\bdjango\b/gi], ['FastAPI', /\bfastapi\b/gi],
  ['.NET MAUI', /\bmaui\b/gi], ['Xamarin', /\bxamarin\b/gi], ['Flutter', /\bflutter\b/gi], ['Android', /\bandroid\b/gi], ['iOS', /\bios\b/gi],
  ['SQL Server', /\b(ms ?sql|sql server)\b/gi], ['SQL', /\bsql\b(?! server)/gi], ['PostgreSQL', /\bpostgres(ql)?\b/gi], ['MySQL', /\bmysql\b/gi], ['MongoDB', /\bmongo(db)?\b/gi], ['Cosmos DB', /\bcosmos ?db\b/gi], ['Redis', /\bredis\b/gi],
  ['Docker', /\bdocker\b/gi], ['Kubernetes', /\bkubernetes\b|\bk8s\b|\baks\b/gi], ['Terraform', /\bterraform\b/gi], ['Azure Bicep', /\bbicep\b/gi], ['Azure DevOps', /\bazure devops\b/gi], ['GitHub Actions', /\bgithub actions\b/gi], ['Jenkins', /\bjenkins\b/gi], ['Ansible', /\bansible\b/gi], ['CI/CD', /\bci ?\/ ?cd\b/gi], ['Git', /\bgit\b/gi], ['Linux', /\blinux\b/gi], ['PowerShell', /\bpowershell\b/gi],
  ['Azure Functions', /\bazure functions?\b/gi], ['Azure OpenAI', /\bazure openai\b/gi], ['Microsoft Foundry', /\b(azure ai|microsoft) foundry\b/gi], ['Azure Data Factory', /\bdata factory\b|\badf\b/gi], ['Microsoft Entra ID', /\bentra( id)?\b|\bazure ad\b/gi], ['GitHub Copilot', /\bgithub copilot\b/gi],
  ['RAG', /\brag\b|retrieval[- ]augmented/gi], ['AI agents', /\bai agents?\b|\bagentic\b/gi], ['Semantic Kernel', /\bsemantic kernel\b/gi], ['LangChain', /\blangchain\b/gi], ['Machine learning', /\bmachine learning\b/gi], ['Generative AI', /\bgen(erative)? ?ai\b|\bllms?\b/gi], ['PyTorch', /\bpytorch\b/gi], ['TensorFlow', /\btensorflow\b/gi],
  ['Power BI', /\bpower ?bi\b/gi], ['Tableau', /\btableau\b/gi], ['Excel', /\bexcel\b/gi], ['Databricks', /\bdatabricks\b/gi], ['Microsoft Fabric', /\bmicrosoft fabric\b/gi], ['Apache Spark', /\bspark\b/gi], ['Kafka', /\bkafka\b/gi], ['Power Platform', /\bpower (platform|apps|automate)\b/gi], ['SharePoint', /\bsharepoint\b/gi],
  ['Microservices', /\bmicro-?services?\b/gi], ['REST APIs', /\brest(ful)?( web)? ?(apis?|services?)\b/gi], ['System design', /\bsystem design\b/gi], ['Selenium', /\bselenium\b/gi], ['Agile', /\bagile\b|\bscrum\b/gi],
] as [string, RegExp][]);

const PROVIDER: [string, RegExp][] = [
  ['aws', /\baws\b|amazon web/i], ['google', /\bgoogle\b|\bgcp\b/i], ['github', /\bgithub\b|\bgh-\d{3}/i], ['oracle', /\boracle\b|\bocp\b|\boca\b/i], ['cisco', /\bcisco\b|\bccn[ap]\b/i],
  ['coursera', /\bcoursera\b/i], ['udemy', /\budemy\b/i], ['linkedin', /linkedin learning/i], ['microsoft', /\bmicrosoft\b|\bazure\b|\b(az|ai|dp|sc|pl|ms|mb|ab)-\d{3}\b|\bmc(p|sa|sd|se|t|ts)\b/i],
];

/* ------------------------------------------------------------ the parser */

const isLocation = (s: string, countries: [string, string][]): { city: string; country: string } | null => {
  const parts = norm(s).replace(/\(.*?\)/g, '').split(',').map((x) => x.trim()).filter(Boolean);
  if (!parts.length || parts.length > 4 || s.length > 80 || parts.some((x) => !/^[\p{L} .'’-]{2,40}$/u.test(x))) return null;
  const alias: Record<string, string> = { usa: 'US', 'united states of america': 'US', us: 'US', uk: 'GB', england: 'GB', scotland: 'GB', uae: 'AE', dubai: 'AE' };
  const last = parts.at(-1)!.toLowerCase();
  const code = countries.find(([, n]) => n.toLowerCase() === last)?.[0] ?? alias[last];
  if (!code) return null;
  return { city: parts.length > 1 || last === 'dubai' ? parts[0].replace(/^(greater )/i, '').slice(0, 60) : '', country: countries.some(([c]) => c === code) ? code : '' };
};
const titleCase = (s: string) => (s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s'’.-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()) : s);
const looksLikeName = (s: string) => /^[\p{L}][\p{L}.'’-]*( [\p{L}.'’()-]+){0,4}$/u.test(s) && s.length <= 60 && !JOB.test(s) && !SCHOOL.test(s) && !/\b(curriculum|vitae|resume|résumé|cv|page|contact|linkedin)\b/i.test(s) && !headingOf(s);
const short = (s: string) => s.length <= 90 && !BULLET.test(s) && !/[.;]$/.test(s.replace(/\b(inc|ltd|co|corp|pvt|bhd|llc)\.$/i, ''));
const split = (s: string) => s.split(/\t|\s[|•·]\s|\s+[–—-]\s+|\s@\s|,\s+(?!(?:inc|ltd|llc|pte|pvt|sdn|co|corp)\b)|\s+at\s+(?=\p{Lu})/iu).map((x) => norm(x).replace(/^[\s,|·•–—-]+|[\s,|·•–—:-]+$/g, '')).filter(Boolean);

function findRoles(ls: Line[], countries: [string, string][]): Role[] {
  const at = ls.map((l, i) => (RANGE.test(l.t) && !(BULLET.test(l.t) && l.t.length > 90) ? i : -1)).filter((i) => i >= 0);
  const out: (Role & { from: number; to: number })[] = [];
  let used = -1;
  for (const i of at) {
    const line = ls[i].t;
    const m = line.match(RANGE)!;
    const rest = norm(line.replace(RANGE, '\t').replace(/\(?\b\d+ (years?|yrs?|months?|mos?)( \d+ (months?|mos?))?\b\)?/gi, ' ').replace(/\(\s*\)/g, '')).replace(/^[\s,|·•–—:-]+|[\s,|·•–—:-]+$/g, '');
    const prev = (n: number) => { const j = i - n; return j > used && short(ls[j].t) ? { j, t: norm(ls[j].t), size: ls[j].size } : null; };
    let role = ''; let org = ''; let location = ''; let from = i; let to = i;
    const parts = rest && !isLocation(rest, countries) ? split(line.replace(RANGE, '\t').replace(/\(?\b\d+ (years?|yrs?|months?|mos?)( \d+ (months?|mos?))?\b\)?/gi, ' ')) : [];
    const take = (xs: string[]) => { const r = xs.find((x) => JOB.test(x)); if (r) { role = r; const o = xs.filter((x) => x !== r); org = o[0] ?? ''; location = o.slice(1).join(', '); } };
    if (parts.length >= 2) { take(parts); if (!role) { [org, role = ''] = parts; } }
    else if (parts.length === 1) {
      const next = ls[i + 1] && short(ls[i + 1].t) && !RANGE.test(ls[i + 1].t) ? norm(ls[i + 1].t) : '';
      const p = prev(1);
      if (JOB.test(parts[0])) {
        role = parts[0];
        if (p && !JOB.test(p.t) && !headingOf(p.t) && (!next || ls[i - 1].size > ls[i + 1].size + 0.2)) { org = p.t; from = p.j; } else if (next && !JOB.test(next)) { org = next; to = i + 1; } else if (p && !JOB.test(p.t)) { org = p.t; from = p.j; }
      } else {
        org = parts[0];
        if (next && JOB.test(next)) { role = next; to = i + 1; } else if (p && JOB.test(p.t)) { role = p.t; from = p.j; }
      }
    } else {
      // Only dates on this line: the title and company are above it (LinkedIn: company, title, dates).
      const [a, b] = [prev(1), prev(2)];
      if (a) {
        from = a.j;
        const both = split(a.t);
        if (both.length >= 2 && both.some((x) => JOB.test(x)) && both.some((x) => !JOB.test(x)) && !(b && b.size > a.size + 0.2)) take(both);
        else if (b && TOTAL.test(b.t)) { role = a.t; from = b.j; const c = prev(3); if (c) { org = c.t; from = c.j; } } else if (b && JOB.test(b.t) && !JOB.test(a.t)) { role = b.t; org = a.t; from = b.j; } else if (b && !(a.size && b.size && b.size < a.size - 0.2)) { role = a.t; org = b.t; from = b.j; } else role = a.t;
        // A second role at the same company has no company line of its own.
        const last = out.at(-1);
        if (last && ((!b && !org) || (b && org === b.t && a.size > 0 && b.size <= a.size - 0.2))) { org = last.org; from = a.j; }
      }
    }
    if (!role && !org) continue;
    const after = ls[to + 1]?.t ?? '';
    const loc = isLocation(after, countries);
    if (loc && short(after)) { location = norm(after); to++; } else if (rest && isLocation(rest, countries)) location = rest;
    const orgParts = org.split(/\s+\|\s+|,\s+(?!(?:inc|ltd|llc|pte|pvt|sdn|co|corp)\b)/i);
    if (orgParts.length > 1) { org = orgParts[0]; const at2 = orgParts.slice(1).join(', '); if (!/[()\d:]/.test(at2)) location ||= at2; }
    if (/[()\d:]/.test(location)) location = '';
    out.push({ role: clip(role || 'Role', 80), org: clip(org, 80), start: month(m[1]), end: month(m[2]), location: clip(location, 60), summary: '', from, to });
    used = to;
  }
  out.forEach((r, k) => {
    const body = ls.slice(r.to + 1, out[k + 1]?.from ?? ls.length).map((l) => l.t);
    let text = '';
    for (const l of body) {
      const b = BULLET.test(l);
      const s = withoutContact(norm(unbullet(l)));
      if (!s || /^(responsibilities|roles? (and|&) responsibilities|key achievements|description|environment|technologies)\s*:?$/i.test(s)) continue;
      text += !text ? s : b && !/[.!?:]$/.test(text) ? `. ${s}` : ` ${s}`;
    }
    r.summary = clip(text, 280);
  });
  return out.filter((r) => r.role !== 'Role').slice(0, 6).map(({ from: _f, to: _t, ...r }) => r);
}

function findSchools(ls: Line[]): School[] {
  const out: School[] = [];
  let wait = '';
  const bare = (s: string) => norm(s.replace(new RegExp(RANGE, 'gi'), '').replace(new RegExp(`\\(?${SINGLE.source}\\)?`, 'gi'), '').replace(/\(\s*[-–]?\s*\)/g, '')).replace(/^[\s,|·•–—:-]+|[\s,|·•(–—:-]+$/g, '');
  for (const l of ls) {
    const t = unbullet(l.t);
    const r = t.match(RANGE);
    const one = r ? '' : t.match(SINGLE)?.[0] ?? '';
    const parts = split(bare(t)).filter((x) => !/^(c?gpa|grade|percentage)\b/i.test(x));
    const school = parts.find((x) => SCHOOL.test(x) && !/^(high school|higher secondary)$/i.test(x));
    const degree = parts.filter((x) => x !== school && (DEGREE.test(x) || (!school && out.length && !out.at(-1)!.degree))).join(', ');
    const dates = { start: month(r?.[1]), end: month(r?.[2] ?? one) };
    const last = out.at(-1);
    if (school) {
      // A school without a degree line yet takes the degree that was printed above it.
      out.push({ school: clip(school, 80), degree: clip(degree || wait, 100), ...dates });
      wait = '';
    } else if (last && !last.degree && degree) { last.degree = clip(degree, 100); if (!last.end && !last.start) Object.assign(last, dates); }
    else if (DEGREE.test(degree)) wait = degree;
    else if (last && !last.start && !last.end && (dates.start || dates.end)) Object.assign(last, dates);
  }
  return out.slice(0, 3);
}

/** Long entries in a narrow column wrap: lines that sit closer together belong to one entry. */
function joinWrapped(ls: Line[]): string[] {
  const gaps = ls.slice(1).map((l) => l.gap).filter(Boolean);
  const wide = Math.max(0, ...gaps);
  const tells = wide > 0 && Math.min(...gaps) < wide * 0.85;
  const out: string[] = [];
  ls.forEach((l, i) => { if (i && tells && l.gap && l.gap < wide * 0.85 && !BULLET.test(l.t)) out[out.length - 1] += ` ${norm(l.t)}`; else out.push(unbullet(l.t)); });
  return out;
}

function findSkills(ls: Line[], all: string): string[] {
  const known = SKILLS.map(([name, re]) => ({ name, n: (all.match(re) ?? []).length, re })).filter((x) => x.n);
  const listed = joinWrapped(ls).flatMap((l) => l.replace(/^[^:]{2,40}:\s*/, '').split(/[,;|•·\t]|\s\/\s|\s{2,}/)).map((x) => norm(x).replace(/\(.*?\)?$/, '').replace(/[.\s]+$/, '').replace(/^and /i, ''))
    .filter((x) => x.length >= 2 && x.length <= 30 && x.split(' ').length <= 4 && !/^\d|\b(years?|experience|etc|knowledge)\b/i.test(x) && !headingOf(x))
    .map((x) => known.find((k) => { k.re.lastIndex = 0; return x.replace(k.re, '').trim() === ''; })?.name ?? x);
  const seen = new Set<string>();
  return [...listed, ...known.sort((a, b) => b.n - a.n).map((k) => k.name)].filter((x) => { const k = x.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 15);
}

function findCerts(ls: Line[]): Cert[] {
  return cleanCerts(joinWrapped(ls).map((t) => {
    const raw = norm(t);
    const when = month(raw.match(SINGLE)?.[0]);
    const name = raw.replace(new RegExp(`[\\s,(|–—-]*(?:issued\\s*)?${SINGLE.source}\\)?`, 'i'), '').replace(/^[\s,|·•–—-]+|[\s,|·•(–—-]+$/g, '');
    const provider = PROVIDER.find(([, re]) => re.test(raw))?.[0] ?? 'other';
    const [title, by] = name.split(/\s+(?:\||–|—|-|by|from)\s+/i);
    return { name: provider === 'other' && by ? title : name, provider, other: provider === 'other' ? by ?? '' : '', issued: when.length === 7 ? when : '' };
  }).filter((c) => c.name.length >= 4 && c.name.length <= 100 && /\p{L}{2}/u.test(c.name)));
}

export function parseCv({ lines, links }: CvText, countries: [string, string][]): CvResult {
  const ls = lines.filter((l) => !/^page \d+( of \d+)?$/i.test(l.t));
  const by: Record<Section, Line[]> = { top: [], summary: [], experience: [], education: [], skills: [], certs: [], other: [] };
  let sec: Section = 'top';
  for (const l of ls) {
    if (l.col) sec = 'other';
    const head = headingOf(l.t);
    if (head) { sec = head; continue; }
    const inline = l.t.match(/^([\p{L}& ]{4,30}):\s*(.+)$/u);
    const to = inline && sec !== 'experience' ? headingOf(inline[1]) : null;
    if (to === 'skills' || to === 'certs' || to === 'summary') { by[to].push({ ...l, t: inline![2] }); continue; }
    by[sec].push(l);
  }
  const all = ls.map((l) => l.t).join('\n');

  // Links: LinkedIn prints its own link over two lines.
  const text = `${all.replace(/(linkedin\.com\/in\/[\w%-]*-?)\n(?=[\w%-]+ ?\(LinkedIn\))/i, '$1')}\n${links.join('\n')}`;
  const li = text.match(/linkedin\.com\/in\/([\w%-]+)/i)?.[1];
  const gh = text.match(/github\.com\/([a-z\d](?:[a-z\d-]{0,38}))(?=[/\s)|,]|$)/i)?.[1];
  const head = [...by.top, ...by.other].slice(0, 40).map((l) => l.t).join('\n');
  const site = head.match(/(?:https?:\/\/|www\.)[^\s,|()]+/gi)?.find((u) => !/linkedin\.com|github\.com|mailto/i.test(u)) ?? head.match(/(\S+\.\S+) \((?:personal|portfolio|blog|company|other)\)/i)?.[1];

  // Name: the largest text that looks like a name, else the first line that does.
  const clean = (s: string) => norm(s.split('\t')[0]).replace(/\s*\((he|she|they)[^)]*\)/i, '').replace(/,.*$/, '');
  const sized = ls.filter((l) => l.size > 0);
  const big = Math.max(0, ...sized.slice(0, 80).filter((l) => looksLikeName(clean(l.t))).map((l) => l.size));
  const base = sized.length ? [...sized].map((l) => l.size).sort((a, b) => a - b)[Math.floor(sized.length / 2)] : 0;
  const nameAt = big > base * 1.25 ? ls.findIndex((l) => l.size === big && looksLikeName(clean(l.t))) : ls.slice(0, 6).findIndex((l) => looksLikeName(clean(l.t)) && clean(l.t).includes(' '));
  const name = nameAt >= 0 ? titleCase(clean(ls[nameAt].t)) : '';

  // Under the name: the headline, then the place.
  let headline = ''; let place: { city: string; country: string } | null = null;
  const under = nameAt >= 0 ? ls.slice(nameAt + 1, nameAt + 7) : by.top.slice(0, 6);
  for (const l of under) {
    if (headingOf(l.t)) break;
    const found = l.t.split(/\t|\s[|•·]\s/).map((x) => isLocation(x, countries)).find(Boolean);
    if (found) { place ??= found; continue; }
    if (/@|https?:|www\.|\.com\b|\+?\d[\d ()-]{6,}/i.test(l.t)) continue;
    if (place || headline.length > 160) continue;
    headline += `${headline ? ' ' : ''}${norm(l.t)}`;
  }
  place ??= by.other.concat(by.top).slice(0, 25).map((l) => l.t.split(/\t|\s[|•·]\s/).map((x) => isLocation(x.replace(/^(address|location)\s*:\s*/i, ''), countries)).find((x) => x?.city && x.country)).find(Boolean) ?? null;
  if (!JOB.test(headline) && headline.length > 80) headline = '';
  const pieces = headline.split(/\s+[|•·]\s+/);
  let h = pieces[0] ?? '';
  for (const p of pieces.slice(1)) if (`${h} | ${p}`.length <= 80) h += ` | ${p}`; else break;

  const roles = findRoles(by.experience, countries);
  return {
    name: name.slice(0, 60), headline: clip(withoutContact(h), 80), bio: clip(withoutContact(norm(by.summary.map((l) => unbullet(l.t)).join(' '))), 500),
    city: place?.city ?? '', country: place?.country ?? '',
    linkedin: li ? `https://www.linkedin.com/in/${li}` : '', github: gh ? `https://github.com/${gh}` : '',
    website: site ? `https://${site.replace(/^https?:\/\//i, '').replace(/[.,;]+$/, '')}`.slice(0, 200) : '',
    roles, schools: findSchools(by.education), skills: findSkills(by.skills, all), certs: findCerts(by.certs),
  };
}
