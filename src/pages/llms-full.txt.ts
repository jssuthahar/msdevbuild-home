/**
 * /llms-full.txt: the full teaching content of www.msdevbuild.com in one Markdown file, for AI
 * assistants and answer engines (llmstxt.org). /llms.txt is the short map; this is the detail:
 * every Python lesson's answer, explanation, syntax, a runnable example with its real output,
 * and FAQs, plus System Design and the site FAQ. Built from the same data as the pages.
 */
import type { APIRoute } from 'astro';
import { BRAND } from '@msdevbuild/config';
import { SITE } from '../config';
import { FAQ } from '../data/faq';
import { SYSTEM_DESIGN } from '../data/system-design';
import { PY_COURSES, courseLessons, plain, DISCLAIMER } from '../data/python';
import { domainHref, domainLessons } from '../data/system-design/mobile';
import { SITE_COURSES } from '../data/site-courses';

export const GET: APIRoute = () => {
  const live = PY_COURSES.filter((c) => c.status === 'live');
  const out: string[] = [
    `# ${BRAND.org} (${BRAND.orgFull}): full content`,
    '',
    `> Free, practical learning by ${BRAND.author}, ${BRAND.authorTitle}, that helps students and industry professionals build skills in cloud, AI, mobile, Python and system design. Short map: ${SITE.url}/llms.txt`,
    '',
    `Every Python lesson runs real Python 3 in the browser (Pyodide). Example outputs below were produced by running the code. ${DISCLAIMER}`,
    '',
  ];

  for (const c of live) {
    out.push(`## ${c.code} ${c.name}`, '', `URL: ${SITE.url}/python/${c.slug}/`, '', plain(c.blurb), '', `Who it is for: ${c.audience}`, '');
    for (const [i, m] of c.modules.entries()) {
      const refs = courseLessons(c).filter((r) => r.module.id === m.id);
      if (!refs.length) continue;
      out.push(`### Module ${i + 1}: ${m.title}`, '');
      for (const { lesson: l, href } of refs) {
        out.push(
          `#### ${l.title}`, '',
          `URL: ${SITE.url}${href}`, '',
          plain(l.answer), '',
          ...l.explain.map((e) => `- ${plain(e)}`), '',
          'Syntax:', '```python', l.syntax, '```', '',
          'Example:', '```python', l.code, '```', '',
          'Output:', '```text', l.expected, '```', '',
          `Common mistake: ${plain(l.tip)}`, '',
          `In the real world: ${plain(l.realWorld)}`, '',
          ...l.faq.flatMap((f) => [`**Q: ${f.q}**`, `A: ${f.a}`, '']),
        );
      }
    }
  }

  out.push('## System Design', '', `URL: ${SITE.url}/system-design/`, '');
  for (const g of SYSTEM_DESIGN) out.push(`### ${g.title}`, '', g.summary, '', ...g.topics.map((t) => `- ${t.title} (${t.level})`), '');

  out.push('## Mobile System Design', '', `URL: ${SITE.url}/system-design/mobile/`, '', 'Mobile system design taught through real app domains, each designed end to end on Azure. The apps in the lessons are invented; no real company is described.', '');
  const HEAD = { mobile: '', 'ai-design': 'AI System Design', ai: 'AI', security: 'Security' };
  let section = 'mobile';
  for (const c of SITE_COURSES) {
    const d = c.course;
    if (c.section !== section) out.push(`## ${HEAD[c.section]}`, '');
    section = c.section;
    out.push(`### ${d.code} ${d.page?.heading ?? d.title}`, '', `URL: ${SITE.url}${domainHref(d)}`, '', d.page?.subtitle ?? d.line, '');
    for (const { lesson: l, href } of domainLessons(d)) {
      out.push(
        `#### ${l.title}`, '',
        `URL: ${SITE.url}${href}`, '',
        plain(l.answer), '',
        ...l.explain.map((e) => `- ${plain(e)}`), '',
        ...(l.table ? [`| ${l.table.head.join(' | ')} |`, `| ${l.table.head.map(() => '---').join(' | ')} |`, ...l.table.rows.map((r) => `| ${r.join(' | ')} |`), ''] : []),
        `Pro tip: ${plain(l.tip)}`, '',
        `In the real world: ${plain(l.realWorld)}`, '',
        ...l.faq.flatMap((f) => [`**Q: ${f.q}**`, `A: ${plain(f.a)}`, '']),
      );
    }
  }

  out.push('## Frequently asked questions', '');
  for (const f of FAQ) out.push(`### ${f.q}`, '', f.a, '');

  out.push('## Policies', '', `- Privacy Policy: ${SITE.url}/privacy/`, `- Data Protection: ${SITE.url}/data-protection/`, `- Site map: ${SITE.url}/sitemap/`, '');
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
