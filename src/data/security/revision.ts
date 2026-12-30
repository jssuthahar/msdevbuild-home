/** Quick revision of each lesson, Azure style: important terms and five quick questions. Common mistakes come from doDont.donts. */
export interface Revision { terms: [string, string][]; quick: [string, string][] }
export const REVISION: Record<string, Revision> = {
  'how-cyber-attacks-work': {
    terms: [['Social engineering', 'Tricking a person instead of breaking a computer.'], ['Phishing', 'A fake message or page that tries to get your details.'], ['One-time code (OTP)', 'A short code that works once, for a login or payment.'], ['Passkey', 'A login stored on your device. It does not work on a fake site.']],
    quick: [['What are the three signs of a trick?', 'A story, a hurry and a request.'], ['What do you do first?', 'Stop and end the contact.'], ['How do you check a message from your bank?', 'Open the bank’s app yourself, or call the number on your card.'], ['Does a padlock mean a site is honest?', 'No. It only means the connection is private.'], ['Why does a passkey help?', 'It does not work on a fake site, so there is nothing to steal.']],
  },
  'how-accounts-get-hacked': {
    terms: [['Data leak', 'A website loses its list of users and passwords.'], ['Credential stuffing', 'Trying leaked passwords on many other sites.'], ['Password spraying', 'Trying a few common passwords on many accounts.'], ['Password manager', 'An app that makes, remembers and fills in a different password for every site.'], ['Browser hijack', 'Something changes your start page, search or notifications without asking.']],
    quick: [['What are the five ways in?', 'A leak, a fake page, a bad program, a guess, or you tell them.'], ['Which password do you change first?', 'Your email password. It resets the others.'], ['How do you check for a leak?', 'Enter your email address, never your password, on haveibeenpwned.com.'], ['Surprise “Approve sign-in?” What now?', 'Press No, then change the password.'], ['How often do you change a password?', 'When there is a reason, such as a leak. Not by the calendar.']],
  },
  'whatsapp-linked-device-scam': {
    terms: [['Linked device', 'A computer or tablet that can read and send your WhatsApp messages.'], ['Pairing code', 'The code that approves a new linked device.'], ['Account takeover', 'Somebody else uses your account as if they were you.']],
    quick: [['Where do you see your linked devices?', 'WhatsApp › Settings › Linked devices.'], ['What does the fake page ask for first?', 'Your phone number.'], ['What does typing the code do?', 'It connects the attacker’s device to your chats.'], ['How do you remove the ghost?', 'Log out every device you do not know.'], ['Who should you warn?', 'Your contacts, because they may get the same message from you.']],
  },
  'call-forwarding-code-scam': {
    terms: [['Call forwarding', 'A network setting that sends your calls to another number.'], ['Star or hash code', 'A command you dial to change a setting in the phone network.'], ['Voice code', 'A login code read out in a phone call.']],
    quick: [['Why does a “driver” ask you to dial a code?', 'The code sends your calls to his number.'], ['What is the first sign?', 'Nobody can reach you, and your phone stays quiet.'], ['Which code switches forwarding off on many networks?', '`##002#`. If it does not work, ask your phone company.'], ['Why does he want your calls?', 'Some services read login codes out by phone.'], ['Where do you speak to a real driver?', 'In the delivery app.']],
  },
  'fake-phone-tower-sms': {
    terms: [['Fake tower', 'A small machine that pretends to be a phone tower.'], ['2G', 'An old mobile network that cannot check if a tower is real.'], ['Sender name', 'A label on a text message. It proves nothing.']],
    quick: [['Why does the fake text appear in your real bank chat?', 'Your phone groups messages by sender name.'], ['Why does the phone company not filter it?', 'The text goes from the machine straight to your phone.'], ['Which setting helps on Android?', 'Turn off 2G.'], ['What do you do with a link in a bank text?', 'Do not tap it. Open the bank’s app.'], ['What does the final code often do?', 'It adds your card to another phone.']],
  },
  'sim-swap-attack': {
    terms: [['SIM swap', 'Your phone number is moved to a SIM that someone else owns.'], ['Account PIN or port lock', 'An extra check at your phone company before your number can move.'], ['Authenticator app', 'An app that makes login codes on your phone, without text messages.']],
    quick: [['What is the first sign of a SIM swap?', 'A “No service” that does not come back.'], ['Who do you call first?', 'Your phone company, from another phone.'], ['Does a SIM PIN stop it?', 'No. It protects the card in your phone, not your number.'], ['Why are text codes weak?', 'They follow the number, wherever it goes.'], ['What do you use instead?', 'A passkey or an authenticator app.']],
  },
  'tap-your-card-scam': {
    terms: [['Contactless (NFC)', 'Short-range radio that lets a card pay with a tap.'], ['Relay', 'Passing your card’s signal to a second phone somewhere else.'], ['Sideloading', 'Installing an app from outside the official store.']],
    quick: [['Should a bank ask you to tap your card on your phone during a call?', 'No. Hang up.'], ['What does the fake app do?', 'It sends your card’s signal to the thief’s phone.'], ['Why does it ask for your PIN?', 'The PIN opens bigger payments.'], ['Where do you install a banking app from?', 'Only the official app store.'], ['You already tapped. What first?', 'Block the card in your bank’s app.']],
  },
  'merge-call-scam': {
    terms: [['Merge calls', 'Joining two phone calls, so everybody hears everybody.'], ['Voice code', 'A login code that a machine reads out.'], ['Leaked password', 'A password that was stolen from a site and shared.']],
    quick: [['Who is on the second call?', 'A machine that reads out your login code.'], ['What does the stranger already have?', 'Usually your password.'], ['Why does he use a friend’s name?', 'So that you feel safe.'], ['What do you answer?', '“I will call my friend myself.” Then hang up.'], ['You merged the calls. What now?', 'Change the password and sign out everywhere.']],
  },
  'qr-code-scam': {
    terms: [['QR code', 'A web address that a camera can read and people cannot.'], ['Quishing', 'Phishing with a QR code.'], ['Web address (domain)', 'The name before the first slash. It shows who owns the page.']],
    quick: [['What do you do before you scan?', 'Look and touch: is there a sticker on top?'], ['What do you do after you scan?', 'Read the address before you open it.'], ['Which part of the address counts?', 'The name before the first slash.'], ['What is safer for parking?', 'The official app, or the machine.'], ['Why do attackers send QR codes by email?', 'You leave the work computer and use your phone, where fewer checks run.']],
  },
  'digital-arrest-scam': {
    terms: [['Digital arrest', 'A scam: false police keep you on a video call until you pay.'], ['Impersonation', 'Pretending to be a person or office you trust.'], ['Isolation', 'Keeping you away from people who could warn you.'], ['Recall', 'Asking the bank to stop or return a transfer.']],
    quick: [['Do real police arrest people by video call?', 'No.'], ['Which sentence is the strongest sign?', '“Tell nobody.”'], ['What do you say?', '“I will hang up now and call the station myself.”'], ['Does a badge on camera prove anything?', 'No. Costumes, papers and even faces can be faked.'], ['You paid. Who do you call first?', 'Your bank, then your country’s fraud line.']],
  },
  'fake-captcha-attack': {
    terms: [['CAPTCHA', 'A small test that checks you are a person.'], ['Clipboard', 'The place where copied text waits until you paste it.'], ['Infostealer', 'A program that takes saved passwords and open logins.'], ['Session cookie', 'The proof that you are already signed in.']],
    quick: [['What does a real CAPTCHA never ask?', 'To paste something into Run or Terminal.'], ['How does the command get into your clipboard?', 'The page copies it when you click.'], ['Why are open logins so valuable?', 'They can let him in without a password or a code.'], ['You pressed Enter. What first?', 'Disconnect from the internet.'], ['Which device do you change passwords on?', 'A different, clean one.']],
  },
  'fake-ai-extension': {
    terms: [['Extension', 'A small program that lives in your browser.'], ['Permission', 'What the extension is allowed to see and change.'], ['Publisher', 'The company or person who made it.']],
    quick: [['Which permission is the biggest warning?', '“Read and change all your data on all websites”.'], ['Where do you start when you want an AI tool?', 'On the maker’s own website.'], ['Is everything in the official store safe?', 'No. Copies and sold extensions still get in.'], ['What do you never paste into an AI chat?', 'Passwords, customer names or bank data.'], ['How often do you review your extensions?', 'Every month.']],
  },
  'job-task-scam': {
    terms: [['Task scam', 'A false job: small payments first, then you must deposit money.'], ['Deposit', 'Your own money that you pay in. This is the attack.'], ['Money mule', 'A person whose account passes on stolen money.']],
    quick: [['Why is the first payment real?', 'It is bait. It buys your trust.'], ['When do you leave, at the latest?', 'When they ask for a deposit.'], ['Is the balance on the page real?', 'No. They typed the number.'], ['How do you check an offer?', 'On the company’s own website.'], ['“Pay tax to withdraw.” What do you do?', 'Stop paying, call the bank, report it.']],
  },
  'investment-love-scam': {
    terms: [['Romance scam', 'False love that ends with a request for money.'], ['Relationship investment scam', 'A false friend leads you to a false trading app.'], ['Regulator', 'The office that decides who may offer investments.']],
    quick: [['Why does it take weeks?', 'Trust brings more money than speed.'], ['What does a small withdrawal prove?', 'Nothing. It is bait.'], ['Where do you check a platform?', 'At your country’s financial regulator.'], ['Which rule covers it all?', 'Never met? Never send money.'], ['What do you say to a victim?', '“I am glad you told me.”']],
  },
  'ai-voice-video-scam': {
    terms: [['Voice cloning', 'AI copies a voice from a recording.'], ['Deepfake', 'A picture, voice or video that AI made to look real.'], ['Family word', 'A secret word that proves it is really you.']],
    quick: [['Can you hear the difference?', 'Often not. Do not try.'], ['What is the best check?', 'Hang up and call the saved number.'], ['What makes a good family word?', 'Two odd words that are not online.'], ['Does a video call prove it?', 'No. Faces can be copied too.'], ['“Guess who this is!” What do you say?', 'No name. “Tell me your name, and I will call you back.”']],
  },
  'loan-app-photo-blackmail': {
    terms: [['Blackmail', 'A demand for money with a threat.'], ['Sextortion', 'Blackmail with private pictures, real or false.'], ['Hash', 'A digital fingerprint of a picture. It cannot be turned back into the picture.']],
    quick: [['Do you pay?', 'No. It invites the next demand.'], ['What do you do before you block?', 'Take screenshots.'], ['Free help for pictures from under 18?', 'takeitdown.ncmec.org'], ['Free help for adults?', 'stopncii.org'], ['May a loan app read your photos?', 'Google Play does not allow it. Treat it as a warning.']],
  },
  'browser-hijack': {
    terms: [['Browser hijack', 'Your start page, search or notifications were changed without a clear question.'], ['Notification permission', 'A website may write to your screen, even when it is closed.'], ['Unwanted program', 'An extra that arrives with a free download.']],
    quick: [['Can a website scan for viruses?', 'No. It is an advert.'], ['What is the cleaning order?', 'Notifications, extensions, programs, reset.'], ['Why is the reset last?', 'Otherwise the program changes it again.'], ['Which install choice shows the extras?', '“Custom”.'], ['How do you leave a full-screen warning?', 'Press Esc or close the browser.']],
  },
  'device-code-phishing': {
    terms: [['Device code flow', 'A sign-in for devices without a good keyboard: you enter their code on another device.'], ['Session', 'The time you stay signed in, without a new password.'], ['Conditional Access', 'Rules in Microsoft Entra ID that decide who may sign in, and how.']],
    quick: [['Is the login page fake?', 'No. It is the real page, and that is the trick.'], ['Who gets the session?', 'The device that shows the code: the attacker’s computer.'], ['Does a passkey stop it?', 'No. The page is real, so the passkey works.'], ['What question do you ask yourself?', '“Did I start this login?”'], ['What can IT do?', 'Block device code flow wherever possible.']],
  },
  'invoice-bank-details-fraud': {
    terms: [['Business email compromise', 'Fraud from a stolen or copied company mailbox.'], ['Call-back check', 'A call to a number you already had, before you change bank details.'], ['Four-eyes rule', 'Two people must approve.']],
    quick: [['Why can you not confirm by replying?', 'The reply goes back to the attacker.'], ['Which number do you call?', 'An old one from your own records, not from the email.'], ['Who approves a new bank account?', 'Two people.'], ['The money is gone. Who do you call first?', 'Your bank, at once, and ask for a recall.'], ['What beats attention?', 'A process that also works on a tired Friday.']],
  },
  'fake-it-helpdesk': {
    terms: [['Email flood', 'Hundreds of emails that hide something and make you nervous.'], ['Remote help tool', 'A program that lets another person control your screen.'], ['Ransomware', 'A program that locks files and asks for money.']],
    quick: [['What comes before the fake helper?', 'A flood of emails.'], ['How do you check that IT is real?', 'Call IT on the number you know.'], ['What do you never allow?', 'Control of your screen to someone who contacted you first.'], ['You allowed it. What first?', 'Disconnect the computer from the network and call IT.'], ['What can IT limit in Teams?', 'Chats from unknown outside companies.']],
  },
  'account-hacked-what-to-do': {
    terms: [['Forwarding rule', 'A mailbox setting that sends copies of your email to someone else.'], ['Recovery options', 'The phone number and email that can reset your account.'], ['Sign out everywhere', 'A button that ends open logins on other devices.']],
    quick: [['What is the order?', 'Money, email, sign out, clean up, warn.'], ['Why money first?', 'It leaves in seconds, and a frozen card is easy to undo.'], ['Why email second?', 'It can reset every other account.'], ['Is a new password enough?', 'No. Sign out everywhere too.'], ['Where does an attacker hide?', 'In rules, devices, connected apps and recovery options.']],
  },
  'security-controls-for-it-teams': {
    terms: [['Defence in depth', 'Several layers, so one failure is not the end.'], ['Phishing-resistant sign-in', 'Passkeys, security keys or Windows Hello for Business.'], ['DMARC', 'A rule that tells mail servers what to do with email that fakes your domain.'], ['Access token', 'A short-lived key that an app uses after sign-in.']],
    quick: [['Does a passkey stop device code phishing?', 'No. Block device code flow as well.'], ['What does DMARC not stop?', 'Lookalike domains and stolen mailboxes.'], ['What do you alert on in a mailbox?', 'New rules and new forwarding.'], ['Is revoking a session always instant?', 'No. Issued access tokens can last about an hour by default.'], ['Which control needs no technology?', 'Finance calls back before every bank change.']],
  },
};
