/** 3D View of each lesson: which object stands at each of the four attack steps (order = lab.stages), and the opening line. */
import type { Prop } from '../../lib/attack3d/scene';
export const SCENE3D: Record<string, { props: [Prop, Prop, Prop, Prop]; you: string; intro: string }> = {
  'how-cyber-attacks-work': { props: ['mail', 'person', 'laptop', 'money'], you: '🧑 You', intro: 'Follow one fake message from the attacker to your money.' },
  'how-accounts-get-hacked': { props: ['shop', 'keys', 'phone', 'lock'], you: '🔑 Your accounts', intro: 'A shop loses your password. Follow it from door to door.' },
  'whatsapp-linked-device-scam': { props: ['chat', 'laptop', 'phone', 'ghost'], you: '💬 Your chats', intro: 'Watch how the ghost gets into your chats, then lock it out.' },
  'call-forwarding-code-scam': { props: ['parcel', 'phone', 'tower', 'lock'], you: '📞 Your calls', intro: 'Dial the code and see your calls leave.' },
  'fake-phone-tower-sms': { props: ['tower', 'chat', 'laptop', 'card'], you: '💳 Your card', intro: 'Turn off 2G and see the fake tower lose your phone.' },
  'sim-swap-attack': { props: ['person', 'shop', 'phone', 'bank'], you: '🏦 Your account', intro: 'Follow your number to another SIM, then lock it.' },
  'tap-your-card-scam': { props: ['phone', 'shop', 'card', 'atm'], you: '💳 Your card', intro: 'See how a tap in your kitchen reaches a cash machine.' },
  'merge-call-scam': { props: ['person', 'phone', 'chat', 'bank'], you: '🔢 Your code', intro: 'Merge the calls and see who hears the code.' },
  'qr-code-scam': { props: ['sign', 'phone', 'card', 'shop'], you: '💳 Your card', intro: 'Scan the sticker, then try it again with a careful look.' },
  'fake-captcha-attack': { props: ['laptop', 'check', 'keys', 'lock'], you: '🔑 Your logins', intro: 'Follow the click, the paste and the theft.' },
  'fake-ai-extension': { props: ['shop', 'lock', 'laptop', 'mail'], you: '🤐 Your secrets', intro: 'See where your pages go after one “Allow”.' },
  'device-code-phishing': { props: ['mail', 'keys', 'check', 'laptop'], you: '📬 Your mailbox', intro: 'The page is real. Watch whose computer gets in.' },
  'invoice-bank-details-fraud': { props: ['mail', 'laptop', 'check', 'money'], you: '🏢 Your company', intro: 'Pay the false invoice, then add one phone call.' },
  'fake-it-helpdesk': { props: ['mail', 'chat', 'laptop', 'office'], you: '🏢 Your company', intro: 'Accept the “help” and see how far it goes.' },
  'account-hacked-what-to-do': { props: ['lock', 'mail', 'ghost', 'card'], you: '🧑 Your accounts', intro: 'See where a hacker goes next, and where you can cut him off.' },
  'security-controls-for-it-teams': { props: ['chat', 'lock', 'mail', 'money'], you: '🏢 Your company', intro: 'Test your layers: let the first one fail.' },
};
