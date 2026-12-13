/** Learn-by-doing cards, Problem → Solution and video for Module 4: agents without runaway bills (same shape as activities.ts). */
import type { LessonActs } from '../activities';

export const AIC_M4_ACTS: Record<string, LessonActs> = {
  'why-agents-cost-more': {
    video: {
      src: '/ai/videos/aic-why-agents-cost-more.html', title: 'Every agent step resends its past', seconds: 25,
      learn: ['Each step resends the prefix plus everything gathered so far', '10 steps send 69,000 tokens, 20 steps send 258,000', 'Caching takes a 20-step run from $0.705 to $0.176'],
    },
    problem: {
      problem: 'The agent works, and each step looks cheap, but a long run costs far more than its steps added up.',
      solution: 'Treat every step as a full call that resends its past, then shrink the past and cache the repeat.',
      pairs: [
        { icon: '📈', pain: 'Doubling the steps made the run cost 3.5× more', fix: 'Input grows with steps squared: 10 steps send 69,000 tokens, 20 send 258,000' },
        { icon: '📚', pain: 'Raw tool results stay in the context for good', fix: 'Keep a short note: it is resent on every later step' },
        { icon: '📌', pain: 'The same prefix is paid at full price every step', fix: 'Prompt caching bills the repeat at 10%' },
        { icon: '🧮', pain: 'Nobody knows what a step costs', fix: 'Chart tokens sent against step number from the usage block' },
      ],
      tool: 'Agent loop meter',
    },
    acts: [
      {
        id: 'steps-twice', kind: 'predict', after: 'hero', title: 'How many tokens for twice the steps?',
        scenario: 'A research agent sends **69,000 input tokens** in a 10-step run (1,500-token prefix, 1,200 new tokens a step).',
        question: 'About how many does a 20-step run send?',
        options: [
          { text: 'About 138,000, twice as many.', why: 'That is the linear guess. It forgets that later steps also resend the notes of every step before them.' },
          { text: 'About 258,000, nearly four times as many.', why: 'Right: 20 × 1,500 + 1,200 × 190 = 258,000, which is 3.7× the 10-step run.' },
          { text: 'About 690,000, ten times as many.', why: 'Too steep. The growth is quadratic in steps, not tenfold for a doubling.' },
        ],
        answer: 1,
        reveal: 'Step k sends 1,500 + 1,200 × k tokens. Ten steps add up to **69,000**, twenty steps to **258,000** (3.7×). At $2.50 per 1M plus 300 written tokens a step, that is **$0.2025** against **$0.705** a run.',
      },
      {
        id: 'agent-true-false', kind: 'check', after: 'technical', title: 'True or false: what an agent resends',
        items: [
          { text: 'A model call remembers the earlier steps, so only the new step is sent.', ok: false, why: 'Model calls are stateless. The agent sends the earlier steps again every time.' },
          { text: 'Prompt caching can bill the repeated part of each step at a fraction of the input price.', ok: true, why: 'The repeated start of the prompt is cached, so it costs about 10% in this course.' },
          { text: 'Caching stops the context from growing.', ok: false, why: 'It lowers the price of the repeat. Each step still sends more tokens than the one before.' },
          { text: 'Replacing a raw tool result with a short note lowers the cost of every later step.', ok: true, why: 'The note is resent instead of the page, so each later step is smaller.' },
        ],
      },
      {
        id: 'agent-what-if', kind: 'whatif', after: 'scenario', title: 'What happens to a $212 day if…',
        intro: '300 runs a day, 20 steps each, 1,500-token prefix, 1,200 new tokens a step on the large model. Pick a change.',
        unit: '$/day',
        base: { label: '20 steps today', value: 211.5 },
        cases: [
          { label: 'Cap the run at 10 steps', value: 60.75, note: '69,000 tokens instead of 258,000: $0.2025 a run.' },
          { label: 'Cache the repeated prefix', value: 52.74, note: '235,200 of the 258,000 tokens are billed at 10%: $0.1758 a run.' },
          { label: 'Keep a note of 600 tokens a step, not 1,200', value: 126, note: '144,000 tokens sent: $0.42 a run. Smaller notes flatten the climb.' },
          { label: 'Let it run 40 steps', value: 783, note: '996,000 tokens sent: $2.61 a run. The bill grows faster than the steps.' },
        ],
      },
    ],
  },
  'runaway-loops-and-state-hygiene': {
    video: {
      src: '/ai/videos/aic-runaway-loops-and-state-hygiene.html', title: 'Stop the loop, trim the state', seconds: 25,
      learn: ['A 60-step loop costs $5.15 a run and $1,544 a day', 'A budget of 10 steps or $0.50 stops it at $0.26', 'Caching and pruning take the whole day to $278'],
    },
    problem: {
      problem: 'One agent looped for 60 steps on a single question, resending a bigger context every time, and nothing stopped it.',
      solution: 'Give every run a step cap and a dollar budget, detect repeats, and prune what you resend.',
      pairs: [
        { icon: '🌀', pain: 'The agent searches, rereads and searches again', fix: 'A step cap and loop detection stop the same call repeated' },
        { icon: '💸', pain: 'A few very large steps cost most of the run', fix: 'A dollar budget of $0.50 a run measures what steps really cost' },
        { icon: '📚', pain: 'Every raw page stays in the context', fix: 'Prune: replace used tool results with a short note' },
        { icon: '🚨', pain: 'Nobody knew until the invoice', fix: 'Log each stop and alert on the first one' },
      ],
      tool: 'Live AI bill',
    },
    acts: [
      {
        id: 'cap-only', kind: 'predict', after: 'hero', title: 'How much does a step cap save?',
        scenario: 'The runaway day costs **$1,999**. The research agent loops for 60 steps on 300 runs. You switch on only the **agent budget** (10 steps or $0.50).',
        question: 'What happens to the day?',
        options: [
          { text: 'It falls by about 25%.', why: 'Too small. The agent is 77% of the day, and the cap stops most of its steps.' },
          { text: 'It falls by about 73%, to $532.', why: 'Right: a run drops from $5.15 to $0.258, so the agent is $77 instead of $1,544.' },
          { text: 'It barely moves.', why: 'The loop is the biggest line, so stopping it moves the day a lot.' },
        ],
        answer: 1,
        reveal: 'The late steps carry the biggest context. A cap at 10 steps costs **$0.258** a run, so the agent line goes from **$1,544** to **$77** and the day from **$1,999** to **$532**. Chat ($320) is now the biggest line.',
      },
      {
        id: 'loops-true-false', kind: 'check', after: 'technical', title: 'True or false: guarding an agent',
        items: [
          { text: 'A step cap is enough, because every step costs the same.', ok: false, why: 'Late steps carry a bigger context, so they cost more, and some tools return large results. A dollar budget measures that.' },
          { text: 'Loop detection looks for the same tool called with the same arguments.', ok: true, why: 'A repeat is a strong sign the agent is stuck.' },
          { text: 'When the budget is hit, the agent should return what it found and say it stopped early.', ok: true, why: 'A partial answer is useful and honest.' },
          { text: 'It is safest to keep every raw tool result in the context.', ok: false, why: 'They are resent on every later step and make each one more expensive.' },
        ],
      },
      {
        id: 'loops-what-if', kind: 'whatif', after: 'scenario', title: 'What happens to a $1,999 day if…',
        intro: 'The runaway scenario in the live bill: 300 research runs, 60 steps each. Pick a change.',
        unit: '$/day',
        base: { label: 'Runaway today', value: 1999 },
        cases: [
          { label: 'Only trim tool results', value: 712, note: 'Run $1.249: pruning flattens the climb, but the agent still loops 60 steps.' },
          { label: 'Only prompt caching', value: 738, note: 'Run $1.290: cheaper repeats, but 60 steps are still 60 steps.' },
          { label: 'Only the step cap and budget', value: 532, note: 'Run $0.258: the loop is the biggest cost, so it is the biggest fix.' },
          { label: 'Cap + caching + trim', value: 278, note: 'Run $0.147, quality 99%: stop the loop, then make each step smaller.' },
        ],
      },
    ],
  },
  'planning-parallel-tools-and-speed': {
    video: {
      src: '/ai/videos/aic-planning-parallel-tools-and-speed.html', title: 'Fewer round trips, faster and cheaper', seconds: 25,
      learn: ['Every tool call in a loop is a full model call and a wait', 'A plan and parallel tools take 7 calls to 2 and 27 s to 9 s', 'The run goes from $0.1103 to $0.0325'],
    },
    problem: {
      problem: 'The agent does six lookups one at a time, so it makes seven model calls and keeps the user waiting 27 seconds.',
      solution: 'Plan once, run the independent lookups together, and keep a loop only where a step needs the last result.',
      pairs: [
        { icon: '🐢', pain: 'One tool per model call', fix: 'Independent tools go out in one parallel round' },
        { icon: '🔁', pain: 'Every call resends the whole history', fix: 'A plan makes 2 calls instead of 7' },
        { icon: '⏱', pain: '27 seconds to answer', fix: 'Plan + parallel: 9 seconds' },
        { icon: '🧭', pain: 'A fixed plan can go wrong when a step surprises it', fix: 'Re-plan on failure; keep a loop for dependent steps' },
      ],
      tool: 'Plan and parallel meter',
    },
    acts: [
      {
        id: 'plan-or-parallel', kind: 'predict', after: 'hero', title: 'Which saves more money?',
        scenario: 'A brief needs **6 lookups**, 4 of them independent. One at a time it makes 7 model calls and costs **$0.1103**.',
        question: 'Which change saves more money per run?',
        options: [
          { text: 'Running the 4 independent tools in parallel.', why: 'It saves time and calls (7 to 4, $0.054), but a plan cuts further.' },
          { text: 'Writing a plan once and running the tools in code.', why: 'Right: 2 model calls and $0.0325 a run. Parallel tools then cut the time.' },
          { text: 'Both save exactly the same.', why: 'The call counts differ: 4 against 2.' },
        ],
        answer: 1,
        reveal: 'Cost follows the number of model calls, since each resends the context. **7 calls = $0.1103**, parallel **4 calls = $0.054**, plan **2 calls = $0.0325**. Parallel tools shine on time: **27 s → 15 s**, plan + parallel **9 s**.',
      },
      {
        id: 'plan-true-false', kind: 'check', after: 'technical', title: 'True or false: plans and parallel tools',
        items: [
          { text: 'Tools that don’t need each other’s results can run in parallel.', ok: true, why: 'You then wait only for the slowest one.' },
          { text: 'A plan written up front is always better than a reactive loop.', ok: false, why: 'When the next step depends on what the last one found, a loop or a re-plan is needed.' },
          { text: 'Fewer model calls means fewer resends of the context.', ok: true, why: 'Each call resends the prefix and everything gathered so far.' },
          { text: 'Parallel tools reduce the number of tools the task needs.', ok: false, why: 'The same tools run. You save round trips and waiting, not tools.' },
        ],
      },
      {
        id: 'plan-what-if', kind: 'whatif', after: 'scenario', title: 'What happens to a $33 day if…',
        intro: '300 briefs a day, 6 lookups each, 4 independent, step by step on the large model. Pick a change.',
        unit: '$/day',
        base: { label: 'One tool at a time', value: 33.08 },
        cases: [
          { label: 'Run the 4 independent tools in parallel', value: 16.2, note: '4 calls, 15 seconds. Saves time and about half the cost.' },
          { label: 'Plan once', value: 9.75, note: '2 calls, 12 seconds, $0.0325 a run.' },
          { label: 'Plan once and run in parallel', value: 9.75, note: 'Same cost as the plan, but 9 seconds instead of 12.' },
          { label: 'The task grows to 12 lookups, step by step', value: 96.53, note: '13 calls, 51 seconds, $0.3218 a run: twice the lookups, 2.9× the cost.' },
        ],
      },
    ],
  },
  'capstone-rescue-a-research-agent': {
    video: {
      src: '/ai/videos/aic-capstone-rescue-a-research-agent.html', title: 'Rescue a runaway agent: $1,999 to $120', seconds: 25,
      learn: ['Find the agent: $1,544 of a $1,999 day', 'Stop the loop first: $532', 'Cache, prune and route: $120 a day, −94%'],
    },
    problem: {
      problem: 'The AI bill hit $1,999 in one day, and the research agent made $1,544 of it.',
      solution: 'Find the spend, stop the loop with a budget, then cache, prune and route, checking quality at the end.',
      pairs: [
        { icon: '🔎', pain: 'One big number and no owner', fix: 'Tag calls and read cost per run: $5.15 a run is the agent' },
        { icon: '🛑', pain: 'The agent loops for 60 steps', fix: 'A budget of 10 steps or $0.50 takes the day to $532' },
        { icon: '✂️', pain: 'Every step resends too much', fix: 'Cache the prefix and prune tool results: $278' },
        { icon: '🔀', pain: 'Simple tool steps run on the pricey model', fix: 'Route them to the small model: $120, quality 97.5%' },
      ],
      tool: 'Live AI bill',
    },
    acts: [
      {
        id: 'first-fix', kind: 'predict', after: 'hero', title: 'Which fix goes first?',
        scenario: 'The runaway day costs **$1,999**. You have four levers: **budget**, **prompt caching**, **trim context** and the **model router**. You can switch on only one.',
        question: 'Which one cuts the day the most?',
        options: [
          { text: 'The model router: send easy steps to the small model.', why: 'It takes the day to $867, but the loop still runs 60 steps.' },
          { text: 'The agent budget: stop at 10 steps or $0.50.', why: 'Right: $1,999 to $532. It removes the loop that multiplies everything else.' },
          { text: 'Prompt caching: bill the repeats at 10%.', why: 'It takes the day to $738. Good, but 60 steps are still 60 steps.' },
        ],
        answer: 1,
        reveal: 'Alone: budget **$532**, router **$867**, caching **$738**, trim **$712**. Stack them in order and the day goes **$1,999 → $532 → $397 → $278 → $120**.',
      },
      {
        id: 'rescue-true-false', kind: 'check', after: 'technical', title: 'True or false: the rescue',
        items: [
          { text: 'Stopping the loop comes before shrinking each step.', ok: true, why: 'The loop multiplies every other cost, and the budget costs no quality.' },
          { text: 'After the cap, the research agent is still the biggest line.', ok: false, why: 'The agent is $77 of $532. Chat is $320, so you look at chat next.' },
          { text: 'You can route to the small model without checking quality.', ok: false, why: 'Routing and pruning can cost quality. Run the eval set after each change.' },
          { text: 'All four fixes together save about 94% of the day.', ok: true, why: '($1,999 − $120) ÷ $1,999 ≈ 94%.' },
        ],
      },
      {
        id: 'rescue-what-if', kind: 'whatif', after: 'scenario', title: 'What happens to a $1,999 day if…',
        intro: 'The runaway scenario in the live bill. Pick a set of levers.',
        unit: '$/day',
        base: { label: 'Runaway today', value: 1999 },
        cases: [
          { label: 'Budget only', value: 532, note: 'Run $0.258. Saves 73% and costs no quality.' },
          { label: 'Budget + prompt caching', value: 397, note: 'Run $0.153. Saves 80%, still no quality cost.' },
          { label: 'Budget + caching + trim + router', value: 120, note: 'Run $0.060. Saves 94%, quality about 97.5%.' },
          { label: 'Those four + cap output', value: 94.86, note: 'Run $0.047. Saves 95%, quality about 97%.' },
        ],
      },
    ],
  },
};
