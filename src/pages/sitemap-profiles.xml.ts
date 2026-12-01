/**
 * Member profiles for search engines: only the ones whose owner left
 * "Show my profile in search engines" on. (The main sitemap skips /u/{name}/.)
 */
import type { APIRoute } from 'astro';
import { listPublicProfiles } from '../lib/public-profile';
import { SITE } from '../config';

export const GET: APIRoute = async () => {
  const people = (await listPublicProfiles()).filter((p) => p.searchable !== 'no');
  const urls = people.map((p) => `<url><loc>${SITE.url}/u/${p.username}/</loc>${p.updatedAt ? `<lastmod>${p.updatedAt}</lastmod>` : ''}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
