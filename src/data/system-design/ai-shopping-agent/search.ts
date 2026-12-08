/**
 * Lesson 3 data: three shopper queries played through hybrid search (Azure AI Search):
 * rewrite → filters → keyword (BM25) + vector in parallel → RRF merge → semantic ranker → grounded answer.
 * Each case shows a different reason hybrid search is the default:
 *   boots  = both lanes add something; coffee = keyword search misses the meaning;
 *   code   = vector search misses an exact product code.
 */
import type { SearchCase } from './types';
import type { DesignOption } from '../mobile/types';

export const SEARCH_CASES: SearchCase[] = [
  {
    id: 'boots', icon: '🥾', title: 'Wide waterproof boots',
    query: 'Waterproof hiking boots under $150, I have wide feet.',
    teaches: 'Keyword search finds “waterproof”; vector search understands “wide feet”. Hybrid gets both.',
    text: 'waterproof hiking boots wide fit',
    filters: ['category = boots', 'price ≤ 150', 'in stock'],
    items: [
      { id: 'b1', icon: '🥾', name: 'Ridgeline WP Boot', price: '$139', note: 'waterproof · standard fit' },
      { id: 'b2', icon: '🥾', name: 'Summit Wide Trek', price: '$145', note: 'waterproof · wide toe box', fits: true },
      { id: 'b3', icon: '🥾', name: 'Ridgeline WP Boot Wide', price: '$149', note: 'waterproof · wide fit', fits: true },
      { id: 'b4', icon: '🥾', name: 'Alpine Pro GTX', price: '$189', note: 'waterproof' },
      { id: 'b5', icon: '🥾', name: 'Trail Lite Mid', price: '$99', note: 'water-resistant · roomy fit', fits: true },
      { id: 'b6', icon: '🧴', name: 'Waterproofing spray', price: '$12', note: 'accessory' },
      { id: 'b7', icon: '🥾', name: 'Canyon Wide Hiker', price: '$129', note: 'waterproof · wide' },
    ],
    excluded: [{ id: 'b4', reason: 'over $150' }, { id: 'b6', reason: 'not boots' }, { id: 'b7', reason: 'out of stock' }],
    keyword: [{ id: 'b1', score: '12.4' }, { id: 'b3', score: '11.9' }, { id: 'b2', score: '7.1' }],
    vector: [{ id: 'b2', score: '0.91' }, { id: 'b3', score: '0.89' }, { id: 'b5', score: '0.84' }, { id: 'b1', score: '0.80' }],
    top: ['b3', 'b2', 'b5'],
    say: {
      rewrite: 'The model turns the sentence into search text plus filters. “Under $150” becomes a number filter, not words to match.',
      keyword: 'Keyword search (BM25) matches the words. It ranks a standard-fit boot first because its text says “waterproof” twice.',
      vector: 'Vector search compares meaning. “Wide feet” lands near “wide toe box” and “roomy fit”, words the shopper never typed.',
      rrf: 'Reciprocal Rank Fusion merges the two lists by rank, not by score: items high in both lists rise to the top.',
      rank: 'The semantic ranker reads each result against the question and moves the true wide-fit boots up.',
    },
    answer: 'Three boots fit wide feet and cost under $150: Ridgeline WP Boot Wide, $149 [1]; Summit Wide Trek, $145 [2]; and Trail Lite Mid, $99, which is water-resistant rather than fully waterproof [3].',
    memory: 'Try the TrailMax Pro Wide WP at $129, or the Alpine Pro GTX Wide at $139. Both are fully waterproof.',
    wrong: ['“TrailMax Pro Wide WP” is not in the catalogue.', 'Alpine Pro GTX has no wide version and costs $189.'],
  },
  {
    id: 'mug', icon: '☕', title: 'Keep my coffee hot',
    query: 'Something to keep my coffee hot on the train.',
    teaches: 'No product says “keep coffee hot on the train”. Keyword search matches words; vector search matches the need.',
    text: 'keep coffee hot while travelling',
    filters: ['category = drinkware', 'in stock'],
    items: [
      { id: 'm1', icon: '🥤', name: 'Commuter Thermo Mug 400 ml', price: '$24', note: 'vacuum insulated · leak-proof lid', fits: true },
      { id: 'm2', icon: '🧴', name: 'Steel Flask 750 ml', price: '$29', note: 'hot for 12 hours', fits: true },
      { id: 'm3', icon: '🫘', name: 'Hill Roast 1 kg', price: '$27', note: 'coffee beans' },
      { id: 'm4', icon: '🫖', name: 'Coffee press', price: '$35', note: 'kitchen' },
      { id: 'm5', icon: '👜', name: 'Train-print tote', price: '$15', note: 'bags' },
      { id: 'm6', icon: '☕', name: 'Ceramic coffee mug', price: '$9', note: 'not insulated' },
      { id: 'm7', icon: '🧊', name: 'Insulated lunch bag', price: '$19', note: 'bags' },
    ],
    excluded: [{ id: 'm3', reason: 'not drinkware' }, { id: 'm4', reason: 'not drinkware' }, { id: 'm5', reason: 'not drinkware' }, { id: 'm7', reason: 'not drinkware' }],
    keyword: [{ id: 'm6', score: '3.0' }],
    vector: [{ id: 'm1', score: '0.88' }, { id: 'm2', score: '0.86' }, { id: 'm6', score: '0.69' }],
    top: ['m1', 'm2', 'm6'],
    say: {
      rewrite: 'The model adds a category filter, so beans, presses and bags never compete.',
      keyword: 'Keyword search finds one drinkware item containing the word “coffee”: a plain ceramic mug. Wrong answer, right words.',
      vector: 'Vector search finds insulated mugs and flasks. Their descriptions say “vacuum insulated” and “hot for 12 hours”, close in meaning.',
      rrf: 'RRF puts the ceramic mug first because it is the only item in both lists. Fusion alone is not enough here.',
      rank: 'The semantic ranker reads “keep coffee hot” and moves the insulated mug and flask above the ceramic one.',
    },
    answer: 'A vacuum-insulated mug works best: Commuter Thermo Mug, 400 ml, $24, with a leak-proof lid [1]. For longer trips, the Steel Flask keeps drinks hot for 12 hours, $29 [2].',
    memory: 'Get the ThermoGo Travel Mug. It costs $19 and keeps coffee hot for 24 hours.',
    wrong: ['Nestly does not sell a “ThermoGo” mug.', 'No mug in the catalogue claims 24 hours.'],
  },
  {
    id: 'code', icon: '🔤', title: 'An exact product code',
    query: 'Is HR-500G in stock?',
    teaches: 'Embeddings are fuzzy about codes. Keyword search finds the exact SKU; vector search alone picks the wrong coffee.',
    text: 'HR-500G',
    filters: ['in stock'],
    items: [
      { id: 'c1', icon: '☕', name: 'Hill Roast 500 g · HR-500G', price: '$15.50', note: 'medium roast', fits: true },
      { id: 'c2', icon: '☕', name: 'Hill Roast 1 kg · HR-1KG', price: '$27.00', note: 'medium roast' },
      { id: 'c3', icon: '☕', name: 'Ridge Dark 500 g · RD-500G', price: '$14.00', note: 'dark roast' },
      { id: 'c4', icon: '☕', name: 'Hill Roast Decaf 500 g · HRD-500G', price: '$16.00', note: 'decaf' },
      { id: 'c5', icon: '☕', name: 'Valley Light 500 g · VL-500G', price: '$13.00', note: 'light roast' },
    ],
    excluded: [{ id: 'c2', reason: 'out of stock' }],
    keyword: [{ id: 'c1', score: '22.0' }, { id: 'c4', score: '4.0' }],
    vector: [{ id: 'c3', score: '0.74' }, { id: 'c5', score: '0.73' }, { id: 'c4', score: '0.72' }, { id: 'c1', score: '0.71' }],
    top: ['c1', 'c4', 'c3'],
    say: {
      rewrite: 'A product code needs no rewriting. The model keeps it exactly and adds the stock filter.',
      keyword: 'Keyword search matches the exact code “HR-500G” with a very high score.',
      vector: 'To an embedding, every “500 g coffee” looks alike. The exact item comes fourth.',
      rrf: 'RRF still puts the exact match first: it is #1 in one list and present in the other.',
      rank: 'The semantic ranker agrees. The answer is about the right product.',
    },
    answer: 'Yes. HR-500G is Hill Roast 500 g, medium roast, $15.50, and it is in stock [1]. If you want decaf, Hill Roast Decaf 500 g is $16.00 [2].',
    memory: 'HR-500G is our Hill Roast Dark 500 g, $12.99. It is in stock.',
    wrong: ['There is no “Hill Roast Dark”.', 'The price is $15.50, not $12.99.', 'The model cannot know stock at all.'],
  },
];

export const PICK_INDEX: { question: string; options: DesignOption[]; recommended: string } = {
  question: 'The agent found products with search. Where should the prices and stock in its answer come from?',
  recommended: 'Search, then live APIs',
  options: [
    { name: 'Put the catalogue in the prompt', how: 'Paste product names and prices into the system prompt every call.', pros: 'No search service.', cons: 'Huge token bill, hits the context limit at a few hundred products, stale the moment prices change.', when: 'A tiny demo with ten products.', verdict: 'bad', feedback: 'It does not scale past a toy catalogue and every call pays for every product.' },
    { name: 'Straight from the search index', how: 'Index price and stock fields and let the model quote them.', pros: 'One call, fast.', cons: 'The index is updated in batches; price and stock can be minutes or hours old.', when: 'Fields that change rarely: descriptions, sizes, materials.', verdict: 'ok', feedback: 'Fine for descriptions and filters, risky for the price a shopper will pay. A flash sale or a sell-out makes the answer wrong.' },
    { name: 'Search, then live APIs', how: 'Search finds candidate SKUs; get_prices and check_stock give live values for the few that make the answer.', pros: 'Discovery is fast, money and stock are exact.', cons: 'One or two extra tool calls.', when: 'Any answer that states a price or promises stock.', verdict: 'best', feedback: 'Right. Use the index to find, and the source of truth to confirm. Only the top few items need a live check.' },
  ],
};
