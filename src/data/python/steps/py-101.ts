/**
 * PY-101 lesson quests, by lesson slug: short screens, one idea each, mostly
 * watching, dragging and predicting rather than reading.
 * `npm run check:python` runs every trace, predict question, ordered program and code step.
 */
import { py, type Quest, type Step } from '../lessons/types';

export const PY101_QUESTS: Record<string, Quest> = {
  variables: { mission: 'Help a shop app remember the cart total while it keeps changing.', badge: { icon: '🫙', name: 'Box Keeper' } },
};

export const PY101_STEPS: Record<string, Step[]> = {
  variables: [
    { kind: 'trace', title: 'Watch the cart remember', text: 'Tap **Run line** and watch the box.', code: py`
cart = 0
cart = cart + 250
cart = cart + 40
print(cart)
` },
    { kind: 'choice', predict: true, title: 'What does this print?', code: py`
age = 25
print(age)
`, options: ['age', '25', '"25"', 'Nothing'], answer: 1, why: 'print(age) shows what is inside the box, not its label.' },
    { kind: 'sort', title: 'Label or not a label?', text: 'Drag each name into the right bin.', buckets: ['✅ Good name', '🚫 Not allowed'], items: [
      { t: 'total_price', b: 0 }, { t: '2nd_place', b: 1 }, { t: '_count', b: 0 }, { t: 'first-name', b: 1 }, { t: 'class', b: 1 }, { t: 'user2', b: 0 },
    ], why: 'Letters, digits and _ only. No digit at the start, no hyphen (it means minus), no keywords like class.' },
    { kind: 'choice', predict: true, title: 'What does this print?', text: 'The right side of `=` runs first.', code: py`
x = 4
x = x + 3
print(x)
`, options: ['4', '3', '7', 'x + 3'], answer: 2, why: 'Python reads the old x (4), adds 3, then puts 7 back in the box.' },
    { kind: 'fill', title: 'Make a box and show it', template: py`
city ___ "Chennai"
___(city)
`, tokens: ['==', '=', 'input', 'print'], answer: ['=', 'print'], why: 'One = puts a value in. == compares, a different job.' },
    { kind: 'trace', title: 'The swap trick', text: 'Two boxes trade values in one line.', code: py`
a, b = 1, 2
a, b = b, a
print(a, b)
` },
    { kind: 'order', title: 'Build the program', text: 'Make it print: `Alex is 26`', lines: ['name = "Alex"', 'age = 25', 'age = age + 1', 'print(name, "is", age)'], why: 'Make the boxes, change age, then print. Python runs top to bottom.' },
    { kind: 'code', title: 'Boss level: the checkout', text: 'Put `100` in a box called `price`, add `50`, then print it. Expected output: `150`', starter: py`
# write three lines here
`, solution: py`
price = 100
price = price + 50
print(price)
`, test: py`
assert "price" in __code__, "Use a variable called price"
assert __stdout__.strip() == "150", "The output should be 150"
`, hint: 'price = 100, then price = price + 50, then print(price)' },
  ],
};
