/**
 * AIC-101 learn-by-doing cards, keyed by lesson slug. Numbers use the course's illustrative prices
 * (large model $2.50 in / $10 out per 1M tokens, small $0.15 / $0.60, cached input at 10%).
 */
import type { LessonActs } from '../activities';
import { AIC_M2A_ACTS } from './acts-m2a';
import { AIC_M2B_ACTS } from './acts-m2b';
import { AIC_M3_ACTS } from './acts-m3';
import { AIC_M4_ACTS } from './acts-m4';
import { AIC_M5_ACTS } from './acts-m5';

const AIC_M1_ACTS: Record<string, LessonActs> = {
  'anatomy-of-an-ai-bill': {
    video: {
      src: '/ai/videos/aic-anatomy-of-an-ai-bill.html', title: 'Your AI bill has four meters', seconds: 25,
      learn: ['An AI bill is tokens × price on four meters', 'Output is 17% of the tokens but 44% of the cost', 'Caching the repeated prompt takes a $270 day to $180'],
    },
    problem: {
      problem: 'The AI line on the invoice is one big number, and nobody knows why it grew.',
      solution: 'Price one request on four meters, then fix the meter that grew.',
      pairs: [
        { icon: '💸', pain: 'The bill grew 5× in a week', fix: 'Tokens × price per meter shows which one grew' },
        { icon: '📏', pain: 'Long answers nobody reads', fix: 'Cap output: it costs about 4× input' },
        { icon: '🔁', pain: 'The same system prompt is sent 20,000 times a day', fix: 'Cached input bills the repeat at a fraction' },
        { icon: '🧠', pain: 'The reasoning model looked cheap in testing', fix: 'Its hidden thinking is billed as output' },
      ],
      tool: 'Token calculator',
    },
    acts: [
      {
        id: 'which-costs-more', kind: 'predict', after: 'hero', title: 'Which part of the call costs more?',
        scenario: 'A help chat call sends **3,000 tokens** in and gets **600 tokens** back from the large model.',
        question: 'Which part of the bill is bigger?',
        options: [
          { text: 'Input, by far. It is 5× more tokens.', why: 'More tokens, yes, but each input token is 4× cheaper than an output token.' },
          { text: 'Output, by far. Output is the expensive meter.', why: 'Output is pricier per token, but there are only 600 of them here.' },
          { text: 'Nearly even. Output is 17% of the tokens but 44% of the cost.', why: 'Right: $0.0075 in and $0.0060 out. A few output tokens weigh as much as many input tokens.' },
        ],
        answer: 2,
        reveal: 'Input: 3,000 × $2.50/1M = **$0.0075**. Output: 600 × $10/1M = **$0.0060**. One call is **1.35 ¢**, and the short answer is almost half of it. Double the answer length and output becomes the biggest line.',
      },
      {
        id: 'meters-true-false', kind: 'check', after: 'technical', title: 'True or false: the four meters',
        items: [
          { text: 'Reasoning tokens are free because you never see them.', ok: false, why: 'They are billed as output tokens, even though the answer hides them.' },
          { text: 'A repeated prompt prefix can be billed as cached input, at a fraction of the price.', ok: true, why: 'Prompt caching bills the repeated start of the prompt at a discount.' },
          { text: 'The system prompt is paid once, when you deploy.', ok: false, why: 'It is input on every call. 20,000 calls means 20,000 copies.' },
          { text: 'Cutting 100 output tokens saves more than cutting 100 input tokens.', ok: true, why: 'Each output token costs about 4× an input token.' },
        ],
      },
      {
        id: 'what-if-day', kind: 'whatif', after: 'scenario', title: 'What happens to a $270 day if…',
        intro: '20,000 chats a day, 3,000 tokens in and 600 out on the large model. Pick a change.',
        unit: '$/day',
        base: { label: 'Today', value: 270 },
        cases: [
          { label: 'Answers get twice as long', value: 390, note: '1,200 output tokens: +$120 a day. Output is the meter that grows fastest.' },
          { label: 'Prompt cut in half', value: 195, note: '1,500 input tokens: −$75 a day. Less history and fewer documents.' },
          { label: 'Cache 2,000 tokens of the prompt', value: 180, note: 'The repeated prefix is billed at 10%: −$90 a day, same answers.' },
          { label: 'Send it to the small model', value: 16.2, note: '$0.15 in / $0.60 out: −94%. Only if the small model is good enough for the task.' },
        ],
      },
    ],
  },
  'cost-per-request-and-feature': {
    video: {
      src: '/ai/videos/aic-cost-per-request-and-feature.html', title: 'What one user really costs', seconds: 25,
      learn: ['Cost per user = cost per request × asks a day × 30', 'A heavy user costs $23.70 a month on a $12 plan', 'Top 3 chunks and shorter answers take a question from 2 ¢ to 0.6 ¢'],
    },
    problem: {
      problem: 'Each question costs about 2 ¢, so the feature looks cheap. Then a few users cost more than they pay.',
      solution: 'Price one request, then one user a month for light, typical and heavy users, and compare with the plan.',
      pairs: [
        { icon: '🧮', pain: '2 ¢ a question sounds like nothing', fix: '× 40 a day × 30 days = $23.70 a month for one heavy user' },
        { icon: '📊', pain: 'The average user looks profitable', fix: 'Plan with light, typical and heavy users, not the mean' },
        { icon: '📚', pain: 'Every question sends 6,500 tokens of documents', fix: 'Fewer, better chunks cut the cost of each request' },
        { icon: '🐋', pain: 'One customer asks 400 times a day', fix: 'A fair-use limit and a Pro tier for the heavy tail' },
      ],
      tool: 'Token calculator',
    },
    acts: [
      {
        id: 'heavy-user-plan', kind: 'predict', after: 'hero', title: 'Does the $12 plan cover a heavy user?',
        scenario: 'One “Ask your documents” question sends **6,500 tokens** in and gets **350** back from the large model. A heavy user asks **40 a day**. The plan is **$12 a month**.',
        question: 'What does that heavy user cost you in a month?',
        options: [
          { text: 'About $0.80. Two cents is nothing.', why: 'That is one day of questions (40 × 2 ¢), not a month.' },
          { text: 'About $12, roughly break even.', why: 'Close to half of it. A month is 30 days of 40 questions.' },
          { text: 'About $24, twice what they pay.', why: 'Right: 1,200 questions a month at almost 2 ¢ each.' },
        ],
        answer: 2,
        reveal: 'One question: 6,500 × $2.50/1M = **$0.01625** in, plus 350 × $10/1M = **$0.0035** out = **$0.01975**, about 2 ¢. A month: 40 × 30 = 1,200 questions × $0.01975 = **$23.70**. The plan brings in $12.',
      },
      {
        id: 'unit-true-false', kind: 'check', after: 'technical', title: 'True or false: cost per user',
        items: [
          { text: 'Cost per user a month = cost per request × asks a day × 30.', ok: true, why: 'That is the whole formula. Do it for light, typical and heavy users.' },
          { text: 'If the average user is profitable, every user is.', ok: false, why: 'A heavy user at 40 a day costs $23.70 on a $12 plan, while the typical user costs $1.78.' },
          { text: 'In this doc Q&A, the answer is the expensive part of each question.', ok: false, why: 'Input is $0.01625 of the $0.01975: 82%. The 6,500 tokens of documents drive the cost here.' },
          { text: 'A typical user at 3 questions a day costs about 15% of the $12 plan.', ok: true, why: '3 × 30 × $0.01975 = $1.78, which is 14.8% of $12.' },
        ],
      },
      {
        id: 'what-if-heavy-user', kind: 'whatif', after: 'scenario', title: 'What happens to a heavy user’s month if…',
        intro: 'One heavy user, 40 questions a day, 6,500 tokens in and 350 out on the large model: $23.70 a month on a $12 plan. Pick a change.',
        unit: '$/month',
        base: { label: 'Today', value: 23.7 },
        cases: [
          { label: 'They ask twice as much', value: 47.4, note: '80 a day: 2,400 questions × $0.01975 = $47.40. Almost four times the plan.' },
          { label: 'Fair-use limit of 15 a day', value: 8.89, note: '450 questions × $0.01975 = $8.89. Under the plan; more needs the Pro tier.' },
          { label: 'Top 3 chunks, shorter answers', value: 7.2, note: '1,600 in and 200 out = 0.6 ¢ a question. 1,200 × $0.006 = $7.20.' },
          { label: 'Send it to the small model', value: 1.42, note: '$0.15 in / $0.60 out: $0.0012 a question, −94%. Only if answers stay good enough.' },
        ],
      },
    ],
  },
  'cost-observability': {
    video: {
      src: '/ai/videos/aic-cost-observability.html', title: 'No tag, no answer', seconds: 25,
      learn: ['Tag every call with feature, team and user', 'Group by feature, then user: research-agent is 89%, u-7 is 82%', 'A $0.50 per-call alert fires at 14:17, not at month end'],
    },
    problem: {
      problem: 'The invoice says $38.39 for the day and nobody can say which feature or which user spent it.',
      solution: 'Tag every call, log the tokens from the response in dollars, group the cost, and alert on a single expensive call.',
      pairs: [
        { icon: '🧾', pain: 'One invoice number, no reason', fix: 'Tags split the same total by feature, team and user' },
        { icon: '📈', pain: 'Cost is flat, then jumps at 14:00', fix: 'Group by hour to see when, by user to see who' },
        { icon: '🔁', pain: 'An agent loops 24 times and nobody notices', fix: 'A $0.50 per-call alert fires on the first looping run' },
        { icon: '🤷', pain: 'Each team logs in its own format', fix: 'Tag at the gateway so no app can forget' },
      ],
      tool: 'Cost log',
    },
    acts: [
      {
        id: 'biggest-feature', kind: 'predict', after: 'hero', title: 'Which feature costs the most?',
        scenario: 'Today’s log has **472 calls** and **$38.39**. The help chat makes about 14 calls an hour in the day. The research agent makes about one an hour, on the reasoning model.',
        question: 'Which feature is the biggest part of the day?',
        options: [
          { text: 'The help chat, because it has the most calls.', why: 'It is the busiest, but its calls are small: $2.44 for the whole day.' },
          { text: 'The research agent, even though it makes few calls.', why: 'Right: $34.11 of $38.39, which is 89%.' },
          { text: 'They are about equal.', why: 'Not close. One feature is 89% and the others share the other 11%.' },
        ],
        answer: 1,
        reveal: 'Grouped by feature: research-agent **$34.11**, help-chat $2.44, doc-qa $1.69, summarise $0.14. Without tags you only see “reasoning model: $34”, and the busiest feature looks like the culprit when it is not.',
      },
      {
        id: 'observability-true-false', kind: 'check', after: 'technical', title: 'True or false: cost observability',
        items: [
          { text: 'Token counts for the log should come from the usage block in the response.', ok: true, why: 'The response reports exactly what you were billed for. An estimate from text length drifts.' },
          { text: 'Grouping by team tells you which user caused the spike.', ok: false, why: 'Research is 89% of the day, but only grouping by user shows that u-7 is $31.49 of it.' },
          { text: 'A $0.50 per-call alert would have fired at 14:17, on the first looping call.', ok: true, why: 'Normal calls cost a few cents. The first looping call cost $1.53, so it trips the alert at once.' },
          { text: 'Tokens are enough to log, so you can skip the dollars.', ok: false, why: 'The same 515,725 in and 65,582 out costs $1.56 on the reasoning model and about $0.12 on the small one.' },
        ],
      },
      {
        id: 'what-if-spike', kind: 'whatif', after: 'scenario', title: 'What would the day cost if…',
        intro: 'The sample day cost $38.39 because u-7’s agent looped from 14:00 to 18:00 (24 calls, $31.49). Pick a change.',
        unit: '$/day',
        base: { label: 'As it happened', value: 38.39 },
        cases: [
          { label: 'The $0.50 alert stops the loop at 14:17', value: 9.79, note: 'The loop spent $28.60 after 14:17. Stopped there, the day is $38.39 − $28.60 = $9.79.' },
          { label: 'The loop runs all 24 hours', value: 196, note: '144 calls × about $1.31 = $189, plus the $6.90 of normal traffic.' },
          { label: 'Help chat traffic doubles', value: 40.83, note: 'The help chat is $2.44, so doubling it adds $2.44. A busy feature moves the bill far less than one loop.' },
          { label: 'The research agent moves to the small model', value: 6.84, note: 'Its $34.11 would be about $2.56 at $0.15 / $0.60. Only if the answers stay good enough, and the loop still needs a cap.' },
        ],
      },
    ],
  },
  'gateway-control-point': {
    video: {
      src: '/ai/videos/aic-gateway-control-point.html', title: 'One door for every call', seconds: 25,
      learn: ['One gateway meters, limits, caches and routes for every app', 'Meter first, then add each lever: $1,000 a day becomes $589', 'Trimming history and answers stays in the app'],
    },
    problem: {
      problem: 'Eight apps each added their own tags, cache and limits, and no two work the same.',
      solution: 'Put one gateway in front of every model call. Meter first, then add limits, cache and routing, and prove each saving.',
      pairs: [
        { icon: '🏷️', pain: 'Only 2 of 8 apps tag their calls', fix: 'The gateway tags and meters all 8, with no app changes' },
        { icon: '🔁', pain: 'One looping agent adds $400 a day', fix: 'A per-app token limit holds it to $40' },
        { icon: '⚡', pain: '18,000 of 100,000 daily calls repeat a question', fix: 'A cache answers them for free: $180 a day' },
        { icon: '🔀', pain: 'A cheaper model needs eight deploys', fix: 'Apps call an alias, so it is one change at the gateway' },
      ],
      tool: 'AI gateway',
    },
    acts: [
      {
        id: 'cache-saves', kind: 'predict', after: 'hero', title: 'What does a gateway cache save?',
        scenario: 'Eight apps send **100,000 calls a day** at about **$0.01** each, so **$1,000 a day**. The gateway cache answers **18%** of them without calling the model.',
        question: 'What does the cache save in a 30-day month?',
        options: [
          { text: 'About $180', why: 'That is one day. A month is 30 of them.' },
          { text: 'About $5,400', why: 'Right: 18,000 calls × $0.01 = $180 a day, times 30.' },
          { text: 'About $54,000', why: 'That would be 18% of a $300,000 month. The month here is $30,000.' },
        ],
        answer: 1,
        reveal: '18% of 100,000 calls is **18,000 calls**. At $0.01 each that is **$180 a day**, and × 30 = **$5,400 a month**. The day drops from $1,000 to $820. Cache lookups cost a little, so treat it as a close estimate.',
      },
      {
        id: 'gateway-true-false', kind: 'check', after: 'technical', title: 'True or false: gateway or app',
        items: [
          { text: 'The gateway can trim a chat’s history to the messages that matter.', ok: false, why: 'Only the app knows which history matters. Trimming stays in the app.' },
          { text: 'Switch on metering first, so every later saving can be proved.', ok: true, why: 'Without a before and after number you cannot tell which lever saved what.' },
          { text: 'A token limit on one app can cut off the other seven apps.', ok: false, why: 'The limit is per app. Only the over-quota app gets 429 errors; the rest carry on.' },
          { text: 'A semantic cache is safe for any answer, including personal ones.', ok: false, why: 'A cached personal answer could be served to another user. Skip personal prompts.' },
        ],
      },
      {
        id: 'what-if-gateway', kind: 'whatif', after: 'scenario', title: 'What happens to a $1,000 day if…',
        intro: '100,000 calls a day at $0.01 each, spread over eight apps. Pick a change at the gateway.',
        unit: '$/day',
        base: { label: 'Today', value: 1000 },
        cases: [
          { label: 'The cache answers 18% of calls', value: 820, note: '18,000 calls × $0.01 = $180 a day saved, so 82,000 calls reach the model.' },
          { label: 'Route 30% of calls to the small model', value: 718, note: '30,000 calls move to a model that costs 6% as much: $1,000 − $300 + $18 = $718.' },
          { label: 'Cache first, then route 30% of the rest', value: 589, note: '82,000 calls reach the model. 30% of them ($246) move to the small model at 6%: $820 − $246 + $14.76 = $589.' },
          { label: 'One agent loops and there is no limit', value: 1400, note: 'The runaway adds $400 a day. With a per-app token limit it is held to $40, so the day is $1,040.' },
        ],
      },
    ],
  },
};

/** Every lesson's cards, by slug (module files merged). */
export const AIC_ACTS: Record<string, LessonActs> = { ...AIC_M1_ACTS, ...AIC_M2A_ACTS, ...AIC_M2B_ACTS, ...AIC_M3_ACTS, ...AIC_M4_ACTS, ...AIC_M5_ACTS };
