/**
 * Mobile System Design: System Design → Mobile System Design → domain (taxi booking…) → lessons.
 * A domain without `modules` lessons is listed as "coming soon".
 */
import type { SdLesson, DomainDesign, ShareCard } from './types';
import { TAXI_LESSONS } from './lessons/taxi';
import { TAXI_DEEP_LESSONS } from './lessons/taxi-deep';
import { TAXI_MORE_DEEP, TAXI_INTERVIEW } from './lessons/taxi-more';
import { TAXI_DESIGN } from './taxi-design';

export type { SdLesson, DomainDesign, SimId, ShareCard } from './types';
export { APP_NAME } from './app-name';

export interface SdModule { id: string; title: string; lessons: SdLesson[]; outline?: string[] }
export interface SdDomain {
  slug: string;
  code: string;
  icon: string;
  title: string;
  /** One line on the domain card. */
  line: string;
  /** What this domain teaches that others do not. */
  teaches: string[];
  modules: SdModule[];
  /** The whole design the lessons' Try it tabs draw from. */
  design?: DomainDesign;
  /** Has a certification exam (bank in exam/, keyed by slug). Kept as a flag so pages need not import banks. */
  exam?: { questions: number; minutes: number; pass: number };
  /** Site path when the course lives outside /system-design/mobile/ (e.g. '/system-design/ai-shopping-agent/'). */
  base?: string;
  /** The parent hub for breadcrumbs, menus and "exit" links. Default: Mobile System Design. */
  hub?: { label: string; crumb: string; href: string };
  /** Extra links for the course sidebar's tools list. */
  tools?: { icon: string; label: string; href: string }[];
  /** Course details page. */
  page?: { heading: string; subtitle: string; objectives: string[]; hours: number; updated: string; og?: ShareCard };
}

export const MOBILE_DOMAINS: SdDomain[] = [
  {
    slug: 'taxi-booking', code: 'MSD-101', icon: '🚕', title: 'Taxi booking',
    line: 'Live maps, matching in seconds, exactly-once booking, global scale.',
    teaches: ['Real-time location', 'Geo matching', 'Idempotency', 'Multi-region'],
    design: TAXI_DESIGN,
    exam: { questions: 25, minutes: 30, pass: 70 },
    page: {
      heading: 'Global taxi booking app: the full design',
      subtitle: 'Design a ride app that works in many countries: rider app, driver app, live location, matching, failures and AI, all mapped to Azure. Learn it by running a live city playground.',
      objectives: [
        'Write requirements with real numbers and size the load',
        'Split live streams from exactly-once commands',
        'Design the rider app and the driver app (background GPS, battery, offline)',
        'Run one app in many countries with regions, flags and locale',
        'Map every box to an Azure service and follow a booking end to end',
        'Survive network drops, expired tokens, killed apps, outages and surges',
        'Add AI features safely and review AI-written code',
        'Adapt the design to new problems on your own',
      ],
      hours: 3,
      updated: '2026-12-02',
      og: {
        image: '/og/system-design/mobile/taxi-booking/og.png',
        alt: 'Mobile System Design MSD-101 card: "Design a global taxi booking app". A CityHop phone map with a route and a "Book ride" button, and chips for 14 lessons, a live simulator on Azure, and an exam and certificate.',
      },
    },
    modules: [
      { id: 'global-design', title: 'Global taxi booking design', lessons: TAXI_LESSONS },
      { id: 'deep-dives', title: 'Deep dives: hard problems, solved', lessons: [...TAXI_DEEP_LESSONS, ...TAXI_MORE_DEEP] },
      { id: 'interview', title: 'Interview mastery', lessons: TAXI_INTERVIEW },
    ],
  },
  { slug: 'food-delivery', code: 'MSD-102', icon: '🍜', title: 'Food delivery', line: 'Three-sided marketplace: customer, restaurant, rider.', teaches: ['Order state', 'Batching', 'ETA'], modules: [] },
  { slug: 'e-wallet', code: 'MSD-103', icon: '💳', title: 'E-wallet and QR pay', line: 'Money that never gets lost or doubled, even offline.', teaches: ['Ledgers', 'Offline QR', 'Fraud'], modules: [] },
  { slug: 'chat', code: 'MSD-104', icon: '💬', title: 'Chat app', line: 'Messages in order, delivered once, synced across devices.', teaches: ['Ordering', 'Sync', 'Presence'], modules: [] },
  { slug: 'shopping', code: 'MSD-105', icon: '🛒', title: 'Shopping app', line: 'Fast feeds, a cart that survives, flash-sale traffic.', teaches: ['Caching', 'Inventory', 'Spikes'], modules: [] },
  { slug: 'video', code: 'MSD-106', icon: '🎬', title: 'Short video app', line: 'Upload on bad networks, play instantly, save data.', teaches: ['Chunked upload', 'CDN', 'Prefetch'], modules: [] },
];

export interface SdLessonRef { domain: SdDomain; module: SdModule; lesson: SdLesson; index: number; href: string }

export const domainHref = (d: SdDomain) => d.base ?? `/system-design/mobile/${d.slug}/`;
export const MOBILE_HUB = { label: 'Mobile System Design', crumb: 'Mobile', href: '/system-design/mobile/' };
export const hubOf = (d: SdDomain) => d.hub ?? MOBILE_HUB;
/** The domain name in title case for <title> tags ("Taxi booking" → "Taxi Booking"); small words stay lower case. */
export const domainName = (d: SdDomain) => d.title.split(' ').map((w, i) => (i > 0 && /^(and|or|of|the)$/.test(w) ? w : w[0].toUpperCase() + w.slice(1))).join(' ');
export const isLive = (d: SdDomain) => d.modules.some((m) => m.lessons.length);

export function domainLessons(d: SdDomain): SdLessonRef[] {
  const out: SdLessonRef[] = [];
  for (const module of d.modules) for (const lesson of module.lessons) out.push({ domain: d, module, lesson, index: out.length, href: `${domainHref(d)}${lesson.slug}/` });
  return out;
}
export const allSdLessons = () => MOBILE_DOMAINS.flatMap(domainLessons);
export const liveLessonCount = () => allSdLessons().length;
