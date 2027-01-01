/**
 * What the one MSDEVBUILD app opens: every site and section. Used by /app/ (the install page,
 * which becomes the launcher inside the installed app) and by the strip under the header (AppSwitch).
 * `strip` = also shown in that strip. The other sites are covered by the app through
 * scope_extensions in public/manifest.webmanifest.
 */
import { BRAND } from '@msdevbuild/config';

export interface AppSite { label: string; icon: string; href: string; desc: string; strip?: boolean }

export const APP_SITES: AppSite[] = [
  { label: 'Home', icon: '🏠', href: '/', desc: 'Everything on MSDEVBUILD, in one place', strip: true },
  { label: 'Azure', icon: '☁️', href: `${BRAND.azure}/`, desc: 'Certification courses, simulators and mock exams', strip: true },
  { label: 'Practice Azure portal', icon: '🖥️', href: `${BRAND.azure}/portal/`, desc: 'Create, break and fix resources, free' },
  { label: 'Blog', icon: '📝', href: `${BRAND.blog}/`, desc: 'Articles and series by Suthahar', strip: true },
  { label: 'Python', icon: '🐍', href: '/python/', desc: 'Learn by running real code' },
  { label: 'System Design', icon: '🏗️', href: '/system-design/', desc: 'Design real apps, step by step' },
  { label: 'AI', icon: '🤖', href: '/ai/', desc: 'Practical AI courses with live simulations' },
  { label: 'Security', icon: '🛡️', href: '/security/', desc: 'Spot and stop cyber attacks' },
  { label: 'My profile', icon: '👤', href: '/profile/', desc: 'Your progress and certificates' },
];
