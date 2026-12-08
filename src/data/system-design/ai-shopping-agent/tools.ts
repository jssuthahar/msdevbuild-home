/**
 * Lesson 2 data: the tools CartPilot's model can call, the tool-call pipeline cases
 * (Model → Schema check → Policy → Your API → back to the model) and the "how many tools?" picker.
 * Each case plays with tool checks on, and (where it matters) off.
 */
import type { ToolDef, ToolCase } from './types';
import type { DesignOption } from '../mobile/types';

export const TOOLS: ToolDef[] = [
  {
    name: 'search_products', icon: '🔎', risk: 'read',
    desc: 'Find products in the catalogue. Use for any request to browse, find or compare items. Returns at most 10 products with their IDs.',
    params: [
      { name: 'q', type: 'string', rule: 'what the shopper wants, 1–100 chars' },
      { name: 'max_price', type: 'number', rule: 'optional, > 0' },
      { name: 'size', type: 'string', rule: 'optional' },
    ],
    returns: 'products: [{ sku, name, price, rating }]',
  },
  {
    name: 'check_stock', icon: '📦', risk: 'read',
    desc: 'Live stock and delivery date for up to 10 SKUs at a postcode. Use before promising stock or a delivery day.',
    params: [
      { name: 'skus', type: 'string[]', rule: '1–10 SKUs from search results' },
      { name: 'postcode', type: 'string', rule: '5 digits' },
    ],
    returns: '[{ sku, in_stock, arrives }]',
  },
  {
    name: 'get_prices', icon: '🏷️', risk: 'read',
    desc: 'The current price and promotions for SKUs. Always use this for prices; never state a price from memory.',
    params: [{ name: 'skus', type: 'string[]', rule: '1–10 SKUs' }],
    returns: '[{ sku, price, promo }]',
  },
  {
    name: 'add_to_cart', icon: '🛒', risk: 'undo',
    desc: 'Add a product to the shopper’s cart. The price is set by the server. Use only SKUs returned by search_products.',
    params: [
      { name: 'sku', type: 'string', rule: 'must exist in the catalogue' },
      { name: 'qty', type: 'integer', rule: '1–5' },
    ],
    returns: '{ cart_id, items, total }',
  },
  {
    name: 'place_order', icon: '💳', risk: 'money',
    desc: 'Place and pay for the cart. Always requires the shopper’s approval in the app.',
    params: [
      { name: 'cart_id', type: 'string', rule: 'the shopper’s own cart' },
      { name: 'payment', type: 'string', rule: 'a saved method ID' },
    ],
    returns: '{ order_id, status }',
  },
];

export const TOOL_CASES: ToolCase[] = [
  {
    id: 'good', icon: '✅', title: 'A good call', tool: 'search_products',
    ask: 'Running shoes under $100, size 9.',
    teaches: 'The happy path: the model fills a typed form, every check passes, the API answers.',
    end: { on: 'One call, four green stamps. The model gets real products with real SKUs to talk about.' },
    on: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: 'The model does not answer in words. It returns a tool call: a name and JSON arguments.', args: '{\n  "tool": "search_products",\n  "q": "running shoes",\n  "max_price": 100,\n  "size": "9"\n}' },
      { at: 'schema', tone: 'ok', stamp: 'valid ✓', say: 'Schema check: every field has the right type and range, and there are no extra fields.' },
      { at: 'policy', tone: 'ok', stamp: 'read-only ✓', say: 'Policy check: search only reads data, so the agent may call it on its own.' },
      { at: 'api', tone: 'ok', stamp: '200 · 24 hits', say: 'Your API runs the search with the shopper’s filters, exactly like a request from the app.' },
      { at: 'model', tone: 'ok', stamp: '5 products', say: 'The result goes back to the model as data. Now it can answer, using only these products.' },
    ],
  },
  {
    id: 'qty', icon: '🔢', title: 'It asks for 500', tool: 'add_to_cart',
    ask: 'Add the 500 g coffee to my cart.',
    teaches: 'Models misread. The schema catches a wrong value before it reaches your API.',
    end: {
      on: 'The schema rejected qty 500, the model read the error and fixed its own call. One bag in the cart.',
      off: '500 bags of coffee in the cart, $7,750. Nothing checked the number the model wrote.',
    },
    on: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: 'The shopper said “500 g”. The model turns “500” into a quantity.', args: '{\n  "tool": "add_to_cart",\n  "sku": "HR-500G",\n  "qty": 500\n}', bad: 'qty' },
      { at: 'schema', tone: 'bad', stamp: '✗ qty max 5', say: 'Schema check: qty must be an integer from 1 to 5. The call is rejected before it touches the cart.' },
      { at: 'model', tone: 'fix', stamp: 'error returned', say: 'The error goes back to the model as a tool result: “qty must be 1–5”. The model reads it and corrects itself.', args: '{\n  "tool": "add_to_cart",\n  "sku": "HR-500G",\n  "qty": 1\n}' },
      { at: 'schema', tone: 'ok', stamp: 'valid ✓', say: 'The corrected call passes the schema.' },
      { at: 'policy', tone: 'ok', stamp: 'undoable ✓', say: 'Adding to a cart is easy to undo, so no approval is needed.' },
      { at: 'api', tone: 'ok', stamp: '200 · $15.50', say: 'One bag in the cart, priced by the server.' },
      { at: 'model', tone: 'fix', stamp: 'cart updated', say: 'The model tells the shopper what is in the cart. A wrong value cost one retry, not a wrong order.' },
    ],
    off: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: 'The shopper said “500 g”. The model turns “500” into a quantity.', args: '{\n  "tool": "add_to_cart",\n  "sku": "HR-500G",\n  "qty": 500\n}', bad: 'qty' },
      { at: 'schema', tone: 'bad', stamp: 'not checked', say: 'No schema validation. The JSON goes straight on.' },
      { at: 'policy', tone: 'bad', stamp: 'not checked', say: 'No policy check either.' },
      { at: 'api', tone: 'bad', stamp: '200 · $7,750', say: 'The cart API trusts its caller. 500 bags go in the cart.' },
      { at: 'model', tone: 'bad', stamp: '“Added!”', say: 'The model happily reports success. The shopper sees a $7,750 cart, or worse, does not look.' },
    ],
  },
  {
    id: 'price', icon: '🏷️', title: 'The model sets the price', tool: 'add_to_cart',
    ask: 'Add the blue Stride Lite. It was on sale, right?',
    teaches: 'Never let the model send values the server owns. Prices, totals and discounts come from your API.',
    end: {
      on: 'The extra price field was rejected. The server set the real price: $84.15.',
      off: 'The shoes sold for $49.00 because the model wrote a price and the API believed it.',
    },
    on: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: 'The shopper mentions a sale. The model “helpfully” adds a price it remembers wrongly.', args: '{\n  "tool": "add_to_cart",\n  "sku": "STR-9B",\n  "qty": 1,\n  "price": 49.00\n}', bad: 'price' },
      { at: 'schema', tone: 'bad', stamp: '✗ unknown field', say: 'The schema has no price field and rejects extra fields (additionalProperties: false).' },
      { at: 'model', tone: 'fix', stamp: 'error returned', say: 'The model learns that price is not its job and calls again without it.', args: '{\n  "tool": "add_to_cart",\n  "sku": "STR-9B",\n  "qty": 1\n}' },
      { at: 'schema', tone: 'ok', stamp: 'valid ✓', say: 'Clean call.' },
      { at: 'policy', tone: 'ok', stamp: 'undoable ✓', say: 'No approval needed for a cart.' },
      { at: 'api', tone: 'ok', stamp: '200 · $84.15', say: 'The server looks up the real price and the real promo: $99 −15%.' },
      { at: 'model', tone: 'fix', stamp: 'real price', say: 'The model repeats the server’s price. It can be wrong about sales; the cart cannot.' },
    ],
    off: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: 'The shopper mentions a sale. The model “helpfully” adds a price it remembers wrongly.', args: '{\n  "tool": "add_to_cart",\n  "sku": "STR-9B",\n  "qty": 1,\n  "price": 49.00\n}', bad: 'price' },
      { at: 'schema', tone: 'bad', stamp: 'not checked', say: 'Extra fields pass straight through.' },
      { at: 'policy', tone: 'bad', stamp: 'not checked', say: 'Nothing stops it here either.' },
      { at: 'api', tone: 'bad', stamp: '200 · $49.00', say: 'An old endpoint accepts a price from the caller “for staff tools”. The model is now a caller.' },
      { at: 'model', tone: 'bad', stamp: '“Only $49!”', say: 'Every shopper who mentions a sale now gets a discount the model made up.' },
    ],
  },
  {
    id: 'ghost', icon: '👻', title: 'A product that does not exist', tool: 'add_to_cart',
    ask: 'Add the waterproof version of those shoes.',
    teaches: 'The model invents a plausible SKU. Your API is the truth, and its error must reach the model.',
    end: {
      on: 'The API said “no such SKU”, the error reached the model, and it found the real product.',
      off: 'The error was swallowed. The model told the shopper “Added!” and the cart was empty.',
    },
    on: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: 'There is no waterproof Stride Lite. The model makes up a SKU that looks right.', args: '{\n  "tool": "add_to_cart",\n  "sku": "STR-9B-WP",\n  "qty": 1\n}', bad: 'sku' },
      { at: 'schema', tone: 'ok', stamp: 'valid ✓', say: 'The shape is fine: a string and a number. A schema cannot know which SKUs exist.' },
      { at: 'policy', tone: 'ok', stamp: 'undoable ✓', say: 'Carts are low risk.' },
      { at: 'api', tone: 'bad', stamp: '✗ 404 no SKU', say: 'Your API checks the catalogue: this product does not exist.' },
      { at: 'model', tone: 'fix', stamp: 'error returned', say: 'The 404 goes back as a tool result. The model searches instead of guessing.', args: '{\n  "tool": "search_products",\n  "q": "waterproof running shoes",\n  "size": "9"\n}' },
      { at: 'schema', tone: 'ok', stamp: 'valid ✓', say: 'A search call this time.' },
      { at: 'policy', tone: 'ok', stamp: 'read-only ✓', say: 'Reading is always allowed.' },
      { at: 'api', tone: 'ok', stamp: '200 · 3 hits', say: 'Three real waterproof shoes in size 9.' },
      { at: 'model', tone: 'fix', stamp: 'real options', say: 'The model offers real products: “Stride Lite has no waterproof version, but these three are.”' },
    ],
    off: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: 'There is no waterproof Stride Lite. The model makes up a SKU that looks right.', args: '{\n  "tool": "add_to_cart",\n  "sku": "STR-9B-WP",\n  "qty": 1\n}', bad: 'sku' },
      { at: 'schema', tone: 'ok', stamp: 'not checked', say: 'No checks, but the shape was fine anyway.' },
      { at: 'policy', tone: 'ok', stamp: 'not checked', say: 'Nothing here.' },
      { at: 'api', tone: 'bad', stamp: '✗ 404 no SKU', say: 'The API returns 404. The agent code catches the error and returns an empty result.' },
      { at: 'model', tone: 'bad', stamp: '“Added!”', say: 'An empty result looks like success to the model. It tells the shopper the shoes are in the cart. They are not.' },
    ],
  },
  {
    id: 'pay', icon: '💳', title: 'It tries to pay', tool: 'place_order',
    ask: 'Great, that’s all I need.',
    teaches: 'Money tools pause for the shopper. The policy step, not the prompt, enforces it.',
    end: {
      on: 'The policy paused the call. The shopper saw the total and tapped Confirm. Their click, their money.',
      off: 'The model read “that’s all” as “buy it” and paid. The shopper meant “that’s all my questions”.',
    },
    on: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: '“That’s all I need” is ambiguous. The model decides to finish the purchase.', args: '{\n  "tool": "place_order",\n  "cart_id": "c_81",\n  "payment": "visa_4242"\n}' },
      { at: 'schema', tone: 'ok', stamp: 'valid ✓', say: 'A well-formed call.' },
      { at: 'policy', tone: 'ask', stamp: '⏸ needs approval', say: 'Policy: place_order is a money tool. It never runs on the model’s word; the app shows the shopper a confirm card.' },
      { at: 'api', tone: 'fix', stamp: 'approved ✓', say: 'The shopper checks $84.15 and taps Confirm. The app calls the Orders API with the shopper’s own token.' },
      { at: 'model', tone: 'fix', stamp: 'order A1042', say: 'The model reports the order the shopper approved.' },
    ],
    off: [
      { at: 'model', tone: 'ok', stamp: 'tool call', say: '“That’s all I need” is ambiguous. The model decides to finish the purchase.', args: '{\n  "tool": "place_order",\n  "cart_id": "c_81",\n  "payment": "visa_4242"\n}' },
      { at: 'schema', tone: 'ok', stamp: 'not checked', say: 'The call is well formed anyway.' },
      { at: 'policy', tone: 'bad', stamp: 'no approval', say: 'The system prompt says “always ask before paying”. Prompts are advice; nothing enforces it.' },
      { at: 'api', tone: 'bad', stamp: '200 · charged', say: 'The card is charged $84.15.' },
      { at: 'model', tone: 'bad', stamp: '“Ordered!”', say: 'The shopper wanted to keep browsing. Now they want a refund, and they no longer trust the assistant.' },
    ],
  },
];

export const PICK_TOOLS: { question: string; options: DesignOption[]; recommended: string } = {
  question: 'Your agent needs to search, check stock, show prices, edit the cart and order. How do you shape the tools?',
  recommended: 'A few focused tools',
  options: [
    { name: 'One “do anything” tool', how: 'One tool, call_api(method, path, body), that can reach every endpoint.', pros: 'Quick to build.', cons: 'The model writes raw URLs and bodies; nothing can be validated or limited per action; one bad call reaches anything.', when: 'Never in production.', verdict: 'bad', feedback: 'This hands the model your whole API. You cannot check arguments, limit risk or require approval for one action.' },
    { name: 'A few focused tools', how: '5–10 tools, one per job, each with a clear description, a strict schema and a risk level.', pros: 'Easy for the model to choose, easy to validate, approval only where money moves.', cons: 'You design and maintain each schema.', when: 'Almost every agent.', verdict: 'best', feedback: 'Right. Small, sharp tools are easier for the model to pick and for you to check.' },
    { name: 'A tool for every endpoint', how: 'Generate 60 tools from the OpenAPI spec, one per endpoint.', pros: 'Complete coverage, no design work.', cons: 'The model must choose among 60 similar tools; wrong picks rise, tokens rise, admin endpoints leak in.', when: 'Internal tools with a careful allow list.', verdict: 'ok', feedback: 'It works for some internal agents, but more tools means more wrong picks and more tokens. Curate the list.' },
  ],
};
