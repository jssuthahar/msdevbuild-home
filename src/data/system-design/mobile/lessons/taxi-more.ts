/**
 * MSD-101: the last module 2 deep dives (matching, trip state machine, push) and module 3
 * (mock interview). Standard lesson flow; deep dives have their own Simulate on Azure JSON.
 */
import type { SdLesson } from '../types';

const D = (label: string, href: string) => ({ label, href });

export const TAXI_MORE_DEEP: SdLesson[] = [
  /* -------------------------------------------------------------------- matching */
  {
    slug: 'matching',
    title: 'Matching the nearest driver',
    seoTitle: 'Driver Matching System Design on Azure',
    description: 'Match riders to drivers: geo search in Redis, drive-time ranking with Azure Maps, atomic reservations, offer timeouts and an expanding search radius.',
    minutes: 12,
    sim: 'matching',
    answer: 'Matching finds free drivers near the pickup with a **geo search**, ranks them by **drive time** (not straight-line distance), **reserves** the best one atomically so no other rider can take them, and offers the trip with a **short timeout** before moving to the next driver. If nobody is near, the search **radius expands**.',
    learn: ['Geo search in milliseconds', 'Rank by drive time', 'Atomic reservation', 'Timeouts and expanding radius'],
    tabs: ['azure', 'patterns'],
    story: 'Two riders at the same hotel book at the same second. Both phones say “Driver found: Ali”. Ali accepts once. One rider gets a car; the other gets a cancellation two minutes later.',
    why: 'Matching is a race. The design must decide who wins, every time.',
    eli10: 'At a sports day, two teachers both point at the same fast runner. The runner can only run for one team. The first teacher to put a sticker on the runner gets them; the other picks someone else.',
    explain: [
      '**Find.** Free drivers live in an **Azure Managed Redis** geo index (latest point, 30 s expiry). `GEOSEARCH` returns about 10 candidates within 3 km in a few milliseconds. In a quiet area the radius grows 1 → 3 → 10 km.',
      '**Rank.** Ask **Azure Maps** for a drive-time matrix from the candidates to the pickup. A driver 900 m away across a river can be 14 minutes away by road.',
      '**Reserve.** Before offering, reserve the winner with `SET driver:{id}:lock {tripId} NX EX 15`. Only one matcher can set it; the other moves to the next candidate. The lock expires by itself.',
      '**Offer.** Send the offer over the driver’s WebSocket (Azure Web PubSub) with a 15 s timeout. Decline or silence → release the lock and offer the next driver. The trip service, not matching, saves the final assignment.',
    ],
    table: {
      head: ['Step', 'Tool', 'Why'],
      rows: [
        ['Find', 'Redis GEOSEARCH', 'Milliseconds, fresh positions'],
        ['Rank', 'Azure Maps route matrix', 'Real drive time'],
        ['Reserve', 'Redis SET NX EX 15', 'One driver, one rider'],
        ['Offer', 'Web PubSub, 15 s timeout', 'Fast, then move on'],
        ['Widen', '1 → 3 → 10 km', 'Quiet areas still get cars'],
      ],
    },
    realWorld: 'Large ride platforms also batch requests for a second or two and solve the assignment for many riders at once. Batch matching improves total wait time at the cost of a tiny delay.',
    tip: 'Keep reservation locks short and always set an expiry. A lock without an expiry turns one crashed matcher into a driver nobody can book.',
    rule: 'Search fast, rank by road, reserve atomically, offer briefly.',
    quiz: [
      { q: 'Two matchers choose the same driver. What prevents a double assignment?', options: ['A longer timeout', 'An atomic reservation like Redis SET NX with an expiry', 'Sorting by rating', 'Push notifications'], answer: 1, why: 'Only one SET NX succeeds; the other picks the next driver.' },
      { q: 'Why rank by Azure Maps drive time?', options: ['It is cheaper', 'Straight-line distance ignores rivers and one-way streets', 'Redis cannot sort', 'It is required by law'], answer: 1, why: 'Arrival time depends on roads.' },
      { q: 'A driver ignores the offer. What should happen?', options: ['Wait for them', 'After about 15 s, release and offer the next driver', 'Cancel the trip', 'Call the driver'], answer: 1, why: 'Short timeouts keep the rider’s wait low.' },
      { q: 'No drivers within 1 km at 3 am. What should matching do?', options: ['Show “no cars”', 'Expand the radius step by step', 'Pick a random driver', 'Retry every second'], answer: 1, why: 'Suburbs need a bigger search area.' },
      { q: 'Why must every lock have an expiry?', options: ['To save memory', 'A crashed matcher would otherwise hold the driver forever', 'Redis requires it', 'For logging'], answer: 1, why: 'Expiry makes locks self-healing.' },
    ],
    faq: [
      { q: 'How do ride apps decide which driver gets a trip?', a: 'They search free drivers near the pickup, rank them by estimated drive time (often also rating and acceptance rate), reserve the best one so no other rider can take them, and offer the trip with a short timeout.' },
      { q: 'Should matching run on the phone?', a: 'No. Only the server sees every driver and every rider, so only the server can resolve races fairly.' },
      { q: 'Is the nearest driver always the best match?', a: 'No. The nearest driver in a straight line can be across a river or facing the wrong way on a one-way street. Rank by drive time, and many teams also weigh acceptance rate and how long the driver has waited.' },
    ],
    interview: [
      { level: 'intermediate', q: 'Design driver matching for one city.', a: 'Redis geo index of free drivers (expiry 30 s) → GEOSEARCH 3 km → Azure Maps route matrix → reserve with SET NX EX 15 → offer over WebSocket with a 15 s timeout → next driver on decline; widen radius when empty; trip service records the assignment.' },
      { level: 'advanced', q: 'When would you batch matching?', a: 'At high demand: collect requests for 1–2 seconds, then assign many riders to many drivers at once to minimise total wait. Trade-off: a small added delay for better global results.' },
    ],
    docs: [D('Azure Maps routing best practices', 'https://learn.microsoft.com/azure/azure-maps/how-to-use-best-practices-for-routing'), D('Azure Managed Redis', 'https://learn.microsoft.com/azure/redis/overview')],
  },

  /* ---------------------------------------------------------------- trip state */
  {
    slug: 'trip-state-machine',
    title: 'The trip state machine',
    seoTitle: 'Trip State Machine System Design on Azure',
    description: 'Model a trip as a state machine: allowed transitions, optimistic concurrency with Cosmos DB ETags, events from the change feed, and apps that re-sync.',
    minutes: 12,
    sim: 'trip-state',
    answer: 'A trip is a **state machine**: REQUESTED → MATCHED → ARRIVED → ON_TRIP → COMPLETED → PAID, or CANCELLED. One service owns it, rejects **invalid moves**, writes with **optimistic concurrency** (Cosmos DB ETag + If-Match, so two writers cannot both win), and publishes changes from the **change feed**, so an update is never saved without being announced.',
    learn: ['States and allowed moves', 'ETag and 412 retries', 'Events from the change feed', 'Apps follow the server'],
    tabs: ['azure', 'patterns'],
    story: 'The driver taps Start trip at the same second the rider taps Cancel. The database ends up saying ON_TRIP, the driver drives off, and the rider is charged for a trip she cancelled.',
    why: 'Two people, two phones, one trip. Without rules, the last write wins, and it is often the wrong one.',
    eli10: 'A board game has rules: you cannot jump from start to finish. And if two players move the same piece at once, the referee checks who moved first and says “try again” to the other.',
    explain: [
      '**States and moves.** Write the allowed moves down: MATCHED only from REQUESTED, ON_TRIP only from ARRIVED, CANCELLED only before ON_TRIP (with a fee rule after ARRIVED). The trip service rejects anything else.',
      '**Concurrency.** Read the trip and its `_etag` from **Azure Cosmos DB**, decide, then replace with `If-Match: <etag>`. If someone changed it first, Cosmos DB returns **412 Precondition Failed**; re-read and decide again on fresh data.',
      '**Events.** Do not publish events from request code: a crash after saving loses them. An **Azure Functions Cosmos DB trigger** reads the **change feed** and publishes every saved change to Web PubSub and push.',
      '**Apps.** Phones show whatever the server says. After every reconnect or app open they re-read the trip with `GET /trips/{id}`, because socket messages missed while offline are gone.',
    ],
    table: {
      head: ['From', 'Allowed to'],
      rows: [
        ['REQUESTED', 'MATCHED, CANCELLED'],
        ['MATCHED', 'ARRIVED, CANCELLED, REQUESTED (driver declined)'],
        ['ARRIVED', 'ON_TRIP, CANCELLED (with fee)'],
        ['ON_TRIP', 'COMPLETED'],
        ['COMPLETED', 'PAID'],
      ],
    },
    realWorld: 'Order, booking and delivery systems all use the same idea. Teams that draw the state diagram first find most edge cases (“can you cancel after pickup?”) before writing code.',
    tip: 'Store every transition as an event with who, when and from which state. Support teams answer “why was I charged?” from that history.',
    rule: 'One owner, allowed moves only, If-Match on every write.',
    quiz: [
      { q: 'Two updates to the same trip arrive together. What stops the wrong one from silently winning?', options: ['Last write wins', 'Replace with If-Match on the ETag; the loser gets 412 and re-reads', 'A longer timeout', 'Two databases'], answer: 1, why: 'Optimistic concurrency detects the conflict.' },
      { q: 'Where should trip events be published from?', options: ['The request handler after saving', 'The Cosmos DB change feed', 'The phone', 'A nightly job'], answer: 1, why: 'The change feed sees every saved change, even after a crash.' },
      { q: 'A driver sends COMPLETED while the trip is ARRIVED. What should happen?', options: ['Accept it', 'Reject the invalid move', 'Delete the trip', 'Mark it PAID'], answer: 1, why: 'COMPLETED is only allowed after ON_TRIP.' },
      { q: 'The rider app was offline for a minute. What must it do on reconnect?', options: ['Nothing', 'Re-read the trip from the server', 'Replay its own events', 'Ask the driver'], answer: 1, why: 'Missed socket messages are not replayed.' },
      { q: 'What HTTP status does Cosmos DB return for a stale If-Match?', options: ['404', '409', '412', '500'], answer: 2, why: '412 Precondition Failed.' },
    ],
    faq: [
      { q: 'What is a state machine in app design?', a: 'A list of states (like REQUESTED or ON_TRIP) and the allowed moves between them. The server accepts only allowed moves, so the data can never end up in an impossible state.' },
      { q: 'What is optimistic concurrency?', a: 'Read a version number with the data, and when you write, say “only if the version is still X”. If someone changed it first, the write fails and you try again with fresh data.' },
      { q: 'Is a state machine overkill for a small app?', a: 'No. Even a small app has races like cancel versus start. Writing the allowed moves down takes an hour and prevents wrong charges and stuck trips, which cost far more to fix later.' },
    ],
    interview: [
      { level: 'intermediate', q: 'Rider cancels while the driver starts the trip. What happens?', a: 'Both commands read version 7; one write succeeds and moves to version 8; the other gets 412, re-reads, sees the new state and applies the rule (e.g. cancel no longer allowed after ON_TRIP, or start not allowed after CANCELLED).' },
      { level: 'advanced', q: 'How do you avoid losing notifications when the service crashes?', a: 'Treat the database as the source of events: a change-feed processor publishes every committed change (the outbox idea), with at-least-once delivery and idempotent consumers.' },
    ],
    docs: [D('Cosmos DB optimistic concurrency', 'https://learn.microsoft.com/azure/cosmos-db/database-transactions-optimistic-concurrency'), D('Cosmos DB change feed', 'https://learn.microsoft.com/azure/cosmos-db/change-feed')],
  },

  /* ---------------------------------------------------------------------- push */
  {
    slug: 'push-notifications',
    title: 'Push notifications that arrive',
    seoTitle: 'Push Notification System Design on Azure',
    description: 'Design push notifications for a ride app: Notification Hubs with FCM v1 and APNs, installations and tags, token refresh and safe lock-screen text.',
    minutes: 11,
    sim: 'push',
    answer: 'Push notifications are **best effort**: they can be late, merged or dropped. Send them through **Azure Notification Hubs** (FCM v1 for Android, APNs for iOS) to a **tag** for the person, update the device **installation on every app start**, push **only state changes** with **short text and no personal data**, and let the app **re-read the truth** when it opens.',
    learn: ['One hub for Android and iOS', 'Installations and tags', 'Push only state changes', 'Lock-screen privacy'],
    tabs: ['azure', 'patterns'],
    story: 'Priya reinstalled the app yesterday. Today her driver arrives and waits 5 minutes outside. She never got the push: it went to her old device token.',
    why: 'Pushes travel through Google and Apple, not your servers. Design for the parts you do not control.',
    eli10: 'A push is like a note under the door: it says “something changed, come and look”. You still open the door to see what really happened.',
    explain: [
      '**One hub.** The trip service sends once to **Azure Notification Hubs** with a tag like `user:42`. The hub delivers through **FCM v1** (the legacy FCM API was retired in 2024) and **APNs** to all of that person’s devices.',
      '**Fresh registrations.** On every app start, create or update the device **installation** with the current token and the user tag. Tokens change after reinstalls, restores and OS updates.',
      '**Few, safe pushes.** Push only state changes (driver matched, arrived, trip ended, receipt): about five per trip. Live location stays on the WebSocket. Lock screens are public, so use short text without names, plates or addresses.',
      '**Trust the server, not the push.** When the app opens, it calls `GET /trips/{id}` and shows that. A late push then does no harm.',
    ],
    table: {
      head: ['Rule', 'Why'],
      rows: [
        ['Tag by user, not device', 'Reaches every phone the person uses'],
        ['Update installation on start', 'Tokens change after reinstalls'],
        ['FCM v1 credentials', 'Legacy FCM API is retired'],
        ['Only state changes', 'No throttling, no muted apps'],
        ['Short text, re-sync on open', 'Privacy and correctness'],
      ],
    },
    realWorld: 'Apps that push too often see users turn notifications off within days, and both mobile platforms limit how often a background app can be woken.',
    tip: 'Add an in-app status as well as the push. If the push is late, the app still shows the right state the moment it is opened.',
    rule: 'A push says “look”; the server says what happened.',
    quiz: [
      { q: 'Priya reinstalled the app and stopped getting pushes. What fixes it?', options: ['Send twice', 'Update the device installation with the new token on every app start', 'Use email', 'Increase the hub tier'], answer: 1, why: 'Old tokens become invalid after reinstalls.' },
      { q: 'Which Android credentials should a hub use today?', options: ['Legacy FCM server key', 'FCM v1 (service account)', 'APNs certificate', 'None'], answer: 1, why: 'The legacy FCM API was retired in June 2024.' },
      { q: 'Should live driver location be sent as pushes?', options: ['Yes, every 4 s', 'No, keep location on the WebSocket and push only state changes', 'Only on iOS', 'Only at night'], answer: 1, why: 'Too many pushes are throttled and get notifications turned off.' },
      { q: 'What should a lock-screen notification say?', options: ['Driver name, plate and home address', 'Short text like “Your driver is here”', 'The full receipt', 'Nothing'], answer: 1, why: 'Lock screens are visible to anyone nearby.' },
      { q: 'How do you target all of one person’s devices?', options: ['Loop over device tokens in your code', 'Send to a tag such as user:42', 'Broadcast to everyone', 'Use SMS'], answer: 1, why: 'Tags group installations by person.' },
    ],
    faq: [
      { q: 'Are push notifications guaranteed to arrive?', a: 'No. Delivery through FCM and APNs is best effort and can be delayed by battery saving or dropped. Design the app to re-read the state when it opens.' },
      { q: 'What is the difference between a WebSocket message and a push notification?', a: 'A WebSocket message reaches an app that is open and connected, in under a second. A push reaches a closed or backgrounded app through Google or Apple, with no timing guarantee.' },
      { q: 'Can I skip push and just use the WebSocket?', a: 'No. Mobile platforms close sockets soon after an app goes to the background. Push is the only way to reach a closed app, so you need both: the socket for live data, push for “come back and look”.' },
    ],
    interview: [
      { level: 'beginner', q: 'Why use Azure Notification Hubs instead of calling FCM and APNs yourself?', a: 'One API and tag system for both platforms, it manages device installations and scales to millions of devices.' },
      { level: 'intermediate', q: 'Design notifications for a ride app.', a: 'Trip service emits state changes (from the change feed) → Notification Hubs to tag user:{id} → FCM v1 / APNs; installations updated on every app start; short text; app re-syncs on open; live data on WebSocket only.' },
    ],
    docs: [D('Notification Hubs overview', 'https://learn.microsoft.com/azure/notification-hubs/notification-hubs-push-notification-overview'), D('Migrate to FCM v1', 'https://learn.microsoft.com/azure/notification-hubs/notification-hubs-gcm-to-fcm')],
  },
];

export const TAXI_INTERVIEW: SdLesson[] = [
  {
    slug: 'mock-interview',
    og: { image: '/og/system-design/mobile/taxi-booking/mock-interview/og.png', alt: 'Card: "Design the taxi app in 45 minutes". The interview plan: 5 min requirements, 5 min estimates, 10 min high-level design, 15 min deep dives on location, matching and payments, 5 min failures and trade-offs, 5 min questions.' },
    title: 'Mock interview: design the taxi app in 45 minutes',
    seoTitle: 'Ride-Hailing System Design Interview Guide',
    description: 'A 45-minute plan for the ride-hailing system design interview: requirements, estimates, design, deep dives, failures and trade-offs, with model answers.',
    minutes: 15,
    answer: 'In a 45-minute interview, spend time like an architect: **5 min requirements**, **5 min estimates**, **10 min high-level design**, **15 min deep dives** (location, matching, payments), **5 min failures and trade-offs**, **5 min questions**. Say your trade-offs out loud; the interviewer is grading your decisions, not your box count.',
    learn: ['A 45-minute timeline', 'What to say in each phase', 'Common follow-up questions', 'Red flags to avoid'],
    tabs: ['flow', 'pick-comm', 'lab'],
    story: 'A candidate draws 20 boxes in the first 10 minutes. The interviewer asks “how many drivers?” and the candidate has no idea. The rest of the hour is spent going back.',
    why: 'Interviews reward a clear process more than a perfect diagram.',
    eli10: 'Building a sandcastle with friends: first agree how big, then draw the outline in the sand, then build the towers one by one, then check the tide.',
    explain: [
      '**0–5 min: requirements.** Riders book, see the car, pay; drivers go online, accept, navigate. Ask: which countries? how many drivers? scheduled rides? pooling? Agree targets: match < 10 s, car on map ≤ 5 s old, 99.95% booking.',
      '**5–10 min: estimates.** 1M drivers × 1 ping / 4 s ≈ 250k events/s; 3M trips a day ≈ 35 bookings/s average, ~5× at peak. Conclusion out loud: location is a stream, booking is a small command API.',
      '**10–20 min: high-level design.** Two paths: WebSocket → stream → geo index for location; HTTPS → gateway → trip service → database for commands; push only to wake. Map to Azure only if asked or if it helps.',
      '**20–35 min: deep dives.** Pick two or three: location pipeline, matching race (atomic reservation), payments (idempotency at every hop), trip state (ETag), multi-region. **35–40 min: failures** (network drop, killed app, region down, surge). **40–45 min:** trade-offs and your questions.',
    ],
    table: {
      head: ['Minute', 'Phase', 'Say this'],
      rows: [
        ['0–5', 'Requirements', '“Let me confirm scope and numbers first.”'],
        ['5–10', 'Estimates', '“250k events/s means location is a stream.”'],
        ['10–20', 'High-level design', '“Two paths: a lossy stream and exactly-once commands.”'],
        ['20–35', 'Deep dives', '“The hardest part is matching races; here is the lock.”'],
        ['35–45', 'Failures + trade-offs', '“If a region fails, Front Door moves traffic; here is the cost.”'],
      ],
    },
    realWorld: 'Interviewers at large companies use rubrics with lines like “gathered requirements”, “made reasonable estimates”, “identified bottlenecks” and “discussed trade-offs”. The timeline above hits every line.',
    tip: 'When you do not know something, say how you would find out (“I would load-test the matcher at 2× peak”). Guessing confidently is a red flag; reasoning openly is a green one.',
    rule: 'Scope, size, sketch, deepen, break, trade.',
    quiz: [
      { q: 'What should the first five minutes cover?', options: ['The database schema', 'Requirements and target numbers', 'Kubernetes settings', 'The UI'], answer: 1, why: 'Every later decision depends on them.' },
      { q: 'Why estimate events per second early?', options: ['To show maths skills', 'It decides whether location is a stream or an API', 'Interviewers require it', 'To pick a cloud'], answer: 1, why: '250k events/s rules out a plain REST design.' },
      { q: 'Which is a red flag in a design interview?', options: ['Asking clarifying questions', 'Drawing many boxes before agreeing scope', 'Naming trade-offs', 'Saying how you would test'], answer: 1, why: 'It leads to rework and missed requirements.' },
      { q: 'You have 15 minutes for deep dives. What do you pick?', options: ['Logging format', 'Two or three of the hardest parts: location, matching, payments', 'Colour of the map', 'CI/CD'], answer: 1, why: 'Depth on the hard parts shows architect thinking.' },
      { q: 'The interviewer asks about a region outage. A strong answer mentions…', options: ['Restarting servers', 'Multi-region stamps, Front Door failover and replicated data, with the cost', 'A bigger VM', 'Nothing can be done'], answer: 1, why: 'Failover plus its trade-off.' },
    ],
    faq: [
      { q: 'How do I prepare for a ride-hailing system design interview?', a: 'Practise the 45-minute timeline out loud, know the numbers (events per second, trips per second), and be ready to go deep on location, matching, payments and failures.' },
      { q: 'Should I name cloud services in a system design interview?', a: 'Describe the role first (“a stream”, “an in-memory geo index”). Name services such as Azure Event Hubs or Azure Managed Redis when it adds clarity or the interviewer asks.' },
      { q: 'What if I do not know the answer to a follow-up question?', a: 'Say what you would measure or test to find out, and reason from the numbers you agreed earlier. Interviewers grade the thinking; a confident guess that is wrong scores worse than an honest plan.' },
    ],
    interview: [
      { level: 'intermediate', q: 'Follow-up: how would you add scheduled rides?', a: 'Save the trip as SCHEDULED, schedule a durable message (Service Bus) for pickup minus 20 minutes, then run normal matching; remind rider and driver by push.' },
      { level: 'advanced', q: 'Follow-up: how do you keep costs under control at global scale?', a: 'Right-size the GPS interval, use autoscale with limits, cache route results per area, keep hot data small with expiries, archive cold data cheaply, and review cost per trip as a metric.' },
      { level: 'advanced', q: 'Follow-up: what would you monitor on day one?', a: 'Match time p95, booking error rate, stream lag, socket connection count, payment failures and dead-letter count, push delivery failures, and cost per trip.' },
    ],
    docs: [D('Azure Architecture Center', 'https://learn.microsoft.com/azure/architecture/'), D('Well-Architected Framework', 'https://learn.microsoft.com/azure/well-architected/')],
  },
];
