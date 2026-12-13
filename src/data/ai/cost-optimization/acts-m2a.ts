/**
 * Learn-by-doing cards, Problem → Solution and video for Module 2 part 1: prompt caching, exact and semantic caching,
 * context compression (same shape as activities.ts). Numbers match the live bill (CostSim) and the lessons.
 */
import type { LessonActs } from '../activities';

export const AIC_M2A_ACTS: Record<string, LessonActs> = {
  'prompt-caching': {
    video: {
      src: '/ai/videos/aic-prompt-caching.html', title: 'Stop paying full price for the same prompt', seconds: 25,
      learn: ['A 2,000-token system prompt sent 20,000 times a day is $100 at full price and $10 cached', 'One date on the first line breaks every cache hit', 'Chat goes from $320 to $230 a day, with identical answers'],
    },
    problem: {
      problem: 'Every call pays full price for the same 2,000-token system prompt, 20,000 times a day.',
      solution: 'Put the stable text first, so the repeated start is billed as cached input at about 10%.',
      pairs: [
        { icon: '🔁', pain: 'The same prompt start is sent 20,000 times a day', fix: 'Cached input bills the repeated start at about 10%' },
        { icon: '🕒', pain: 'Today’s date is on the first line, so no two prompts match', fix: 'Move anything that changes to the end of the prompt' },
        { icon: '📏', pain: 'A 600-token prompt never gets cached', fix: 'Caching needs at least 1,024 tokens with an identical start' },
        { icon: '🔍', pain: 'Nobody can tell whether the cache works', fix: 'Read cached_tokens in the usage of each response' },
      ],
      tool: 'Live AI bill',
    },
    acts: [
      {
        id: 'cache-saving', kind: 'predict', after: 'hero', title: 'What does caching one prompt prefix save?',
        scenario: 'A help chat sends the same **2,000-token** system prompt on **20,000 chats a day**, on the large model at **$2.50** per 1M input tokens. Cached input costs **10%** of that.',
        question: 'How much does caching that one prefix save a day?',
        options: [
          { text: 'About $9. It is a small part of the prompt.', why: 'That would be a tenth of the real saving. Count 40 million tokens, not 4.' },
          { text: 'About $90 a day.', why: 'Right: $100 at full price, $10 when cached.' },
          { text: 'About $100. Cached input is free.', why: 'Cached input is cheaper, not free: it still costs 10%, which is $10 a day.' },
        ],
        answer: 1,
        reveal: '20,000 × 2,000 = **40M tokens a day**. At $2.50 per 1M that is **$100**. Cached at 10% it is **$10**, so you save **$90 a day**. On the live bill that moves a chat call from 1.60 ¢ to 1.15 ¢.',
      },
      {
        id: 'cache-true-false', kind: 'check', after: 'technical', title: 'True or false: prompt caching',
        items: [
          { text: 'Prompt caching returns the old answer to a repeated question.', ok: false, why: 'The model still runs and writes a new answer. Only the processing of the repeated start is reused. Reusing answers is the next lesson.' },
          { text: 'Stable text should come first and changing text last.', ok: true, why: 'A hit needs an identical start. Put the date, user name and question after the frozen part.' },
          { text: 'A 900-token prompt can still be cached if it never changes.', ok: false, why: 'Caching needs a prompt of at least 1,024 tokens. Below that there is nothing to hit.' },
          { text: 'A date stamp on the first line of the system prompt is harmless.', ok: false, why: 'The first 1,024 tokens must be identical. A date changes them every day, so cached_tokens stays 0.' },
        ],
      },
      {
        id: 'cache-what-if', kind: 'whatif', after: 'scenario', title: 'What happens to the $320 chat day if…',
        intro: 'The help chat: 20,000 chats a day, 4,600 tokens in (2,000 system prompt, 2,400 history, 200 question) and 450 out, on the large model: $320 a day with no caching. Pick a change.',
        unit: '$/day (chat)',
        base: { label: 'No caching', value: 320 },
        cases: [
          { label: 'Cache the 2,000-token system prompt', value: 230, note: '2,000 tokens move to the 10% price: −$0.0045 a call, −$90 a day.' },
          { label: 'Cache 3,000 tokens (move the fixed policy text to the top)', value: 185, note: '3,000 × $2.25/1M saved = $0.00675 a call, so $0.00925 × 20,000 = $185.' },
          { label: 'A timestamp sits on the first line', value: 320, note: 'No two prompts start the same: cached_tokens is 0 and nothing is saved.' },
          { label: 'Caching plus trimming history to 750 tokens', value: 147.5, note: '2,950 tokens in, 2,000 cached: $0.007375 a call × 20,000 = $147.50.' },
        ],
      },
    ],
  },
  'exact-and-semantic-caching': {
    video: {
      src: '/ai/videos/aic-exact-and-semantic-caching.html', title: 'The model doesn’t need to answer twice', seconds: 25,
      learn: ['An exact cache needs identical text; a semantic cache matches by meaning', 'On launch day 60% of 70,000 chats repeat: chat falls from $962 to $386', 'Guard the threshold, expire answers, and keep users apart'],
    },
    problem: {
      problem: 'Thousands of people ask the same five questions, and the large model answers every one from scratch.',
      solution: 'Store each answer and return it when the question comes again, matching by meaning, not only by spelling.',
      pairs: [
        { icon: '💬', pain: '70,000 chats on launch day, most about the same five things', fix: 'A semantic cache answers repeats from storage: no model call' },
        { icon: '🔤', pain: '“Reset my password” and “forgot my password” look different', fix: 'Embeddings match by meaning, not by spelling' },
        { icon: '⚠️', pain: 'A near match returns the monthly-plan refund to an annual customer', fix: 'Tune the similarity threshold on pairs that must not match' },
        { icon: '🔒', pain: 'One customer’s order answer is shown to another', fix: 'Partition by user or tenant, and do not cache private answers' },
      ],
      tool: 'Live AI bill',
    },
    acts: [
      {
        id: 'repeat-flood', kind: 'predict', after: 'hero', title: 'What happens to the chat bill if 60% repeat?',
        scenario: 'Launch day: **70,000 chats** at **1.4 ¢** each, so **$962.50** for chat. **60%** of them repeat a recent question. A cache hit costs about $0.00002.',
        question: 'What does the chat bill become with a semantic cache?',
        options: [
          { text: 'About $900. Only a few questions are really identical.', why: 'That is what an exact cache catches, and even it saves more. A semantic cache matches by meaning.' },
          { text: 'About $386, a drop of 60%.', why: 'Right: only the 40% that miss reach the model.' },
          { text: 'Under $10. A cache is nearly free.', why: 'The 28,000 chats that miss still cost 1.4 ¢ each.' },
        ],
        answer: 1,
        reveal: '40% of 70,000 = **28,000 chats** still reach the model: 28,000 × $0.01375 = **$385**. The 42,000 hits cost about $0.84 in lookups. Chat falls from $962.50 to **about $386 a day**.',
      },
      {
        id: 'cache-kinds-true-false', kind: 'check', after: 'technical', title: 'True or false: exact and semantic caches',
        items: [
          { text: 'An exact cache can return a wrong answer for a question that only looks similar.', ok: false, why: 'It matches identical text only. Look-alike risk belongs to the semantic cache.' },
          { text: 'A semantic cache compares embeddings, and a threshold sets how close is close enough.', ok: true, why: 'The question is embedded and compared with stored questions. Above the threshold, the stored answer is returned.' },
          { text: 'It is fine to serve the same cached reply to every user for “Where is my order?”.', ok: false, why: 'That answer depends on one customer. Partition by user or tenant, or do not cache it.' },
          { text: 'A cached answer stays correct forever.', ok: false, why: 'Prices, policies and stock change. Give answers an expiry.' },
        ],
      },
      {
        id: 'cache-what-if', kind: 'whatif', after: 'scenario', title: 'What happens to the $962.50 chat day if…',
        intro: 'The FAQ flood: 70,000 chats at 1.4 ¢ and no caching. Pick a change.',
        unit: '$/day (chat)',
        base: { label: 'No caching', value: 962.5 },
        cases: [
          { label: 'Exact cache only (15% word-for-word repeats)', value: 818, note: '85% still reach the model: 70,000 × 0.85 × $0.01375 = $818.' },
          { label: 'Semantic cache (60% repeats)', value: 386, note: '28,000 chats miss × $0.01375 = $385, plus about $1 of lookups.' },
          { label: 'Semantic cache and prompt caching on the misses', value: 260, note: 'A missed chat drops to $0.00925 with the prefix cached: 28,000 × $0.00925 = $259, plus lookups.' },
          { label: 'Launch hype fades: only 25% repeat', value: 722, note: '75% reach the model: 52,500 × $0.01375 = $722. A cache pays most when questions repeat.' },
        ],
      },
    ],
  },
  'context-compression': {
    video: {
      src: '/ai/videos/aic-context-compression.html', title: 'Don’t resend the whole conversation', seconds: 25,
      learn: ['By turn 30 a chat resends 9,000 tokens of history on every message', 'Recent turns plus a 150-token summary: 9,000 tokens become 750', 'Chat goes from $650 to $237.50 a day; pin the facts a summary must keep'],
    },
    problem: {
      problem: 'Every new message in a long chat resends the whole history, so cost per turn keeps growing.',
      solution: 'Keep the last turns word for word, summarise the rest, and send only the best document chunks.',
      pairs: [
        { icon: '🧵', pain: 'Turn 30 resends 9,000 tokens of history', fix: 'Last turns plus a short summary: about 750 tokens' },
        { icon: '📚', pain: 'Eight document chunks go with every question', fix: 'Rank them and send the best four' },
        { icon: '🧾', pain: 'The summary dropped the order number', fix: 'Pin the facts a summary must keep' },
        { icon: '🧪', pain: 'Nobody knows whether answers got worse', fix: 'Compare the eval score before and after: 99% here' },
      ],
      tool: 'Live AI bill',
    },
    acts: [
      {
        id: 'trim-saving', kind: 'predict', after: 'hero', title: 'What does trimming a long chat save?',
        scenario: 'A chat call sends **11,200 tokens** (2,000 system prompt, **9,000 history**, 200 question) and gets 450 back: **3.25 ¢**, so **$650 a day** at 20,000 chats. You keep 600 tokens of recent turns and add a 150-token summary.',
        question: 'How much does the chat bill fall?',
        options: [
          { text: 'About 15%. The system prompt is still there.', why: 'The system prompt is only 2,000 of the 11,200 tokens. The history is the big part.' },
          { text: 'About 35%. Half of the history goes.', why: 'More than half goes: 9,000 tokens become 750.' },
          { text: 'About 63%, from $650 to $237.50.', why: 'Right: 11,200 tokens in become 2,950.' },
        ],
        answer: 2,
        reveal: 'History shrinks from 9,000 to **600 + 150 = 750** tokens, so input is **2,950**. Input: 2,950 × $2.50/1M = $0.007375. Output 450 × $10/1M = $0.0045. **$0.011875 a call × 20,000 = $237.50**, down from $650 (−63%).',
      },
      {
        id: 'compress-true-false', kind: 'check', after: 'technical', title: 'True or false: context compression',
        items: [
          { text: 'Every turn resends the whole history, so cost per turn grows with the chat.', ok: true, why: 'The model has no memory between calls. History is input on every call.' },
          { text: 'Summarising old turns is free.', ok: false, why: 'It is a model call too. On the small model it is about 0.14 ¢, which pays back in one turn.' },
          { text: 'If the summary drops the order number, it is a small loss.', ok: false, why: 'The next answer may be wrong. Pin ids, goals and decisions so the summary keeps them.' },
          { text: 'Sending the best 4 chunks can answer as well as 8 weaker ones.', ok: true, why: 'With good ranking, the last four chunks add cost more than value. Check with your eval set.' },
        ],
      },
      {
        id: 'compress-what-if', kind: 'whatif', after: 'scenario', title: 'What happens to the $650 chat day if…',
        intro: 'Long chats: 20,000 chats a day, 9,000 tokens of history, large model: $650 a day for chat. Pick a change.',
        unit: '$/day (chat)',
        base: { label: 'No compression', value: 650 },
        cases: [
          { label: 'Last turns plus a summary (750 tokens)', value: 237.5, note: '2,950 tokens in: $0.011875 a call × 20,000 = $237.50.' },
          { label: 'Chats grow to 18,000 tokens of history', value: 1100, note: '20,200 tokens in: $0.055 a call × 20,000 = $1,100. History grows with the chat.' },
          { label: 'Compression plus prompt caching', value: 147.5, note: 'The 2,000-token system prompt is also cached: $0.007375 a call × 20,000 = $147.50.' },
          { label: 'Keep only the last question', value: 210, note: '2,400 tokens in: $0.0105 × 20,000 = $210. Cheapest, but the bot forgets the order number.' },
        ],
      },
    ],
  },
};
