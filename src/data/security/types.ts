/**
 * SEC-101 lesson shape: the shared SdLesson flow plus three simulations and two practical sections.
 *   play   🎮 Simulation: you are the target and choose what to do on every screen
 *   lab    🧪 Practice Lab: switch defences on, launch the attack, see where it stops
 *   spot   🔎 Real or trick?: sort messages
 *   doDont, solve: "Do and don't" and "Real problem: how to solve it"
 * Awareness only: pretend screens. No working command, code, link or tool, and none should be added.
 */
import type { SdLesson } from '../system-design/mobile/types';
import type { LessonActs } from '../ai/activities';

export type App = 'chat' | 'sms' | 'call' | 'mail' | 'browser' | 'settings' | 'desk' | 'place';

export interface PlayChoice {
  t: string;
  /** safe ends the attack (or goes to the next event), slow stays on this screen, bad goes one step deeper. */
  kind: 'safe' | 'slow' | 'bad';
  say: string;
  /** What the attacker gets from a bad choice. */
  lost?: string;
}
export interface PlayScene {
  app: App;
  /** Sender, caller, web address or place. */
  from: string;
  lines: string[];
  /** What the attacker is doing at this moment. */
  attacker: string;
  ask: string;
  /** 0 safe, 1 careful, 2 danger, 3 lost. */
  risk: 0 | 1 | 2 | 3;
  choices: PlayChoice[];
}
export interface Play {
  /** attack: one attack that goes deeper, the last scene is the recovery. day: separate events, every choice moves on. */
  mode?: 'attack' | 'day';
  intro: string;
  scenes: PlayScene[];
}

export interface Defence {
  icon: string;
  name: string;
  /** The attack step it stops (1-based). 0 = it feels safe but does not stop this attack. */
  at: number;
  why: string;
}
export interface DefenceLab { intro: string; stages: { icon: string; name: string; text: string }[]; defences: Defence[] }

export interface SpotItem { app: App; from: string; text: string; trick: boolean; why: string }

export interface SecLesson extends SdLesson {
  /** Id in attack-simulations.ts or lesson-films.ts: the lesson's video. */
  attack?: string;
  play: Play;
  lab: DefenceLab;
  spot: SpotItem[];
  acts: LessonActs;
  doDont: { dos: string[]; donts: string[] };
  solve: { problem: string; steps: { when: string; what: string }[] };
}

/* Short builders, so the lesson files read like a script. */
export const bad = (t: string, say: string, lost?: string): PlayChoice => ({ t, kind: 'bad', say, lost });
export const safe = (t: string, say: string): PlayChoice => ({ t, kind: 'safe', say });
export const slow = (t: string, say: string): PlayChoice => ({ t, kind: 'slow', say });
export const scene = (app: App, from: string, lines: string[], risk: PlayScene['risk'], attacker: string, ask: string, ...choices: PlayChoice[]): PlayScene => ({ app, from, lines, risk, attacker, ask, choices });
export const stage = (icon: string, name: string, text: string) => ({ icon, name, text });
export const def = (icon: string, name: string, at: number, why: string): Defence => ({ icon, name, at, why });
export const trick = (app: App, from: string, text: string, why: string): SpotItem => ({ app, from, text, trick: true, why });
export const real = (app: App, from: string, text: string, why: string): SpotItem => ({ app, from, text, trick: false, why });
export const step = (when: string, what: string) => ({ when, what });
export const lesson = (x: Omit<SecLesson, 'tabs'>): SecLesson => ({ ...x, tabs: [] });

const ML = 'https://learn.microsoft.com';
/** Sources, all opened and checked on 29 December 2026. */
export const D = {
  phishing: { label: 'How to protect against phishing attacks', by: 'Microsoft Learn', href: `${ML}/defender-endpoint/malware/phishing` },
  trends: { label: 'Phishing trends and techniques', by: 'Microsoft Learn', href: `${ML}/defender-endpoint/malware/phishing-trends` },
  support: { label: 'Tech support scams', by: 'Microsoft Learn', href: `${ML}/defender-endpoint/malware/support-scams` },
  compromised: { label: 'Respond to a compromised email account', by: 'Microsoft Learn', href: `${ML}/defender-office-365/responding-to-a-compromised-email-account` },
  flows: { label: 'Block authentication flows with Conditional Access', by: 'Microsoft Learn', href: `${ML}/entra/identity/conditional-access/policy-block-authentication-flows` },
  flowsConcept: { label: 'Authentication flows in Conditional Access', by: 'Microsoft Learn', href: `${ML}/entra/identity/conditional-access/concept-authentication-flows` },
  teams: { label: 'Manage external meetings and chat in Teams', by: 'Microsoft Learn', href: `${ML}/microsoftteams/trusted-organizations-external-meetings-chat` },
  edge: { label: 'Manage Microsoft Edge extensions', by: 'Microsoft Learn', href: `${ML}/deployedge/microsoft-edge-manage-extensions-policies` },
  dmarc: { label: 'Set up DMARC', by: 'Microsoft Learn', href: `${ML}/defender-office-365/email-authentication-dmarc-configure` },
  revoke: { label: 'Revoke user access in an emergency', by: 'Microsoft Learn', href: `${ML}/entra/identity/users/users-revoke-access` },
  passkeyEntra: { label: 'Passkeys (FIDO2) in Microsoft Entra ID', by: 'Microsoft Learn', href: `${ML}/entra/identity/authentication/concept-authentication-passkeys-fido2` },
  playbook: { label: 'Phishing investigation playbook', by: 'Microsoft Learn', href: `${ML}/security/operations/incident-response-playbook-phishing` },
  passkeys: { label: 'Passkeys: what you need to know', by: 'UK National Cyber Security Centre', href: 'https://www.ncsc.gov.uk/passkeys' },
  recover: { label: 'Recovering a hacked account', by: 'UK National Cyber Security Centre', href: 'https://www.ncsc.gov.uk/guidance/recovering-a-hacked-account' },
  words: { label: 'Three random words', by: 'UK National Cyber Security Centre', href: 'https://www.ncsc.gov.uk/blog-post/three-random-words-or-thinkrandom-0' },
  nist: { label: 'Digital identity guidelines: passwords', by: 'NIST SP 800-63B', href: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
  spray: { label: 'Password spray investigation', by: 'Microsoft Learn', href: `${ML}/security/zero-trust/security-operations-playbook-password-spray` },
  police: { label: 'Criminals impersonating law enforcement and government officials', by: 'FBI', href: 'https://www.ic3.gov/PSA/2026/PSA260917' },
  i4c: { label: 'Police do not arrest people through video calls (I4C advisory)', by: 'The Tribune', href: 'https://www.tribuneindia.com/news/india/cbi-ed-dont-nab-via-video-calls-advisory-to-curb-digital-arrest/' },
  taskFbi: { label: 'Scammers use work-from-home scams to steal cryptocurrency', by: 'FBI', href: 'https://www.ic3.gov/PSA/2024/PSA240604' },
  taskFtc: { label: 'How to spot and avoid task scams', by: 'US Federal Trade Commission', href: 'https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams' },
  crypto: { label: 'Cryptocurrency investment fraud', by: 'FBI', href: 'https://www.ic3.gov/PSA/2026/PSA260615' },
  romance: { label: 'Romance scams', by: 'FBI', href: 'https://www.ic3.gov/PSA/2021/psa210916' },
  aiFraud: { label: 'Criminals use generative AI for financial fraud', by: 'FBI', href: 'https://www.ic3.gov/PSA/2024/PSA241203' },
  sextortion: { label: 'Photos and videos manipulated for blackmail', by: 'FBI', href: 'https://www.ic3.gov/PSA/2023/psa230605' },
  takedown: { label: 'Take It Down: free help for pictures from under 18', by: 'NCMEC', href: 'https://takeitdown.ncmec.org/' },
  stopncii: { label: 'StopNCII: free help for adults', by: 'SWGfL', href: 'https://stopncii.org/' },
  loanPolicy: { label: 'Personal loan apps: what they may not access', by: 'Google Play', href: 'https://support.google.com/googleplay/android-developer/answer/9876821' },
  chromeClean: { label: 'Remove unwanted ads, pop-ups and malware', by: 'Google Chrome Help', href: 'https://support.google.com/chrome/answer/2765944' },
  chromeNotify: { label: 'Turn notifications on or off', by: 'Google Chrome Help', href: 'https://support.google.com/chrome/answer/3220216' },
  ncsc: { label: 'Phishing scams: how to spot and report them', by: 'UK National Cyber Security Centre', href: 'https://www.ncsc.gov.uk/collection/phishing-scams' },
  whatsapp: { label: 'About linked devices', by: 'WhatsApp Help Center', href: 'https://faq.whatsapp.com/378279804439436' },
  bec: { label: 'Business email compromise', by: 'FBI', href: 'https://www.ic3.gov/PSA/2024/PSA240911' },
  qr: { label: 'Criminals tampering with QR codes', by: 'FBI', href: 'https://www.ic3.gov/PSA/2022/PSA220118' },
  sim: { label: 'Criminals increasing SIM swap schemes', by: 'FBI', href: 'https://www.ic3.gov/PSA/2022/PSA220208' },
};
