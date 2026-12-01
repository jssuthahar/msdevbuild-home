import type { APIRoute } from 'astro';
import { SITE } from '../config';
// Everything public may be crawled, AI answer engines included (AEO). The
// profile editor is personal and noindex already; the JSON index is for Ask Nimbus.
export const GET: APIRoute = () => new Response(
  `User-agent: *\nAllow: /\nDisallow: /profile/\nDisallow: /search-index.json\nDisallow: /__/\n\nSitemap: ${SITE.url}/sitemap-index.xml\nSitemap: ${SITE.url}/sitemap-profiles.xml\n`,
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
