/**
 * AIC-101 Module 2 part 1: prompt caching, exact and semantic caching, context compression.
 * Same shape as lessons.ts (AIC_BASICS); written by ai-lesson-agent.
 * All three use the live bill (CostSim). Numbers come from the tool: normal day $511 (chat $320), FAQ flood $1,134
 * (chat $962.50, 60% repeats), long chats $841 (chat $650, 9,000 tokens of history). Prices are illustrative.
 */
import type { DesignOption } from '../../system-design/mobile/types';
import type { AicLesson } from './lessons';

const D = {
  caching: { label: 'Prompt caching', href: 'https://learn.microsoft.com/azure/foundry/openai/how-to/prompt-caching' },
  billing: { label: 'Billing concepts for Microsoft Foundry', href: 'https://learn.microsoft.com/azure/foundry/concepts/billing-concepts' },
  semantic: { label: 'Enable semantic caching for LLM APIs in Azure API Management', href: 'https://learn.microsoft.com/azure/api-management/azure-openai-enable-semantic-caching' },
  lookup: { label: 'llm-semantic-cache-lookup policy', href: 'https://learn.microsoft.com/azure/api-management/llm-semantic-cache-lookup-policy' },
  gateway: { label: 'AI gateway in Azure API Management', href: 'https://learn.microsoft.com/azure/api-management/genai-gateway-capabilities' },
  compaction: { label: 'Compaction of conversation history (Agent Framework)', href: 'https://learn.microsoft.com/agent-framework/agents/conversations/compaction' },
  startups: { label: 'Optimize cost for AI workloads on Azure', href: 'https://learn.microsoft.com/startups/build/ai/ai-cost-optimization' },
};

const opt = (name: string, how: string, pros: string, cons: string, when: string, verdict: DesignOption['verdict'], feedback: string): DesignOption => ({ name, how, pros, cons, when, verdict, feedback });

export const AIC_M2A: AicLesson[] = [
  {
    slug: 'prompt-caching', title: 'Prompt caching', seoTitle: 'Prompt Caching: Cut LLM Input Costs',
    description: 'How prompt caching bills the repeated start of your prompt at a fraction, what makes a cache hit, and how to order a prompt so it saves money.',
    minutes: 9,
    answer: '**Prompt caching** bills the repeated start of your prompt, like the system prompt, at about **10%** of the input price, and the answer stays exactly the same. A hit needs an **identical start** of at least **1,024 tokens**.',
    learn: ['Same start, cheaper input', 'Stable text first, changing text last', 'A hit needs 1,024+ identical tokens', 'Read cached_tokens to prove it works'],
    tabs: ['calc'],
    live: 'bill',
    aic: ['normal', 'faq'],
    levers: ['pcache', 'scache', 'trim', 'cap'],
    lab: {
      tool: 'bill',
      intro: 'A normal day for Brightdesk: every lever is off, the chat sends a 2,000-token system prompt on each of its 20,000 chats, and the bill is $511 a day. Switch levers until every goal ticks.',
      aic: ['normal'],
      levers: ['pcache', 'scache', 'trim', 'cap'],
      goals: [
        { text: 'Turn on prompt caching and bring one chat reply under 1.2 cents.', hint: 'Switch on “Prompt caching”. The 2,000-token system prompt is billed at 10%, so a chat call drops from 1.6 ¢ to 1.15 ¢.', checks: [{ key: 'lever_pcache', op: '==', value: true }, { key: 'chat', op: '<', value: 0.012 }] },
        { text: 'The research agent resends its notes on every step. Bring one agent run under 13 cents.', hint: 'An agent step repeats the same prefix again and again, which is what caching bills cheaply. Look at “Cost per agent run”.', checks: [{ key: 'run', op: '<', value: 0.13 }] },
        { text: 'Stack caching with one more lever to save at least 45% while the eval score stays at 99% or more.', hint: 'Prompt caching alone saves 24% and costs no quality. “Trim context” adds more for 1 point of eval score. “Cap output” alone is not enough.', checks: [{ key: 'lever_pcache', op: '==', value: true }, { key: 'saved', op: '>=', value: 45 }, { key: 'quality', op: '>=', value: 99 }] },
      ],
    },
    visual: { scene: 'prompt-caching', caption: 'The first call pays full price for the 2,000-token system prompt. The next call starts the same way, so that part is billed at 10%.' },
    scene: { id: 'sd-aic-m2a/aic-cache-prefix', caption: 'The start of the prompt is the same every time, so it is read from the shelf, not rebuilt.' },
    story: 'Brightdesk’s help chat sends the same 2,000-token system prompt on 20,000 chats a day, and pays full price for it every time.',
    why: 'The first line was today’s date, so no two prompts started the same and the cache never hit.',
    eli10: 'You read chapter one of a book aloud. Next time you say “same as yesterday” and start at chapter two.',
    explain: [
      '**A cache hit:** the start of your prompt matches one the model just processed, so that part is billed as cached input (10% in this course) and starts faster. The answer is not changed.',
      '**What matches:** the prompt is at least 1,024 tokens and its first 1,024 tokens are identical. One different character early on is a miss.',
      '**Order matters:** system prompt and tools first, then history, then today’s date, the user’s name and the question.',
    ],
    table: { head: ['Part of the prompt', 'Tokens', 'Same every call?', 'Billed as'], rows: [['System prompt and rules', '2,000', 'Yes', 'Cached: 10% of input'], ['Chat history', '2,400', 'Grows each turn', 'Full input price'], ['Question, date, user name', '200', 'No: put it last', 'Full input price']] },
    realWorld: '20,000 chats × 2,000 prompt tokens = 40M tokens a day. At $2.50 per 1M that is $100; cached at 10% it is $10. The chat bill falls from $320 to $230 (−$90 a day), and the whole bill from $511 to $387 (−$124 a day), with identical answers.',
    tip: 'In the bill, switch on only Prompt caching. Cost per chat falls from about $0.016 to about $0.012. Then look at Cost per agent run: why does it fall from $0.187 to $0.120 too?',
    rule: 'Same start, cheaper input: stable text first, changing text last.',
    quiz: [
      { q: 'What must be true for a prompt cache hit on Azure OpenAI?', options: ['The prompt has 1,024+ tokens and starts identically', 'The whole prompt, answer included, is identical', 'The same user sends it', 'The prompt is under 1,024 tokens'], answer: 0, why: 'Caching needs a prompt of at least 1,024 tokens whose first 1,024 tokens are identical to a recent one.' },
      { q: 'What does a prompt cache hit change about the answer?', options: ['Nothing: only the cost and the speed', 'It returns the old answer', 'It makes the answer shorter', 'It switches to a smaller model'], answer: 0, why: 'The model still runs and writes a fresh answer. Only the processing of the repeated start is reused.' },
      { q: 'Where should today’s date and the user’s name go in the prompt?', options: ['At the very start', 'At the end, after the stable text', 'Order is ignored', 'In the first line of the system prompt'], answer: 1, why: 'A match needs an identical start. Anything that changes belongs after the part that never changes.' },
      { q: '20,000 chats a day each send a 2,000-token system prompt at $2.50 per 1M, cached at 10%. What does caching save a day?', options: ['$10', '$90', '$100', '$9'], answer: 1, why: '40M tokens × $2.50/1M = $100 at full price, $10 cached, so $90 is saved.' },
      { q: 'How do you check that caching works?', options: ['Compare the answers by eye', 'Read cached_tokens in the usage of the response', 'Count the requests', 'Ask the model'], answer: 1, why: 'Cache hits show up as cached_tokens in the response usage. A value of 0 on a long prompt means a miss.' },
    ],
    faq: [
      { q: 'What is prompt caching in LLMs?', a: 'The provider keeps the processed start of a prompt for a short time. When a later request starts with the same tokens, that part is read from the cache, billed at a discount and returned faster. The answer is generated as usual.' },
      { q: 'How long does a prompt cache last?', a: 'On Azure OpenAI the in-memory cache is typically cleared after 5 to 10 minutes of inactivity and always within an hour. Some models offer extended retention, up to 24 hours. Steady traffic keeps it warm.' },
      { q: 'Does prompt caching change the answer?', a: 'No. Only cost and latency change. Check your model’s price page: on newer model families cache writes can be billed in addition to the discounted reads, so keep reused content identical.' },
    ],
    interview: [
      { level: 'beginner', q: 'cached_tokens is 0 on every call, though the system prompt is 3,000 tokens. What do you check?', a: 'Whether the first 1,024 tokens are really identical: a date, request id or user name at the top breaks the match. Then gaps in traffic longer than the cache lifetime, and whether tools or message order change between calls.' },
      { level: 'intermediate', q: 'How do you lay out a support-bot prompt for the best cache hit rate?', a: 'System prompt, policies and tool definitions first and frozen. Then older history, then the new turn. Date, user name and retrieved snippets go last. Keep tool order fixed and log cached_tokens per feature to watch the hit rate.' },
    ],
    docs: [D.caching, D.billing, D.startups],
    picker: {
      question: 'cached_tokens is 0 on every chat call. The system prompt is 2,000 tokens and its first line is today’s date. What do you try first?',
      recommended: 'Move the date to the end',
      options: [
        opt('Move the date to the end', 'Keep the system prompt frozen and add the date after it, next to the question.', 'One small edit, same answers, the 2,000 tokens start hitting.', 'Needs a check that the model still reads the date.', 'Almost always the first fix.', 'best', 'Right: the start is identical again, so 2,000 tokens a call move to the cached price. That is $90 a day here.'),
        opt('Shorten the prompt below 1,024 tokens', 'Cut the system prompt to 900 tokens.', 'Fewer tokens to pay for.', 'A prompt under 1,024 tokens can never be cached.', 'Only when the rules are truly not needed.', 'bad', 'Caching needs at least 1,024 tokens. You would pay full price on fewer tokens instead of 10% on all of them.'),
        opt('Move to a larger model', 'Pick a bigger deployment.', 'Maybe better answers.', 'Higher price per token and the same miss.', 'When quality, not cost, is the problem.', 'bad', 'The miss comes from the prompt layout, not the model. A larger model makes each wasted token dearer.'),
      ],
    },
  },
  {
    slug: 'exact-and-semantic-caching', title: 'Exact and semantic caching', seoTitle: 'Semantic Caching for LLMs: Skip the Call',
    description: 'Answer repeated questions from a stored reply instead of calling the model: exact match versus semantic (meaning) match, thresholds, expiry and safety.',
    minutes: 10,
    answer: '**An answer cache** stores a reply and returns it when the same question comes again, so the model is not called at all. An **exact** cache needs identical text; a **semantic** cache matches by meaning, using embeddings.',
    learn: ['Skip the model call for repeats', 'Exact match: safe, small hit rate', 'Semantic match: bigger hit rate, needs a threshold', 'Keep answers fresh and private'],
    tabs: ['calc'],
    live: 'bill',
    aic: ['faq', 'normal'],
    levers: ['pcache', 'scache', 'trim', 'cap'],
    lab: {
      tool: 'bill',
      intro: 'Launch day: 70,000 chats, 60% of them repeat a recent question, and every lever is off. The bill is $1,134 a day. Switch levers until every goal ticks.',
      aic: ['faq'],
      levers: ['pcache', 'scache', 'trim', 'cap'],
      goals: [
        { text: 'Answer the repeats from storage: bring the average chat under 0.7 cents.', hint: 'Switch on “Semantic cache”. 6 in 10 chats skip the model, so the average chat falls from 1.4 ¢ to 0.55 ¢.', checks: [{ key: 'lever_scache', op: '==', value: true }, { key: 'chat', op: '<', value: 0.007 }] },
        { text: 'Get the day under $400 while the eval score stays at 99.5% or more.', hint: 'Semantic cache alone leaves $529. The chats that miss the cache still send the system prompt: add “Prompt caching”, which costs no quality.', checks: [{ key: 'day', op: '<', value: 400 }, { key: 'quality', op: '>=', value: 99.5 }] },
        { text: 'Save at least 70% of the day, with the cache on and the eval score at 98.5% or more.', hint: 'Cache both ways (answers and prompt), then add “Trim context” or “Cap output”. Each lever costs a little eval score, so watch it.', checks: [{ key: 'lever_scache', op: '==', value: true }, { key: 'saved', op: '>=', value: 70 }, { key: 'quality', op: '>=', value: 98.5 }] },
      ],
    },
    visual: { scene: 'exact-and-semantic-caching', caption: 'Three questions meet the cache. Two are answered from storage for almost nothing. The new one goes to the model.' },
    scene: { id: 'sd-aic-m2a/aic-cache-hit', caption: 'The same question again: the answer is already on the shelf, so nobody calls the model.' },
    story: 'Launch day brought 70,000 chats, and most asked the same five questions. Brightdesk paid the large model for every one.',
    why: 'Nobody checked whether the answer already existed.',
    eli10: 'A teacher asked “what time is lunch?” thirty times writes it on the board. “When do we eat?” gets the same board.',
    explain: [
      '**Exact cache:** the key is the normalised question text. Same text, same stored answer, about $0 and no wrong-answer risk. But “reset my password” and “forgot my password” are two entries.',
      '**Semantic cache:** turn the question into an embedding, find the nearest stored question, and reuse its answer when the similarity passes a threshold.',
      '**Safety:** partition the cache by user or tenant, give answers an expiry, and never cache answers built from private data.',
    ],
    table: { head: ['', 'Exact cache', 'Semantic cache'], rows: [['Matches', 'Identical text', 'Same meaning'], ['Hits on the FAQ flood', '15% of chats', '60% of chats'], ['Cost of a hit', '≈ $0', '≈ $0.00002 (embedding lookup)'], ['Main risk', 'None, but few hits', 'A near miss returns the wrong answer'], ['Chat bill a day (was $962.50)', '$818', '$386']] },
    realWorld: 'On launch day Brightdesk’s chat cost $962.50 for 70,000 chats at 1.4 ¢. A semantic cache answered 42,000 of them from storage. Chat fell to $386 a day and the whole bill from $1,134 to $529 (−53%), and those replies came back in a fraction of a second. Eval score: 99.5%.',
    tip: 'Open the FAQ flood and switch on only Semantic cache: about 6 in 10 dots go to the Cache box and Cost per chat falls from $0.014 to $0.006. Then switch on Prompt caching too: the questions that miss get cheaper as well.',
    rule: 'Cache the answer when the question repeats. Match by meaning, but guard the threshold.',
    quiz: [
      { q: 'What does a semantic cache compare?', options: ['The embedding of the new question with stored questions', 'The model’s weights', 'Token counts', 'The user’s IP address'], answer: 0, why: 'It embeds the question and looks for the closest stored question. Close enough means the stored answer is reused.' },
      { q: 'The cache holds “How do I reset my password?”. A user asks “forgot my password, what now?”. Which cache answers it?', options: ['Only an exact cache', 'Only a semantic cache', 'Both', 'Neither'], answer: 1, why: 'The text differs, so an exact cache misses. The meaning is the same, so a semantic cache can hit.' },
      { q: 'You loosen the similarity threshold a lot. What is the likely result?', options: ['Fewer hits and a bigger bill', 'More hits, but more wrong answers for questions that only look similar', 'No change', 'The model gets cheaper'], answer: 1, why: 'A loose threshold accepts weaker matches. “Refund on my annual plan” can pull the answer for the monthly plan.' },
      { q: '60% of 70,000 chats repeat. A chat costs $0.01375. About what does the chat bill become with a semantic cache?', options: ['$962', '$386', '$578', '$0'], answer: 1, why: '28,000 chats that miss × $0.01375 = $385, plus about $1 of lookups, so about $386.' },
      { q: 'Which question should NOT be answered from a shared cache?', options: ['What are your opening hours?', 'Where is my order 4471?', 'How do I reset my password?', 'What is your refund policy?'], answer: 1, why: 'The answer depends on one customer’s data. Partition by user, or do not cache it.' },
    ],
    faq: [
      { q: 'What is semantic caching for LLMs?', a: 'A cache that stores model answers and finds them by meaning. The new question is turned into an embedding and compared with stored questions. If one is similar enough, its answer is returned and the model is not called.' },
      { q: 'Is semantic caching the same as prompt caching?', a: 'No. Prompt caching reuses the processed start of a prompt, but the model still runs and writes a new answer. An answer cache skips the model call entirely, and so it also skips the output cost.' },
      { q: 'How do I set up semantic caching on Azure?', a: 'In Azure API Management, the llm-semantic-cache-lookup and llm-semantic-cache-store policies use an embeddings deployment and a cache such as Azure Managed Redis. Set the score threshold and use vary-by to keep users apart. Microsoft warns it can return wrong or outdated answers, so test it.' },
    ],
    interview: [
      { level: 'beginner', q: 'What is the difference between a prompt cache and an answer cache?', a: 'A prompt cache makes the repeated start of a prompt cheaper but still calls the model. An answer cache returns a stored reply for a repeated question and makes no model call, so it saves input and output.' },
      { level: 'intermediate', q: 'How do you choose and prove a safe similarity threshold?', a: 'Build a test set of question pairs: some that must match and some that look alike but must not (annual versus monthly plan). Raise the threshold until no must-not pair hits, measure the hit rate there, and monitor wrong hits in production. Add expiry and per-tenant keys.' },
    ],
    docs: [D.semantic, D.lookup, D.caching, D.gateway],
    picker: {
      question: 'The FAQ flood costs $962.50 a day for chat. 60% of chats repeat a recent question. What do you build first?',
      recommended: 'Semantic cache with a tested threshold',
      options: [
        opt('Semantic cache with a tested threshold', 'Embed each question, reuse a stored answer above a tested similarity, expire answers, key by tenant.', 'Skips the model for about 6 in 10 chats: $962.50 to $386.', 'Needs an embeddings call, a cache store and a test set.', 'Many users, a small set of repeated questions.', 'best', 'Right: most of the chat bill is repeats, and this removes them. The test set protects you from wrong near-matches.'),
        opt('Exact cache only', 'Hash the normalised text and store the answer.', 'No wrong answers, trivial to build.', 'Only 15% of chats are word-for-word repeats: $962.50 to $818.', 'When correctness is critical and wording is fixed.', 'ok', 'Safe, but it leaves most of the saving on the table. Start here if you cannot test a threshold yet.'),
        opt('Cache everything with a very loose threshold', 'Accept any stored answer that is roughly similar.', 'Highest hit rate.', 'Wrong answers for look-alike questions, and private answers can leak.', 'Almost never.', 'bad', 'A cheap wrong answer is still wrong. Loose matches serve the annual-plan refund to a monthly customer.'),
      ],
    },
  },
  {
    slug: 'context-compression', title: 'Context compression', seoTitle: 'Context Compression: Shrink LLM Prompts',
    description: 'Cut the tokens you resend every turn: summarise old chat, send fewer and better document chunks, and prune tool output without losing key facts.',
    minutes: 10,
    answer: '**Context compression** shrinks what you resend on every call: old chat turns become a short summary, and documents shrink to the best few chunks. Fewer input tokens cost less and answer faster, as long as the facts that matter survive.',
    learn: ['History is resent on every turn', 'Keep recent turns, summarise the rest', 'Send 4 good chunks, not 8', 'Pin the facts a summary must keep'],
    tabs: ['calc'],
    live: 'bill',
    aic: ['long-chats', 'normal'],
    levers: ['pcache', 'scache', 'trim', 'cap'],
    lab: {
      tool: 'bill',
      intro: 'Long chats: users keep talking, so each turn resends 9,000 tokens of history. Every lever is off and the bill is $841 a day. Switch levers until every goal ticks.',
      aic: ['long-chats'],
      levers: ['pcache', 'scache', 'trim', 'cap'],
      goals: [
        { text: 'Compress the context and bring one chat reply under 1.2 cents.', hint: 'Switch on “Trim context”. History goes from 9,000 tokens to about 750, so a chat call drops from 3.25 ¢ to 1.19 ¢.', checks: [{ key: 'lever_trim', op: '==', value: true }, { key: 'chat', op: '<', value: 0.012 }] },
        { text: 'Get the day under $300 while the eval score stays at 99% or more.', hint: 'Trim alone leaves $384. The system prompt still repeats on every call: add “Prompt caching”, which costs no quality.', checks: [{ key: 'day', op: '<', value: 300 }, { key: 'quality', op: '>=', value: 99 }] },
        { text: 'Save at least 70% of the day with the eval score at 98.5% or more.', hint: 'Trim, prompt caching and “Cap output” together reach 75%. Each costs a little eval score, so watch it.', checks: [{ key: 'saved', op: '>=', value: 70 }, { key: 'quality', op: '>=', value: 98.5 }] },
      ],
    },
    visual: { scene: 'context-compression', caption: 'Thirty turns of history are resent every time. Keep the last few word for word, squeeze the rest into one short summary.' },
    scene: { id: 'sd-aic-m2a/aic-compress', caption: 'A whole shelf of old chat becomes one page of notes, and the last few lines stay as they were.' },
    story: 'By turn 30 a Brightdesk chat carries 9,000 tokens of history, and every new message pays for all of it again.',
    why: 'Nobody decided what the bot could safely forget.',
    eli10: 'Before each sentence you don’t reread the whole diary. You keep a one-page summary and the last few lines.',
    explain: [
      '**Chat history:** keep the last turns word for word (about 600 tokens) and replace everything older with a summary of about 150 tokens.',
      '**Documents:** retrieve, rank, and send the best 4 chunks instead of 8. 5,600 tokens of chunks become 2,800.',
      '**Pin the facts:** order number, the user’s goal and decisions already made are copied into the summary on purpose, so it cannot drop them.',
    ],
    table: { head: ['What you send', 'Before', 'After'], rows: [['Chat history', '9,000 tokens', '750 tokens'], ['Document chunks', '8 chunks = 5,600 tokens', '4 chunks = 2,800 tokens'], ['One chat call', '3.25 ¢', '1.19 ¢'], ['One document question', '1.98 ¢', '1.28 ¢']] },
    realWorld: 'A long chat sent 2,000 + 9,000 + 200 = 11,200 tokens a call. With 600 tokens of recent turns and a 150-token summary it sends 2,950. Chat falls from $650 to $237.50 a day and the whole bill from $841 to $384 (−54%). The summary runs on the small model for about 0.14 ¢, so it pays for itself in one turn. Eval score: 99%.',
    tip: 'Open Long chats and switch on only Trim context. Cost per chat falls from $0.033 to $0.012 and the eval score from 100% to 99%. Then add Prompt caching: do the savings stack?',
    rule: 'Resend less: recent turns word for word, the rest as a short summary.',
    quiz: [
      { q: 'Why does a long chat cost more with each new message?', options: ['Every turn resends the whole history as input', 'Output tokens get pricier', 'The model charges per minute', 'Caches fill up'], answer: 0, why: 'The model has no memory between calls, so the history is sent again each turn and billed as input.' },
      { q: 'Which rule keeps a rolling summary safe?', options: ['Summarise everything, including the last turn', 'Keep recent turns verbatim and pin key facts such as the order number', 'Drop the system prompt', 'Delete all history after 5 turns'], answer: 1, why: 'Recent turns stay exact, and facts that must survive are copied into the summary on purpose.' },
      { q: 'History is 9,000 tokens. You keep 600 tokens of recent turns and add a 150-token summary. New history size?', options: ['600', '750', '150', '8,400'], answer: 1, why: '600 + 150 = 750 tokens, instead of 9,000.' },
      { q: 'Summarising 9,000 tokens on the small model ($0.15 in, $0.60 out per 1M) into 150 tokens costs about?', options: ['$0.0014', '$0.014', '$0.14', '$0.00014'], answer: 0, why: '9,000 × $0.15/1M = $0.00135, plus 150 × $0.60/1M = $0.00009, so about $0.0014 (0.14 ¢).' },
      { q: 'What is the main risk of compressing context?', options: ['The summary drops a fact the answer needs', 'Input tokens cost more', 'The model gets slower', 'The cache fills up'], answer: 0, why: 'A summary is lossy. Pin key facts and compare eval scores before and after.' },
    ],
    faq: [
      { q: 'What is context compression in LLM apps?', a: 'Reducing the tokens sent as context on each call: summarising or dropping old chat turns, sending fewer and better document chunks, and trimming tool output. Frameworks call the chat-history version compaction.' },
      { q: 'Does summarising old turns hurt answer quality?', a: 'A little, if it drops a detail. In the course’s bill, trimming costs about one point of eval score. Keep recent turns verbatim, pin key facts and compare eval scores before and after the change.' },
      { q: 'Do prompt caching and context compression work together?', a: 'Yes. Caching makes the frozen start of the prompt cheap, and compression shrinks the changing part after it. On long chats the two together save 68% of the day ($841 to $269) against 54% for compression alone.' },
    ],
    interview: [
      { level: 'beginner', q: 'Why does the 30th message in a chat cost more than the first?', a: 'Each call resends the system prompt and all earlier turns as input. By turn 30 that can be 9,000 tokens of history, so the call costs about 3.25 ¢ instead of 1.2 ¢.' },
      { level: 'intermediate', q: 'How do you add history compression without hurting answers?', a: 'Run a rolling summary on the small model once the history passes a token limit, keep the last few turns verbatim, pin facts such as ids and decisions, and put the summary after the cached system prompt. Check an eval set before and after, and log tokens per call.' },
    ],
    docs: [D.compaction, D.billing, D.caching, D.startups],
    picker: {
      question: 'Chat costs $650 a day, mostly resent history (9,000 tokens a call). What do you do first?',
      recommended: 'Keep recent turns, summarise the rest',
      options: [
        opt('Keep recent turns, summarise the rest', 'Last turns verbatim, older turns as a 150-token summary on the small model, key facts pinned.', 'History falls from 9,000 to 750 tokens: $650 to $237.50 a day.', 'A summary can lose a detail, so it needs an eval check.', 'Long conversations with growing history.', 'best', 'Right: this removes the biggest input line and costs about one point of eval score.'),
        opt('Cut the system prompt instead', 'Shorten the 2,000-token rules.', 'Safe, small change.', 'It is the part that caching already makes cheap; the 9,000 tokens of history stay.', 'When the prompt itself is bloated.', 'ok', 'Fine housekeeping, but it aims at the wrong 2,000 tokens. The 9,000 tokens of history are the cost.'),
        opt('Keep only the last question', 'Send no history at all.', 'Cheapest: $210 a day.', 'The bot forgets the order number and the goal, so answers get worse.', 'Stateless one-shot questions.', 'bad', 'It is the cheapest and the wrongest. A bot that forgets its customer needs a human.'),
      ],
    },
  },
];
