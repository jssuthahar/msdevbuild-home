/**
 * What search and answer engines read about the community (/u/, /u/in/{country}/, /llms.txt).
 * One source for the visible answers and the FAQPage data, so the two never differ.
 * Only members who allow search engines are counted.
 */
import { nameOf } from '@msdevbuild/config/country';
import type { PublicProfile } from './public-profile';
import { parseSkills } from './pro';
import { VERIFIED_MEANS } from './verified';

/** A country page with fewer members is thin: it stays out of search, the sitemap and the breadcrumbs. */
const COUNTRY_MIN = 3;

export const searchable = (all: PublicProfile[]) => all.filter((p) => p.searchable !== 'no');

/** Searchable members per country code, most first. */
export function countryCounts(all: PublicProfile[]): [string, number][] {
  const m = new Map<string, number>();
  for (const p of searchable(all)) if (p.country) m.set(p.country, (m.get(p.country) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]);
}
export const isIndexableCountry = (n: number) => n >= COUNTRY_MIN;

/** Skills by number of members, most first. Spelling differences in case count as one skill. */
export function skillCounts(people: PublicProfile[]): { label: string; n: number }[] {
  const m = new Map<string, { label: string; n: number }>();
  for (const p of people) for (const s of parseSkills(p.skills)) {
    const k = s.toLowerCase();
    m.set(k, { label: m.get(k)?.label ?? s, n: (m.get(k)?.n ?? 0) + 1 });
  }
  return [...m.values()].sort((a, b) => b.n - a.n);
}

const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0] ?? '');

/** Each answer opens with the direct answer, then the detail. */
export function communityFaq(all: PublicProfile[]): { q: string; a: string }[] {
  const people = searchable(all);
  const countries = countryCounts(all).map(([cc]) => nameOf(cc).replace(/^(?=United |Netherlands|Philippines|Maldives)/, 'the '));
  const skills = skillCounts(people).slice(0, 6).map((s) => s.label);
  const from = countries.length > 8 ? `${countries.slice(0, 8).join(', ')} and other countries` : list(countries);
  return [
    { q: 'What is the MSDEVBUILD community?', a: `The MSDEVBUILD community is a free public directory of engineers, students and IT professionals who learn on MSDEVBUILD.${from ? ` Members come from ${from}.` : ''} A profile can show skills, experience, projects, certifications and badges.` },
    ...(skills.length > 2 ? [{ q: 'Which skills do MSDEVBUILD members have?', a: `The skills members list most often are ${list(skills)}. Members add their own skills.` }] : []),
    { q: 'How do I find a developer by skill or country?', a: 'Type a skill, role, company or city in the search box on this page, or choose a country. Open a profile to see that person’s experience, and the LinkedIn, GitHub or website links they chose to share.' },
    { q: 'How do I create a free developer profile?', a: 'Sign in with Google, open My profile, choose a username and press Publish. Your page goes live at msdevbuild.com/u/your-username. It is free, and nothing is public until you publish.' },
    { q: 'What does Verified mean on a profile?', a: `Verified means the member passed the final exam of an MSDEVBUILD course and claimed the certificate, or completed every lesson of a course. ${VERIFIED_MEANS}` },
    { q: 'Can I keep my profile out of Google and AI answers?', a: 'Yes. Turn off “Show my profile in search engines” in My profile. Your page then asks search engines not to list it and leaves this directory, and people with the link can still open it. You can also take the profile down at any time.' },
  ];
}
