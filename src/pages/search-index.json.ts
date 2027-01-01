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
import { MOBILE_DOMAINS, domainHref, domainLessons, isLive } from '../data/system-design/mobile';
import { SITE_COURSES } from '../data/site-courses';
import { AIC_COURSE } from '../data/ai/cost-optimization';
import { SEC_COURSE } from '../data/security';

export interface Entry { t: string; u: string; k: string; x: string }

export const GET: APIRoute = async () => {
  const out: Entry[] = [
    { t: 'Home', u: '/', k: 'Page', x: 'msdevbuild home learn build cloud ai mobile system design' },
    { t: 'My profile', u: '/profile/', k: 'Page', x: 'my profile edit account sign in public profile username' },
    { t: 'Community: public profiles', u: '/u/', k: 'Page', x: 'community members public profiles people learners' },
    { t: 'Practice Azure portal', u: 'https://azure.msdevbuild.com/portal/', k: 'Azure', x: 'simulator sandbox cloud shell cli labs hands-on create break fix vm storage nsg free' },
    { t: 'All courses', u: '/courses/', k: 'Page', x: 'courses catalog browse learn certification azure ai github security simulations projects series' },
    { t: 'System Design', u: '/system-design/', k: 'Page', x: 'system design architecture topics' },
    { t: 'Azure', u: `${BRAND.azure}/`, k: 'Site', x: 'azure academy certification az-900 practice exams lessons' },
    { t: 'Blog', u: `${BRAND.blog}/`, k: 'Site', x: 'blog articles engineering stories dotnet maui flutter azure ai' },
  ];
  // Python
  out.push(
    { t: 'Python', u: '/python/', k: 'Python', x: 'python learn python free course beginners kids job ready ai career' },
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
  // Mobile System Design
  out.push({ t: 'Mobile System Design', u: '/system-design/mobile/', k: 'System Design', x: 'mobile system design app architecture azure ios android maui flutter react native offline push' });
  for (const d of MOBILE_DOMAINS.filter(isLive)) {
    const x = domainHref(d);
    const words = `${d.code} ${d.title} ${d.line} ${d.teaches.join(' ')} mobile system design`.toLowerCase();
    out.push({ t: `${d.code} ${d.page?.heading ?? d.title}`, u: x, k: 'Mobile System Design course', x: `${words} ${(d.page?.objectives ?? []).join(' ')}`.toLowerCase() });
    out.push({ t: `${d.code} learning dashboard`, u: `${x}learn/`, k: 'Mobile System Design', x: `${words} dashboard progress lessons` });
    if (d.slug === 'taxi-booking') out.push({ t: `${d.title} system design playground`, u: `${x}playground/`, k: 'Mobile System Design', x: `${words} playground simulation city game` });
    if (d.exam) {
      out.push({ t: `${d.code} exam`, u: `${x}exam/`, k: 'Mobile System Design exam', x: `${words} exam test practice certification` });
      out.push({ t: `${d.code} certificate`, u: `${x}certificate/`, k: 'Mobile System Design', x: `${words} certificate free verifiable pdf linkedin` });
    }
    for (const r of domainLessons(d)) out.push({ t: `${d.code}: ${r.lesson.title}`, u: r.href, k: `Mobile System Design lesson · ${d.code}`, x: `${r.lesson.title} ${r.lesson.seoTitle} ${plain(r.lesson.answer)} ${r.lesson.learn.join(' ')} mobile system design`.toLowerCase() });
  }
  // AI System Design
  out.push({ t: 'AI System Design', u: '/system-design/ai/', k: 'System Design', x: 'ai system design architecture rag agents llm gateway document azure' });
  for (const { course: d } of SITE_COURSES.filter((c) => c.section === 'ai-design')) {
    const x = domainHref(d);
    const words = `${d.code} ${d.title} ${d.line} ${d.teaches.join(' ')} ai system design`.toLowerCase();
    out.push({ t: `${d.code} ${d.page?.heading ?? d.title}`, u: x, k: 'AI System Design course', x: `${words} ${(d.page?.objectives ?? []).join(' ')}`.toLowerCase() });
    out.push({ t: `${d.code} learning dashboard`, u: `${x}learn/`, k: 'AI System Design', x: `${words} dashboard progress lessons` });
    if (d.exam) {
      out.push({ t: `${d.code} exam`, u: `${x}exam/`, k: 'AI System Design exam', x: `${words} exam test practice certification` });
      out.push({ t: `${d.code} certificate`, u: `${x}certificate/`, k: 'AI System Design', x: `${words} certificate free verifiable pdf linkedin` });
    }
    for (const r of domainLessons(d)) out.push({ t: `${d.code}: ${r.lesson.title}`, u: r.href, k: `AI System Design lesson · ${d.code}`, x: `${r.lesson.title} ${r.lesson.seoTitle} ${plain(r.lesson.answer)} ${r.lesson.learn.join(' ')} ai system design`.toLowerCase() });
  }
  // AI section
  out.push({ t: 'AI courses', u: '/ai/', k: 'AI', x: 'ai courses llm prompt rag agents evaluation security cost optimization hands-on' });
  {
    const d = AIC_COURSE, x = d.base!;
    const words = `${d.code} ${d.title} ${d.line} ${d.teaches.join(' ')} ai llm tokens`.toLowerCase();
    out.push({ t: `${d.code} ${d.page?.heading ?? d.title}`, u: x, k: 'AI course', x: `${words} ${(d.page?.objectives ?? []).join(' ')}`.toLowerCase() });
    out.push({ t: `${d.code} learning dashboard`, u: `${x}learn/`, k: 'AI', x: `${words} dashboard progress lessons` });
    out.push({ t: `${d.title} playground`, u: `${x}playground/`, k: 'AI', x: `${words} playground live bill token calculator simulation` });
    if (d.exam) {
      out.push({ t: `${d.code} exam`, u: `${x}exam/`, k: 'AI exam', x: `${words} exam test practice certification` });
      out.push({ t: `${d.code} certificate`, u: `${x}certificate/`, k: 'AI', x: `${words} certificate free verifiable pdf linkedin` });
    }
    for (const r of domainLessons(d)) out.push({ t: `${d.code}: ${r.lesson.title}`, u: r.href, k: `AI lesson · ${d.code}`, x: `${r.lesson.title} ${r.lesson.seoTitle} ${plain(r.lesson.answer)} ${r.lesson.learn.join(' ')} ai cost`.toLowerCase() });
  }
  // Security section
  out.push({ t: 'Security courses', u: '/security/', k: 'Security', x: 'cyber security courses attacks phishing scams family company employees awareness training' });
  {
    const d = SEC_COURSE, x = d.base!;
    const words = `${d.code} ${d.title} ${d.line} ${d.teaches.join(' ')} cyber security scam fraud`.toLowerCase();
    out.push({ t: `${d.code} ${d.title}`, u: x, k: 'Security course', x: `${words} ${d.page!.objectives.join(' ')}`.toLowerCase() });
    out.push({ t: `${d.code} learning dashboard`, u: `${x}learn/`, k: 'Security', x: `${words} dashboard progress lessons` });
    out.push({ t: 'All 12 attacks, step by step', u: `${x}playground/`, k: 'Security', x: `${words} simulator playground videos attack solution` });
    out.push({ t: `${d.code} exam`, u: `${x}exam/`, k: 'Security exam', x: `${words} exam test practice certification` });
    out.push({ t: `${d.code} certificate`, u: `${x}certificate/`, k: 'Security', x: `${words} certificate free verifiable pdf linkedin` });
    for (const r of domainLessons(d)) out.push({ t: `${d.code}: ${r.lesson.title}`, u: r.href, k: `Security lesson · ${d.code}`, x: `${r.lesson.title} ${r.lesson.seoTitle} ${plain(r.lesson.answer)} ${r.lesson.learn.join(' ')} cyber security`.toLowerCase() });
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
