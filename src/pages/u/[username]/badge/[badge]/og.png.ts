/** /u/{username}/badge/{id}/og.png: the 1200×630 card shown when a badge link is shared. Built with sharp. */
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { listPublicProfiles, type PublicProfile } from '../../../../../lib/public-profile';
import { earnedBadges, medalSvg, BADGE_AREAS, type Badge } from '../../../../../lib/badges';
import { photoData } from '../../../../../lib/og-photo';
import { esc } from '../../../../../lib/pro';

export async function getStaticPaths() {
  const all = await listPublicProfiles();
  return all.flatMap((p) => earnedBadges(p).map((b) => ({ params: { username: p.username, badge: b.id }, props: { p, b } })));
}
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export const GET: APIRoute = async ({ props }) => {
  const { p, b } = props as { p: PublicProfile; b: Badge };
  let png: Buffer;
  try {
    const photo = await photoData(p.photo);
    const logo = `data:image/svg+xml;base64,${readFileSync('public/favicon.svg').toString('base64')}`;
    png = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Segoe UI, Inter, DejaVu Sans, Arial, sans-serif">
  <defs><clipPath id="c"><circle cx="560" cy="412" r="40"/></clipPath></defs>
  <rect width="1200" height="630" fill="#0b1220"/>
  <circle cx="270" cy="290" r="210" fill="#0078d4" fill-opacity=".16"/>
  <g transform="translate(120 140)">${medalSvg(b, 300)}</g>
  <text x="520" y="180" font-size="26" font-weight="600" fill="#8fc7f5">${esc(BADGE_AREAS[b.area])} badge</text>
  <text x="520" y="256" font-size="64" font-weight="800" fill="#fff">${esc(cut(b.label, 18))}</text>
  <text x="520" y="310" font-size="27" fill="#c9d6ea">${esc(cut(b.why, 46))}</text>
  ${photo ? `<image href="${photo}" x="520" y="372" width="80" height="80" clip-path="url(#c)"/>` : `<circle cx="560" cy="412" r="40" fill="#0078d4"/><text x="560" y="426" font-size="38" font-weight="800" text-anchor="middle" fill="#fff">${esc((p.name || '?').charAt(0).toUpperCase())}</text>`}
  <text x="622" y="424" font-size="34" font-weight="700" fill="#fff">${esc(cut(p.name, 28))}</text>
  <image href="${logo}" x="80" y="530" width="40" height="40"/>
  <text x="132" y="560" font-size="24" font-weight="800" fill="#fff">MSDEVBUILD</text>
  <text x="1120" y="560" font-size="22" text-anchor="end" fill="#c9d6ea">msdevbuild.com/u/${esc(p.username)}</text>
</svg>`)).png().toBuffer();
  } catch (e) {
    console.warn(`[badge-og] ${p.username}/${b.id}: ${(e as Error).message}, using the default image`);
    png = readFileSync('public/og-default.png');
  }
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
