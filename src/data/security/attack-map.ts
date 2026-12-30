/** "All attacks on one page" (/security/spot-and-stop-cyber-attacks/attack-map/). `lesson` = the lesson that teaches it; without one, the card stands alone with a source. */
export type Where = 'account' | 'phone' | 'money' | 'people' | 'computer' | 'work';
export const WHERE: { id: Where; icon: string; name: string }[] = [
  { id: 'account', icon: '🔑', name: 'Your accounts' },
  { id: 'phone', icon: '📱', name: 'Your phone' },
  { id: 'money', icon: '💳', name: 'Your money' },
  { id: 'people', icon: '👥', name: 'Your feelings' },
  { id: 'computer', icon: '💻', name: 'Your computer' },
  { id: 'work', icon: '🏢', name: 'Your work' },
];
export interface MapCard { where: Where; icon: string; name: string; starts: string; sign: string; avoid: string; lesson?: string; source?: { label: string; href: string } }
const c = (where: Where, icon: string, name: string, starts: string, sign: string, avoid: string, more?: string | { label: string; href: string }): MapCard =>
  ({ where, icon, name, starts, sign, avoid, ...(typeof more === 'string' ? { lesson: more } : { source: more }) });

export const ATTACK_MAP: MapCard[] = [
  c('account', '🎣', 'Fake message or page (phishing)', 'A message with a story, a hurry and a link', 'It wants a code, a password or a payment', 'Open the app yourself, never the link', 'how-cyber-attacks-work'),
  c('account', '🗄️', 'Leaked password', 'A website loses its customer list', 'Sign-ins you do not know, on several sites', 'A different password for every account', 'how-accounts-get-hacked'),
  c('account', '🎲', 'Guessed password', 'A program tries common passwords and birthdays', 'Many failed sign-in messages', 'Three random words, and a second step', 'how-accounts-get-hacked'),
  c('account', '📲', '“Approve sign-in?” at night', 'Somebody has your password and needs your Yes', 'Requests that you did not start', 'Press No, then change the password', 'how-accounts-get-hacked'),
  c('account', '🆘', 'Account already hacked', 'Any of the attacks on this page', 'New devices, rules or messages you did not make', 'Money, email, sign out, clean up, warn', 'account-hacked-what-to-do'),
  c('phone', '👻', 'WhatsApp ghost', 'A page asks you to enter a code in WhatsApp', 'An unknown linked device', 'Never enter a code from a website', 'whatsapp-linked-device-scam'),
  c('phone', '☎️', 'Call forwarding code', 'A “driver” asks you to dial a star code', 'Your phone is suddenly quiet', 'Dial no codes for strangers', 'call-forwarding-code-scam'),
  c('phone', '📡', 'Fake phone tower', 'A bank text with a link, in your real bank chat', 'A link and a deadline', 'Open the bank’s app. Turn off 2G', 'fake-phone-tower-sms'),
  c('phone', '📶', 'SIM swap', 'A thief moves your number to a new SIM', '“No service” that does not end', 'A PIN at the phone company, no text codes', 'sim-swap-attack'),
  c('phone', '📍', 'Secret tracking', 'A small tag in your bag, or a hidden app', 'An “unknown tracker” alert on your phone', 'Do not ignore the alert. Play the sound, find it. If you feel unsafe, go to the police first', { label: 'Apple: unwanted tracking alerts', href: 'https://support.apple.com/en-us/119874' }),
  c('money', '💳', 'Tap your card', 'A “bank” caller wants your card held to your phone', 'He sends an app by link', 'Hang up, call the number on the card', 'tap-your-card-scam'),
  c('money', '🔀', 'Merge the calls', 'A stranger asks you to join two calls', 'An unknown second number', 'Never merge a call for a stranger', 'merge-call-scam'),
  c('money', '🏷️', 'QR sticker', 'A sticker on top of the real code', 'A strange web address', 'Touch, look, read the address', 'qr-code-scam'),
  c('money', '🛍️', 'Fake shop', 'An advert with a price that is too good', 'Only bank transfer, no real address, a new website', 'Search the shop’s name with the word “scam”. Pay by a method that can be disputed'),
  c('money', '📣', 'Fake advert in the search', 'The first result is a paid copy', 'The address is almost right', 'Type the address, or use a bookmark'),
  c('people', '👮', 'Digital arrest', '“Police” on a video call', '“Tell nobody”', 'Hang up, tell someone, call the police yourself', 'digital-arrest-scam'),
  c('people', '💼', 'Job and task scam', 'Easy work that pays you a little first', 'You must deposit money', 'Never pay to work', 'job-task-scam'),
  c('people', '💞', 'Love and investment scam', 'A “wrong number” becomes a friend', 'Never a meeting, then a money tip', 'Never met? Never send money', 'investment-love-scam'),
  c('people', '🎙️', 'AI voice or face', '“Mum, I had an accident”', 'An unknown number and a hurry', 'Call the saved number, ask for the family word', 'ai-voice-video-scam'),
  c('people', '📇', 'Loan app and photo blackmail', 'An app copies your contacts and photos', '“Pay, or everybody sees it”', 'Do not pay. Save proof, tell someone', 'loan-app-photo-blackmail'),
  c('people', '💸', '“We get your money back”', 'A helper writes to you after a scam', 'A fee before any help', 'Real help does not start with a fee', 'account-hacked-what-to-do'),
  c('computer', '🤖', 'Fake “I am not a robot”', 'A page asks you to paste something', 'Keys to press outside the page', 'Never paste for a website', 'fake-captcha-attack'),
  c('computer', '🧩', 'Fake AI helper', 'A free browser extension', '“Read all your data on all websites”', 'Few extensions, from the real maker', 'fake-ai-extension'),
  c('computer', '🔀', 'Browser hijack', 'You pressed “Allow” or “Quick install”', 'A new start page, or warnings in the corner', 'Remove the cause, then reset', 'browser-hijack'),
  c('computer', '🔒', 'Ransomware', 'An attachment, a stolen login or an old, open system', 'Your files have new names and do not open', 'Keep a backup that is not always connected, and install updates', { label: 'CISA: ransomware guide', href: 'https://www.cisa.gov/stopransomware/ransomware-guide' }),
  c('work', '🎭', 'Login code on the real page', 'A colleague or partner sends you a code', 'You did not start the login', 'Enter only codes that you asked for', 'device-code-phishing'),
  c('work', '🧾', 'New bank account of a supplier', 'A normal email with new bank details', 'A change just before a payment', 'Call the old number, two people approve', 'invoice-bank-details-fraud'),
  c('work', '🎧', 'Fake IT helpdesk', 'A flood of emails, then a friendly helper', 'He contacts you first', 'Call IT on the number you know', 'fake-it-helpdesk'),
  c('work', '🎥', 'The boss on video', 'A secret, urgent payment in a video meeting', '“Tell nobody in the office”', 'Confirm on the office number', 'ai-voice-video-scam'),
];
