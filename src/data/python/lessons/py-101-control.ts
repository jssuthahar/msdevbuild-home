/** PY-101 modules 5–6: Conditions and Loops. Checked by scripts/check-python-lessons.mjs. */
import { py, type Lesson } from './types';

const DOCS = 'https://docs.python.org/3';

export const CONTROL_LESSONS: Lesson[] = [
  /* ------------------------------------------------------------ Conditions */
  {
    slug: 'if-elif-else',
    title: 'if, elif and else',
    seoTitle: 'Python if, elif, else: Decisions in Code',
    description: 'Make decisions in Python with if, elif and else. See which branch runs, why indentation matters, and practise with a live grading challenge.',
    answer: 'An if statement runs a block of code only when its condition is True. elif checks another condition when the ones before it were False, and else runs when none of them were. Python checks from the top and runs only the first branch that matches.',
    learn: ['Write if, elif and else', 'Know that only one branch runs', 'Indent blocks correctly'],
    story: 'A shop gives free delivery over ₹499, ₹40 delivery over ₹199, and ₹80 below that. Every order needs exactly one of those answers, picked automatically.',
    eli10: 'It is like a traffic light: if it is green, go; else if it is yellow, slow down; otherwise stop. You only ever do one of them.',
    tip: 'Order matters. Put the most specific condition first: if you check `score >= 50` before `score >= 90`, a score of 95 never reaches the 90 branch.',
    why: 'Every program that reacts to data, from a login screen to a game, makes decisions. if/elif/else is how Python makes them.',
    explain: [
      'The condition after `if` is anything that is True or False. A colon ends the line, and the block underneath is indented by four spaces.',
      '`elif` means "else if". Python tries each condition in order and stops at the first True one. The rest are skipped.',
      '`else` has no condition. It catches everything that did not match. You can leave it out if nothing should happen.',
    ],
    syntax: py`
if condition:
    ...
elif other_condition:
    ...
else:
    ...
`,
    code: py`
total = 350
if total >= 500:
    delivery = 0
elif total >= 200:
    delivery = 40
else:
    delivery = 80
print("Delivery:", delivery)
print("Pay:", total + delivery)
`,
    expected: py`
Delivery: 40
Pay: 390
`,
    realWorld: 'Banks use the same shape to set interest rates by balance band, and HR systems use it to pick tax slabs.',
    challenge: {
      task: 'Set grade for score = 72: "A" for 90 and above, "B" for 75 and above, "C" for 50 and above, otherwise "F". Print the grade.',
      starter: py`
score = 72
grade = ""
# set grade with if / elif / else

print(grade)
`,
      hint: 'Check 90 first, then 75, then 50, then else.',
      solution: py`
score = 72
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
elif score >= 50:
    grade = "C"
else:
    grade = "F"

print(grade)
`,
      test: py`
assert __stdout__.strip() == "C", "72 should give C"
for s, want in [(95, "A"), (75, "B"), (50, "C"), (10, "F")]:
    out = __run_with__([], {r"score\s*=\s*72": f"score = {s}"})
    assert out.strip() == want, f"A score of {s} should give {want}, yours gives {out.strip()}"
`,
    },
    quiz: [
      { q: 'How many branches of an if/elif/else chain run?', options: ['All that are True', 'At most one', 'Always two', 'None'], answer: 1, why: 'Python runs the first matching branch and skips the rest.' },
      { q: 'What ends the if line?', options: ['A semicolon', 'A colon', 'then', 'Curly brace'], answer: 1, why: 'Python uses a colon, then an indented block.' },
      { q: 'x = 5. What prints? if x > 3: print("big") else: print("small")', options: ['big', 'small', 'big small', 'Error'], answer: 0, why: '5 > 3 is True, so the if branch runs.' },
      { q: 'When does else run?', options: ['Always', 'When every condition above was False', 'When the first condition is True', 'Never'], answer: 1, why: 'else catches everything nothing else matched.' },
      { q: 'Which keyword means "else if" in Python?', options: ['elseif', 'else if', 'elif', 'elsif'], answer: 2, why: 'Python spells it elif.' },
    ],
    faq: [
      { q: 'What is the difference between if and elif in Python?', a: 'Each if starts a new check that always runs. elif belongs to the if above it and only runs when everything before it in the chain was False.' },
      { q: 'Does Python have switch statements?', a: 'Python 3.10 added match/case, which works like a more powerful switch. For simple ranges, if/elif/else is still the usual choice.' },
    ],
    docs: [{ label: 'if statements', href: `${DOCS}/tutorial/controlflow.html#if-statements` }],
  },
  {
    slug: 'nested-conditions',
    title: 'Nested conditions',
    seoTitle: 'Nested if in Python, and When to Use and/or',
    description: 'Put one if inside another in Python, and learn when to flatten nested conditions with and/or. Live examples and a ticket-pricing challenge.',
    answer: 'A nested condition is an if inside another if, so the inner check only happens when the outer one is True. It suits decisions that come in stages. When nesting gets deep, combining conditions with and/or is usually clearer.',
    learn: ['Nest one if inside another', 'Read indentation levels', 'Flatten with and / or'],
    story: 'A cinema checks your ticket first. Only if you have one does it check your age for the 18+ film. That second question only matters after the first.',
    eli10: 'First the guard asks "do you have a ticket?". Only if you say yes does he ask "how old are you?". The second question sits inside the first.',
    tip: 'More than two levels deep is a warning sign. Try returning early, or join the checks with `and` so the code reads like a sentence.',
    why: 'Real rules come in layers: is the user signed in, and if so, are they an admin? Nesting expresses that order.',
    explain: [
      'Each level of nesting adds four more spaces. The inner `if` only runs when the outer condition is True.',
      '`if a: if b:` does the same as `if a and b:` when there is no else for the outer check. The flat version is easier to read.',
      'Keep nesting when the inner branch needs its own else, such as a different message for "has ticket but too young".',
    ],
    syntax: py`
if outer:
    if inner:
        ...
    else:
        ...
`,
    code: py`
has_ticket = True
age = 16
if has_ticket:
    if age >= 18:
        print("Enjoy the film")
    else:
        print("Sorry, this film is 18+")
else:
    print("Please buy a ticket")
`,
    expected: py`
Sorry, this film is 18+
`,
    realWorld: 'Checkout code checks the cart is not empty, then whether the card is valid, then whether there is stock, each step inside the last.',
    challenge: {
      task: 'Ticket price: children under 12 pay 100. Everyone else pays 200, but members pay 150. Use age = 30 and member = True, and print the price.',
      starter: py`
age = 30
member = True
price = 0
# work out the price

print(price)
`,
      hint: 'if age < 12: price = 100, else: then inside, check member.',
      solution: py`
age = 30
member = True
if age < 12:
    price = 100
else:
    if member:
        price = 150
    else:
        price = 200

print(price)
`,
      test: py`
assert __stdout__.strip() == "150", "A 30-year-old member pays 150"
cases = [(8, True, "100"), (8, False, "100"), (30, False, "200"), (40, True, "150")]
for a, m, want in cases:
    out = __run_with__([], {r"age\s*=\s*30": f"age = {a}", r"member\s*=\s*True": f"member = {m}"})
    assert out.strip() == want, f"age {a}, member {m} should pay {want}, yours prints {out.strip()}"
`,
    },
    quiz: [
      { q: 'When does an inner if run?', options: ['Always', 'Only when the outer condition is True', 'Only when the outer condition is False', 'Before the outer if'], answer: 1, why: 'It lives inside the outer block.' },
      { q: 'Which is the same as `if a:` then `if b:` (no else)?', options: ['if a or b:', 'if a and b:', 'if not a:', 'if a == b:'], answer: 1, why: 'Both must be True for the inner block to run.' },
      { q: 'How many spaces does each nesting level usually add?', options: ['1', '2', '4', '8'], answer: 2, why: 'PEP 8 recommends four spaces per level.' },
      { q: 'x = 3. if x > 0: if x > 5: print("A") else: print("B"). What prints?', options: ['A', 'B', 'Nothing', 'A B'], answer: 1, why: 'Outer is True, inner is False, so the inner else prints B.' },
      { q: 'Why avoid very deep nesting?', options: ['It is slower', 'It is hard to read', 'Python forbids it', 'It uses more memory'], answer: 1, why: 'Readability. Flatten with and/or or early returns.' },
    ],
    faq: [
      { q: 'How deep can if statements be nested in Python?', a: 'There is no practical limit, but more than two or three levels is hard to read. Combine conditions with and/or, or move parts into functions.' },
      { q: 'Is nested if slower than and?', a: 'No meaningful difference. Choose whichever is clearer to read.' },
    ],
    docs: [{ label: 'Boolean operations', href: `${DOCS}/library/stdtypes.html#boolean-operations-and-or-not` }],
  },
  {
    slug: 'match-statements',
    title: 'match statements',
    seoTitle: 'Python match case (Switch) with Examples',
    description: 'Python match/case explained: compare a value against patterns, combine cases with |, and catch everything with _. Live code and a command-router challenge.',
    answer: 'A match statement compares one value against a list of case patterns and runs the first one that fits. It is Python\'s version of a switch, added in Python 3.10. The case _ pattern catches anything that did not match.',
    learn: ['Write match and case', 'Combine cases with |', 'Use _ as the default'],
    story: 'A chatbot gets one-word commands: "help", "start", "stop", "quit". A long if/elif chain works, but match lists every command neatly in one place.',
    eli10: 'It is like a sorting machine for letters: it looks at each one and drops it into the box with the matching label. Anything without a label goes into the "other" box.',
    tip: '`case _:` must come last. Anything below it can never run, because `_` matches everything.',
    why: 'Command menus, status codes and message types are everywhere. match makes long lists of options easy to read.',
    explain: [
      '`match value:` starts the block. Each `case pattern:` is checked from top to bottom, and only the first match runs.',
      '`case "start" | "go":` matches either word. The `|` means "or" inside a pattern.',
      '`case _:` is the wildcard. It always matches, so it works like else.',
    ],
    syntax: py`
match value:
    case "a":
        ...
    case "b" | "c":
        ...
    case _:
        ...
`,
    code: py`
command = "go"
match command:
    case "start" | "go":
        print("Starting...")
    case "stop":
        print("Stopping.")
    case _:
        print("Unknown command:", command)
`,
    expected: py`
Starting...
`,
    realWorld: 'Web servers route requests and games handle key presses with exactly this shape: one value, many possible actions.',
    challenge: {
      task: 'Use match on day to print "Weekend" for "sat" or "sun", "Workday" for anything else. day = "sun".',
      starter: py`
day = "sun"
# write a match statement

`,
      hint: 'case "sat" | "sun": print("Weekend"), then case _: print("Workday")',
      solution: py`
day = "sun"
match day:
    case "sat" | "sun":
        print("Weekend")
    case _:
        print("Workday")
`,
      test: py`
assert "match" in __code__, "Use a match statement"
assert __stdout__.strip() == "Weekend", "sun is a weekend day"
for d, want in [("sat", "Weekend"), ("mon", "Workday"), ("fri", "Workday")]:
    out = __run_with__([], {r'day\s*=\s*"sun"': f'day = "{d}"'})
    assert out.strip() == want, f'"{d}" should print {want}'
`,
    },
    quiz: [
      { q: 'Which Python version added match?', options: ['3.6', '3.8', '3.10', '2.7'], answer: 2, why: 'Structural pattern matching arrived in Python 3.10.' },
      { q: 'What does case _ do?', options: ['Matches only an empty string', 'Matches anything', 'Raises an error', 'Matches None'], answer: 1, why: '_ is the wildcard pattern.' },
      { q: 'How do you match "y" or "yes" in one case?', options: ['case "y", "yes":', 'case "y" or "yes":', 'case "y" | "yes":', 'case ["y", "yes"]:'], answer: 2, why: 'Use | between patterns.' },
      { q: 'How many cases run when several could match?', options: ['All of them', 'The first matching one', 'The last one', 'None'], answer: 1, why: 'Like if/elif, only the first match runs.' },
      { q: 'Where should case _ go?', options: ['First', 'Anywhere', 'Last', 'It is not allowed'], answer: 2, why: 'It matches everything, so cases after it never run.' },
    ],
    faq: [
      { q: 'Is match the same as switch in Python?', a: 'It does what switch does and more: it can also match the shape of lists, tuples, dictionaries and objects. For plain values it reads like a switch.' },
      { q: 'Should I use match or if/elif?', a: 'Use match when you compare one value against many fixed options. Use if/elif for ranges and comparisons like score >= 90.' },
    ],
    docs: [{ label: 'match statements', href: `${DOCS}/tutorial/controlflow.html#match-statements` }],
  },

  /* ------------------------------------------------------------ Loops */
  {
    slug: 'for-loops-and-range',
    title: 'for loops and range()',
    seoTitle: 'Python for Loop and range() with Examples',
    description: 'Repeat code with Python for loops: loop over lists and strings, count with range(start, stop, step), and watch each round animate live.',
    answer: 'A for loop runs a block once for each item in a sequence, such as a list, a string or a range of numbers. range(5) gives 0 to 4, and range(start, stop, step) lets you choose where to start, where to stop and how far to jump. The stop number is never included.',
    learn: ['Loop over a list or string', 'Count with range()', 'Use start, stop and step'],
    story: 'You need to send 30 reminder emails. Writing 30 print lines is silly. A loop writes one and repeats it 30 times.',
    eli10: 'A loop is like a teacher calling the register: the same question for every name on the list, one at a time, until the list ends.',
    scene: { id: 'py-for-loop', caption: 'for fruit in fruits: each item comes along in turn, the same block runs for it, and the loop ends when the list does.' },
    tip: '`range(1, 10)` stops at 9. If you want 1 to 10, write `range(1, 11)`.',
    why: 'Computers are great at repeating work. Every report, every list of results and every game frame uses loops.',
    explain: [
      '`for name in names:` takes each item in turn and runs the indented block with `name` set to it.',
      '`range(5)` produces 0, 1, 2, 3, 4. `range(2, 6)` produces 2 to 5. `range(0, 10, 2)` counts in twos.',
      'A string is a sequence too: `for ch in "hi":` loops over each character.',
    ],
    syntax: py`
for item in sequence:
    ...
for i in range(start, stop, step):
    ...
`,
    code: py`
fruits = ["apple", "mango", "kiwi"]
for fruit in fruits:
    print("I like", fruit)

for n in range(1, 6, 2):
    print(n)
`,
    expected: py`
I like apple
I like mango
I like kiwi
1
3
5
`,
    realWorld: 'A payroll script loops over every employee and works out each salary. One loop, any number of employees.',
    challenge: {
      task: 'Print the 7 times table from 7 x 1 to 7 x 5, one line each, like: 7 x 1 = 7',
      starter: py`
n = 7
# use a for loop with range

`,
      hint: 'for i in range(1, 6): print(f"{n} x {i} = {n * i}")',
      solution: py`
n = 7
for i in range(1, 6):
    print(f"{n} x {i} = {n * i}")
`,
      test: py`
assert "for" in __code__, "Use a for loop"
lines = __stdout__.strip().splitlines()
assert lines == [f"7 x {i} = {7 * i}" for i in range(1, 6)], "Expected 5 lines from 7 x 1 = 7 to 7 x 5 = 35"
out = __run_with__([], {r"n\s*=\s*7": "n = 3"})
assert out.strip().splitlines()[-1] == "3 x 5 = 15", "Use n in the loop, not the number 7"
`,
    },
    quiz: [
      { q: 'What does range(4) produce?', options: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '4'], answer: 1, why: 'It starts at 0 and stops before 4.' },
      { q: 'What does range(2, 10, 3) produce?', options: ['2, 5, 8', '2, 5, 8, 11', '3, 6, 9', '2, 3, 4'], answer: 0, why: 'Start at 2, add 3 each time, stop before 10.' },
      { q: 'How many times does `for c in "cat":` run?', options: ['1', '2', '3', '0'], answer: 2, why: 'Once per character.' },
      { q: 'Is the stop value included in range?', options: ['Yes', 'No', 'Only for negatives', 'Only with a step'], answer: 1, why: 'range stops just before stop.' },
      { q: 'Which prints 1 to 3?', options: ['for i in range(3): print(i)', 'for i in range(1, 3): print(i)', 'for i in range(1, 4): print(i)', 'for i in range(0, 3): print(i)'], answer: 2, why: 'range(1, 4) gives 1, 2, 3.' },
    ],
    faq: [
      { q: 'How do I loop with an index in Python?', a: 'Use enumerate: for i, item in enumerate(items): gives you the position and the item together. It is clearer than range(len(items)).' },
      { q: 'Can range count backwards?', a: 'Yes, with a negative step: range(5, 0, -1) gives 5, 4, 3, 2, 1.' },
    ],
    docs: [{ label: 'for statements', href: `${DOCS}/tutorial/controlflow.html#for-statements` }, { label: 'range()', href: `${DOCS}/library/stdtypes.html#range` }],
  },
  {
    slug: 'while-loops',
    title: 'while loops',
    seoTitle: 'Python while Loop: Repeat Until Done',
    description: 'Python while loops repeat while a condition stays True. Learn counters, loops that wait for the right answer, and how to avoid infinite loops.',
    answer: 'A while loop repeats its block as long as its condition is True, checking before every round. Use it when you do not know in advance how many rounds you need. Something inside the loop must eventually make the condition False, or it runs forever.',
    learn: ['Write a while loop', 'Update the condition inside the loop', 'Avoid infinite loops'],
    story: 'A savings app asks: how many months until I reach ₹10,000 if I save ₹1,500 a month? You do not know the number of rounds; you only know when to stop.',
    eli10: 'It is like eating sweets "while there are still sweets in the bag". You keep going until the bag is empty, however many there were.',
    tip: 'If a while loop never ends, check that the variable in the condition actually changes inside the loop.',
    why: 'Games run while the player is alive, servers run while they are switched on, and retries run until something works.',
    explain: [
      'Python checks the condition first. If it is True the block runs, then Python checks again.',
      'Usually a variable changes inside the loop, such as `count = count + 1`, so the condition becomes False one day.',
      'In this editor a loop that never ends is stopped after a few seconds. On your own computer press Ctrl+C.',
    ],
    syntax: py`
while condition:
    ...
`,
    code: py`
savings = 0
months = 0
while savings < 10000:
    savings = savings + 1500
    months = months + 1
print("Months:", months)
print("Saved:", savings)
`,
    expected: py`
Months: 7
Saved: 10500
`,
    realWorld: 'Download managers retry a failed download while attempts are under 3, then give up and tell you.',
    challenge: {
      task: 'A population of 100 bacteria doubles every hour. Use a while loop to find how many hours until it reaches at least 5000. Print the hours.',
      starter: py`
bacteria = 100
hours = 0
# use a while loop

print(hours)
`,
      hint: 'while bacteria < 5000: double it and add 1 to hours.',
      solution: py`
bacteria = 100
hours = 0
while bacteria < 5000:
    bacteria = bacteria * 2
    hours = hours + 1

print(hours)
`,
      test: py`
assert "while" in __code__, "Use a while loop"
assert __stdout__.strip() == "6", "100 doubles to 6400 after 6 hours"
`,
    },
    quiz: [
      { q: 'When does a while loop stop?', options: ['After 10 rounds', 'When its condition is False', 'When it prints', 'Never'], answer: 1, why: 'It runs while the condition is True.' },
      { q: 'x = 0; while x < 3: x += 1. What is x after?', options: ['2', '3', '4', '0'], answer: 1, why: 'It stops once x reaches 3.' },
      { q: 'What causes an infinite loop?', options: ['Using print', 'A condition that never becomes False', 'Using range', 'A colon'], answer: 1, why: 'Nothing changes the condition, so it stays True.' },
      { q: 'When is the condition checked?', options: ['Only once', 'Before every round', 'After the loop', 'Randomly'], answer: 1, why: 'Every round starts with the check.' },
      { q: 'Best loop when you do not know how many rounds?', options: ['for with range', 'while', 'Neither', 'match'], answer: 1, why: 'while stops on a condition, not a count.' },
    ],
    faq: [
      { q: 'When should I use while instead of for in Python?', a: 'Use for when you loop over a known collection or count. Use while when you stop on a condition and do not know how many rounds it will take.' },
      { q: 'How do I stop an infinite loop?', a: 'Press Ctrl+C in a terminal. In code, make sure the condition can become False, or use break when the job is done.' },
    ],
    docs: [{ label: 'while statement', href: `${DOCS}/reference/compound_stmts.html#the-while-statement` }],
  },
  {
    slug: 'break-continue-else',
    title: 'break, continue and loop else',
    seoTitle: 'Python break, continue and Loop else',
    description: 'Control Python loops: break stops a loop early, continue skips a round, and a loop else runs when nothing was found. Live examples and a search challenge.',
    answer: 'break ends a loop immediately, continue skips the rest of the current round and goes to the next one. A loop can also have an else block, which runs only if the loop finished without hitting break. Together they cover "stop when found" and "skip this one".',
    learn: ['Stop a loop with break', 'Skip a round with continue', 'Use for ... else for searches'],
    story: 'You are scanning 1,000 orders for the first one over ₹50,000. Once you find it, there is no reason to read the other 999.',
    eli10: 'break is "found it, stop looking". continue is "not this one, next please".',
    tip: 'The else on a loop is easy to misread: it means "no break happened", not "the loop was empty".',
    why: 'Searching, skipping bad data and stopping early are everyday jobs. These three keywords make them short and clear.',
    explain: [
      '`break` jumps straight out of the nearest loop. Code after the loop runs next.',
      '`continue` jumps back to the top for the next item, skipping the rest of the block for this one.',
      '`for ... else:` runs the else block only when the loop ended normally. It is perfect for "not found" messages.',
    ],
    syntax: py`
for item in items:
    if skip_this:
        continue
    if found_it:
        break
else:
    ...  # no break happened
`,
    code: py`
orders = [1200, -5, 800, 52000, 300]
for amount in orders:
    if amount < 0:
        print("Skipping bad value", amount)
        continue
    if amount > 50000:
        print("Big order found:", amount)
        break
else:
    print("No big order")
`,
    expected: py`
Skipping bad value -5
Big order found: 52000
`,
    realWorld: 'Log scanners skip blank lines with continue and stop at the first critical error with break.',
    challenge: {
      task: 'Find the first number divisible by 7 in nums and print "Found 21". If none is divisible by 7, print "None". Use break and a loop else.',
      starter: py`
nums = [4, 10, 21, 30, 35]
# search with a for loop, break and else

`,
      hint: 'if n % 7 == 0: print("Found", n); break, then else: print("None")',
      solution: py`
nums = [4, 10, 21, 30, 35]
for n in nums:
    if n % 7 == 0:
        print("Found", n)
        break
else:
    print("None")
`,
      test: py`
assert "break" in __code__ and "else" in __code__, "Use break and a loop else"
assert __stdout__.strip() == "Found 21", "The first multiple of 7 is 21"
out = __run_with__([], {r"nums\s*=\s*\[[^\]]*\]": "nums = [1, 2, 3]"})
assert out.strip() == "None", "With no multiples of 7 it should print None"
`,
    },
    quiz: [
      { q: 'What does break do?', options: ['Skips one round', 'Ends the loop', 'Restarts the loop', 'Ends the program'], answer: 1, why: 'It leaves the nearest loop immediately.' },
      { q: 'What does continue do?', options: ['Ends the loop', 'Skips to the next round', 'Pauses', 'Repeats the round'], answer: 1, why: 'The rest of this round is skipped.' },
      { q: 'When does a for loop\'s else run?', options: ['Always', 'If the loop ended without break', 'If break ran', 'If the list is empty only'], answer: 1, why: 'else means no break happened.' },
      { q: 'for i in range(5): if i == 2: continue; print(i). What prints?', options: ['0 1 2 3 4', '0 1 3 4', '0 1', '2'], answer: 1, why: 'continue skips printing 2.' },
      { q: 'for i in range(5): if i == 2: break; print(i). What prints?', options: ['0 1', '0 1 2', '2 3 4', 'Nothing'], answer: 0, why: 'The loop stops when i is 2.' },
    ],
    faq: [
      { q: 'Does break exit all loops in Python?', a: 'No, only the innermost loop it is in. To leave nested loops, use a flag, put the loops in a function and return, or restructure the search.' },
      { q: 'What is for else in Python used for?', a: 'For searches: the else block runs when the loop finished without break, which means nothing was found.' },
    ],
    docs: [{ label: 'break and continue', href: `${DOCS}/tutorial/controlflow.html#break-and-continue-statements-and-else-clauses-on-loops` }],
  },
  {
    slug: 'nested-loops',
    title: 'Nested loops',
    seoTitle: 'Nested Loops in Python: Grids and Tables',
    description: 'Nested loops in Python: a loop inside a loop for grids, tables and every pair. See how many times the inner loop runs, and build a pattern challenge.',
    answer: 'A nested loop is a loop inside another loop: for every round of the outer loop, the inner loop runs all the way through. They are how you work with rows and columns, like tables, grids and game boards. If the outer loop runs 3 times and the inner 4, the inner block runs 12 times.',
    learn: ['Put a loop inside a loop', 'Work out how many times code runs', 'Build rows and columns'],
    story: 'A cinema has 5 rows of 8 seats. To label every seat A1 to E8 you go row by row, and inside each row, seat by seat.',
    eli10: 'Think of a clock: the minute hand goes all the way round once for every single step of the hour hand.',
    tip: 'Nested loops multiply work. 1,000 outer rounds times 1,000 inner rounds is a million. Keep inner loops small.',
    why: 'Tables, images (rows of pixels), seating plans and every-pair comparisons all need a loop inside a loop.',
    explain: [
      'The inner loop restarts from the beginning on every outer round.',
      'Use different names for the two loop variables, such as `row` and `col`.',
      'Build each row inside the inner loop, then print it once the row is complete. Or use `print(..., end="")` to stay on one line and a plain `print()` to start the next row.',
    ],
    syntax: py`
for row in rows:
    for col in cols:
        ...
`,
    code: py`
for row in "AB":
    line = ""
    for seat in range(1, 4):
        line = line + f"{row}{seat} "
    print(line.strip())
`,
    expected: py`
A1 A2 A3
B1 B2 B3
`,
    realWorld: 'Spreadsheet tools loop over every row, and inside each row over every column, to find empty cells.',
    challenge: {
      task: 'Print a 3-row triangle of stars: row 1 has 1 star, row 2 has 2, row 3 has 3. Use nested loops (no string multiplication).',
      starter: py`
rows = 3
# use a loop inside a loop

`,
      hint: 'for r in range(1, rows + 1): for _ in range(r): print("*", end=""), then print()',
      solution: py`
rows = 3
for r in range(1, rows + 1):
    for _ in range(r):
        print("*", end="")
    print()
`,
      test: py`
assert __code__.count("for") >= 2, "Use a loop inside a loop"
assert __stdout__.strip().splitlines() == ["*", "**", "***"], "Expected *, ** and *** on three lines"
out = __run_with__([], {r"rows\s*=\s*3": "rows = 4"})
assert out.strip().splitlines()[-1] == "****", "Use rows in the loop so 4 rows works too"
`,
    },
    quiz: [
      { q: 'Outer loop runs 3 times, inner 5. How many times does the inner block run?', options: ['8', '15', '5', '3'], answer: 1, why: '3 × 5 = 15.' },
      { q: 'When does the inner loop restart?', options: ['Never', 'On every outer round', 'Only at the end', 'Randomly'], answer: 1, why: 'It runs fully for each outer round.' },
      { q: 'What does print("x", end="") do?', options: ['Prints x and a new line', 'Prints x with no new line', 'Prints nothing', 'Error'], answer: 1, why: 'end="" replaces the newline.' },
      { q: 'Best use of nested loops?', options: ['Rows and columns', 'Reading one number', 'Printing once', 'Importing'], answer: 0, why: 'Grids and tables have two dimensions.' },
      { q: 'for i in range(2): for j in range(2): print(i, j). First line?', options: ['0 0', '1 1', '0 1', '1 0'], answer: 0, why: 'Both start at 0.' },
    ],
    faq: [
      { q: 'Are nested loops bad in Python?', a: 'No, they are the right tool for grids. They become slow when both loops are large, because the work multiplies.' },
      { q: 'How do I break out of two loops at once?', a: 'Put the loops in a function and return, or set a flag variable and check it in the outer loop.' },
    ],
    docs: [{ label: 'More control flow tools', href: `${DOCS}/tutorial/controlflow.html` }],
  },
];
