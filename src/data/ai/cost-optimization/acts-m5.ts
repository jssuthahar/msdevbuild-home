/** Learn-by-doing cards, Problem → Solution and video for Module 5: AI FinOps and interviews (same shape as activities.ts). */
import type { LessonActs } from '../activities';

export const AIC_M5_ACTS: Record<string, LessonActs> = {
  'budgets-alerts-and-chargeback': {
    video: {
      src: '/ai/videos/aic-budgets-alerts-and-chargeback.html', title: 'The alert that came two days late', seconds: 25,
      learn: ['A forecast alert fires on day 12; the 100% alert on day 14', 'A budget only notifies: cap the agent in the gateway', 'Showback shows the bill, chargeback sends it, both need tags'],
    },
    problem: {
      problem: 'One AI invoice for four teams, one alert at 100%, and nobody hears about a looping agent until the money is gone.',
      solution: 'Tag every call, give each team a budget, alert on the forecast, cap the agent, and show each team its unit cost.',
      pairs: [
        { icon: '🧾', pain: 'One invoice, four teams, nobody owns the number', fix: 'Tag calls by team, then showback or chargeback by tag' },
        { icon: '🔔', pain: 'The only alert fires at 100%, two days after the loop began', fix: 'A forecast alert fires on day 12, at 54% spent' },
        { icon: '🛑', pain: 'The budget passed 100% and the spend carried on', fix: 'Budgets notify only: cap runs at 10 steps or $0.50 in the gateway' },
        { icon: '📈', pain: 'The total keeps rising and nobody knows if that is good', fix: 'Watch cost per chat, run and report next to the total' },
      ],
      tool: 'Budget board',
    },
    acts: [
      {
        id: 'research-day-12', kind: 'predict', after: 'hero', title: 'How much of the budget is gone on day 12?',
        scenario: 'Research has a **$4,000** monthly budget. Until day 11 the agent cost **$56.16 a day**. On day 12 it starts looping at **$1,544 a day**.',
        question: 'By the end of day 12, how much of the budget has been spent?',
        options: [
          { text: 'About 15%. Day 12 is early in the month.', why: 'That is where it stood on day 11 ($618). Day 12 adds a whole looping day.' },
          { text: 'About 54%. One looping day adds $1,544.', why: 'Right: $618 + $1,544 = $2,162.' },
          { text: 'About 100%. The loop eats the whole budget at once.', why: 'It takes until day 14 to pass 100%. One looping day is not enough.' },
        ],
        answer: 1,
        reveal: 'Day 11: 11 × $56.16 = **$618** (15%). Day 12: + $1,544 = **$2,162** (54%). Day 13: **$3,706** (93%). Day 14: **$5,250** (131%). The pace on day 12 says **$5,404** for the month, so a forecast alert fires two days before the 100% alert.',
      },
      {
        id: 'budgets-true-false', kind: 'check', after: 'technical', title: 'True or false: budgets and chargeback',
        items: [
          { text: 'A budget stops spending when it reaches 100%.', ok: false, why: 'It notifies. Resources aren’t affected and spending isn’t stopped, so add a cap in the gateway.' },
          { text: 'A forecast alert can fire while only 54% of the budget is spent.', ok: true, why: 'It looks at the pace: $2,162 in 12 days projects to $5,404 for the month.' },
          { text: 'Chargeback works fine when calls carry no team tag.', ok: false, why: 'Untagged spend has no owner. It stays in one unallocated pool.' },
          { text: 'Showback moves each team’s cost to its own cost center.', ok: false, why: 'That is chargeback. Showback only reports the cost.' },
        ],
      },
      {
        id: 'what-if-stop-day', kind: 'whatif', after: 'scenario', title: 'What does Research cost for the month if…',
        intro: 'The loop starts on day 12 at $1,544 a day. If nobody acts, the month ends at $29,954 on a $4,000 budget. Pick when someone stops it.',
        unit: '$/month',
        base: { label: 'Nobody acts', value: 29954 },
        cases: [
          { label: 'Stopped after the forecast alert (day 12)', value: 3173, note: '29 normal days × $56.16 plus one looping day of $1,544. Under budget.' },
          { label: 'Stopped after the 80% alert (day 13)', value: 4660, note: 'Two looping days: $3,088, plus 28 normal days. 16% over budget.' },
          { label: 'Stopped after the 100% alert (day 14)', value: 6148, note: 'Three looping days: $4,632, plus 27 normal days. 54% over budget.' },
          { label: 'Agent cap of 10 steps from day 12', value: 2088, note: 'A capped run costs $0.258, so $77.40 a day for 19 days plus $618 before it.' },
        ],
      },
    ],
  },
  'interview-cost-efficient-ai-platform': {
    video: {
      src: '/ai/videos/aic-interview-cost-efficient-ai-platform.html', title: 'Five steps to a $69 day', seconds: 25,
      learn: ['Requirements and a token estimate come first: $511 a day', 'Gateway, caches, router and batch take it to $69', 'Say the trade-off of every lever out loud'],
    },
    problem: {
      problem: 'The interview question is open: “design an AI platform on a budget”. Where do you start, and what do you say about quality?',
      solution: 'Five steps: requirements, estimate, design, numbers, trade-offs. Re-price the bill after each lever.',
      pairs: [
        { icon: '📝', pain: 'You start drawing boxes before you know the size', fix: 'Ask for volumes, budget, latency and eval score first' },
        { icon: '🧮', pain: 'No number until the end', fix: 'Estimate tokens × price: $320 + $99 + $56 + $36 = $511 a day' },
        { icon: '🚪', pain: 'Levers scattered across every app', fix: 'One gateway for tags, caches, router and agent caps' },
        { icon: '⚖️', pain: 'Cheaper sounds free', fix: 'Name the cost in quality: the router drops the eval 100% → 96.5%' },
      ],
      tool: 'Live AI bill',
    },
    acts: [
      {
        id: 'biggest-lever', kind: 'predict', after: 'hero', title: 'Which lever saves the most on its own?',
        scenario: 'Brightdesk launches at **$511 a day** with every lever off. You can switch on **one** of these first.',
        question: 'Which lever gives the lowest daily bill by itself?',
        options: [
          { text: 'Prompt caching', why: 'It helps: $387 a day. Only the repeated 2,000-token prefix gets cheaper.' },
          { text: 'Semantic cache', why: 'It helps less than you’d think: $416 a day, because only 25% of chats repeat.' },
          { text: 'The model router', why: 'Right: $209 a day. 70% of chats are easy and the small model costs about 1/17 of the large one.' },
        ],
        answer: 2,
        reveal: 'On its own: prompt cache **$387**, semantic cache **$416**, trim **$384**, output cap **$451**, batch **$493**, router **$209**. The router saves $302 a day but costs 1.5 points of eval score, which is why you test it before you ship it.',
      },
      {
        id: 'interview-true-false', kind: 'check', after: 'technical', title: 'True or false: the interview answer',
        items: [
          { text: 'Start by choosing the model, then work out the requirements.', ok: false, why: 'Requirements and an estimate come first. They tell you how much saving you need.' },
          { text: '20,000 chats at 4,600 tokens in and 450 out cost about $320 a day.', ok: true, why: '$0.016 a chat × 20,000 = $320.' },
          { text: 'The router is the biggest single lever on this bill.', ok: true, why: 'It takes $511 to $209 by itself.' },
          { text: 'With every lever on there is no trade-off to mention.', ok: false, why: 'The eval score drops from 100% to 96.5%, and caches can go stale. Say it and say how you test it.' },
        ],
      },
      {
        id: 'what-if-levers', kind: 'whatif', after: 'scenario', title: 'What does the bill fall to if…',
        intro: 'Brightdesk launches at $511 a day against a budget of about $100 a day. Add the levers in interview order.',
        unit: '$/day',
        base: { label: 'Launch, all levers off', value: 511 },
        cases: [
          { label: 'Gateway and prompt caching', value: 387, note: 'The 2,000-token prefix bills at 10%. The gateway itself changes nothing yet, but it tags every call.' },
          { label: 'Plus semantic cache and trimming', value: 224, note: '25% of chats never reach the model, and history and chunks are shorter. Eval 98.5%.' },
          { label: 'Plus output cap and router', value: 78, note: 'Under $100 a day. Chat latency 1.5 s. Eval 96.5%, the price of the router.' },
          { label: 'Plus batch for nightly reports', value: 69, note: '$2,065 a month, $935 under budget. Reports wait for the morning.' },
        ],
      },
    ],
  },
};
