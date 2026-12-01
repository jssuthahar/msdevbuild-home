/** PY-101 module 8: Collections. Checked by scripts/check-python-lessons.mjs. */
import { py, type Lesson } from './types';

const DOCS = 'https://docs.python.org/3';

export const COLLECTION_LESSONS: Lesson[] = [
  {
    slug: 'lists',
    title: 'Lists',
    seoTitle: 'Python Lists: Add, Remove, Index and Slice',
    description: 'Python lists hold many values in order. Create them, read items by index, add with append, remove with pop and remove, and slice them. Watch it live.',
    answer: 'A list is an ordered collection of values in square brackets, such as ["tea", "milk"]. You read items by position starting at 0, and you can add, change and remove items at any time because lists are mutable. len() tells you how many items it holds.',
    learn: ['Create and index a list', 'Add with append and insert', 'Remove with pop and remove'],
    story: 'A to-do app needs to remember 3 tasks today and 30 tomorrow. One variable per task would never work; one list holds them all.',
    eli10: 'A list is a shelf of numbered boxes. Box 0 is first. You can add boxes at the end, take boxes out, or swap what is in one.',
    tip: '`list.sort()` changes the list and returns None. `x = items.sort()` sets x to None. Use `sorted(items)` when you want a new list.',
    why: 'Almost every program works with groups of things: users, orders, readings. Lists are Python\'s everyday container.',
    explain: [
      '`items[0]` is the first item and `items[-1]` the last. `items[1:3]` slices positions 1 and 2.',
      '`append(x)` adds to the end, `insert(i, x)` adds at a position, `pop()` removes and returns the last item, `remove(x)` deletes the first matching value.',
      'A list can hold mixed types, but in practice lists usually hold one kind of thing.',
    ],
    syntax: py`
items = [a, b, c]
items.append(x)
items.pop()
`,
    code: py`
cart = ["tea", "milk"]
cart.append("bread")
cart.insert(0, "sugar")
print(cart)
last = cart.pop()
print("Removed", last)
cart.remove("milk")
print(cart, len(cart))
`,
    expected: py`
['sugar', 'tea', 'milk', 'bread']
Removed bread
['sugar', 'tea'] 2
`,
    realWorld: 'A music app keeps your queue as a list: songs are appended, the next one is popped from the front, and you can drag one to a new position.',
    challenge: {
      task: 'Start with scores = [40, 75, 90]. Append 60, remove 40, then print the list and its average rounded to 1 decimal place.',
      starter: py`
scores = [40, 75, 90]
# append, remove, then print the list and the average

`,
      hint: 'scores.append(60); scores.remove(40); print(scores); print(round(sum(scores) / len(scores), 1))',
      solution: py`
scores = [40, 75, 90]
scores.append(60)
scores.remove(40)
print(scores)
print(round(sum(scores) / len(scores), 1))
`,
      test: py`
assert scores == [75, 90, 60], "scores should be [75, 90, 60]"
assert __stdout__.strip().splitlines() == ["[75, 90, 60]", "75.0"], "Print the list, then 75.0"
`,
    },
    quiz: [
      { q: 'nums = [5, 6, 7]. What is nums[-1]?', options: ['5', '6', '7', 'Error'], answer: 2, why: '-1 is the last item.' },
      { q: 'What does append do?', options: ['Adds to the start', 'Adds to the end', 'Sorts', 'Removes'], answer: 1, why: 'append adds one item at the end.' },
      { q: 'a = [1, 2, 3]; a.pop(). What is a?', options: ['[1, 2]', '[2, 3]', '[1, 2, 3]', '[]'], answer: 0, why: 'pop removes the last item.' },
      { q: 'What is len(["a", "b", "c"])?', options: ['2', '3', '4', 'Error'], answer: 1, why: 'Three items.' },
      { q: 'Are lists mutable?', options: ['Yes', 'No', 'Only numbers', 'Only once'], answer: 0, why: 'You can change them after creating them.' },
    ],
    faq: [
      { q: 'What is the difference between append and extend in Python?', a: 'append adds one item (even if it is a list, it goes in as one item). extend adds each item of another iterable one by one.' },
      { q: 'How do I copy a list in Python?', a: 'Use new = old.copy() or new = old[:]. Writing new = old makes two names for the same list, so changing one changes the other.' },
    ],
    docs: [{ label: 'More on lists', href: `${DOCS}/tutorial/datastructures.html#more-on-lists` }],
  },
  {
    slug: 'tuples',
    title: 'Tuples',
    seoTitle: 'Python Tuples: Fixed Groups of Values',
    description: 'Python tuples are ordered groups that cannot change. Learn when to use a tuple instead of a list, how to read and unpack it, and why that safety helps.',
    answer: 'A tuple is an ordered group of values in round brackets, such as (12.97, 77.59), that cannot be changed after it is made. Use it for things that belong together and should stay fixed, like coordinates or an RGB colour. You read it like a list, but you cannot append, remove or reassign items.',
    learn: ['Create a tuple', 'Read items like a list', 'Know when fixed is better'],
    story: 'A delivery app stores each shop\'s location as latitude and longitude. If some code accidentally swapped one number, the rider would go to the wrong place. A tuple makes that impossible.',
    eli10: 'A tuple is a sealed lunchbox: you can see what is inside and take a look at each item, but you cannot swap anything once it is packed.',
    tip: 'A tuple with one item needs a comma: `(5,)`. Without it, `(5)` is just the number 5 in brackets.',
    why: 'Fixed data is safer data. Functions also use tuples to return several values at once.',
    explain: [
      '`point = (3, 4)` makes a tuple. `point[0]` reads 3. `point[0] = 9` raises TypeError.',
      'Tuples can be dictionary keys and set members because they never change; lists cannot.',
      '`return name, age` in a function returns a tuple, which you can unpack: `n, a = get_user()`.',
    ],
    syntax: py`
t = (a, b, c)
x, y = (3, 4)
`,
    code: py`
office = (12.97, 77.59)
print("Latitude:", office[0])
lat, lng = office
print(lat, lng)
try:
    office[0] = 0
except TypeError as e:
    print("Cannot change:", e)
`,
    expected: py`
Latitude: 12.97
12.97 77.59
Cannot change: 'tuple' object does not support item assignment
`,
    realWorld: 'Database libraries return each row as a tuple, so the row you read stays exactly as it came from the database.',
    challenge: {
      task: 'Write min_max(nums) that returns a tuple (smallest, largest). Unpack it into low, high for [8, 3, 12, 5] and print them.',
      starter: py`
def min_max(nums):
    return None

low, high = 0, 0
print(low, high)
`,
      hint: 'return min(nums), max(nums), then low, high = min_max([8, 3, 12, 5])',
      solution: py`
def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([8, 3, 12, 5])
print(low, high)
`,
      test: py`
assert min_max([8, 3, 12, 5]) == (3, 12), "min_max should return (3, 12)"
assert isinstance(min_max([1, 2]), tuple), "Return a tuple"
assert __stdout__.strip() == "3 12", "Print 3 12"
`,
    },
    quiz: [
      { q: 'Can you change an item in a tuple?', options: ['Yes', 'No', 'Only the first', 'Only numbers'], answer: 1, why: 'Tuples are immutable.' },
      { q: 'Which makes a one-item tuple?', options: ['(5)', '(5,)', '[5]', 'tuple 5'], answer: 1, why: 'The comma makes it a tuple.' },
      { q: 't = (1, 2, 3). What is t[1]?', options: ['1', '2', '3', 'Error'], answer: 1, why: 'Index 1 is the second item.' },
      { q: 'What does return a, b give the caller?', options: ['A list', 'A tuple', 'Two separate returns', 'Error'], answer: 1, why: 'Comma-separated values form a tuple.' },
      { q: 'Which can be a dictionary key?', options: ['[1, 2]', '(1, 2)', '{1, 2}', '{"a": 1}'], answer: 1, why: 'Only immutable values can be keys.' },
    ],
    faq: [
      { q: 'When should I use a tuple instead of a list?', a: 'Use a tuple for a fixed group whose size and meaning do not change, like (x, y) or (red, green, blue). Use a list for a growing collection of similar items.' },
      { q: 'Are tuples faster than lists?', a: 'Slightly, and they use a little less memory, but choose them for meaning and safety, not speed.' },
    ],
    docs: [{ label: 'Tuples and sequences', href: `${DOCS}/tutorial/datastructures.html#tuples-and-sequences` }],
  },
  {
    slug: 'sets',
    title: 'Sets',
    seoTitle: 'Python Sets: Unique Values and Set Maths',
    description: 'Python sets keep only unique values. Remove duplicates in one line, test membership fast, and use union, intersection and difference. Live examples.',
    answer: 'A set is an unordered collection of unique values in curly brackets, such as {"tea", "milk"}. Adding a value that is already there does nothing, so sets are the quickest way to remove duplicates. They also answer "what do these two groups share?" with & (intersection), | (union) and - (difference).',
    learn: ['Remove duplicates with set()', 'Test membership with in', 'Use &, | and -'],
    story: 'Two teams sent you their attendee lists. Who came to both events? Who came only to one? With sets that is one line each.',
    eli10: 'A set is a sticker album: each sticker can only be in it once. Get a second copy and it does not go in.',
    tip: '`{}` is an empty dictionary, not an empty set. Write `set()` for an empty set.',
    why: 'De-duplicating emails, finding common customers and checking "have I seen this before?" are everyday data jobs.',
    explain: [
      '`set(["a", "b", "a"])` gives `{"a", "b"}`. Order is not kept, so you cannot index a set.',
      '`x in my_set` is very fast even with millions of items.',
      '`a & b` is items in both, `a | b` items in either, `a - b` items in a but not in b.',
    ],
    syntax: py`
s = {a, b}
s.add(x)
a & b    a | b    a - b
`,
    code: py`
emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com"]
unique = set(emails)
print(len(emails), "->", len(unique))
team_a = {"Asha", "Ravi", "Li"}
team_b = {"Ravi", "Li", "Sam"}
print(sorted(team_a & team_b))
print(sorted(team_a - team_b))
print("Sam" in team_b)
`,
    expected: py`
4 -> 3
['Li', 'Ravi']
['Asha']
True
`,
    realWorld: 'Marketing tools use set difference to find customers who signed up but never bought: signed_up - buyers.',
    challenge: {
      task: 'Print, sorted, the tags used in both posts (post1 & post2), then the tags used in either post, sorted.',
      starter: py`
post1 = {"python", "ai", "beginner"}
post2 = {"python", "data", "ai"}
# print both and either, sorted

`,
      hint: 'print(sorted(post1 & post2)), then print(sorted(post1 | post2))',
      solution: py`
post1 = {"python", "ai", "beginner"}
post2 = {"python", "data", "ai"}
print(sorted(post1 & post2))
print(sorted(post1 | post2))
`,
      test: py`
lines = __stdout__.strip().splitlines()
assert lines[0] == "['ai', 'python']", "Tags in both: ['ai', 'python']"
assert lines[1] == "['ai', 'beginner', 'data', 'python']", "Tags in either, sorted"
`,
    },
    quiz: [
      { q: 'len(set([1, 1, 2, 3, 3]))?', options: ['5', '3', '2', '1'], answer: 1, why: 'Duplicates are dropped: {1, 2, 3}.' },
      { q: 'How do you make an empty set?', options: ['{}', 'set()', '[]', '()'], answer: 1, why: '{} is an empty dict.' },
      { q: '{1, 2} & {2, 3}?', options: ['{1, 2, 3}', '{2}', '{1, 3}', '{}'], answer: 1, why: '& keeps items in both.' },
      { q: 'Can you index a set with s[0]?', options: ['Yes', 'No', 'Only numbers', 'Only once'], answer: 1, why: 'Sets have no order.' },
      { q: '{1, 2, 3} - {2}?', options: ['{2}', '{1, 3}', '{1, 2, 3}', 'Error'], answer: 1, why: 'Difference removes 2.' },
    ],
    faq: [
      { q: 'How do I remove duplicates from a list in Python?', a: 'list(set(items)) removes duplicates but loses the order. To keep order use list(dict.fromkeys(items)).' },
      { q: 'Why is checking membership in a set faster than a list?', a: 'Sets use hashing, so Python jumps straight to where a value would be instead of checking every item.' },
    ],
    docs: [{ label: 'Sets', href: `${DOCS}/tutorial/datastructures.html#sets` }],
  },
  {
    slug: 'dictionaries',
    title: 'Dictionaries',
    seoTitle: 'Python Dictionaries: Keys, Values and get()',
    description: 'Python dictionaries store values under keys. Add, update and read entries, use get() with a default, and loop over items(). Watch the labelled boxes fill.',
    answer: 'A dictionary stores values under unique keys, written as {"name": "Asha", "age": 29}. You read a value with its key, d["name"], and add or update with d[key] = value. It is the right tool whenever you look things up by a name instead of a position.',
    learn: ['Create and read a dict', 'Add and update keys', 'Use get() and items()'],
    story: 'A phone book: you never ask for "the 427th entry". You ask for "Ravi" and get his number. That is exactly what a dictionary does.',
    eli10: 'A dictionary is a set of labelled drawers. To find something you read the label, not count the drawers.',
    tip: '`d["missing"]` raises KeyError. `d.get("missing", 0)` returns 0 instead, which is perfect for counting.',
    why: 'JSON from APIs, settings, user profiles and counters are all dictionaries. Real Python code is full of them.',
    explain: [
      'Keys are usually strings or numbers and must be unique. Values can be anything, even lists or other dicts.',
      '`d[key] = value` adds a new key or replaces the old value.',
      '`for key, value in d.items():` loops over both. `d.keys()` and `d.values()` give each side.',
    ],
    syntax: py`
d = {key: value}
d[key] = value
d.get(key, default)
`,
    code: py`
stock = {"tea": 12, "milk": 5}
stock["bread"] = 8
stock["milk"] = stock["milk"] - 2
print(stock)
print("Coffee:", stock.get("coffee", 0))
for item, qty in stock.items():
    print(item, qty)
`,
    expected: py`
{'tea': 12, 'milk': 3, 'bread': 8}
Coffee: 0
tea 12
milk 3
bread 8
`,
    realWorld: 'Every web API response you read in Python (weather, payments, maps) arrives as JSON and becomes a dictionary.',
    challenge: {
      task: 'Count how many times each fruit appears in basket using a dictionary and get(). Print the dictionary.',
      starter: py`
basket = ["apple", "kiwi", "apple", "mango", "kiwi", "apple"]
counts = {}
# count each fruit

print(counts)
`,
      hint: 'for f in basket: counts[f] = counts.get(f, 0) + 1',
      solution: py`
basket = ["apple", "kiwi", "apple", "mango", "kiwi", "apple"]
counts = {}
for f in basket:
    counts[f] = counts.get(f, 0) + 1

print(counts)
`,
      test: py`
assert counts == {"apple": 3, "kiwi": 2, "mango": 1}, "Expected apple 3, kiwi 2, mango 1"
`,
    },
    quiz: [
      { q: 'd = {"a": 1}. What is d["a"]?', options: ['a', '1', '{"a": 1}', 'Error'], answer: 1, why: 'The key "a" holds 1.' },
      { q: 'What does d.get("z", 0) return when "z" is missing?', options: ['None', '0', 'KeyError', '"z"'], answer: 1, why: 'get returns the default.' },
      { q: 'Can a dictionary have two identical keys?', options: ['Yes', 'No, the later one replaces the earlier', 'Only strings', 'Only numbers'], answer: 1, why: 'Keys are unique.' },
      { q: 'Which loops over keys and values together?', options: ['d.keys()', 'd.values()', 'd.items()', 'd.all()'], answer: 2, why: 'items() gives (key, value) pairs.' },
      { q: 'd = {}; d["x"] = 5. What is d?', options: ['{}', '{"x": 5}', '{5: "x"}', 'Error'], answer: 1, why: 'Assigning adds the key.' },
    ],
    faq: [
      { q: 'Are Python dictionaries ordered?', a: 'Yes. Since Python 3.7 dictionaries keep the order in which keys were added.' },
      { q: 'How do I check if a key exists in a dictionary?', a: 'Use if key in d:. It checks keys, not values.' },
    ],
    docs: [{ label: 'Dictionaries', href: `${DOCS}/tutorial/datastructures.html#dictionaries` }],
  },
  {
    slug: 'comprehensions',
    title: 'Comprehensions',
    seoTitle: 'Python List and Dict Comprehensions',
    description: 'Build lists, dicts and sets in one readable line with Python comprehensions, including filtering with if. Compare them with the loop they replace.',
    answer: 'A comprehension builds a new list, dict or set from another collection in one line: [x * 2 for x in nums]. Add if at the end to keep only some items: [x for x in nums if x > 0]. It replaces the common pattern of an empty list, a loop and append.',
    learn: ['Write a list comprehension', 'Filter with if', 'Build dicts and sets the same way'],
    story: 'You have 500 prices and need them all with 18% tax added. The loop takes four lines; a comprehension says it in one, and reads like the sentence you just said.',
    eli10: 'It is like telling a helper: "for every apple in this basket, give me a sliced apple, but only the red ones". One instruction, a whole new basket.',
    tip: 'If a comprehension needs more than one if or a nested loop to read, switch back to a normal loop. Clear beats clever.',
    why: 'Data cleaning and transformation are everywhere, and comprehensions are the idiomatic Python way to do them.',
    explain: [
      '`[expression for item in iterable]` runs expression for each item and collects the results.',
      '`[x for x in nums if x % 2 == 0]` keeps only the items where the condition is True.',
      '`{k: v for k, v in pairs}` builds a dict; `{x for x in items}` builds a set.',
    ],
    syntax: py`
[expr for x in items if condition]
{key: value for x in items}
`,
    code: py`
prices = [100, 250, 40]
with_tax = [round(p * 1.18) for p in prices]
print(with_tax)
cheap = [p for p in prices if p < 200]
print(cheap)
squares = {n: n * n for n in range(1, 4)}
print(squares)
`,
    expected: py`
[118, 295, 47]
[100, 40]
{1: 1, 2: 4, 3: 9}
`,
    realWorld: 'Data pipelines clean thousands of rows with lines like emails = [e.strip().lower() for e in raw if "@" in e].',
    challenge: {
      task: 'Use one list comprehension to make a list of the lengths of the words that have more than 3 letters. Print it.',
      starter: py`
words = ["hi", "python", "code", "is", "fun"]
lengths = []

print(lengths)
`,
      hint: 'lengths = [len(w) for w in words if len(w) > 3]',
      solution: py`
words = ["hi", "python", "code", "is", "fun"]
lengths = [len(w) for w in words if len(w) > 3]

print(lengths)
`,
      test: py`
assert lengths == [6, 4], "Only python (6) and code (4) have more than 3 letters"
line = [l for l in __code__.splitlines() if l.strip().startswith("lengths =")][-1]
assert "for" in line, "Build lengths with a comprehension on one line"
`,
    },
    quiz: [
      { q: '[n * 10 for n in [1, 2]]?', options: ['[1, 2]', '[10, 20]', '[11, 12]', 'Error'], answer: 1, why: 'Each item times 10.' },
      { q: '[n for n in range(6) if n % 2 == 0]?', options: ['[0, 2, 4]', '[1, 3, 5]', '[2, 4, 6]', '[0, 2, 4, 6]'], answer: 0, why: 'Even numbers from 0 to 5.' },
      { q: 'Which builds a dict?', options: ['[k: v for ...]', '{k: v for ...}', '(k, v for ...)', 'dict[k for ...]'], answer: 1, why: 'Curly brackets with key: value.' },
      { q: 'What does a comprehension replace?', options: ['Imports', 'An empty list + loop + append', 'Functions', 'Classes'], answer: 1, why: 'That common three-step pattern.' },
      { q: 'When should you prefer a normal loop?', options: ['Never', 'When the logic gets hard to read', 'Always', 'For lists only'], answer: 1, why: 'Readability first.' },
    ],
    faq: [
      { q: 'Are list comprehensions faster than for loops?', a: 'Usually a little, because the appending happens inside Python itself. Choose them mainly because they are shorter and clearer for simple transformations.' },
      { q: 'What is a generator expression?', a: 'The same syntax with round brackets, (x * 2 for x in nums). It produces values one at a time instead of building the whole list, which saves memory.' },
    ],
    docs: [{ label: 'List comprehensions', href: `${DOCS}/tutorial/datastructures.html#list-comprehensions` }],
  },
  {
    slug: 'unpacking',
    title: 'Unpacking',
    seoTitle: 'Python Unpacking: a, b = and *rest',
    description: 'Unpack lists, tuples and dict items into variables in one line, swap values, and grab the rest with *. Plus enumerate and zip, which return pairs to unpack.',
    answer: 'Unpacking assigns the items of a sequence to several variables at once: name, age = ("Asha", 29). A starred name collects whatever is left, as in first, *rest = scores. It is how Python swaps values, loops over pairs and reads several return values neatly.',
    learn: ['Unpack into several variables', 'Collect the rest with *', 'Loop with enumerate and zip'],
    story: 'A function returns a student\'s name, class and score. Reading result[0], result[1], result[2] is hard to follow. Unpacking gives each one a real name.',
    eli10: 'Unpacking is opening a parcel and putting each thing straight into its own place: shoes on the shelf, book on the desk.',
    tip: 'The number of names must match the number of items, unless one name has a star. Otherwise you get "too many values to unpack".',
    why: 'Clean code gives values names. Unpacking appears in loops, function returns and almost every Python codebase.',
    explain: [
      '`a, b = b, a` swaps two values in one line.',
      '`first, *middle, last = [1, 2, 3, 4]` gives first=1, middle=[2, 3], last=4.',
      '`for i, name in enumerate(names):` and `for a, b in zip(list1, list2):` both unpack pairs in the loop.',
    ],
    syntax: py`
a, b = pair
first, *rest = items
for i, x in enumerate(items): ...
`,
    code: py`
name, city = ("Asha", "Pune")
print(name, "lives in", city)
first, *rest = [90, 85, 70, 60]
print(first, rest)
for place, runner in enumerate(["Li", "Sam"], start=1):
    print(place, runner)
for item, price in zip(["tea", "milk"], [40, 30]):
    print(item, price)
`,
    expected: py`
Asha lives in Pune
90 [85, 70, 60]
1 Li
2 Sam
tea 40
milk 30
`,
    realWorld: 'Reading a CSV row as id, name, email = row makes the next 20 lines of code readable instead of full of row[2].',
    challenge: {
      task: 'Use zip to pair names with marks and print one line per student like: Asha: 91',
      starter: py`
names = ["Asha", "Ravi", "Li"]
marks = [91, 78, 85]
# loop with zip and unpack each pair

`,
      hint: 'for n, m in zip(names, marks): print(f"{n}: {m}")',
      solution: py`
names = ["Asha", "Ravi", "Li"]
marks = [91, 78, 85]
for n, m in zip(names, marks):
    print(f"{n}: {m}")
`,
      test: py`
assert "zip" in __code__, "Use zip"
assert __stdout__.strip().splitlines() == ["Asha: 91", "Ravi: 78", "Li: 85"], "One line per student, like Asha: 91"
`,
    },
    quiz: [
      { q: 'a, b = 1, 2; a, b = b, a. What is a?', options: ['1', '2', '(1, 2)', 'Error'], answer: 1, why: 'The values swap.' },
      { q: 'first, *rest = [1, 2, 3]. What is rest?', options: ['2', '[2, 3]', '(2, 3)', '3'], answer: 1, why: 'The starred name collects a list.' },
      { q: 'What does enumerate give in each loop round?', options: ['Only the item', 'Index and item', 'Only the index', 'Two lists'], answer: 1, why: '(index, item) pairs.' },
      { q: 'list(zip([1, 2], ["a", "b"]))?', options: ['[1, 2, "a", "b"]', '[(1, "a"), (2, "b")]', '[[1, 2], ["a", "b"]]', 'Error'], answer: 1, why: 'zip pairs items by position.' },
      { q: 'x, y = [1, 2, 3] raises?', options: ['Nothing', 'ValueError: too many values to unpack', 'TypeError', 'KeyError'], answer: 1, why: 'Three items, two names.' },
    ],
    faq: [
      { q: 'What does the star mean in a, *b = items?', a: 'It collects all remaining items into a list. Only one name per assignment can have a star.' },
      { q: 'What happens when zip lists have different lengths?', a: 'zip stops at the shortest list. Use itertools.zip_longest to keep going and fill the gaps.' },
    ],
    docs: [{ label: 'enumerate() and zip()', href: `${DOCS}/tutorial/datastructures.html#looping-techniques` }],
  },
  {
    slug: 'sorting-and-searching',
    title: 'Sorting and searching',
    seoTitle: 'Python Sorting and Searching Lists',
    description: 'Sort Python lists with sorted() and sort(), reverse and sort by key, then search with in, index(), count(), min() and max(). Live examples and a leaderboard.',
    answer: 'sorted(items) returns a new sorted list, while items.sort() sorts the list in place. Both take reverse=True and a key function for custom order, such as key=len. To search, use in to check membership, index() to find a position and min() or max() to pick the extremes.',
    learn: ['Sort with sorted() and sort()', 'Sort by key and in reverse', 'Search with in, index, count, min and max'],
    story: 'A game shows the top three scores. You need the scores in order, highest first, and you need to know where a player ranks. That is sorting and searching.',
    eli10: 'Sorting is lining your class up by height. Searching is asking "is Ravi in the line, and where is he standing?".',
    tip: '`items.index(x)` raises ValueError when x is missing. Check `if x in items` first.',
    why: 'Leaderboards, price filters and "find this order" features are sorting and searching underneath.',
    explain: [
      '`sorted(nums, reverse=True)` sorts high to low. `sorted(words, key=len)` sorts by length.',
      'Strings sort alphabetically, with capital letters before lower case. Use `key=str.lower` to ignore case.',
      '`items.count(x)` counts matches; `min()` and `max()` also accept a key.',
    ],
    syntax: py`
sorted(items, key=..., reverse=True)
items.sort()
x in items    items.index(x)
`,
    code: py`
scores = [72, 95, 88, 61, 95]
top = sorted(scores, reverse=True)
print("Top 3:", top[:3])
print("95 appears", scores.count(95), "times")
print("88 is at position", scores.index(88))
print("Lowest:", min(scores))
print(sorted(["kiwi", "Apple", "fig"], key=str.lower))
`,
    expected: py`
Top 3: [95, 95, 88]
95 appears 2 times
88 is at position 2
Lowest: 61
['Apple', 'fig', 'kiwi']
`,
    realWorld: 'Online shops sort products by price, rating or newest with exactly this: sorted(products, key=lambda p: p["price"]).',
    challenge: {
      task: 'players is a list of (name, score) tuples. Print the name of the winner (highest score) and the names sorted by score, highest first.',
      starter: py`
players = [("Asha", 820), ("Ravi", 910), ("Li", 760)]
# print the winner, then names sorted by score (high to low)

`,
      hint: 'max(players, key=lambda p: p[1])[0], then [p[0] for p in sorted(players, key=lambda p: p[1], reverse=True)]',
      solution: py`
players = [("Asha", 820), ("Ravi", 910), ("Li", 760)]
print(max(players, key=lambda p: p[1])[0])
print([p[0] for p in sorted(players, key=lambda p: p[1], reverse=True)])
`,
      test: py`
lines = __stdout__.strip().splitlines()
assert lines[0] == "Ravi", "Ravi has the highest score"
assert lines[1] == "['Ravi', 'Asha', 'Li']", "Names sorted by score, highest first"
`,
    },
    quiz: [
      { q: 'Difference between sorted(x) and x.sort()?', options: ['None', 'sorted returns a new list; sort changes x', 'sort returns a new list', 'sorted only works on strings'], answer: 1, why: 'sort is in place and returns None.' },
      { q: 'sorted([3, 1, 2], reverse=True)?', options: ['[1, 2, 3]', '[3, 2, 1]', '[2, 1, 3]', 'Error'], answer: 1, why: 'Highest first.' },
      { q: '[5, 6, 5].count(5)?', options: ['1', '2', '3', '5'], answer: 1, why: 'Two fives.' },
      { q: '["b", "a"].index("a")?', options: ['0', '1', '"a"', 'Error'], answer: 1, why: '"a" is at position 1.' },
      { q: 'sorted(["bb", "a", "ccc"], key=len)?', options: ['["a", "bb", "ccc"]', '["ccc", "bb", "a"]', '["bb", "a", "ccc"]', 'Error'], answer: 0, why: 'Shortest first.' },
    ],
    faq: [
      { q: 'How do I sort a list of dictionaries in Python?', a: 'Pass a key: sorted(rows, key=lambda r: r["price"]). Add reverse=True for highest first.' },
      { q: 'Is Python sorting stable?', a: 'Yes. Items that compare equal keep their original order, so you can sort by one key and then another.' },
    ],
    docs: [{ label: 'Sorting HOW TO', href: `${DOCS}/howto/sorting.html` }],
  },
];
