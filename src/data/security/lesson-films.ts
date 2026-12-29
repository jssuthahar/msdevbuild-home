/**
 * Videos of the lessons that are not one single attack, so they stay out of the 12-attack simulator.
 * Same shape and same renderer as the others (blog repo, .../diagrams/render-attack-videos.mjs).
 * After a change, render the video again: files in src/assets/security/<id>.mp4 and .jpg, seconds in durations.json.
 */
import type { AttackSim } from './attack-simulations';

export const LESSON_FILMS: AttackSim[] = [
  {
    id: 'three-signs', emoji: '🎣', name: 'How cyber attacks trick people', group: 'Phone',
    attack: [
      { screen: ['Text message', 'Your parcel is held.'], behind: 'Sign one: a story. It fits your day, so you believe it.', risk: 1 },
      { screen: ['Text message', 'Your parcel is held.', 'Only 2 hours left!'], behind: 'Sign two: a hurry. It is there so that you do not stop and think.', risk: 2 },
      { screen: ['Text message', 'Only 2 hours left!', 'Pay a small fee here'], behind: 'Sign three: a request. This is what the attacker really wants: a code, a tap or a payment.', risk: 2 },
      { screen: ['Payment page', 'Card number', 'Code from your bank'], behind: 'The small fee was never the goal. Your card and your code were.', risk: 3 },
    ],
    solution: [
      { screen: ['Stop', 'Put the phone down for a moment'], behind: 'The trick needs your hurry. Ten quiet seconds take its power away.', risk: 0 },
      { screen: ['End the contact', 'Close the message', 'Hang up the call'], behind: 'You owe a stranger no answer. A real company will not mind.', risk: 0 },
      { screen: ['Check it yourself', 'Open the shop’s own app'], behind: 'Use an app or number you already trust. Never use the link or number in the message.', risk: 0 },
    ],
    rule: 'Story, hurry, request? Stop, end, check.',
  },
  {
    id: 'five-ways-in', emoji: '🔑', name: 'How did they get into my account?', group: 'Phone',
    attack: [
      { screen: ['Shoe shop', 'Our customer list was stolen'], behind: 'Way one: a website leaks your password. Thieves then try it on your email, Facebook and bank.', risk: 2 },
      { screen: ['Sign in to watch the video', 'Email', 'Password'], behind: 'Way two: a copied login page. It keeps everything you type.', risk: 3 },
      { screen: ['Free game', 'Turn off your antivirus'], behind: 'Way three: a bad program copies the passwords saved in your browser.', risk: 3 },
      { screen: ['Trying…', 'P@ssw0rd', 'Rex2010', '123456'], behind: 'Way four: they guess. Common passwords, birthdays and pets come first.', risk: 2 },
      { screen: ['Chat', '“I sent you a code by mistake. Send it to me?”'], behind: 'Way five: you tell them, because it sounds like a friend.', risk: 3 },
    ],
    solution: [
      { screen: ['Password manager', 'Email: own password', 'Bank: own password'], behind: 'A different password for every account. One lost key opens one door only.', risk: 0 },
      { screen: ['Add a passkey', 'Email first'], behind: 'Now the password alone is not enough. And a passkey does not work on a fake page.', risk: 0 },
      { screen: ['Your devices', 'My phone', 'Unknown: log out'], behind: 'Look at the list of devices, and log out every one you do not know.', risk: 0 },
    ],
    rule: 'One account, one password, one extra lock.',
  },
  {
    id: 'first-30-minutes', emoji: '🆘', name: 'Hacked? The first 30 minutes', group: 'Phone',
    attack: [
      { screen: ['New sign-in', 'A device you do not know'], behind: 'He has your password, and now he is inside.', risk: 2 },
      { screen: ['Your email', 'Password reset for your shop'], behind: 'With your email he can reset almost every other account.', risk: 3 },
      { screen: ['Mail settings', 'Send a copy of every email to: unknown'], behind: 'He hides a rule. It keeps working even after you change your password.', risk: 3 },
    ],
    solution: [
      { screen: ['1. Money', 'Freeze your cards', 'Call your bank'], behind: 'Money leaves in seconds. A frozen card is easy to undo.', risk: 1 },
      { screen: ['2. Email', 'New password, on a clean device'], behind: 'Your email opens all the other doors, so it comes next.', risk: 1 },
      { screen: ['3. Sign out everywhere'], behind: 'A new password does not always end the logins that are already open. This does.', risk: 1 },
      { screen: ['4. Clean up', 'Rules', 'Devices', 'Recovery phone'], behind: 'Delete everything you did not add yourself. This is where he hides.', risk: 0 },
      { screen: ['5. Warn people', '“Do not trust messages from me today.”'], behind: 'Your friends and colleagues are next on his list.', risk: 0 },
    ],
    rule: 'Money, email, sign out, clean up, warn.',
  },
  {
    id: 'layers-at-work', emoji: '🧅', name: 'Controls that stop attacks at work', group: 'Work',
    attack: [
      { screen: ['Friday, 16:50', 'A message from “IT Support”'], behind: 'One tired person says yes. In every company, that happens some day.', risk: 1 },
      { screen: ['Sign-in approved'], behind: 'With only one layer, one mistake is enough. The attacker is in the mailbox.', risk: 3 },
      { screen: ['To: Finance', 'Please use our new bank account'], behind: 'The email comes from a real mailbox, so it looks completely normal.', risk: 3 },
    ],
    solution: [
      { screen: ['Layer 1: chat', 'Only known companies can write to us'], behind: 'Most fake helpers never reach a person.', risk: 0 },
      { screen: ['Layer 2: sign-in', 'Passkeys for people', 'Device codes blocked'], behind: 'A passkey stops fake pages. Blocking device codes stops the trick on the real page.', risk: 0 },
      { screen: ['Layer 3: alerts', 'New forwarding rule', 'IT gets a message'], behind: 'You see the attacker in minutes, not in weeks.', risk: 0 },
      { screen: ['Layer 4: payment', 'Call a number we already had'], behind: 'The last layer needs no technology. One call saves the money.', risk: 0 },
    ],
    rule: 'Expect one mistake. Have the next layer ready.',
  },
];
