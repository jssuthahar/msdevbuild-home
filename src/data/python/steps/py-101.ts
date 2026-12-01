/**
 * PY-101 step-by-step mode, by lesson slug. Short screens, one idea each.
 * `npm run check:python` runs every predict question, ordered program and code step.
 */
import { py, type Step } from '../lessons/types';

export const PY101_STEPS: Record<string, Step[]> = {
  variables: [
    { kind: 'learn', title: 'A variable is a labelled box', text: 'Put a value in the box with `=`. Use the name later to get the value back.', code: py`
age = 25
print(age)
` },
    { kind: 'choice', predict: true, title: 'What does this print?', code: py`
age = 25
print(age)
`, options: ['age', '25', '"25"', 'Nothing'], answer: 1, why: 'print(age) shows the value inside the box, not the name.' },
    { kind: 'learn', title: 'Boxes can change', text: 'Assign again and the old value is replaced. The newest value wins.', code: py`
score = 10
score = 15
print(score)
` },
    { kind: 'choice', predict: true, title: 'What does this print?', text: 'The right side of = runs first.', code: py`
x = 4
x = x + 3
print(x)
`, options: ['4', '3', '7', 'x + 3'], answer: 2, why: 'Python works out x + 3 using the old x (4), gets 7, then stores 7 in x.' },
    { kind: 'fill', title: 'Make a variable and print it', text: 'Tap the pieces to fill the gaps.', template: py`
city ___ "Chennai"
___(city)
`, tokens: ['==', '=', 'input', 'print'], answer: ['=', 'print'], why: 'One = assigns. == compares, which is a different job.' },
    { kind: 'choice', title: 'Which name is a valid variable?', options: ['2nd_place', 'first-name', 'total_price', 'class'], answer: 2, why: 'Names use letters, digits and underscores, cannot start with a digit, and cannot be keywords like class.' },
    { kind: 'order', title: 'Put the program in order', text: 'It should print: Alex is 26', lines: ['name = "Alex"', 'age = 25', 'age = age + 1', 'print(name, "is", age)'], why: 'Create the variables first, change age, then print. Python runs top to bottom.' },
    { kind: 'fill', title: 'Swap two values in one line', template: py`
a = 1
b = 2
a, b = ___, ___
`, tokens: ['a', 'b', '1', '2'], answer: ['b', 'a'], why: 'a, b = b, a builds the pair (2, 1) first, then unpacks it into a and b.' },
    { kind: 'code', title: 'Your turn', text: 'Make a variable price with the value 100, add 50 to it, then print it. The output should be 150.', starter: py`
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
