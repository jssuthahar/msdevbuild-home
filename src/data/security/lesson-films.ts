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
    id: 'digital-arrest', emoji: '👮', name: 'The “police” on a video call', group: 'Phone',
    attack: [
      { screen: ['Unknown caller', '“Your parcel contains drugs.”'], behind: 'The story is invented. He reads the same sentence to hundreds of people.', risk: 1 },
      { screen: ['Video call: Inspector', '“Tell nobody. This is secret.”'], behind: 'The uniform is a costume. “Tell nobody” keeps you away from help.', risk: 2 },
      { screen: ['ARREST WARRANT', 'Your name, your photo', 'Keep the camera on'], behind: 'The paper took two minutes to make. The photo is from social media.', risk: 3 },
      { screen: ['“Send your savings”', '“We check them and return them”'], behind: 'This was the goal from the first minute. No police office checks money this way.', risk: 3 },
    ],
    solution: [
      { screen: ['Hang up', 'It is not a crime'], behind: 'Real police do not arrest anyone on a video call. Nobody will come to your door.', risk: 0 },
      { screen: ['Tell one person', '“Police called me on video”'], behind: 'The scam needs you to be alone. One honest friend ends it.', risk: 0 },
      { screen: ['Call the police yourself', 'A number you found'], behind: 'You choose the number, so the false inspector cannot answer.', risk: 0 },
      { screen: ['Already paid?', 'Call your bank now'], behind: 'The first minutes matter most. Then report it to your country’s fraud line.', risk: 1 },
    ],
    rule: '“Tell nobody” means: tell somebody.',
  },
  {
    id: 'task-job', emoji: '💼', name: 'The easy job that pays first', group: 'Phone',
    attack: [
      { screen: ['Lena, HR team', '“30 minutes a day, no interview”'], behind: 'A surprise message to thousands of people. Lena does not work there.', risk: 1 },
      { screen: ['Task page', '10 tasks done', 'Paid: 12.00'], behind: 'The 12.00 are real. They are bait, and the cheapest advert in the world.', risk: 2 },
      { screen: ['VIP tasks', 'Deposit 200, get 280'], behind: 'Here it turns. From now on, the money goes only one way.', risk: 3 },
      { screen: ['Balance: 1 940.00', 'Account frozen', 'Pay 600 tax'], behind: 'The balance is only a number on a page. Every fee leads to the next fee.', risk: 3 },
    ],
    solution: [
      { screen: ['Check the offer', 'The company’s own website'], behind: 'If the job is not there, it does not exist.', risk: 0 },
      { screen: ['My rule', 'I never pay to work'], behind: 'One sentence, decided in advance. It ends the scam at the deposit.', risk: 0 },
      { screen: ['Already paid?', 'Stop, call the bank, report'], behind: 'No fee opens the account. Fast calls sometimes stop a transfer.', risk: 1 },
    ],
    rule: 'A job pays you. You never pay a job.',
  },
  {
    id: 'love-invest', emoji: '💞', name: 'The new friend with a money tip', group: 'Phone',
    attack: [
      { screen: ['Unknown number', '“Oh sorry, wrong number! 😅”'], behind: 'Not a mistake. The same message goes to hundreds of people.', risk: 1 },
      { screen: ['Elena ❤️', '“Good morning, my dear”', '“My camera is broken”'], behind: 'Weeks of kindness build trust. “Elena” can be four people with a script.', risk: 2 },
      { screen: ['TradeStar app', 'Paid in: 300', 'Today: 412'], behind: 'They write the profit themselves. Even a small withdrawal works, as bait.', risk: 3 },
      { screen: ['Withdrawal blocked', 'Pay 15% tax first'], behind: 'The money left long ago. The fee is one last theft.', risk: 3 },
    ],
    solution: [
      { screen: ['Search the photo', 'Tell a friend about her'], behind: 'A stolen photo and an honest friend end the dream early.', risk: 0 },
      { screen: ['Check the platform', 'Financial regulator: no permit'], behind: 'Ask the official office, not the app and not Elena.', risk: 0 },
      { screen: ['Never met?', 'Never send money'], behind: 'This rule needs no technology, and it works every time.', risk: 0 },
    ],
    rule: 'Never met? Never send money.',
  },
  {
    id: 'ai-voice', emoji: '🎙️', name: 'The voice of your child, made by AI', group: 'Phone',
    attack: [
      { screen: ['Public video', 'Your son laughs for 20 seconds'], behind: 'A short recording can be enough to copy a voice.', risk: 1 },
      { screen: ['Unknown number', '“Mum, I had an accident…”'], behind: 'It sounds exactly like him. A program speaks the words.', risk: 3 },
      { screen: ['“Lawyer”', '“3 000 now. Tell nobody.”'], behind: 'A helper takes over, so that the copy speaks only for a few seconds.', risk: 3 },
    ],
    solution: [
      { screen: ['“I will call you back”', 'Hang up'], behind: 'It feels hard. It is the step that opens the trap.', risk: 1 },
      { screen: ['Call the saved number', '“Hi Mum, I’m on the bus”'], behind: 'The real person answers. No program can prevent that.', risk: 0 },
      { screen: ['Our family word', 'Two odd words, not online'], behind: 'If he does not answer, one question is enough.', risk: 0 },
    ],
    rule: 'Do not trust the voice. Trust the call back.',
  },
  {
    id: 'blackmail', emoji: '📇', name: '“Pay, or everybody sees it”', group: 'Phone',
    attack: [
      { screen: ['Quick-Cash app', 'Allow contacts?', 'Allow photos?'], behind: 'A lender does not need your photos. This app was made to threaten you.', risk: 2 },
      { screen: ['“Pay 340 today”', '“Or all your contacts see this”'], behind: 'Often the picture is false, with your face on it.', risk: 3 },
      { screen: ['You paid', '“Tomorrow 500”'], behind: 'Now he knows that you pay. That is why it does not stop.', risk: 3 },
    ],
    solution: [
      { screen: ['1. Do not pay', '2. Take screenshots'], behind: 'The messages are your proof. Save them first.', risk: 1 },
      { screen: ['3. Block', '4. Tell someone you trust'], behind: 'The threat lives from your silence. Shared, it loses its power.', risk: 0 },
      { screen: ['Warn your contacts', '“My data was stolen. Please delete.”'], behind: 'Most people will help you. When they know, there is little left to threaten with.', risk: 0 },
      { screen: ['Free help', 'takeitdown.ncmec.org', 'stopncii.org'], behind: 'The first is for pictures from under 18, the second for adults. Report it to the police too.', risk: 0 },
    ],
    rule: 'Do not pay. Save proof. Tell someone.',
  },
  {
    id: 'browser-hijack', emoji: '🔀', name: 'Someone took over my browser', group: 'Phone',
    attack: [
      { screen: ['live-football.example', 'Press “Allow” to play'], behind: '“Allow” does not start a video. It lets the page write to your screen.', risk: 1 },
      { screen: ['5 viruses found!', 'Clean now'], behind: 'Nobody has checked your computer. Everybody gets this advert.', risk: 2 },
      { screen: ['PC-Cleaner setup', 'Quick install'], behind: 'The small text says: two more programs. They come along.', risk: 2 },
      { screen: ['SearchFast', 'Your new start page!'], behind: 'You change it back, and it returns. A program sets it again.', risk: 3 },
    ],
    solution: [
      { screen: ['1. Notifications', 'football site: remove'], behind: 'The false warnings are silent at once.', risk: 1 },
      { screen: ['2. Extensions', '3. Programs'], behind: 'Remove what you do not know. This is the real cause.', risk: 1 },
      { screen: ['4. Reset settings'], behind: 'Now the start page stays as you want it.', risk: 0 },
    ],
    rule: 'Remove the cause, then reset.',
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
