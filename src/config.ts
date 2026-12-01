/**
 * www.msdevbuild.com: site-only config. Brand, social links and Firebase ids
 * come from @msdevbuild/config so every MSDEVBUILD site says the same thing.
 */
import { BRAND } from '@msdevbuild/config';

export const SITE = {
  id: 'home',
  url: 'https://www.msdevbuild.com',
  host: 'www.msdevbuild.com',
  title: 'MSDEVBUILD',
  tagline: 'Learn. Think. Build.',
  description:
    'MSDEVBUILD by Suthahar Jegatheesan: learn cloud, AI, mobile and system design, practise Azure certifications, and read real engineering stories. One free account for every MSDEVBUILD site.',
  lang: 'en',
} as const;

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'System Design', href: '/system-design/' },
  { label: 'Azure Academy', href: BRAND.azure, external: true },
  { label: 'Blog', href: BRAND.blog, external: true },
  { label: 'My profile', href: '/profile/' },
] as const;

/** Where the blog's feed lives; the home page lists its newest posts at build time. */
export const BLOG_FEED = `${BRAND.blog}/rss.xml`;

/**
 * Web API key for the shared project msdevbuild-azure. Public by design (it
 * ships to every browser that signs in) and locked to MSDEVBUILD domains in
 * Google Cloud, but kept out of git like on the blog: .env locally, the
 * FIREBASE_API_KEY secret in CI. Empty = sign-in is hidden, the site still works.
 */
export const FIREBASE_API_KEY = (import.meta.env.PUBLIC_FIREBASE_API_KEY ?? '') as string;
