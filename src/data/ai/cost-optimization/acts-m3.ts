/**
 * Learn-by-doing cards, Problem → Solution and video for Module 3: the right model for each request (same shape as activities.ts).
 * Prices: large $2.50 / $10, small $0.15 / $0.60, reasoning $2 / $8 per 1M tokens. Reserved-capacity numbers are invented and illustrative.
 */
import type { LessonActs } from '../activities';

export const AIC_M3_ACTS: Record<string, LessonActs> = {
  'model-and-reasoning-economics': {
    video: {
      src: '/ai/videos/aic-model-and-reasoning-economics.html', title: 'Thinking tokens are on the bill', seconds: 25,
      learn: ['A reasoning ticket costs $0.0312: 3,000 hidden thinking tokens at the output price', 'Lower effort takes $312 a day to $120; the small model does lookups for $5.40', 'Mixing the three tiers brings the day to $57'],
    },
    problem: {
      problem: 'The reasoning model won the test, so it went to every ticket, and both the bill and the wait jumped.',
      solution: 'Price each tier with its thinking tokens, then give each request the cheapest model that passes.',
      pairs: [
        { icon: '🧠', pain: 'Thousands of hidden thinking tokens on every ticket', fix: 'They bill as output: 3,000 tokens add $0.024 to every call' },
        { icon: '🎚', pain: 'Reasoning effort left on high', fix: 'Low effort (600 thinking tokens) takes $312 a day to $120' },
        { icon: '🐇', pain: 'Plain lookups on a big model', fix: 'The small model does 10,000 tickets for $5.40 a day, if evals agree' },
        { icon: '⏱', pain: 'Users wait seconds for simple answers', fix: 'Thinking adds latency: keep it for the hard 8% of tickets' },
      ],
      tool: 'Token calculator',
    },
    acts: [
      {
        id: 'thinking-bill', kind: 'predict', after: 'hero', title: 'What does the thinking add?',
        scenario: 'A ticket check sends **2,000 tokens** in and gets **400** back. The reasoning model ($2 in / $8 out) thinks for **3,000 tokens** first. The large model does the same ticket with no thinking. **10,000 tickets a day.**',
        question: 'How does the reasoning model’s day compare with the large model’s $90?',
        options: [
          { text: 'About the same: its token prices are a little lower.', why: 'Its prices are lower, but the 3,000 thinking tokens are billed too.' },
          { text: 'About 3.5× more: $312 a day.', why: 'Right: thinking tokens turn a cheaper-per-token model into a pricier call.' },
          { text: 'About 10× more: $900 a day.', why: 'That overshoots: the thinking costs $0.024 a call, not $0.09.' },
        ],
        answer: 1,
        reveal: 'Reasoning: 2,000 × $2/1M = $0.004 in, plus (400 + 3,000) × $8/1M = $0.0272 out and thinking = **$0.0312** a ticket, **$312** a day. Large: $0.005 + $0.004 = **$0.009**, **$90** a day. The thinking is 77% of the reasoning bill.',
      },
      {
        id: 'tiers-true-false', kind: 'check', after: 'technical', title: 'True or false: model tiers and effort',
        items: [
          { text: 'At these prices a reasoning model costs more per token than the large model.', ok: false, why: 'It is $2 / $8 against $2.50 / $10. The call costs more because it adds thinking tokens.' },
          { text: 'Lowering reasoning effort lowers the number of thinking tokens you are billed for.', ok: true, why: 'Less thinking means fewer billed output tokens and a faster reply.' },
          { text: 'You can see the thinking tokens in the answer text.', ok: false, why: 'They never appear in the message, but the usage details count them.' },
          { text: 'For a plain order-status lookup, the small model usually matches the reasoning model on quality and wins on cost and speed.', ok: true, why: 'Lookups have a clear answer. Confirm with a test set, then save about 17× on the large tier.' },
        ],
      },
      {
        id: 'what-if-effort', kind: 'whatif', after: 'scenario', title: 'What happens to a $312 day if…',
        intro: '10,000 tickets a day, 2,000 in and 400 out, on the reasoning model with 3,000 thinking tokens. Pick a change.',
        unit: '$/day',
        base: { label: 'Today', value: 312 },
        cases: [
          { label: 'Effort goes to high (8,000 thinking)', value: 712, note: '(400 + 8,000) × $8/1M = $0.0672 out, plus $0.004 in = $0.0712 a ticket: more than twice as much.' },
          { label: 'Effort goes to low (600 thinking)', value: 120, note: '(400 + 600) × $8/1M + $0.004 = $0.012 a ticket: −62%, same model.' },
          { label: 'Use the large model, no thinking', value: 90, note: '$0.005 in + $0.004 out = $0.009 a ticket: −71%.' },
          { label: 'Use the small model', value: 5.4, note: '2,000 × $0.15/1M + 400 × $0.60/1M = $0.00054: −98%. Only if the small model passes your test.' },
        ],
      },
    ],
  },
  'model-routing-and-cascades': {
    video: {
      src: '/ai/videos/aic-model-routing-and-cascades.html', title: 'Send each request to the right model', seconds: 25,
      learn: ['A router sends 70% of chats to the small model: $270 a day becomes $93', 'A cascade tries small first and escalates: $97 at 30% escalation, $178 at 60%', 'On the live bill the route lever takes $511 to $209 with the eval at 98.5%'],
    },
    problem: {
      problem: 'Every request goes to the large model, so a simple order lookup costs as much as a hard refund dispute.',
      solution: 'Classify each request, send the easy ones to the small model, and escalate when the small answer is not good enough.',
      pairs: [
        { icon: '🧾', pain: 'Order lookups answered by the large model', fix: 'A router sends 70% to the small model: $270 a day becomes $93' },
        { icon: '🪜', pain: 'No way to tell when the small model is unsure', fix: 'A cascade escalates when a validator or confidence check fails' },
        { icon: '⏱', pain: 'Slow answers to simple questions', fix: 'Small model first: chat latency 6.2 s to 3.4 s on the live bill' },
        { icon: '📉', pain: 'Savings that quietly cost quality', fix: 'Track the escalation rate and an eval score (next lesson)' },
      ],
      tool: 'Live AI bill',
    },
    acts: [
      {
        id: 'router-day', kind: 'predict', after: 'hero', title: 'What does the router save?',
        scenario: 'Brightdesk’s chat: **3,000 tokens** in, **600** out, **20,000 chats a day**, all on the large model: **$270**. Seven in ten chats are easy. A router sends them to the small model.',
        question: 'What does the day cost with the router?',
        options: [
          { text: 'About $135, half of it.', why: 'That would mean only about half the chats move. Here 70% do, and they cost 17× less.' },
          { text: 'About $93.', why: 'Right: the 30% hard chats still cost $81 a day, and the easy ones add about $11 plus the classifier.' },
          { text: 'About $16.', why: 'That is everything on the small model. The hard 30% stay on the large one.' },
        ],
        answer: 1,
        reveal: 'Per chat: classifier $0.00005 + 70% × $0.00081 + 30% × $0.0135 = **$0.0047**. × 20,000 = **$93** a day, down from $270.',
      },
      {
        id: 'routing-true-false', kind: 'check', after: 'technical', title: 'True or false: routers and cascades',
        items: [
          { text: 'A router decides which model answers before any large-model call.', ok: true, why: 'A cheap classifier reads the request once and picks the model.' },
          { text: 'A cascade costs the same whatever share of requests escalates.', ok: false, why: 'At 30% escalation it is $97 a day, at 60% it is $178.' },
          { text: 'In a cascade, an escalated request waits for two model calls.', ok: true, why: 'The small model’s try is spent first, so those requests are slower and cost more.' },
          { text: 'If the small model is cheaper, routing cannot hurt quality.', ok: false, why: 'Hard requests sent to the small model get weaker answers. That is why routing needs an eval.' },
        ],
      },
      {
        id: 'what-if-routing', kind: 'whatif', after: 'scenario', title: 'What happens to the $270 chat day if…',
        intro: '20,000 chats a day, 3,000 tokens in and 600 out, all on the large model. Pick a design.',
        unit: '$/day',
        base: { label: 'All large', value: 270 },
        cases: [
          { label: 'Router, 70% easy', value: 93.3, note: '$0.0047 a chat: the classifier plus 70% on the small model. −65%.' },
          { label: 'Cascade, 30% escalate', value: 97.2, note: 'Everyone pays the small try ($0.00081), 30% also pay the large one: $0.0049 a chat.' },
          { label: 'Cascade, 60% escalate', value: 178.2, note: 'The small model is too weak: $0.0089 a chat. A router that sends only the easy class would do better.' },
          { label: 'Everything to the small model', value: 16.2, note: '$0.00081 a chat: the cheapest, but the hard 30% get worse answers with no check.' },
        ],
      },
    ],
  },
  'routing-evals': {
    video: {
      src: '/ai/videos/aic-routing-evals.html', title: 'Prove the router keeps quality', seconds: 25,
      learn: ['Ten hand-checked chats hide failures: a 100-chat eval shows 92% at cut-off 7', 'Cut-off 4 clears a 98% bar and saves 68%: $87 a day instead of $270', 'A new small model scoring 95% is stopped by the same eval'],
    },
    problem: {
      problem: 'The router looked fine on ten chats. Then refund answers started coming back wrong.',
      solution: 'Run a fixed test set through the router and ship only if the score clears the quality bar.',
      pairs: [
        { icon: '🧪', pain: 'Checked ten chats by hand', fix: 'A fixed set of 100 real chats, from easy to hard' },
        { icon: '🎯', pain: 'No pass mark, so any result looks fine', fix: 'Set the bar first: 98% here' },
        { icon: '🎚', pain: 'The cut-off was a guess', fix: 'Cut-off 4 passes at $87 a day; cut-off 7 fails at 92%' },
        { icon: '🔁', pain: 'A model update changes the answers', fix: 'Re-run the eval on every change: v2 scores 95% and is stopped' },
      ],
      tool: 'Routing eval',
    },
    acts: [
      {
        id: 'eval-score', kind: 'predict', after: 'hero', title: 'Does it ship?',
        scenario: 'Brightdesk’s router sends the first 7 bands to the small model: **95 of 100** test chats. The small model gets **8** of those wrong. The quality bar is **98%**.',
        question: 'What is the eval score, and does the router ship?',
        options: [
          { text: '92%, and it does not ship.', why: 'Right: 100 − 8 = 92, which is below the 98% bar.' },
          { text: '95%, and it ships: most chats are fine.', why: '95 is how many chats went to the small model, not the score.' },
          { text: '8%, so it ships because errors are rare.', why: '8 wrong is 8 points off a perfect score, so the score is 92%.' },
        ],
        answer: 0,
        reveal: 'Score = 100 − 8 wrong = **92%**, below the 98% bar. The bill looks great ($29 a day, 89% saved), but the router does not ship. Cut-off 4 leaves 2 wrong: **98%**, 72 chats on the small model, **$87** a day.',
      },
      {
        id: 'eval-true-false', kind: 'check', after: 'technical', title: 'True or false: routing evals',
        items: [
          { text: 'Pick the quality bar after you see the results, so it fits the data.', ok: false, why: 'A bar chosen after the fact slides to just below the score you got. Set it first.' },
          { text: 'A fixed test set lets you compare scores between versions.', ok: true, why: 'If the questions never change, a score change comes from the model or router.' },
          { text: 'A good average score proves every kind of request is safe.', ok: false, why: 'Failures cluster in the hard bands, so look at them by band, not only the average.' },
          { text: 'A new small-model version needs the same eval re-run before it ships.', ok: true, why: 'That is the regression check: v2 scores 95% at cut-off 4, below the 98% bar.' },
        ],
      },
      {
        id: 'what-if-cutoff', kind: 'whatif', after: 'scenario', title: 'What happens to a $270 day if the cut-off is…',
        intro: '20,000 chats a day, 100-chat eval, small model v1. Pick a cut-off and read the score in the note.',
        unit: '$/day',
        base: { label: 'All large', value: 270 },
        cases: [
          { label: 'Cut-off 2 (45 to small)', value: 155.79, note: 'Score 100%: passes. 42% saved.' },
          { label: 'Cut-off 4 (72 to small)', value: 87.26, note: 'Score 98%: passes a 98% bar. 68% saved.' },
          { label: 'Cut-off 7 (95 to small)', value: 28.89, note: 'Score 92%: fails the bar. 89% saved on paper.' },
          { label: 'Cut-off 9 (all to small)', value: 16.2, note: 'Score 88%: fails. 94% saved, 12 wrong answers in 100.' },
        ],
      },
    ],
  },
  'reserved-vs-pay-as-you-go': {
    video: {
      src: '/ai/videos/aic-reserved-vs-pay-as-you-go.html', title: 'Reserve the floor, not the peak', seconds: 24,
      learn: ['A reserved block breaks even at 60% utilisation: $2,430 against $4,050', 'Four blocks for the peak cost $9,720 against $8,100 pay-as-you-go', 'One block plus spillover costs $7,391; a steady pipeline on two blocks costs $4,860'],
    },
    problem: {
      problem: 'The reserved capacity was sized for the busiest hour, so most of it sat idle and the bill went up.',
      solution: 'Compare utilisation with break-even, reserve the steady floor, and let spikes spill over to pay-as-you-go.',
      pairs: [
        { icon: '🏔', pain: 'Capacity reserved for the peak hour', fix: '4 blocks cost $9,720 against $8,100, with 50% utilisation' },
        { icon: '⚖', pain: 'No break-even number', fix: 'Reserved price ÷ full-use pay-as-you-go price: $2,430 ÷ $4,050 = 60%' },
        { icon: '🚧', pain: 'Spikes above the reserved limit get errors', fix: 'Spillover sends the overflow to a pay-as-you-go deployment' },
        { icon: '🌙', pain: 'A steady nightly pipeline paid per token', fix: '2 blocks, fully used: $4,860 against $8,100' },
      ],
      tool: 'Break-even calculator',
    },
    acts: [
      {
        id: 'peak-sized', kind: 'predict', after: 'hero', title: 'Reserve for the peak?',
        scenario: 'Brightdesk’s chat averages **50,000 tokens a minute** and peaks at **100,000** for three hours. Pay-as-you-go is **$8,100** a month. A reserved block gives **25,000 tokens a minute** for **$2,430** (illustrative). Brightdesk reserves **4 blocks** to cover the peak.',
        question: 'What does the month cost?',
        options: [
          { text: '$9,720, more than pay-as-you-go.', why: 'Right: 4 × $2,430, and the blocks are only 50% busy on average.' },
          { text: '$4,860, about 40% less.', why: 'That would be 2 blocks, and 2 blocks cannot cover the peak without spillover.' },
          { text: '$2,430, one block’s price.', why: 'You buy four blocks, so you pay for four.' },
        ],
        answer: 0,
        reveal: '4 × $2,430 = **$9,720**, which is 20% more than the $8,100 pay-as-you-go bill. Average use is 50,000 of 100,000 tokens a minute: **50%**, below the **60%** break-even ($2,430 ÷ $4,050).',
      },
      {
        id: 'reserved-true-false', kind: 'check', after: 'technical', title: 'True or false: reserved capacity',
        items: [
          { text: 'Break-even utilisation is the reserved price divided by what the same tokens cost pay-as-you-go at full use.', ok: true, why: '$2,430 ÷ $4,050 = 60%. Above it reserved wins; below it pay-as-you-go wins.' },
          { text: 'Reserved capacity is cheaper at any traffic level.', ok: false, why: 'You pay for the blocks even when they are idle, so low utilisation costs more.' },
          { text: 'Spillover sends requests above your reserved capacity to a pay-as-you-go deployment.', ok: true, why: 'Otherwise they return an error such as 429 when the provisioned capacity is used up.' },
          { text: 'Size the reserved blocks to the daily peak.', ok: false, why: 'A peak-sized plan is half empty most of the day. Reserve the steady floor.' },
        ],
      },
      {
        id: 'what-if-blocks', kind: 'whatif', after: 'scenario', title: 'What happens to an $8,100 month if…',
        intro: '50,000 tokens a minute on average. Office-hours traffic peaks at twice the average, with spillover on. Pick a plan.',
        unit: '$/month',
        base: { label: 'All pay-as-you-go', value: 8100 },
        cases: [
          { label: '1 block + spillover', value: 7391.25, note: '$2,430 + $4,961 of overflow. The block is 78% busy. 9% cheaper.' },
          { label: '2 blocks + spillover', value: 7627.5, note: '$4,860 + $2,768 of overflow. The second block is only 54% busy, below break-even: 6% cheaper.' },
          { label: '4 blocks, sized for the peak', value: 9720, note: '$9,720, nothing spills, but utilisation is 50%: 20% more than pay-as-you-go.' },
          { label: 'Same average, flat 24/7, 2 blocks', value: 4860, note: 'A steady pipeline fills both blocks: $4,860, 40% cheaper.' },
        ],
      },
    ],
  },
};
