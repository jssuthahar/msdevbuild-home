// /sitemap.xml: Blogger's old sitemap address (already submitted in Search Console)
// now answers with this site's sitemap index. Blogger's own is at articles.msdevbuild.com/sitemap.xml.
import type { APIRoute } from 'astro';
import { SITE } from '../config';
export const GET: APIRoute = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${SITE.url}/sitemap-0.xml</loc></sitemap><sitemap><loc>${SITE.url}/sitemap-profiles.xml</loc></sitemap></sitemapindex>`,
  { headers: { 'Content-Type': 'application/xml' } },
);
