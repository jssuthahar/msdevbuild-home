/**
 * The public profile page (/u/{username}) as HTML: an editorial, Swiss-style layout.
 *
 *   Hero        name, headline, short bio, availability, place, links, photo, QR,
 *               Download CV (print to PDF) and Share
 *   Figures     years, certifications, badges, skills (only the ones above zero)
 *   01…         numbered sections: Overview, Expertise, Experience, Credentials,
 *               Learning, Education, Questions. A section with no data is left out for
 *               visitors and shown as a prompt to the owner, so numbering stays tight.
 *   Footer      links, share, QR, MSDEVBUILD and "Create your professional profile"
 *
 * Every value comes from the profile (publicProfiles) and academy results; nothing about a
 * particular person is written here. Static HTML first (search engines, no-JS, print);
 * pro-client.ts adds motion, sharing and the card download.
 */
import type { PublicProfile } from './public-profile';
import {
  esc, httpsOnly, duration, range, fmtMonth, coverCss, COVERS, academyName, achievementPct, careerYears,
  parseRoles, parseSchools, parseSkills, parseAchievements, place, profileQa, skillsFromAchievements, type RenderOpts, type Achievement,
} from './pro';
import { badges as allBadges, medalSvg } from './badges';
import { cardSvg, vcard, profileUrl, qrPath } from './visiting-card';

/* ------------------------------------------------------------ skills by category */

const CATS = [
  ['lang', 'Languages'], ['fw', 'Frameworks'], ['cloud', 'Cloud & infrastructure'], ['data', 'Data & databases'],
  ['ai', 'AI'], ['tools', 'Tools & platforms'], ['pro', 'Professional'],
] as const;
type Cat = (typeof CATS)[number][0];
const KNOWN: Record<string, Cat> = Object.fromEntries(([
  ['lang', 'c#,python,typescript,javascript,java,go,golang,rust,sql,kotlin,swift,dart,powershell,bash,c++,c,php,ruby,f#,html,css,scala,r'],
  ['fw', '.net,.net maui,asp.net,asp.net core,blazor,flutter,react,react native,angular,vue,next.js,node.js,django,flask,fastapi,spring,spring boot,xamarin,svelte,astro,tailwind,entity framework,wpf,winui,express'],
  ['cloud', 'microsoft azure,azure,aws,gcp,google cloud,kubernetes,docker,terraform,bicep,azure bicep,serverless,cloud administration,azure development,networking,microsoft entra id,entra id,azure functions,aks,linux'],
  ['data', 'sql server,azure sql,postgresql,mysql,mongodb,cosmos db,azure cosmos db,redis,power bi,data engineering,databricks,fabric,microsoft fabric,snowflake,elasticsearch,sqlite'],
  ['ai', 'azure openai,openai,rag,ai agents,microsoft foundry,azure ai foundry,azure ai,machine learning,llm,llms,prompt engineering,semantic kernel,langchain,copilot studio,computer vision,nlp'],
  ['tools', 'git,github,github actions,github copilot,azure devops,jira,vs code,visual studio,figma,postman,ci/cd,jenkins,gitlab'],
] as [Cat, string][]).flatMap(([c, list]) => list.split(',').map((s) => [s, c])));
export function skillCategory(skill: string): Cat {
  const k = skill.toLowerCase().trim();
  if (KNOWN[k]) return KNOWN[k];
  if (/\b(ai|openai|llm|gpt|agent|ml|machine learning|copilot studio|foundry)\b/.test(k)) return 'ai';
  if (/(sql|database|\bdb\b|cosmos|mongo|postgres|redis|data)/.test(k)) return 'data';
  if (/(azure|aws|cloud|kubernetes|docker|terraform|bicep|serverless)/.test(k)) return 'cloud';
  if (/(git|devops|ci\/cd|jira|studio|linux)/.test(k)) return 'tools';
  if (/(\.net|react|angular|vue|flutter|maui|django|spring|node)/.test(k)) return 'fw';
  return 'pro';
}

/* ------------------------------------------------------------ small parts */

const enc = encodeURIComponent;
const edit = (o: RenderOpts, section: string) => (o.owner ? `<a class="pf-edit" href="/profile/#${section}">Edit</a>` : '');
const monogram = (s: string) => esc((s.trim().charAt(0) || '?').toUpperCase());
/** Letters as spans for the name's jump-in (CSS --c = running letter index). */
const letters = (s: string, from = 0) => [...s].map((ch, i) => `<span class="pf-ch" style="--c:${from + i}">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
const hue = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const day = (d: string) => new Date(`${d.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const LINKS = [['linkedin', 'LinkedIn'], ['github', 'GitHub'], ['website', 'Website']] as const;

function qrSvg(url: string, size: number) {
  const q = qrPath(url);
  return `<svg viewBox="0 0 ${q.size} ${q.size}" width="${size}" height="${size}" role="img" aria-label="QR code for this profile"><rect width="100%" height="100%" fill="#fff"/><path d="${q.d}" fill="#0b1220" shape-rendering="crispEdges"/></svg>`;
}

/** Skills a role used: the person's skills that its description mentions. */
function roleTech(summary: string | undefined, skills: string[]) {
  if (!summary) return [];
  const t = summary.toLowerCase();
  return skills.filter((s) => { const k = s.toLowerCase(); return k.length > 1 && new RegExp(`(^|[^a-z0-9])${k.replace(/[.*+?^${}()|[\]\\#]/g, '\\$&')}($|[^a-z0-9])`).test(t); });
}

/* ------------------------------------------------------------ page */

export function profileHtml(p: PublicProfile, o: RenderOpts): string {
  const roles = parseRoles(p.experience);
  const schools = parseSchools(p.education);
  const skills = parseSkills(p.skills);
  const ach = parseAchievements(p.achievements);
  const cur = roles.find((r) => !r.end);
  const where = place(p, o.countryName);
  const url = profileUrl(p);
  const first = p.name.split(' ')[0] || p.name;
  const links = LINKS.map(([k, label]) => ({ label, href: httpsOnly(p[k]) })).filter((l) => l.href);
  const photo = httpsOnly(p.photo);
  const proven = new Set(skillsFromAchievements(ach));
  const bl = allBadges(p);
  const earned = bl.filter((b) => b.earned);
  const creds = ach.filter((a) => a.kind !== 'learning');
  const certN = ach.filter((a) => a.kind === 'cert').length;
  const years = careerYears(roles);
  const accent = (COVERS[p.cover ?? ''] ?? COVERS.azure).css.match(/#[0-9a-f]{6}/i)?.[0] ?? '#0078d4';
  const bioLead = p.bio.match(/^[\s\S]{20,240}?[.!?](?=\s|$)/)?.[0] ?? (p.bio.length <= 240 ? p.bio : '');
  const bioRest = p.bio.slice(bioLead.length).trim();
  const nameParts = p.name.trim().split(/\s+/);

  /* ---------- hero ---------- */
  const status = p.openTo ? `<p class="pf-status"><span class="pf-dot" aria-hidden="true"></span>Open to ${esc(p.openTo)}</p>` : '';
  const shareMsg = `${p.name} on MSDEVBUILD`;
  const sharePanel = `
<details class="pf-share">
  <summary class="pf-btn pf-btn-ghost">Share profile</summary>
  <div class="pf-share-panel" role="group" aria-label="Share this profile">
    <div class="pf-share-card" data-card>${cardSvg(p, o.countryName)}</div>
    <div class="pf-share-row">
      <button type="button" class="pf-chip pf-chip-strong" data-share-native data-url="${esc(url)}" data-title="${esc(shareMsg)}" hidden>Share…</button>
      <button type="button" class="pf-chip" data-card-dl="${esc(p.username)}-msdevbuild-card.png">Download card</button>
      <a class="pf-chip" href="data:text/vcard;charset=utf-8,${enc(vcard(p, o.countryName))}" download="${esc(p.username)}.vcf">Save contact</a>
      <button type="button" class="pf-chip" data-copy-link="${esc(url)}">Copy link</button>
    </div>
    <div class="pf-share-row">
      <a class="pf-chip" href="https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}" target="_blank" rel="noopener">LinkedIn</a>
      <a class="pf-chip" href="https://wa.me/?text=${enc(`${shareMsg}: ${url}`)}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="pf-chip" href="https://x.com/intent/post?text=${enc(shareMsg)}&amp;url=${enc(url)}" target="_blank" rel="noopener">X</a>
      <a class="pf-chip" href="mailto:?subject=${enc(shareMsg)}&amp;body=${enc(`Have a look at ${p.name}'s profile: ${url}`)}">Email</a>
    </div>
  </div>
</details>`;

  const hero = `
<header class="pf-hero" style="--pf-accent:${accent};--pf-cover:${coverCss(p.cover)}">
  <div class="pf-wrap pf-hero-grid">
    <div class="pf-hero-text">
      <p class="pf-kicker pf-in" style="--d:0">${esc([cur?.role, cur?.org].filter(Boolean).join(' · ') || 'Professional profile')}${o.owner ? ' <a class="pf-edit" href="/profile/#intro">Edit</a>' : ''}</p>
      <h1 class="pf-name" aria-label="${esc(p.name)}">${nameParts.length > 1 ? `<span class="pf-name-a">${letters(nameParts.slice(0, -1).join(' '))}</span> <span class="pf-name-b">${letters(nameParts.at(-1)!, nameParts.slice(0, -1).join(' ').length + 1)}</span>` : letters(p.name)}</h1>
      ${p.headline ? `<p class="pf-headline pf-in" style="--d:2">${esc(p.headline)}</p>` : ''}
      ${bioLead ? `<p class="pf-lede pf-in" style="--d:3">${esc(bioLead)}</p>` : ''}
      <div class="pf-meta pf-in" style="--d:4">
        ${status}
        ${where ? `<p class="pf-place">${p.country ? `${o.flag(p.country)} ` : ''}${esc(where)}</p>` : ''}
        ${links.length ? `<p class="pf-links">${links.map((l) => `<a href="${esc(l.href)}" rel="nofollow ugc noopener me" target="_blank">${l.label}<span aria-hidden="true"> ↗</span></a>`).join('')}</p>` : ''}
      </div>
      <div class="pf-actions pf-in" style="--d:5">
        <button type="button" class="pf-btn" data-cv>Download CV</button>
        ${sharePanel}
      </div>
    </div>
    <div class="pf-hero-art pf-bounce">
      <figure class="pf-portrait${photo ? '' : ' pf-portrait-mono'}">
        ${photo ? `<img src="${esc(photo.replace(/=s\d+(-c)?$/, '=s800-c'))}" alt="${esc(p.name)}" width="520" height="650" referrerpolicy="no-referrer" data-initial="${monogram(p.name)}" fetchpriority="high">` : `<span>${monogram(p.name)}</span>`}
        ${certN ? '<figcaption class="pf-verified"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>MSDEVBUILD certified</figcaption>' : ''}
      </figure>
      <div class="pf-qr">${qrSvg(url, 84)}<span>Scan to open<br>this profile</span></div>
    </div>
  </div>
</header>`;

  /* ---------- figures ---------- */
  const figures = ([
    [years, years === 1 ? 'Year of experience' : 'Years of experience'],
    [creds.length, creds.length === 1 ? 'Certification' : 'Certifications'],
    [earned.length, earned.length === 1 ? 'Badge earned' : 'Badges earned'],
    [skills.length, 'Skills'],
  ] as [number, string][]).filter(([n]) => n > 0);
  const figs = figures.length ? `<div class="pf-wrap"><ul class="pf-figures" aria-label="At a glance">${figures.map(([n, l]) => `<li><b data-count="${n}">${n}</b><span>${esc(l)}</span></li>`).join('')}</ul></div>` : '';

  /* ---------- sections ---------- */
  const sections: { id: string; title: string; body: string }[] = [];
  const add = (id: string, title: string, body: unknown) => { if (typeof body === 'string' && body.trim()) sections.push({ id, title, body }); };

  // Overview
  const cats = CATS.map(([c, label]) => ({ label, items: skills.filter((s) => skillCategory(s) === c) })).filter((g) => g.items.length);
  const highlights = [
    cur && `${cur.role}${cur.org ? ` at ${cur.org}` : ''}${cur.start ? `, since ${fmtMonth(cur.start)}` : ''}`,
    creds[0] && `${creds[0].title}${achievementPct(creds[0]) !== null ? ` (${achievementPct(creds[0])}%)` : ''}`,
    earned.length > 1 && `${earned.length} MSDEVBUILD badges, including ${earned.slice(0, 2).map((b) => b.label).join(' and ')}`,
    roles.length > 1 && `${roles.length} roles across ${new Set(roles.map((r) => r.org).filter(Boolean)).size || roles.length} organisations`,
  ].filter(Boolean) as string[];
  add('about', 'Overview', (p.bio || highlights.length || o.owner) && `
${bioLead ? `<blockquote class="pf-quote">${esc(bioLead)}</blockquote>` : o.owner ? '<p class="pf-empty">Add an About: what you do, and what you want to do next.</p>' : ''}
${bioRest ? `<p class="pf-body">${esc(bioRest)}</p>` : ''}
<dl class="pf-facts">
  ${years ? `<div><dt>Experience</dt><dd>${years}+ years</dd></div>` : ''}
  ${cats.length ? `<div><dt>Expertise</dt><dd>${esc(cats.slice(0, 3).map((c) => c.label).join(', '))}</dd></div>` : ''}
  ${p.openTo ? `<div><dt>Interested in</dt><dd>${esc(p.openTo)}</dd></div>` : ''}
  ${where ? `<div><dt>Based in</dt><dd>${esc(where)}</dd></div>` : ''}
</dl>
${highlights.length ? `<h3 class="pf-h3">Career highlights</h3><ol class="pf-highlights">${highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ol>` : ''}`);

  // Expertise
  add('skills', 'Expertise', (cats.length || o.owner) && (cats.length ? `
<div class="pf-skillgrid">${cats.map((g) => `<div class="pf-skillcat"><h3 class="pf-h3">${esc(g.label)}</h3><ul>${g.items.map((s) => `<li${proven.has(s) ? ' class="pf-proven" title="Backed by MSDEVBUILD academy results"' : ''}>${esc(s)}${proven.has(s) ? '<span class="pf-tick" aria-label="verified">✓</span>' : ''}</li>`).join('')}</ul></div>`).join('')}</div>
${proven.size ? '<p class="pf-note"><span class="pf-tick">✓</span> Backed by Azure Academy or Python Academy results.</p>' : ''}` : '<p class="pf-empty">Add the skills you want to be found for.</p>'));

  // Experience
  add('experience', 'Experience', (roles.length || o.owner) && (roles.length ? `<ol class="pf-timeline">${roles.map((r) => {
    const tech = roleTech(r.summary, skills);
    return `
<li class="pf-role${r.end ? '' : ' pf-role-now'}">
  <div class="pf-role-when"><span>${esc(range(r.start, r.end) || (r.end ? '' : 'Present'))}</span>${r.start ? `<small>${esc(duration(r.start, r.end))}</small>` : ''}</div>
  <div class="pf-role-mark" style="--h:${hue(r.org || r.role)}" aria-hidden="true">${monogram(r.org || r.role)}</div>
  <div class="pf-role-body">
    <h3>${esc(r.role)}${r.end ? '' : ' <span class="pf-now">Current</span>'}</h3>
    ${r.org || r.type || r.location ? `<p class="pf-role-org">${esc([r.org, r.type, r.location].filter(Boolean).join(' · '))}</p>` : ''}
    ${r.summary ? `<p class="pf-body">${esc(r.summary)}</p>` : ''}
    ${tech.length ? `<ul class="pf-tech" aria-label="Technologies">${tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
  </div>
</li>`; }).join('')}</ol>` : '<p class="pf-empty">Add your current and past roles.</p>'));

  // Credentials: certificates and passed exams, then badges.
  const credRow = (a: Achievement) => {
    const pct = achievementPct(a);
    const tier = a.kind === 'cert' ? 'gold' : 'blue';
    return `
<li class="pf-cred pf-cred-${a.kind}">
  <span class="pf-cred-medal">${medalSvg({ tier, glyph: a.code.replace(/-/g, '').slice(0, 5) }, 64)}</span>
  <div class="pf-cred-body">
    <h3>${esc(a.title)}</h3>
    <p class="pf-cred-issuer">MSDEVBUILD ${esc(academyName(a))}</p>
    <dl class="pf-cred-meta">
      ${a.date ? `<div><dt>${a.kind === 'cert' ? 'Issued' : 'Passed'}</dt><dd>${esc(day(a.date))}</dd></div>` : ''}
      ${a.id ? `<div><dt>Credential ID</dt><dd><code>${esc(a.id)}</code></dd></div>` : ''}
      ${a.detail ? `<div><dt>Result</dt><dd>${esc(a.detail.split(' · ')[0])}</dd></div>` : ''}
    </dl>
    ${a.url ? `<a class="pf-verify" href="${esc(a.url)}" target="_blank" rel="noopener">${a.kind === 'cert' ? 'Verify credential' : `View on ${academyName(a)}`} <span aria-hidden="true">↗</span></a>` : ''}
  </div>
  ${pct !== null ? `<div class="pf-score"><b>${pct}<small>%</small></b><span>score</span></div>` : ''}
</li>`;
  };
  const locked = bl.filter((b) => !b.earned);
  const badgeRow = (b: (typeof bl)[number], i: number) => `
<li class="pf-badge${b.earned ? '' : ' pf-locked'}" style="--i:${i}">${b.earned ? '' : `<a href="${esc(b.href)}" class="pf-cover-link" aria-label="How to earn ${esc(b.label)}"></a>`}
  ${medalSvg(b, 52)}<b>${esc(b.label)}</b><small>${esc(b.earned ? b.why : b.how)}</small></li>`;
  add('certifications', 'Credentials', (creds.length || earned.length || o.owner) && `
${creds.length ? `<ol class="pf-creds">${creds.map(credRow).join('')}</ol><p class="pf-note">Issued by MSDEVBUILD ${[...new Set(creds.map(academyName))].join(' and ')}. Practice and course results, not Microsoft, Python Software Foundation or other vendor certifications.</p>` : o.owner ? '<p class="pf-empty">Pass an exam or earn a certificate on Azure Academy or Python Academy and it shows here.</p>' : ''}
${earned.length || o.owner ? `<h3 class="pf-h3" id="badges">Badges${earned.length ? ` · ${earned.length}` : ''}</h3><ul class="pf-badges">${earned.map(badgeRow).join('')}${o.owner ? locked.map((b, i) => badgeRow(b, earned.length + i)).join('') : ''}</ul>${o.owner && locked.length ? '<p class="pf-note">Locked badges are only visible to you. Select one to see how to earn it.</p>' : ''}` : ''}`);

  // Learning (activity)
  const learning = ach.filter((a) => a.kind === 'learning' && !a.title.startsWith('Completed'));
  const VERB = { cert: 'Earned', mock: 'Passed', learning: 'Studied' } as const;
  const feed = [...ach].filter((a) => a.date).sort((x, y) => y.date.localeCompare(x.date)).slice(0, 5);
  add('activity', 'Learning', (learning.length || feed.length || o.owner) && (learning.length || feed.length ? `
${feed[0] ? `<p class="pf-active" data-active="${esc(feed[0].date.slice(0, 10))}"><span class="pf-dot" aria-hidden="true"></span>Last active <time datetime="${esc(feed[0].date.slice(0, 10))}" data-rel>${esc(day(feed[0].date))}</time></p>` : ''}
${learning.length ? `<ul class="pf-learning">${learning.map((a) => { const pct = achievementPct(a) ?? 0; return `
<li><a href="${esc(a.url)}" target="_blank" rel="noopener"><span class="pf-learn-code">${esc(a.code)}</span><span class="pf-learn-body"><b>${esc(a.title.replace(/^[A-Z0-9-]+:\s*/, ''))}</b><small>${esc(a.detail)} · ${esc(academyName(a))}</small><span class="pf-bar"><i style="--p:${pct}%"></i></span></span><span class="pf-learn-pct">${pct}%</span></a></li>`; }).join('')}</ul>` : ''}
${feed.length ? `<ol class="pf-feed">${feed.map((a) => `<li><time datetime="${esc(a.date.slice(0, 10))}" data-rel>${esc(day(a.date))}</time><p><b>${VERB[a.kind]}</b> ${esc(a.kind === 'learning' ? `${a.code}: ${a.detail}` : a.title.replace(/^Passed the /, ''))}</p></li>`).join('')}</ol>` : ''}` : '<p class="pf-empty">Start a lesson on Azure Academy or Python Academy and your learning shows here.</p>'));

  // Education
  add('education', 'Education', (schools.length || o.owner) && (schools.length ? `<ol class="pf-timeline pf-edu">${schools.map((e) => `
<li class="pf-role">
  <div class="pf-role-when"><span>${esc([fmtMonth(e.start), fmtMonth(e.end)].filter(Boolean).join(' – '))}</span></div>
  <div class="pf-role-mark" style="--h:${hue(e.school)}" aria-hidden="true">${monogram(e.school)}</div>
  <div class="pf-role-body"><h3>${esc(e.school)}</h3>${e.degree ? `<p class="pf-role-org">${esc(e.degree)}</p>` : ''}</div>
</li>`).join('')}</ol>` : '<p class="pf-empty">Add your school, college or university.</p>'));

  // Questions (answer engines quote these; same text as the FAQPage data)
  const qa = profileQa(p, o.countryName);
  add('answers', `About ${first}`, qa.length > 1 && `<dl class="pf-qa">${qa.map((x) => `<div><dt>${esc(x.q)}</dt><dd>${esc(x.a)}</dd></div>`).join('')}</dl>`);

  const body = sections.map((s, i) => `
<section class="pf-sec" id="${s.id}" aria-labelledby="${s.id}-h">
  <div class="pf-wrap pf-sec-grid">
    <div class="pf-sec-label"><span class="pf-num">${String(i + 1).padStart(2, '0')}</span><h2 id="${s.id}-h">${esc(s.title)}</h2>${edit(o, s.id === 'answers' ? 'intro' : s.id === 'activity' ? 'certifications' : s.id)}</div>
    <div class="pf-sec-body">${s.body}</div>
  </div>
</section>`).join('');

  /* ---------- footer ---------- */
  const footer = `
<footer class="pf-foot" style="--pf-accent:${accent}">
  <div class="pf-wrap pf-foot-grid">
    <div>
      <p class="pf-foot-name">${esc(p.name)}</p>
      ${p.headline ? `<p class="pf-foot-sub">${esc(p.headline)}</p>` : ''}
      ${links.length ? `<p class="pf-links">${links.map((l) => `<a href="${esc(l.href)}" rel="nofollow ugc noopener me" target="_blank">${l.label}<span aria-hidden="true"> ↗</span></a>`).join('')}</p>` : ''}
      <p class="pf-foot-url"><button type="button" data-copy-link="${esc(url)}">msdevbuild.com/u/${esc(p.username)} <span aria-hidden="true">⧉</span></button></p>
    </div>
    <div class="pf-foot-qr">${qrSvg(url, 112)}<span>Scan to share</span></div>
    <div class="pf-foot-cta">
      <p class="pf-foot-brand">✦ MSDEVBUILD</p>
      ${o.owner
        ? '<p>This is your public profile.</p><a class="pf-btn pf-btn-light" href="/profile/">Edit profile</a>'
        : `<p>Learn, earn verified badges and publish a profile like this one, free.</p><a class="pf-btn pf-btn-light" href="/profile/?ref=profile-${esc(p.username)}">Create your professional profile</a>`}
    </div>
  </div>
</footer>`;

  return `<article class="pf">${hero}${figs}${body}${footer}</article>`;
}

