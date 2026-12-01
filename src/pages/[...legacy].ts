/**
 * Old Blogger URLs. Until 1 Dec 2026, Blogger served www.msdevbuild.com; the posts
 * now live at articles.msdevbuild.com with the same paths. Every post and page URL
 * captured before the move (src/data/blogger/urls.json) gets a static redirect page
 * at its exact old path, so links, bookmarks and search results keep working:
 *   /2026/07/copilot-isnt-autocomplete-anymore.html → https://articles.msdevbuild.com/2026/07/…
 * GitHub Pages cannot send a 301, so each page redirects instantly with a meta
 * refresh (which Google treats as a permanent redirect) plus a canonical link.
 * Anything not in the list (labels, archives, ?m=1, feeds) is caught by 404.astro.
 */
import type { APIRoute } from 'astro';
import urls from '../data/blogger/urls.json';
import { ARTICLES_HOST } from '../config';

export function getStaticPaths() {
  return [...urls.posts, ...urls.pages].map((u) => ({ params: { legacy: u.path.replace(/^\//, '') }, props: { title: u.title } }));
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ params, props }) => {
  const to = `${ARTICLES_HOST}/${params.legacy}`;
  const title = esc(String(props.title ?? 'MSDEVBUILD article'));
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${title} | MSDEVBUILD</title>
<link rel="canonical" href="${esc(to)}">
<meta http-equiv="refresh" content="0; url=${esc(to)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>location.replace(${JSON.stringify(to)} + location.search.replace(/[?&]m=1\\b/, '') + location.hash)</script>
</head><body style="font-family:system-ui,sans-serif;padding:2rem"><p>This article moved to <a href="${esc(to)}">${esc(to)}</a>.</p></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
