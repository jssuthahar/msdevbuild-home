/**
 * The MSDEVBUILD catalog: everything you can learn, across every site, as one list.
 *
 * Sources, read at build time (each site owns its own data):
 *   azure.msdevbuild.com/catalog.json   courses, simulations, guided projects, features
 *   blog.msdevbuild.com/series.json     multi-part blog series
 *   src/data/system-design.ts           System Design tracks (this site)
 *
 * If a site is unreachable, or has not deployed its endpoint yet, the committed
 * snapshot in src/data/snapshots/ is used, so a deploy never breaks.
 * Refresh snapshots: npm run sync:catalog
 */
import azureSnapshot from '../data/snapshots/azure-catalog.json';
import seriesSnapshot from '../data/snapshots/blog-series.json';
import { BRAND } from '@msdevbuild/config';
import { SYSTEM_DESIGN } from '../data/system-design';
import { PY_COURSES, allLessonRefs, questionPool } from '../data/python';
import { domainHref, domainLessons } from '../data/system-design/mobile';
import { SITE_COURSES, type SiteCourse } from '../data/site-courses';

export interface AzureCourse {
  code: string; slug: string; name: string; level: string; difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'live' | 'planned'; blurb: string; officialUrl: string; next?: boolean; featured?: boolean; icon?: string;
  url?: string; image?: string; subtitle?: string; outcomes?: string[];
  modules?: { title: string; weight: string; topics: number }[];
  lessons?: number; questions?: number; labs?: number; sims3d?: number; tours?: number;
  examMinutes?: number; passingScore?: number; links?: Record<string, string>;
}
export interface AzureCatalog {
  site: string; updated: string;
  courses: AzureCourse[];
  features: { id: string; icon: string; title: string; text: string }[];
  projects: { id: string; icon: string; title: string; story: string; outcome: string; level: string; exams: string[]; steps: number; url: string }[];
  simulations: { q: string; emoji: string; url: string }[];
}
export interface BlogSeries {
  id: string; title: string; description: string; url: string; parts: number; minutes: number; updated: string;
  first: { title: string; url: string } | null; partTitles: string[];
}

async function fetchJson<T>(url: string, fallback: T, check: (d: any) => boolean): Promise<{ data: T; live: boolean }> {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const d = await r.json();
    if (!check(d)) throw new Error('unexpected shape');
    return { data: d as T, live: true };
  } catch (e) {
    console.warn(`[catalog] ${url} unavailable (${(e as Error).message}), using the committed snapshot`);
    return { data: fallback, live: false };
  }
}

let cache: Promise<{ azure: AzureCatalog; series: BlogSeries[] }> | null = null;
/** Once per build. */
export function loadSources() {
  return (cache ??= Promise.all([
    fetchJson<AzureCatalog>(`${BRAND.azure}/catalog.json`, azureSnapshot as AzureCatalog, (d) => Array.isArray(d?.courses)),
    fetchJson<BlogSeries[]>(`${BRAND.blog}/series.json`, seriesSnapshot as BlogSeries[], (d) => Array.isArray(d)),
  ]).then(([a, s]) => ({ azure: a.data, series: s.data })));
}

/* ------------------------------------------------------------ one list */

export type Kind = 'course' | 'simulation' | 'project' | 'series' | 'track';
export type Topic = 'azure' | 'ai' | 'security' | 'github' | 'architecture' | 'dotnet-mobile' | 'python';

export interface Item {
  id: string;
  kind: Kind;
  topic: Topic;
  title: string;
  /** Short code or badge, e.g. AZ-900. */
  badge?: string;
  provider: string;
  text: string;
  url?: string;
  image?: string;
  icon: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Mixed';
  live: boolean;
  /** Live courses only: what the site-wide totals add up. */
  lessons?: number;
  questions?: number;
  /** Facts shown on the card, e.g. "79 lessons". */
  facts: string[];
  /** Searchable words. */
  keywords: string;
}

export const KIND_LABEL: Record<Kind, string> = {
  course: 'Course', simulation: 'Simulation', project: 'Guided project', series: 'Blog series', track: 'System Design',
};
export const KIND_PLURAL: Record<Kind, string> = {
  course: 'Courses', simulation: 'Simulations', project: 'Guided projects', series: 'Blog series', track: 'System Design tracks',
};
export const TOPIC_LABEL: Record<Topic, string> = {
  python: 'Python',
  azure: 'Azure', ai: 'AI & agents', security: 'Security', github: 'GitHub & Copilot', architecture: 'Architecture', 'dotnet-mobile': '.NET & mobile',
};

const topicOfCode = (code: string): Topic =>
  code.startsWith('GH') ? 'github' : code.startsWith('SC') ? 'security' : /^(AI|AB)/.test(code) ? 'ai' : 'azure';
const topicOfSeries = (s: BlogSeries): Topic => {
  const t = `${s.id} ${s.title}`.toLowerCase();
  if (/agent|ai|copilot/.test(t)) return /copilot|agents-md/.test(t) ? 'github' : 'ai';
  if (/mobile|minimal-api|legacy|\.net|dotnet/.test(t)) return 'dotnet-mobile';
  return 'azure';
};
const n = (v: number | undefined, label: string) => (v ? [`${v} ${label}`] : []);
const hours = (min: number) => (min >= 60 ? `${Math.round(min / 60)} h read` : `${min} min read`);

/** How the cards of each section on this site look. */
const SECTION: Record<SiteCourse['section'], { topic: Topic; provider: string; level: Item['level']; fact: string; words: string }> = {
  mobile: { topic: 'architecture', provider: 'Mobile System Design', level: 'Intermediate', fact: 'Simulate on Azure', words: 'mobile system design azure architecture' },
  'ai-design': { topic: 'ai', provider: 'AI System Design', level: 'Intermediate', fact: 'Simulate on Azure', words: 'ai system design azure architecture agents llm' },
  ai: { topic: 'ai', provider: 'AI', level: 'Intermediate', fact: 'Live simulations', words: 'ai llm tokens cost agents' },
  security: { topic: 'security', provider: 'Security', level: 'Mixed', fact: 'Attack simulations', words: 'cyber security phishing scam whatsapp sim swap qr code invoice fraud employees company family beginner expert' },
};

export async function loadCatalog() {
  const { azure, series } = await loadSources();
  const items: Item[] = [];

  for (const c of azure.courses) {
    const live = c.status === 'live';
    items.push({
      id: `course-${c.slug}`, kind: 'course', topic: topicOfCode(c.code), title: c.name, badge: c.code,
      provider: 'Azure', text: c.blurb, url: live ? c.url : undefined, image: live ? c.image : undefined,
      icon: c.code.startsWith('GH') ? '⌥' : c.code.startsWith('SC') ? '⛨' : /^(AI|AB)/.test(c.code) ? '✦' : '☁',
      level: c.difficulty, live, ...(live && { lessons: c.lessons, questions: c.questions }),
      facts: live ? [...n(c.lessons, 'lessons'), ...n(c.questions, 'questions'), ...n(c.labs, 'labs'), ...n(c.sims3d, '3D scenes')] : [c.next ? 'Up next' : 'Coming soon', c.level],
      keywords: `${c.code} ${c.name} ${c.blurb} ${c.level} microsoft certification exam`.toLowerCase(),
    });
  }
  // Python (this site): live courses link to their page; planned ones show as coming soon.
  for (const c of PY_COURSES) {
    const live = c.status === 'live';
    const lessons = live ? allLessonRefs().filter((r) => r.course.code === c.code).length : 0;
    const questions = live ? questionPool(c).length : 0;
    items.push({
      id: `py-${c.slug}`, kind: 'course', topic: 'python', title: c.name, badge: c.code, provider: 'Python', text: c.blurb,
      url: live ? `/python/${c.slug}/` : undefined, icon: c.icon, level: c.difficulty, live, ...(live && { lessons, questions }),
      facts: live ? [`${lessons} lessons`, `${questions} questions`, 'Live Python editor'] : ['Coming soon', c.tier],
      keywords: `${c.code} ${c.name} ${c.blurb} python course`.toLowerCase(),
    });
  }
  // System Design, AI and Security (this site): every live course in src/data/site-courses.ts.
  for (const { course: d, section } of SITE_COURSES) {
    const look = SECTION[section];
    const lessons = domainLessons(d);
    const questions = lessons.reduce((n, r) => n + r.lesson.quiz.length, 0);
    items.push({
      id: `${section}-${d.slug}`, kind: 'course', topic: look.topic, title: section === 'mobile' ? `${d.title} app system design` : section === 'ai-design' ? `${d.title} system design` : d.title, badge: d.code, provider: look.provider,
      text: section === 'mobile' ? d.page?.subtitle ?? d.line : d.line, url: domainHref(d), icon: d.icon, level: look.level, live: true, lessons: lessons.length, questions,
      facts: [`${lessons.length} lessons`, `${questions} questions`, look.fact, ...(d.exam ? ['Certificate'] : [])],
      keywords: `${d.code} ${d.title} ${d.line} ${d.teaches.join(' ')} ${look.words} course`.toLowerCase(),
    });
  }
  for (const s of azure.simulations) {
    items.push({
      id: `sim-${s.url}`, kind: 'simulation', topic: 'azure', title: s.q, provider: 'Azure Simulator', text: 'One click and you see the consequence, no Azure account needed.',
      url: s.url, icon: s.emoji, level: 'Beginner', live: true, facts: ['Interactive', 'No account'], keywords: `${s.q} simulator simulation what if`.toLowerCase(),
    });
  }
  for (const p of azure.projects) {
    items.push({
      id: `project-${p.id}`, kind: 'project', topic: 'azure', title: p.title, provider: 'Azure', text: p.story,
      url: p.url, icon: p.icon, level: p.level === 'Beginner' ? 'Beginner' : 'Intermediate', live: true,
      facts: [`${p.steps} labs`, p.exams.map((e) => e.toUpperCase()).join(', ')], keywords: `${p.title} ${p.story} ${p.outcome} project lab`.toLowerCase(),
    });
  }
  for (const s of series) {
    items.push({
      id: `series-${s.id}`, kind: 'series', topic: topicOfSeries(s), title: s.title, provider: 'MSDEVBUILD Blog', text: s.description,
      url: s.url, icon: '✎', level: 'Mixed', live: true, facts: [`${s.parts} parts`, hours(s.minutes)],
      keywords: `${s.title} ${s.description} ${s.partTitles.join(' ')} series blog`.toLowerCase(),
    });
  }
  for (const g of SYSTEM_DESIGN) {
    const levels = new Set(g.topics.map((t) => t.level));
    items.push({
      id: `track-${g.id}`, kind: 'track', topic: g.id === 'ai' ? 'ai' : g.id === 'azure' ? 'azure' : g.id === 'mobile' ? 'dotnet-mobile' : 'architecture',
      title: `System Design: ${g.title}`, provider: 'MSDEVBUILD', text: g.summary, url: `/system-design/#${g.id}`, icon: g.icon,
      level: levels.size === 1 ? [...levels][0] : 'Mixed', live: true, facts: [`${g.topics.length} topics`],
      keywords: `${g.title} ${g.summary} ${g.topics.map((t) => t.title).join(' ')} system design`.toLowerCase(),
    });
  }

  const liveCourses = azure.courses.filter((c) => c.status === 'live');
  // Courses, lessons and questions count every course card, so a headline can never
  // disagree with the list under it. Labs and 3D scenes exist only on the Azure site.
  const courses = items.filter((i) => i.kind === 'course');
  const live = courses.filter((i) => i.live);
  const totals = {
    courses: live.length,
    planned: courses.length - live.length,
    lessons: live.reduce((s, c) => s + (c.lessons ?? 0), 0),
    questions: live.reduce((s, c) => s + (c.questions ?? 0), 0),
    labs: liveCourses.reduce((s, c) => s + (c.labs ?? 0), 0),
    sims3d: liveCourses.reduce((s, c) => s + (c.sims3d ?? 0), 0),
    simulations: azure.simulations.length,
    projects: azure.projects.length,
    series: series.length,
    seriesParts: series.reduce((s, x) => s + x.parts, 0),
  };
  return { items, azure, series, totals, liveCourses };
}
