/**
 * One member as a glass card: their cover colour, photo, name, headline, place, top skills and
 * verified signals. One template for the built pages (MemberCard.astro) and for members who joined
 * since the last build (src/pages/u/index.astro). Everything a member typed is escaped here.
 * The data-* attributes feed the Community search.
 */
import { flagOf, nameOf } from '@msdevbuild/config/country';
import type { PublicProfile } from './public-profile';
import { coverCss, currentRole, httpsOnly, parseAchievements, parseSkills, place } from './pro';
import { earnedBadges } from './badges';
import { verifiedBy } from './verified';

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function memberCard(p: PublicProfile, i = 0): string {
  const cur = currentRole(p);
  const role = p.headline || (cur ? `${cur.role}${cur.org ? ` at ${cur.org}` : ''}` : `@${p.username}`);
  const where = place(p, nameOf);
  const skills = parseSkills(p.skills);
  const certs = parseAchievements(p.achievements).filter((a) => a.kind === 'cert').length;
  const badges = earnedBadges(p).length;
  const photo = httpsOnly(p.photo);
  const search = [p.name, p.username, p.headline, cur?.role, cur?.org, p.city, p.country ? nameOf(p.country) : '', p.openTo, ...skills].filter(Boolean).join(' ').toLowerCase();
  // Each letter is its own span so the name can jump in a wave (CSS --c = letter index).
  const letters = [...p.name].map((ch, c) => `<span class="mc-ch" style="--c:${c}">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
  return `<li class="mc-li" style="--i:${i}" data-member data-user="${esc(p.username)}" data-search="${esc(search)}" data-country="${esc(p.country)}" data-skills="${esc(skills.map((s) => s.toLowerCase()).join('|'))}" data-badges="${badges}" data-cert="${certs > 0 ? '1' : ''}" data-updated="${esc(p.updatedAt)}" data-name="${esc(p.name.toLowerCase())}">
  <a class="mc" href="/u/${esc(p.username)}/">
    <span class="mc-cover" style="background:${esc(coverCss(p.cover))}" aria-hidden="true"></span>
    <span class="mc-top"><span class="mc-avatar">${photo ? `<img src="${esc(photo)}" alt="" width="64" height="64" loading="lazy" referrerpolicy="no-referrer">` : `<span>${esc(p.name.charAt(0).toUpperCase())}</span>`}${verifiedBy(p).length ? '<span class="mc-tick" role="img" aria-label="Verified by MSDEVBUILD results" title="Verified by MSDEVBUILD results"><svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : ''}</span></span>
    <span class="mc-body">
      <span class="mc-name"><span class="mc-name-t">${letters}</span>${p.country ? `<span class="mc-flag" title="${esc(nameOf(p.country))}">${flagOf(p.country)}</span>` : ''}</span>
      <span class="mc-role">${esc(role)}</span>
      ${where ? `<span class="mc-place">${esc(where)}</span>` : ''}
      ${skills.length ? `<span class="mc-skills">${skills.slice(0, 3).map((s) => `<span>${esc(s)}</span>`).join('')}${skills.length > 3 ? `<span class="mc-more">+${skills.length - 3}</span>` : ''}</span>` : ''}
    </span>
    <span class="mc-foot">
      <span class="mc-stats">${badges > 0 ? `<span title="Badges earned"><b>${badges}</b> badge${badges > 1 ? 's' : ''}</span>` : ''}${certs > 0 ? `<span title="Certificates"><b>${certs}</b> cert${certs > 1 ? 's' : ''}</span>` : ''}${badges === 0 && certs === 0 ? `<span>@${esc(p.username)}</span>` : ''}</span>
      <span class="mc-go">View profile <span aria-hidden="true">→</span></span>
    </span>
  </a>
</li>`;
}
