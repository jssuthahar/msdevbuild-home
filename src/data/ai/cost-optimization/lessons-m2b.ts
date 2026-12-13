/** AIC-101 Module 2 part 2: output control, batch and off-peak work, distillation and small models. Same shape as lessons.ts (AIC_BASICS); written by ai-lesson-agent. */
import type { DesignOption } from '../../system-design/mobile/types';
import type { AicLesson } from './lessons';

const D = {
  structured: { label: 'Structured outputs in Microsoft Foundry', href: 'https://learn.microsoft.com/azure/foundry/openai/how-to/structured-outputs' },
  reasoning: { label: 'Reasoning models: control costs and token caps', href: 'https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning' },
  billing: { label: 'Billing concepts for Microsoft Foundry', href: 'https://learn.microsoft.com/azure/foundry/concepts/billing-concepts' },
  estimate: { label: 'Estimate costs for Microsoft Foundry', href: 'https://learn.microsoft.com/azure/foundry/how-to/estimate-costs' },
  batch: { label: 'Batch inference with Azure OpenAI (50% less than global standard)', href: 'https://learn.microsoft.com/azure/foundry/openai/how-to/batch' },
  deploy: { label: 'Deployment types in Microsoft Foundry Models', href: 'https://learn.microsoft.com/azure/foundry/foundry-models/concepts/deployment-types' },
  finetune: { label: 'Fine-tune a model with supervised fine-tuning', href: 'https://learn.microsoft.com/azure/foundry/openai/how-to/fine-tuning' },
  startups: { label: 'Optimize cost for AI workloads on Azure', href: 'https://learn.microsoft.com/startups/build/ai/ai-cost-optimization' },
};

const opt = (name: string, how: string, pros: string, cons: string, when: string, verdict: DesignOption['verdict'], feedback: string): DesignOption => ({ name, how, pros, cons, when, verdict, feedback });

export const AIC_M2B: AicLesson[] = [
  /* ------------------------------------------------------------------ Output control */
  {
    slug: 'output-control', title: 'Output control', seoTitle: 'Control LLM Output Tokens to Cut Cost',
    description: 'Cut the most expensive meter on your AI bill: set max tokens, ask for concise formats, add stop sequences and use structured output to keep answers short.',
    minutes: 9,
    answer: '**Output control** keeps every answer as short as the job needs: a **max tokens** cap, a **concise format**, **stop sequences** and **structured output**. Output costs about 4× input, so a 700-token answer cut to 200 takes a $215 day to $115.',
    learn: ['Output is the expensive meter', 'Four controls: cap, shape, stop, schema', 'A cap cuts; it does not shorten', 'A cap also covers thinking tokens'],
    tabs: ['calc'],
    live: 'calc',
    lab: {
      tool: 'calc',
      intro: 'Brightdesk ticket summaries: 1,500 tokens in, 700 out on the large model, 20,000 tickets a day ($215). Shorten the answer until every goal ticks.',
      calc: { model: 'large', inT: 1500, cachedT: 0, outT: 700, thinkT: 0, perDay: 20000 },
      goals: [
        { text: 'Make output less than 45% of the cost of one call.', hint: 'Output is 65% of this call. Bring the output slider down to 300 tokens or fewer.', checks: [{ key: 'outShare', op: '<', value: 0.45 }] },
        { text: 'Run the 20,000 summaries a day for under $120 a day on the large model.', hint: 'A short JSON answer is about 200 tokens: 1,500 in and 200 out cost $115 a day.', checks: [{ key: 'model', op: '==', value: 'large' }, { key: 'perDay', op: '>=', value: 20000 }, { key: 'day', op: '<', value: 120 }] },
        { text: 'Switch to the reasoning model, let it think 500 tokens, and keep one call under 1 cent.', hint: 'Thinking is billed as output. Keep the visible answer at 300 tokens or fewer, and remember a cap has to cover both.', checks: [{ key: 'model', op: '==', value: 'reason' }, { key: 'thinkT', op: '>=', value: 500 }, { key: 'perCall', op: '<', value: 0.01 }] },
      ],
    },
    visual: { scene: 'output-control', caption: 'The chatty answer is cut by a cap and a JSON shape from 700 tokens to 200, and the day falls from $215 to $115.' },
    scene: { id: 'sd-aic-m2b/aic-output-control', caption: 'Same facts, fewer words: the answer shrinks and the day gets cheaper.' },
    calc: { model: 'large', inT: 1500, cachedT: 0, outT: 700, thinkT: 0, perDay: 20000 },
    story: 'Brightdesk’s ticket summaries came back 700 tokens long: a greeting, the ticket retold, then the summary.',
    why: 'Nobody told the model how short to be.',
    eli10: 'Ask a friend the time. One says “3:15.” Another tells you about their watch. You pay by the word.',
    explain: ['**Cap it:** max tokens (`max_completion_tokens`) stops generation at a limit. It cuts the answer, it does not shorten it, so set it above what the task needs.', '**Shape it:** ask for a format (“two sentences”, “JSON with issue and priority”). A schema leaves no room for greetings.', '**Stop it:** a stop sequence ends the answer at a marker such as `###`, so nothing extra is written.'],
    table: { head: ['Control', 'What it does', 'Watch out for'], rows: [['Max tokens', 'Hard limit on output (and thinking) tokens', 'Cuts mid-sentence; check the finish reason “length”'], ['Concise instruction', '“Two sentences, no preamble”', 'A request, not a guarantee'], ['Stop sequence', 'Ends the answer at a marker like ###', 'The model must really write the marker'], ['Structured output', 'JSON that follows your schema', 'A cap lower than the JSON breaks it']] },
    realWorld: 'Ticket summaries, 20,000 a day, large model. Before: 1,500 in + 700 out = 1.075 ¢, $215 a day, output 65% of the cost. After: JSON with issue and priority, 200 out, cap 300 = 0.575 ¢, $115 a day. Saved $100 a day, $3,000 a month.',
    tip: 'In the calculator, move only the output slider from 700 to 200 and watch the day fall to $115. Then pick the reasoning model and add 500 thinking tokens: a cap has to cover those too.',
    rule: 'Output is the expensive meter: shape it, cap it, stop it, and leave room for thinking.',
    quiz: [
      { q: 'A summary drops from 700 to 200 output tokens on the large model ($10 per 1M). What is saved per call?', options: ['$0.0005', '$0.005', '$0.05', '$0.0125'], answer: 1, why: '500 tokens × $10 / 1M = $0.005 per call, and about $100 a day at 20,000 calls.' },
      { q: 'A response ends with finish reason “length”. What happened?', options: ['The model finished normally', 'The prompt was too long', 'The max-token cap cut the answer off', 'The cache missed'], answer: 2, why: '“length” means generation hit the token limit before the model was done, so the answer is incomplete.' },
      { q: 'Which control makes the answer follow a JSON schema you define?', options: ['Structured output', 'A stop sequence', 'Prompt caching', 'Batch jobs'], answer: 0, why: 'Structured output makes the model follow your JSON Schema, so there is no room for greetings or sign-offs.' },
      { q: 'A reasoning model thinks for 500 tokens and you set max tokens to 300. What can happen?', options: ['You get 300 tokens of answer plus the thinking', 'Thinking is free, so the cap ignores it', 'The cap is ignored on reasoning models', 'The cap covers thinking too, so you can get no answer and still pay'], answer: 3, why: 'The limit covers reasoning and visible tokens together. The response can end incomplete before any answer is written, and you pay for the tokens used.' },
      { q: 'Why not set max tokens to 50 on every call to save the most?', options: ['Providers charge extra for low caps', 'Answers get cut off and JSON breaks, so you pay for a call that fails', 'Low caps raise the input price', 'It is not allowed'], answer: 1, why: 'A cap below the real answer length truncates it. A broken answer costs money and still needs a retry.' },
    ],
    faq: [
      { q: 'What is max tokens in an LLM API?', a: 'A limit on how many tokens the model may generate in one response. It caps cost and latency, but it only cuts the answer off. It does not make the model write a shorter answer, so pair it with an instruction or a schema.' },
      { q: 'How do I reduce output tokens without losing quality?', a: 'Say what shape you want (two sentences, a short JSON with named fields), use structured output where a program reads the answer, add a stop sequence, and set a cap a little above the longest good answer. Check a sample of answers after each change.' },
      { q: 'What is a stop sequence?', a: 'A string such as ### that ends generation as soon as the model writes it. It stops extra text after the real answer, so you do not pay for tokens you would throw away.' },
    ],
    interview: [
      { level: 'beginner', q: 'Why do shorter answers cut the bill so much?', a: 'Output tokens cost about 4× input tokens and the model writes them one at a time. In the ticket example 700 output tokens were 32% of the tokens but 65% of the cost, so cutting them to 200 saves $100 a day.' },
      { level: 'intermediate', q: 'You add max tokens 300 to a reasoning model and users report empty answers. Why?', a: 'The cap covers thinking tokens as well as the visible answer. With 500 thinking tokens the limit is reached before any answer is written, and the call is billed anyway. Raise the cap to leave room for thinking, check the response status for incomplete, and consider a lower reasoning effort.' },
    ],
    docs: [D.structured, D.reasoning, D.billing],
    picker: {
      question: 'Ticket summaries cost $215 a day and readers only need the issue and the priority. What do you change first?',
      recommended: 'Ask for a short JSON shape, then add a cap above it',
      options: [
        opt('Ask for a short JSON shape, then add a cap above it', 'A schema with issue and priority, max tokens 300 as a safety net.', 'About 200 tokens, nothing cut, $115 a day.', 'Needs a schema and a quick check of answers.', 'A program or a short UI reads the answer.', 'best', 'Right: the shape makes the answer short, and the cap only catches the rare runaway.'),
        opt('Move everything to the small model', 'Same long answers, cheaper tokens.', 'Big price cut.', 'The chatty answers stay, quality is untested.', 'After evals.', 'ok', 'It saves money, but you are paying small-model prices for text nobody needs.'),
        opt('Set max tokens to 100 everywhere', 'A hard limit well below the answer.', 'Cheapest on paper, $95 a day.', 'Answers are cut off and JSON breaks.', 'Never as the only fix.', 'bad', 'A cap cuts, it does not shorten. You pay for broken answers and retries.'),
      ],
    },
  },

  /* ------------------------------------------------------------------ Batch and off-peak work */
  {
    slug: 'batch-and-off-peak-work', title: 'Batch and off-peak work', seoTitle: 'LLM Batch API: Half-Price AI for Offline Jobs',
    description: 'Send the AI work nobody waits for through a batch API at about 50% off: nightly reports, backfills and evals. Learn what can wait and what cannot.',
    minutes: 9,
    answer: 'A **batch API** takes your jobs as one file, finishes them within a window such as 24 hours, and bills about **50% less**. Send work nobody waits for, like nightly reports, to batch, and keep live chat on the normal endpoint.',
    learn: ['Ask: is anyone waiting?', 'Batch: one file, ready by morning, 50% off', 'A separate quota keeps chat safe', 'Off-peak is not a discount'],
    tabs: ['bill'],
    live: 'bill',
    aic: ['month-end', 'normal'],
    levers: ['pcache', 'cap', 'route', 'batch'],
    lab: {
      tool: 'bill',
      intro: 'Month-end at Brightdesk: finance runs 20,000 reports on top of normal traffic, and the day costs $835. Switch levers until every goal ticks.',
      aic: ['month-end'],
      levers: ['pcache', 'cap', 'route', 'batch'],
      goals: [
        { text: 'Batch the reports and bring the month-end day under $700.', hint: 'Reports are the 📊 box, $360 a day. Switch on Batch jobs: they cost half.', checks: [{ key: 'lever_batch', op: '==', value: true }, { key: 'day', op: '<', value: 700 }] },
        { text: 'Save at least 35% and keep quality at 100%.', hint: 'Batch and Prompt caching change the price, not the answers. Cap and the router give up a little quality.', checks: [{ key: 'saved', op: '>=', value: 35 }, { key: 'quality', op: '>=', value: 100 }] },
        { text: 'Get the day under $300 with quality at 97% or better, batch on.', hint: 'Batch the reports, then add Cap output and Model router. The day falls to $274 at 98% quality.', checks: [{ key: 'lever_batch', op: '==', value: true }, { key: 'day', op: '<', value: 300 }, { key: 'quality', op: '>=', value: 97 }] },
      ],
    },
    visual: { scene: 'batch-off-peak', caption: 'Chat stays live at full price. The 20,000 reports wait in one file overnight and come back in the morning at half price.' },
    scene: { id: 'sd-aic-m2b/aic-batch-night', caption: 'Chat runs now. Reports wait for the night shift and cost half.' },
    story: 'Finance ran 20,000 month-end reports at 2 a.m. on the live endpoint. The night cost $360, and nobody opened them before 9.',
    why: 'Nobody asked which work could wait.',
    eli10: 'A courier brings your parcel in an hour for a lot. The post brings it tomorrow for half. If the party is not tonight, use the post.',
    explain: ['**What can wait:** reports, summaries of yesterday, bulk tagging, embeddings for a backlog, eval runs. If nobody watches a screen for it, it can wait.', '**How batch works:** requests go in one file, the provider runs them within a window (about 24 hours) and returns a results file, about 50% cheaper, with its own quota so live chat is not slowed.', '**Off-peak:** running at 3 a.m. on the normal endpoint only avoids busy hours. The discount comes from the batch API, not from the clock.'],
    table: { head: ['Work', 'Can it wait?', 'Where it runs'], rows: [['A chat reply a user is reading', 'No, a person is waiting', 'Normal endpoint'], ['Nightly report for finance', 'Yes, read at 9 a.m.', 'Batch'], ['Tag 200,000 old tickets', 'Yes', 'Batch'], ['Weekly eval run', 'Yes', 'Batch'], ['Agent step inside a live task', 'No', 'Normal endpoint']] },
    realWorld: 'Month-end: 20,000 reports × (4,000 in + 800 out) on the large model = 1.8 ¢ each = $360 a night. As a batch: 0.9 ¢ each = $180. The whole day falls from $835 to $655, 22% less, with identical answers.',
    tip: 'In the Simulation, stay on “Month-end reports” and switch on Batch jobs. Then pick “Normal day” (2,000 reports) and see why the same lever only saves $18 there.',
    rule: 'If nobody is waiting, batch it: half price, same answer.',
    quiz: [
      { q: 'A report costs 1.8 ¢ live (4,000 in, 800 out, large model). What do 20,000 reports cost in a batch at 50% off?', options: ['$360', '$180', '$90', '$36'], answer: 1, why: '20,000 × 0.9 ¢ = $180. Live they cost $360.' },
      { q: 'Which job should NOT go to a batch API?', options: ['Nightly summaries', 'A chat reply a user is waiting for', 'Weekly evals', 'Tagging old tickets'], answer: 1, why: 'Batch results arrive within a window, up to about 24 hours. A person waiting needs the answer now.' },
      { q: 'What does running a job at 3 a.m. on the normal endpoint do to the price?', options: ['Halves it', 'Doubles it', 'Nothing: the discount comes from the batch API, not the clock', 'Makes it free'], answer: 2, why: 'Off-peak timing can avoid rate limits, but the lower price belongs to the batch deployment.' },
      { q: 'Why does a batch job have its own quota?', options: ['It is slower', 'Quota is not used in batch', 'Batch jobs are free', 'A huge job cannot use up the quota live chat needs'], answer: 3, why: 'Separate enqueued-token quota keeps online workloads running while the batch works through its file.' },
      { q: 'A batch is not finished when the 24-hour window ends. What should your code expect?', options: ['The batch expires, so handle the unfinished requests and resubmit them', 'The price doubles', 'The results appear in the chat', 'The batch keeps running for free'], answer: 0, why: 'A batch that cannot complete in the window ends as expired. Collect the finished lines and send the rest again.' },
    ],
    faq: [
      { q: 'What is a batch API for LLMs?', a: 'An asynchronous endpoint where you upload many requests as one file, the provider processes them within a time window, and you download the results. It trades speed for a lower price and separate quota.' },
      { q: 'How much cheaper is batch inference?', a: 'Azure OpenAI global batch is about 50% less than global standard, with a 24-hour target turnaround. Check the current price for your model, because discounts and models change.' },
      { q: 'Is batch the same as off-peak pricing?', a: 'No. Running a request at night on the normal endpoint costs the same. A batch deployment is what gives the lower price, and it works at any hour because the answer is not needed at once.' },
    ],
    interview: [
      { level: 'beginner', q: 'Which of your AI workloads would you move to batch, and why?', a: 'Anything nobody waits for: nightly reports, backfills, bulk classification, eval runs. In the month-end example 20,000 reports cost $360 live and $180 as a batch, with the same answers.' },
      { level: 'intermediate', q: 'How do you design a batch pipeline so it does not lose work?', a: 'Give each request a custom id, write one request per line, submit the file, poll the status, and read the results and error files. Handle expired or failed lines by resubmitting only those, keep the file under the size limits, and leave live traffic on its own deployment.' },
    ],
    docs: [D.batch, D.deploy, D.estimate],
    picker: {
      question: 'Finance reports cost $360 a night on the live endpoint and are read at 9 a.m. What do you do?',
      recommended: 'Move them to a batch job',
      options: [
        opt('Move them to a batch job', 'Write the requests to one file, submit it at night, read results at 9.', 'Half price, same answers, own quota.', 'Results come back within a window, not at once.', 'Nobody waits for the output.', 'best', 'Right: $360 becomes $180 and live chat is untouched.'),
        opt('Move them to the small model', 'Cheaper tokens, same live endpoint.', 'Big price cut.', 'Report quality is untested.', 'After evals.', 'ok', 'It may work, but it is a quality decision. Batching the same model is free of that risk.'),
        opt('Run them at 3 a.m. on the live endpoint', 'Same endpoint, quieter hour.', 'Avoids busy hours.', 'The price does not change.', 'Only to dodge rate limits.', 'bad', 'The clock does not discount. The batch API does.'),
      ],
    },
  },

  /* ------------------------------------------------------------------ Distillation and small models */
  {
    slug: 'distillation-and-small-models', title: 'Distillation and small models', seoTitle: 'Model Distillation: Small Model, Big Savings',
    description: 'Teach a small model one narrow job with a large model’s answers, then work out when the build cost pays back and when it never does.',
    minutes: 10,
    answer: '**Distillation** trains a small model on a large model’s answers so it does one narrow task for a fraction of the price. It pays back only when the task is stable, the volume is high and a test proves the small model matches the large one.',
    learn: ['A teacher’s answers train a small student', 'Try a prompted small model first', 'Payback = build cost ÷ daily net saving', 'Below the break-even volume it never pays back'],
    tabs: ['cost'],
    live: 'distill-payback',
    livePreset: { calls: 20000, build: 1500, hosting: 5, acc: 96, esc: 0 },
    lab: {
      tool: 'distill-payback',
      preset: { calls: 5000, build: 1500, hosting: 5, acc: 96, esc: 0 },
      intro: 'A smaller Brightdesk team: 5,000 tickets a day, a $1,500 build, $5 a day hosting. Change the inputs until every goal ticks.',
      goals: [
        { text: 'Make it pay back in under 60 days.', hint: 'Payback is the build cost divided by the net saving a day. More tickets a day, or a cheaper build, shortens it.', checks: [{ key: 'payback', op: '<', value: 60 }] },
        { text: 'Match the large model on 97% or more, and still pay back within 90 days.', hint: 'The student alone matches on 96%. Send a share of unsure tickets back to the large model, then raise the volume.', checks: [{ key: 'match', op: '>=', value: 97 }, { key: 'payback', op: '<=', value: 90 }] },
        { text: 'Find a volume where it never pays back: make the net saving zero or negative.', hint: 'Hosting is a fixed $5 a day. Lower the tickets a day until the saving no longer covers it.', checks: [{ key: 'net', op: '<=', value: 0 }] },
      ],
    },
    visual: { scene: 'distill-student', caption: 'A large teacher labels 10,000 tickets for a small student. The $1,500 build turns a $38 day into $6.86 and pays back in 48 days.' },
    scene: { id: 'sd-aic-m2b/aic-distill-student', caption: 'The teacher writes the examples, the student learns one job, and the build pays back.' },
    story: 'Brightdesk triages 20,000 tickets a day on the large model for $38 a day. The answer is a label and a priority.',
    why: 'A narrow, repeated job does not need the biggest model.',
    eli10: 'A master chef teaches an apprentice one dish. The apprentice cooks it fast and cheap. Ask for a new dish and you still need the chef.',
    explain: ['**Distil:** the large model (teacher) labels thousands of real tickets, you check a sample, and a small model (student) is trained on them. A tuned model needs a short prompt with no examples.', '**Try first:** a small model with a good prompt costs nothing to build. Distil only when it is not accurate enough and the volume is high.', '**Pays back when:** build ÷ (tickets × saving per ticket − hosting) is short. Here $1,500 ÷ $31.14 a day = 48 days. Keep a held-out test, send unsure tickets back to the large model, and retrain when the task changes.'],
    table: { head: ['Option', 'Build cost', 'Per ticket', 'Use when'], rows: [['Large model, long prompt', 'None', '$0.0019', 'Low volume or a task still changing'], ['Small model, good prompt', 'Prompt work', '$0.000114', 'Try this first; if it matches, stop here'], ['Tuned small model', '$1,500 + $5 a day hosting', '$0.000093', 'Stable task, high volume, prompt alone is not enough']] },
    realWorld: 'Brightdesk triage, 20,000 a day. Large: 600 in + 40 out = $0.0019 a ticket, $38 a day. Tuned small: 150 in + 40 out = $0.000093, $1.86 a day, plus $5 hosting = $6.86. Net $31.14 a day, about $934 a month. The $1,500 build pays back in 48 days. Below about 2,800 tickets a day it never does.',
    tip: 'In the calculator, drag “Tickets a day” from 20,000 down to 2,500 and watch “Pays back in” turn to “never”. Then set “Unsure tickets sent back” to 25% to hold quality.',
    rule: 'Distil a stable, high-volume, narrow task, and prove it on tickets the student has never seen.',
    quiz: [
      { q: 'A large call costs $0.0019 and the tuned small call $0.000093. What is saved per call?', options: ['About $0.0018', '$0.018', '$0.00018', '$0.0009'], answer: 0, why: '$0.0019 − $0.000093 = $0.001807, about 0.18 ¢. At 20,000 a day that is $36.14, before hosting.' },
      { q: 'The build costs $1,500 and the net saving is $31.14 a day. How long to pay back?', options: ['About 5 days', 'About 48 days', 'About 480 days', 'About 15 days'], answer: 1, why: '$1,500 ÷ $31.14 ≈ 48 days.' },
      { q: 'What should you try before distilling a model?', options: ['Nothing: distil first', 'Fine-tune the large model', 'A small model with a good prompt and a few examples', 'Buy more quota'], answer: 2, why: 'A prompted small model costs no build. If it already matches the large model, you are done.' },
      { q: 'Which task suits distillation best?', options: ['Answering questions about a handbook that changes weekly', 'A one-off report', 'Open-ended research', 'Labelling 20,000 tickets a day into 12 stable categories'], answer: 3, why: 'It is narrow, stable and high volume. A changing handbook needs retrieval, not retraining.' },
      { q: 'Why keep a held-out test set?', options: ['To train a bigger student', 'To prove the student matches the teacher on tickets it has never seen', 'To lower hosting cost', 'To skip the evals'], answer: 1, why: 'Without it you only know the student copied the examples, not that it works on new tickets.' },
    ],
    faq: [
      { q: 'What is model distillation?', a: 'Training a small “student” model on the outputs of a large “teacher” model so the student can do one specific task nearly as well at a much lower cost per call.' },
      { q: 'Is a fine-tuned small model cheaper than a large model?', a: 'Per call, usually yes, because it is smaller and needs a shorter prompt. But you pay a build cost, tuned models often cost more per token than the base model, and a tuned deployment can carry a hosting charge, so check the real prices for your provider.' },
      { q: 'When does distillation not pay off?', a: 'At low volume, when the task changes often, when it needs fresh knowledge instead of a learned pattern, or when a prompted small model is already good enough. In those cases the build and hosting costs are not recovered.' },
    ],
    interview: [
      { level: 'intermediate', q: 'How do you decide whether to distil a model for a feature?', a: 'First try a small model with a good prompt. If it falls short, price the build, the per-call saving and the hosting, and compute payback and break-even volume. In the example $1,500 pays back in 48 days at 20,000 tickets a day and never below about 2,800. Check the task is stable and that a held-out test set shows the student matches the teacher.' },
      { level: 'advanced', q: 'The distilled model scores 96% against the teacher and the product needs 97%. What do you do?', a: 'Send low-confidence tickets back to the large model. A quarter escalated gives about 97% (0.75 × 96 + 0.25 × 100), at the price of paying the large model for those tickets, which stretches the payback from 48 to about 69 days. Compare that with more training data or a better teacher prompt.' },
    ],
    docs: [D.finetune, D.billing, D.estimate],
    picker: {
      question: 'Ticket triage costs $38 a day on the large model at 20,000 tickets a day. What do you try first?',
      recommended: 'A small model with a good prompt, measured on test tickets',
      options: [
        opt('A small model with a good prompt, measured on test tickets', 'Write the prompt, add a few examples, score 500 held-out tickets against the large model.', 'No build cost, results in a day.', 'May fall short on hard tickets.', 'Always the first step.', 'best', 'Right: it is free to try, and it tells you how far a tuned model would have to go.'),
        opt('Distil a tuned small model now', 'Label 10,000 tickets with the large model and train.', 'Biggest saving per call.', '$1,500 build, hosting, and no proof it was needed.', 'After the prompted small model fails the test.', 'ok', 'It may pay back in 48 days, but you skipped the free option.'),
        opt('Fine-tune on the first 50 tickets', 'A tiny training set, quickly.', 'Cheap to start.', 'Too little data and no held-out test.', 'Never.', 'bad', 'A student trained on 50 tickets learns the sample, not the job.'),
      ],
    },
  },
];
