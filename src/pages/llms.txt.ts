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
import { PY_COURSES, PY_ROADMAPS, CAREERS, allLessonRefs, plain, DISCLAIMER } from '../data/python';
import { MOBILE_DOMAINS, domainHref, domainLessons, isLive } from '../data/system-design/mobile';
import { SITE_COURSES } from '../data/site-courses';
import { SEC_COURSE } from '../data/security';
import { AIC_COURSE } from '../data/ai/cost-optimization';
import { AI_PLANNED } from '../data/ai';
import { nameOf } from '@msdevbuild/config/country';
import { listPublicProfiles } from '../lib/public-profile';
import { communityFaq, countryCounts, isIndexableCountry } from '../lib/community-seo';

export const GET: APIRoute = async () => {
  const { azure, series, totals } = await loadCatalog();
  const aiDesign = SITE_COURSES.filter((c) => c.section === 'ai-design').map((c) => c.course);
  const members = await listPublicProfiles();
  const lines = [
    `# ${BRAND.org} (${BRAND.orgFull})`,
    '',
    `> ${SITE.description}`,
    '',
    `MSDEVBUILD is built and written by ${BRAND.author}, ${BRAND.authorTitle} (${BRAND.authorLocation}). Everything is free; an account is optional and works across all MSDEVBUILD sites.`,
    '',
    `In numbers: ${totals.courses} free courses with ${totals.lessons} lessons and ${totals.questions} practice questions, ${totals.labs} guided Azure labs and ${totals.simulations} simulations. Subjects: Azure, AI, GitHub, Python, System Design and Security.`,
    '',
    '## Sites',
    `- [Home](${SITE.url}/): all courses, System Design, AI, Security, member profiles, one account for every site`,
    `- [Python](${SITE.url}/python/): free interactive Python, from zero to job-ready, with live code in every lesson`,
    `- [Azure](${BRAND.azure}/): Azure certification lessons and practice exams, starting with AZ-900`,
    `- [Practice Azure portal](${BRAND.azure}/portal/): a free portal and Cloud Shell in the browser to create, break and fix resources, with labs. No Azure account, and not affiliated with Microsoft`,
    `- [Full content](${SITE.url}/llms-full.txt): the answer and explanation of every Python, System Design, AI and Security lesson in one file`,
    `- [Site map](${SITE.url}/sitemap/), [Privacy Policy](${SITE.url}/privacy/), [Data Protection](${SITE.url}/data-protection/)`,
    `- [Blog](${BRAND.blog}/): engineering articles on .NET, MAUI, Flutter, Azure and AI (full text: ${BRAND.blog}/llms-full.txt)`,
    '',
    `## System Design (${topicCount} topics)`,
    ...SYSTEM_DESIGN.map((g) => `- [${g.title}](${SITE.url}/system-design/#${g.id}): ${g.summary}`),
    '',
    '## Mobile System Design (free, hands-on)',
    `Mobile system design taught through real app domains, each designed end to end on Azure for iOS, Android, .NET MAUI, Flutter and React Native developers. The apps in the lessons are invented; no real company is described. Hub: ${SITE.url}/system-design/mobile/`,
    ...MOBILE_DOMAINS.filter(isLive).flatMap((d) => [
      `- [${d.code} ${d.page?.heading ?? d.title}](${SITE.url}${domainHref(d)}): ${d.line} ${domainLessons(d).length} lessons${d.exam ? `, a ${d.exam.questions}-question exam and a practice certificate` : ''}.`,
      // Only taxi booking has a playground (see [domain]/playground.astro).
      ...(d.slug === 'taxi-booking' ? [`- [${d.title} system design playground](${SITE.url}${domainHref(d)}playground/): run the design in a small city, break it and watch the numbers`] : []),
    ]),
    `- Planned domains: ${MOBILE_DOMAINS.filter((d) => !isLive(d)).map((d) => `${d.code} ${d.title}`).join('; ')}`,
    ...MOBILE_DOMAINS.filter(isLive).flatMap((d) => [
      '',
      `### ${d.code} ${d.title} lessons (30-second answers)`,
      ...domainLessons(d).map((r) => `- [${r.lesson.title}](${SITE.url}${r.href}): ${plain(r.lesson.answer)}`),
    ]),
    '',
    '## AI System Design (free, hands-on)',
    `Whole AI products designed end to end on Azure. Hub: ${SITE.url}/system-design/ai/`,
    ...aiDesign.map((d) => `- [${d.code} ${d.page?.heading ?? d.title}](${SITE.url}${domainHref(d)}): ${d.line} ${domainLessons(d).length} lessons${d.exam ? `, a ${d.exam.questions}-question exam and a practice certificate` : ''}.`),
    ...aiDesign.flatMap((d) => [
      '',
      `### ${d.code} ${d.title} lessons (30-second answers)`,
      ...domainLessons(d).map((r) => `- [${r.lesson.title}](${SITE.url}${r.href}): ${plain(r.lesson.answer)}`),
    ]),
    '',
    `## Azure courses (free, ${SITE.url}/courses/)`,
    ...azure.courses.filter((c) => c.status === 'live').map((c) => `- [${c.code}: ${c.name}](${c.url}): ${c.blurb} ${c.lessons} lessons, ${c.questions} practice questions, ${c.labs} labs.`),
    `- Planned: ${azure.courses.filter((c) => c.status !== 'live').map((c) => c.code).join(', ')}`,
    '',
    '## Python (free, interactive)',
    `Learn Python from zero to job-ready at ${SITE.url}/python/. Every lesson runs real Python 3 in the browser (Pyodide), animates the code ("code comes alive": variables as jars, loops, function machines), and ends with a coding challenge checked by tests and a quiz. ${DISCLAIMER}`,
    `- [Python home](${SITE.url}/python/): why Python matters in the AI era, roadmaps, courses`,
    `- [Python roadmaps](${SITE.url}/python/roadmaps/): start with Python Core, then ${PY_ROADMAPS.map((r) => r.name).join(', ')}`,
    `- [Python playground](${SITE.url}/python/playground/): online Python editor with several files, input(), numpy, pandas and matplotlib`,
    `- [Robot Maze](${SITE.url}/python/labs/robot-maze/): a game that teaches functions, for and while loops and if/else`,
    `- [Python certificate](${SITE.url}/python/certificate/): pass the PY-101 or PY-401 final exam (70%+) to get a free certificate with a verifiable ID, PDF download and LinkedIn link`,
    ...PY_COURSES.filter((c) => c.status === 'live').map((c) => `- [${c.code} ${c.name}](${SITE.url}/python/${c.slug}/): ${c.blurb}`),
    '',
    ...PY_COURSES.filter((c) => c.status === 'live').flatMap((c) => [
      '',
      `### ${c.code} ${c.name} lessons (30-second answers)`,
      ...allLessonRefs().filter((r) => r.course.slug === c.slug).map((r) => `- [${r.lesson.title}](${SITE.url}${r.href}): ${plain(r.lesson.answer)}`),
    ]),
    '',
    '### Python career paths',
    ...CAREERS.map((c) => `- [${c.title}](${SITE.url}/python/careers/${c.slug}/): ${c.tagline}`),
    `- Planned Python courses: ${PY_COURSES.filter((c) => c.status !== 'live').map((c) => `${c.code} ${c.name}`).join('; ')}`,
    '',
    '## AI',
    `- [AI courses](${SITE.url}/ai/): hands-on AI engineering, one skill per course, learned in live simulations`,
    `- [${AIC_COURSE.code} ${AIC_COURSE.title}](${SITE.url}${AIC_COURSE.base}): ${AIC_COURSE.line}`,
    `- [${AIC_COURSE.title} playground](${SITE.url}${AIC_COURSE.base}playground/): live token bill, token calculator, cost log and platform builder`,
    ...(AIC_COURSE.exam ? [`- [${AIC_COURSE.code} certificate](${SITE.url}${AIC_COURSE.base}certificate/): pass the final exam (70%+) for a free certificate with a verifiable ID`] : []),
    `- Planned AI courses: ${AI_PLANNED.map((c) => c.title).join('; ')}`,
    '',
    `### ${AIC_COURSE.code} ${AIC_COURSE.title} lessons (30-second answers)`,
    ...domainLessons(AIC_COURSE).map((r) => `- [${r.lesson.title}](${SITE.url}${r.href}): ${plain(r.lesson.answer)}`),
    '',
    '## Security',
    `- [${SEC_COURSE.code} ${SEC_COURSE.title}](${SITE.url}${SEC_COURSE.base}): ${SEC_COURSE.line}`,
    `- [${SEC_COURSE.code} certificate](${SITE.url}${SEC_COURSE.base}certificate/): pass the final exam (70%+) for a free certificate with a verifiable ID`,
    '',
    `### ${SEC_COURSE.code} lessons (30-second answers)`,
    ...domainLessons(SEC_COURSE).map((r) => `- [${r.lesson.title}](${SITE.url}${r.href}): ${plain(r.lesson.answer)}`),
    '',
    '## Blog series',
    ...series.map((s) => `- [${s.title}](${s.url}): ${s.description} (${s.parts} parts)`),
    '',
    '## Community',
    `- [Members](${SITE.url}/u/): public profiles members chose to publish, at ${SITE.url}/u/{username}/`,
    ...countryCounts(members).filter(([, n]) => isIndexableCountry(n)).map(([cc]) => `- [Members in ${nameOf(cc)}](${SITE.url}/u/in/${cc.toLowerCase()}/)`),
    `- [List of profiles](${SITE.url}/sitemap-profiles.xml): only members who allow search engines`,
    '',
    ...communityFaq(members).flatMap((f) => [`### ${f.q}`, f.a, '']),
    '',
    '## FAQ',
    ...FAQ.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
