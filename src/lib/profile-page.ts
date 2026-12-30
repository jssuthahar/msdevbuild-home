/**
 * The public profile page (/u/{username}) as HTML. Its job: impress in five seconds, then send the
 * visitor to the member's LinkedIn.
 *
 *   Hero        current role, big name, headline, bio, open to, place; Connect on LinkedIn, CV, Share;
 *               large portrait with the learning-progress frame and the QR code
 *   Stats       up to three: years, focus area, MSDEVBUILD progress
 *   01…         numbered sections: About, Experience, Projects, Skills, Achievements, Certifications,
 *               Learning, Education, Questions. A section with no data is left out for visitors and
 *               shown as a prompt to the owner, so numbering stays tight.
 *   Closing     "Let's connect" and Share, then the invitation to create a profile
 *   Bar         the contact button again, fixed at the bottom while the hero's button is off screen, up to the closing card
 *
 * Every value comes from the profile (publicProfiles) and course results; nothing about a
 * particular person is written here. Static HTML first (search engines, no-JS, print);
 * pro-client.ts adds motion, sharing and the card download.
 */
import type { PublicProfile } from './public-profile';
import {
  esc, httpsOnly, duration, range, fmtMonth, coverCss, COVERS, academyName, achievementPct, careerYears,
  parseRoles, parseSchools, parseSkills, parseAchievements, place, profileQa, shareCard, shareText, shortLinks, skillProofs, trackedLinkedIn, valueLine, type RenderOpts, type Achievement,
} from './pro';
import { badges as allBadges, medalSvg, badgePath, BADGE_AREAS, type BadgeArea } from './badges';
import { memberProgress } from './member-progress';
import { runningStreak } from './python/progress';
import { parseExtra } from './nimbus-extra';
import { VERIFIED_MEANS, verifiedBy } from './verified';
import { parseProjects, projectTech, type Project } from './projects';
import { certGroups, certState, certVerifiable, parseCerts, PROVIDERS, type Cert } from './certifications';
import { chipsFor } from './nimbus-profile';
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
const letters = (s: string, from = 0) => [...s].map((ch, i) => `<span class="pf-ch" style="--c:${from + i}">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
const hue = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const day = (d: string) => new Date(`${d.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const TICK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 1.8l2.7 2 3.3-.2 1 3.2 2.8 1.8-1.1 3.2 1.1 3.2-2.8 1.800-1 3.200-3.300-.200-2.700 2-2.700-2-3.300.200-1-3.200-2.800-1.800 1.100-3.200-1.100-3.200L5 6.800l1-3.200 3.300.200z" fill="currentColor"/><path d="M7.800 12l2.900 2.900 5.500-5.600" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LI = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9.5h3zM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.700c0-1.100 0-2.500-1.500-2.500s-1.800 1.200-1.800 2.400V19h-3V9.500h2.900v1.300c.4-.8 1.400-1.500 2.800-1.500 3 0 3.600 2 3.600 4.500z"/></svg>';

function qrSvg(url: string, size: number) {
  const q = qrPath(url);
  return `<svg viewBox="0 0 ${q.size} ${q.size}" width="${size}" height="${size}" role="img" aria-label="QR code for this profile"><rect width="100%" height="100%" fill="#fff"/><path d="${q.d}" fill="#0b1220" shape-rendering="crispEdges"/></svg>`;
}

/** A description as up to three points: its own lines, or its sentences. Nothing is dropped. */
function bullets(summary = '') {
  const s = summary.trim();
  if (!s) return [];
  const parts = (s.includes('\n') ? s.split(/\n+/) : s.split(/(?<=[a-z0-9)%+][.!?])\s+(?=[A-Z])/)).map((x) => x.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
  return parts.length > 3 ? [...parts.slice(0, 2), parts.slice(2).join(' ')] : parts;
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
  const photo = httpsOnly(p.photo);
  const proofs = skillProofs(skills, ach);
  const passed = proofs.filter((x) => x.passed);
  const proven = new Set(passed.map((x) => x.skill));
  const projects = parseProjects(p.projects);
  const bl = allBadges(p);
  const earned = bl.filter((b) => b.earned);
  const creds = ach.filter((a) => a.kind !== 'learning');
  const certN = ach.filter((a) => a.kind === 'cert').length;
  const years = careerYears(roles);
  const prog = memberProgress(p);
  const extra = parseExtra(p.nimbus);
  // The first link the member has is the main action: LinkedIn, then GitHub, then their website.
  const [contact, ...others] = shortLinks(p).map((l) => ({ ...l, href: l.label === 'LinkedIn' ? trackedLinkedIn(l.href, p.username) : l.href }));
  const onLinkedIn = contact?.label === 'LinkedIn';
  const contactLabel = onLinkedIn ? `${LI} Connect on LinkedIn` : contact?.label === 'GitHub' ? 'See my work on GitHub' : 'Visit my website';
  const contactBtn = (pos: string, cls = '') => (contact ? `<a class="pf-btn pf-btn-main${cls}" href="${esc(contact.href)}" rel="nofollow ugc noopener me" target="_blank" data-contact="${pos}">${contactLabel} <span aria-hidden="true">→</span></a>` : '');
  const nudge = onLinkedIn ? `<p class="pf-nudge"><a href="${esc(contact.href)}" rel="nofollow ugc noopener me" target="_blank" data-contact="inline">See full experience &amp; recommendations on LinkedIn <span aria-hidden="true">→</span></a></p>` : '';
  const accent = (COVERS[p.cover ?? ''] ?? COVERS.azure).css.match(/#[0-9a-f]{6}/i)?.[0] ?? '#0078d4';
  const bioLead = p.bio.match(/^[\s\S]{20,240}?[.!?](?=\s|$)/)?.[0] ?? (p.bio.length <= 240 ? p.bio : '');
  const bioRest = p.bio.slice(bioLead.length).trim();

  const nameParts = p.name.trim().split(/\s+/);

  const avatar = (px: number, lazy = true) => (photo
    ? `<img src="${esc(photo.replace(/=s\d+(-c)?$/, `=s${px * 2}-c`))}" alt="${lazy ? '' : esc(p.name)}" width="${px}" height="${px}" referrerpolicy="no-referrer" data-initial="${monogram(p.name)}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`
    : `<span aria-hidden="true">${monogram(p.name)}</span>`);

  /* ---------- hero ---------- */
  const status = p.openTo ? `<p class="pf-status"><span class="pf-dot" aria-hidden="true"></span>Open to ${esc(p.openTo)}</p>` : '';
  const shareMsg = shareText(p);
  const preview = shareCard(p, o.countryName);
  const og = `/u/${esc(p.username)}/og.png`;
  const sharePanel = `
<details class="pf-share">
  <summary class="pf-btn pf-btn-ghost">Share profile</summary>
  <div class="pf-share-panel" role="group" aria-label="Share this profile">
    <div class="pf-tabs" role="group" aria-label="Preview as" data-prev-tabs hidden><button type="button" class="pf-chip" data-prev="linkedin" aria-pressed="true">LinkedIn</button><button type="button" class="pf-chip" data-prev="whatsapp" aria-pressed="false">WhatsApp</button></div>
    <div class="pf-prev" data-preview="linkedin">
      <img src="${og}" alt="Share image: ${esc(p.name)} on MSDEVBUILD" width="1200" height="630" loading="lazy" data-og>
      <div><b>${esc(preview.title)}</b><p class="pf-prev-d">${esc(preview.description)}</p><small>www.msdevbuild.com</small></div>
    </div>
    ${o.owner ? '<p class="pf-share-note">The image is rebuilt every 6 hours, so recent changes can take a few hours to show.</p>' : ''}
    <div class="pf-share-row">
      <button type="button" class="pf-chip pf-chip-strong" data-share-native data-url="${esc(url)}" data-title="${esc(preview.title)}" data-text="${esc(shareMsg)}" hidden>Share…</button>
      <a class="pf-chip" href="${og}" download="${esc(p.username)}-msdevbuild.png" data-og-dl>Download card</a>
      <button type="button" class="pf-chip" data-copy-link="${esc(url)}">Copy link</button>
    </div>
    <div class="pf-share-row">
      <a class="pf-chip" href="https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}" target="_blank" rel="noopener">LinkedIn</a>
      <a class="pf-chip" href="https://wa.me/?text=${enc(`${shareMsg}: ${url}`)}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="pf-chip" href="https://www.facebook.com/sharer/sharer.php?u=${enc(url)}" target="_blank" rel="noopener">Facebook</a>
      <a class="pf-chip" href="https://x.com/intent/post?text=${enc(shareMsg)}&amp;url=${enc(url)}" target="_blank" rel="noopener">X</a>
      <a class="pf-chip" href="mailto:?subject=${enc(`${p.name} on MSDEVBUILD`)}&amp;body=${enc(`${shareMsg}: ${url}`)}">Email</a>
    </div>
    <div class="pf-share-qr">
      ${qrSvg(url, 96)}
      <div><b>Scan to open this profile</b><span>msdevbuild.com/u/${esc(p.username)}</span></div>
    </div>
    <div class="pf-share-row">
      <button type="button" class="pf-chip" data-card-dl="${esc(p.username)}-msdevbuild-card.png">Visiting card with QR</button>
      <a class="pf-chip" href="data:text/vcard;charset=utf-8,${enc(vcard(p, o.countryName))}" download="${esc(p.username)}.vcf">Save contact</a>
    </div>
    <div data-card hidden>${cardSvg(p, o.countryName)}</div>
  </div>
</details>`;

  const line = valueLine(p);
  const verified = verifiedBy(p);
  const hero = `
<header class="pf-hero" style="--pf-accent:${accent};--pf-cover:${coverCss(p.cover)}">
  <div class="pf-wrap pf-hero-grid">
    <div class="pf-hero-text">
      <p class="pf-kicker pf-in" style="--d:0">${esc([cur?.role, cur?.org].filter(Boolean).join(' · ') || 'MSDEVBUILD member')}${edit(o, 'intro')}</p>
      <h1 class="pf-name" aria-label="${esc(p.name)}">${nameParts.length > 1 ? `<span class="pf-name-a">${letters(nameParts.slice(0, -1).join(' '))}</span> <span class="pf-name-b">${letters(nameParts.at(-1)!, nameParts.slice(0, -1).join(' ').length + 1)}</span>` : letters(p.name)}</h1>
      ${verified.length ? `<details class="pf-ver pf-in" style="--d:1"><summary class="pf-tickline">${TICK} Verified by MSDEVBUILD results <span class="pf-ver-i">What is this?</span></summary><div><ul>${verified.slice(0, 4).map((x) => `<li>${esc(x)}</li>`).join('')}${verified.length > 4 ? `<li>and ${verified.length - 4} more</li>` : ''}</ul><p>${VERIFIED_MEANS} <a href="/u/#verified">How to get verified</a></p></div></details>` : o.owner ? '<p class="pf-tickline pf-unver pf-in" style="--d:1"><span>Not verified yet.</span> <a href="/u/#verified">See how to get verified <span aria-hidden="true">→</span></a></p>' : ''}
      ${line ? `<p class="pf-headline pf-in" style="--d:2">${esc(line)}</p>` : ''}
      ${bioLead ? `<p class="pf-lede${bioRest || extra.proud ? '' : ' pf-lede-only'} pf-in" style="--d:3">${esc(bioLead)}</p>` : ''}
      <div class="pf-meta pf-in" style="--d:4">
        ${status}
        ${where ? `<p class="pf-place">${p.country ? `${o.flag(p.country)} ` : ''}${esc(where)}</p>` : ''}
        ${others.length ? `<p class="pf-links">${others.map((l) => `<a href="${esc(l.href)}" rel="nofollow ugc noopener me" target="_blank">${l.label}<span aria-hidden="true"> ↗</span></a>`).join('')}</p>` : ''}
      </div>
      <p class="pf-print">${[...shortLinks(p).map((l) => `${l.label}: ${esc(l.href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, ''))}`), `msdevbuild.com/u/${esc(p.username)}`].join(' · ')}</p>
      <div class="pf-actions pf-in" style="--d:5">
        ${contactBtn('hero')}
        ${roles.length || schools.length ? `<button type="button" class="pf-btn${contact ? ' pf-btn-ghost' : ''}" data-cv>Download CV</button>` : ''}
        ${!contact && !roles.length && !schools.length ? `<button type="button" class="pf-btn" data-nimbus-open="Summarise ${esc(first)} in 3 lines">Ask about ${esc(first)}</button>` : ''}
        ${sharePanel}
      </div>
    </div>
    <div class="pf-hero-art pf-bounce">
      <div class="pf-frame"${prog.overall === null ? '' : ` style="--p:${prog.overall}" role="img" aria-label="${prog.overall}% of started learning tracks done"`}></div>
      <figure class="pf-portrait${photo ? '' : ' pf-portrait-mono'}">
        ${photo ? `<img src="${esc(photo.replace(/=s\d+(-c)?$/, '=s800-c'))}" alt="${esc(p.name)}" width="520" height="650" referrerpolicy="no-referrer" data-initial="${monogram(p.name)}" fetchpriority="high">` : `<span>${monogram(p.name)}</span>`}
      </figure>
      <div class="pf-qr">${qrSvg(url, 84)}<span>Scan to open<br>this profile</span></div>
    </div>
  </div>
</header>`;

  /* ---------- ask nimbus ---------- */
  const asks = chipsFor(p, false).slice(0, 4);
  const ask = `
<section class="pf-ask" aria-labelledby="ask-h">
  <div class="pf-wrap"><div class="pf-ask-card">
    <div class="pf-ask-main">
      <div class="pf-ask-top"><span class="pf-ask-bot" data-nim-bot aria-hidden="true"></span><div><h2 id="ask-h">Ask Nimbus about ${esc(first)}</h2><p>Quick answers on skills, experience and fit, taken only from this profile.</p></div></div>
      <form class="pf-ask-form" data-nim-ask><label class="sr-only" for="pf-ask-q">Your question about ${esc(first)}</label><input id="pf-ask-q" type="text" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="Does ${esc(first)} know ${esc(skills[0] ?? 'Azure')}?"><button type="submit" class="pf-btn">Ask</button></form>
      <div class="pf-ask-chips">${asks.map((q) => `<button type="button" class="pf-chip" data-nimbus-open="${esc(q)}">${esc(q)}</button>`).join('')}</div>
    </div>
    ${o.owner ? '<p class="pf-note">Nimbus can also use your own words. <a class="pf-edit" href="/profile/#answers">Add your answers</a></p>' : ''}
  </div></div>
</section>`;

  /* ---------- stats: three at most, none that make a profile look small ---------- */
  const cats = CATS.map(([c, label]) => ({ label, items: skills.filter((s) => skillCategory(s) === c) })).filter((g) => g.items.length);
  // The first skill of the area with the most skills ("Azure OpenAI" for someone with three AI skills).
  const focus = [...cats].sort((a, b) => b.items.length - a.items.length || skills.indexOf(a.items[0]) - skills.indexOf(b.items[0]))[0]?.items[0];
  const num = (n: number, plus = '') => `<b><span data-count="${n}">${n}</span>${plus}</b>`;
  const certTotal = parseCerts(p.certifications).filter((c) => certState(c) !== 'expired').length + certN;
  const stats = [
    years ? `${num(years, '+')}<span>${years === 1 ? 'Year' : 'Years'} of experience</span>` : '',
    focus ? `<b class="pf-fig-t">${esc(focus)}</b><span>Focus area</span>` : '',
    certTotal ? `${num(certTotal)}<span>${certTotal === 1 ? 'Certification' : 'Certifications'}</span>` : prog.completed ? `${num(prog.completed)}<span>MSDEVBUILD ${prog.completed === 1 ? 'course' : 'courses'}</span>` : earned.length ? `${num(earned.length)}<span>MSDEVBUILD ${earned.length === 1 ? 'badge' : 'badges'}</span>` : '',
  ].filter(Boolean);
  const figs = stats.length > 1 ? `<div class="pf-wrap"><ul class="pf-figures" aria-label="At a glance">${stats.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : '';

  /* ---------- sections ---------- */
  const sections: { id: string; title: string; body: string }[] = [];
  const add = (id: string, title: string, body: unknown) => { if (typeof body === 'string' && body.trim()) sections.push({ id, title, body }); };

  // About: only what the banner does not say already. The quote is for the printed CV, where the banner text is left out.
  add('about', 'About', (bioRest || extra.proud || o.owner) && `
${bioLead && (bioRest || extra.proud) ? `<blockquote class="pf-quote">${esc(bioLead)}</blockquote>` : ''}
${o.owner && !bioRest && !extra.proud ? `<p class="pf-empty">${p.bio ? 'Your About is in the banner above. Write a little more, or add your proudest work, and visitors see this section too.' : 'Add an About: what you do, and what you want to do next.'}</p>` : ''}
${bioRest ? `<p class="pf-body">${esc(bioRest)}</p>` : ''}
${extra.proud ? `<h3 class="pf-h3">Proudest work</h3><p class="pf-body">${esc(extra.proud)}</p>` : ''}`);

  // Experience: the three latest roles, then the earlier ones on request (opened for the printed CV).
  const timeline = (li: string[]) => {
    const cut = li.length > 4 ? 3 : li.length;
    const ol = (x: string[]) => `<ol class="pf-timeline">${x.join('')}</ol>`;
    return ol(li.slice(0, cut)) + (cut < li.length ? `<details class="pf-more pf-earlier" data-print-open><summary>Show ${li.length - cut} earlier roles</summary>${ol(li.slice(cut))}</details>` : '');
  };
  add('experience', 'Experience', (roles.length || o.owner) && (roles.length ? timeline(roles.map((r) => {
    const tech = roleTech(r.summary, skills);
    const mark = `<div class="pf-role-mark" style="--h:${hue(r.org || r.role)}" data-m="${monogram(r.org || r.role)}" aria-hidden="true"></div>`;
    const now = r.end ? '' : ' <span class="pf-now">Current</span>';
    const org = [r.org, r.type, r.location].filter(Boolean).join(' · ');
    // Only a title and a company: one line, without the empty date column.
    if (!r.start && !r.end && !r.summary) return `
<li class="pf-role pf-role-mini">${mark}<div class="pf-role-body"><h3>${esc(r.role)}${now}</h3>${org ? `<p class="pf-role-org">${esc(org)}</p>` : ''}</div></li>`;
    const points = bullets(r.summary);
    return `
<li class="pf-role${r.end ? '' : ' pf-role-now'}">
  <div class="pf-role-when"><span>${esc(range(r.start, r.end) || (r.end ? '' : 'Present'))}</span>${r.start ? `<small>${esc(duration(r.start, r.end))}</small>` : ''}</div>
  ${mark}
  <div class="pf-role-body">
    <h3>${esc(r.role)}${now}</h3>
    ${org ? `<p class="pf-role-org">${esc(org)}</p>` : ''}
    ${points.length > 1 ? `<ul class="pf-points">${points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : points.length ? `<p class="pf-body">${esc(points[0])}</p>` : ''}
    ${tech.length ? `<ul class="pf-tech" aria-label="Technologies">${tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
  </div>
</li>`; })) + nudge : '<p class="pf-empty">Add your current and past roles.</p>'));

  // Featured projects. The cover is drawn from the name, so a card never waits for a picture.
  const projectCard = (x: Project, i: number) => `
<li class="pf-proj" style="--h:${175 + (hue(x.name) % 100)};--i:${i}">
  <div class="pf-proj-art" data-m="${monogram(x.name)}" aria-hidden="true"></div>
  <div class="pf-proj-body">
    ${x.category ? `<p class="pf-proj-cat">${esc(x.category)}</p>` : ''}
    <h3>${esc(x.name)}</h3>
    ${x.summary ? `<p class="pf-body">${esc(x.summary)}</p>` : ''}
    ${projectTech(x).length ? `<ul class="pf-tech" aria-label="Built with">${projectTech(x).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
    ${x.url || x.repo ? `<p class="pf-proj-links">${([[x.url, 'Open project'], [x.repo, 'View code']] as const).filter(([u]) => u).map(([u, l]) => `<a href="${esc(u)}" target="_blank" rel="noopener nofollow ugc" aria-label="${l}: ${esc(x.name)}">${l} <span aria-hidden="true">↗</span></a>`).join('')}</p>` : ''}
  </div>
</li>`;
  add('projects', 'Projects', (projects.length > 1 || o.owner) && (projects.length ? `${projects.length < 2 ? '<p class="pf-empty pf-gap">Only you see this. Add one more project and the section shows to visitors.</p>' : ''}<ul class="pf-projs">${projects.map(projectCard).join('')}</ul>` : '<p class="pf-empty">Show what you built. Two or three projects say more than a long list of skills.</p>'));

  // Expertise
  add('skills', 'Skills', (cats.length || o.owner) && (cats.length ? `${passed.length ? `
<h3 class="pf-h3 pf-h3-first">Proven skills</h3>
<ul class="pf-proofs">${passed.map((x) => `<li><span class="pf-tick" aria-hidden="true">✓</span><div><b>${esc(x.skill)}</b><span>${esc(x.text)}</span></div>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="See the result behind ${esc(x.skill)}">See result <span aria-hidden="true">↗</span></a>` : ''}</li>`).join('')}</ul>
<h3 class="pf-h3">All skills</h3>` : ''}
<div class="pf-skillgrid">${cats.map((g) => `<div class="pf-skillcat"><h3 class="pf-h3">${esc(g.label)}</h3><ul>${g.items.map((s) => `<li${proven.has(s) ? ' class="pf-proven" title="Backed by an MSDEVBUILD result"' : ''}>${esc(s)}${proven.has(s) ? '<span class="pf-tick" aria-label="verified">✓</span>' : ''}</li>`).join('')}</ul></div>`).join('')}</div>
${proven.size ? '<p class="pf-note"><span class="pf-tick">✓</span> Backed by an exam passed or a course completed on MSDEVBUILD.</p>' : ''}` : '<p class="pf-empty">Add the skills you want to be found for.</p>'));

  // Achievements: progress per learning track, then every badge (locked ones say how to unlock them).
  const ring = (pct: number) => `<svg class="pf-ring" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="27" pathLength="100"/><circle class="pf-ring-v" cx="32" cy="32" r="27" pathLength="100" style="--p:${pct}"/></svg>`;
  const badgeCard = (b: (typeof bl)[number], i: number) => `
<li class="pf-badge${b.earned ? '' : ' pf-locked'}" data-area="${b.area}" style="--i:${i}">
  <span class="pf-medal">${medalSvg(b, 56)}</span>
  <div class="pf-badge-body">
    <p class="pf-badge-area">${esc(BADGE_AREAS[b.area])}${b.earned ? '' : ' · Locked'}</p>
    <h4>${esc(b.label)}</h4>
    <p class="pf-badge-why">${b.earned ? '' : 'To unlock: '}${esc(b.earned ? b.why : b.how)}</p>
    ${b.earned
      ? `<p class="pf-badge-foot">${b.date ? `<time datetime="${esc(b.date)}">${esc(day(b.date))}</time>` : ''}<a href="${badgePath(p.username, b.id)}" aria-label="Share the ${esc(b.label)} badge">Share</a></p>`
      : o.owner ? `<p class="pf-badge-foot"><a href="${esc(b.href)}" aria-label="Start on the ${esc(b.label)} badge">Start</a></p>` : ''}
  </div>
</li>`;
  const ordered = [...earned, ...bl.filter((b) => !b.earned)];
  const areas = (Object.keys(BADGE_AREAS) as BadgeArea[]).filter((a) => bl.some((b) => b.area === a));
  const tabs = `<div class="pf-tabs" role="group" aria-label="Filter badges by area" data-badge-tabs hidden><button type="button" class="pf-chip" data-area="" aria-pressed="true">All</button>${areas.map((a) => `<button type="button" class="pf-chip" data-area="${a}" aria-pressed="false">${esc(BADGE_AREAS[a])}</button>`).join('')}</div>`;
  const lockedN = bl.length - earned.length;
  // The owner sees every badge. Visitors see what was earned; the rest opens on request.
  const badgeList = o.owner
    ? `${tabs}<ul class="pf-badges">${ordered.map(badgeCard).join('')}</ul>`
    : `${earned.length ? `${tabs}<ul class="pf-badges">${earned.map(badgeCard).join('')}</ul>` : ''}${lockedN ? `<details class="pf-more" data-locked><summary>${earned.length ? `${lockedN} more to unlock` : `See the ${lockedN} badges to earn`}</summary>${earned.length ? '' : tabs}<ul class="pf-badges">${ordered.slice(earned.length).map(badgeCard).join('')}</ul></details>` : ''}`;
  const days = Math.max(runningStreak(p.streak), o.owner ? o.streak ?? 0 : 0);
  add('achievements', 'Achievements', (o.owner || earned.length > 0 || prog.tracks.length > 0) && `
${days ? `<p class="pf-streak"${o.owner ? '' : ` data-streak="${esc(p.streak ?? '')}"`}>🔥 <b>${days}</b> Day streak</p>` : ''}
${prog.tracks.length ? `
<div class="pf-level">
  <div class="pf-ringbox">${ring(prog.overall ?? 0)}<b>${prog.overall}%</b></div>
  <div><p class="pf-level-t">Level ${prog.level.n} · ${esc(prog.level.name)}</p><p class="pf-level-s">${prog.xp.toLocaleString('en-US')} XP from lessons and exams${prog.level.next ? ` · ${(prog.level.next - prog.xp).toLocaleString('en-US')} XP to the next level` : ''}</p></div>
</div>
<h3 class="pf-h3">Learning tracks</h3>
<ul class="pf-learning">${prog.tracks.map((t) => `
<li><a href="${esc(t.url)}" target="_blank" rel="noopener"><span class="pf-learn-code">${esc(t.code)}</span><span class="pf-learn-body"><b>${esc(t.title)}</b><small>${esc(t.areaName)} · ${t.completed} of ${t.total} lessons${t.certified ? ' · Certified' : ''}${t.lastActivity ? ` · Last active <time datetime="${esc(t.lastActivity)}">${esc(day(t.lastActivity))}</time>` : ''}</small><span class="pf-bar"><i style="--p:${t.pct}%"></i></span></span><span class="pf-learn-pct">${t.pct}%</span></a></li>`).join('')}</ul>` : earned.length ? (o.owner ? '<p class="pf-empty">No learning track started yet.</p>' : '') : `<p class="pf-empty">No badges yet. <a href="/python/">Start a track</a> to earn the first one.</p>`}
<h3 class="pf-h3" id="badges">Badges · ${earned.length} of ${bl.length}</h3>
${badgeList}`);
  // Certifications: from any provider first, then what was earned on MSDEVBUILD.
  const certs = parseCerts(p.certifications);
  const certRow = (c: Cert) => {
    const st = certState(c);
    const checked = certVerifiable(c);
    const facts = [c.issued && `Issued ${fmtMonth(c.issued)}`, c.expires && `${st === 'expired' ? 'Expired' : 'Expires'} ${fmtMonth(c.expires)}`].filter(Boolean).join(' · ');
    return `<li class="pf-cx">
  <div><h4>${esc(c.name)}</h4>${facts ? `<p>${esc(facts)}</p>` : ''}${c.id ? `<p>ID <code>${esc(c.id)}</code></p>` : ''}</div>
  ${c.url || checked || st === 'soon' || st === 'expired' ? `<div class="pf-cx-end">${checked && st !== 'expired' ? `<span class="pf-cx-tag pf-cx-ok">${TICK} Verified link</span>` : ''}${st === 'soon' ? '<span class="pf-cx-tag pf-cx-soon">Expiring soon</span>' : st === 'expired' ? '<span class="pf-cx-tag pf-cx-old">Expired</span>' : ''}${c.url ? `<a class="pf-cx-link" href="${esc(c.url)}" rel="nofollow ugc noopener" target="_blank">${checked ? 'Check with issuer' : 'View certificate'}<span class="sr-only">: ${esc(c.name)}</span> <span aria-hidden="true">↗</span></a>` : ''}</div>` : ''}
</li>`;
  };
  const certHtml = certs.length ? `<div class="pf-cgs">${certGroups(certs).map((g) => `<section class="pf-cg" style="--c:${PROVIDERS[g.provider].color}">
<h3><span class="pf-cg-mark" data-m="${PROVIDERS[g.provider].mark || monogram(g.name)}" aria-hidden="true"></span>${esc(g.name)}<small>${g.items.length}<span class="sr-only"> ${g.items.length === 1 ? 'certificate' : 'certificates'}</span></small></h3>
<ul>${g.items.map(certRow).join('')}</ul></section>`).join('')}</div>
${o.owner && certs.some((c) => !c.url) ? '<p class="pf-note">Only you see this: some certificates have no link, so nobody can check them. <a class="pf-edit" href="/profile/#certifications">Add the link from Microsoft Learn or Credly</a></p>' : ''}<p class="pf-note">Added by ${esc(first)}.${certs.some((c) => certVerifiable(c) && certState(c) !== 'expired') ? ' “Verified link” means the link opens the issuer’s own site or Credly.' : ''}</p>` : '';
  // MSDEVBUILD certificates and passed exams.
  const credRow = (a: Achievement) => {
    const pct = achievementPct(a);
    const tier = a.kind === 'cert' ? 'gold' : 'blue';
    return `
<li class="pf-cred pf-cred-${a.kind}">
  <span class="pf-cred-medal">${medalSvg({ tier, glyph: a.code.replace(/-/g, '').slice(0, 5) }, 64)}</span>
  <div class="pf-cred-body">
    <h3>${esc(a.title)}</h3>
    <p class="pf-cred-issuer"${a.kind === 'cert' && a.id ? ` data-cert-id="${esc(a.id)}"` : ''}>MSDEVBUILD ${esc(academyName(a))}</p>
    <dl class="pf-cred-meta">
      ${a.date ? `<div><dt>${a.kind === 'cert' ? 'Issued' : 'Passed'}</dt><dd>${esc(day(a.date))}</dd></div>` : ''}
      ${a.id ? `<div><dt>Credential ID</dt><dd><code>${esc(a.id)}</code></dd></div>` : ''}
      ${a.detail ? `<div><dt>Result</dt><dd>${esc(a.detail.split(' · ')[0])}</dd></div>` : ''}
    </dl>
    ${a.kind === 'cert' && a.id && a.url ? `<a class="pf-verify" href="/verify/?id=${enc(a.id)}&amp;u=${esc(p.username)}">Verify certificate<span class="sr-only">: ${esc(a.title)}</span> <span aria-hidden="true">→</span></a>` : a.url ? `<a class="pf-verify" href="${esc(a.url)}" target="_blank" rel="noopener">View on ${academyName(a)} <span aria-hidden="true">↗</span></a>` : ''}
  </div>
  ${pct !== null ? `<div class="pf-score"><b>${pct}<small>%</small></b><span>score</span></div>` : ''}
</li>`;
  };
  const ownHtml = creds.length ? `${certs.length ? '<div class="pf-own"><h3 class="pf-own-h">Earned on MSDEVBUILD</h3>' : ''}<ol class="pf-creds">${creds.map(credRow).join('')}</ol><p class="pf-note">Issued by MSDEVBUILD ${[...new Set(creds.map(academyName))].join(' and ')}. Practice and course results, not Microsoft, Python Software Foundation or other vendor certifications.</p>${certs.length ? '</div>' : ''}` : '';
  add('certifications', 'Certifications', (creds.length || certs.length || o.owner) && `${edit(o, 'certifications')}
${certHtml}${ownHtml}${certHtml || ownHtml ? '' : '<p class="pf-empty">Add your Microsoft, AWS, Google or other certificates. Exams you pass on MSDEVBUILD show here by themselves.</p>'}`);

  // Learning (activity)
  const VERB = { cert: 'Earned', mock: 'Passed', learning: 'Studied' } as const;
  const feed = [...ach].filter((a) => a.date).sort((x, y) => y.date.localeCompare(x.date)).slice(0, 5);
  add('activity', 'Learning', (feed.length || o.owner) && (feed.length ? `
${feed[0] ? `<p class="pf-active" data-active="${esc(feed[0].date.slice(0, 10))}"><span class="pf-dot" aria-hidden="true"></span>Last active <time datetime="${esc(feed[0].date.slice(0, 10))}" data-rel>${esc(day(feed[0].date))}</time></p>` : ''}
${feed.length ? `<ol class="pf-feed">${feed.map((a) => `<li><time datetime="${esc(a.date.slice(0, 10))}" data-rel>${esc(day(a.date))}</time><p><b>${VERB[a.kind]}</b> ${esc(a.kind === 'learning' ? `${a.code}: ${a.detail}` : a.title.replace(/^Passed the /, ''))}</p></li>`).join('')}</ol>` : ''}` : '<p class="pf-empty">Start a lesson in any course and your activity shows here.</p>'));

  // Education
  add('education', 'Education', (schools.length || o.owner) && (schools.length ? `<ol class="pf-timeline pf-edu">${schools.map((e) => `
<li class="pf-role${e.start || e.end ? '' : ' pf-role-mini'}">
  ${e.start || e.end ? `<div class="pf-role-when"><span>${esc([fmtMonth(e.start), fmtMonth(e.end)].filter(Boolean).join(' – '))}</span></div>` : ''}
  <div class="pf-role-mark" style="--h:${hue(e.school)}" data-m="${monogram(e.school)}" aria-hidden="true"></div>
  <div class="pf-role-body"><h3>${esc(e.school)}</h3>${e.degree ? `<p class="pf-role-org">${esc(e.degree)}</p>` : ''}</div>
</li>`).join('')}</ol>` : '<p class="pf-empty">Add your school, college or university.</p>'));

  // Questions (answer engines quote these; same text as the FAQPage data)
  const qa = profileQa(p, o.countryName);
  add('answers', 'Questions', qa.length > 1 && `<div class="pf-qa">${qa.map((x) => `<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('')}</div>${nudge}`);

  const body = sections.map((s, i) => `
<section class="pf-sec" id="${s.id}" aria-labelledby="${s.id}-h">
  <div class="pf-wrap pf-sec-grid">
    <div class="pf-sec-label"><span class="pf-num">${String(i + 1).padStart(2, '0')}</span><h2 id="${s.id}-h">${esc(s.title)}</h2>${edit(o, s.id === 'answers' ? 'intro' : s.id === 'activity' ? 'certifications' : s.id)}</div>
    <div class="pf-sec-body">${s.body}</div>
  </div>
</section>`).join('');

  /* ---------- invitation (visitors) ---------- */
  const join = o.owner ? '' : `
<section class="pf-join" aria-labelledby="join-h"><div class="pf-wrap pf-join-grid">
  <div>
    <h2 id="join-h">Get a profile that answers for you</h2>
    <p>Your skills, experience and verified badges at one link, with Nimbus answering recruiters for you. Free, and private until you publish.</p>
    <form class="pf-claim" action="/profile/" method="get"><label for="pf-claim-u">msdevbuild.com/u/</label><input id="pf-claim-u" name="u" maxlength="30" required pattern="[a-zA-Z0-9][a-zA-Z0-9\\-]{1,28}[a-zA-Z0-9]" title="3 to 30 letters, numbers or dashes" placeholder="your-name" autocapitalize="none" spellcheck="false" autocomplete="off"><button type="submit" class="pf-btn">Create mine</button></form>
  </div>
  <div class="pf-join-team">
    <h3>For companies</h3>
    <p>Give every engineer a profile clients can check, or find your next hire in the community.</p>
    <div><button type="button" class="pf-btn pf-btn-ghost" data-copy-text="${esc(`Let's all create our MSDEVBUILD profiles: skills, experience and verified badges on one page, with an assistant that answers questions about your work. It is free: ${'https://www.msdevbuild.com/profile/'}`)}">Copy team invite</button><a class="pf-btn pf-btn-ghost" href="/u/">Browse members</a></div>
  </div>
</div></section>`;

  /* ---------- closing card: the last thing to do here is get in touch ---------- */
  const closing = `
<section class="pf-closing" style="--pf-accent:${accent}" aria-labelledby="closing-h"><div class="pf-wrap"><div class="pf-closing-card">
  <div class="pf-closing-ph">${avatar(112)}</div>
  <div class="pf-closing-text"><h2 id="closing-h">${contact ? "Like what you see? Let's connect." : `Want to know more about ${esc(first)}?`}</h2><p>${contact ? `${esc(first)} is one click away${onLinkedIn ? ' on LinkedIn' : ''}.` : `Nimbus can answer your questions about ${esc(first)}.`}</p></div>
  <div class="pf-closing-act">
    ${contactBtn('closing') || `<button type="button" class="pf-btn" data-nimbus-open="Summarise ${esc(first)} in 3 lines">Ask Nimbus about ${esc(first)}</button>`}
    <button type="button" class="pf-btn pf-btn-ghost" data-share-open>Share this profile</button>
  </div>
</div></div></section>`;

  /* ---------- the contact button again, while neither the hero nor the closing card is on screen ---------- */
  const bar = contact ? `
<aside class="pf-stick" style="--pf-accent:${accent}" aria-label="Contact ${esc(first)}" data-stick hidden><div class="pf-wrap">
  <span class="pf-stick-ph">${avatar(40)}</span><b>${esc(first)}<span>${esc(p.name.slice(first.length))}</span></b>${contactBtn('sticky')}
</div></aside>` : '';

  // Nimbus sits just before the questions, so nothing comes between the hero and the member's own story.
  const at = body.lastIndexOf('\n<section class="pf-sec" id="answers"');
  const main = at < 0 ? body + ask : body.slice(0, at) + ask + body.slice(at);
  // Jump bar: the page is long, so its sections are one tap away. The current one is marked in pro-client.ts.
  const jump = sections.length > 3 ? `
<nav class="pf-jump" aria-label="On this page" data-jump><div>${sections.map((s) => `<a href="#${s.id}">${esc(s.title)}</a>`).join('')}</div></nav>` : '';
  return `<article class="pf">${hero}${figs}${jump}${main}${closing}${join}${bar}</article>`;
}
