/**
 * Digital visiting card for /u/{username}: a business-card sized SVG with a QR code
 * that opens the profile. The same SVG is shown on the page (scannable from a screen
 * at an event), downloaded as a PNG (pro-client.ts bindCard) and paired with a
 * vCard (.vcf) so a phone can save the person as a contact.
 *
 * The email address is never on the card or in the vCard: the profile never shows it.
 */
import qrcode from 'qrcode-generator';
import type { PublicProfile } from './public-profile';
import { COVERS, currentRole, parseSkills, place, shortLinks, SITE_URL } from './pro';
import { earnedBadges } from './badges';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
export const profileUrl = (p: Pick<PublicProfile, 'username'>) => `${SITE_URL}/u/${p.username}/`;

/** QR code as one SVG path of unit squares, plus its size in modules (quiet zone included). */
export function qrPath(text: string) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + 2} ${r + 2}h1v1h-1z`;
  return { d, size: n + 4 };
}

/** 1050×600 card (3.5 × 2 in at 300 dpi). */
export function cardSvg(p: PublicProfile, countryName: (c: string) => string) {
  const [c1, c2, c3] = [...(COVERS[p.cover ?? '']?.css ?? COVERS.azure.css).matchAll(/#[0-9a-f]{6}/gi)].map((m) => m[0]);
  const cur = currentRole(p);
  const role = cut(p.headline || (cur ? `${cur.role}${cur.org ? ` at ${cur.org}` : ''}` : 'Member of MSDEVBUILD'), 46);
  const where = cut(place(p, countryName), 40);
  const skills = parseSkills(p.skills).slice(0, 3).map((s) => cut(s, 16));
  const badges = earnedBadges(p).length;
  const url = profileUrl(p);
  const qr = qrPath(url);
  const links = shortLinks(p).slice(0, 2).map((l) => (l.label === 'Website' ? l.text : `${l.label}: ${l.text.replace(/^in\//, '')}`));
  const linkLine = links.length > 1 && links.join('   ').length > 56 ? links[0] : links.join('   ');
  const scale = 250 / qr.size;
  let x = 70;
  const pills = skills.map((s) => { const w = 24 + s.length * 11.5; const g = `<rect x="${x}" y="392" width="${w}" height="40" rx="20" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-opacity=".4"/><text x="${x + w / 2}" y="418" font-size="19" font-weight="600" text-anchor="middle" fill="#fff">${esc(s)}</text>`; x += w + 10; return x > 650 ? '' : g; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 600" width="1050" height="600" font-family="Inter, 'Segoe UI', Roboto, Arial, sans-serif" role="img" aria-label="${esc(`Visiting card of ${p.name}`)}">
<defs><linearGradient id="vcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1 ?? '#0078d4'}"/><stop offset=".6" stop-color="${c2 ?? '#4b3fc0'}"/><stop offset="1" stop-color="${c3 ?? c2 ?? '#8a3ffc'}"/></linearGradient>
<radialGradient id="vcl" cx=".85" cy="0" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="1050" height="600" rx="36" fill="url(#vcg)"/><rect width="1050" height="600" rx="36" fill="url(#vcl)"/>
<g fill="none" stroke="#fff" stroke-opacity=".18"><circle cx="980" cy="640" r="230"/><circle cx="980" cy="640" r="300"/></g>
<circle cx="118" cy="128" r="48" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
<text x="118" y="146" font-size="50" font-weight="800" text-anchor="middle" fill="#fff">${esc((p.name || '?').charAt(0).toUpperCase())}</text>
${badges ? `<rect x="190" y="106" width="${badges > 9 ? 150 : 138}" height="44" rx="22" fill="#ffd96b"/><text x="${badges > 9 ? 265 : 259}" y="135" font-size="20" font-weight="800" text-anchor="middle" fill="#5a3b00">${badges} badge${badges > 1 ? 's' : ''}</text>` : ''}
<text x="70" y="250" font-size="56" font-weight="800" fill="#fff">${esc(cut(p.name, 22))}</text>
<text x="70" y="298" font-size="25" fill="#fff" fill-opacity=".92">${esc(role)}</text>
${where ? `<text x="70" y="346" font-size="21" fill="#fff" fill-opacity=".75">${esc(where)}</text>` : ''}
${pills}
${linkLine ? `<text x="70" y="486" font-size="19" font-weight="600" fill="#fff">${esc(cut(linkLine, 58))}</text>` : ''}
<text x="70" y="528" font-size="22" font-weight="800" fill="#fff">MSDEVBUILD</text>
<text x="70" y="556" font-size="18" fill="#fff" fill-opacity=".8">msdevbuild.com/u/${esc(p.username)}</text>
<rect x="700" y="110" width="290" height="340" rx="26" fill="#fff"/>
<g transform="translate(720 130) scale(${scale.toFixed(4)})"><path d="${qr.d}" fill="#0b1a33" shape-rendering="crispEdges"/></g>
<text x="845" y="420" font-size="19" font-weight="700" text-anchor="middle" fill="#0b1a33">Scan to view my profile</text>
</svg>`;
}

/** vCard 3.0 text: name, role, organisation, place and links. No email or phone. */
export function vcard(p: PublicProfile, countryName: (c: string) => string) {
  const v = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (m) => `\\${m}`);
  const cur = currentRole(p);
  const parts = p.name.trim().split(/\s+/);
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `FN:${v(p.name)}`, `N:${v(parts.length > 1 ? parts.at(-1)! : p.name)};${v(parts.length > 1 ? parts.slice(0, -1).join(' ') : '')};;;`,
    cur ? `TITLE:${v(cur.role)}` : p.headline ? `TITLE:${v(p.headline)}` : '',
    cur?.org ? `ORG:${v(cur.org)}` : '',
    p.city || p.country ? `ADR;TYPE=WORK:;;;${v(p.city ?? '')};;;${v(p.country ? countryName(p.country) : '')}` : '',
    `URL;TYPE=MSDEVBUILD:${profileUrl(p)}`,
    p.linkedin ? `URL;TYPE=LinkedIn:${p.linkedin}` : '', p.github ? `URL;TYPE=GitHub:${p.github}` : '', p.website ? `URL;TYPE=Website:${p.website}` : '',
    `NOTE:${v(`MSDEVBUILD profile: ${profileUrl(p)}`)}`,
    'END:VCARD',
  ];
  return lines.filter(Boolean).join('\r\n');
}
