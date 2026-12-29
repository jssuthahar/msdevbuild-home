/**
 * Attack-and-solution walks for AttackSimulator.astro.
 * Copied from the blog (src/lib/attack-simulations.ts), where the videos in
 * src/assets/security/ are rendered. Change it there first, then copy both here.
 *
 * Written for awareness: each one shows what the victim sees and, in plain
 * words, what it means. No working command, code, link or tool appears here,
 * and none should be added.
 */
export interface AttackStep {
  /** What is on the victim's screen: a heading and a few short lines. */
  screen: [string, ...string[]];
  /** What is really happening. */
  behind: string;
  /** 0 safe, 1 careful, 2 danger, 3 lost. */
  risk: 0 | 1 | 2 | 3;
}
export interface AttackSim {
  id: string;
  emoji: string;
  name: string;
  group: 'Phone' | 'Money' | 'Computer' | 'Work';
  attack: AttackStep[];
  solution: AttackStep[];
  rule: string;
}

export const ATTACK_SIMULATIONS: AttackSim[] = [
  {
    id: 'ghost-device', emoji: '👻', name: 'The ghost on your WhatsApp', group: 'Phone',
    attack: [
      { screen: ['Message from a friend', 'Hey, I found your photo!', 'photo-viewer.example'], behind: 'Your friend’s account was taken first. The message really comes from their phone number.', risk: 1 },
      { screen: ['See the photo', 'Type your phone number to continue'], behind: 'The page passes your number to WhatsApp and asks to link a new device.', risk: 1 },
      { screen: ['Almost there', 'Enter this code in WhatsApp to prove it is you', 'K7Q2-M9XD'], behind: 'This is not a check. It is the key that connects the attacker’s browser to your chats.', risk: 2 },
      { screen: ['WhatsApp', 'Everything looks normal'], behind: 'That is the clever part. You are not logged out. The attacker quietly reads along and writes to your friends.', risk: 3 },
    ],
    solution: [
      { screen: ['WhatsApp asks', 'Link a new device?'], behind: 'Stop and read. Did you open WhatsApp Web yourself, one minute ago? If not, the answer is no.', risk: 1 },
      { screen: ['Settings > Linked devices', 'My laptop', 'Unknown browser > Log out'], behind: 'The ghost has a name in this list. One tap throws it out.', risk: 0 },
      { screen: ['Call your friend', '“Your account is sending strange links.”'], behind: 'Now your friend can throw out the ghost too, and the chain ends with you.', risk: 0 },
    ],
    rule: 'Never type a code from a website into WhatsApp.',
  },
  {
    id: 'fake-robot-check', emoji: '🤖', name: 'The fake “I am not a robot”', group: 'Computer',
    attack: [
      { screen: ['Checking your browser', '☑ I am not a robot'], behind: 'You see this box every day, so your hand clicks before your brain wakes up.', risk: 1 },
      { screen: ['One more step', '1. Open the Run box or Terminal', '2. Paste', '3. Press Enter'], behind: 'The click secretly copied a command. The page now asks you to run it yourself.', risk: 2 },
      { screen: ['Thank you!', 'You are not a robot'], behind: 'You just installed the malware with your own hands. That is why it can slip past protection.', risk: 3 },
      { screen: ['Your computer', 'Nothing looks different'], behind: 'In the background, saved passwords and open logins are copied and sent away.', risk: 3 },
    ],
    solution: [
      { screen: ['One more step', 'Paste this and press Enter'], behind: 'Stop. A real check asks you to click pictures. It never asks you to paste anything into your computer.', risk: 1 },
      { screen: ['Close the tab', '✕'], behind: 'Nothing has happened yet. Copying is harmless until you paste and press Enter.', risk: 0 },
      { screen: ['Already did it?', 'Turn off Wi-Fi', 'Use another device to change passwords'], behind: 'Then run a full virus scan, and tell your IT team if it is a work computer. Fast is better than perfect.', risk: 1 },
    ],
    rule: 'Never paste into Run or Terminal because a page told you to.',
  },
  {
    id: 'tap-your-card', emoji: '💳', name: 'Tap your card on your phone', group: 'Money',
    attack: [
      { screen: ['Your bank is calling', '“Someone is using your card right now.”'], behind: 'It is not your bank. A calm, friendly voice stays on the line so you cannot think.', risk: 1 },
      { screen: ['Install our safety app', 'bank-protect.apk'], behind: 'The app has your bank’s name on it. Anyone can write a name on an app.', risk: 2 },
      { screen: ['Check your card', 'Hold it on the back of your phone and type your PIN'], behind: 'Your phone reads the card and sends the signal to a criminal’s phone, maybe in another country.', risk: 3 },
      { screen: ['Card checked ✓', 'Please keep your phone on'], behind: 'Your card never left your hand, but somebody is paying with it in a shop.', risk: 3 },
    ],
    solution: [
      { screen: ['Your bank is calling', 'Hang up'], behind: 'A real bank will not mind. Take out your card and call the number printed on it.', risk: 0 },
      { screen: ['Your card', 'Shops and cash machines only'], behind: 'A bank does not need you to tap your own card on your own phone for a safety check.', risk: 0 },
      { screen: ['Already tapped?', 'Block the card in your bank’s own app'], behind: 'Then remove the strange app, and check which app is your phone’s default for tap payments.', risk: 1 },
    ],
    rule: 'Never tap your bank card on your phone because someone asks.',
  },
  {
    id: 'merge-call', emoji: '📞', name: '“Please merge this call”', group: 'Money',
    attack: [
      { screen: ['Unknown caller', '“I got your number from Ravi. He is calling you now, please merge us.”'], behind: 'A friend’s name makes a stranger feel safe.', risk: 1 },
      { screen: ['Second call coming in', 'Merge calls?'], behind: 'The second call is not Ravi. It is your bank’s machine, ready to read out a code.', risk: 2 },
      { screen: ['Three people on the line', '“Your code is 4, 8, 1…”'], behind: 'You merged the attacker into the call. They hear your code at the same time as you.', risk: 3 },
    ],
    solution: [
      { screen: ['Merge calls?', 'No'], behind: 'Do not merge a call for somebody you do not know. There is no polite reason to do it.', risk: 0 },
      { screen: ['Call Ravi yourself', '“Did you give my number to someone?”'], behind: 'One short call, and the whole story falls down.', risk: 0 },
      { screen: ['Heard a code by surprise?', 'Call your bank'], behind: 'A code you did not ask for means someone is trying your account at this moment.', risk: 1 },
    ],
    rule: 'Never merge calls for a stranger.',
  },
  {
    id: 'dial-this-code', emoji: '#️⃣', name: 'The code that steals your calls', group: 'Phone',
    attack: [
      { screen: ['Delivery driver', '“I cannot find your house. Dial the code I sent you to confirm.”'], behind: 'You may really be waiting for a parcel. Many people are, every day.', risk: 1 },
      { screen: ['Phone keypad', 'A short code with stars, then a phone number'], behind: 'This is a real network command. It means: send all my calls to that number.', risk: 2 },
      { screen: ['Call forwarding is on', 'Your phone goes quiet'], behind: 'Your bank’s check calls and your spoken codes now ring on the attacker’s phone.', risk: 3 },
    ],
    solution: [
      { screen: ['“Dial this code”', 'No'], behind: 'A driver needs your address, not a code. Speak through the delivery app.', risk: 0 },
      { screen: ['Turn forwarding off', 'Dial ##002#'], behind: 'This switches off call forwarding on many networks. If it does not work on yours, ask your phone company.', risk: 0 },
      { screen: ['Check your accounts', 'WhatsApp, email, bank'], behind: 'Look for new logins from the hours when your phone was quiet.', risk: 1 },
    ],
    rule: 'Never dial a star or hash code from a stranger.',
  },
  {
    id: 'fake-tower', emoji: '📡', name: 'The fake phone tower', group: 'Phone',
    attack: [
      { screen: ['Walking in the city', 'Your signal drops for a moment'], behind: 'A small machine in a car or a bag pretends to be a phone tower. Your phone connects to it.', risk: 1 },
      { screen: ['New text from YOUR BANK', 'Your points end today: bank-points.example'], behind: 'The text never passed through your phone company, so no spam filter saw it.', risk: 2 },
      { screen: ['YOUR BANK', 'It sits in the same chat as your real bank messages'], behind: 'A sender’s name can be faked. The chat looks real because your phone sorts messages by name.', risk: 2 },
    ],
    solution: [
      { screen: ['Text with a link', 'Do not tap'], behind: 'Open your bank’s app yourself. If the points are real, they are in there.', risk: 0 },
      { screen: ['Android: search Settings for 2G', 'Allow 2G: off'], behind: 'These machines often use old 2G. Many Android phones let you switch it off. Leave it on if your area still depends on 2G.', risk: 0 },
      { screen: ['Block and report', 'Use the spam button'], behind: 'Your report helps the filter to protect the next person.', risk: 0 },
    ],
    rule: 'Never trust a text because of the sender’s name.',
  },
  {
    id: 'sim-swap', emoji: '📶', name: 'Your number moves to another phone', group: 'Phone',
    attack: [
      { screen: ['Your public profile', 'Birthday, city, phone number'], behind: 'The attacker collects small facts about you from social media and old leaks.', risk: 1 },
      { screen: ['At your phone company', '“I lost my phone. Please move my number to this SIM.”'], behind: 'The attacker pretends to be you. You see and hear nothing.', risk: 2 },
      { screen: ['Your phone', 'No service'], behind: 'Your number now lives in another phone. So do your text message codes.', risk: 3 },
    ],
    solution: [
      { screen: ['Ask your phone company', 'Add a PIN or a lock to my account'], behind: 'Now nobody can move your number by knowing your birthday.', risk: 0 },
      { screen: ['Important accounts', 'Use a passkey or an app, not text messages'], behind: 'A stolen number is then not enough to get in.', risk: 0 },
      { screen: ['No service, and it stays that way?', 'Use another phone now'], behind: 'Call your phone company first, then your bank. Do not wait until tomorrow.', risk: 1 },
    ],
    rule: 'Never ignore a sudden “No service”.',
  },
  {
    id: 'qr-sticker', emoji: '🅿️', name: 'The sticker on top of the QR code', group: 'Money',
    attack: [
      { screen: ['Parking machine', 'Scan to pay'], behind: 'Someone put a new sticker over the real code last night.', risk: 1 },
      { screen: ['city-parking-pay.example', 'Card number, date, CVV'], behind: 'The page looks right. The money and the card details go to the attacker.', risk: 3 },
      { screen: ['Payment done ✓', 'Have a nice day!'], behind: 'You may also get a parking fine, because the real machine was never paid.', risk: 3 },
    ],
    solution: [
      { screen: ['Look and touch', 'Is it a sticker on top of another one?'], behind: 'A raised edge is a warning. So is a crooked or shiny patch.', risk: 0 },
      { screen: ['Read the address first', 'Your camera shows it before it opens'], behind: 'A strange name or a spelling mistake means stop.', risk: 0 },
      { screen: ['Pay another way', 'The machine, or the official app'], behind: 'It takes one minute more, and nobody can put a sticker on it.', risk: 0 },
    ],
    rule: 'Never pay from a QR code before you read the address.',
  },
  {
    id: 'ai-helper', emoji: '🧩', name: 'The “free AI helper”', group: 'Computer',
    attack: [
      { screen: ['Free AI assistant', 'Add to your browser', '★★★★★'], behind: 'It copies the name and look of a famous AI tool. It may even be in the official extension store.', risk: 1 },
      { screen: ['This extension can', 'Read and change all your data on all websites'], behind: 'Read that line again. All your data. All websites.', risk: 2 },
      { screen: ['Ask me anything!', 'It works. It is even useful.'], behind: 'While it helps you, it sends your chats and the pages you visit to a stranger.', risk: 3 },
    ],
    solution: [
      { screen: ['Your browser’s extensions page', 'Remove what you do not use'], behind: 'Fewer extensions means fewer eyes on your screen.', risk: 0 },
      { screen: ['Need an AI tool?', 'Start at the maker’s own website'], behind: 'Follow the link from there. At work, ask which tools are allowed.', risk: 0 },
      { screen: ['Before you paste into any AI', 'No passwords, no customer names, no bank details'], behind: 'If an AI assistant acts for you, let it search and compare. Press Pay yourself.', risk: 0 },
    ],
    rule: 'Never give an extension “all your data on all websites” without a good reason.',
  },
  {
    id: 'real-page-code', emoji: '🎭', name: 'The real page with the wrong code', group: 'Work',
    attack: [
      { screen: ['Email: Shared document', 'Your code is F7KD-29QX', 'Verify identity'], behind: 'The attacker started a login on their own computer. This is the code for it.', risk: 1 },
      { screen: ['The real sign-in page', 'Enter code'], behind: 'The address is right. The padlock is right. Every old rule says it is safe.', risk: 2 },
      { screen: ['Approve sign-in?', 'Password ✓  Phone ✓'], behind: 'You passed every check, for the attacker’s computer.', risk: 3 },
      { screen: ['You are signed in', 'The document will not open'], behind: 'Your work mailbox is open on another computer. No password was stolen, so none needs guessing.', risk: 3 },
    ],
    solution: [
      { screen: ['Enter code', 'Who started this login?'], behind: 'Only type a code if you started it yourself, on a TV or device in front of you.', risk: 1 },
      { screen: ['Close it', 'Ask the sender by phone or chat'], behind: 'A real document opens without a code from an email.', risk: 0 },
      { screen: ['Already did it?', 'Tell IT at once'], behind: 'They can sign out every device. A new password alone may not close the open door.', risk: 1 },
    ],
    rule: 'Never enter a login code that you did not ask for.',
  },
  {
    id: 'new-bank-details', emoji: '🧾', name: 'The supplier’s “new bank account”', group: 'Work',
    attack: [
      { screen: ['Email from your supplier', 'We changed banks. Please use the new account from today.'], behind: 'It can come from the supplier’s real mailbox, which the attacker has been reading for weeks.', risk: 1 },
      { screen: ['Invoice 2087', 'Right logo, right amount, right date'], behind: 'Only one thing is different: the account number.', risk: 2 },
      { screen: ['Payment sent ✓'], behind: 'Nobody notices until the real supplier asks, “Where is our money?”', risk: 3 },
    ],
    solution: [
      { screen: ['New account number', 'Stop. Do not pay yet.'], behind: 'A change of bank details is always a reason to check, even from a name you know.', risk: 1 },
      { screen: ['Call the supplier', 'Use the number from last year’s contract'], behind: 'Not the number in the email. That one may ring on the attacker’s desk.', risk: 0 },
      { screen: ['Two people approve', 'Name 1 ✓  Name 2 ✓'], behind: 'One tired person on a Friday can be tricked. Two are much harder.', risk: 0 },
    ],
    rule: 'Never change bank details from an email alone.',
  },
  {
    id: 'fake-helpdesk', emoji: '🎧', name: 'The fake IT helpdesk', group: 'Work',
    attack: [
      { screen: ['Your inbox', '300 new emails in 10 minutes'], behind: 'The attacker signs you up to hundreds of newsletters. First they make the problem.', risk: 1 },
      { screen: ['Chat from “IT Support”', 'We see a problem with your email. Can we help?'], behind: 'Then they arrive with the answer. You feel lucky, not suspicious.', risk: 2 },
      { screen: ['Share control of your screen?', 'Allow'], behind: 'With your computer in their hands, they can move into the whole company.', risk: 3 },
    ],
    solution: [
      { screen: ['Chat from “IT Support”', 'External user'], behind: 'Look for a label like “External”. Your own IT team does not chat from outside.', risk: 1 },
      { screen: ['Call IT yourself', 'The number on the staff page'], behind: 'If it was really them, they will thank you for checking.', risk: 0 },
      { screen: ['Report it', 'Even if you are not sure'], behind: 'If you got this chat, a colleague got it too. Your report protects them.', risk: 0 },
    ],
    rule: 'Never give control to IT support that contacted you first.',
  },
];
