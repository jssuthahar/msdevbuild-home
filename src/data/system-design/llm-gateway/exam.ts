/**
 * AIS-102 LLM gateway platform: certification exam bank. Original questions for MSDEVBUILD.
 * "module" = lesson slug. Build-time only.
 */
import type { ExamQuestion, ExamSpec } from '@msdevbuild/config/exam/types';

const R = { author: 'MSDEVBUILD System Design draft 2026-12-09' };
type Q = ExamQuestion extends infer T ? (T extends ExamQuestion ? Omit<T, 'review' | 'lesson'> : never) : never;
const q = (x: Q): ExamQuestion => ({ ...x, lesson: x.module, review: R }) as ExamQuestion;

const BANK: ExamQuestion[] = [
  q({ id: 'ais102-ov-01', module: 'overall-design', difficulty: 1, type: 'single', objective: 'Purpose', prompt: 'Why put an LLM gateway in front of several AI apps?', options: ['To train models', 'One place for identity, limits, cache, safety, routing and metrics', 'To host web pages', 'To store documents'], answer: 1, why: 'Shared policy in one place.' }),
  q({ id: 'ais102-ov-02', module: 'overall-design', difficulty: 2, type: 'order', objective: 'Policy order', prompt: 'Order the gateway policies for one request.', items: ['Authenticate the caller', 'Check the token limit', 'Look up the semantic cache', 'Run content safety', 'Route to a backend', 'Emit token metrics'], why: 'Cheap checks first, model last, measure at the end.' }),
  q({ id: 'ais102-ov-03', module: 'overall-design', difficulty: 2, type: 'match', objective: 'Map policies', prompt: 'Match each need to the API Management capability.', pairs: [['Tokens per minute per app', 'llm-token-limit'], ['Tokens per team for chargeback', 'llm-emit-token-metric'], ['Reuse answers to similar prompts', 'Semantic cache lookup'], ['Block prompt attacks', 'llm-content-safety']], extra: ['set-header'], why: 'Each policy has one job.' }),
  q({ id: 'ais102-tl-01', module: 'token-limits', difficulty: 2, type: 'single', objective: 'Unit', prompt: 'Why limit tokens rather than requests?', options: ['Requests are free', 'One request can be 50 or 50,000 tokens', 'Tokens are easier to count by hand', 'No reason'], answer: 1, why: 'Capacity and cost are tokens.' }),
  q({ id: 'ais102-tl-02', module: 'token-limits', difficulty: 2, type: 'match', objective: 'Status codes', prompt: 'Match each situation to the response.', pairs: [['Over tokens-per-minute limit', '429'], ['Monthly quota used up', '403'], ['No valid token', '401']], extra: ['302'], why: 'Rate, quota, auth.' }),
  q({ id: 'ais102-tl-03', module: 'token-limits', difficulty: 2, type: 'scenario', objective: 'Noisy neighbour', prompt: 'A nightly batch job slows the shop agent every night. Best fix?', options: ['Ask nicely', 'Per-app token limit plus a queue for batch work', 'Bigger model', 'Turn off the shop agent at night'], answer: 1, why: 'Isolation by budget.' }),
  q({ id: 'ais102-rf-01', module: 'routing-and-failover', difficulty: 2, type: 'order', objective: 'Priority pool', prompt: 'Order the backends in a priority pool.', items: ['PTU deployment (reserved)', 'Pay-as-you-go, same region', 'Pay-as-you-go, second region'], why: 'Reserved first, elastic next, other region last.' }),
  q({ id: 'ais102-rf-02', module: 'routing-and-failover', difficulty: 2, type: 'single', objective: 'Breaker', prompt: 'What does a circuit breaker do in the gateway?', options: ['Caches answers', 'Stops sending to a backend after repeated failures', 'Counts tokens', 'Encrypts prompts'], answer: 1, why: 'Fail fast, route away.' }),
  q({ id: 'ais102-rf-03', module: 'routing-and-failover', difficulty: 2, type: 'scenario', objective: 'Retry-After', prompt: 'A backend returns 429 with Retry-After: 2. The gateway should…', options: ['Retry immediately 10 times', 'Try another backend or wait 2 s', 'Return 500', 'Drop the request silently'], answer: 1, why: 'Respect the signal.' }),
  q({ id: 'ais102-sc-01', module: 'semantic-cache', difficulty: 2, type: 'multi', objective: 'Cache safety', prompt: 'Which practices make a semantic cache safe? Choose all that apply.', options: ['Partition by app', 'Skip personal prompts', 'Expire entries with a TTL', 'One global cache for everything', 'A very low similarity threshold'], answer: [0, 1, 2], why: 'Scope, exclude personal, expire.' }),
  q({ id: 'ais102-sc-02', module: 'semantic-cache', difficulty: 2, type: 'single', objective: 'How it matches', prompt: 'A semantic cache matches prompts by…', options: ['Exact text', 'Embedding similarity', 'User ID', 'Length'], answer: 1, why: 'Same meaning, different words.' }),
  q({ id: 'ais102-sc-03', module: 'semantic-cache', difficulty: 3, type: 'scenario', objective: 'Leak', prompt: 'User B got user A’s order status from the cache. Root cause?', options: ['TTL too long', 'Personal prompts cached without user scope', 'Wrong region', 'Too few backends'], answer: 1, why: 'Never cache personal answers globally.' }),
  q({ id: 'ais102-sf-01', module: 'safety-at-the-gateway', difficulty: 1, type: 'single', objective: 'Identity', prompt: 'How should the gateway authenticate to Azure OpenAI?', options: ['Key in config', 'Managed identity', 'Anonymous', 'Shared password'], answer: 1, why: 'Nothing to leak.' }),
  q({ id: 'ais102-sf-02', module: 'safety-at-the-gateway', difficulty: 2, type: 'error', objective: 'Spot the leak', prompt: 'Which line is the security problem?', code: 'endpoint = "https://gw.nestly.ai/chat"\ntoken = entra.get_token(app_id)\nheaders["api-key"] = "sk-9f2c…"\nclient.post(endpoint, headers)', line: 3, why: 'A model key in app code; apps should only use their Entra token.' }),
  q({ id: 'ais102-sf-03', module: 'safety-at-the-gateway', difficulty: 2, type: 'single', objective: 'Logs', prompt: 'What belongs in gateway prompt logs?', options: ['Raw emails and card numbers', 'Masked prompts', 'Model keys', 'Passwords'], answer: 1, why: 'Privacy.' }),
  q({ id: 'ais102-ob-01', module: 'observability-and-chargeback', difficulty: 2, type: 'single', objective: 'Chargeback', prompt: 'Finance wants cost per team. Source?', options: ['Azure bill line', 'Token metrics with team dimension', 'Model logs', 'Survey'], answer: 1, why: 'Only the gateway knows the caller.' }),
  q({ id: 'ais102-ob-02', module: 'observability-and-chargeback', difficulty: 2, type: 'multi', objective: 'Alerts', prompt: 'Which alerts belong on the gateway? Choose all that apply.', options: ['Token spike per team', '429 rate', 'Cache hit rate drop', 'Logo change'], answer: [0, 1, 2], why: 'Spend, capacity, efficiency.' }),
  q({ id: 'ais102-mt-01', module: 'multi-tenant-platform', difficulty: 2, type: 'single', objective: 'Products', prompt: 'A team should get access to a model by…', options: ['Receiving the key', 'Subscribing to a gateway product with limits and an allow list', 'Emailing the admin', 'Copying another team’s config'], answer: 1, why: 'Access as configuration.' }),
  q({ id: 'ais102-mt-02', module: 'multi-tenant-platform', difficulty: 2, type: 'single', objective: 'Allow list', prompt: 'A team not approved for the large model calls it. Response?', options: ['200', '403', '500', '404'], answer: 1, why: 'Forbidden by product.' }),
  q({ id: 'ais102-st-01', module: 'streaming-and-latency', difficulty: 2, type: 'single', objective: 'TTFT', prompt: 'Which metric best reflects how fast a chat feels?', options: ['Total time', 'Time to first token', 'Bytes', 'Model size'], answer: 1, why: 'First feedback.' }),
  q({ id: 'ais102-st-02', module: 'streaming-and-latency', difficulty: 2, type: 'single', objective: 'Streaming', prompt: 'With streaming, the gateway should…', options: ['Buffer the full answer', 'Pass events through', 'Cache every token', 'Retry each token'], answer: 1, why: 'Keep it flowing.' }),
  q({ id: 'ais102-mv-01', module: 'model-versions-and-rollout', difficulty: 2, type: 'order', objective: 'Rollout', prompt: 'Order a safe model upgrade.', items: ['Point apps at an alias', 'Send 5% to the new version', 'Run evaluations on the canary', 'Ramp to 50% then 100%', 'Keep rollback as one config change'], why: 'Alias, canary, gate, ramp.' }),
  q({ id: 'ais102-mv-02', module: 'model-versions-and-rollout', difficulty: 2, type: 'scenario', objective: 'Regression', prompt: 'At 5% canary, JSON format errors rise. You…', options: ['Ramp anyway', 'Stop, roll back, fix, re-run evals', 'Ignore', 'Disable metrics'], answer: 1, why: 'That’s what the canary is for.' }),
  q({ id: 'ais102-iv-01', module: 'design-an-llm-gateway', difficulty: 2, type: 'multi', objective: 'Strong answer', prompt: 'Which belong in a strong LLM gateway answer? Choose all that apply.', options: ['Per-app token limits', 'Priority routing with failover', 'Model keys in each app', 'Safe semantic cache', 'Token metrics by team'], answer: [0, 1, 3, 4], why: 'Keys in apps are the anti-pattern.' }),
  q({ id: 'ais102-iv-02', module: 'design-an-llm-gateway', difficulty: 3, type: 'scenario', objective: 'Capacity', prompt: 'Steady 30k TPM, peak 120k TPM. Best capacity plan?', options: ['PTU for 120k', 'PTU near 30k, PAYG spillover, second region for failover', 'PAYG only in one region', 'No plan'], answer: 1, why: 'Reserve the base, elastic for peaks.' }),
];

export const AIS102_EXAM: ExamSpec = {
  course: 'llm-gateway',
  title: 'AIS-102 LLM Gateway Platform Certification Exam',
  modes: {
    cert: { label: 'Certification', questions: 20, minutes: 25, pass: 70, allowBack: false, showCount: false, review: 'summary', partial: true, certifies: true },
    practice: { label: 'Practice', questions: 12, minutes: 15, pass: 70, allowBack: true, showCount: true, review: 'full', partial: true, certifies: false },
  },
  blueprint: {
    'overall-design': 2, 'token-limits': 2, 'routing-and-failover': 3, 'semantic-cache': 3, 'safety-at-the-gateway': 2,
    'observability-and-chargeback': 2, 'multi-tenant-platform': 2, 'streaming-and-latency': 1, 'model-versions-and-rollout': 2, 'design-an-llm-gateway': 1,
  },
  bank: BANK,
};
