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
  [`${TX}overall-design`]: { scene: 'sd-taxi/tx-lose-vs-once', caption: 'Some data can be lost and re-sent; bookings and payments must never be.' },
  [`${TX}rider-and-driver-apps`]: { scene: 'sd-taxi/tx-two-apps', caption: 'Two apps see the same trip; the driver app stays connected all shift.' },
  [`${TX}many-countries`]: { scene: 'sd-taxi/tx-countries', caption: 'One app, with a settings card per country for currency, language and rules.' },
  [`${TX}architecture`]: { scene: 'sd-taxi/tx-two-roads', caption: 'Location and trip data take different roads through the system.' },
  [`${TX}what-breaks`]: { scene: 'sd-taxi/tx-breaks', caption: 'Decide in advance what happens when each part fails.' },
  [`${TX}ai-inside-the-app`]: { scene: 'sd-taxi/tx-ai-suggest', caption: 'AI can help fill things in, but the person still confirms.' },
  [`${TX}design-lab`]: { scene: 'sd-taxi/tx-lab', caption: 'Change the part the new problem touches, not the whole design.' },
  [`${TX}live-location`]: { scene: 'sd-taxi/tx-latest', caption: 'Keep only the newest location for each driver, in fast memory.' },
  [`${TX}payments`]: { scene: 'sd-taxi/tx-idem', caption: 'The same idempotency key means the retry is not charged twice.' },
  [`${TX}surge-pricing`]: { scene: 'sd-taxi/tx-surge', caption: 'Prices rise a little when demand beats supply, with a cap.' },
  [`${TX}matching`]: { scene: 'sd-taxi/tx-lock', caption: 'Only one rider can lock a driver; the second offer is refused.' },
  [`${TX}trip-state-machine`]: { scene: 'sd-taxi/tx-states', caption: 'A trip moves through fixed states; it cannot skip or go back.' },
  [`${TX}push-notifications`]: { scene: 'sd-taxi/tx-push', caption: 'A push only says something changed; the app fetches the real state.' },
  [`${TX}mock-interview`]: { scene: 'sd-taxi/tx-interview', caption: 'Agree the scope, sketch it, go deep on one part, then name the trade-offs.' },

  /* ------------------------------------------------ AI shopping agent */
  [`${SA}overall-design`]: { scene: 'sd-shop/sa-real-tools', caption: 'The agent answers from real tools, not from guesses.' },
  [`${SA}requirements`]: { scene: 'sd-shop/sa-reqs', caption: 'Write down what the agent may do, how fast and for how many people.' },
  [`${SA}tools-and-function-calling`]: { scene: 'sd-shop/sa-tool-check', caption: 'The model asks for a tool; your code checks the arguments before running it.' },
  [`${SA}grounding-product-search`]: { scene: 'sd-shop/sa-search-rerank', caption: 'Search by words and by meaning, then rerank to the best few.' },
  [`${SA}memory`]: { scene: 'sd-shop/sa-memory', caption: 'Remember preferences only with consent, and forget them when asked.' },
  [`${SA}guardrails`]: { scene: 'sd-shop/sa-guard-layers', caption: 'Several independent checks, so one trick cannot get past all of them.' },
  [`${SA}what-breaks`]: { scene: 'sd-shop/sa-tool-fail', caption: 'When a tool fails, say so and retry; never invent the answer.' },
  [`${SA}one-agent-or-many`]: { scene: 'sd-shop/sa-one-many', caption: 'Start with one agent; split only when the jobs really need it.' },
  [`${SA}tracing-and-evaluation`]: { scene: 'sd-shop/sa-eval', caption: 'Run the same test set on the new version and compare before shipping.' },
  [`${SA}cost-and-latency`]: { scene: 'sd-shop/sa-cache', caption: 'Cache answers to common questions instead of asking the model every time.' },
  [`${SA}personalisation-and-privacy`]: { scene: 'sd-shop/sa-privacy', caption: 'Keep the useful, non-sensitive preferences, and only with consent.' },
  [`${SA}design-an-ai-shopping-assistant`]: { scene: 'sd-shop/sa-interview', caption: 'Scope, size, sketch, go deep, then name the trade-offs.' },

  /* ------------------------------------------------------ LLM gateway */
  [`${GW}overall-design`]: { scene: 'sd-gw/gw-front-door', caption: 'One front door for every app: check, count and route model calls.' },
  [`${GW}token-limits`]: { scene: 'sd-gw/gw-token-bucket', caption: 'Limit tokens per team, not calls, so one app cannot eat the budget.' },
  [`${GW}semantic-cache`]: { scene: 'sd-gw/gw-meaning-cache', caption: 'Questions with the same meaning reuse one cached answer.' },
  [`${GW}safety-at-the-gateway`]: { scene: 'sd-gw/gw-no-keys', caption: 'Apps use their identity at the gateway; nobody holds the model key.' },
  [`${GW}observability-and-chargeback`]: { scene: 'sd-gw/gw-meter', caption: 'Meter tokens per team, so each pays for what it uses.' },
  [`${GW}multi-tenant-platform`]: { scene: 'sd-gw/gw-plans', caption: 'Each team\'s plan decides which models and limits it gets.' },
  [`${GW}streaming-and-latency`]: { scene: 'sd-gw/gw-stream', caption: 'Streaming shows the first words quickly, so the answer feels faster.' },
  [`${GW}model-versions-and-rollout`]: { scene: 'sd-gw/gw-canary', caption: 'Send a small share to the new version first, then the rest.' },
  [`${GW}design-an-llm-gateway`]: { scene: 'sd-gw/gw-interview', caption: 'Cover access, limits, routing and cost, then go deep on one.' },

  /* ---------------------------------------------------- RAG assistant */
  [`${RG}overall-design`]: { scene: 'sd-rag/rg-overview', caption: 'Only the documents you may see, the newest version, with a citation.' },
  [`${RG}ingestion-and-chunking`]: { scene: 'sd-rag/rg-chunk', caption: 'Split documents at natural sections, not every N words.' },
  [`${RG}hybrid-retrieval`]: { scene: 'sd-rag/rg-hybrid', caption: 'Exact words plus meaning, then rerank to the best passages.' },
  [`${RG}permissions`]: { scene: 'sd-rag/rg-perm', caption: 'Filter out documents the user cannot see before the model reads anything.' },
  [`${RG}citations-and-grounding`]: { scene: 'sd-rag/rg-cite', caption: 'Answer only from the sources and cite them; say so when it is not there.' },
  [`${RG}freshness-and-updates`]: { scene: 'sd-rag/rg-fresh', caption: 'Update or remove old chunks when a document changes.' },
  [`${RG}evaluation`]: { scene: 'sd-rag/rg-eval', caption: 'Score retrieval and answers separately to know which part to fix.' },
  [`${RG}cost-and-scale`]: { scene: 'sd-rag/rg-cost', caption: 'Send the model only the few chunks it needs.' },
  [`${RG}multi-step-questions`]: { scene: 'sd-rag/rg-multistep', caption: 'Break a two-part question into lookups, then combine the answers.' },
  [`${RG}design-a-rag-assistant`]: { scene: 'sd-rag/rg-interview', caption: 'Sources, permissions, retrieval, answers and how you check them.' },

  /* ---------------------------------------------------- support agent */
  [`${SU}overall-design`]: { scene: 'sd-sup/su-triage', caption: 'The agent handles easy questions and hands money and risk to a person.' },
  [`${SU}actions-and-limits`]: { scene: 'sd-sup/su-limits', caption: 'Small actions run automatically; big ones need a person.' },
  [`${SU}handoff-to-humans`]: { scene: 'sd-sup/su-handoff', caption: 'Hand over with a summary, so the customer never repeats themselves.' },
  [`${SU}sentiment-and-escalation`]: { scene: 'sd-sup/su-mood', caption: 'When the customer is upset, stop explaining and bring in a person.' },
  [`${SU}identity-and-safety`]: { scene: 'sd-sup/su-verify', caption: 'Verify the customer before any change to their account.' },
  [`${SU}knowledge-and-channels`]: { scene: 'sd-sup/su-channels', caption: 'One knowledge base answers on every channel, with links to the source.' },
  [`${SU}evaluation-and-qa`]: { scene: 'sd-sup/su-resolve', caption: 'Measure real resolution, not just fewer tickets.' },
  [`${SU}cost-and-staffing`]: { scene: 'sd-sup/su-staff', caption: 'Let AI take the simple load and staff people for the rest.' },
  [`${SU}outages-and-surges`]: { scene: 'sd-sup/su-outage', caption: 'During an outage, one clear announcement beats 500 separate chats.' },
  [`${SU}design-a-support-agent`]: { scene: 'sd-sup/su-interview', caption: 'Scope, limits, handoffs, safety and measurement.' },

  /* --------------------------------------------------- document pipeline */
  [`${DP}overall-design`]: { scene: 'sd-doc/dp-overview', caption: 'Read, check against the records, and ask a person when unsure.' },
  [`${DP}classify-and-extract`]: { scene: 'sd-doc/dp-sort', caption: 'Sort documents by type first, then use the right extractor for each.' },
  [`${DP}confidence-and-review`]: { scene: 'sd-doc/dp-confidence', caption: 'Low-confidence fields go to a person instead of being guessed.' },
  [`${DP}validation-and-fraud`]: { scene: 'sd-doc/dp-validate', caption: 'A clear document can still be wrong; check it against your records.' },
  [`${DP}scale-and-queues`]: { scene: 'sd-doc/dp-queue', caption: 'A queue holds the rush; workers retry instead of dropping documents.' },
  [`${DP}feedback-loop`]: { scene: 'sd-doc/dp-feedback', caption: 'Every human correction becomes training data for the next model.' },
  [`${DP}accuracy-and-evaluation`]: { scene: 'sd-doc/dp-accuracy', caption: 'Measure accuracy per field; the critical fields matter most.' },
  [`${DP}cost-and-throughput`]: { scene: 'sd-doc/dp-cost', caption: 'Count the cost of human review, not just the model price.' },
  [`${DP}security-and-pii`]: { scene: 'sd-doc/dp-security', caption: 'Least access, encryption and deleting old documents protect personal data.' },
  [`${DP}design-a-document-pipeline`]: { scene: 'sd-doc/dp-interview', caption: 'What comes in, how you read and trust it, scale it, and improve it.' },
};
