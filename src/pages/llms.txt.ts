/**
 * /llms.txt: a plain-text map of the site for AI answer engines (llmstxt.org).
 * Names the entity (MSDEVBUILD, Suthahar Jegatheesan) and links every section.
 */
import type { APIRoute } from 'astro';
import { BRAND } from '@msdevbuild/config';
import { SITE } from '../config';
import { SYSTEM_DESIGN, topicCount } from '../data/system-design';
import { FAQ } from '../data/faq';
import { loadCatalog } from '../lib/catalog';

export const GET: APIRoute = async () => {
  const { azure, series } = await loadCatalog();
  const lines = [
    `# ${BRAND.org} (${BRAND.orgFull})`,
    '',
    `> ${SITE.description}`,
    '',
    `MSDEVBUILD is built and written by ${BRAND.author}, ${BRAND.authorTitle} (${BRAND.authorLocation}). Everything is free; an account is optional and works across all MSDEVBUILD sites.`,
    '',
    '## Sites',
    `- [Home](${SITE.url}/): System Design hub, member profiles, one account for every site`,
    `- [Azure Academy](${BRAND.azure}/): Azure certification lessons and practice exams, starting with AZ-900`,
    `- [Blog](${BRAND.blog}/): engineering articles on .NET, MAUI, Flutter, Azure and AI (full text: ${BRAND.blog}/llms-full.txt)`,
    '',
    `## System Design (${topicCount} topics)`,
    ...SYSTEM_DESIGN.map((g) => `- [${g.title}](${SITE.url}/system-design/#${g.id}): ${g.summary}`),
    '',
    `## Courses (free, ${SITE.url}/courses/)`,
    ...azure.courses.filter((c) => c.status === 'live').map((c) => `- [${c.code}: ${c.name}](${c.url}): ${c.blurb} ${c.lessons} lessons, ${c.questions} practice questions, ${c.labs} labs.`),
    `- Planned: ${azure.courses.filter((c) => c.status !== 'live').map((c) => c.code).join(', ')}`,
    '',
    '## Blog series',
    ...series.map((s) => `- [${s.title}](${s.url}): ${s.description} (${s.parts} parts)`),
    '',
    '## Community',
    `- [Members](${SITE.url}/u/): public profiles members chose to publish, at ${SITE.url}/u/{username}/`,
    '',
    '## FAQ',
    ...FAQ.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
