/**
 * /u/{username}/og.png: the 1200×630 card LinkedIn, WhatsApp and X show when a
 * profile link is shared. Rendered at build time with sharp from an SVG.
 */
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { nameOf } from '@msdevbuild/config/country';
import { listPublicProfiles, type PublicProfile } from '../../../lib/public-profile';
import { parseSkills, currentRole, place, shortLinks } from '../../../lib/pro';
import { profileUrl, qrPath } from '../../../lib/visiting-card';
import { earnedBadges, medalSvg, BADGE_AREAS } from '../../../lib/badges';
import { memberProgress } from '../../../lib/member-progress';
import { photoData } from '../../../lib/og-photo';

export async function getStaticPaths() {
  const all = await listPublicProfiles();
  return all.map((p) => ({ params: { username: p.username }, props: { p } }));
}

const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

/** One line of text that shrinks to fit `max` px. `em` = average glyph width: about 0.56 bold, 0.5 regular. */
const fitSize = (t: string, size: number, max: number, em = 0.56) => Math.min(size, Math.floor(max / (t.length * em)));

/** Up to two lines of about `n` characters, broken between words. */
function twoLines(t: string, n: number) {
  if (t.length <= n) return [t];
  const at = t.lastIndexOf(' ', n);
  const i = at > n / 2 ? at : n;
  return [t.slice(0, i).trim(), cut(t.slice(i).trim(), n + 8)];
}

async function render(p: PublicProfile) {
  const cur = currentRole(p);
  const role = twoLines(p.headline || (cur ? `${cur.role}${cur.org ? ` at ${cur.org}` : ''}` : 'Member of MSDEVBUILD'), 40);
  const name = cut(p.name, 30);
  const where = place(p, nameOf);
  const prog = memberProgress(p);
  const order = { gold: 0, blue: 1, silver: 2, bronze: 3 } as const;
  const all = earnedBadges(p);
  const top = [...all].sort((a, b) => order[a.tier] - order[b.tier]).slice(0, 3);
  const photo = await photoData(p.photo);
  const logo = `data:image/svg+xml;base64,${readFileSync('public/favicon.svg').toString('base64')}`;
  const medals = top.map((b, i) => `<g transform="translate(${400 + i * 240} 356)">${medalSvg(b, 72)}<text x="84" y="32" font-size="${fitSize(b.label, 20, 152)}" font-weight="700" fill="#fff">${x(b.label)}</text><text x="84" y="58" font-size="17" fill="#a9bad2">${x(BADGE_AREAS[b.area])}</text></g>`).join('');
  // No badges yet: show skills, so a new member's card is not empty.
  let cx = 400;
  const chips = top.length ? '' : parseSkills(p.skills).slice(0, 4).map((k) => { const s = cut(k, 18); const w = 32 + s.length * 13; const g = cx + w > 1120 ? '' : `<rect x="${cx}" y="362" width="${w}" height="48" rx="24" fill="#16243d" stroke="#33496d"/><text x="${cx + w / 2}" y="394" font-size="22" font-weight="600" text-anchor="middle" fill="#fff">${x(s)}</text>`; cx += w + 12; return g; }).join('');
  const bar = prog.overall === null ? '' : `<rect x="400" y="462" width="480" height="12" rx="6" fill="#22334f"/><rect x="400" y="462" width="${Math.max(12, 4.8 * prog.overall)}" height="12" rx="6" fill="#2b9bf0"/><text x="900" y="476" font-size="22" font-weight="700" fill="#fff">${prog.overall}% <tspan font-weight="400" fill="#a9bad2">of ${prog.tracks.length === 1 ? '1 track' : `${prog.tracks.length} tracks`}</tspan></text>`;
  const C = 2 * Math.PI * 134;
  const qr = qrPath(profileUrl(p));
  // Text column beside the QR code: each line sits under the one before it.
  let y = role.length > 1 ? 142 : 160;
  const lines = [`<text x="400" y="${y}" font-size="${fitSize(name, 60, 520)}" font-weight="800" fill="#fff">${x(name)}</text>`];
  const roleSize = Math.min(...role.map((r) => fitSize(r, 27, 510, 0.54)));
  role.forEach((r, i) => { y += i ? 33 : 44; lines.push(`<text x="400" y="${y}" font-size="${roleSize}" fill="#dbe7f7">${x(r)}</text>`); });
  if (where) { y += 36; lines.push(`<text x="400" y="${y}" font-size="22" fill="#a9bad2">${x(cut(where, 44))}</text>`); }
  const [link] = shortLinks(p);
  if (link) {
    y += 38;
    const icon = link.label === 'LinkedIn' ? `<rect x="400" y="${y - 20}" width="26" height="26" rx="5" fill="#0a66c2"/><text x="413" y="${y}" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">in</text>` : '';
    const t = cut(link.label === 'GitHub' ? `GitHub: ${link.text}` : link.text.replace(/^in\//, ''), 42);
    lines.push(`${icon}<text x="${icon ? 438 : 400}" y="${y}" font-size="${fitSize(t, 22, 480, 0.52)}" font-weight="600" fill="#fff">${x(t)}</text>`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Segoe UI, Inter, DejaVu Sans, Arial, sans-serif">
  <defs><radialGradient id="g" cx=".16" cy=".4" r=".75"><stop offset="0" stop-color="#0d3a66"/><stop offset="1" stop-color="#0b1220"/></radialGradient><clipPath id="c"><circle cx="210" cy="270" r="120"/></clipPath></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="210" cy="270" r="134" fill="none" stroke="#22334f" stroke-width="8"/>
  ${prog.overall ? `<circle cx="210" cy="270" r="134" fill="none" stroke="#2b9bf0" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(C * prog.overall) / 100} ${C}" transform="rotate(-90 210 270)"/>` : ''}
  ${photo ? `<image href="${photo}" x="90" y="150" width="240" height="240" clip-path="url(#c)"/>` : `<circle cx="210" cy="270" r="120" fill="#0078d4"/><text x="210" y="308" font-size="110" font-weight="800" text-anchor="middle" fill="#fff">${x((p.name || '?').charAt(0).toUpperCase())}</text>`}
  ${lines.join('')}
  <rect x="940" y="84" width="180" height="180" rx="14" fill="#fff"/><g transform="translate(943 87) scale(${174 / qr.size})"><path d="${qr.d}" fill="#0b1220" shape-rendering="crispEdges"/></g>
  <text x="1030" y="292" font-size="18" font-weight="600" text-anchor="middle" fill="#dbe7f7">Scan to open profile</text>
  ${all.length ? `<text x="400" y="338" font-size="18" font-weight="700" fill="#8fc7f5">${all.length} badge${all.length > 1 ? 's' : ''} earned</text>` : ''}
  ${medals}${chips}${bar}
  <image href="${logo}" x="80" y="536" width="40" height="40"/>
  <text x="132" y="565" font-size="24" font-weight="800" fill="#fff">MSDEVBUILD</text>
  <text x="1120" y="565" font-size="22" text-anchor="end" fill="#a9bad2">msdevbuild.com/u/${x(p.username)}</text>
</svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

export const GET: APIRoute = async ({ props }) => {
  const p = props.p as PublicProfile;
  const png = await render(p).catch((e: Error) => {
    console.warn(`[profile-og] ${p.username}: ${e.message}, using the default image`);
    return readFileSync('public/og-default.png');
  });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
