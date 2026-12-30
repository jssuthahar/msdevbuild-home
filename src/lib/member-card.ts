/**
 * One member as a portrait card: large photo fading into a navy card, name, headline, top skills,
 * place, results, and their LinkedIn. One template for the built pages (MemberCard.astro) and for
 * members who joined since the last build (src/pages/u/index.astro). Everything a member typed is
 * escaped here. The data-* attributes feed the Community search.
 */
import { flagOf, nameOf } from '@msdevbuild/config/country';
import type { PublicProfile } from './public-profile';
import { coverCss, currentRole, httpsOnly, parseAchievements, parseSkills, place, trackedLinkedIn } from './pro';
import { earnedBadges } from './badges';
import { verifiedBy } from './verified';

const LI = '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.8V21h-4v-5.1c0-1.22-.02-2.8-1.75-2.8-1.75 0-2.02 1.33-2.02 2.7V21H9.5z"/></svg>';
const TICK = '<svg viewBox="0 0 24 24" width="10" height="10" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function memberCard(p: PublicProfile, i = 0): string {
  const cur = currentRole(p);
  const role = p.headline || (cur ? `${cur.role}${cur.org ? ` at ${cur.org}` : ''}` : 'MSDEVBUILD member');
  const where = place(p, nameOf);
  const skills = parseSkills(p.skills);
  // Two skills when both fit on one line of the card, otherwise one.
  const chips = skills.slice(0, (skills[0] ?? '').length + (skills[1] ?? '').length > 17 ? 1 : 2);
  const certs = parseAchievements(p.achievements).filter((a) => a.kind === 'cert').length;
  const badges = earnedBadges(p).length;
  // The saved Google photo is 96px wide; ask for one that fills the card.
  const photo = httpsOnly(p.photo).replace(/=s\d+(-c)?$/, '=s480-c');
  const linkedin = /^https:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(httpsOnly(p.linkedin)) ? trackedLinkedIn(p.linkedin, p.username) : '';
  const search = [p.name, p.username, p.headline, cur?.role, cur?.org, p.city, p.country ? nameOf(p.country) : '', p.openTo, ...skills].filter(Boolean).join(' ').toLowerCase();
  // Each letter is its own span so the name can jump in a wave (CSS --c = letter index). Letters
  // are grouped by word, so a long name breaks between words only.
  let c = 0;
  const letters = p.name.trim().split(/\s+/).map((w) => `<span class="mc-w">${[...w].map((ch) => `<span class="mc-ch" style="--c:${c++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');
  const results = [badges > 0 ? `${badges} badge${badges > 1 ? 's' : ''}` : '', certs > 0 ? `${certs} certificate${certs > 1 ? 's' : ''}` : ''].filter(Boolean).join(' · ');
  return `<li class="mc-li" style="--i:${i}" data-member data-user="${esc(p.username)}" data-search="${esc(search)}" data-country="${esc(p.country)}" data-skills="${esc(skills.map((s) => s.toLowerCase()).join('|'))}" data-badges="${badges}" data-cert="${certs > 0 ? '1' : ''}" data-updated="${esc(p.updatedAt)}" data-name="${esc(p.name.toLowerCase())}">
  <div class="mc">
    <div class="mc-photo" style="background:${esc(coverCss(p.cover))}"><span aria-hidden="true">${esc([...p.name.trim()][0]?.toUpperCase())}</span>${photo ? `<img src="${esc(photo)}" alt="" width="480" height="480" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}${verifiedBy(p).length ? `<b class="mc-ok" title="Verified by MSDEVBUILD results"><i>${TICK}</i>Verified</b>` : ''}</div>
    ${linkedin ? `<a class="mc-in" href="${esc(linkedin)}" target="_blank" rel="nofollow ugc noopener" aria-label="${esc(p.name)} on LinkedIn">${LI}</a>` : ''}
    <div class="mc-body">
      <h3 class="mc-name"><span class="sr-only">${esc(p.name)}</span><span aria-hidden="true">${letters}</span></h3>
      <p class="mc-role">${esc(role)}</p>
      ${skills.length ? `<p class="mc-skills">${chips.map((s) => `<span>${esc(s)}</span>`).join('')}${skills.length > chips.length ? `<span class="mc-more">+${skills.length - chips.length}</span>` : ''}</p>` : ''}
      <div class="mc-foot">
        ${where ? `<p>${p.country ? `<span aria-hidden="true">${flagOf(p.country)}</span> ` : ''}<span class="mc-place">${esc(where)}</span></p>` : ''}
        <p>${results || `@${esc(p.username)}`}</p>
      </div>
      <a class="mc-go" href="/u/${esc(p.username)}/" >View profile<span class="sr-only">: ${esc(p.name)}</span></a>
    </div>
  </div>
</li>`;
}
