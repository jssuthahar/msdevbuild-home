/**
 * What Ask Nimbus searches, built once per deploy: this site's pages, every
 * System Design topic, the FAQ and the blog's own article index (fetched from
 * blog.msdevbuild.com at build time; skipped if the blog is unreachable).
 * Searched in the browser, so nothing a visitor types leaves the device.
 */
import type { APIRoute } from 'astro';
import { BRAND } from '@msdevbuild/config';
import { SYSTEM_DESIGN } from '../data/system-design';
import { FAQ } from '../data/faq';
import { loadCatalog, KIND_LABEL } from '../lib/catalog';
import { PY_COURSES, PY_ROADMAPS, CAREERS, allLessonRefs, plain } from '../data/python';

export interface Entry { t: string; u: string; k: string; x: string }

export const GET: APIRoute = async () => {
  const out: Entry[] = [
    { t: 'Home', u: '/', k: 'Page', x: 'msdevbuild home learn build cloud ai mobile system design' },
    { t: 'My profile', u: '/profile/', k: 'Page', x: 'my profile edit account sign in public profile username' },
    { t: 'Community: public profiles', u: '/u/', k: 'Page', x: 'community members public profiles people learners' },
    { t: 'All courses', u: '/courses/', k: 'Page', x: 'courses catalog browse learn certification azure ai github security simulations projects series' },
    { t: 'System Design', u: '/system-design/', k: 'Page', x: 'system design architecture topics' },
    { t: 'Azure Academy', u: `${BRAND.azure}/`, k: 'Site', x: 'azure academy certification az-900 practice exams lessons' },
    { t: 'Blog', u: `${BRAND.blog}/`, k: 'Site', x: 'blog articles engineering stories dotnet maui flutter azure ai' },
  ];
  // Python Academy
  out.push(
    { t: 'Python Academy', u: '/python/', k: 'Python', x: 'python learn python free course beginners kids job ready ai career' },
    { t: 'Python roadmaps', u: '/python/roadmaps/', k: 'Python', x: `python roadmap ${PY_ROADMAPS.map((r) => `${r.name} ${r.tagline}`).join(' ')}`.toLowerCase() },
    { t: 'Python playground (online editor)', u: '/python/playground/', k: 'Python', x: 'python online compiler editor playground run code numpy pandas matplotlib' },
    { t: 'Robot Maze: learn loops by playing', u: '/python/labs/robot-maze/', k: 'Python · Game', x: 'python game kids robot maze loops while for if' },
    { t: 'Python certificate', u: '/python/certificate/', k: 'Python', x: 'python certificate free verifiable pdf linkedin exam pass certification' },
  );
  for (const c of PY_COURSES.filter((c) => c.status === 'live')) {
    out.push({ t: `${c.code} ${c.name}`, u: `/python/${c.slug}/`, k: 'Python course', x: `${c.code} ${c.name} ${c.blurb} ${c.objectives.join(' ')}`.toLowerCase() });
    out.push({ t: `${c.code} practice exam`, u: `/python/exam/${c.slug}/`, k: 'Python exam', x: `${c.code} python practice exam test quiz mock`.toLowerCase() });
  }
  for (const r of allLessonRefs()) out.push({ t: `Python: ${r.lesson.title}`, u: r.href, k: `Python lesson · ${r.course.code}`, x: `${r.lesson.title} ${plain(r.lesson.answer)} ${r.lesson.learn.join(' ')} python`.toLowerCase() });
  for (const c of CAREERS) out.push({ t: c.title, u: `/python/careers/${c.slug}/`, k: 'Python career', x: `${c.title} ${c.tagline} ${c.skills.map((s) => s.name).join(' ')} python career job`.toLowerCase() });

  for (const g of SYSTEM_DESIGN) {
    out.push({ t: `System Design: ${g.title}`, u: `/system-design/#${g.id}`, k: 'System Design', x: `${g.title} ${g.summary}`.toLowerCase() });
    for (const t of g.topics) out.push({ t: t.title, u: t.href ?? `/system-design/#${g.id}`, k: `System Design · ${t.level}`, x: `${t.title} ${g.title} system design`.toLowerCase() });
  }
  const { items } = await loadCatalog();
  for (const it of items) {
    if (it.kind === 'track' || !it.url) continue; // tracks are already listed; planned courses have no page yet
    out.push({ t: it.badge ? `${it.badge}: ${it.title}` : it.title, u: it.url, k: KIND_LABEL[it.kind], x: it.keywords.slice(0, 600) });
  }
  for (const f of FAQ) out.push({ t: f.q, u: f.link?.href ?? `/#faq-${f.id}`, k: 'FAQ', x: `${f.q} ${f.a} ${f.keys.join(' ')}`.toLowerCase() });

  try {
    const r = await fetch(`${BRAND.blog}/search-index.json`, { signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const blog = (await r.json()) as { title: string; url: string; kind: string; category?: string; text: string; external?: boolean }[];
    for (const b of blog) {
      if (!b.title || !b.url) continue;
      const u = /^https?:/.test(b.url) ? b.url : `${BRAND.blog}${b.url}`;
      out.push({ t: b.title, u, k: `Blog · ${b.category || b.kind}`, x: String(b.text || '').slice(0, 600) });
    }
  } catch (e) {
    console.warn(`[search-index] blog index unavailable, site entries only: ${(e as Error).message}`);
  }
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json' } });
};
