/**
 * ASA-101 user flows (persona journeys) and use cases. Metrics are illustrative, for comparing designs.
 */
import type { UserFlowDef } from '../../../components/sysdesign/UserFlow.astro';
import type { UseCase } from '../../../components/sysdesign/UseCases.astro';

export const ASA_FLOWS: UserFlowDef[] = [
  {
    id: 'buy', icon: '👟', persona: 'Maya buys shoes', goal: 'Running shoes under $100, size 9, by Friday.',
    outcome: 'Order placed in 4 taps. Real product, real price, paid by Maya.',
    steps: [
      { screen: '💬', title: 'Opens chat', user: 'Types: “Running shoes under $100, size 9, by Friday.”', system: 'Gateway checks sign-in and token budget; Prompt Shields checks the message.', services: ['API Management', 'Content Safety'], ms: 100 },
      { screen: '🧠', title: 'Agent plans', user: 'Sees “Finding shoes for you…”', system: 'Agent loads her size and postcode, model plans three tool calls.', services: ['Foundry Agent Service', 'Cosmos DB', 'Azure OpenAI'], ms: 800 },
      { screen: '🔎', title: 'Search + stock', user: 'Waits about a second.', system: 'Hybrid search finds 24 shoes; live stock and prices narrow it to 2.', services: ['Azure AI Search', 'Stock & price APIs'], ms: 300 },
      { screen: '🃏', title: 'Two cards', user: 'Sees two real pairs with prices and “arrives Friday”.', system: 'Model writes the answer from tool results; groundedness check passes.', services: ['Azure OpenAI', 'Content Safety'], ms: 1000, tone: 'fix' },
      { screen: '🛒', title: 'Add to cart', user: 'Taps “Add the blue one”.', system: 'add_to_cart runs on its own: it is easy to undo.', services: ['Cart API'], ms: 60 },
      { screen: '✅', title: 'Confirm', user: 'Checks $84.15 and taps Confirm.', system: 'Her click, her token, an idempotency key. The model is not in this step.', services: ['Orders API'], ms: 140, tone: 'fix' },
    ],
  },
  {
    id: 'reorder', icon: '☕', persona: 'Raj reorders coffee', goal: '“Reorder my usual coffee.”',
    outcome: 'Swapped with his OK, and remembered for next time.',
    steps: [
      { screen: '💬', title: 'Asks', user: '“Reorder my usual coffee.”', system: 'Gateway and shields as always.', services: ['API Management', 'Content Safety'], ms: 100 },
      { screen: '🗂️', title: 'Memory', user: '—', system: 'Profile memory: Hill Roast 1 kg, six orders.', services: ['Cosmos DB', 'Foundry Agent Service'], ms: 30 },
      { screen: '📦', title: 'Out of stock', user: 'Sees “Your usual is out until 20 Dec.”', system: 'Live stock says 0; vector search finds close matches.', services: ['Stock & price APIs', 'Azure AI Search'], ms: 200, tone: 'bad' },
      { screen: '🙋', title: 'Chooses', user: 'Picks “500 g × 2, same beans” and says “remember that”.', system: 'Agent asks instead of swapping silently; saves the preference with consent.', services: ['Cosmos DB', 'Cart API'], ms: 100, tone: 'fix' },
    ],
  },
  {
    id: 'ops', icon: '🛠️', persona: 'Lin fixes a complaint', goal: 'A shopper says: “The bot told me it was in stock. It wasn’t.”',
    outcome: 'Root cause in 5 minutes, regression test added, fix shipped behind an eval gate.',
    steps: [
      { screen: '🎫', title: 'Ticket', user: 'Opens the ticket with the chat ID.', system: 'Chat ID maps to one run ID.', services: ['Application Insights'], ms: 0 },
      { screen: '🧵', title: 'Trace', user: 'Opens the trace.', system: 'Spans show: check_stock timed out, error swallowed, model guessed.', services: ['Application Insights', 'Foundry Agent Service'], ms: 0, tone: 'bad' },
      { screen: '🧪', title: 'Test', user: 'Adds “stock API down” to the eval set.', system: 'Eval runs on v1 and the fix.', services: ['Foundry evaluations'], ms: 0 },
      { screen: '🚦', title: 'Release', user: 'Ships the fix: timeout + honest fallback.', system: 'Eval gate passes; rollout at 5% then 100%.', services: ['Foundry evaluations', 'API Management'], ms: 0, tone: 'fix' },
    ],
  },
];

export const ASA_USECASES: UseCase[] = [
  { icon: '🔎', title: 'Product discovery', who: 'Online shoppers', problem: 'Filters can’t express “wide feet, waterproof, by Friday”.', solution: 'Agent turns plain words into hybrid search + filters + live stock.', metric: { label: 'Search to cart', before: 8, after: 14, unit: '%', better: 'higher' }, patterns: ['Hybrid search', 'Grounding', 'Live price check'] },
  { icon: '☕', title: 'Reorder in one line', who: 'Repeat customers', problem: 'Reordering takes 6 screens.', solution: 'Memory finds “the usual”; agent asks before swaps.', metric: { label: 'Time to reorder (s)', before: 180, after: 20, unit: 's', better: 'lower' }, patterns: ['Profile memory', 'Consent', 'Ask before swap'] },
  { icon: '🎁', title: 'Gift finder', who: 'Undecided shoppers', problem: '“Perfect gift” chats loop and get abandoned.', solution: 'Step limit + one clarifying question.', metric: { label: 'Abandoned chats', before: 40, after: 15, unit: '%', better: 'lower' }, patterns: ['Step limit', 'Clarify', 'Grounding'] },
  { icon: '📦', title: 'Order questions', who: 'Customers after purchase', problem: '“Where is my order?” floods the support team.', solution: 'Agent calls track_order with the shopper’s token.', metric: { label: 'Answered without a human', before: 0, after: 65, unit: '%', better: 'higher' }, patterns: ['Typed tools', 'Shopper token', 'Handoff to human'] },
  { icon: '🏷️', title: 'Price accuracy', who: 'The business', problem: 'The first bot invented discounts.', solution: 'Prices only from the pricing API; output grounding check.', metric: { label: 'Wrong-price complaints / week', before: 120, after: 2, unit: '', better: 'lower' }, patterns: ['Server owns price', 'Groundedness check'] },
  { icon: '🛡️', title: 'Safe checkout', who: 'Shoppers and finance', problem: 'An agent that pays on its own creates refunds.', solution: 'Money tools pause for the shopper’s confirm.', metric: { label: 'Payments without a click', before: 37, after: 0, unit: '', better: 'lower' }, patterns: ['Confirm gate', 'Idempotency key'] },
];
