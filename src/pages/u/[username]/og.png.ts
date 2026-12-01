/**
 * /u/{username}/og.png: the 1200×630 card LinkedIn, WhatsApp and X show when a
 * profile link is shared. Rendered at build time with sharp from an SVG.
 */
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { nameOf } from '@msdevbuild/config/country';
import { listPublicProfiles, type PublicProfile } from '../../../lib/public-profile';
import { parseSkills, currentRole, place } from '../../../lib/pro';
import { earnedBadges, medalSvg } from '../../../lib/badges';

export async function getStaticPaths() {
  const all = await listPublicProfiles();
  return all.map((p) => ({ params: { username: p.username }, props: { p } }));
}

const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

async function photoData(url: string) {
  if (!/^https:\/\/lh3\.googleusercontent\.com\//.test(url)) return '';
  try {
    const r = await fetch(url.replace(/=s\d+(-c)?$/, '=s400-c'), { signal: AbortSignal.timeout(8000) });
    if (!r.ok) return '';
    const png = await sharp(Buffer.from(await r.arrayBuffer())).resize(240, 240).png().toBuffer();
    return `data:image/png;base64,${png.toString('base64')}`;
  } catch { return ''; }
}

export const GET: APIRoute = async ({ props }) => {
  const p = props.p as PublicProfile;
  const cur = currentRole(p);
  const role = cut(p.headline || (cur ? `${cur.role}${cur.org ? ` at ${cur.org}` : ''}` : 'Member of MSDEVBUILD'), 60);
  const where = place(p, nameOf);
  const skills = parseSkills(p.skills).slice(0, 4).map((s) => cut(s, 18));
  // Earned badges as medals, gold first: what makes a shared profile worth a click.
  const order = { gold: 0, blue: 1, silver: 2, bronze: 3 } as const;
  const all = earnedBadges(p);
  const earned = [...all].sort((a, b) => order[a.tier] - order[b.tier]).slice(0, 6);
  const medals = earned.map((b, i) => {
    const mx = 360 + i * 118;
    return `<g transform="translate(${mx} 362)">${medalSvg(b, 64).replace('<svg ', '<svg x="0" y="0" ')}</g><text x="${mx + 32}" y="448" font-size="15" font-weight="700" text-anchor="middle" fill="#fff">${x(cut(b.label, 17))}</text>`;
  }).join('');
  const photo = await photoData(p.photo);
  const logo = `data:image/svg+xml;base64,${readFileSync('public/favicon.svg').toString('base64')}`;
  let cx = 360;
  const chips = skills.map((s) => { const w = 28 + s.length * 13; const g = `<g><rect x="${cx}" y="${earned.length ? 474 : 400}" width="${w}" height="48" rx="24" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.4)"/><text x="${cx + w / 2}" y="${earned.length ? 506 : 432}" font-size="22" font-weight="600" text-anchor="middle" fill="#fff">${x(s)}</text></g>`; cx += w + 12; return cx > 1140 ? '' : g; }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Segoe UI, Inter, DejaVu Sans, Arial, sans-serif">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#005a9e"/><stop offset=".55" stop-color="#0078d4"/><stop offset="1" stop-color="#4b3fc0"/></linearGradient>
  <clipPath id="c"><circle cx="200" cy="300" r="120"/></clipPath></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1120" cy="620" r="260" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="2"/>
  <circle cx="200" cy="300" r="128" fill="rgba(255,255,255,.35)"/>
  ${photo ? `<image href="${photo}" x="80" y="180" width="240" height="240" clip-path="url(#c)"/>` : `<circle cx="200" cy="300" r="120" fill="#0b3a63"/><text x="200" y="338" font-size="110" font-weight="800" text-anchor="middle" fill="#fff">${x((p.name || '?').charAt(0).toUpperCase())}</text>`}
  <text x="360" y="230" font-size="60" font-weight="800" fill="#fff">${x(cut(p.name, 26))}</text>
  <text x="360" y="290" font-size="30" fill="#e8f2fc">${x(role)}</text>
  ${where ? `<text x="360" y="340" font-size="24" fill="#bcd9f7">${x(cut(where, 50))}</text>` : ''}
  ${medals}
  ${earned.length ? `<rect x="1000" y="70" width="140" height="44" rx="22" fill="#ffd96b"/><text x="1070" y="100" font-size="20" font-weight="800" text-anchor="middle" fill="#5a3b00">${all.length} badge${all.length > 1 ? 's' : ''}</text>` : ''}
  ${chips}
  <image href="${logo}" x="80" y="530" width="40" height="40"/>
  <text x="132" y="560" font-size="24" font-weight="800" fill="#fff">MSDEVBUILD</text>
  <text x="1120" y="560" font-size="22" text-anchor="end" fill="#bcd9f7">msdevbuild.com/u/${x(p.username)}</text>
</svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
