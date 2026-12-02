/**
 * MSD-101 module 2 "Deep dives": one hard problem per lesson and how to solve it, each with its
 * own Simulate on Azure JSON (src/data/sims/<sim>.json). Standard lesson flow, no real brand names.
 */
import type { SdLesson } from '../types';

const D = (label: string, href: string) => ({ label, href });

export const TAXI_DEEP_LESSONS: SdLesson[] = [
  /* --------------------------------------------------------------- live location */
  {
    slug: 'live-location',
    og: { image: '/og/system-design/mobile/taxi-booking/live-location/og.png', alt: 'Card: "Live driver location at scale". 1M drivers send a point every 4 s into Event Hubs at 250k events a second, then a Redis geo index keeps only the latest point with a 30 s expiry; GEOSEARCH 3 km finds about 10 free drivers in a few milliseconds.' },
    title: 'Live driver location at scale',
    seoTitle: 'Live Location Tracking System Design',
    description: 'Design live GPS tracking for 1M drivers: WebSocket ingest, Event Hubs, Redis geo index, battery-aware intervals and offline buffering on Azure.',
    minutes: 14,
    sim: 'live-location',
    answer: 'Live location is a **stream**, not an API: phones send small GPS points over one WebSocket, a stream (Event Hubs) absorbs the peak, readers keep **only the latest point per driver** in an in-memory geo index with an expiry, and every raw point is archived for fares. The phone decides the cost: the GPS interval sets traffic and battery, and an offline buffer keeps tunnels from leaving gaps.',
    learn: ['Size a GPS stream', 'Latest point vs full history', 'Scale readers on lag', 'Battery-aware intervals'],
    tabs: ['azure', 'load', 'patterns'],
    story: 'At 6 pm a city has 80,000 drivers online. The cars on the rider map start to freeze, matching sends drivers who left 10 seconds ago, and drivers say the app eats their battery by lunch.',
    why: 'All three problems come from one design: treating GPS like normal API calls.',
    eli10: 'Imagine every taxi shouting “I am here” every 4 seconds. A smart helper writes down only the newest shout for each taxi on a whiteboard, and also drops every shout into a big box for later. The whiteboard is fast; the box is complete.',
    explain: [
      '**Ingest.** Each driver phone keeps one WebSocket to **Azure Web PubSub** and sends a ~120-byte point. A Web PubSub event listener forwards points into **Azure Event Hubs**, partitioned by city. At 1M drivers every 4 s that is ~250k events/s, beyond Event Hubs Standard (40 throughput units), so use Premium or Dedicated, or a namespace per region.',
      '**Two copies, two jobs.** A location service on **Azure Container Apps** reads the stream and writes only the latest point per driver to an **Azure Managed Redis** geo index with a 30 s expiry. **Event Hubs Capture** writes every raw point to **Data Lake Storage** for fares, disputes and analytics.',
      '**Keep up.** Scale readers on stream lag with a KEDA Event Hubs rule, up to one reader per partition. Watch lag in Application Insights: it is the first sign the pipeline is too small.',
      '**The phone.** GPS every 4 s on a trip, every 15–30 s while waiting, batched when the signal is weak, buffered for up to 5 minutes offline and sent oldest first. The rider app animates between points so 4 s looks live.',
    ],
    table: {
      head: ['Decision', 'Choice', 'Why'],
      rows: [
        ['Transport', 'WebSocket (Web PubSub)', 'One connection, no request per point'],
        ['Buffer', 'Event Hubs, partition by city', 'Absorbs peaks; parallel readers'],
        ['Hot data', 'Redis geo index, 30 s expiry', 'Fast “near me”, silent drivers vanish'],
        ['Cold data', 'Event Hubs Capture → Data Lake', 'Full routes for fares and disputes'],
        ['Phone', '4 s on trip, 20 s idle, offline buffer', 'Battery and complete routes'],
      ],
    },
    realWorld: 'Delivery and ride apps across Southeast Asia run the same split: a hot index for matching and a cold archive for money and analytics. The archive is often what settles a fare dispute.',
    tip: 'Never compute fares from the Redis index. It only keeps the latest point. Fares come from the full route in the archive.',
    rule: 'Hot index for now, cold archive for the record.',
    quiz: [
      { q: 'Why keep only the latest point per driver in Redis?', options: ['Redis cannot store more', 'Matching needs “where is each driver now”, fast and small', 'It is cheaper to lose data', 'Fares need it'], answer: 1, why: 'The hot index answers one question quickly; history lives in the archive.' },
      { q: 'Event Hubs Standard tops out at 40 throughput units. What does 250k events/s need?', options: ['More partitions only', 'Premium or Dedicated, or split by region', 'A bigger Redis', 'Polling'], answer: 1, why: '1 TU ≈ 1,000 events/s in, so 40 TU is about 40k events/s.' },
      { q: 'How should readers scale?', options: ['Fixed 2 replicas', 'On CPU only', 'On stream lag, up to one reader per partition', 'Manually at 6 pm'], answer: 2, why: 'Lag shows unread work directly.' },
      { q: 'A driver goes through a tunnel for 2 minutes. What should the app do?', options: ['Drop the points', 'Buffer and send oldest first', 'End the trip', 'Switch to SMS'], answer: 1, why: 'Fares and safety need the full route.' },
      { q: 'What keeps raw points without extra code?', options: ['Event Hubs Capture', 'Redis persistence', 'Web PubSub history', 'Notification Hubs'], answer: 0, why: 'Capture writes the stream to Blob or Data Lake Storage automatically.' },
    ],
    faq: [
      { q: 'How do apps like ride-hailing track drivers in real time?', a: 'Phones stream small GPS points over a WebSocket into a stream service; a reader keeps the latest point per driver in an in-memory geo index for matching, and the full stream is archived for fares and analytics.' },
      { q: 'Why not send driver GPS points to a REST API?', a: 'At 1M drivers every 4 s that is about 250,000 requests a second, so the API tier becomes huge and costly. One WebSocket per phone into a stream service handles the same load with far fewer servers.' },
      { q: 'Can I calculate fares from the live location index?', a: 'No. The live index keeps only the latest point per driver and drops it after 30 s. Fares come from the full route, which Event Hubs Capture archives in Data Lake Storage.' },
      { q: 'How often should a driver app send GPS?', a: 'About every 4 s on a trip or on the way to a pickup, every 15–30 s while waiting, and less when the battery is low. Smooth animation on the rider phone hides the gap.' },
    ],
    interview: [
      { level: 'intermediate', q: 'Design the location pipeline for 1M drivers.', a: 'WebSocket ingest (Web PubSub) → Event Hubs partitioned by city (Premium) → readers on Container Apps scaled on lag → Redis geo index with expiry; Event Hubs Capture to Data Lake for history; monitor lag.' },
      { level: 'advanced', q: 'How do you detect fake GPS?', a: 'Check speed and jumps between points, compare with cell or Wi-Fi hints where allowed, flag mock-location settings on Android, and review flagged drivers by stream analytics plus a human queue.' },
    ],
    docs: [D('Web PubSub event listener', 'https://learn.microsoft.com/azure/azure-web-pubsub/howto-develop-event-listener'), D('Event Hubs Capture', 'https://learn.microsoft.com/azure/event-hubs/event-hubs-capture-overview'), D('Scale Container Apps', 'https://learn.microsoft.com/azure/container-apps/scale-app')],
  },

  /* ------------------------------------------------------------------- payments */
  {
    slug: 'payments',
    og: { image: '/og/system-design/mobile/taxi-booking/payments/og.png', alt: 'Card: "Payments without double charges". Two POST /payments requests with the same Idempotency-Key reach one ledger row per trip: 201 Charged $18.40 once, the retry gets 200 Same charge, and "Charged twice: $36.80" is crossed out.' },
    title: 'Payments without double charges',
    seoTitle: 'Payment System Design: Charge Only Once',
    description: 'Charge exactly once: idempotency keys, Service Bus duplicate detection, a unique-key ledger, signed webhooks and safe retries, simulated on Azure.',
    minutes: 14,
    sim: 'payments',
    answer: 'A payment must happen **exactly once** in a world where networks drop and queues deliver **at least once**. Put the charge on a queue, keep **one ledger record per trip** (a unique key), send an **idempotency key** to the payment provider, trust only **signed webhooks**, and retry with **backoff and a limit** into a dead-letter queue.',
    learn: ['At-least-once delivery', 'Idempotency at every hop', 'Signed webhooks', 'Retries that do not storm'],
    tabs: ['azure', 'patterns'],
    story: 'A support ticket: “You charged me RM 64 for a RM 32 ride.” The logs show one trip, two charge calls, 900 ms apart. The first call worked; its reply was lost.',
    why: 'Every hop between the app and the bank can repeat. The design must make repeats harmless.',
    eli10: 'When you pay at a shop and the machine freezes, the cashier checks the receipt number before swiping again. The receipt number is the idempotency key.',
    explain: [
      '**Queue the work.** When a trip completes, the trip service puts a charge command on **Azure Service Bus** with MessageId = tripId. Turn on **duplicate detection** (Standard or Premium) so a repeated message in the window is dropped.',
      '**One record per trip.** The payment service inserts a PENDING record in **Cosmos DB** with a **unique key** on /tripId. A second insert for the same trip fails, so two workers cannot both charge.',
      '**Idempotent provider call.** Send an **Idempotency-Key** (for example the tripId) with the charge. If the reply is lost and you retry, the provider returns the first result. Read the provider key from **Key Vault** with a managed identity.',
      '**Confirm safely.** Mark PAID only when the provider’s **signed webhook** arrives; **API Management** verifies the signature. Retry failures with exponential backoff and jitter; after the max delivery count the message goes to the **dead-letter queue** for a human.',
    ],
    table: {
      head: ['Repeat source', 'Guard'],
      rows: [
        ['App retries the trip end', 'Idempotency-Key on the API'],
        ['Queue delivers twice', 'Duplicate detection + unique key'],
        ['Worker retries the charge', 'Idempotency-Key to the provider'],
        ['Webhook arrives twice', 'Ledger state check (already PAID)'],
        ['Fake webhook', 'Signature verified at the gateway'],
      ],
    },
    realWorld: 'Payment providers document idempotency keys because double charges are the number one payment support ticket. Teams that add them at every hop rarely see the problem again.',
    tip: 'Use a business id (tripId) as the idempotency key, not a random id per attempt. A new random id on each retry protects nothing.',
    rule: 'Every hop may repeat. Make every repeat harmless.',
    quiz: [
      { q: 'Service Bus delivers a message twice. What protects the charge?', options: ['Nothing, queues are exactly-once', 'Duplicate detection plus a unique key on tripId', 'A longer lock duration', 'Basic tier'], answer: 1, why: 'Queues are at-least-once; the receiver must tolerate repeats.' },
      { q: 'Which value makes a good idempotency key for a trip charge?', options: ['A new GUID per attempt', 'The tripId', 'The current time', 'The card number'], answer: 1, why: 'It must be the same on every retry of the same charge.' },
      { q: 'When should the trip be marked PAID?', options: ['When the charge call is sent', 'When a signed provider webhook confirms it', 'When the rider closes the app', 'Immediately at trip end'], answer: 1, why: 'Only the provider knows the money moved.' },
      { q: 'The provider is down for 3 minutes. What retry policy is right?', options: ['Every second, forever', 'Backoff with jitter, max tries, then dead-letter', 'No retries', 'Retry from the phone'], answer: 1, why: 'Fast endless retries become a storm.' },
      { q: 'Which Service Bus tier supports duplicate detection?', options: ['Basic only', 'Standard and Premium', 'None', 'Only Premium'], answer: 1, why: 'Duplicate detection is not available in Basic.' },
    ],
    faq: [
      { q: 'How do payment systems avoid double charging?', a: 'Idempotency keys on every call, one ledger record per order (a unique key), duplicate detection on the queue, and confirmation only from signed provider webhooks.' },
      { q: 'What is a good idempotency key for a payment?', a: 'A business id such as the trip id, reused on every retry of the same charge. A new random id for each attempt protects nothing, because the provider sees every retry as a new payment.' },
      { q: 'Does Azure Service Bus deliver each message exactly once?', a: 'No. Service Bus delivers at least once, so a message can arrive twice. Turn on duplicate detection (Standard or Premium tier) and keep a unique key per trip in the ledger, so a repeat cannot charge again.' },
      { q: 'Should a mobile app call the payment provider directly?', a: 'Only for card entry with the provider’s own SDK, which returns a token. Charging happens on your server with the token and an idempotency key.' },
    ],
    interview: [
      { level: 'intermediate', q: 'Design the charge flow after a ride.', a: 'TripCompleted → Service Bus (MessageId = tripId, dedup on) → payment service inserts PENDING (unique /tripId) → charge with Idempotency-Key → signed webhook via API Management → PAID → receipt push; backoff, max tries, dead-letter queue.' },
      { level: 'advanced', q: 'How do you reconcile with the provider each night?', a: 'Pull the provider’s settlement report, compare with the ledger by tripId, flag missing, extra or mismatched amounts into a review queue, and never auto-refund without a rule or a human.' },
    ],
    docs: [D('Service Bus duplicate detection', 'https://learn.microsoft.com/azure/service-bus-messaging/duplicate-detection'), D('Cosmos DB unique keys', 'https://learn.microsoft.com/azure/cosmos-db/unique-keys'), D('Service Bus dead-letter queues', 'https://learn.microsoft.com/azure/service-bus-messaging/service-bus-dead-letter-queues')],
  },

  /* -------------------------------------------------------------- surge pricing */
  {
    slug: 'surge-pricing',
    title: 'Fares and surge pricing',
    seoTitle: 'Surge Pricing System Design on Azure',
    description: 'Design fares and surge pricing: zone counters from a stream, caps in App Configuration, locked quotes, and a fallback when the forecast model is down.',
    minutes: 12,
    sim: 'surge-pricing',
    answer: 'Surge pricing compares **demand and supply per zone** in short time windows and multiplies the base fare, **capped** per city. The rider gets a **quote with an id** that is valid for 2 minutes and books with it, so the price shown is the price paid. A forecast model helps move drivers early, but pricing must keep working **without it**.',
    learn: ['Zone counters from a stream', 'Caps as config', 'Quote ids lock the price', 'Fallback when ML fails'],
    tabs: ['azure', 'patterns'],
    story: 'A concert ends. In one minute 5,000 people open the app near the stadium. Within seconds a screenshot of a 6.8× fare is trending.',
    why: 'Surge is an algorithm, a product promise and sometimes a legal limit, all at once.',
    eli10: 'When a lot of kids want ice cream and only a few ice-cream vans are nearby, the price goes up a little so more vans drive over. But there is a rule: it can never cost more than double.',
    explain: [
      '**Count.** App opens and driver pings flow into **Event Hubs**. An **Azure Stream Analytics** job counts open requests and free drivers per zone in **1-minute tumbling windows** and writes the counts to **Azure Managed Redis**.',
      '**Price.** The pricing service (Container Apps) reads the zone counters, applies the city’s rules from **Azure App Configuration** (cap, base fare, flags), and optionally a demand forecast from an **Azure Machine Learning** endpoint.',
      '**Promise.** It saves the quote in **Cosmos DB** with a 2-minute time-to-live and returns a quote id. Booking with the quote id charges exactly that price.',
      '**Degrade.** If the forecast endpoint is slow or down, fall back to rules from the live counters. Caps live in config so operations can change them without an app release.',
    ],
    table: {
      head: ['Part', 'Azure', 'Why'],
      rows: [
        ['Zone counts', 'Stream Analytics (1-min windows)', 'Fresh demand and supply'],
        ['Counters store', 'Azure Managed Redis', 'Read on every quote'],
        ['Rules and caps', 'Azure App Configuration', 'Change without a release'],
        ['Forecast', 'Azure Machine Learning endpoint', 'Optional, with a fallback'],
        ['Quotes', 'Cosmos DB with TTL', 'Price shown = price paid'],
      ],
    },
    realWorld: 'Several cities and countries cap ride-hailing surge by regulation, and app stores and consumer law expect the shown price to be honoured. Caps-as-config and quote ids are how teams meet both.',
    tip: 'Show the multiplier and the reason (“busy area”) before booking. Surprise is what makes surge feel unfair.',
    rule: 'Count fast, cap always, honour the quote.',
    quiz: [
      { q: 'Why book with a quote id?', options: ['Faster booking', 'The rider pays exactly the price shown', 'It removes surge', 'It saves storage'], answer: 1, why: 'The price is saved with the quote and reused at booking.' },
      { q: 'Where should the surge cap live?', options: ['Hard-coded in the app', 'In App Configuration per city', 'In the ML model', 'In Redis only'], answer: 1, why: 'Operations can change it without a release.' },
      { q: 'The forecast model is down. What should pricing do?', options: ['Stop quotes', 'Use rule-based surge from live counters', 'Use yesterday’s prices', 'Remove surge entirely'], answer: 1, why: 'AI features need a non-AI fallback.' },
      { q: 'Why 1-minute windows instead of 15-minute ones?', options: ['Cheaper', 'Surge reacts while the crowd is still there', 'Required by Azure', 'Less data'], answer: 1, why: 'Long windows react after demand is gone.' },
      { q: 'Which service counts events per zone in time windows?', options: ['Azure Stream Analytics', 'Notification Hubs', 'Key Vault', 'Front Door'], answer: 0, why: 'Its window functions aggregate streams over time.' },
    ],
    faq: [
      { q: 'How does surge pricing work in ride apps?', a: 'Each city is split into zones. When open requests outgrow free drivers in a zone, a capped multiplier is applied to the base fare and shown before booking. The quote is honoured if the rider books in time.' },
      { q: 'How do I make sure the rider pays the price shown?', a: 'Give the rider a quote with an id, saved on the server for about 2 minutes. Booking with that quote id charges exactly the price shown, even if surge changes a second later.' },
      { q: 'What happens to surge pricing when the forecast model is down?', a: 'Pricing keeps working. The pricing service falls back to rule-based surge from the live zone counters, and the caps stay in Azure App Configuration, so operations can change them without an app release.' },
      { q: 'Should surge be calculated on the phone?', a: 'No. Prices are always calculated and saved on the server; the phone only shows the quote and books with its id.' },
    ],
    interview: [
      { level: 'intermediate', q: 'Design surge pricing for a ride app.', a: 'Stream app opens and driver pings into Event Hubs, aggregate per zone in 1-minute windows with Stream Analytics into Redis, apply rules and caps from App Configuration in a pricing service, save quotes with TTL in Cosmos DB, book by quote id, fall back to rules when the forecast fails.' },
      { level: 'advanced', q: 'How do you stop surge from flickering zone to zone?', a: 'Smooth multipliers over a few windows, use hysteresis (rise fast, fall slowly within limits), blend neighbouring zones, and cap the change per minute.' },
    ],
    docs: [D('Stream Analytics windowing', 'https://learn.microsoft.com/azure/stream-analytics/stream-analytics-window-functions'), D('App Configuration overview', 'https://learn.microsoft.com/azure/azure-app-configuration/overview'), D('Cosmos DB time to live', 'https://learn.microsoft.com/azure/cosmos-db/nosql/time-to-live')],
  },
];
