/**
 * Guided profile setup on /profile: one friendly question per screen, filled in
 * from what MSDEVBUILD already knows (Google sign-in, the saved private profile,
 * an earlier draft or published profile, Azure and Python results).
 *
 * A CV or LinkedIn PDF can fill most of it in one go (cv-read.ts, cv-parse.ts): read in the browser,
 * shown for review, never uploaded.
 *
 * Questions whose answers are already known are skipped by default ("only what's
 * missing"), and every pre-filled answer stays editable. Nothing is saved here:
 * openSetup() hands the answers back and /profile saves or publishes them through
 * its normal path, so the same validation and Firestore rules apply.
 *
 * Answers that have no public field (persona, years, goals) are kept privately in
 * this browser (msdb-setup:{uid}) to draft the headline and About, and to
 * personalise suggestions.
 */
import { suggestUsername, type PublicProfile } from './public-profile';
import { countryFromTimeZone } from '@msdevbuild/config/country';
import { cleanCerts, parseCerts, serializeCerts, type Cert } from './certifications';
import type { CvResult } from './cv-parse';
import { EXTRA_LIMITS, QA_IDEAS, cleanExtra, parseExtra, type OwnAnswer } from './nimbus-extra';
export { skillsFromAchievements } from './pro';
import { COVERS, careerYears, coverCss, parseRoles, parseSchools, parseSkills, strength, skillsFromAchievements, serializeSkills, serializeRoles, serializeSchools, type Achievement, type Role, type School } from './pro';

/* ------------------------------------------------------------ data */

export const PERSONAS = [
  { id: 'student', icon: '🎓', label: 'Student', sub: 'Learning the ropes', title: 'Student', skills: ['Python', 'Git', 'SQL'] },
  { id: 'dev', icon: '💻', label: 'Developer', sub: 'I ship code', title: 'Software developer', skills: ['C#', '.NET', 'TypeScript', 'Git'] },
  { id: 'cloud', icon: '☁️', label: 'Cloud & DevOps', sub: 'I run things in the cloud', title: 'Cloud engineer', skills: ['Microsoft Azure', 'Terraform', 'Kubernetes', 'Azure DevOps'] },
  { id: 'ai', icon: '🧠', label: 'Data & AI', sub: 'Models, data, agents', title: 'AI engineer', skills: ['Python', 'Azure OpenAI', 'RAG', 'AI agents'] },
  { id: 'mobile', icon: '📱', label: 'Mobile', sub: 'Apps in pockets', title: 'Mobile developer', skills: ['.NET MAUI', 'Flutter', 'C#'] },
  { id: 'architect', icon: '🏛️', label: 'Architect', sub: 'I design the big picture', title: 'Solution architect', skills: ['System design', 'Microsoft Azure', 'Security', 'Networking'] },
  { id: 'switcher', icon: '🚀', label: 'Switching careers', sub: 'New field, new me', title: 'Aspiring cloud engineer', skills: ['Python', 'Microsoft Azure'] },
  { id: 'educator', icon: '🎤', label: 'Trainer & mentor', sub: 'I help others grow', title: 'Technical trainer', skills: ['Microsoft Azure', 'Public speaking'] },
] as const;
type PersonaId = (typeof PERSONAS)[number]['id'];

const GOALS = [
  { id: 'job', icon: '💼', label: 'A new role', text: 'new roles' },
  { id: 'mentor', icon: '🤝', label: 'Mentoring others', text: 'mentoring' },
  { id: 'mentee', icon: '🌱', label: 'Finding a mentor', text: 'finding a mentor' },
  { id: 'speak', icon: '🎙️', label: 'Speaking', text: 'speaking' },
  { id: 'freelance', icon: '🧾', label: 'Freelance work', text: 'freelance projects' },
  { id: 'oss', icon: '🐙', label: 'Open source', text: 'open-source collaboration' },
] as const;

const SKILL_IDEAS = ['Microsoft Azure', 'Python', 'C#', '.NET', 'TypeScript', 'SQL', 'Git', 'Docker', 'Kubernetes', 'Terraform', 'Azure Bicep',
  'Azure DevOps', 'GitHub Actions', 'GitHub Copilot', 'Azure OpenAI', 'Microsoft Foundry', 'RAG', 'AI agents', '.NET MAUI', 'Flutter',
  'System design', 'Networking', 'Microsoft Entra ID', 'Security', 'Power BI'];

const YEARS = [[0, 'Just getting started', '🌱'], [1, 'Finding my feet', '🌿'], [3, 'Getting good at this', '🌳'], [6, 'Seasoned', '⛰️'], [10, 'Veteran', '🏔️'], [15, 'Legend status', '🌋']] as const;
const yearsLabel = (y: number) => [...YEARS].reverse().find(([n]) => y >= n)!;
const yearsText = (y: number) => (y <= 0 ? 'just starting out' : y >= 20 ? 'with 20+ years of experience' : `with ${y} year${y === 1 ? '' : 's'} of experience`);

/* ------------------------------------------------------------ state */

interface Answers {
  name: string; showPhoto: boolean;
  persona: PersonaId | ''; years: number;
  title: string; org: string; student: boolean; school: string; degree: string;
  skills: string[]; goals: string[]; city: string; country: string;
  headline: string; bio: string; tone: number;
  linkedin: string; github: string; website: string;
  cover: string; username: string;
  /** Extra answers for Ask Nimbus: the member's own, then suggested questions. */
  extra: { q: string; a: string; only: boolean }[];
}
/** What is kept privately in this browser between visits. */
interface Saved { persona?: PersonaId; years?: number; goals?: string[]; tone?: number; seen?: string; done?: string }
const KEY = (uid: string) => `msdb-setup:${uid}`;
export function loadSaved(uid: string): Saved { try { return JSON.parse(localStorage.getItem(KEY(uid)) || '{}'); } catch { return {}; } }
function store(uid: string, s: Saved) { try { localStorage.setItem(KEY(uid), JSON.stringify({ ...loadSaved(uid), ...s })); } catch { /* blocked */ } }
export const markSeen = (uid: string) => store(uid, { seen: new Date().toISOString() });

export interface SetupInput {
  uid: string; email: string; photo: string; googleName: string;
  current: PublicProfile; showPhoto: boolean; published: boolean;
  achievements: Achievement[];
  countries: [string, string][];
  /** '' when the username is free for this person, else the reason it is not. */
  checkUsername(name: string): Promise<string>;
}
export interface SetupResult {
  fields: Pick<PublicProfile, 'name' | 'headline' | 'bio' | 'city' | 'country' | 'openTo' | 'linkedin' | 'github' | 'website' | 'cover' | 'username'>;
  roles: Role[]; schools: School[]; skills: string[]; showPhoto: boolean; publish: boolean; answers: OwnAnswer[]; certs: Cert[];
}

/* ------------------------------------------------------------ drafting */

const personaFor = (text: string, student: boolean): PersonaId | '' => {
  const t = text.toLowerCase();
  if (student) return 'student';
  const hit = ([['educator', /trainer|teacher|lecturer|professor|tutor/], ['ai', /\b(ai|ml|data|analyst|machine learning|scientist)\b/], ['mobile', /mobile|android|\bios\b|flutter|maui/], ['cloud', /cloud|devops|\bsre\b|infrastructure|platform|administrator/], ['dev', /developer|engineer|architect|programmer|software/]] as [PersonaId, RegExp][]).find(([, re]) => re.test(t));
  return hit?.[0] ?? '';
};
const persona = (id: string) => PERSONAS.find((p) => p.id === id);
const list = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);
const goalTexts = (ids: string[]) => ids.map((g) => GOALS.find((x) => x.id === g)?.text ?? '').filter(Boolean);
const openToText = (ids: string[]) => {
  const t = goalTexts(ids).map((s, i) => (i === 0 ? s[0].toUpperCase() + s.slice(1) : s));
  let out = t.join(', ');
  while (out.length > 80 && t.length > 1) { t.pop(); out = t.join(', '); }
  return out.slice(0, 80);
};

function draftHeadline(a: Answers) {
  const role = a.student ? `${a.degree ? `${a.degree} student` : 'Student'}` : a.title || persona(a.persona)?.title || '';
  const where = a.student ? a.school : a.org;
  const top = a.skills.slice(0, 2).join(' · ');
  let h = [role && where ? `${role} at ${where}` : role, top].filter(Boolean).join(' · ');
  if (h.length > 80) h = role && where ? `${role} at ${where}` : role;
  return h.slice(0, 80);
}

function draftBio(a: Answers, ach: Achievement[], tone: number) {
  const p = persona(a.persona);
  const who = a.student ? `a student${a.school ? ` at ${a.school}` : ''}` : `${/^[aeiou]/i.test(a.title || p?.title || 'x') ? 'an' : 'a'} ${(a.title || p?.title || 'technologist').toLowerCase()}${a.org ? ` at ${a.org}` : ''}`;
  const sk = list(a.skills.slice(0, 3));
  const certs = ach.filter((x) => x.kind !== 'learning').map((x) => x.code);
  const proof = certs.length ? ` I have passed ${list([...new Set(certs)].slice(0, 3))} on MSDEVBUILD.` : ach.length ? ' I am learning in public on MSDEVBUILD.' : '';
  const goals = goalTexts(a.goals);
  const open = goals.length ? ` Open to ${list(goals)}.` : '';
  const yrs = yearsText(a.years);
  const variants = [
    `Hi, I'm ${a.name.split(' ')[0] || 'here'}: ${who}, ${yrs}.${sk ? ` These days I spend my time with ${sk}.` : ''}${proof}${open}`,
    `${who[0].toUpperCase()}${who.slice(1)} ${yrs}.${sk ? ` Focus areas: ${sk}.` : ''}${proof}${open}`,
    `I build things that work and keep working.${sk ? ` My toolkit: ${sk}.` : ''} Right now I'm ${who}, ${yrs}.${proof}${goals.length ? ` Let's talk about ${list(goals)}.` : ''}`,
  ];
  return variants[tone % variants.length].replace(/\s+/g, ' ').trim().slice(0, 500);
}

/* ------------------------------------------------------------ DOM helpers */

type Kids = (Node | string | false | null | undefined)[];
function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, any> = {}, ...kids: Kids): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (k in e && k !== 'list') (e as any)[k] = v;
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  e.append(...(kids.filter((x) => x != null && x !== false) as (Node | string)[]));
  return e;
}

/* ------------------------------------------------------------ the flow */

interface Step {
  id: string;
  /** Section of the profile strength meter it helps. */
  known: (a: Answers) => boolean;
  render: (a: Answers) => { q: string; hint?: string; body: Node };
  /** Returns a message when the answer cannot be accepted yet. */
  check?: (a: Answers) => string | Promise<string>;
}

export function openSetup(input: SetupInput, done: (r: SetupResult | null) => void) {
  const saved = loadSaved(input.uid);
  const cur = input.current;
  let roles = parseRoles(cur.experience);
  let schools = parseSchools(cur.education);
  let certs = parseCerts(cur.certifications);
  let now = roles.find((r) => !r.end) ?? roles[0];
  const achSkills = skillsFromAchievements(input.achievements);
  const goalIds = saved.goals ?? GOALS.filter((g) => cur.openTo?.toLowerCase().includes(g.text.split(' ')[0])).map((g) => g.id);

  const own = parseExtra(cur.nimbus).qa;
  const ideas = QA_IDEAS.filter((q) => !own.some((x) => x.q === q)).slice(0, Math.max(0, 3 - own.length));
  const a: Answers = {
    extra: [...own.map((x) => ({ ...x, only: !!x.only })), ...ideas.map((q) => ({ q, a: '', only: true }))],
    name: cur.name || input.googleName, showPhoto: input.showPhoto,
    persona: saved.persona ?? '', years: saved.years ?? 2,
    title: now?.role ?? '', org: now?.org ?? '', student: !now && !!schools[0], school: schools[0]?.school ?? '', degree: schools[0]?.degree ?? '',
    skills: parseSkills(cur.skills), goals: goalIds, city: cur.city ?? '', country: cur.country,
    headline: cur.headline, bio: cur.bio, tone: saved.tone ?? 0,
    linkedin: cur.linkedin, github: cur.github, website: cur.website,
    cover: COVERS[cur.cover ?? ''] ? cur.cover! : 'azure', username: cur.username,
  };
  /** Offered as the country, and used only when the member presses Next on that question. */
  const zone = countryFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone) ?? '';
  const guess = input.countries.some(([c]) => c === zone) ? zone : '';
  let yearsKnown = saved.years !== undefined;
  let swapped = '';
  // Headline and About are drafted from the answers until the person types their own.
  let ownHeadline = !!a.headline.trim();
  let ownBio = a.bio.trim().length >= 80;

  /** Their own "Open to" text stays unless they change the choices here. */
  const openTo = () => (cur.openTo && a.goals.join() === goalIds.join() ? cur.openTo : openToText(a.goals));
  const preview = (): PublicProfile => ({
    ...cur, name: a.name, headline: a.headline || draftHeadline(a), bio: a.bio || draftBio(a, input.achievements, a.tone),
    photo: a.showPhoto ? input.photo : '', city: a.city, country: a.country, openTo: openTo(),
    skills: serializeSkills(a.skills), linkedin: a.linkedin, github: a.github, website: a.website, cover: a.cover, username: a.username,
    experience: a.title ? serializeRoles([{ ...(now ?? { start: '', end: '' }), role: a.title, org: a.org }, ...roles.filter((r) => r !== now)]) : cur.experience,
    certifications: serializeCerts(certs),
    education: a.school ? serializeSchools([{ school: a.school, degree: a.degree }]) : cur.education,
  });

  /* ---------- steps ---------- */
  const field = (label: string, key: keyof Answers, o: Record<string, any> = {}) => h('label', { class: 'ps-field' }, h('span', {}, label),
    h('input', { value: String(a[key] ?? ''), maxLength: o.max ?? 80, placeholder: o.ph ?? '', inputMode: o.mode, autocomplete: o.ac ?? 'off',
      oninput: (e: Event) => { (a as any)[key] = (e.target as HTMLInputElement).value; o.after?.(); refresh(); } }));

  const tiles = (opts: readonly { id: string; icon: string; label: string; sub?: string }[], isOn: (id: string) => boolean, toggle: (id: string) => void, multi: boolean) => {
    const grid = h('div', { class: 'ps-tiles', role: multi ? 'group' : 'radiogroup' });
    const paint = () => grid.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(isOn(b.dataset.id!))));
    for (const o of opts) grid.append(h('button', { type: 'button', class: 'ps-tile', 'data-id': o.id, onclick: () => { toggle(o.id); paint(); refresh(); } },
      h('span', { class: 'ps-tile-ico', 'aria-hidden': 'true' }, o.icon), h('b', {}, o.label), o.sub ? h('small', {}, o.sub) : null,
      h('span', { class: 'ps-tick', 'aria-hidden': 'true' }, '✓')));
    paint();
    return grid;
  };

  const steps: Step[] = [
    {
      id: 'name', known: (x) => x.name.trim().length >= 2,
      render: () => ({
        q: `First things first: how should people know you?`,
        hint: 'We took this from your Google account. Change it if you go by something else.',
        body: h('div', { class: 'ps-stack' },
          h('div', { class: 'ps-me' },
            h('div', { class: 'ps-avatar' }, input.photo && a.showPhoto ? h('img', { src: input.photo, alt: '', referrerPolicy: 'no-referrer' }) : h('span', {}, (a.name || '?').charAt(0).toUpperCase())),
            h('div', { class: 'ps-stack' }, field('Your name', 'name', { max: 60, ac: 'name' }),
              input.photo ? h('label', { class: 'ps-switch' }, h('input', { type: 'checkbox', checked: a.showPhoto, onchange: (e: Event) => { a.showPhoto = (e.target as HTMLInputElement).checked; rerender(); } }), h('span', {}, 'Show my Google photo')) : null))),
      }),
      check: (x) => (x.name.trim().length < 2 ? 'Your name needs at least 2 characters.' : ''),
    },
    {
      id: 'persona', known: (x) => !!x.persona,
      render: () => ({
        q: 'Which of these sounds most like you right now?',
        hint: 'Pick the closest. It shapes your headline and the skills we suggest.',
        body: tiles(PERSONAS, (id) => a.persona === id, (id) => {
          a.persona = id as PersonaId;
          if (id === 'student') a.student = true;
          // Seed the skills you are likely to have, once.
          if (a.skills.length < 3) a.skills = parseSkills([...a.skills, ...achSkills, ...persona(id)!.skills].join(','));
        }, false),
      }),
      check: (x) => (x.persona ? '' : 'Tap the one that fits best.'),
    },
    {
      id: 'years', known: () => yearsKnown,
      render: () => {
        const out = h('output', { class: 'ps-years-out' });
        const paint = () => { const [, label, icon] = yearsLabel(a.years); out.replaceChildren(h('span', { class: 'ps-years-ico' }, icon), h('b', {}, a.years >= 20 ? '20+ years' : `${a.years} year${a.years === 1 ? '' : 's'}`), h('small', {}, label)); };
        const r = h('input', { type: 'range', min: 0, max: 20, step: 1, value: a.years, class: 'ps-range', 'aria-label': 'Years of experience', oninput: (e: Event) => { a.years = Number((e.target as HTMLInputElement).value); paint(); refresh(); } });
        paint();
        return { q: 'How long have you been building things?', hint: 'Hobby projects count. So does that one script that saved your team a week.', body: h('div', { class: 'ps-stack ps-center' }, out, r, h('div', { class: 'ps-range-ends' }, h('span', {}, 'Day one'), h('span', {}, '20+ years'))) };
      },
    },
    {
      id: 'work', known: (x) => !!(x.title || x.school),
      render: () => ({
        q: a.student ? 'Where are you studying?' : 'Where are you making things happen?',
        hint: a.student ? 'This becomes your Education section.' : 'This becomes your current role. You can add more roles later.',
        body: h('div', { class: 'ps-stack' },
          h('div', { class: 'ps-seg', role: 'tablist' },
            h('button', { type: 'button', 'aria-pressed': String(!a.student), onclick: () => { a.student = false; rerender(); } }, '💼 Working'),
            h('button', { type: 'button', 'aria-pressed': String(a.student), onclick: () => { a.student = true; rerender(); } }, '🎓 Studying')),
          a.student
            ? h('div', { class: 'ps-grid2' }, field('School or university', 'school', { ph: 'University of Malaya' }), field('Studying (optional)', 'degree', { max: 100, ph: 'BSc Computer Science' }))
            : h('div', { class: 'ps-grid2' }, field('Your title', 'title', { ph: persona(a.persona)?.title ?? 'Cloud engineer' }), field('Company (optional)', 'org', { ph: 'Contoso' }))),
      }),
    },
    {
      id: 'skills', known: (x) => x.skills.length >= 5,
      render: () => {
        const ideas = parseSkills([...a.skills, ...achSkills, ...(persona(a.persona)?.skills ?? []), ...SKILL_IDEAS].join(','));
        const grid = h('div', { class: 'ps-chips' });
        const count = h('p', { class: 'ps-count' });
        const paint = () => {
          count.textContent = `${a.skills.length} of 15 picked${a.skills.length >= 5 ? ' · nice range ✨' : ` · ${5 - a.skills.length} more for a strong profile`}`;
          grid.replaceChildren(...ideas.map((s) => h('button', { type: 'button', class: 'ps-chip', 'aria-pressed': String(a.skills.includes(s)), onclick: () => {
            a.skills = a.skills.includes(s) ? a.skills.filter((x) => x !== s) : a.skills.length < 15 ? [...a.skills, s] : a.skills; paint(); refresh();
          } }, achSkills.includes(s) ? h('span', { class: 'ps-proof', title: 'Proven on MSDEVBUILD' }, '🏅') : null, s)));
        };
        const add = h('input', { placeholder: 'Something else? Type it and press Enter', maxLength: 30, onkeydown: (e: KeyboardEvent) => {
          if (e.key !== 'Enter') return;
          e.preventDefault(); e.stopPropagation();
          const v = (e.target as HTMLInputElement).value;
          const next = parseSkills([...a.skills, v].join(','));
          if (next.length > a.skills.length) { ideas.push(next.at(-1)!); a.skills = next; }
          (e.target as HTMLInputElement).value = ''; paint(); refresh();
        } });
        paint();
        return { q: 'Pick your superpowers', hint: achSkills.length ? '🏅 marks skills your Azure or Python results already prove.' : 'Tap everything you are comfortable with. Recruiters search by these.', body: h('div', { class: 'ps-stack' }, grid, h('label', { class: 'ps-field' }, h('span', { class: 'sr-only' }, 'Add a skill'), add), count) };
      },
    },
    {
      id: 'goals', known: () => saved.goals !== undefined,
      render: () => ({
        q: 'What would make your day if it landed in your inbox?',
        hint: 'Pick as many as you like. Shown on your profile as "Open to".',
        body: tiles(GOALS, (id) => a.goals.includes(id), (id) => { a.goals = a.goals.includes(id) ? a.goals.filter((g) => g !== id) : [...a.goals, id]; }, true),
      }),
    },
    {
      id: 'place', known: (x) => !!(x.city || x.country),
      render: () => ({
        q: 'Where in the world are you?',
        hint: 'Helps people nearby find you for meetups, roles and talks.',
        body: h('div', { class: 'ps-grid2' }, field('City', 'city', { max: 60, ph: 'Kuala Lumpur', ac: 'address-level2' }),
          h('label', { class: 'ps-field' }, h('span', {}, 'Country'),
            h('select', { 'data-country': true, onchange: (e: Event) => { a.country = (e.target as HTMLSelectElement).value; refresh(); } },
              h('option', { value: '' }, 'Prefer not to say'), ...input.countries.map(([c, n]) => h('option', { value: c, selected: c === (a.country || guess) }, n))),
            !a.country && guess ? h('small', { class: 'ps-count' }, 'Guessed from your time zone. Change it if it is wrong.') : null)),
      }),
      check: (x) => { x.country = dlg.querySelector<HTMLSelectElement>('[data-country]')?.value ?? x.country; return ''; },
    },
    {
      id: 'story', known: () => ownHeadline && ownBio,
      render: () => {
        if (!ownHeadline) a.headline = draftHeadline(a);
        if (!ownBio) a.bio = draftBio(a, input.achievements, a.tone);
        const bio = h('textarea', { rows: 5, maxLength: 500, value: a.bio, oninput: (e: Event) => { a.bio = (e.target as HTMLTextAreaElement).value; ownBio = true; paintCount(); refresh(); } });
        const cnt = h('small', { class: 'ps-count' });
        const paintCount = () => { cnt.textContent = `${a.bio.length}/500${a.bio.trim().length < 80 ? ' · 80+ characters makes it count' : ''}`; };
        paintCount();
        return {
          q: 'Here is a first draft of your story. Make it sound like you.',
          hint: 'We wrote it from your answers. Edit freely, or try another tone.',
          body: h('div', { class: 'ps-stack' },
            h('label', { class: 'ps-field' }, h('span', {}, 'Headline'), h('input', { value: a.headline, maxLength: 80, oninput: (e: Event) => { a.headline = (e.target as HTMLInputElement).value; ownHeadline = true; refresh(); } })),
            h('label', { class: 'ps-field' }, h('span', {}, 'About'), bio, cnt),
            h('div', { class: 'ps-seg' }, ...['😊 Friendly', '👔 Professional', '⚡ Bold'].map((t, i) => h('button', { type: 'button', 'aria-pressed': String(a.tone === i), onclick: () => { a.tone = i; ownBio = false; rerender(); } }, t)))),
        };
      },
    },
    {
      id: 'links', known: (x) => !!(x.linkedin || x.github),
      render: () => ({
        q: 'Where else can people see your work?',
        hint: 'Profiles with LinkedIn or GitHub get far more clicks. Your email is never shown.',
        body: h('div', { class: 'ps-stack' }, field('LinkedIn', 'linkedin', { max: 200, ph: 'linkedin.com/in/you', mode: 'url' }), field('GitHub', 'github', { max: 200, ph: 'github.com/you', mode: 'url' }), field('Website (optional)', 'website', { max: 200, ph: 'https://…', mode: 'url' })),
      }),
    },
    {
      id: 'nimbus', known: (x) => x.extra.some((y) => y.a.trim()),
      render: () => ({
        q: 'What should Nimbus tell people who ask about you?',
        hint: 'All optional. 🔒 Only Nimbus keeps an answer off your page. Nimbus still tells it to anyone who asks, so don\'t add anything secret.',
        body: h('div', { class: 'ps-stack' }, ...a.extra.map((x) => h('div', { class: 'ps-ask' },
          h('label', { class: 'ps-field' }, h('span', {}, x.q), h('textarea', { rows: 2, maxLength: EXTRA_LIMITS.a, value: x.a, oninput: (e: Event) => { x.a = (e.target as HTMLTextAreaElement).value; refresh(); } })),
          h('label', { class: 'ps-switch' }, h('input', { type: 'checkbox', checked: x.only, 'aria-label': `Only Nimbus answers: ${x.q}`, onchange: (e: Event) => { x.only = (e.target as HTMLInputElement).checked; } }), h('span', {}, '🔒 Only Nimbus'))))),
      }),
    },
    {
      id: 'look', known: () => input.published,
      render: () => {
        const status = h('small', { class: 'ps-count' });
        let t = 0;
        const check = async () => { const n = a.username; status.textContent = 'Checking…'; const p = await input.checkUsername(n); if (n === a.username) { status.textContent = p || `${swapped && n === a.username ? `${swapped} is taken, so we picked a free one. ` : ''}msdevbuild.com/u/${n} is yours ✓`; status.toggleAttribute('data-bad', !!p); } };
        void check();
        return {
          q: 'Make it yours: pick a cover and your link',
          hint: 'This is what people see first when you share your profile.',
          body: h('div', { class: 'ps-stack' },
            h('div', { class: 'ps-covers', role: 'radiogroup', 'aria-label': 'Cover' }, ...Object.entries(COVERS).map(([id, c]) =>
              h('button', { type: 'button', class: 'ps-cover', style: `background:${c.css}`, 'aria-pressed': String(a.cover === id), 'aria-label': c.label, onclick: () => { a.cover = id; rerender(); } }, h('span', {}, c.label)))),
            h('label', { class: 'ps-field' }, h('span', {}, 'Your profile link'),
              h('span', { class: 'ps-uname' }, h('span', {}, 'msdevbuild.com/u/'), h('input', { value: a.username, maxLength: 30, autocapitalize: 'none', oninput: (e: Event) => {
                const el = e.target as HTMLInputElement; el.value = el.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'); a.username = el.value; swapped = '';
                clearTimeout(t); t = window.setTimeout(check, 350);
              } })), status)),
        };
      },
      check: (x) => input.checkUsername(x.username),
    },
  ];

  /* ---------- shell ---------- */
  let missing = steps.filter((s) => !s.known(a));
  let showAll = missing.length === 0;
  let flow = showAll ? steps : missing;
  let i = 0;
  const startScore = strength(preview()).score;

  const dlg = h('dialog', { class: 'ps', 'aria-labelledby': 'ps-q' });
  const bar = h('div', { class: 'ps-bar', role: 'progressbar', 'aria-label': 'Setup progress', 'aria-valuemin': 0, 'aria-valuemax': 100 }, h('i'));
  const dots = h('ol', { class: 'ps-dots', 'aria-hidden': 'true' });
  const scoreEl = h('div', { class: 'ps-score' });
  const stage = h('div', { class: 'ps-stage' });
  const msg = h('p', { class: 'ps-msg', role: 'status', 'aria-live': 'polite' });
  const back = h('button', { type: 'button', class: 'btn btn-outline btn-sm', onclick: () => go(i - 1) }, '← Back');
  const skip = h('button', { type: 'button', class: 'ps-skip', onclick: () => go(i + 1) }, 'Skip for now');
  const next = h('button', { type: 'button', class: 'btn btn-primary', onclick: () => void advance() }, 'Next →');
  const mode = h('button', { type: 'button', class: 'ps-skip', onclick: () => { showAll = !showAll; flow = showAll ? steps : missing.length ? missing : steps; i = 0; intro = false; rerender(); } });
  const close = h('button', { type: 'button', class: 'ps-x', 'aria-label': 'Close setup', onclick: () => finish(null) }, '×');
  dlg.append(
    h('header', { class: 'ps-head' }, h('div', { class: 'ps-brand' }, h('b', {}, '✨ Profile setup'), mode), scoreEl, close),
    bar, dots, stage, msg,
    h('footer', { class: 'ps-foot' }, back, h('span', { class: 'ps-spacer' }), skip, next),
  );
  document.body.append(dlg);

  function refresh() {
    msg.textContent = '';
    const s = strength(preview()).score;
    scoreEl.replaceChildren(h('span', {}, 'Profile strength'), h('b', {}, `${s}%`), s > startScore ? h('em', {}, `+${s - startScore}`) : '');
  }

  let intro = true;
  /** What the uploaded CV says, while the member reviews it. */
  let cv: CvResult | null = null;
  function rerender(dir = 0) {
    msg.textContent = '';
    const total = flow.length;
    const pos = intro || cv ? 0 : i >= total ? total : i + 1;
    bar.setAttribute('aria-valuenow', String(Math.round((pos / (total + 1)) * 100)));
    (bar.firstChild as HTMLElement).style.width = `${(pos / (total + 1)) * 100}%`;
    dots.replaceChildren(...flow.map((_s, k) => h('li', { class: !intro && k === i ? 'on' : (!intro && k < i) || i >= total ? 'done' : '' })));
    mode.textContent = showAll ? (missing.length ? `Only what's missing (${missing.length})` : '') : `Review all ${steps.length}`;
    mode.hidden = !mode.textContent || intro || !!cv || i >= total;
    const card = h('div', { class: `ps-card${dir > 0 ? ' in-r' : dir < 0 ? ' in-l' : ''}` });
    back.hidden = intro && !cv; skip.hidden = intro || !!cv || i >= total;
    if (cv) card.append(...review(cv));
    else if (intro) card.append(...welcome());
    else if (i >= total) card.append(...celebrate());
    else {
      const s = flow[i].render(a);
      const more = i < total - 1 && a.name.trim().length >= 2;
      card.append(h('p', { class: 'ps-step' }, `Question ${i + 1} of ${total}`), h('h2', { id: 'ps-q', class: 'ps-q' }, s.q), s.hint ? h('p', { class: 'ps-hint' }, s.hint) : '', s.body,
        more ? h('button', { type: 'button', class: 'ps-skip ps-early', onclick: () => go(total) }, 'Finish now, add the rest later') : '');
      next.textContent = i === total - 1 ? 'See my profile ✨' : 'Next →';
    }
    stage.replaceChildren(card);
    refresh();
    if (dir) (card.querySelector('input:not([type=range]):not([type=checkbox]), textarea, .ps-tile, .ps-chip') as HTMLElement | null)?.focus({ preventScroll: true });
  }

  function welcome(): Node[] {
    const first = (a.name || input.googleName).split(' ')[0];
    const known: string[] = [];
    if (a.name) known.push('Your name from Google');
    if (input.photo) known.push('Your photo');
    if (a.country) known.push('Your country');
    if (a.headline) known.push('Your headline');
    if (roles.length) known.push(`${roles.length} role${roles.length > 1 ? 's' : ''}`);
    if (a.skills.length) known.push(`${a.skills.length} skills`);
    if (input.achievements.length) known.push(`${input.achievements.length} course result${input.achievements.length > 1 ? 's' : ''}`);
    if (a.linkedin || a.github) known.push('Your links');
    next.textContent = missing.length ? `Let's go (${missing.length} quick question${missing.length > 1 ? 's' : ''}) →` : 'Review my answers →';
    return [
      h('p', { class: 'ps-wave', 'aria-hidden': 'true' }, '👋'),
      h('h2', { id: 'ps-q', class: 'ps-q' }, `Hi ${first || 'there'}! Let's make your profile shine.`),
      h('p', { class: 'ps-hint' }, missing.length
        ? 'The fastest way: upload your resume, and we fill in your profile for you.'
        : 'Your profile already has everything. Upload a newer resume to add what changed, or walk through your answers.'),
      importCard(),
      h('p', { class: 'ps-or' }, h('span', {}, missing.length ? 'or answer quick questions' : 'or review your answers')),
      known.length ? h('div', { class: 'ps-known' }, h('p', {}, 'Already filled in for you'), h('ul', {}, ...known.map((k) => h('li', {}, h('span', { 'aria-hidden': 'true' }, '✓'), k)))) : null,
    ].filter(Boolean) as Node[];
  }

  /* ---------- start from a CV or a LinkedIn PDF ---------- */
  function importCard() {
    const busy = h('span', {}, 'PDF, Word or text');
    const title = h('b', {}, 'Upload your resume or LinkedIn PDF');
    const use = async (get: (m: typeof import('./cv-read')) => Promise<import('./cv-read').CvText>) => {
      msg.textContent = ''; busy.textContent = 'Reading…'; next.disabled = true; box.setAttribute('aria-busy', 'true');
      try {
        const [read, parse] = await Promise.all([import('./cv-read'), import('./cv-parse')]);
        const got = parse.parseCv(await get(read), input.countries);
        if (!dlg.isConnected) return;
        if (!rows(got).length) { msg.textContent = 'We found nothing new to fill in. Paste the text instead, or answer the quick questions.'; return; }
        cv = got; rerender(1);
        stage.querySelector('h2')?.focus();
      } catch (e) { msg.textContent = e instanceof Error && /\.$/.test(e.message) ? e.message : 'We could not read this. Check your connection and try again.'; } finally { busy.textContent = 'PDF, Word or text'; next.disabled = false; box.removeAttribute('aria-busy'); }
    };
    const file = h('input', { type: 'file', accept: '.pdf,.docx,.txt,application/pdf', 'aria-describedby': 'ps-safe', onchange: () => { const f = file.files?.[0]; file.value = ''; if (f) void use((m) => m.readCv(f)); } });
    const box = h('label', { class: 'ps-drop', ondragover: (e: DragEvent) => { e.preventDefault(); box.toggleAttribute('data-over', true); }, ondragleave: () => box.removeAttribute('data-over'),
      ondrop: (e: DragEvent) => { e.preventDefault(); box.removeAttribute('data-over'); const f = e.dataTransfer?.files[0]; if (f) void use((m) => m.readCv(f)); } },
      file, h('span', { class: 'ps-drop-ico', 'aria-hidden': 'true' }, '📄'), title, busy);
    const text = h('textarea', { rows: 5, placeholder: 'Paste your resume here', 'aria-label': 'Resume text' });
    return h('div', { class: 'ps-stack' }, box,
      h('p', { class: 'ps-count', id: 'ps-safe' }, '🔒 Read on your device. The file is never uploaded, and you check everything before it is used.'),
      h('details', { class: 'ps-how' }, h('summary', {}, 'How do I get my LinkedIn PDF?'), h('p', {}, 'On a computer, open your own LinkedIn profile, choose More (or Resources) under your name, then Save to PDF. A profile link alone is not enough: LinkedIn does not let other sites read it.')),
      h('details', { class: 'ps-how' }, h('summary', {}, 'Paste text instead'), h('div', { class: 'ps-field' }, text,
        h('button', { type: 'button', class: 'btn btn-outline btn-sm', onclick: () => { if (text.value.trim().length < 60) { msg.textContent = 'Paste a bit more text first.'; return; } void use(async (m) => ({ lines: m.linesOf(text.value), links: [] })); } }, 'Read this text'))));
  }

  const same = (x: string, y: string) => x.trim().toLowerCase() === y.trim().toLowerCase();
  type Row = { label: string; detail: string; /** What the profile says now. */ old?: string; /** Ticked although there is an old value. */ on?: boolean; use: () => void };
  /** What the CV adds to the profile. An answer the member already gave is only replaced when they tick it. */
  function rows(c: CvResult): Row[] {
    const out: Row[] = [];
    const one = (label: string, value: string, old: string, use: () => void) => { if (value && !same(value, old)) out.push({ label, detail: value, old: old || undefined, use }); };
    // "Asha" from Google and "Asha Rao" on the CV: the fuller name is ticked.
    const fuller = !input.published && ` ${c.name.toLowerCase()} `.includes(` ${a.name.trim().toLowerCase()} `);
    if (c.name && !same(c.name, a.name)) out.push({ label: 'Name', detail: c.name, old: a.name || undefined, on: fuller, use: () => { a.name = c.name; } });
    one('Headline', c.headline, a.headline, () => { a.headline = c.headline; ownHeadline = true; });
    one('About', c.bio.length >= 40 ? c.bio : '', a.bio, () => { a.bio = c.bio; ownBio = true; });
    const where = [c.city, input.countries.find(([k]) => k === c.country)?.[1]].filter(Boolean).join(', ');
    one('Location', where, [a.city, input.countries.find(([k]) => k === a.country)?.[1]].filter(Boolean).join(', '), () => { a.city = c.city; a.country = c.country; });
    const newRoles = c.roles.filter((r) => !roles.some((x) => same(x.role, r.role) && same(x.org, r.org))).slice(0, 6 - roles.length);
    if (newRoles.length) out.push({ label: `${newRoles.length} job${newRoles.length > 1 ? 's' : ''}`, detail: newRoles.map((r) => `${r.role}${r.org ? ` at ${r.org}` : ''}`).join(' · '), use: () => {
      roles = [...roles, ...newRoles];
      now = roles.find((r) => !r.end) ?? roles[0];
      a.title = now.role; a.org = now.org; a.student = false;
      if (careerYears(roles)) { a.years = Math.min(20, careerYears(roles)); yearsKnown = true; }
    } });
    const newSchools = c.schools.filter((s) => !schools.some((x) => same(x.school, s.school))).slice(0, 3 - schools.length);
    if (newSchools.length) out.push({ label: 'Education', detail: newSchools.map((s) => [s.school, s.degree].filter(Boolean).join(': ')).join(' · '), use: () => {
      schools = [...schools, ...newSchools]; a.school = schools[0].school; a.degree = schools[0].degree ?? '';
      if (!roles.length) a.student = true;
    } });
    const newSkills = c.skills.filter((s) => !a.skills.some((x) => same(x, s))).slice(0, 15 - a.skills.length);
    if (newSkills.length) out.push({ label: `${newSkills.length} skill${newSkills.length > 1 ? 's' : ''}`, detail: newSkills.join(', '), use: () => { a.skills = parseSkills([...a.skills, ...newSkills].join(',')); } });
    const newCerts = c.certs.filter((x) => !certs.some((y) => same(x.name, y.name)));
    if (newCerts.length) out.push({ label: `${newCerts.length} certificate${newCerts.length > 1 ? 's' : ''}`, detail: newCerts.map((x) => x.name).join(' · '), use: () => { certs = cleanCerts([...certs, ...newCerts]); } });
    for (const [label, k] of [['LinkedIn', 'linkedin'], ['GitHub', 'github'], ['Website', 'website']] as const) one(label, c[k], a[k], () => { a[k] = c[k]; });
    return out;
  }
  let ticks: { row: Row; box: HTMLInputElement }[] = [];
  function review(c: CvResult): Node[] {
    ticks = rows(c).map((row) => ({ row, box: h('input', { type: 'checkbox', checked: !row.old || !!row.on }) }));
    next.textContent = 'Use these details →';
    return [
      h('h2', { id: 'ps-q', class: 'ps-q', tabIndex: -1 }, 'Here is what we found'),
      h('p', { class: 'ps-hint' }, 'Untick anything you do not want. You can change every detail later. We never copy your email, phone number or birth date.'),
      h('ul', { class: 'ps-found' }, ...ticks.map(({ row, box }) => h('li', {}, h('label', {}, box, h('span', {}, h('b', {}, row.label), h('span', {}, row.detail), row.old ? h('small', {}, `${row.on ? 'Replaces' : 'Tick to replace'}: ${row.old}`) : null))))),
    ];
  }
  function useCv() {
    ticks.forEach((t) => { if (t.box.checked) t.row.use(); });
    cv = null; intro = false; i = 0;
    if (!a.persona) a.persona = personaFor(`${a.title} ${a.headline}`, a.student);
    if (!input.published && a.name && !a.username) { a.username = suggestUsername(a.name); void freeUsername(); }
    missing = steps.filter((s) => !s.known(a));
    showAll = false; flow = missing;
    rerender(1);
  }
  /** A taken link is swapped for a free one before the member sees it. */
  async function freeUsername() {
    const want = a.username;
    if (input.published || !want || !(await input.checkUsername(want))) return;
    for (const end of [(a.country || guess).toLowerCase(), 'dev', 'builds', '2', '3'].filter(Boolean)) {
      const name = `${want.slice(0, 22)}-${end}`;
      if (await input.checkUsername(name)) continue;
      if (a.username === want) { a.username = name; swapped = want; }
      return;
    }
  }

  function celebrate(): Node[] {
    const p = preview();
    const s = strength(p);
    const per = persona(a.persona);
    next.textContent = input.published ? 'Save & update my profile' : 'Publish my profile 🚀';
    const meter = h('div', { class: 'ps-ring', style: `--v:${startScore}` }, h('b', {}, `${s.score}%`), h('small', {}, s.level));
    requestAnimationFrame(() => requestAnimationFrame(() => meter.style.setProperty('--v', String(s.score))));
    const left = s.checks.filter((c) => !c.done);
    return [
      h('div', { class: 'ps-confetti', 'aria-hidden': 'true' }, ...Array.from({ length: 18 }, (_, k) => h('i', { style: `--k:${k}` }))),
      h('h2', { id: 'ps-q', class: 'ps-q ps-center' }, `Looking great, ${a.name.split(' ')[0]}!`),
      h('div', { class: 'ps-done' },
        meter,
        h('div', { class: 'ps-mini', style: `--cover:${coverCss(a.cover)}` },
          h('div', { class: 'ps-mini-cover' }),
          h('div', { class: 'ps-mini-body' }, h('b', {}, p.name), h('span', {}, p.headline), h('small', {}, [p.city, p.openTo ? `Open to: ${p.openTo}` : ''].filter(Boolean).join(' · ')),
            h('div', { class: 'ps-mini-skills' }, ...a.skills.slice(0, 5).map((k) => h('span', {}, k)))))),
      h('ul', { class: 'ps-unlocks ps-unlocks-2' }, ...unlocks(p).map((u) => h('li', { class: u.on ? 'on' : '' }, h('span', { class: 'ps-lock', 'aria-hidden': 'true' }, u.on ? '✓' : '🔒'), h('b', {}, u.label), h('small', {}, u.why)))),
      left.length ? h('p', { class: 'ps-hint ps-center' }, `Next boost: ${left.map((c) => c.label.toLowerCase()).slice(0, 2).join(' and ')}. You can do that on the profile page.`) : null,
      per ? h('p', { class: 'ps-hint ps-center' }, 'Your next step: ', h('a', { href: per.id === 'student' || per.id === 'ai' || per.id === 'switcher' ? '/python/' : 'https://azure.msdevbuild.com/', class: 'text-accent underline' }, per.id === 'student' || per.id === 'ai' || per.id === 'switcher' ? 'Python is a great next step →' : 'Azure is a great next step →')) : null,
      h('button', { type: 'button', class: 'ps-skip ps-center', onclick: () => finish(false) }, input.published ? 'Save, I will review first' : 'Save as a private draft for now'),
    ].filter(Boolean) as Node[];
  }

  function unlocks(p: PublicProfile) {
    const s = strength(p);
    const done = (id: string) => s.checks.find((c) => c.id === id)?.done;
    return [
      { label: 'Your own link', why: `msdevbuild.com/u/${a.username || 'you'}`, on: input.published || !!a.username },
      { label: 'Recruiter-ready skills', why: '5+ skills so people find you by what you do', on: !!done('skills') },
      { label: 'A LinkedIn preview card', why: 'Headline and About fill your share card', on: !!(done('headline') && done('about')) },
      { label: 'Proof of learning', why: input.achievements.length ? 'Course results are shown automatically' : certs.length ? 'Your certificates show on your profile' : 'Pass a course exam to unlock', on: !!done('certs') },
      { label: 'All-star profile', why: s.score === 100 ? 'Every section done' : `${s.checks.filter((c) => !c.done).length} section${s.checks.filter((c) => !c.done).length === 1 ? '' : 's'} to go`, on: s.score === 100 },
    ];
  }

  function go(to: number, dir = to > i ? 1 : -1) {
    if (cv) { cv = null; rerender(-1); return; }
    if (intro) { intro = false; i = 0; rerender(1); return; }
    if (to < 0) { intro = true; rerender(-1); return; }
    i = Math.min(to, flow.length); rerender(dir);
  }

  async function advance() {
    if (next.disabled) return;
    if (cv) return useCv();
    if (intro) return go(0);
    if (i >= flow.length) return finish(true);
    const problem = await flow[i].check?.(a);
    if (problem) { msg.textContent = problem; return; }
    store(input.uid, { persona: a.persona || undefined, years: a.years, goals: a.goals, tone: a.tone });
    go(i + 1);
  }

  function finish(publish: boolean | null) {
    markSeen(input.uid);
    if (publish === null) { dlg.close(); dlg.remove(); done(null); return; }
    store(input.uid, { persona: a.persona || undefined, years: a.years, goals: a.goals, tone: a.tone, done: new Date().toISOString() });
    const p = preview();
    const nextRoles = [...roles];
    if (a.title.trim()) {
      const at = now ? nextRoles.indexOf(now) : -1;
      if (at >= 0) nextRoles[at] = { ...now!, role: a.title.trim(), org: a.org.trim() };
      else nextRoles.unshift({ role: a.title.trim(), org: a.org.trim(), start: '', end: '' });
    }
    const nextSchools = [...schools];
    if (a.school.trim()) {
      if (nextSchools[0]) nextSchools[0] = { ...nextSchools[0], school: a.school.trim(), degree: a.degree.trim() };
      else nextSchools.unshift({ school: a.school.trim(), degree: a.degree.trim() });
    }
    dlg.close(); dlg.remove();
    done({
      fields: { name: a.name.trim(), headline: p.headline, bio: p.bio, city: a.city, country: a.country, openTo: p.openTo ?? '', linkedin: a.linkedin, github: a.github, website: a.website, cover: a.cover, username: a.username },
      roles: nextRoles, schools: nextSchools, skills: a.skills, showPhoto: a.showPhoto, publish,
      answers: cleanExtra({ qa: a.extra }).qa, certs,
    });
  }

  // Closing the file picker without a file also sends "cancel", from the file input.
  dlg.addEventListener('cancel', (e) => { if (e.target !== dlg) return; e.preventDefault(); finish(null); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !(e.target instanceof HTMLTextAreaElement) && !(e.target instanceof HTMLButtonElement) && !(e.target as Element).closest('summary, input[type=file]')) { e.preventDefault(); void advance(); }
  });
  rerender();
  void freeUsername();
  dlg.showModal();
  next.focus();
}
