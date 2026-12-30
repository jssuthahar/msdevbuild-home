/**
 * Security section (/security/) and its first course, SEC-101 Spot and stop cyber attacks.
 * Same course shape as the AI and System Design courses (SdDomain), so it reuses the shared lesson page,
 * sidebar, progress, quizzes, dashboard, exam and certificate; its hub is /security/.
 * Lessons: lessons-*.ts. Levels, home and company advice: guide.ts. Videos and step-by-step replays: attack-simulations.ts.
 *
 * Expert facts were checked against Microsoft Learn on 29 December 2026.
 */
import type { SdDomain } from '../system-design/mobile';
import { SEC_START, SEC_PHONE } from './lessons-phone';
import { SEC_MONEY, SEC_COMPUTER } from './lessons-money';
import { SEC_PEOPLE } from './lessons-people';
import { SEC_WORK, SEC_RESPONSE } from './lessons-work';
import { GUIDE } from './guide';

export type { SecLesson } from './types';
export { GUIDE };

export const SECURITY_SECTION = { label: 'Security', crumb: 'Security', href: '/security/' };
const base = '/security/spot-and-stop-cyber-attacks/';

export const SEC_COURSE: SdDomain = {
  slug: 'cyber-attacks',
  base,
  hub: SECURITY_SECTION,
  code: 'SEC-101',
  icon: '🛡️',
  title: 'Spot and stop cyber attacks',
  line: 'Play real attack tricks on pretend screens, then learn to stop them. For individuals and companies, beginner to expert.',
  teaches: ['Phishing', 'Phone and money scams', 'Attacks at work', 'What to do if hacked'],
  // Same numbers as SEC_EXAM.modes.cert (exam.ts).
  exam: { questions: 25, minutes: 30, pass: 70 },
  tools: [{ icon: '🎬', label: 'All 12 attacks, step by step', href: `${base}playground/` }, { icon: '🗺️', label: 'All attacks on one page', href: `${base}attack-map/` }],
  page: {
    heading: 'Spot and stop cyber attacks',
    subtitle: 'Learn how today’s attacks really work by living through them: fake bank calls, WhatsApp ghosts, QR stickers, fake robot checks, login codes and false invoices. You make every choice on a pretend phone or computer, see what the attacker gets, and learn how to stop it at home and at work.',
    objectives: [
      'Recognise 12 newer attacks by the three signs they share',
      'Stop scams that use fear, hope, love and shame instead of technology',
      'Choose the safe next step on a phone, a computer and at work',
      'Find out how an account was hacked: Facebook, WhatsApp, email or bank',
      'Lock your phone number, email, bank card and WhatsApp',
      'Handle a hacked account in the first 30 minutes',
      'Turn five habits into a team routine',
      'Stop invoice fraud with one phone call and two approvals',
      'Explain why a passkey stops fake pages, but not device code phishing',
      'Choose, test and roll out the right control for each attack',
    ],
    hours: 4,
    updated: '2026-12-30',
    og: { image: '/og/security/spot-and-stop-cyber-attacks/og.png', alt: 'Play the attack. Then beat it. A free MSDEVBUILD course with 12 cyber attacks, videos and solutions.' },
  },
  modules: [
    { id: 'start', title: 'How attacks work', lessons: SEC_START },
    { id: 'phone', title: 'Attacks on your phone', lessons: SEC_PHONE },
    { id: 'money', title: 'Attacks on your money', lessons: SEC_MONEY },
    { id: 'people', title: 'Scams that target people', lessons: SEC_PEOPLE },
    { id: 'computer', title: 'Attacks on your computer', lessons: SEC_COMPUTER },
    { id: 'work', title: 'Attacks at work', lessons: SEC_WORK },
    { id: 'response', title: 'When an attack gets through', lessons: SEC_RESPONSE },
  ],
};

/** Two ways through the course, by lesson slug. */
export const SEC_PATHS = [
  { id: 'individual', icon: '🏠', title: 'For you and your family', line: 'Everyday words, no IT knowledge. Start here if you want to protect yourself, your parents or your children.', slugs: ['how-cyber-attacks-work', 'how-accounts-get-hacked', 'whatsapp-linked-device-scam', 'call-forwarding-code-scam', 'fake-phone-tower-sms', 'tap-your-card-scam', 'merge-call-scam', 'qr-code-scam', 'digital-arrest-scam', 'job-task-scam', 'investment-love-scam', 'ai-voice-video-scam', 'loan-app-photo-blackmail', 'browser-hijack', 'sim-swap-attack', 'account-hacked-what-to-do'] },
  { id: 'company', icon: '🏢', title: 'For your company', line: 'For staff, finance, team leads and IT. Play one simulation together in each team meeting.', slugs: ['how-cyber-attacks-work', 'how-accounts-get-hacked', 'fake-captcha-attack', 'fake-ai-extension', 'browser-hijack', 'invoice-bank-details-fraud', 'ai-voice-video-scam', 'fake-it-helpdesk', 'device-code-phishing', 'account-hacked-what-to-do', 'security-controls-for-it-teams'] },
];
