import type { SceneSpec } from '@msdevbuild/config/scenes';

/**
 * System Design: one stick-figure scene per lesson, shown under "Explain it
 * like I'm 10" (components/sysdesign/SdLessonPage.astro). Key = the lesson URL
 * without slashes. A lesson's own `scene` field (hand-made, e.g. LLM gateway
 * routing-and-failover) wins over this map.
 */
const TX = 'system-design/mobile/taxi-booking/';
const SA = 'system-design/ai-shopping-agent/';
const GW = 'system-design/ai/llm-gateway/';
const RG = 'system-design/ai/rag-assistant/';
const SU = 'system-design/ai/support-agent/';
const DP = 'system-design/ai/doc-pipeline/';

export const SD_SCENES: Record<string, SceneSpec> = {
  /* ------------------------------------------------------ taxi booking */
  [`${TX}overall-design`]: { template: 'compare', data: { a: { title: 'GPS pings', note: 'Lose one, the next is fine.' }, b: { title: 'Book a ride', note: 'Must happen exactly once.' }, pick: 'none' }, caption: 'Some data can be lost and re-sent; bookings and payments must never be.' },
  [`${TX}rider-and-driver-apps`]: { template: 'router', data: { hub: 'Trip service', targets: ['Rider app', 'Driver app'], tags: ['trip status', 'new job'] }, caption: 'Two apps see the same trip; the driver app stays connected all shift.' },
  [`${TX}many-countries`]: { template: 'router', data: { hub: 'Same app code', targets: ['Malaysia', 'India', 'UK'], tags: ['RM, Malay', '₹, Hindi', '£, English'] }, caption: 'One app, with country config for currency, language and rules.' },
  [`${TX}architecture`]: { template: 'compare', data: { a: { title: 'Hot path', note: 'Thousands of GPS points a second.' }, b: { title: 'Trip path', note: 'Few events, every one must land.' }, pick: 'none' }, caption: 'Location and trip data take different roads through the system.' },
  [`${TX}what-breaks`]: { template: 'checklist', data: { title: 'Plan for failure', items: ['Phone loses signal', 'Region goes down', 'Payment times out'] }, caption: 'Decide in advance what happens when each part fails.' },
  [`${TX}ai-inside-the-app`]: { template: 'gate', data: { gate: 'You confirm', good: 'AI fills the form', bad: 'AI pays alone', target: 'Booked' }, caption: 'AI can help fill things in, but the person still confirms.' },
  [`${TX}design-lab`]: { template: 'flow', data: { steps: ['Same app', 'New problem', 'Change one part'], item: 'design' }, caption: 'Change the part the new problem touches, not the whole design.' },
  [`${TX}live-location`]: { template: 'store', data: { box: 'Latest location (Redis)', item: 'driver 7: lat, lng', op: 'both' }, caption: 'Keep only the newest location for each driver, in fast memory.' },
  [`${TX}payments`]: { template: 'gate', data: { gate: 'Idempotency key', good: 'Pay #A1 (first)', bad: 'Pay #A1 (retry)', target: 'Charged once' }, caption: 'The same idempotency key means the retry is not charged twice.' },
  [`${TX}surge-pricing`]: { template: 'lever', data: { machine: 'Surge (capped)', from: '1.0x: 5 riders', to: '1.5x: 50 riders' }, caption: 'Prices rise a little when demand beats supply, with a cap.' },
  [`${TX}matching`]: { template: 'gate', data: { gate: 'Lock the driver', good: 'Offer A (first)', bad: 'Offer B (late)', target: 'Driver 7' }, caption: 'Only one rider can lock a driver; the second offer is refused.' },
  [`${TX}trip-state-machine`]: { template: 'flow', data: { steps: ['Requested', 'Accepted', 'On trip', 'Completed'], item: 'trip' }, caption: 'A trip moves through fixed states; it cannot skip or go back.' },
  [`${TX}push-notifications`]: { template: 'flow', data: { steps: ['Push: "updated"', 'App wakes', 'Fetch real state'], item: 'trip 42' }, caption: 'A push only says something changed; the app fetches the real state.' },
  [`${TX}mock-interview`]: { template: 'flow', data: { steps: ['Requirements', 'Sketch', 'Deep dive', 'Trade-offs'], item: '45 min' }, caption: 'Agree the scope, sketch it, go deep on one part, then name the trade-offs.' },

  /* ------------------------------------------------ AI shopping agent */
  [`${SA}overall-design`]: { template: 'router', data: { hub: 'Shopping agent', targets: ['Product search', 'Stock check', 'Cart'], tags: ['red shoes?', 'size 8?', 'add it'] }, caption: 'The agent answers from real tools, not from guesses.' },
  [`${SA}requirements`]: { template: 'checklist', data: { title: 'Before building', items: ['What it may do', 'How fast: under 3 s', 'How many users'] }, caption: 'Write down what the agent may do, how fast and for how many people.' },
  [`${SA}tools-and-function-calling`]: { template: 'gate', data: { gate: 'Code checks args', good: 'add_to_cart(2)', bad: 'add_to_cart(500)', target: 'Tool runs' }, caption: 'The model asks for a tool; your code checks the arguments before running it.' },
  [`${SA}grounding-product-search`]: { template: 'flow', data: { steps: ['Keyword search', 'Vector search', 'Rerank top 3'], item: 'trail shoes' }, caption: 'Search by words and by meaning, then rerank to the best few.' },
  [`${SA}memory`]: { template: 'store', data: { box: 'Profile (with consent)', item: 'size: 8', op: 'both' }, caption: 'Remember preferences only with consent, and forget them when asked.' },
  [`${SA}guardrails`]: { template: 'stack', data: { title: 'Three checks', layers: ['Customer confirms', 'Server checks prices', 'Input shield'] }, caption: 'Several independent checks, so one trick cannot get past all of them.' },
  [`${SA}what-breaks`]: { template: 'gate', data: { gate: 'Tool timed out?', good: '"Let me check again"', bad: '"Yes, in stock"', target: 'Reply' }, caption: 'When a tool fails, say so and retry; never invent the answer.' },
  [`${SA}one-agent-or-many`]: { template: 'compare', data: { a: { title: 'One agent', note: 'Fewer hand-offs, faster.' }, b: { title: 'Many agents', note: 'Only when jobs really differ.' }, pick: 'a', verdict: 'Start with one' }, caption: 'Start with one agent; split only when the jobs really need it.' },
  [`${SA}tracing-and-evaluation`]: { template: 'flow', data: { steps: ['Test set', 'Run new version', 'Compare scores'], item: 'prompt v2' }, caption: 'Run the same test set on the new version and compare before shipping.' },
  [`${SA}cost-and-latency`]: { template: 'store', data: { box: 'Answer cache', item: 'Return policy?', op: 'both' }, caption: 'Cache answers to common questions instead of asking the model every time.' },
  [`${SA}personalisation-and-privacy`]: { template: 'gate', data: { gate: 'Keep only with consent', good: 'Favourite brand', bad: 'Card number', target: 'Profile' }, caption: 'Keep the useful, non-sensitive preferences, and only with consent.' },
  [`${SA}design-an-ai-shopping-assistant`]: { template: 'flow', data: { steps: ['Requirements', 'Size it', 'Draw it', 'Deep dive'], item: 'answer' }, caption: 'Scope, size, sketch, go deep, then name the trade-offs.' },

  /* ------------------------------------------------------ LLM gateway */
  [`${GW}overall-design`]: { template: 'router', data: { hub: 'LLM gateway', targets: ['Auth check', 'Rate limit', 'Model'], tags: ['who?', 'how much?', 'answer'] }, caption: 'One front door for every app: check, count and route model calls.' },
  [`${GW}token-limits`]: { template: 'gate', data: { gate: 'Budget: 50k TPM', good: 'Team A: 10k', bad: 'Team B: 90k', target: 'Model' }, caption: 'Limit tokens per team, not calls, so one app cannot eat the budget.' },
  [`${GW}semantic-cache`]: { template: 'gate', data: { gate: 'Similar question?', good: 'Hit: reuse', bad: 'Miss: ask model', target: 'Answer' }, caption: 'Questions with the same meaning reuse one cached answer.' },
  [`${GW}safety-at-the-gateway`]: { template: 'gate', data: { gate: 'Gateway checks', good: 'App with identity', bad: 'Leaked API key', target: 'Model' }, caption: 'Apps use their identity at the gateway; nobody holds the model key.' },
  [`${GW}observability-and-chargeback`]: { template: 'router', data: { hub: 'Token meter', targets: ['Sales: 2M', 'HR: 300k', 'IT: 900k'] }, caption: 'Meter tokens per team, so each pays for what it uses.' },
  [`${GW}multi-tenant-platform`]: { template: 'gate', data: { gate: 'Plan: Standard', good: 'gpt-4.1-mini', bad: 'o3 (Premium only)', target: 'Allowed' }, caption: 'Each team\'s plan decides which models and limits it gets.' },
  [`${GW}streaming-and-latency`]: { template: 'compare', data: { a: { title: 'Wait for all', note: 'Nothing for 8 s, then everything.' }, b: { title: 'Stream', note: 'First words in 0.5 s.' }, pick: 'b', verdict: 'Stream: feels fast' }, caption: 'Streaming shows the first words quickly, so the answer feels faster.' },
  [`${GW}model-versions-and-rollout`]: { template: 'router', data: { hub: 'Canary rollout', targets: ['v1 (95%)', 'v2 (5%)'] }, caption: 'Send a small share to the new version first, then the rest.' },
  [`${GW}design-an-llm-gateway`]: { template: 'flow', data: { steps: ['Who comes in', 'Limits', 'Routing', 'Cost'], item: 'answer' }, caption: 'Cover access, limits, routing and cost, then go deep on one.' },

  /* ---------------------------------------------------- RAG assistant */
  [`${RG}overall-design`]: { template: 'flow', data: { steps: ['Check access', 'Retrieve', 'Answer + cite'], item: 'question' }, caption: 'Only the documents you may see, the newest version, with a citation.' },
  [`${RG}ingestion-and-chunking`]: { template: 'flow', data: { steps: ['Document', 'Split by section', 'Embed', 'Index'], item: 'policy.pdf' }, caption: 'Split documents at natural sections, not every N words.' },
  [`${RG}hybrid-retrieval`]: { template: 'flow', data: { steps: ['Keyword', 'Vector', 'Rerank'], item: 'query' }, caption: 'Exact words plus meaning, then rerank to the best passages.' },
  [`${RG}permissions`]: { template: 'gate', data: { gate: 'Filter by user groups', good: 'HR policy (allowed)', bad: 'Salaries (HR only)', target: 'Retrieved' }, caption: 'Filter out documents the user cannot see before the model reads anything.' },
  [`${RG}citations-and-grounding`]: { template: 'gate', data: { gate: 'Found in sources?', good: 'Yes: cite page 12', bad: 'No: make it up', target: 'Answer' }, caption: 'Answer only from the sources and cite them; say so when it is not there.' },
  [`${RG}freshness-and-updates`]: { template: 'lever', data: { machine: 'Re-index on change', from: 'Timetable 2025', to: 'Timetable 2026' }, caption: 'Update or remove old chunks when a document changes.' },
  [`${RG}evaluation`]: { template: 'compare', data: { a: { title: 'Retrieval', note: 'Did we fetch the right chunks?' }, b: { title: 'Generation', note: 'Was the answer right?' }, pick: 'both', verdict: 'Score both' }, caption: 'Score retrieval and answers separately to know which part to fix.' },
  [`${RG}cost-and-scale`]: { template: 'lever', data: { machine: 'Top-k + cache', from: '20 chunks: $$$', to: '3 chunks: $' }, caption: 'Send the model only the few chunks it needs.' },
  [`${RG}multi-step-questions`]: { template: 'flow', data: { steps: ['Split question', 'Look up each', 'Compare'], item: 'A vs B?' }, caption: 'Break a two-part question into lookups, then combine the answers.' },
  [`${RG}design-a-rag-assistant`]: { template: 'flow', data: { steps: ['Sources', 'Access', 'Retrieve', 'Answer + eval'], item: 'answer' }, caption: 'Sources, permissions, retrieval, answers and how you check them.' },

  /* ---------------------------------------------------- support agent */
  [`${SU}overall-design`]: { template: 'router', data: { hub: 'Support agent', targets: ['Answer itself', 'Human agent'], tags: ['Where is my order?', 'Refund $900'] }, caption: 'The agent handles easy questions and hands money and risk to a person.' },
  [`${SU}actions-and-limits`]: { template: 'gate', data: { gate: 'Refund limit $50', good: 'Refund $20', bad: 'Refund $500', target: 'Done' }, caption: 'Small actions run automatically; big ones need a person.' },
  [`${SU}handoff-to-humans`]: { template: 'flow', data: { steps: ['Agent', 'Summary + history', 'Human agent'], item: 'ticket' }, caption: 'Hand over with a summary, so the customer never repeats themselves.' },
  [`${SU}sentiment-and-escalation`]: { template: 'gate', data: { gate: 'Upset? Escalate', good: 'Calm question', bad: 'Angry, 3rd try', target: 'Agent keeps it' }, caption: 'When the customer is upset, stop explaining and bring in a person.' },
  [`${SU}identity-and-safety`]: { template: 'gate', data: { gate: 'Verify: code by SMS', good: 'Correct code', bad: 'No code', target: 'Change address' }, caption: 'Verify the customer before any change to their account.' },
  [`${SU}knowledge-and-channels`]: { template: 'router', data: { hub: 'Same knowledge base', targets: ['Chat', 'Email', 'Voice'] }, caption: 'One knowledge base answers on every channel, with links to the source.' },
  [`${SU}evaluation-and-qa`]: { template: 'checklist', data: { title: 'Measure honestly', items: ['Resolved for real?', 'Customer satisfied?', 'Easy to reach a human?'] }, caption: 'Measure real resolution, not just fewer tickets.' },
  [`${SU}cost-and-staffing`]: { template: 'router', data: { hub: 'Ticket triage', targets: ['AI agent', 'Human team'], tags: ['simple', 'complex'] }, caption: 'Let AI take the simple load and staff people for the rest.' },
  [`${SU}outages-and-surges`]: { template: 'router', data: { hub: 'Outage banner', targets: ['Chat', 'Email', 'App'], tags: ['known issue', 'known issue', 'known issue'] }, caption: 'During an outage, one clear announcement beats 500 separate chats.' },
  [`${SU}design-a-support-agent`]: { template: 'flow', data: { steps: ['Tickets', 'Allowed actions', 'Handoff', 'Measure'], item: 'answer' }, caption: 'Scope, limits, handoffs, safety and measurement.' },

  /* --------------------------------------------------- document pipeline */
  [`${DP}overall-design`]: { template: 'flow', data: { steps: ['Classify', 'Extract', 'Validate', 'Review if unsure'], item: 'invoice' }, caption: 'Read, check against the records, and ask a person when unsure.' },
  [`${DP}classify-and-extract`]: { template: 'router', data: { hub: 'Classifier', targets: ['Invoice model', 'Receipt model', 'Form model'], tags: ['invoice', 'receipt', 'form'] }, caption: 'Sort documents by type first, then use the right extractor for each.' },
  [`${DP}confidence-and-review`]: { template: 'gate', data: { gate: 'Confidence > 0.9', good: 'total: 0.98', bad: 'total: 0.61', target: 'Auto-approved' }, caption: 'Low-confidence fields go to a person instead of being guessed.' },
  [`${DP}validation-and-fraud`]: { template: 'gate', data: { gate: 'Matches PO + vendor?', good: 'PO 881, known vendor', bad: 'New bank account', target: 'Pay' }, caption: 'A clear document can still be wrong; check it against your records.' },
  [`${DP}scale-and-queues`]: { template: 'flow', data: { steps: ['Upload', 'Queue', 'Workers', 'Retry if failed'], item: '10k docs' }, caption: 'A queue holds the rush; workers retry instead of dropping documents.' },
  [`${DP}feedback-loop`]: { template: 'flow', data: { steps: ['Person corrects', 'Save as label', 'Retrain'], item: 'fix' }, caption: 'Every human correction becomes training data for the next model.' },
  [`${DP}accuracy-and-evaluation`]: { template: 'checklist', data: { title: 'Score per field', items: ['Vendor: 99%', 'Date: 98%', 'Amount: must be 100%'] }, caption: 'Measure accuracy per field; the critical fields matter most.' },
  [`${DP}cost-and-throughput`]: { template: 'compare', data: { a: { title: 'Cheap model', note: 'Lower cost, more human fixes.' }, b: { title: 'Better model', note: 'Costs more, fewer fixes.' }, pick: 'none' }, caption: 'Count the cost of human review, not just the model price.' },
  [`${DP}security-and-pii`]: { template: 'gate', data: { gate: 'Role: finance', good: 'Invoice totals', bad: 'Passport scans', target: 'Read' }, caption: 'Least access, encryption and deleting old documents protect personal data.' },
  [`${DP}design-a-document-pipeline`]: { template: 'flow', data: { steps: ['Documents', 'Read + trust', 'Scale', 'Improve'], item: 'answer' }, caption: 'What comes in, how you read and trust it, scale it, and improve it.' },
};
