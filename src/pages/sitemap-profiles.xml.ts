/**
 * Member profiles for search engines: only the ones whose owner left
 * "Show my profile in search engines" on. (The main sitemap skips /u/{name}/.)
 */
import type { APIRoute } from 'astro';
import { listPublicProfiles } from '../lib/public-profile';
import { SITE } from '../config';

export const GET: APIRoute = async () => {
  const people = (await listPublicProfiles()).filter((p) => p.searchable !== 'no');
  const byCountry = new Map<string, number>();
  people.forEach((p) => p.country && byCountry.set(p.country, (byCountry.get(p.country) ?? 0) + 1));
  // Country pages are indexable from 3 members (src/pages/u/in/[country].astro).
  const places = [...byCountry].filter(([, n]) => n >= 3).map(([cc]) => `<url><loc>${SITE.url}/u/in/${cc.toLowerCase()}/</loc></url>`).join('');
  const urls = places + people.map((p) => `<url><loc>${SITE.url}/u/${p.username}/</loc>${p.updatedAt ? `<lastmod>${p.updatedAt}</lastmod>` : ''}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
