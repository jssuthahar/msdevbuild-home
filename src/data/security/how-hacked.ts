/**
 * "How was I hacked?" checker (components/security/SecFinder.astro): account → what you noticed → the likely way in → what to do.
 * Plain rules, no AI, nothing is sent. Recovery steps were checked against each company's help pages on 29 December 2026.
 */
export interface Sign {
  /** What the person sees, in their own words. */
  sign: string;
  how: string;
  fix: string[];
  /** Lesson that explains this way in. */
  lesson?: { slug: string; label: string };
}
export interface Account { id: string; icon: string; name: string; signs: Sign[]; help?: { label: string; href: string } }

const L = {
  linked: { slug: 'whatsapp-linked-device-scam', label: 'The ghost on your WhatsApp' },
  sim: { slug: 'sim-swap-attack', label: 'Your number moves to another phone' },
  card: { slug: 'tap-your-card-scam', label: 'Tap your card on your phone' },
  paste: { slug: 'fake-captcha-attack', label: 'The fake “I am not a robot”' },
  ext: { slug: 'fake-ai-extension', label: 'The “free AI helper”' },
  hacked: { slug: 'account-hacked-what-to-do', label: 'Hacked? The first 30 minutes' },
};

export const HOW_HACKED: Account[] = [
  {
    id: 'facebook', icon: '📘', name: 'Facebook', help: { label: 'Facebook: recover a hacked account', href: 'https://www.facebook.com/hacked' },
    signs: [
      { sign: 'My friends get messages or posts that I did not write', how: 'Somebody is signed in as you. Usually you typed your password on a copied page (“Is this you in this video?”), or you used the same password on a site that leaked it.', fix: ['In Settings, open “Where you’re logged in” and log out every device you do not know.', 'Set a new password that you use nowhere else.', 'Turn on two-factor authentication.', 'Tell your friends not to open the messages.'], lesson: L.hacked },
      { sign: 'My password or email was changed and I am locked out', how: 'The thief got in first, and then changed the details to keep you outside.', fix: ['Use a phone or computer where you signed in to Facebook before, and type facebook.com/hacked yourself.', 'Look in your old email. Facebook writes there when the address is changed, with a link to undo it.', 'Change your email password too, because resets arrive there.', 'Do not pay anyone who offers to get the account back.'], lesson: L.hacked },
      { sign: 'My page runs adverts that I did not make', how: 'Often a message like “Your page broke the rules, appeal here”. It can also be a bad program that took your open login from the browser.', fix: ['Remove every person and app you do not know from the page and the ad account.', 'Call your bank about the card that pays for the adverts.', 'Scan the computer before you type a new password on it.', 'Log out all devices and turn on two-factor authentication.'], lesson: L.paste },
      { sign: 'Friends get a new friend request from “me”, but my account looks normal', how: 'You were probably not hacked. Somebody copied your name and photo into a second account.', fix: ['Ask a friend for the link to the copy, and report it as pretending to be you.', 'Post a short warning: “I have only one account.”', 'Hide your friends list, so the copy finds fewer people.'] },
    ],
  },
  {
    id: 'whatsapp', icon: '💬', name: 'WhatsApp', help: { label: 'WhatsApp: recover a compromised account', href: 'https://faq.whatsapp.com/1131652977717250' },
    signs: [
      { sign: 'WhatsApp suddenly closed and wants my number again', how: 'Somebody registered your number on their phone. That works only with the six-digit code, so you probably shared it, maybe with a “friend”.', fix: ['Register again with your own number and the new code. That logs the other person out.', 'If it asks for a PIN that you never made, you may have to wait seven days.', 'Phone your family: “Do not send money to me on WhatsApp.”', 'Then turn on two-step verification.'], lesson: L.hacked },
      { sign: 'Friends get strange messages, but my WhatsApp works normally', how: 'A second device is linked to your account. It reads and writes together with you, very quietly.', fix: ['Open Settings › Linked devices.', 'Log out every device you do not know.', 'Turn on two-step verification.', 'Warn the people who got the messages.'], lesson: L.linked },
      { sign: 'I receive codes that I did not ask for', how: 'Somebody is trying to get in, or typed your number by mistake. They are not inside yet. They need that code.', fix: ['Share the code with nobody, not even a friend.', 'Turn on two-step verification now.', 'Look at Linked devices, to be sure.'], lesson: L.linked },
      { sign: 'My phone lost its signal first, then WhatsApp closed', how: 'Your phone number may have been moved to another SIM. Then your calls and codes arrive at the thief.', fix: ['Call your phone company from another phone and ask them to block the new SIM.', 'Ask your bank to stop transfers.', 'Change your email password over Wi-Fi.'], lesson: L.sim },
    ],
  },
  {
    id: 'instagram', icon: '📸', name: 'Instagram', help: { label: 'Instagram: my account was hacked', href: 'https://www.instagram.com/hacked/' },
    signs: [
      { sign: 'My account posts “I doubled my money, ask me how”', how: 'Usually a copied login page, sent as “Vote for me”, “You broke copyright” or “Get your blue tick”.', fix: ['Change the password in the app and log out the devices you do not know.', 'Turn on two-factor authentication.', 'Delete the posts and stories, and tell your followers.', 'Remove connected apps you do not use.'], lesson: L.hacked },
      { sign: 'I cannot sign in, and the email address was changed', how: 'The thief is inside and has closed the door behind them.', fix: ['Type instagram.com/hacked yourself, and follow the steps.', 'Look in your old email for a message from Instagram about the change.', 'Change your email password as well.', 'Do not pay a “recovery expert”.'], lesson: L.hacked },
      { sign: 'A friend asked me for a link or a code, and then I was out', how: 'The thief already had your friend’s account. The link or code was the key to yours.', fix: ['Phone your friend, because they need help too.', 'Ask for a new login link in the app and set a new password.', 'Next time, send no code and no login link to anyone.'], lesson: L.linked },
    ],
  },
  {
    id: 'email', icon: '📧', name: 'Email', help: { label: 'Google: secure a hacked account', href: 'https://support.google.com/accounts/answer/6294825' },
    signs: [
      { sign: 'A sign-in from a place or device I do not know', how: 'Your password leaked from another site, you typed it on a fake page, or a bad program took it from your computer.', fix: ['Use a clean device. Set a new password that you use nowhere else.', 'Sign out all other devices.', 'Check the recovery phone, the recovery email and the forwarding rules.', 'Add a passkey or two-step verification.'], lesson: L.hacked },
      { sign: 'Some emails disappear, or I never see bank emails', how: 'A hidden rule may be forwarding or deleting them. Thieves add one so that you notice nothing.', fix: ['Open the settings and look at filters, rules and forwarding.', 'Delete every rule you did not make.', 'Then change the password and sign out all devices.'], lesson: L.hacked },
      { sign: 'Password reset emails arrive that I did not ask for', how: 'Somebody is trying your address. They are not inside just because the email arrived.', fix: ['Do not tap the link. Open the website or app yourself.', 'If you used that password anywhere else, change it everywhere.', 'Add a passkey or two-step verification.'] },
      { sign: 'A stranger writes: “I know your password” and shows a real one', how: 'The password comes from an old leak. It is sent to thousands of people. The story about your camera is almost always a bluff.', fix: ['Do not pay, and do not answer.', 'Change that password everywhere you still use it.', 'Check your email address on haveibeenpwned.com to see which site leaked.'], lesson: L.hacked },
    ],
  },
  {
    id: 'bank', icon: '🏦', name: 'Bank or card',
    signs: [
      { sign: 'A payment I did not make, and the card is still with me', how: 'The card number was probably typed into a fake shop or parcel page, or a shop lost it.', fix: ['Freeze the card in the bank’s own app.', 'Call the number printed on the card and dispute the payment.', 'Ask for a new card. A new password alone does not help here.'], lesson: L.card },
      { sign: 'Money left after a phone call from “the bank”', how: 'The caller was not the bank. The code you read out, the app you installed or the screen you shared did the rest.', fix: ['Call your real bank now, from the number on the card. Minutes count.', 'If you installed an app, turn off Wi-Fi and data, and use another phone.', 'Report it to the police or your country’s fraud number.'], lesson: L.hacked },
      { sign: 'My phone had no signal, and then money was gone', how: 'Your number may have been moved to another SIM, so the bank’s codes went to the thief.', fix: ['From another phone, call the bank first and stop all transfers.', 'Then call the phone company and block the new SIM.', 'Change your email password.'], lesson: L.sim },
    ],
  },
  {
    id: 'browser', icon: '🌐', name: 'My browser', help: { label: 'Chrome: remove unwanted ads and pop-ups', href: 'https://support.google.com/chrome/answer/2765944' },
    signs: [
      { sign: 'My start page or search page changed by itself', how: 'This is a browser hijack. An extension did it, or a free program that brought “something extra”.', fix: ['Remove every extension you do not know or need.', 'Uninstall programs that arrived on the same day.', 'In the browser settings, use “Reset settings”.', 'Run a virus scan.'], lesson: L.ext },
      { sign: 'Virus warnings pop up in the corner of my screen', how: 'You once pressed “Allow” on a website, maybe to “prove you are not a robot”. Now it sends adverts as notifications. The virus is not real.', fix: ['Do not click them and do not call the number.', 'Open the browser settings › Notifications.', 'Remove every site you do not know, and block new requests.'], lesson: L.paste },
      { sign: 'Several accounts were taken, but I never shared a password', how: 'A bad program may have copied the saved passwords and open logins from your browser. An open login can work without a password or a code.', fix: ['Disconnect the computer from the internet.', 'From a clean device, change your email password first, and sign out everywhere.', 'Then change the other passwords.', 'Scan or reinstall the computer before you use it again.'], lesson: L.paste },
    ],
  },
];
