/** PY-101 modules 11, 13, 14: Modules and packages, Advanced Python, Testing and debugging. Checked by scripts/check-python-lessons.mjs. */
import { py, type Lesson } from './types';

const DOCS = 'https://docs.python.org/3';

export const MODULE_LESSONS: Lesson[] = [
  {
    slug: 'import-and-from',
    title: 'import and from',
    seoTitle: 'Python import, from and as Explained',
    description: 'Use code from other modules in Python with import, from ... import and as. Learn the difference, avoid name clashes, and use math and statistics live.',
    answer: 'import brings a module into your program, and you use its contents with a dot: import math, then math.sqrt(16). from math import sqrt imports one name so you can call sqrt directly, and as gives a module a shorter nickname. Modules let you reuse code instead of writing everything yourself.',
    learn: ['Import a whole module', 'Import specific names with from', 'Rename with as'],
    story: 'You need a square root, an average and today\'s date. Writing those yourself would take an afternoon; Python already ships them, one import away.',
    eli10: 'import is borrowing a toolbox from the shed. from ... import is borrowing just the hammer.',
    tip: 'Avoid `from module import *`. It dumps every name into your program and you can no longer tell where something came from.',
    why: 'Real programs are built from modules: Python\'s own, other people\'s from PyPI, and your own files.',
    explain: [
      '`import math` then `math.pi` keeps the module name, so it is obvious where pi came from.',
      '`from statistics import mean, median` imports just those two names.',
      '`import datetime as dt` lets you write `dt.date` instead of the full name. pandas is almost always `import pandas as pd`.',
    ],
    syntax: py`
import module
from module import name
import module as short
`,
    code: py`
import math
from statistics import mean, median
import datetime as dt

print(math.sqrt(16), round(math.pi, 2))
marks = [72, 90, 85, 64]
print("Mean:", mean(marks), "Median:", median(marks))
print(dt.date(2026, 12, 1).isoformat())
`,
    expected: py`
4.0 3.14
Mean: 77.75 Median: 78.5
2026-12-01
`,
    realWorld: 'A typical data script starts with import pandas as pd, import numpy as np and import matplotlib.pyplot as plt.',
    challenge: {
      task: 'Use from math import ceil to print how many boxes you need to pack 53 items, 10 per box (answer 6).',
      starter: py`
items = 53
per_box = 10
print(items // per_box)
`,
      hint: 'from math import ceil; print(ceil(items / per_box))',
      solution: py`
from math import ceil

items = 53
per_box = 10
print(ceil(items / per_box))
`,
      test: py`
assert "from math import ceil" in __code__, "Use from math import ceil"
assert __stdout__.strip() == "6", "53 items need 6 boxes"
`,
    },
    quiz: [
      { q: 'After import math, how do you call sqrt?', options: ['sqrt(9)', 'math.sqrt(9)', 'math->sqrt(9)', 'import sqrt'], answer: 1, why: 'Use the module name and a dot.' },
      { q: 'After from math import pi, how do you use pi?', options: ['math.pi', 'pi', 'math(pi)', 'from.pi'], answer: 1, why: 'The name is imported directly.' },
      { q: 'What does import numpy as np do?', options: ['Installs numpy', 'Imports numpy with the nickname np', 'Renames the file', 'Imports np only'], answer: 1, why: 'as gives a nickname.' },
      { q: 'Why avoid from x import *?', options: ['It is slow', 'You cannot tell where names came from', 'It is not allowed', 'It imports nothing'], answer: 1, why: 'Names become unclear and can clash.' },
      { q: 'What is a module?', options: ['A loop', 'A Python file of reusable code', 'A variable', 'A class only'], answer: 1, why: 'Any .py file can be a module.' },
    ],
    faq: [
      { q: 'What is the difference between a module and a package in Python?', a: 'A module is one .py file. A package is a folder of modules (traditionally with an __init__.py) that you import as a group, such as email or json.' },
      { q: 'Where does Python look for modules?', a: 'In the folder of the running script, then the standard library, then installed packages. sys.path lists the exact folders.' },
    ],
    docs: [{ label: 'Modules', href: `${DOCS}/tutorial/modules.html` }],
  },
  {
    slug: 'standard-library-tour',
    title: 'The standard library tour',
    seoTitle: 'Python Standard Library: Modules to Know',
    description: 'A tour of the Python standard library you use daily: collections.Counter, datetime, pathlib, random, itertools and more, all included and runnable live.',
    answer: 'The standard library is the large set of modules that comes with Python, so you can use them without installing anything. Everyday favourites include datetime for dates, collections for Counter and defaultdict, pathlib for file paths, random, json, csv and itertools. Check it before writing a tool yourself.',
    learn: ['Count with collections.Counter', 'Work with dates and timedelta', 'Know where to look before reinventing'],
    story: 'You write 15 lines to count words, then discover Counter does it in one. The standard library is full of those moments; learning what exists saves hours.',
    eli10: 'Python comes with a huge free toolbox already in the house. Before you build a tool, check whether it is already in the box.',
    tip: 'Python\'s motto is "batteries included". Search docs.python.org/3/library before pip installing something.',
    why: 'Professional Python leans heavily on the standard library. Knowing it makes your code shorter and more reliable.',
    explain: [
      '`Counter(words).most_common(2)` returns the two most frequent items with their counts.',
      '`date + timedelta(days=30)` does date maths, including month ends and leap years.',
      '`Path("reports") / "2026" / "dec.csv"` builds file paths that work on every operating system.',
    ],
    syntax: py`
from collections import Counter, defaultdict
from datetime import date, timedelta
from pathlib import Path
`,
    code: py`
from collections import Counter
from datetime import date, timedelta
from pathlib import Path

votes = ["tea", "coffee", "tea", "juice", "tea", "coffee"]
print(Counter(votes).most_common(2))
due = date(2026, 12, 1) + timedelta(days=45)
print("Due:", due)
report = Path("reports") / "2026" / "dec.csv"
print(report.name, report.suffix, report.parent.name)
`,
    expected: py`
[('tea', 3), ('coffee', 2)]
Due: 2027-01-15
dec.csv .csv 2026
`,
    realWorld: 'Billing systems compute due dates with timedelta, and analytics scripts count events with Counter before reaching for bigger libraries.',
    challenge: {
      task: 'Use collections.Counter to print the most common letter in "mississippi" and how often it appears, like: i 4',
      starter: py`
word = "mississippi"
# use Counter

`,
      hint: 'letter, count = Counter(word).most_common(1)[0]; print(letter, count)',
      solution: py`
from collections import Counter

word = "mississippi"
letter, count = Counter(word).most_common(1)[0]
print(letter, count)
`,
      test: py`
assert "Counter" in __code__, "Use collections.Counter"
assert __stdout__.strip() == "i 4", "i appears 4 times (s also does, but i comes first)"
`,
    },
    quiz: [
      { q: 'Do standard library modules need pip install?', options: ['Yes', 'No, they ship with Python', 'Only on Windows', 'Only for datetime'], answer: 1, why: 'They come with Python.' },
      { q: 'Which module has Counter?', options: ['math', 'collections', 'itertools', 'random'], answer: 1, why: 'collections.Counter.' },
      { q: 'date(2026, 1, 31) + timedelta(days=1)?', options: ['2026-01-32', '2026-02-01', 'Error', '2026-01-31'], answer: 1, why: 'timedelta handles month ends.' },
      { q: 'Path("a") / "b.txt" gives?', options: ['An error', 'A path a/b.txt', 'The string "ab.txt"', 'A folder named b'], answer: 1, why: '/ joins paths.' },
      { q: 'Best first step before writing a utility?', options: ['Write it', 'Check the standard library', 'pip install anything', 'Ask for permission'], answer: 1, why: 'It may already exist.' },
    ],
    faq: [
      { q: 'What does "batteries included" mean in Python?', a: 'That Python ships with a large standard library for common jobs (files, dates, JSON, maths, networking), so you can do a lot without installing anything.' },
      { q: 'What is the difference between the standard library and PyPI?', a: 'The standard library comes with Python. PyPI is the public index of extra packages, such as pandas or requests, that you install with pip.' },
    ],
    docs: [{ label: 'The Python Standard Library', href: `${DOCS}/library/index.html` }],
  },
  {
    slug: 'pip-and-virtual-environments',
    title: 'pip and virtual environments',
    seoTitle: 'pip and venv: Python Packages the Right Way',
    description: 'Install Python packages with pip and keep every project separate with venv and requirements.txt. Learn the commands and parse a requirements file live.',
    answer: 'pip installs packages from PyPI, such as pip install requests. A virtual environment, made with python -m venv .venv, is a private folder of packages for one project, so projects never fight over versions. requirements.txt lists a project\'s packages so anyone can recreate it with pip install -r requirements.txt.',
    learn: ['Install packages with pip', 'Create and activate a venv', 'Use requirements.txt'],
    story: 'Project A needs pandas 1.5 and project B needs pandas 2.2. Installed globally, one of them breaks. A venv per project keeps both happy.',
    eli10: 'A virtual environment is a separate pencil case for each subject, so the maths pencils never get mixed up with the art ones.',
    tip: 'Add `.venv/` to .gitignore. Commit requirements.txt, never the venv folder itself.',
    why: 'Every professional Python project uses an isolated environment and a pinned list of dependencies.',
    explain: [
      'Create: `python -m venv .venv`. Activate: `source .venv/bin/activate` (macOS/Linux) or `.venv\\Scripts\\activate` (Windows).',
      'Install: `pip install requests==2.32.3`. Save: `pip freeze > requirements.txt`.',
      'This browser editor cannot run pip, but the MSDEVBUILD Python playground can import numpy, pandas and matplotlib directly.',
    ],
    syntax: py`
python -m venv .venv
source .venv/bin/activate
pip install requests
pip install -r requirements.txt
`,
    code: py`
requirements = """requests==2.32.3
pandas>=2.2
# comment lines are ignored
pytest
"""
for line in requirements.splitlines():
    line = line.strip()
    if not line or line.startswith("#"):
        continue
    name = line.replace(">=", "==").split("==")[0]
    print(name)
`,
    expected: py`
requests
pandas
pytest
`,
    realWorld: 'Cloud deployments (Azure App Service, Docker images) read requirements.txt to install exactly the packages your app needs.',
    challenge: {
      task: 'From the requirements text, print only the packages that are pinned to an exact version (contain ==), as a list: [\'requests\', \'numpy\']',
      starter: py`
text = "requests==2.32.3\nflask\nnumpy==2.1.0\npytest>=8"
# print the pinned package names as a list

`,
      hint: '[line.split("==")[0] for line in text.splitlines() if "==" in line]',
      solution: py`
text = "requests==2.32.3\nflask\nnumpy==2.1.0\npytest>=8"
print([line.split("==")[0] for line in text.splitlines() if "==" in line])
`,
      test: py`
assert __stdout__.strip() == "['requests', 'numpy']", "Only requests and numpy are pinned with =="
`,
    },
    quiz: [
      { q: 'What does pip do?', options: ['Runs Python', 'Installs packages', 'Formats code', 'Creates classes'], answer: 1, why: 'pip installs from PyPI.' },
      { q: 'Why use a virtual environment?', options: ['Faster code', 'Separate packages per project', 'It is required by Python', 'To hide code'], answer: 1, why: 'Projects stop clashing over versions.' },
      { q: 'How do you create a venv?', options: ['pip venv', 'python -m venv .venv', 'venv create', 'import venv'], answer: 1, why: 'The venv module creates it.' },
      { q: 'What should you commit to Git?', options: ['The .venv folder', 'requirements.txt', 'Both', 'Neither'], answer: 1, why: 'Commit the list, not the installed files.' },
      { q: 'pip install -r requirements.txt does what?', options: ['Removes packages', 'Installs everything listed', 'Lists packages', 'Upgrades Python'], answer: 1, why: '-r reads the file.' },
    ],
    faq: [
      { q: 'What is the difference between pip and conda?', a: 'pip installs Python packages from PyPI. conda is a separate package and environment manager popular in data science that can also install non-Python libraries.' },
      { q: 'Do I need to activate the virtual environment every time?', a: 'Yes, in each new terminal. Editors like VS Code can select the venv for you automatically.' },
    ],
    docs: [{ label: 'Virtual environments and packages', href: `${DOCS}/tutorial/venv.html` }],
  },
  {
    slug: 'name-main-guard',
    title: 'if __name__ == "__main__"',
    seoTitle: 'Python if __name__ == "__main__" Explained',
    description: 'What if __name__ == "__main__" means in Python, why scripts use it, and how it lets one file be both an importable module and a runnable program.',
    answer: 'Every Python file has a built-in variable __name__. It is "__main__" when you run the file directly, and the module\'s name when another file imports it. Putting start-up code under if __name__ == "__main__": means it runs only when the file is run, not when it is imported.',
    learn: ['Know what __name__ holds', 'Guard start-up code', 'Make a file both a module and a script'],
    story: 'You write useful functions in tools.py with a quick demo at the bottom. A colleague imports tools.py and the demo suddenly runs inside their program. The guard stops that.',
    eli10: 'It is a note on the door: "only do the welcome show if you came in through the front door, not if someone carried you in".',
    tip: 'Put the guarded code in a main() function and call main() under the guard. It keeps the global scope clean and makes main testable.',
    why: 'Every reusable Python script uses this pattern. You will see it at the bottom of almost every file.',
    explain: [
      'Run `python tools.py` and inside it `__name__ == "__main__"`.',
      '`import tools` from another file sets `tools.__name__` to `"tools"`, so the guarded block is skipped.',
      'In this editor your code runs as the main program, so the guarded block runs.',
    ],
    syntax: py`
def main():
    ...

if __name__ == "__main__":
    main()
`,
    code: py`
def greet(name):
    return f"Hello, {name}!"

def main():
    print(greet("Asha"))
    print("Running as:", __name__)

if __name__ == "__main__":
    main()
`,
    expected: py`
Hello, Asha!
Running as: __main__
`,
    realWorld: 'Command-line tools put argument parsing in main(), so their functions can also be imported and tested without running the tool.',
    challenge: {
      task: 'Move the print into a main() function and call it only under if __name__ == "__main__":. Output stays: Total: 60',
      starter: py`
def add_all(nums):
    return sum(nums)

print("Total:", add_all([10, 20, 30]))
`,
      hint: 'def main(): print("Total:", add_all([10, 20, 30])), then the guard calls main().',
      solution: py`
def add_all(nums):
    return sum(nums)

def main():
    print("Total:", add_all([10, 20, 30]))

if __name__ == "__main__":
    main()
`,
      test: py`
assert 'if __name__ == "__main__"' in __code__ or "if __name__ == '__main__'" in __code__, "Add the __name__ guard"
assert "def main" in __code__, "Put the start-up code in main()"
assert __stdout__.strip() == "Total: 60", "Output should still be Total: 60"
`,
    },
    quiz: [
      { q: 'What is __name__ when you run a file directly?', options: ['The file name', '"__main__"', 'None', '"main"'], answer: 1, why: 'Directly run files are __main__.' },
      { q: 'What is __name__ when the file is imported as tools?', options: ['"__main__"', '"tools"', 'None', '"import"'], answer: 1, why: 'It is the module name.' },
      { q: 'Why use the guard?', options: ['Speed', 'So start-up code does not run on import', 'Required by Python', 'To hide errors'], answer: 1, why: 'Importing should not trigger the demo.' },
      { q: 'How many underscores surround name and main?', options: ['One', 'Two on each side', 'Three', 'None'], answer: 1, why: 'Double underscores, "dunder".' },
      { q: 'Best practice inside the guard?', options: ['Lots of code', 'Call main()', 'Nothing', 'Imports only'], answer: 1, why: 'Keep it to calling main().' },
    ],
    faq: [
      { q: 'Is if __name__ == "__main__" required?', a: 'No. A script works without it. It matters when the file might be imported, which is most files that grow beyond a few lines.' },
      { q: 'What does dunder mean in Python?', a: '"Double underscore", the names like __name__ and __init__ that Python uses for special meaning.' },
    ],
    docs: [{ label: '__main__ — top-level code', href: `${DOCS}/library/__main__.html` }],
  },
];

export const ADVANCED_LESSONS: Lesson[] = [
  {
    slug: 'iterators',
    title: 'Iterators',
    seoTitle: 'Python Iterators: iter(), next() and for',
    description: 'How Python for loops really work: iterables, iterators, iter() and next(), StopIteration, and writing an iterator class. See values come out one by one.',
    answer: 'An iterable is anything you can loop over, such as a list or a string. Calling iter() on it gives an iterator, an object that hands out one item each time you call next() and raises StopIteration when it runs out. Every for loop does exactly this behind the scenes.',
    learn: ['Use iter() and next()', 'Know what StopIteration means', 'Write a simple iterator class'],
    story: 'A for loop over a million-line file does not load the file first. It asks for one line, then the next, then the next. That "give me the next one" protocol is iteration.',
    eli10: 'An iterator is a sweet dispenser: each press of the button gives you the next sweet, until it is empty.',
    tip: 'An iterator is used up once you loop through it. Loop again and you get nothing. Make a fresh one with iter() if you need another pass.',
    why: 'Files, database results, zip, map and generators are all iterators. Knowing the protocol explains how they behave.',
    explain: [
      '`it = iter([1, 2])`, then `next(it)` gives 1, then 2, then raises StopIteration.',
      'A for loop calls iter() once and next() each round, stopping quietly at StopIteration.',
      'A class becomes an iterator by defining `__iter__` (return self) and `__next__`.',
    ],
    syntax: py`
it = iter(iterable)
next(it)
`,
    code: py`
it = iter(["red", "amber", "green"])
print(next(it))
print(next(it))
print(next(it))
try:
    next(it)
except StopIteration:
    print("No more lights")

class Countdown:
    def __init__(self, start):
        self.n = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.n == 0:
            raise StopIteration
        self.n -= 1
        return self.n + 1

print(list(Countdown(3)))
`,
    expected: py`
red
amber
green
No more lights
[3, 2, 1]
`,
    realWorld: 'Database libraries return results as iterators, so a query over millions of rows does not need millions of rows in memory.',
    challenge: {
      task: 'Use iter() and next() to print the first two items of tasks, then print how many are left using list() on the same iterator (2).',
      starter: py`
tasks = ["email", "call", "report", "review"]
# use iter and next

`,
      hint: 'it = iter(tasks); print(next(it)); print(next(it)); print(len(list(it)))',
      solution: py`
tasks = ["email", "call", "report", "review"]
it = iter(tasks)
print(next(it))
print(next(it))
print(len(list(it)))
`,
      test: py`
assert "next(" in __code__ and "iter(" in __code__, "Use iter() and next()"
assert __stdout__.strip().splitlines() == ["email", "call", "2"], "Expected email, call, then 2"
`,
    },
    quiz: [
      { q: 'What does next() do?', options: ['Restarts the loop', 'Returns the next item', 'Skips an item', 'Ends the program'], answer: 1, why: 'It fetches the next value.' },
      { q: 'What is raised when an iterator is empty?', options: ['IndexError', 'StopIteration', 'ValueError', 'Nothing'], answer: 1, why: 'StopIteration ends the iteration.' },
      { q: 'Is a list an iterator?', options: ['Yes', 'No, it is an iterable', 'Only when sorted', 'Only in for loops'], answer: 1, why: 'iter(list) creates the iterator.' },
      { q: 'Which method makes a class an iterator?', options: ['__init__', '__next__ (with __iter__)', '__len__', '__str__'], answer: 1, why: '__iter__ and __next__.' },
      { q: 'Loop over the same iterator twice?', options: ['Gives items twice', 'Second loop gets nothing', 'Error', 'Reverses'], answer: 1, why: 'Iterators are used up.' },
    ],
    faq: [
      { q: 'What is the difference between an iterable and an iterator?', a: 'An iterable can produce an iterator (lists, strings, dicts). An iterator remembers its position and gives the next value with next(). Iterators are iterables too.' },
      { q: 'Why does my zip or map result go empty after one use?', a: 'zip and map return iterators, which are used up after one pass. Convert to a list if you need it more than once.' },
    ],
    docs: [{ label: 'Iterators', href: `${DOCS}/tutorial/classes.html#iterators` }],
  },
  {
    slug: 'generators',
    title: 'Generators',
    seoTitle: 'Python Generators and yield Explained',
    description: 'Python generators use yield to produce values one at a time, saving memory. Write generator functions and expressions and watch them pause and resume.',
    answer: 'A generator is a function that uses yield instead of return. Each time you ask for a value it runs until the next yield, hands that value out and pauses, keeping its place for next time. Generators produce huge or endless sequences without storing them all in memory.',
    learn: ['Write a generator with yield', 'Use generator expressions', 'Know why they save memory'],
    story: 'You need the first 10 even numbers that are also multiples of 3 from an endless stream. A list would never finish building. A generator produces them on demand and stops when you do.',
    eli10: 'A generator is a storyteller who tells one sentence, then waits for you to say "and then?" before telling the next.',
    tip: 'Like iterators, a generator is used up after one pass. Call the generator function again to start over.',
    why: 'Reading big files, streaming data and AI token streams all use generators so memory stays small.',
    explain: [
      'Calling a generator function does not run it; it returns a generator object.',
      'Each next() runs to the next `yield`. The function\'s local variables survive between yields.',
      '`(x * x for x in range(10))` is a generator expression: like a list comprehension, but lazy.',
    ],
    syntax: py`
def gen():
    yield value

(expr for x in items)
`,
    code: py`
def countdown(n):
    while n > 0:
        yield n
        n -= 1
    yield "Lift off!"

for value in countdown(3):
    print(value)

squares = (x * x for x in range(1, 6))
print(sum(squares))
`,
    expected: py`
3
2
1
Lift off!
55
`,
    realWorld: 'AI chat apps stream answers word by word: the model client yields each chunk as it arrives instead of waiting for the full reply.',
    challenge: {
      task: 'Write a generator evens(limit) that yields even numbers from 0 up to (not including) limit. print(list(evens(10))) should show [0, 2, 4, 6, 8].',
      starter: py`
def evens(limit):
    return []

print(list(evens(10)))
`,
      hint: 'for n in range(0, limit, 2): yield n',
      solution: py`
def evens(limit):
    for n in range(0, limit, 2):
        yield n

print(list(evens(10)))
`,
      test: py`
import types
assert isinstance(evens(4), types.GeneratorType), "evens should be a generator (use yield)"
assert list(evens(10)) == [0, 2, 4, 6, 8], "evens(10) gives 0, 2, 4, 6, 8"
assert list(evens(1)) == [0], "evens(1) gives [0]"
`,
    },
    quiz: [
      { q: 'Which keyword makes a function a generator?', options: ['return', 'yield', 'gen', 'async'], answer: 1, why: 'yield makes it a generator.' },
      { q: 'What does calling a generator function return?', options: ['The first value', 'A generator object', 'A list', 'None'], answer: 1, why: 'Nothing runs until you ask for values.' },
      { q: 'Main benefit of generators?', options: ['Shorter names', 'Low memory: values made on demand', 'Faster maths', 'Type safety'], answer: 1, why: 'They do not build the whole sequence.' },
      { q: 'sum(x for x in range(4))?', options: ['6', '10', '4', 'Error'], answer: 0, why: '0 + 1 + 2 + 3.' },
      { q: 'What happens at yield?', options: ['The function ends', 'It pauses and hands out a value', 'It restarts', 'It raises an error'], answer: 1, why: 'It pauses until the next request.' },
    ],
    faq: [
      { q: 'What is the difference between yield and return?', a: 'return ends a function and sends back one value. yield sends back a value and pauses, so the function can continue and yield more later.' },
      { q: 'When should I use a generator instead of a list?', a: 'When the data is large, endless, or only needed once in order. Use a list when you need indexing, length or several passes.' },
    ],
    docs: [{ label: 'Generators', href: `${DOCS}/tutorial/classes.html#generators` }],
  },
  {
    slug: 'decorators',
    title: 'Decorators',
    seoTitle: 'Python Decorators Explained Simply',
    description: 'Python decorators wrap a function to add behaviour (logging, timing, checks) without changing it. Understand @syntax step by step and write your own.',
    answer: 'A decorator is a function that takes another function and returns a new function that adds something before or after it, such as logging or a permission check. Writing @my_decorator above def is shorthand for func = my_decorator(func). Frameworks use decorators everywhere, for example @app.get("/") in FastAPI.',
    learn: ['Pass functions around like values', 'Write a wrapper decorator', 'Read @decorator syntax'],
    story: 'You want to log every time 20 different functions are called. Adding print lines to all 20 is messy. One decorator, written once and placed above each, does it.',
    eli10: 'A decorator is gift wrapping: the present (the function) is unchanged, but now there is a bow and a card around it.',
    tip: 'Use functools.wraps(func) on your wrapper so the decorated function keeps its real name and docstring.',
    why: 'Web routes, caching, retries, timing and access checks are all decorators in real projects.',
    explain: [
      'Functions are values: you can pass them to other functions and return them.',
      'A decorator defines an inner `wrapper(*args, **kwargs)` that does extra work and calls the original.',
      '`@shout` above `def greet` replaces greet with `shout(greet)`.',
    ],
    syntax: py`
def deco(func):
    def wrapper(*args, **kwargs):
        ...
        return func(*args, **kwargs)
    return wrapper

@deco
def f(): ...
`,
    code: py`
from functools import wraps

def log_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("Calling", func.__name__, args)
        result = func(*args, **kwargs)
        print("Returned", result)
        return result
    return wrapper

@log_calls
def add(a, b):
    return a + b

add(2, 3)
print(add.__name__)
`,
    expected: py`
Calling add (2, 3)
Returned 5
add
`,
    realWorld: 'FastAPI routes are decorators: @app.get("/users") registers the function underneath as the handler for that URL.',
    challenge: {
      task: 'Write a decorator shout that makes a function\'s returned text upper case. With @shout on greet, print(greet("asha")) should show HELLO, ASHA.',
      starter: py`
def shout(func):
    return func

@shout
def greet(name):
    return f"hello, {name}"

print(greet("asha"))
`,
      hint: 'def wrapper(*args, **kwargs): return func(*args, **kwargs).upper(); return wrapper',
      solution: py`
def shout(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs).upper()
    return wrapper

@shout
def greet(name):
    return f"hello, {name}"

print(greet("asha"))
`,
      test: py`
assert __stdout__.strip() == "HELLO, ASHA", "Expected HELLO, ASHA"
@shout
def other():
    return "ok"
assert other() == "OK", "shout should work on any function"
`,
    },
    quiz: [
      { q: '@deco above def f is the same as?', options: ['f = deco', 'f = deco(f)', 'deco = f', 'f(deco)'], answer: 1, why: 'The function is passed to the decorator.' },
      { q: 'What does a decorator usually return?', options: ['None', 'A new wrapper function', 'A list', 'The original output'], answer: 1, why: 'It returns the wrapper.' },
      { q: 'Why use *args, **kwargs in the wrapper?', options: ['Speed', 'To accept any arguments of the wrapped function', 'Required syntax', 'To print'], answer: 1, why: 'The wrapper works for any signature.' },
      { q: 'What does functools.wraps keep?', options: ['Speed', 'The original name and docstring', 'The arguments', 'Nothing'], answer: 1, why: 'Metadata like __name__.' },
      { q: 'Common real use of decorators?', options: ['Variables', 'Web routes and logging', 'Loops', 'Comments'], answer: 1, why: 'Frameworks rely on them.' },
    ],
    faq: [
      { q: 'Are decorators only for functions?', a: 'They can wrap classes too (for example @dataclass). The idea is the same: take something, return an enhanced version.' },
      { q: 'Can I stack decorators?', a: 'Yes. Several @ lines stack; the one closest to def is applied first.' },
    ],
    docs: [{ label: 'Function definitions (decorators)', href: `${DOCS}/reference/compound_stmts.html#function-definitions` }, { label: 'functools.wraps', href: `${DOCS}/library/functools.html#functools.wraps` }],
  },
  {
    slug: 'type-hints',
    title: 'Type hints',
    seoTitle: 'Python Type Hints: Annotate Your Code',
    description: 'Add type hints to Python functions and variables (int, str, list[str], dict, Optional) so editors and tools like mypy catch bugs before you run the code.',
    answer: 'Type hints are optional notes that say what type a value should be, such as def total(prices: list[float]) -> float:. Python does not enforce them at run time, but editors and checkers like mypy use them to catch mistakes early and to autocomplete. They also make code easier for people and AI tools to read.',
    learn: ['Annotate parameters and return types', 'Use list[str], dict[str, int] and | None', 'Know hints are not enforced'],
    story: 'A teammate calls your function with a price as text, "99", and the bug appears weeks later. A type hint would have made the editor underline it the moment they typed it.',
    eli10: 'Type hints are labels on jars: "sugar only". Python will not stop you putting salt in, but everyone (and your editor) can see the label.',
    tip: 'Hints are documentation that tools can check. Add them to function signatures first; that is where they help most.',
    why: 'Modern Python codebases, FastAPI and AI SDKs rely on type hints for validation, docs and autocomplete.',
    explain: [
      '`def greet(name: str) -> str:` says name is a str and the function returns a str.',
      '`list[int]`, `dict[str, float]` and `tuple[int, int]` describe collections. `str | None` means "a string or None".',
      'Python ignores hints at run time. `greet(5)` still runs; a checker like mypy reports it.',
    ],
    syntax: py`
def f(x: int, names: list[str]) -> float:
    ...
age: int | None = None
`,
    code: py`
def average(marks: list[float]) -> float:
    return sum(marks) / len(marks)

def find_user(users: dict[str, int], name: str) -> int | None:
    return users.get(name)

print(average([72.0, 88.0, 91.0]))
print(find_user({"asha": 29}, "asha"), find_user({}, "ravi"))
print(average.__annotations__["return"])
`,
    expected: py`
83.66666666666667
29 None
<class 'float'>
`,
    realWorld: 'FastAPI reads your type hints to validate incoming JSON and generate API documentation automatically.',
    challenge: {
      task: 'Add type hints so area takes two floats and returns a float, then print area(2.5, 4.0). The output is 10.0.',
      starter: py`
def area(width, height):
    return width * height

print(area(2.5, 4.0))
`,
      hint: 'def area(width: float, height: float) -> float:',
      solution: py`
def area(width: float, height: float) -> float:
    return width * height

print(area(2.5, 4.0))
`,
      test: py`
ann = area.__annotations__
assert ann.get("width") is float and ann.get("height") is float, "Annotate width and height as float"
assert ann.get("return") is float, "Annotate the return type as float"
assert __stdout__.strip() == "10.0", "area(2.5, 4.0) is 10.0"
`,
    },
    quiz: [
      { q: 'Does Python stop you calling def f(x: int) with a string?', options: ['Yes', 'No, hints are not enforced at run time', 'Only in strict mode', 'Only for int'], answer: 1, why: 'Tools check hints; Python does not.' },
      { q: 'How do you write a return type?', options: ['def f() returns int:', 'def f() -> int:', 'def f(): int', 'int def f()'], answer: 1, why: 'Use -> before the colon.' },
      { q: 'Hint for "a list of strings"?', options: ['list', 'list[str]', 'str[]', '[str]'], answer: 1, why: 'list[str].' },
      { q: 'What does str | None mean?', options: ['A string or None', 'Never None', 'A list', 'An error'], answer: 0, why: 'Either type is allowed.' },
      { q: 'Which tool checks type hints?', options: ['pip', 'mypy', 'venv', 'json'], answer: 1, why: 'mypy (and editors) check them.' },
    ],
    faq: [
      { q: 'Do type hints make Python faster?', a: 'No. Standard Python ignores them at run time. They help editors, checkers, documentation and readers.' },
      { q: 'Should beginners use type hints?', a: 'Yes on function signatures. They make your intent clear and your editor much more helpful, at very little cost.' },
    ],
    docs: [{ label: 'typing — support for type hints', href: `${DOCS}/library/typing.html` }],
  },
];

export const TESTING_LESSONS: Lesson[] = [
  {
    slug: 'reading-tracebacks',
    title: 'Reading tracebacks',
    seoTitle: 'Read Python Error Messages (Tracebacks)',
    description: 'Read a Python traceback from the bottom up: the error type, the message, and the exact file and line. Fix NameError, TypeError and IndexError with confidence.',
    answer: 'A traceback is the report Python prints when an error stops your program. Read it from the bottom: the last line gives the error type and message, and the lines above show the chain of calls, ending at the exact line that failed. Most bugs are solved by reading that last line carefully.',
    learn: ['Read a traceback bottom-up', 'Recognise common error types', 'Find the failing line fast'],
    story: 'Your script crashes with 15 lines of red text. Most beginners panic and paste it into a search engine. The answer is usually in the last two lines.',
    eli10: 'A traceback is a trail of footprints leading to where you tripped. The last footprint is the exact spot.',
    tip: 'Scroll to the bottom first. The error type (NameError, TypeError, KeyError) already tells you what kind of mistake to look for.',
    why: 'Reading errors is the fastest debugging skill there is, and it is how you check AI-generated code that does not work.',
    explain: [
      '`NameError` means a name is not defined (often a typo). `TypeError` means the wrong type, like "5" + 5.',
      '`IndexError` means a position past the end; `KeyError` a missing dictionary key; `AttributeError` a method the object does not have.',
      'The `File "main.py", line N` lines show where. The bottom one is where it broke.',
    ],
    syntax: py`
Traceback (most recent call last):
  File "main.py", line 4, in <module>
    total = price + qty
TypeError: unsupported operand type(s) ...
`,
    code: py`
import traceback

def get_price(prices, item):
    return prices[item]

try:
    get_price({"tea": 40}, "coffee")
except KeyError as e:
    print(traceback.format_exc().strip().splitlines()[-1])
    last = traceback.extract_tb(e.__traceback__)[-1]
    print("Failed in:", last.name)
`,
    expected: py`
KeyError: 'coffee'
Failed in: get_price
`,
    realWorld: 'Production monitoring tools collect tracebacks from crashed requests so engineers can jump straight to the failing line.',
    challenge: {
      task: 'This code crashes with a TypeError. Read the error, fix the code so it prints: Total: 75',
      starter: py`
price = "50"
tip = 25
print("Total:", price + tip)
`,
      hint: 'TypeError: you cannot add a str and an int. Convert: int(price) + tip.',
      solution: py`
price = "50"
tip = 25
print("Total:", int(price) + tip)
`,
      test: py`
assert __stdout__.strip() == "Total: 75", "Expected Total: 75"
`,
    },
    quiz: [
      { q: 'Where should you start reading a traceback?', options: ['The top', 'The bottom', 'The middle', 'Anywhere'], answer: 1, why: 'The last line names the error.' },
      { q: 'print(totl) when totl was never defined raises?', options: ['TypeError', 'NameError', 'KeyError', 'ValueError'], answer: 1, why: 'The name does not exist.' },
      { q: '[1, 2][5] raises?', options: ['KeyError', 'IndexError', 'TypeError', 'NameError'], answer: 1, why: 'Position 5 does not exist.' },
      { q: '{"a": 1}["b"] raises?', options: ['IndexError', 'KeyError', 'NameError', 'None'], answer: 1, why: 'Missing key.' },
      { q: '"5" + 5 raises?', options: ['ValueError', 'TypeError', 'SyntaxError', 'Nothing'], answer: 1, why: 'Cannot add str and int.' },
    ],
    faq: [
      { q: 'What does "most recent call last" mean?', a: 'The traceback lists calls in order, oldest first. The last entry is the newest call, which is where the error actually happened.' },
      { q: 'What is the difference between SyntaxError and other errors?', a: 'A SyntaxError means Python could not even read the code, so nothing ran. Other errors happen while the code is running.' },
    ],
    docs: [{ label: 'Errors and exceptions', href: `${DOCS}/tutorial/errors.html` }, { label: 'Built-in exceptions', href: `${DOCS}/library/exceptions.html` }],
  },
  {
    slug: 'debugging-step-by-step',
    title: 'Debugging step by step',
    seoTitle: 'Debug Python: print, Step Through, Fix',
    description: 'A calm way to debug Python: reproduce the bug, print or step through values, find where reality differs from what you expected, fix and retest.',
    answer: 'Debugging is finding where the program\'s real behaviour first differs from what you expected. Reproduce the bug, then check values step by step with print() or a debugger (breakpoint() locally, or this course\'s Watch it scene), until you find the first wrong value. Fix that line, then run the code again to confirm.',
    learn: ['Reproduce a bug reliably', 'Inspect values with print and stepping', 'Fix the first wrong value, then retest'],
    story: 'An invoice total is ₹10 too high, but only sometimes. Guessing wastes hours. Printing the running total at each step shows the exact line where the extra ₹10 sneaks in.',
    eli10: 'Debugging is being a detective: follow the clues one step at a time until you find where the story stopped making sense.',
    tip: 'Change one thing at a time and rerun. Changing five things at once means you will not know which one fixed it, or broke something else.',
    why: 'Every developer spends a large part of their time debugging. A method beats guesswork every time.',
    explain: [
      'Write down what you expected and what actually happened.',
      'Add `print(f"{x=}")` to see a variable\'s name and value together. Python 3.8+ supports the `=` shortcut.',
      'Locally, `breakpoint()` pauses the program so you can inspect values. Here, the Watch it tab steps through for you.',
    ],
    syntax: py`
print(f"{total=}")
breakpoint()  # pauses when run locally
`,
    code: py`
def apply_discount(total, percent):
    discount = total * percent / 100
    print(f"{total=} {percent=} {discount=}")
    return total - discount

print(apply_discount(500, 10))
print(apply_discount(500, 0.1))
`,
    expected: py`
total=500 percent=10 discount=50.0
450.0
total=500 percent=0.1 discount=0.5
499.5
`,
    realWorld: 'The second call shows a classic bug: someone passed 0.1 meaning 10%. Printing the values made the mismatch obvious in one run.',
    challenge: {
      task: 'average() returns the wrong answer for [2, 4, 6] (it should be 4.0). Find and fix the bug.',
      starter: py`
def average(nums):
    total = 0
    for n in nums:
        total = n
    return total / len(nums)

print(average([2, 4, 6]))
`,
      hint: 'Print total inside the loop. It should grow: use total += n.',
      solution: py`
def average(nums):
    total = 0
    for n in nums:
        total += n
    return total / len(nums)

print(average([2, 4, 6]))
`,
      test: py`
assert average([2, 4, 6]) == 4, "average([2, 4, 6]) should be 4.0"
assert average([10, 20]) == 15, "average([10, 20]) should be 15.0"
`,
    },
    quiz: [
      { q: 'First step when you see a bug?', options: ['Rewrite everything', 'Reproduce it reliably', 'Delete the file', 'Ask AI to rewrite it'], answer: 1, why: 'You cannot fix what you cannot repeat.' },
      { q: 'x = 3; print(f"{x=}") prints?', options: ['3', 'x=3', '{x=}', 'x'], answer: 1, why: 'The = shortcut shows name and value.' },
      { q: 'What does breakpoint() do when run locally?', options: ['Deletes code', 'Pauses so you can inspect', 'Ends the program', 'Nothing'], answer: 1, why: 'It starts the debugger.' },
      { q: 'Why change one thing at a time?', options: ['It is faster to type', 'So you know which change mattered', 'Python requires it', 'No reason'], answer: 1, why: 'Clear cause and effect.' },
      { q: 'What are you looking for?', options: ['The last line', 'The first value that is wrong', 'Any print', 'The longest function'], answer: 1, why: 'The first divergence points to the bug.' },
    ],
    faq: [
      { q: 'Is print debugging bad practice?', a: 'No. It is quick and effective. Remove the prints when you are done, or use the logging module for messages you want to keep.' },
      { q: 'How do I use the debugger in VS Code for Python?', a: 'Click in the margin to set a breakpoint, press F5 to start debugging, then step over lines and watch variables in the side panel.' },
    ],
    docs: [{ label: 'pdb — the Python debugger', href: `${DOCS}/library/pdb.html` }],
  },
  {
    slug: 'assert',
    title: 'assert',
    seoTitle: 'Python assert: Check Your Assumptions',
    description: 'Use Python assert to check that something you believe is true really is, with a clear message when it is not. The building block of every test.',
    answer: 'assert condition, "message" checks that a condition is True and raises AssertionError with your message if it is False. It is a quick way to state an assumption in code, and it is the core of how tests check results. Do not use it to validate user input, because asserts can be switched off.',
    learn: ['Write assert with a message', 'Read an AssertionError', 'Know when not to use assert'],
    story: 'Your discount function should never return a negative price. One assert line makes the code shout immediately if that assumption is ever broken.',
    eli10: 'assert is saying "I promise this is true" out loud. If it is not, an alarm goes off with your note attached.',
    tip: 'Running Python with -O turns asserts off. Use if ... raise ValueError(...) for checks that must always happen, like user input.',
    why: 'Tests are mostly asserts. Writing them is how you prove code works and keep it working.',
    explain: [
      '`assert total >= 0, "total must not be negative"` does nothing when True.',
      'When False it raises `AssertionError: total must not be negative`.',
      'pytest turns plain asserts into detailed reports showing the values involved.',
    ],
    syntax: py`
assert condition, "message if it fails"
`,
    code: py`
def final_price(price, discount):
    result = price - discount
    assert result >= 0, f"price went negative: {result}"
    return result

print(final_price(500, 50))
try:
    final_price(100, 150)
except AssertionError as e:
    print("Caught:", e)
`,
    expected: py`
450
Caught: price went negative: -50
`,
    realWorld: 'Data pipelines assert that row counts match between steps, so a silent data loss stops the job instead of producing a wrong report.',
    challenge: {
      task: 'Add three asserts that check to_minutes: to_minutes(1, 30) == 90, to_minutes(0, 5) == 5 and to_minutes(2, 0) == 120. Then fix to_minutes so they pass and print "All good".',
      starter: py`
def to_minutes(hours, minutes):
    return hours + minutes

print("All good")
`,
      hint: 'return hours * 60 + minutes, and write assert to_minutes(1, 30) == 90 etc.',
      solution: py`
def to_minutes(hours, minutes):
    return hours * 60 + minutes

assert to_minutes(1, 30) == 90
assert to_minutes(0, 5) == 5
assert to_minutes(2, 0) == 120
print("All good")
`,
      test: py`
assert __code__.count("assert") >= 3, "Write at least three asserts"
assert to_minutes(3, 15) == 195, "to_minutes(3, 15) should be 195"
assert __stdout__.strip() == "All good", "Print All good once the asserts pass"
`,
    },
    quiz: [
      { q: 'What happens when an assert condition is True?', options: ['Error', 'Nothing', 'It prints', 'Program ends'], answer: 1, why: 'Nothing happens; execution continues.' },
      { q: 'Which error does a failing assert raise?', options: ['ValueError', 'AssertionError', 'TypeError', 'TestError'], answer: 1, why: 'AssertionError.' },
      { q: 'Should you validate user input with assert?', options: ['Yes', 'No, asserts can be disabled with -O', 'Only for numbers', 'Only in tests'], answer: 1, why: 'Use if + raise for input.' },
      { q: 'assert 2 + 2 == 5, "maths" raises?', options: ['Nothing', 'AssertionError: maths', 'ValueError', 'SyntaxError'], answer: 1, why: 'The condition is False.' },
      { q: 'Where are asserts used most?', options: ['Imports', 'Tests', 'Comments', 'Loops'], answer: 1, why: 'Tests check results with asserts.' },
    ],
    faq: [
      { q: 'When should I use assert in Python?', a: 'To state internal assumptions that should never be false if your code is correct, and in tests. Not for user input or anything that must always be checked.' },
      { q: 'Why does my assert with brackets always pass?', a: 'assert (x == 1, "msg") asserts a non-empty tuple, which is always True. Write assert x == 1, "msg" without brackets.' },
    ],
    docs: [{ label: 'The assert statement', href: `${DOCS}/reference/simple_stmts.html#the-assert-statement` }],
  },
  {
    slug: 'pytest-basics',
    title: 'pytest basics',
    seoTitle: 'pytest Basics: Write Your First Python Tests',
    description: 'Write automated tests in Python with pytest: test_ functions, plain asserts, checking errors with pytest.raises, and running the suite. Try a mini suite live.',
    answer: 'pytest is Python\'s most popular testing tool: you write functions whose names start with test_, put plain asserts inside, and run pytest to execute them all and report which pass. pytest.raises checks that code raises the right error. Tests let you change code with confidence, because they tell you at once if something broke.',
    learn: ['Write test_ functions with asserts', 'Check errors with pytest.raises', 'Run a suite and read the result'],
    story: 'You fix a bug in the tax calculator and accidentally break discounts. Without tests, a customer finds it. With tests, pytest goes red in two seconds, before you even commit.',
    eli10: 'Tests are a checklist robot: every time you change something, it re-checks every item on the list and tells you if anything is now wrong.',
    tip: 'Test one behaviour per test, and name it after the behaviour: test_discount_never_goes_below_zero says what failed without reading the code.',
    why: 'Professional codebases have tests for everything. Writing them is expected in every Python job.',
    explain: [
      'Put tests in files named test_*.py. pytest finds and runs every function starting with test_.',
      'Use plain `assert`; pytest shows the actual values when one fails.',
      '`with pytest.raises(ValueError):` passes only if the block raises ValueError. Run everything with `pytest` in a terminal.',
    ],
    syntax: py`
# test_prices.py
def test_adds_tax():
    assert add_tax(100) == 118

# terminal
pytest
`,
    code: py`
def add_tax(amount, rate=18):
    if amount < 0:
        raise ValueError("amount must not be negative")
    return round(amount * (1 + rate / 100), 2)

def test_default_rate():
    assert add_tax(100) == 118

def test_custom_rate():
    assert add_tax(200, rate=5) == 210

def test_negative_amount():
    try:
        add_tax(-1)
    except ValueError:
        return
    raise AssertionError("expected ValueError")

tests = [test_default_rate, test_custom_rate, test_negative_amount]
for t in tests:
    t()
    print("PASSED", t.__name__)
print(len(tests), "passed")
`,
    expected: py`
PASSED test_default_rate
PASSED test_custom_rate
PASSED test_negative_amount
3 passed
`,
    realWorld: 'GitHub Actions runs pytest on every pull request, and the merge button stays disabled until every test passes.',
    challenge: {
      task: 'Write two tests for is_even: test_even_number (is_even(4) is True) and test_odd_number (is_even(7) is False). The runner below calls them and prints 2 passed.',
      starter: py`
def is_even(n):
    return n % 2 == 0

# write test_even_number and test_odd_number here

for t in [test_even_number, test_odd_number]:
    t()
print("2 passed")
`,
      hint: 'def test_even_number(): assert is_even(4) is True',
      solution: py`
def is_even(n):
    return n % 2 == 0

def test_even_number():
    assert is_even(4) is True

def test_odd_number():
    assert is_even(7) is False

for t in [test_even_number, test_odd_number]:
    t()
print("2 passed")
`,
      test: py`
assert "def test_even_number" in __code__ and "def test_odd_number" in __code__, "Write both test functions"
assert __code__.count("assert") >= 2, "Each test needs an assert"
assert __stdout__.strip() == "2 passed", "Both tests should pass"
`,
    },
    quiz: [
      { q: 'Which function does pytest run automatically?', options: ['check_total', 'test_total', 'total_test', 'run_total'], answer: 1, why: 'Names starting with test_.' },
      { q: 'What do you write inside a pytest test?', options: ['print', 'Plain assert statements', 'return True', 'Nothing'], answer: 1, why: 'pytest uses plain asserts.' },
      { q: 'How do you check that code raises ValueError?', options: ['assert ValueError', 'with pytest.raises(ValueError):', 'try: pass', 'raise ValueError'], answer: 1, why: 'pytest.raises.' },
      { q: 'How do you run the tests?', options: ['python test', 'pytest in the terminal', 'import pytest', 'run tests()'], answer: 1, why: 'Run pytest in the project folder.' },
      { q: 'Main benefit of tests?', options: ['Faster code', 'Change code with confidence', 'Shorter files', 'Better colours'], answer: 1, why: 'They catch regressions immediately.' },
    ],
    faq: [
      { q: 'What is the difference between unittest and pytest?', a: 'unittest ships with Python and uses test classes and assertEqual methods. pytest is installed with pip, uses plain functions and asserts, and gives clearer failure messages. Most new projects use pytest.' },
      { q: 'How many tests should I write?', a: 'Start with one test per important behaviour, plus one for each bug you fix so it never comes back.' },
    ],
    docs: [{ label: 'pytest: get started', href: 'https://docs.pytest.org/en/stable/getting-started.html' }],
  },
];
