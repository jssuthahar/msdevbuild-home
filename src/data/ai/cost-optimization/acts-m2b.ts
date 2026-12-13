/** Learn-by-doing cards, Problem → Solution and video for Module 2 part 2: output control, batch and off-peak work, distillation and small models (same shape as activities.ts). */
import type { LessonActs } from '../activities';

export const AIC_M2B_ACTS: Record<string, LessonActs> = {
  'output-control': {
    video: {
      src: '/ai/videos/aic-output-control.html', title: 'Pay for the answer, not the small talk', seconds: 26,
      learn: ['Output is 32% of the tokens but 65% of the cost of a ticket summary', 'Shape, cap and stop the answer: 700 tokens down to 200', 'A cap also covers reasoning tokens'],
    },
    problem: {
      problem: 'Answers run long: a greeting, the ticket retold, a sign-off. Every extra token is billed at the expensive output price.',
      solution: 'Tell the model how short to be, then let a cap and a stop sequence catch the rest.',
      pairs: [
        { icon: '✂️', pain: 'Answers three times longer than the reader needs', fix: 'Ask for a shape: two sentences, or JSON with named fields' },
        { icon: '🛟', pain: 'One bad prompt writes 4,000 tokens', fix: 'Max tokens is the safety net that stops the runaway' },
        { icon: '🏁', pain: 'Extra text after the real answer', fix: 'A stop sequence ends it at the marker' },
        { icon: '🧠', pain: 'The reasoning model returned nothing', fix: 'The cap covers thinking tokens: leave room for them' },
      ],
      tool: 'Token calculator',
    },
    acts: [
      {
        id: 'cap-or-trim', kind: 'predict', after: 'hero', title: 'Cut 350 output tokens or 700 input tokens?',
        scenario: 'A ticket summary sends **1,500 tokens** in and gets **700 tokens** back from the large model ($2.50 in, $10 out per 1M).',
        question: 'Which change saves more on every call?',
        options: [
          { text: 'Trim the input by 700 tokens (1,500 down to 800).', why: 'That is more tokens, but input is the cheap meter: 700 × $2.50 / 1M is only $0.00175.' },
          { text: 'Shorten the answer by 350 tokens (700 down to 350).', why: 'Right: half as many tokens, twice the saving, because each output token costs 4× an input token.' },
          { text: 'They save the same, 700 tokens is 700 tokens.', why: 'Tokens are not priced equally. Output costs about 4× input.' },
        ],
        answer: 1,
        reveal: 'Shortening the answer by 350 tokens saves 350 × $10 / 1M = **$0.0035** a call. Trimming 700 input tokens saves 700 × $2.50 / 1M = **$0.00175**. The shorter answer saves **twice as much** with half as many tokens, which is $70 a day against $35 at 20,000 calls.',
      },
      {
        id: 'output-true-false', kind: 'check', after: 'technical', title: 'True or false: output control',
        items: [
          { text: 'A max-token cap makes the model write a shorter answer.', ok: false, why: 'It cuts the answer off at the limit. To make an answer shorter, ask for a shape in the prompt or use a schema.' },
          { text: 'A JSON schema leaves no room for greetings and sign-offs.', ok: true, why: 'Structured output follows your schema, so the answer is only the fields you asked for.' },
          { text: 'On a reasoning model, thinking tokens count against the cap.', ok: true, why: 'The limit covers thinking and visible tokens together, so a low cap can end the call before any answer.' },
          { text: 'The lowest cap is always the best cap.', ok: false, why: 'A cap below the real answer length cuts answers and breaks JSON, so you pay for calls that fail.' },
        ],
      },
      {
        id: 'what-if-summary-day', kind: 'whatif', after: 'scenario', title: 'What happens to a $215 day if…',
        intro: '20,000 ticket summaries a day, 1,500 tokens in and 700 out on the large model. Pick a change.',
        unit: '$/day',
        base: { label: 'Today', value: 215 },
        cases: [
          { label: 'Max tokens 300 only', value: 135, note: '1,500 in, 300 out: −$80 a day. Longer answers are cut off mid-sentence.' },
          { label: 'Ask for two sentences', value: 145, note: 'About 350 tokens: −$70 a day. The model usually follows it, but it is only a request.' },
          { label: 'Short JSON with a cap of 300', value: 115, note: 'About 200 tokens: −$100 a day. Nothing is cut, and the cap is just the safety net.' },
          { label: 'Max tokens 100 by mistake', value: 95, note: 'Cheapest on paper, but a 200-token answer is cut in half and the JSON breaks.' },
        ],
      },
    ],
  },

  'batch-and-off-peak-work': {
    video: {
      src: '/ai/videos/aic-batch-and-off-peak-work.html', title: 'If nobody is waiting, batch it', seconds: 26,
      learn: ['Month-end reports cost $360 live and $180 as a batch', 'The whole day falls from $835 to $655', 'Running at night on the live endpoint gives no discount'],
    },
    problem: {
      problem: 'The nightly jobs run on the live endpoint at full price, though nobody reads them until morning.',
      solution: 'Send work that can wait to a batch job: one file in, results by morning, about half price.',
      pairs: [
        { icon: '🌙', pain: 'Reports nobody opens before 9 a.m.', fix: 'Batch them: 50% off, same answers' },
        { icon: '📦', pain: 'A backfill of 200,000 old tickets', fix: 'One batch file instead of a rate-limit juggling act' },
        { icon: '🚦', pain: 'A big job slows live chat', fix: 'Batch has its own quota, so chat keeps its capacity' },
        { icon: '🕒', pain: 'Running at 3 a.m. did not lower the bill', fix: 'The discount comes from the batch API, not the clock' },
      ],
      tool: 'Live AI bill',
    },
    acts: [
      {
        id: 'batch-price', kind: 'predict', after: 'hero', title: 'What would the reports cost in a batch?',
        scenario: 'Brightdesk runs **20,000 month-end reports** at 2 a.m. Each is **4,000 tokens in** and **800 out** on the large model.',
        question: 'The live run costs $360. What would the same reports cost as a batch job?',
        options: [
          { text: '$360. Batch only changes when it runs.', why: 'A batch job is billed at a lower price, about half of the live one.' },
          { text: '$180. Batch is about half price.', why: 'Right: the same tokens at about 50% less.' },
          { text: '$36. Batch is one tenth of the price.', why: 'The discount is about half, not 90%.' },
        ],
        answer: 1,
        reveal: 'One report live: 4,000 × $2.50 / 1M = $0.010 in plus 800 × $10 / 1M = $0.008 out = **1.8 ¢**, so 20,000 cost **$360**. As a batch: 0.9 ¢ each, **$180**. On a month-end day that takes the whole bill from $835 to $655.',
      },
      {
        id: 'batch-true-false', kind: 'check', after: 'technical', title: 'True or false: batch work',
        items: [
          { text: 'Batch results come back within a second.', ok: false, why: 'They come back within a window, with a target of about 24 hours. That is why only work that can wait belongs there.' },
          { text: 'A separate batch quota means a huge job cannot starve live chat.', ok: true, why: 'Batch has its own quota, so online workloads are not disturbed.' },
          { text: 'Running jobs at 3 a.m. on the live endpoint gets the batch discount.', ok: false, why: 'The clock does not discount. The batch deployment does.' },
          { text: 'Reports that nobody reads before morning are good batch work.', ok: true, why: 'Nobody is waiting, so the longer window costs you nothing.' },
        ],
      },
      {
        id: 'what-if-month-end', kind: 'whatif', after: 'scenario', title: 'What happens to a $835 month-end day if…',
        intro: 'The month-end scenario of the live bill: 20,000 reports plus normal traffic. Pick a change.',
        unit: '$/day',
        base: { label: 'Today', value: 835 },
        cases: [
          { label: 'Batch the reports', value: 655, note: 'Reports go from $360 to $180: −$180 a day, −22%, no quality loss.' },
          { label: 'Batch + prompt caching', value: 513, note: 'Caching bills the repeated prompt at 10% for every app: −39%, answers unchanged.' },
          { label: 'Batch + cap + router', value: 274, note: '−67%, but quality drops to 98% because the router sends easy requests to the small model.' },
          { label: 'Run the reports at 3 a.m. live', value: 835, note: 'No change. Off-peak timing is not a discount; the batch API is.' },
        ],
      },
    ],
  },

  'distillation-and-small-models': {
    video: {
      src: '/ai/videos/aic-distillation-and-small-models.html', title: 'A small model that learned one job', seconds: 26,
      learn: ['A tuned small model takes ticket triage from $38 to $6.86 a day', 'A $1,500 build pays back in 48 days at 20,000 tickets a day', 'Below about 2,800 tickets a day it never pays back'],
    },
    problem: {
      problem: 'A narrow job that repeats all day runs on the biggest model, and the bill grows with every ticket.',
      solution: 'Let the large model teach a small one that job, then check the payback before you build.',
      pairs: [
        { icon: '🐘', pain: 'The large model labels 20,000 tickets a day', fix: 'A small model trained on its answers does the same job' },
        { icon: '📜', pain: 'A long prompt with examples on every call', fix: 'The tuned model learned them: 150 tokens in, not 600' },
        { icon: '🧮', pain: 'Nobody knows if the build is worth it', fix: 'Payback = build cost ÷ daily net saving' },
        { icon: '🎯', pain: 'The small model gets hard tickets wrong', fix: 'Test on unseen tickets and send unsure ones back to large' },
      ],
      tool: 'Payback calculator',
    },
    acts: [
      {
        id: 'payback-days', kind: 'predict', after: 'hero', title: 'When has the build paid for itself?',
        scenario: 'Brightdesk triage: **20,000 tickets a day**. Large model: **$0.0019** a ticket. Tuned small model: **$0.000093** a ticket plus **$5 a day** hosting. The build costs **$1,500**.',
        question: 'How long until the build has paid for itself?',
        options: [
          { text: 'About 2 days.', why: 'The saving is real, but it is about $31 a day, not $750.' },
          { text: 'About 48 days.', why: 'Right: $1,500 ÷ $31.14 a day.' },
          { text: 'It never pays back.', why: 'At 20,000 tickets a day the saving is well above the hosting cost.' },
        ],
        answer: 1,
        reveal: 'Saving per ticket: $0.0019 − $0.000093 = $0.001807. × 20,000 = $36.14 a day, minus $5 hosting = **$31.14**. $1,500 ÷ $31.14 = **48 days**. At 2,500 tickets a day the saving is $4.52, below the $5 hosting: it **never** pays back.',
      },
      {
        id: 'distill-true-false', kind: 'check', after: 'technical', title: 'True or false: distillation',
        items: [
          { text: 'The student model learns from the teacher’s answers.', ok: true, why: 'The large model labels real examples, and the small model is trained on those labels.' },
          { text: 'If the large model is right 97% of the time, the tuned small one is too.', ok: false, why: 'Only a held-out test on unseen tickets tells you. The student can copy the examples and still miss new cases.' },
          { text: 'Distillation pays back at any volume.', ok: false, why: 'The build and the hosting are fixed costs. Below about 2,800 tickets a day the saving does not cover them.' },
          { text: 'A tuned model can use a much shorter prompt, which adds to the saving.', ok: true, why: 'It learned the examples, so the prompt drops from 600 to 150 tokens.' },
        ],
      },
      {
        id: 'what-if-net-month', kind: 'whatif', after: 'scenario', title: 'What happens to the monthly saving if…',
        intro: 'Ticket triage at 20,000 a day nets $31.14 a day after hosting. Pick a change and see the net saving a month.',
        unit: 'net saving a month',
        base: { label: 'Today (20,000 a day)', value: 934 },
        cases: [
          { label: 'Volume drops to 10,000 a day', value: 392, note: '$18.07 saved − $5 hosting = $13.07 a day. Payback stretches from 48 to 115 days.' },
          { label: 'Volume drops to 5,000 a day', value: 121, note: '$9.04 − $5 = $4.04 a day. The build needs 372 days to pay back.' },
          { label: 'Hosting costs $15 a day', value: 634, note: '$36.14 − $15 = $21.14 a day. Payback is 71 days.' },
          { label: 'Send 25% of tickets back to large', value: 649, note: 'Quality rises to 97%, the saving is $21.64 a day, and payback is 69 days.' },
        ],
      },
    ],
  },
};
