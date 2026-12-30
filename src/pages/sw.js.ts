/**
 * /sw.js: the service worker that makes www.msdevbuild.com an installable app.
 *
 *   pages        network first (always fresh); the last copy, then /offline/, when offline
 *   /_astro/*    cache first (file names are content hashes, so they never change)
 *   other static same-origin images, fonts, icons, scripts: stale-while-revalidate
 *   never        sign-in (/__/), other origins (Firebase, Pyodide CDN, ads), non-GET
 *
 * VERSION changes on every build, so a deploy installs a new worker that drops old caches.
 * To switch the worker off for everyone, deploy this file with KILL = true: it clears its
 * caches and unregisters itself on the next visit.
 */
import type { APIRoute } from 'astro';

const VERSION = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
const KILL = false;

const worker = `/* MSDEVBUILD service worker ${VERSION} */
const VERSION = '${VERSION}';
const KILL = ${KILL};
const SHELL = 'msdb-shell-' + VERSION;
const PAGES = 'msdb-pages-' + VERSION;
const ASSETS = 'msdb-assets-v1';
const STATIC = 'msdb-static-' + VERSION;
const PRECACHE = ['/', '/app/', '/offline/', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png', '/favicon.svg'];
const MAX_PAGES = 40;

self.addEventListener('install', (e) => {
  if (KILL) { self.skipWaiting(); return; }
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keep = KILL ? [] : [SHELL, PAGES, ASSETS, STATIC];
    for (const k of await caches.keys()) if (k.startsWith('msdb-') && !keep.includes(k)) await caches.delete(k);
    if (KILL) { await self.registration.unregister(); return; }
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
    await self.clients.claim();
  })());
});

async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

async function page(e) {
  try {
    const res = (await e.preloadResponse) || (await fetch(e.request));
    if (res.ok && res.type === 'basic') {
      const copy = res.clone();
      e.waitUntil(caches.open(PAGES).then((c) => c.put(e.request, copy)).then(() => trim(PAGES, MAX_PAGES)));
    }
    return res;
  } catch {
    return (await caches.match(e.request, { ignoreSearch: true })) || (await caches.match('/offline/')) || Response.error();
  }
}

async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) { const copy = res.clone(); caches.open(ASSETS).then((c) => c.put(req, copy)); }
  return res;
}

async function staleWhileRevalidate(e) {
  const hit = await caches.match(e.request);
  const net = fetch(e.request).then((res) => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(STATIC).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => hit);
  if (hit) { e.waitUntil(net); return hit; }
  return net;
}

self.addEventListener('fetch', (e) => {
  if (KILL) return;
  const req = e.request;
  if (req.method !== 'GET') return;
  // Video players ask for byte ranges; a cached full copy (200) fails in Safari, so the browser handles these.
  if (req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/__/') || url.pathname === '/sw.js') return;
  if (req.mode === 'navigate') { e.respondWith(page(e)); return; }
  if (url.pathname.startsWith('/_astro/')) { e.respondWith(cacheFirst(req)); return; }
  if (/\\.(png|jpe?g|webp|avif|gif|svg|ico|woff2?|css|js|webmanifest)$/.test(url.pathname)) { e.respondWith(staleWhileRevalidate(e)); return; }
});

self.addEventListener('message', (e) => { if (e.data === 'skip-waiting') self.skipWaiting(); });
`;

export const GET: APIRoute = () => new Response(worker, {
  headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
});
