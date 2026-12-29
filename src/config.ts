/**
 * msdevbuild.com: site-only config. Brand, social links and Firebase ids
 * come from @msdevbuild/config so every MSDEVBUILD site says the same thing.
 */
import { BRAND, ADSENSE, ANALYTICS } from '@msdevbuild/config';

export const SITE = {
  id: 'home',
  url: 'https://www.msdevbuild.com',
  host: 'www.msdevbuild.com',
  title: 'MSDEVBUILD',
  tagline: 'Learn. Think. Build.',
  /** The home page's own <title> and description (search terms first; the tagline stays on the page). */
  homeTitle: 'Free Azure, Python & System Design Courses | MSDEVBUILD',
  homeDescription:
    'Free Azure certification practice (AZ-900, AZ-104), interactive Python and system design courses, built from real projects by Suthahar Jegatheesan.',
  description:
    'Learn cloud, AI, mobile and system design free with Suthahar Jegatheesan. Practise Azure exams, read real engineering stories, share your profile.',
  lang: 'en',
} as const;

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Courses', href: '/courses/' },
  { label: 'Python', href: '/python/' },
  { label: 'System Design', href: '/system-design/' },
  { label: 'AI', href: '/ai/' },
  { label: 'Security', href: '/security/' },
  { label: 'Community', href: '/u/' },
  { label: 'Azure', href: BRAND.azure, external: true },
  { label: 'Blog', href: BRAND.blog, external: true },
  { label: 'My profile', href: '/profile/' },
] as const;

/** Where the old Blogger posts live since the move (1 Dec 2026). Same paths as on www before. */
export const ARTICLES_HOST = 'https://articles.msdevbuild.com';

/** Where the blog's feed lives; the home page lists its newest posts at build time. */
export const BLOG_FEED = `${BRAND.blog}/rss.xml`;

/**
 * Web API key for the shared project msdevbuild-azure. Public by design (it
 * ships to every browser that signs in) and locked to MSDEVBUILD domains in
 * Google Cloud, but kept out of git like on the blog: .env locally, the
 * FIREBASE_API_KEY secret in CI. Empty = sign-in is hidden, the site still works.
 */
export const FIREBASE_API_KEY = (import.meta.env.PUBLIC_FIREBASE_API_KEY ?? '') as string;

/**
 * Google AdSense: same publisher account as the blog and Azure (approval is
 * account-level and covers msdevbuild.com and its subdomains; ownership via /ads.txt).
 *
 * Rules (same as Azure): ads load only on the live host; personal and
 * user-generated pages stay ad-free; ads never sit inside a form, the chatbot or
 * a card grid, and always carry an "Advertisement" label. ?ads=debug on any page
 * shows grey boxes where units go, with no request to Google.
 *
 * Slots are the blog's existing units (an ad unit works on any site in the account).
 * For separate reporting, create home units in AdSense → Ads → By ad unit and paste
 * their ids here. Empty slot = that unit renders nothing.
 *
 * AdSense console, by hand: Sites → confirm msdevbuild.com is "Ready"; Auto ads for
 * the site with anchor ads on and vignettes off; URL exclusions for adFreePaths;
 * Privacy & messaging → the GDPR message must include msdevbuild.com.
 */
export const ADS = {
  enabled: true,
  /** Publisher account, shared by every MSDEVBUILD site (@msdevbuild/config ADSENSE). */
  client: ADSENSE.client,
  liveHost: 'www.msdevbuild.com',
  slots: {
    display: '6724417913',
    multiplex: '4098254574',
  },
  /**
   * No ads at all on these paths (prefix match; `*` matches one path segment): personal,
   * user-generated, legal and error pages, and tools (exams, certificates, playgrounds).
   */
  adFreePaths: [
    '/profile/', '/u/', '/privacy/', '/data-protection/', '/sitemap/', '/404',
    '/python/playground/', '/python/exam/', '/python/labs/', '/python/certificate/', '/verify/',
    '/system-design/mobile/*/exam/', '/system-design/mobile/*/certificate/', '/system-design/mobile/*/playground/',
    '/system-design/ai-shopping-agent/exam/', '/system-design/ai-shopping-agent/certificate/', '/system-design/ai/*/exam/', '/system-design/ai/*/certificate/',
    '/ai/*/exam/', '/ai/*/certificate/', '/ai/*/playground/',
    '/security/*/exam/', '/security/*/certificate/', '/security/*/playground/',
  ],
  /**
   * No ads on exactly these pages (not their children). The System Design hubs still list mostly
   * "Coming soon" topics, and AdSense treats placeholder pages as thin content, which risks a
   * policy strike on the whole account. Published lessons below them (e.g. MSD-101) show ads.
   * Remove a hub from here once most of its topics are published.
   */
  adFreeExact: ['/system-design/', '/system-design/mobile/', '/system-design/ai/'],
} as const;
const pathRule = (p: string) => new RegExp(`^${p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]+')}`);
const AD_FREE_RULES = ADS.adFreePaths.map((p) => ({ prefix: pathRule(p), bare: pathRule(`${p.replace(/\/$/, '')}$`) }));
export const isAdFreePath = (path: string) =>
  ADS.adFreeExact.some((p) => path === p || path === p.replace(/\/$/, '')) ||
  AD_FREE_RULES.some((r) => r.prefix.test(path) || r.bare.test(path));

/** Google Analytics 4 for this site, from the shared list (@msdevbuild/config ANALYTICS). Live host only. */
// Owner's decision (2 Dec 2026): msdevbuild.com reports into the same GA4 property as Azure.
// Tell the sites apart in GA with the "Hostname" dimension (www.msdevbuild.com vs azure.msdevbuild.com).
export const GA_ID = ANALYTICS.azure;
