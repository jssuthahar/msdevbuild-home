/**
 * AIC-101 AI cost optimization lessons. Visual first, little text: every lesson opens with an animated
 * picture, then hands-on tabs (live bill, calculator or cost log, Azure lab, patterns, build, flows).
 * Prices are illustrative; ratios are real.
 */
import type { SdLesson, DesignOption, Pattern } from '../../system-design/mobile/types';
import type { AicScene } from '../../../components/ai/AicVisual.astro';
import type { CostLever } from './sim';
import type { AicLab } from '../activities';

export type AicLesson = SdLesson & {
  /**
   * Simulations, chosen from the lesson's topic (see .claude/agents/ai-lesson-agent.md):
   * 🎮 Simulation = the `live` tool where this lesson's idea happens (always);
   * 🧪 Practice Lab = `lab`, goals about this lesson checked live (always);
   * ☁ Try it on Azure = `azure` lab, only when the lesson teaches an Azure service.
   */
  /** calc | logs | bill | gateway, or a custom tool in src/components/ai/tools/<id>.astro. */
  live: string;
  /** Starting point for a custom `live` tool. */
  livePreset?: Record<string, unknown>;
  lab?: AicLab;
  azure?: 'aic-meter' | 'aic-levers';
  /** CostSim: scenario ids to show (default all) and levers to show (default all). */
  aic?: string[];
  levers?: CostLever[];
  /** TokenCalc preset. */
  calc?: { model?: 'small' | 'large' | 'reason'; inT?: number; cachedT?: number; outT?: number; thinkT?: number; perDay?: number };
  /** GatewaySim scenarios (AIS-102) for the gateway lesson. */
  gw?: string[];
  picker?: { question: string; options: DesignOption[]; recommended: string };
  /** Animated picture at the top of the lesson (like the Azure lessons). */
  visual?: { scene: AicScene; caption: string };
  patternSet?: Pattern[];
  /** UserFlow persona ids. */
  flows?: string[];
};

const D = {
  billing: { label: 'Billing concepts for Microsoft Foundry', href: 'https://learn.microsoft.com/azure/foundry/concepts/billing-concepts' },
  reasoning: { label: 'Reasoning models: how reasoning tokens are billed', href: 'https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning' },
  caching: { label: 'Prompt caching', href: 'https://learn.microsoft.com/azure/foundry/openai/how-to/prompt-caching' },
  estimate: { label: 'Estimate costs for Microsoft Foundry', href: 'https://learn.microsoft.com/azure/foundry/how-to/estimate-costs' },
  metrics: { label: 'Azure OpenAI monitoring data reference', href: 'https://learn.microsoft.com/azure/foundry/openai/monitor-openai-reference' },
  analyze: { label: 'Analyze Foundry costs in Cost Management', href: 'https://learn.microsoft.com/azure/foundry/how-to/analyze-costs-cost-management' },
  gateway: { label: 'AI gateway in Azure API Management', href: 'https://learn.microsoft.com/azure/api-management/genai-gateway-capabilities' },
  emit: { label: 'llm-emit-token-metric policy', href: 'https://learn.microsoft.com/azure/api-management/llm-emit-token-metric-policy' },
  startups: { label: 'Optimize cost for AI workloads on Azure', href: 'https://learn.microsoft.com/startups/build/ai/ai-cost-optimization' },
};

const opt = (name: string, how: string, pros: string, cons: string, when: string, verdict: DesignOption['verdict'], feedback: string): DesignOption => ({ name, how, pros, cons, when, verdict, feedback });

export const AIC_BASICS: AicLesson[] = [
  {
    slug: 'anatomy-of-an-ai-bill', title: 'Anatomy of an AI bill', seoTitle: 'How LLM Token Pricing Works: AI Bills',
    description: 'How a language-model bill is built: input, cached input, output and reasoning tokens, why output costs more, and how to price one request.',
    minutes: 9,
    answer: 'An AI bill is **tokens × price** on four meters: **input**, **cached input** (cheaper), **output** and **reasoning** (billed as output). Output costs about **4× input**, so long answers drive the bill.',
    learn: ['A token ≈ ¾ of a word', 'Four meters on every call', 'Output costs more than input', 'Price one request yourself'],
    tabs: ['calc'],
    live: 'calc',
    lab: {
      tool: 'calc',
      intro: 'Same help chat: 3,000 tokens in, 600 out, 20,000 chats a day on the large model. Move the sliders until every goal ticks.',
      calc: { model: 'large', inT: 3000, cachedT: 0, outT: 600, thinkT: 0, perDay: 20000 },
      goals: [
        { text: 'Make output more than half of the cost of one call.', hint: 'Raise the output slider. Each output token costs 4× an input token.', checks: [{ key: 'outShare', op: '>', value: 0.5 }] },
        { text: 'Bring one large-model call under 1 cent, keeping the large model.', hint: 'Cache the repeated part of the prompt, or shorten the answer.', checks: [{ key: 'model', op: '==', value: 'large' }, { key: 'perCall', op: '<', value: 0.01 }] },
        { text: 'Run 20,000 chats a day for under $100 a day.', hint: 'Try the small model, or cache most of the prompt and cap the answer.', checks: [{ key: 'perDay', op: '>=', value: 20000 }, { key: 'day', op: '<', value: 100 }] },
      ],
    },
    visual: { scene: 'meters', caption: 'Your prompt is counted going in, the answer coming out. Output tokens cost about four times more, so the answer is the expensive part.' },
    scene: { id: 'sd-aic/aic-meters', caption: 'Input ticks slowly, output ticks fast: the answer is most of the bill.' },
    calc: { model: 'large', inT: 3000, cachedT: 0, outT: 600, thinkT: 0, perDay: 20000 },
    aic: ['normal'],
    story: 'A help chat launched Monday. By Friday the AI line was $1,350, and the invoice was one number.',
    why: 'Nobody had priced one request.',
    eli10: 'A taxi charges a little per kilometre and a lot per minute the driver talks. The answer is the talking.',
    explain: ['**Input:** everything you send, every call: system prompt, history, documents, question.', '**Output and reasoning:** written token by token, priced ~4× input. Thinking counts as output.', '**One call** = input × in-price + cached × cached-price + (output + reasoning) × out-price.'],
    table: { head: ['Meter', 'What it is', 'Relative price'], rows: [['Input', 'Prompt, history, documents, tools', '1×'], ['Cached input', 'Repeated prefix of the prompt', '≈ 0.1–0.5×'], ['Output', 'The visible answer', '≈ 3–5×'], ['Reasoning', 'Hidden thinking of reasoning models', 'Same as output']] },
    realWorld: 'One chat: 3,000 in, 600 out on the large model = 1.35 ¢. × 20,000 a day = $270. Output: 17% of tokens, 44% of cost.',
    tip: 'In the calculator, move only the output slider from 600 to 300. Then move input from 3,000 to 1,500. Which saved more?',
    rule: 'Bill = tokens × price, four meters, output is the expensive one.',
    quiz: [
      { q: 'Roughly how many tokens is 750 English words?', options: ['About 250', 'About 1,000', 'About 7,500', 'About 75'], answer: 1, why: 'A token is about ¾ of a word, so 750 words ≈ 1,000 tokens.' },
      { q: 'Why does output usually cost more than input?', options: ['Output is stored longer', 'The model writes output one token at a time', 'Input is free', 'Output is encrypted'], answer: 1, why: 'Input is read in parallel; output is generated token by token, which uses more compute per token.' },
      { q: 'How are reasoning (thinking) tokens billed?', options: ['Free', 'As input', 'As output', 'Per request'], answer: 2, why: 'Reasoning tokens are billed as output tokens even though they are not shown.' },
      { q: 'Your chat resends a 2,000-token system prompt every call. What are you paying for?', options: ['Nothing, it is cached by default for free', 'Those 2,000 tokens on every call, at input or cached price', 'Only once per day', 'Only the question'], answer: 1, why: 'Every call is billed for everything sent; caching only lowers the price of the repeated prefix.' },
      { q: 'A call has 4,000 input and 500 output tokens at $2.50 / $10 per 1M. Cost?', options: ['$0.015', '$0.0015', '$0.15', '$0.045'], answer: 0, why: '4,000 × 2.5 / 1M = $0.010 plus 500 × 10 / 1M = $0.005, total $0.015.' },
    ],
    faq: [
      { q: 'How is LLM usage billed?', a: 'Per token, with separate prices for input and output tokens, and on many models a lower price for cached input tokens. Reasoning models also bill their hidden thinking tokens as output.' },
      { q: 'What is a token?', a: 'A small piece of text the model reads or writes, about four characters or three quarters of an English word on average. Other languages and code can use more tokens per word.' },
      { q: 'Why is my AI bill higher than I expected?', a: 'Usually because every call resends large prompts (system prompt, history, documents), answers are longer than needed, or a reasoning model is thinking on simple requests. Price one real request and multiply by volume to find the gap.' },
    ],
    interview: [
      { level: 'beginner', q: 'Estimate the daily cost of a chat feature.', a: 'Tokens in and out per chat × price per token × chats per day. Example: (3,000 × $2.5 + 600 × $10) / 1M = $0.0135 per chat; × 20,000 = $270 a day.' },
      { level: 'intermediate', q: 'Where would you look first to cut a bill?', a: 'Split the bill by meter. If output dominates, shorten answers or cap reasoning; if input dominates, cache the stable prefix and trim context; if one model dominates, route easy calls to a smaller model.' },
    ],
    docs: [D.billing, D.reasoning, D.estimate],
    picker: {
      question: 'The help chat costs $270 a day. Output is 44% of the cost, input 56%. Nothing has been changed yet. What do you try first?',
      recommended: 'Measure, then shorten',
      options: [
        opt('Measure, then shorten', 'Log tokens per call, then cap output and trim the prompt where the logs show waste.', 'Targets the real cost drivers, quick to ship.', 'Needs a day of logging first.', 'Almost always the first step.', 'best', 'Right: you price the waste before cutting it, and both meters shrink.'),
        opt('Switch everything to the small model', 'Change the deployment for all chats.', 'Big price cut at once.', 'Hard questions get worse answers; no evidence yet.', 'After routing evals show it is safe.', 'ok', 'It saves money, but without evals you may trade cost for quality. That comes in Module 3.'),
        opt('Ask the provider for a discount', 'Negotiate a lower rate.', 'No engineering work.', 'Small, slow, and the waste stays.', 'At very large, steady volume.', 'bad', 'Discounts do not remove waste. A 10% discount on a wasteful design is still wasteful.'),
      ],
    },
  },
  {
    slug: 'cost-per-request-and-feature', title: 'Cost of one request, cost of one feature', seoTitle: 'AI Unit Economics: Cost per Request',
    description: 'Work out what one AI request, one user and one feature cost per month, and check the unit economics before the bill decides for you.',
    minutes: 9,
    answer: '**Unit economics:** cost per request → per **user** per month → per **feature**, compared with what it earns. Plan with heavy users, not the average.',
    learn: ['Cost per request → per user → per feature', 'Heavy users set the bill', 'Compare with revenue per user', 'Pick a target cost per request'],
    tabs: ['calc'],
    live: 'calc',
    lab: {
      tool: 'calc',
      intro: '“Ask your documents”: 6,500 tokens in, 350 out on the large model, 5,000 questions a day. Change the call until every goal ticks.',
      calc: { model: 'large', inT: 6500, cachedT: 0, outT: 350, thinkT: 0, perDay: 5000 },
      goals: [
        { text: 'Bring one doc question under 1 cent, keeping the large model.', hint: 'Input is 82% of this call. Send fewer document chunks.', checks: [{ key: 'model', op: '==', value: 'large' }, { key: 'perCall', op: '<', value: 0.01 }] },
        { text: 'Run the whole feature, 5,000 questions a day, for under $35 a day.', hint: 'Top 3 chunks (about 1,600 tokens in) and a 200-token answer cost 0.6 ¢.', checks: [{ key: 'perDay', op: '>=', value: 5000 }, { key: 'day', op: '<', value: 35 }] },
        { text: 'The law firm asks 400 a day. Get its month under $50, so a Pro tier can cover it.', hint: 'Set calls per day to 400, then make the call cheaper, or try the small model.', checks: [{ key: 'perDay', op: '==', value: 400 }, { key: 'month', op: '<', value: 50 }] },
      ],
    },
    visual: { scene: 'buffet', caption: 'Most users cost a little. One heavy user costs twice what they pay. Plan for the heavy tail, not the average.' },
    scene: { id: 'sd-aic/aic-buffet', caption: 'A flat price works until one person eats twenty plates every day.' },
    calc: { model: 'large', inT: 6500, cachedT: 0, outT: 350, thinkT: 0, perDay: 5000 },
    aic: ['normal', 'faq'],
    story: '“Ask your documents” was in a $12 plan. Then a law firm asked 400 questions a day.',
    why: 'They knew the cost per request, not per user.',
    eli10: 'A buffet works because most people eat one plate. One person eating twenty plates every day breaks the maths.',
    explain: ['**Per user:** cost per request × requests a day × 30.', '**Heavy tail:** a few users often make half the calls.', '**Margin:** AI cost per user ÷ revenue per user. Keep it small.'],
    table: { head: ['User type', 'Asks a day', 'Cost a month', 'Plan $12'], rows: [['Light', '0.3', '$0.18', 'Fine'], ['Typical', '3', '$1.78', 'Fine'], ['Heavy', '40', '$24', 'Loss'], ['Law firm', '400', '$237', 'Big loss']] },
    realWorld: 'Doc Q&A went from 2 ¢ to 0.6 ¢ a question, plus a fair-use limit and a Pro tier. The law firm upgraded.',
    tip: 'The calculator starts on one doc Q&A call (about 2 ¢). Multiply by 40 a day × 30 days for a heavy user, then compare with the $12 plan.',
    rule: 'Know the cost per user, not just per request.',
    quiz: [
      { q: 'A request costs $0.01. A user asks 20 times a day. Monthly cost for that user?', options: ['$0.20', '$6', '$60', '$0.60'], answer: 1, why: '$0.01 × 20 × 30 = $6.' },
      { q: 'Why plan with the usage distribution instead of the average?', options: ['Averages are illegal', 'A few heavy users can make most of the calls', 'Distributions are cheaper', 'Providers bill by median'], answer: 1, why: 'Heavy users drive the bill; the average hides them.' },
      { q: 'AI cost per user is $4; the plan is $5 per user. What is the problem?', options: ['None', 'AI eats most of the revenue', 'The plan is too expensive', 'Tokens are free'], answer: 1, why: '80% of revenue goes to model calls before any other cost.' },
      { q: 'Which is NOT a fix for poor unit economics?', options: ['Cheaper requests', 'Fair-use limits', 'A paid heavy tier', 'Adding more retrieved chunks'], answer: 3, why: 'More chunks make each request more expensive.' },
      { q: 'What should every model call be tagged with to get cost per feature?', options: ['The user’s IP only', 'The feature name', 'Nothing', 'The model’s version only'], answer: 1, why: 'Without a feature tag the bill cannot be split by feature. Next lesson.' },
    ],
    faq: [
      { q: 'What are AI unit economics?', a: 'The cost of AI per unit of value: per request, per user and per feature, compared with the revenue that unit brings. It tells you whether a feature can grow without losing money.' },
      { q: 'How do I calculate AI cost per user?', a: 'Multiply the cost of one request by how many requests the user makes per month. Do it for light, typical and heavy users, not only the average.' },
      { q: 'What is a good AI cost per user?', a: 'It depends on the price of the product, but a common target is that AI cost stays a small share, often under a third, of revenue per user so the business keeps a healthy margin.' },
    ],
    interview: [
      { level: 'intermediate', q: 'A $10/month product adds an AI feature. How do you check it is affordable?', a: 'Price one request, estimate requests per user per month for light, typical and heavy users, compare with $10, and set a target cost per request plus a fair-use limit for the heavy tail.' },
      { level: 'advanced', q: 'Cost per user grew 3× in a month with flat users. Where do you look?', a: 'Cost per request by feature and model: new feature, longer prompts (history or chunks), a model change, or a few users or an agent looping. Tagged logs answer this in minutes.' },
    ],
    docs: [D.billing, D.estimate, D.startups],
    picker: {
      question: '“Ask your documents” costs $1.78 per typical user a month in a $12 plan, but heavy users cost $24. What do you do?',
      recommended: 'Cheaper requests plus fair use',
      options: [
        opt('Cheaper requests plus fair use', 'Cut tokens per request and add a daily limit with an upgrade path.', 'Keeps the feature, protects margin.', 'Needs a Pro tier and limits UX.', 'Most products.', 'best', 'Right: fix the cost per request and the heavy tail together.'),
        opt('Remove the feature', 'Turn it off.', 'Bill goes to zero.', 'Loses the value customers pay for.', 'Only if it never fits.', 'bad', 'The typical user is profitable. Fix the tail, keep the feature.'),
        opt('Raise the price for everyone', 'Plan goes from $12 to $25.', 'Simple.', 'Light users pay for heavy users and may leave.', 'If every user is heavy.', 'ok', 'It works on paper, but most users were already profitable.'),
      ],
    },
  },
  {
    slug: 'cost-observability', title: 'Cost observability', seoTitle: 'AI Cost Observability: Tokens per Feature',
    description: 'Log tokens, model, feature, team and user on every model call, so you can split the AI bill and catch a cost spike within minutes, not at month end.',
    minutes: 10,
    answer: '**Cost observability:** every call logs **who** (feature, team, user), **what** (model) and **how much** (tokens and $). Then you can split the bill and alert the same day.',
    learn: ['Tag every call', 'Log tokens from the response', 'Group by feature, team, user, model', 'Alert on spikes, not on invoices'],
    tabs: ['logs'],
    live: 'logs',
    lab: {
      tool: 'logs',
      intro: 'One day of calls from four features: 472 calls, $38.39 in all. Find out who spent it. Do the goals in order.',
      goals: [
        { text: 'Tag every call with feature, team and user.', hint: 'Switch on the tag toggle at the top of the log.', checks: [{ key: 'tagged', op: '==', value: true }] },
        { text: 'Group today’s cost by team and find the team that pays for most of it.', hint: 'Click Team. One team is 89% of the day, and that is who you call.', checks: [{ key: 'tagged', op: '==', value: true }, { key: 'group', op: '==', value: 'team' }, { key: 'top', op: '==', value: 'Research' }] },
        { text: 'Switch the $0.50 alert on, group by user, and find the user behind the spike.', hint: 'Tick the alert, then click User. One user is 82% of the day.', checks: [{ key: 'alert', op: '==', value: true }, { key: 'group', op: '==', value: 'user' }, { key: 'top', op: '==', value: 'u-7' }] },
      ],
    },
    visual: { scene: 'tags', caption: 'The invoice shows one number. Tag every call and the same number splits by feature, team and user, and the spike has a name.' },
    scene: { id: 'sd-aic/aic-tags', caption: 'Tags turn one invoice total into a bar per feature.' },
    aic: ['runaway', 'normal'],
    story: 'On the 28th the AI cost had doubled. The invoice said “Azure OpenAI: $31,000”. Nobody knew why.',
    why: 'The invoice knows the meter, not the feature.',
    eli10: 'A shared phone bill only shows the total. A line per phone shows who called abroad.',
    explain: ['**Log real usage** from the response, priced in dollars.', '**Tag** feature, team, user, prompt version: ideally at the gateway.', '**Alert** on cost per run and daily cost per feature.'],
    table: { head: ['Field', 'Example', 'Answers'], rows: [['feature', 'doc-qa', 'Which feature costs most?'], ['team', 'Research', 'Who pays (chargeback)?'], ['user / tenant', 'u-7', 'Who is the heavy user?'], ['model', 'large-v2', 'Which model costs most?'], ['tokens + cost', '9,400 in · $0.031', 'How much, exactly?']] },
    realWorld: 'The sample day: 472 calls, $38.39. By feature, research-agent is 89%. By user, u-7 is 82% ($31.49): an agent looping 24 expensive calls. A $0.50 alert fires at 14:17 and would have saved $28.60. A step cap fixes the cause.',
    tip: 'In the cost log, group by Hour and see the spike but not the cause. Switch tagging on, then group by User.',
    rule: 'No tag, no answer. Tag every call.',
    quiz: [
      { q: 'Where should token counts for logging come from?', options: ['An estimate from string length', 'The usage block in the model response', 'The monthly invoice', 'The user'], answer: 1, why: 'The response reports the exact tokens billed.' },
      { q: 'The invoice shows one total for the model service. What is missing to split it by feature?', options: ['A bigger invoice', 'A feature tag on every call', 'A new model', 'Nothing'], answer: 1, why: 'The billing meter has no idea which feature sent the call.' },
      { q: 'Best place to add tags so no app forgets?', options: ['Each developer’s laptop', 'The gateway every call passes', 'The model', 'The browser'], answer: 1, why: 'One place enforces it for all apps.' },
      { q: 'Which alert catches a looping agent fastest?', options: ['Monthly invoice review', 'Cost per run above a cap', 'Yearly budget', 'Total tokens per year'], answer: 1, why: 'A per-run cap fires on the first bad run.' },
      { q: 'Why store dollars, not only tokens?', options: ['Tokens are secret', 'Models have different prices, so tokens are not comparable', 'Dollars are smaller', 'It is required by law'], answer: 1, why: '1,000 tokens on a small model and on a large model cost very different amounts.' },
    ],
    faq: [
      { q: 'How do I track AI cost per feature?', a: 'Tag each model call with the feature name (and team and user), log the token counts from the response, convert them to dollars with the model’s price, and sum by tag on a dashboard.' },
      { q: 'Does Azure show token usage per deployment?', a: 'Yes. Azure Monitor platform metrics for Azure OpenAI include input and output token counts that can be split by model deployment. Per-feature or per-user splits need your own tags, for example from a gateway.' },
      { q: 'What alerts should I set for AI cost?', a: 'Daily cost per feature against a baseline, cost per request after each deploy, and a hard cap per user and per agent run. Budget alerts in Cost Management are a slower safety net.' },
    ],
    interview: [
      { level: 'intermediate', q: 'Design cost observability for 10 teams sharing models.', a: 'All calls go through a gateway that authenticates the app, adds team, feature and user tags, emits token metrics with those dimensions, and logs cost per call. Dashboards by team and feature, alerts on spikes and per-run caps, monthly chargeback from the same data.' },
      { level: 'beginner', q: 'What would you log for each model call?', a: 'Time, feature, team, user, model and deployment, prompt version, input, cached, output and reasoning tokens, cost, latency and status.' },
    ],
    docs: [D.metrics, D.analyze, D.emit],
  },
  {
    slug: 'gateway-control-point', title: 'The gateway: one place to measure and control', seoTitle: 'LLM Gateway for AI Cost Control',
    description: 'Why every model call should pass one AI gateway: tags, token limits, caching and routing in one place, and which savings belong in the app instead.',
    minutes: 10,
    answer: 'An **AI gateway** sits in front of every model: it **meters**, **limits**, **caches** and **routes** for all apps at once. Trimming prompts and answers stays in the app.',
    learn: ['One front door for every model call', 'Gateway levers vs app levers', 'Budgets per app and team', 'Start simple, add levers'],
    tabs: ['build'],
    live: 'gateway',
    lab: {
      tool: 'gateway',
      intro: 'A leaked key is spending tokens, so Auth starts off. Build the gateway the way the lesson does: meter first, add one lever, then everything on.',
      gw: ['leak', 'attack'],
      goals: [
        { text: 'Meter first: keep only Token metrics on. Switch off the Token limit, Semantic cache and Router.', hint: 'Click the three policy buttons so they turn grey. Token metrics stays on.', checks: [{ key: 'policy_metrics', op: '==', value: true }, { key: 'policy_limit', op: '==', value: false }, { key: 'policy_cache', op: '==', value: false }, { key: 'policy_router', op: '==', value: false }] },
        { text: 'Add one lever: Token metrics and Token limit on, cache and router still off.', hint: 'Switch the Token limit back on and leave the cache and router off.', checks: [{ key: 'policy_metrics', op: '==', value: true }, { key: 'policy_limit', op: '==', value: true }, { key: 'policy_cache', op: '==', value: false }, { key: 'policy_router', op: '==', value: false }] },
        { text: 'Now switch every policy on, including Auth, so the leaked key is blocked.', hint: 'All six buttons lit: Auth, Token limit, Semantic cache, Content safety, Router, Token metrics.', checks: [{ key: 'policy_auth', op: '==', value: true }, { key: 'policy_limit', op: '==', value: true }, { key: 'policy_cache', op: '==', value: true }, { key: 'policy_safety', op: '==', value: true }, { key: 'policy_router', op: '==', value: true }, { key: 'policy_metrics', op: '==', value: true }] },
      ],
    },
    visual: { scene: 'door', caption: 'One door for every model call: it counts tokens, answers repeats from a cache and sends easy requests to a small model.' },
    scene: { id: 'sd-aic/aic-one-door', caption: 'One gateway saves money for every app at once.' },
    aic: ['normal', 'faq', 'runaway'],
    gw: ['normal', 'faq', 'flood'],
    story: 'Eight apps each added their own tags, cache and limits. Six months later no two worked the same.',
    why: 'Cost controls spread across apps drift apart.',
    eli10: 'A school with one gate knows who came in. A school with ten open doors can only guess.',
    explain: ['**Gateway levers:** tags, token limits, cache, routing, model aliases.', '**App levers:** trim history and chunks, shorter answers, agent budgets.', '**Order:** meter first, then limits, cache, routing: each saving measured.'],
    table: { head: ['Lever', 'Gateway', 'App'], rows: [['Tags and metering', '✓', ''], ['Token limits and quotas', '✓', ''], ['Exact and semantic cache', '✓', '(personal answers)'], ['Model routing', '✓', '(task hints)'], ['Prompt caching structure', '', '✓'], ['Trim history and chunks', '', '✓'], ['Output length', '(max tokens cap)', '✓'], ['Agent step budget', '(per-run cap)', '✓']] },
    realWorld: 'All apps behind one gateway in two weeks: complete tags, 18% saved by cache, and the next price cut reached every app with one alias change.',
    tip: 'In the gateway, pick Batch job floods and switch the Token limit off. Then pick FAQ storm and switch the Semantic cache off. Watch the meters.',
    rule: 'Measure and control at the door; trim at the source.',
    quiz: [
      { q: 'Which saving needs the app, not the gateway?', options: ['Semantic cache', 'Token limits', 'Trimming chat history', 'Metering'], answer: 2, why: 'Only the app knows which history matters.' },
      { q: 'Why call a model alias like “chat-default”?', options: ['Aliases are faster', 'The gateway can switch the model behind it without app changes', 'Aliases are free', 'It is required'], answer: 1, why: 'A cheaper model becomes a config change at one place.' },
      { q: 'What should the gateway add first?', options: ['Routing', 'Metering and tags', 'Semantic cache', 'Failover'], answer: 1, why: 'You cannot prove any saving without measuring first.' },
      { q: 'Token limits per app mainly protect…', options: ['The model', 'Other apps sharing the capacity and the budget', 'The user’s phone', 'The cache'], answer: 1, why: 'One noisy app cannot use everyone’s capacity or money.' },
      { q: 'Where should a semantic cache NOT answer?', options: ['FAQ questions', 'Questions with personal data in the answer', 'Product questions', 'Repeated questions'], answer: 1, why: 'A cached personal answer could leak to another user.' },
    ],
    faq: [
      { q: 'What is an AI gateway?', a: 'A proxy in front of language models that every app calls. It applies shared policies such as authentication, token limits, caching, safety, routing and token metering, so each app does not have to.' },
      { q: 'Does an AI gateway reduce cost?', a: 'Yes, directly through caching, token limits and routing to cheaper models, and indirectly because metering shows where the money goes so teams can fix the waste.' },
      { q: 'Can Azure API Management act as an AI gateway?', a: 'Yes. It has policies for token limits, token metrics, semantic caching and content safety, and backend pools for routing between model deployments.' },
    ],
    interview: [
      { level: 'intermediate', q: 'Which cost controls go in the gateway and which in the app?', a: 'Gateway: metering, tags, token limits and quotas, caching, routing, aliases. App: prompt structure for prompt caching, context trimming, output length, deciding when not to call a model, agent budgets. The gateway can enforce caps as a safety net for the app levers.' },
      { level: 'advanced', q: 'A new model halves the price. How do you roll it out safely?', a: 'Point the alias at it for a small share of traffic, compare eval scores and cost per request from gateway metrics, then raise the share. Roll back by moving the alias.' },
    ],
    docs: [D.gateway, D.emit, D.startups],
  },
];
