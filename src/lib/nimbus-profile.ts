/**
 * Ask Nimbus on a member profile: answers about that person, from their published profile only.
 * No AI service. If the profile does not hold the answer, Nimbus says so and never guesses.
 *
 *   visitor   third person, the way a recruiter asks
 *   owner     second person coaching: what to finish next, what is missing
 */
import type { PublicProfile } from './public-profile';
import { badges, earnedBadges } from './badges';
import { memberProgress, type TrackProgress } from './member-progress';
import { parseExtra, shownAnswers } from './nimbus-extra';
import { VERIFIED_HOW, VERIFIED_MEANS, verifiedBy, verifiedNext } from './verified';
import { certState, parseCerts, providerName } from './certifications';
import { parseProjects } from './projects';
import { AZURE, achievementPct, careerYears, duration, parseAchievements, parseRoles, parseSchools, parseSkills, place, range, shortLinks, skillProofs, strength, summarySentence, trackedLinkedIn } from './pro';

export interface Reply { text: string; list?: string[]; links?: { label: string; href: string; sub?: string }[]; chips?: string[] }
export interface Ctx { owner: boolean; countryName: (c: string) => string }

export const firstNameOf = (p: PublicProfile) => p.name.trim().split(/\s+/)[0] || p.name;
const join = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0] ?? '');
const s = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;
const lower = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);

const liveCerts = (p: PublicProfile) => parseCerts(p.certifications).filter((x) => certState(x) !== 'expired');
/** Everything on the profile that can show a skill, as plain text. */
const evidence = (p: PublicProfile) => [p.skills, p.headline, p.bio, ...parseRoles(p.experience).flatMap((r) => [r.role, r.summary]), ...parseAchievements(p.achievements).map((a) => a.title), ...liveCerts(p).map((x) => x.name), ...parseProjects(p.projects).flatMap((x) => [x.name, x.category, x.summary, x.tech])].filter(Boolean).join(' \n ').toLowerCase();
const has = (text: string, term: string) => new RegExp(`(^|[^a-z0-9])${term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`).test(text);

/* ---------------------------------------------------------------- role fit */

const ROLES: [RegExp, string, [string, RegExp][]][] = [
  [/\b(ai|ml|machine learning|genai|llm)\b/, 'an Azure AI role', [['Python or C#', /\bpython\b|c#/], ['Generative AI models', /openai|\bllms?\b|\bgpt|generative/], ['RAG or search', /\brag\b|vector|ai search|retrieval/], ['AI agents', /\bagents?\b|foundry|semantic kernel|langchain/], ['Azure', /\bazure\b/]]],
  [/\b(data|analyst|analytics|bi)\b/, 'a data role', [['SQL', /\bsql\b|postgres|mysql/], ['Python or R', /\bpython\b|\br\b/], ['Data pipelines', /\betl\b|pipeline|data engineering|databricks|fabric|spark/], ['Reporting', /power bi|tableau|dashboard|analytics|analyst/], ['A cloud platform', /\bazure\b|\baws\b|\bgcp\b|google cloud/]]],
  [/\b(cloud|devops|platform|sre|infrastructure|administrator)\b/, 'a cloud or DevOps role', [['A cloud platform', /\bazure\b|\baws\b|\bgcp\b|google cloud/], ['Infrastructure as code', /terraform|bicep|\barm\b|pulumi/], ['Containers', /docker|kubernetes|\baks\b/], ['CI/CD', /ci\/cd|devops|github actions|jenkins|gitlab/], ['Networking or security', /network|security|entra/]]],
  [/\b(mobile|flutter|maui|android|ios)\b/, 'a mobile role', [['A mobile framework', /maui|flutter|react native|xamarin|swift|kotlin/], ['APIs', /\bapis?\b|rest|graphql/], ['Data storage', /\bsql|sqlite|firebase|database/], ['CI/CD', /ci\/cd|devops|github actions/]]],
  [/\b(architect|architecture)\b/, 'an architect role', [['System design', /system design|architect/], ['A cloud platform', /\bazure\b|\baws\b|\bgcp\b/], ['Databases', /\bsql\b|cosmos|mongo|postgres|database/], ['Security', /security|entra/], ['Infrastructure as code', /terraform|bicep/]]],
  [/\b(front ?end|react|angular|web)\b/, 'a front-end role', [['JavaScript or TypeScript', /javascript|typescript/], ['A UI framework', /react|angular|vue|blazor|svelte/], ['HTML and CSS', /html|css|tailwind/], ['Source control', /\bgit\b|github/]]],
  [/\b(back ?end|\.net|software|developer|engineer|full ?stack)\b/, 'a software developer role', [['A main language', /c#|\bjava\b|\bpython\b|typescript|javascript|\bgo(lang)?\b|rust|php/], ['A framework', /\.net|spring|django|flask|fastapi|node|react|angular|express/], ['Databases', /\bsql\b|mongo|postgres|cosmos|mysql|database/], ['Cloud or containers', /\bazure\b|\baws\b|docker|kubernetes/], ['Source control', /\bgit\b|github|gitlab/]]],
];

function roleFit(p: PublicProfile, q: string, first: string): Reply {
  const r = ROLES.find(([re]) => re.test(q));
  if (!r) return { text: `Which role? I compare it with what ${first}'s profile shows.`, chips: [`Is ${first} a fit for an Azure AI role?`, `Is ${first} a fit for a data role?`, `Is ${first} a fit for a cloud role?`] };
  const [, label, needs] = r;
  const text = evidence(p);
  const yes = needs.filter(([, re]) => re.test(text)).map(([n]) => n);
  const no = needs.filter(([, re]) => !re.test(text)).map(([n]) => n);
  const lead = yes.length === needs.length ? 'Strong match on paper' : yes.length * 2 >= needs.length ? 'Good match on paper' : yes.length ? 'Partial match on paper' : 'Not much to go on';
  return {
    text: `${lead}: ${first}'s profile shows ${yes.length} of the ${needs.length} areas I check for ${label}.`,
    list: [...yes.map((n) => `✅ ${n}`), ...no.map((n) => `⬜ ${n}: not on the profile`), 'This compares profile text only. Ask about the gaps in an interview.'],
    links: contactLinks(p), chips: [`Summarise ${first} in 3 lines`, `What has ${first} achieved on MSDEVBUILD?`],
  };
}

/* ---------------------------------------------------------------- what next */

/** Microsoft exams with a live MSDEVBUILD course. `when`: the profile shows the background the exam expects. */
const EXAMS: { code: string; name: string; when: (t: string) => boolean; why: string }[] = [
  { code: 'AI-103', name: 'Azure AI Apps and Agents Developer', when: (t) => /openai|\brag\b|\bagents?\b|foundry|generative|\bllm/.test(t) && /\bpython\b|c#/.test(t), why: 'generative AI and coding skills' },
  { code: 'AI-300', name: 'Machine Learning Operations Engineer', when: (t) => /machine learning|mlops|data scien/.test(t), why: 'machine learning background' },
  { code: 'AZ-104', name: 'Azure Administrator', when: (t) => /\bazure\b/.test(t) && /terraform|bicep|network|kubernetes|cloud admin|devops|infrastructure/.test(t), why: 'Azure and infrastructure skills' },
  { code: 'GH-300', name: 'GitHub Copilot', when: (t) => /copilot/.test(t), why: 'GitHub Copilot experience' },
  { code: 'AZ-900', name: 'Azure Fundamentals', when: (t) => /azure|cloud|aws/.test(t), why: 'cloud interest' },
  { code: 'AI-901', name: 'Azure AI Fundamentals', when: (t) => /\bai\b|openai|machine learning/.test(t), why: 'AI interest' },
  { code: 'AZ-900', name: 'Azure Fundamentals', when: () => true, why: 'a first step into Azure' },
];
export function matchingExams(p: PublicProfile) {
  const text = evidence(p);
  const done = new Set(parseAchievements(p.achievements).filter((a) => a.kind !== 'learning').map((a) => a.code));
  for (const x of liveCerts(p)) for (const e of EXAMS) if (has(x.name.toLowerCase(), e.code) || x.name.toLowerCase().includes(e.name.toLowerCase())) done.add(e.code);
  const out: (typeof EXAMS)[number][] = [];
  for (const e of EXAMS) if (!done.has(e.code) && !out.some((x) => x.code === e.code) && e.when(text)) out.push(e);
  return out.slice(0, 2);
}
/** The started track with the fewest lessons left. */
export const closestTrack = (p: PublicProfile): TrackProgress | undefined =>
  memberProgress(p).tracks.filter((t) => t.completed < t.total).sort((a, b) => (a.total - a.completed) - (b.total - b.completed))[0];

/** The locked badge that needs the least work, with how far away it is. */
export function nearestBadge(p: PublicProfile): { label: string; todo: string } | null {
  const locked = new Map(badges(p).filter((b) => !b.earned).map((b) => [b.id, b]));
  const t = closestTrack(p);
  const skills = parseSkills(p.skills).length;
  const open = strength(p).checks.filter((c) => !c.done).length;
  const all: [string, number, string][] = [];
  if (t) all.push(['finisher', t.total - t.completed, `finish ${s(t.total - t.completed, 'lesson')} in ${t.code}`]);
  all.push(['versatile', 8 - skills, `add ${s(8 - skills, 'skill')} to the profile`], ['allstar', open, `complete ${s(open, 'profile section')}`]);
  const best = all.filter(([id, n]) => locked.has(id) && n > 0).sort((a, b) => a[1] - b[1])[0];
  if (best) return { label: locked.get(best[0])!.label, todo: best[2] };
  const b = [...locked.values()][0];
  return b ? { label: b.label, todo: lower(b.how) } : null;
}

function next(p: PublicProfile, owner: boolean, first: string): Reply {
  const t = closestTrack(p);
  const b = nearestBadge(p);
  const exams = matchingExams(p);
  const ai = /openai|\brag\b|\bagents?\b|\bai\b/.test(evidence(p));
  const started = new Set(memberProgress(p).tracks.map((x) => x.id));
  const fresh = ai && !started.has('ai-shopping-agent') ? { label: 'AI shopping agent system design', href: '/system-design/ai-shopping-agent/' } : !started.has('py-101') ? { label: 'Python Core', href: '/python/py-101/' } : { label: 'All courses', href: '/courses/' };
  return {
    text: owner ? 'Here is what I would do next:' : `Based on this profile, good next steps for ${first}:`,
    list: [
      t ? `Track: ${t.code} ${t.title}, ${s(t.total - t.completed, 'lesson')} left (${t.pct}% done)` : `Track: ${fresh.label}`,
      ...(b ? [`Nearest badge: ${b.label}. To earn it, ${b.todo}`] : []),
      ...exams.map((e) => `Microsoft exam: ${e.code} ${e.name}, because of ${owner ? 'your' : 'their'} ${e.why}`.replace('because of their a first', 'as a first').replace('because of your a first', 'as a first')),
    ],
    links: [t ? { label: `Open ${t.code}`, href: t.url } : fresh, ...exams.slice(0, 1).map((e) => ({ label: `Free ${e.code} practice`, href: `${AZURE}/${e.code.toLowerCase()}/` }))],
    chips: chipsFor(p, owner).slice(0, 2),
  };
}

/* ---------------------------------------------------------------- shared */

const contactLinks = (p: PublicProfile) => shortLinks(p).map((l) => ({ label: l.label === 'LinkedIn' ? `Message ${firstNameOf(p)} on LinkedIn` : l.label, href: l.label === 'LinkedIn' ? trackedLinkedIn(l.href, p.username) : l.href, sub: l.text }));

export function chipsFor(p: PublicProfile, owner: boolean): string[] {
  const f = firstNameOf(p);
  if (owner) return ['What should I learn next?', 'What is missing on my profile?', 'How do I look to a recruiter?', 'Which badge is closest?'];
  return [`Summarise ${f} in 3 lines`, `Is ${f} a fit for an Azure AI role?`, ...(parseProjects(p.projects).length ? [`What has ${f} built?`] : []), ...(parseCerts(p.certifications).length ? [`Which certifications does ${f} hold?`] : []), `What has ${f} achieved on MSDEVBUILD?`,
    closestTrack(p) ? `Which track is ${f} closest to completing?` : `How do I contact ${f}?`, `What should ${f} learn next?`,
    ...shownAnswers(p.nimbus).slice(0, 2).map((x) => x.q)];
}
export function opening(p: PublicProfile, owner: boolean): Reply {
  if (!owner) return { text: `Ask me about ${firstNameOf(p)}'s skills, progress and experience.`, chips: chipsFor(p, false) };
  const t = closestTrack(p);
  const b = nearestBadge(p);
  return {
    text: t ? `You're ${t.pct}% through ${t.title}. Finish ${s(t.total - t.completed, 'lesson')} to complete it.` : b ? `Your next badge is ${b.label}: ${b.todo}.` : 'Your profile is in great shape. Share it.',
    links: t ? [{ label: `Continue ${t.code}`, href: t.url }] : [], chips: chipsFor(p, true),
  };
}

function summary(p: PublicProfile, c: Ctx): Reply {
  const roles = parseRoles(p.experience);
  const years = careerYears(roles);
  const earned = earnedBadges(p);
  const prog = memberProgress(p);
  const h = parseExtra(p.nimbus);
  const lines = [
    summarySentence(p, c.countryName),
    [years && `${s(years, 'year')} of experience${roles.length > 1 ? ` across ${roles.length} roles` : ''}`, earned.length && `${s(earned.length, 'MSDEVBUILD badge')}`, prog.tracks.length && `${s(prog.tracks.length, 'learning track')} started`].filter(Boolean).join(', '),
    p.openTo ? `Open to ${p.openTo}` : h.proud ? `Proud of: ${h.proud}` : '',
  ].filter(Boolean).map((x) => `${x.charAt(0).toUpperCase()}${x.slice(1).replace(/\.$/, '')}.`);
  const f = firstNameOf(p);
  return { text: `${f} in short:`, list: lines, links: contactLinks(p), chips: [`Is ${f} a fit for an Azure AI role?`, `What has ${f} achieved on MSDEVBUILD?`] };
}

const STOP = new Set('a an the is are do does did to of in on for and or how what where who can with about it this that be you your i my me'.split(' '));
const words = (x: string) => x.toLowerCase().replace(/[^\p{L}\p{N}+#. ]/gu, ' ').split(/\s+/).map((w) => w.replace(/^\.+|\.+$/g, '')).filter((w) => w.length > 1 && !STOP.has(w));

/** The answer, or null when the question is not about this person (the site-wide guide answers then). */
export function askProfile(p: PublicProfile, raw: string, c: Ctx): Reply | null {
  const q = raw.toLowerCase().replace(/[’]/g, "'").trim();
  const first = firstNameOf(p);
  const f = first.toLowerCase();
  const { owner } = c;
  const about = has(q, f) || /\b(he|she|they|his|her|hers|their|him|them|this person|this candidate|the candidate|this profile)\b/.test(q) || (owner && /\b(i|my|me)\b/.test(q));
  const site = /\b(msdevbuild|course|lesson|article|blog|what is|how to)\b/.test(q) && !about;
  const named = parseProjects(p.projects).some((x) => has(q, x.name));
  const near = about || named || (!site && q.split(/\s+/).length <= 5);
  const h = parseExtra(p.nimbus);
  const roles = parseRoles(p.experience);
  const skills = parseSkills(p.skills);
  const who = owner ? 'You' : first;
  const whose = owner ? 'your' : `${first}'s`;
  const missing = (what: string, section: string): Reply => owner
    ? { text: `You have not added ${what} yet. Recruiters ask about it.`, links: [{ label: 'Add it to my profile', href: `/profile/#${section}` }] }
    : { text: `${first}'s profile does not say. I only answer from what ${first} published.`, links: contactLinks(p), chips: chipsFor(p, false).slice(0, 3) };

  // The member's own answers come first: most of their question has to be in this one, or the other way round.
  const ws = words(q).filter((w) => w !== f && w !== `${f}'s`);
  const own = h.qa.map((x) => { const k = words(x.q).filter((w) => w !== f); const n = k.filter((w) => ws.includes(w)).length; return { x, n: Math.min(n / Math.max(1, k.length), n / Math.max(1, ws.length)) }; }).sort((a, b) => b.n - a.n)[0];
  if (own && own.n >= 0.6) return { text: own.x.a, chips: chipsFor(p, owner).filter((x) => x !== own.x.q).slice(0, 3) };

  if (owner) {
    if (/missing|improve|stronger|strength|complete my profile/.test(q)) {
      const st = strength(p);
      const todo = st.checks.filter((x) => !x.done);
      const extra = h.qa.length ? [] : ['Add your own answers, so I can use your words with visitors'];
      if (!parseProjects(p.projects).length) extra.unshift('Add a project you built');
      const list = [...todo.map((x) => x.label), ...extra];
      return list.length ? { text: `Your profile is ${st.score}% complete. Still to do:`, list, links: [{ label: 'Edit my profile', href: `/profile/#${todo[0]?.section ?? 'answers'}` }] } : { text: 'Nothing is missing. Every section is complete.' };
    }
    if (/recruiter|summar|how do i look/.test(q)) { const r = summary(p, c); return { ...r, text: 'This is what I tell a recruiter:', links: [{ label: 'Add your own answers', href: '/profile/#answers' }], chips: chipsFor(p, true).slice(0, 2) }; }
  }
  if (!near) return null;

  if (!/\bprojects?\b/.test(q) && /summar|in (3|three) lines|tell me about|who is|introduce|why (should|hire)|strength/.test(q)) return summary(p, c);
  if (/\b(fit|suitable|match|good for|hire for|right for)\b/.test(q)) return roleFit(p, q, first);
  if (/closest|almost|nearest|nearly/.test(q) && !/badge/.test(q)) {
    const t = closestTrack(p);
    if (!t) return { text: memberProgress(p).tracks.length ? `${who} finished every track ${owner ? 'you' : 'they'} started.` : `${who} ${owner ? 'have' : 'has'} not started a track yet.`, chips: chipsFor(p, owner).slice(0, 2) };
    return { text: `${t.code} ${t.title}: ${t.completed} of ${t.total} lessons done (${t.pct}%), ${s(t.total - t.completed, 'lesson')} to go.`, links: [{ label: `Open ${t.code}`, href: t.url }], chips: [owner ? 'What should I learn next?' : `What should ${first} learn next?`] };
  }
  if (/closest|nearest|next/.test(q) && /badge/.test(q)) { const b = nearestBadge(p); return b ? { text: `${b.label}. To earn it, ${b.todo}.` } : { text: `${who} earned every badge.` }; }
  if (/learn next|study next|next step|recommend|should .*(learn|study)|what next/.test(q)) return next(p, owner, first);
  if (/\bprojects?\b|portfolio|case stud|\b(built|build|builds|shipped)\b/.test(q)) {
    const all = parseProjects(p.projects);
    if (!all.length) return missing('a project', 'projects');
    const one = all.find((x) => has(q, x.name));
    const pick = one ? [one] : all;
    return {
      text: one ? `${one.name}: ${one.summary || one.category || 'no description on the profile.'}` : `${who} ${owner ? 'feature' : 'features'} ${s(all.length, 'project')}:`,
      list: one ? (one.tech ? [`Built with: ${one.tech}`] : []) : all.map((x) => `${x.name}${x.summary ? `: ${x.summary}` : ''}`),
      links: pick.flatMap((x) => (x.url || x.repo ? [{ label: one ? 'Open project' : x.name, href: x.url || x.repo }] : [])).slice(0, 3), chips: chipsFor(p, owner).slice(0, 2),
    };
  }
  const certs = parseCerts(p.certifications);
  if (certs.length && /certif|credential|licen[cs]e/.test(q) && !/msdevbuild|badge/.test(q)) {
    const byProvider = certs.filter((x) => has(q, providerName(x)));
    const named = certs.filter((x) => words(x.name).some((w) => /\d/.test(w) && has(q, w)));
    const pick = named.length ? named : byProvider.length ? byProvider : certs;
    const state = { expired: ', expired', soon: ', expires soon', ok: '' };
    const own = parseAchievements(p.achievements).filter((a) => a.kind === 'cert').length;
    return {
      text: pick === certs ? `${who} ${owner ? 'list' : 'lists'} ${s(certs.length, 'certification')}:` : `${who} ${owner ? 'list' : 'lists'}:`,
      list: [...pick.slice(0, 8).map((x) => `${x.name} (${providerName(x)}${state[certState(x)]})`), ...(pick.length > 8 ? [`and ${pick.length - 8} more on the profile`] : []),
        ...(own && pick === certs ? [`Plus ${s(own, 'MSDEVBUILD course certificate')}`] : []), `Added by ${owner ? 'you' : first}. Open a link to check it with the issuer.`],
      links: pick.filter((x) => x.url && certState(x) !== 'expired').slice(0, 3).map((x) => ({ label: x.name, href: x.url })), chips: chipsFor(p, owner).slice(0, 2),
    };
  }
  if (/\bverif(y|ied|ication)\b/.test(q)) {
    const why = verifiedBy(p);
    const step = verifiedNext(p);
    return {
      text: why.length ? `${who} ${owner ? 'are' : 'is'} verified by MSDEVBUILD results:` : `${who} ${owner ? 'are' : 'is'} not verified yet. The tick appears by itself after one of these:`,
      list: [...(why.length ? why.slice(0, 5) : VERIFIED_HOW), VERIFIED_MEANS],
      links: [...(owner && !why.length ? [{ label: step.text, href: step.href }] : []), { label: 'How to get verified', href: '/u/#verified' }], chips: chipsFor(p, owner).slice(0, 2),
    };
  }
  if (/achiev|badge|award|certif|credential|exam|passed/.test(q)) {
    const creds = parseAchievements(p.achievements).filter((a) => a.kind !== 'learning');
    const earned = earnedBadges(p);
    if (!creds.length && !earned.length) return { text: `${who} ${owner ? 'have' : 'has'} not earned an MSDEVBUILD badge or certificate yet.`, chips: chipsFor(p, owner).slice(0, 2) };
    return {
      text: `${who} earned ${[creds.length && s(creds.length, 'credential'), earned.length && s(earned.length, 'badge')].filter(Boolean).join(' and ')} on MSDEVBUILD:`,
      list: [...creds.slice(0, 5).map((a) => `${a.title}${achievementPct(a) !== null ? ` (${achievementPct(a)}%)` : ''}`), ...(earned.length ? [`Badges: ${earned.map((b) => b.label).join(', ')}`] : []), 'These are MSDEVBUILD results, not vendor certifications.'],
      links: creds.filter((a) => a.kind === 'cert' && a.url).slice(0, 2).map((a) => ({ label: `Verify ${a.code}`, href: a.url })), chips: chipsFor(p, owner).slice(0, 2),
    };
  }
  if (/progress|track|learning|studying/.test(q)) {
    const g = memberProgress(p);
    return g.tracks.length ? { text: `${whose.charAt(0).toUpperCase()}${whose.slice(1)} learning on MSDEVBUILD: ${g.overall}% of started tracks, level ${g.level.n} (${g.level.name}).`, list: g.tracks.slice(0, 6).map((t) => `${t.code} ${t.title}: ${t.completed} of ${t.total} lessons (${t.pct}%)`) } : { text: `${who} ${owner ? 'have' : 'has'} not started a learning track yet.` };
  }
  // Terms are between the member and the recruiter: only the member's own answers (above) cover them.
  if (/notice|when can|start date|join(ing)?\b|available from|remote|hybrid|on-?site|work mode|office|relocat|move to|visa|sponsor|salary|\bctc\b|pay\b|compensation|\brate\b/.test(q)) return missing('that', 'answers');
  if (/proud|best work|biggest/.test(q)) return h.proud ? { text: h.proud } : missing('your proudest work', 'answers');
  if (/contact|reach|message|email|phone|linkedin|connect|get in touch/.test(q)) { const l = contactLinks(p); return l.length ? { text: `You can reach ${owner ? 'you' : first} here. Email addresses are never shown on MSDEVBUILD.`, links: l } : missing('a contact link', 'links'); }
  if (/open to|available|availability|looking for|hire|hiring|freelance/.test(q)) return p.openTo ? { text: `${who} ${owner ? 'are' : 'is'} open to: ${p.openTo}.`, links: contactLinks(p) } : missing('what you are open to', 'intro');
  const know = q.match(/\b(?:know|knows|experience (?:with|in)|worked (?:with|on)|familiar with|good at|skilled in|uses?)\s+(.{2,40}?)\s*\??$/)?.[1]?.replace(/^(?:any|the)\s+/, '');
  if (know && !/^(experience|skills?)$/.test(know)) {
    const inRole = roles.find((r) => has(`${r.role} ${r.summary ?? ''}`.toLowerCase(), know));
    const listed = skills.find((x) => has(x.toLowerCase(), know));
    const proof = skillProofs(listed ? [listed] : [], parseAchievements(p.achievements)).find((x) => x.passed);
    const used = parseProjects(p.projects).find((x) => has(`${x.name} ${x.summary} ${x.tech}`.toLowerCase(), know));
    if (listed || inRole) return { text: `Yes. ${[listed && `${listed} is in ${whose} skills`, inRole && `${listed ? 'it ' : `${know} `}comes up in the ${inRole.role} role${inRole.org ? ` at ${inRole.org}` : ''}`].filter(Boolean).join(', and ')}.${proof ? ` ${proof.text} on MSDEVBUILD.` : ''}${used ? ` Used in the project ${used.name}.` : ''}`, links: proof?.url ? [{ label: 'See the result', href: proof.url }] : undefined };
    if (has(evidence(p), know)) return { text: `${whose.charAt(0).toUpperCase()}${whose.slice(1)} profile mentions ${know}.` };
    return { text: `${know.charAt(0).toUpperCase()}${know.slice(1)} is not on ${whose} profile. That does not mean ${owner ? 'you' : 'they'} cannot use it.`, links: owner ? [{ label: 'Add a skill', href: '/profile/#skills' }] : contactLinks(p) };
  }
  if (/skill|stack|technolog|tools|good at/.test(q)) return skills.length ? { text: `${whose.charAt(0).toUpperCase()}${whose.slice(1)} skills: ${join(skills)}.`, chips: owner ? undefined : [`Is ${first} a fit for an Azure AI role?`] } : missing('skills', 'skills');
  if (/experience|work|job|role|company|career|employ|background|years/.test(q)) return roles.length ? { text: `${careerYears(roles) ? `${s(careerYears(roles), 'year')} of experience. ` : ''}Roles on the profile:`, list: roles.map((r) => `${r.role}${r.org ? ` at ${r.org}` : ''}${r.start ? ` (${range(r.start, r.end)}${duration(r.start, r.end) ? `, ${duration(r.start, r.end)}` : ''})` : ''}`) } : missing('experience', 'experience');
  if (/educat|degree|universit|college|school|study|studied/.test(q)) { const e = parseSchools(p.education); return e.length ? { text: 'Education:', list: e.map((x) => [x.school, x.degree].filter(Boolean).join(': ')) } : missing('education', 'education'); }
  if (/where|location|based|city|country|live/.test(q)) { const w = place(p, c.countryName); return w ? { text: `${who} ${owner ? 'are' : 'is'} based in ${w}.` } : missing('a location', 'intro'); }
  return about && !/\b(my profile|edit|sign|account)\b/.test(q) ? missing('that', 'answers') : null;
}
