/**
 * PY-101 Python Core: certification exam bank.
 *
 * Original questions written for Python Academy. Scenarios, names and numbers
 * are our own; nothing is copied from lesson quizzes, other exams or sites.
 * Every "output" question is executed by scripts/check-python-exam.mjs, so the
 * correct option must be exactly what the code prints.
 *
 * Seed set: 3 questions per module (42). Target: 300+ before launch.
 */
import type { ExamQuestion, ExamSpec } from '@msdevbuild/config/exam/types';

const R = { author: 'Python Academy draft 2026-12-01' };

const BANK: ExamQuestion[] = [
  /* ------------------------------------------------ getting-started */
  {
    id: 'py101-gs-01', module: 'getting-started', lesson: 'print-and-first-program', difficulty: 2, type: 'output', review: R,
    objective: 'Use the sep and end arguments of print()',
    prompt: 'What does this program print?',
    code: 'print("Tea", "Cake", sep="-", end="!")\nprint("Done")',
    options: ['Tea-Cake!Done', 'Tea-Cake!\nDone', 'Tea-Cake-!Done', 'Tea Cake!\nDone'],
    answer: 0,
    why: '`sep="-"` joins the two values with a dash and `end="!"` replaces the usual newline, so the second print continues on the same line.',
  },
  {
    id: 'py101-gs-02', module: 'getting-started', lesson: 'comments', difficulty: 2, type: 'multi', review: R,
    objective: 'Recognise lines that have no effect when a file runs',
    prompt: 'A file contains these four lines. Which lines print nothing and change nothing when the file runs? Choose all that apply.',
    options: ['`# print("hello")`', '`print("# hello")`', '`"""Reminder: tidy this later"""`', '`print()`'],
    answer: [0, 2],
    why: 'A `#` comment is ignored. A string on its own line is evaluated and thrown away. `print("# hello")` prints text that happens to start with #, and `print()` prints an empty line.',
  },
  {
    id: 'py101-gs-03', module: 'getting-started', lesson: 'what-is-python', difficulty: 1, type: 'order', review: R,
    objective: 'Describe what happens when a Python script runs',
    prompt: 'Put these events in the order they happen when you run a script.',
    items: ['You type `python receipt.py` in the terminal', 'Python reads the file and checks the syntax', 'Python runs the statements from top to bottom', 'The output appears in the terminal'],
    why: 'The interpreter is started with the file name, reads and compiles the whole file (a syntax error stops it here), then executes statements in order and writes output as it goes.',
  },

  /* -------------------------------------------- variables-and-types */
  {
    id: 'py101-vt-01', module: 'variables-and-types', lesson: 'data-types', difficulty: 2, type: 'output', review: R,
    objective: 'Predict the result of operators on mixed types',
    prompt: 'A stock form stores the price as text. What does this print?',
    code: 'price = "12"\nqty = 3\nprint(price * qty)',
    options: ['121212', '36', '12 12 12', 'TypeError'],
    answer: 0,
    why: 'Multiplying a string by an integer repeats the string. `"12" * 3` is `"121212"`, not 36.',
  },
  {
    id: 'py101-vt-02', module: 'variables-and-types', lesson: 'data-types', difficulty: 1, type: 'match', review: R,
    objective: 'Identify the type of a literal',
    prompt: 'Match each value to the type Python gives it.',
    pairs: [['`3.0`', 'float'], ['`"3"`', 'str'], ['`3`', 'int'], ['`True`', 'bool']],
    extra: ['list'],
    why: 'A decimal point makes a float, quotes make a str, a whole number is an int, and True/False are bool.',
  },
  {
    id: 'py101-vt-03', module: 'variables-and-types', lesson: 'type-conversion', difficulty: 1, type: 'complete', review: R,
    objective: 'Convert text input to a number',
    prompt: 'Choose the code that fills the blank so the program can do arithmetic with the age.',
    code: 'age_text = input("Age: ")\nnext_year = ___(age_text) + 1\nprint(next_year)',
    options: ['int', 'str', 'len', 'bool'],
    answer: 0,
    why: '`input()` always returns a string. `int()` turns "14" into 14 so `+ 1` adds instead of failing.',
  },

  /* ------------------------------------------------------- operators */
  {
    id: 'py101-op-01', module: 'operators', lesson: 'arithmetic-operators', difficulty: 2, type: 'output', review: R,
    objective: 'Use floor division, modulo and powers',
    prompt: 'What does this print?',
    code: 'print(17 // 5, 17 % 5, 2 ** 3)',
    options: ['3 2 8', '3.4 2 8', '3 2 6', '3.4 2 6'],
    answer: 0,
    why: '`//` divides and drops the fraction (3), `%` gives the remainder (2), and `**` is a power, so `2 ** 3` is 8.',
  },
  {
    id: 'py101-op-02', module: 'operators', lesson: 'comparison-and-logical-operators', difficulty: 1, type: 'single', review: R,
    objective: 'Write a range check',
    prompt: 'A warehouse alert should fire when `stock` is between 10 and 20, including both ends. Which condition is correct?',
    options: ['`10 <= stock <= 20`', '`10 < stock < 20`', '`stock >= 10 or stock <= 20`', '`stock == 10 and 20`'],
    answer: 0,
    why: 'Chained comparison `10 <= stock <= 20` includes both ends. Using `or` is true for every number, and `<` leaves out 10 and 20.',
  },
  {
    id: 'py101-op-03', module: 'operators', lesson: 'comparison-and-logical-operators', difficulty: 3, type: 'multi', review: R,
    objective: 'Evaluate truthiness and chained comparisons',
    prompt: 'Which of these expressions evaluate to `True`? Choose all that apply.',
    options: ['`not 0`', '`"" or False`', '`3 > 2 > 1`', '`1 == 1.0`', '`"a" > "b"`'],
    answer: [0, 2, 3],
    why: '0 is falsy so `not 0` is True. `"" or False` returns False. `3 > 2 > 1` means `3 > 2 and 2 > 1`. An int equals the same float. "a" sorts before "b", so it is not greater.',
  },

  /* --------------------------------------------------- text-and-input */
  {
    id: 'py101-ti-01', module: 'text-and-input', lesson: 'strings-and-f-strings', difficulty: 2, type: 'output', review: R,
    objective: 'Chain string methods and slices',
    prompt: 'What does this print?',
    code: 'name = "ada lovelace"\nprint(name.title()[0:3])',
    options: ['Ada', 'ada', 'ADA', 'Ad'],
    answer: 0,
    why: '`.title()` gives "Ada Lovelace", and the slice `[0:3]` takes characters 0, 1 and 2.',
  },
  {
    id: 'py101-ti-02', module: 'text-and-input', lesson: 'user-input', difficulty: 2, type: 'scenario', review: R,
    objective: 'Diagnose a type error caused by input()',
    prompt: 'A café kiosk asks for a table number with `input()` and adds 1 to show the next free table. It crashes with `TypeError: can only concatenate str (not "int") to str`. What is the best fix?',
    options: ['Wrap the input in `int()` before adding 1', 'Write the 1 as `"1"`', 'Replace `input()` with `print()`', 'Add 1 with `str(1)`'],
    answer: 0,
    why: 'The table number arrives as text. Converting it with `int()` makes `+ 1` arithmetic. Adding `"1"` or `str(1)` would glue text together: table 5 would become "51".',
  },
  {
    id: 'py101-ti-03', module: 'text-and-input', lesson: 'strings-and-f-strings', difficulty: 2, type: 'complete', review: R,
    objective: 'Format a number with two decimal places',
    prompt: 'The receipt must show `Total: 7.50`. What fills the blank?',
    code: 'total = 7.5\nprint(f"Total: {total:___}")',
    options: ['.2f', '2f', '.2', '%2'],
    answer: 0,
    why: '`.2f` means fixed-point with 2 digits after the point. `.2` means 2 significant digits and prints 7.5.',
  },

  /* --------------------------------------------------- control-flow */
  {
    id: 'py101-cf-01', module: 'control-flow', lesson: 'if-elif-else', difficulty: 1, type: 'output', review: R,
    objective: 'Trace an if/elif/else chain',
    prompt: 'What does this print?',
    code: 'temp = 30\nif temp > 25:\n    print("hot")\nelif temp > 15:\n    print("warm")\nelse:\n    print("cold")',
    options: ['hot', 'hot\nwarm', 'warm', 'cold'],
    answer: 0,
    why: 'Only the first true branch runs. 30 > 25, so "hot" prints and the elif is never checked.',
  },
  {
    id: 'py101-cf-02', module: 'control-flow', lesson: 'if-elif-else', difficulty: 1, type: 'error', review: R,
    objective: 'Spot a syntax error in an if statement',
    prompt: 'This code will not run. Click the line with the mistake.',
    code: 'score = 72\nif score >= 50\n    print("pass")\nelse:\n    print("try again")',
    line: 2,
    why: 'Every `if` line must end with a colon: `if score >= 50:`.',
  },
  {
    id: 'py101-cf-03', module: 'control-flow', lesson: 'match-statements', difficulty: 2, type: 'output', review: R,
    objective: 'Trace a match statement with alternatives',
    prompt: 'A delivery robot receives the command below. What does it print?',
    code: 'command = "halt"\nmatch command:\n    case "go":\n        print("moving")\n    case "stop" | "halt":\n        print("stopped")\n    case _:\n        print("unknown")',
    options: ['stopped', 'unknown', 'moving', 'Nothing is printed'],
    answer: 0,
    why: '`case "stop" | "halt":` matches either value, so "halt" prints "stopped". `case _` only runs when nothing above matched.',
  },

  /* ------------------------------------------------------------ loops */
  {
    id: 'py101-lp-01', module: 'loops', lesson: 'for-loops-and-range', difficulty: 1, type: 'output', review: R,
    objective: 'Know where range() stops',
    prompt: 'What does this print?',
    code: 'total = 0\nfor n in range(1, 5):\n    total += n\nprint(total)',
    options: ['10', '15', '4', '1 2 3 4'],
    answer: 0,
    why: '`range(1, 5)` gives 1, 2, 3, 4 (the stop value is left out). 1 + 2 + 3 + 4 = 10.',
  },
  {
    id: 'py101-lp-02', module: 'loops', lesson: 'for-loops-and-range', difficulty: 1, type: 'complete', review: R,
    objective: 'Use modulo to filter numbers in a loop',
    prompt: 'The program should print only the even numbers 2, 4, 6, 8, 10. What fills the blank?',
    code: 'for n in range(1, 11):\n    if n % 2 == ___:\n        print(n)',
    options: ['0', '1', '2', 'n'],
    answer: 0,
    why: 'An even number divided by 2 leaves remainder 0.',
  },
  {
    id: 'py101-lp-03', module: 'loops', lesson: 'while-loops', difficulty: 2, type: 'order', review: R,
    objective: 'Build a while loop that ends',
    prompt: 'Arrange the lines so the program prints 3, 2, 1 and then Liftoff.',
    items: ['`count = 3`', '`while count > 0:`', '`    print(count)`', '`    count -= 1`', '`print("Liftoff")`'],
    why: 'Set the counter first, test it in the while line, print before decreasing (so 3 is printed first), and put the final print outside the loop.',
  },

  /* -------------------------------------------------------- functions */
  {
    id: 'py101-fn-01', module: 'functions', lesson: 'default-and-keyword-arguments', difficulty: 1, type: 'output', review: R,
    objective: 'Override a default argument by keyword',
    prompt: 'What does this print?',
    code: 'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}"\n\nprint(greet("Mia", greeting="Hi"))',
    options: ['Hi, Mia', 'Hello, Mia', 'Mia, Hi', 'Hello, Hi'],
    answer: 0,
    why: 'The keyword argument `greeting="Hi"` replaces the default "Hello".',
  },
  {
    id: 'py101-fn-02', module: 'functions', lesson: 'scope', difficulty: 3, type: 'output', review: R,
    objective: 'Explain local versus global scope',
    prompt: 'What does this print?',
    code: 'count = 5\n\ndef bump():\n    count = 10\n    return count\n\nbump()\nprint(count)',
    options: ['5', '10', '15', 'UnboundLocalError'],
    answer: 0,
    why: 'Assigning inside a function creates a new local `count`. The global `count` is untouched, so 5 prints.',
  },
  {
    id: 'py101-fn-03', module: 'functions', lesson: 'args-and-kwargs', difficulty: 2, type: 'match', review: R,
    objective: 'Name the parts of a function',
    prompt: 'Match each term to what it does.',
    pairs: [
      ['`return`', 'Sends a value back to the caller'],
      ['Parameter', 'A name in the def line that receives a value'],
      ['`*args`', 'Collects extra positional arguments into a tuple'],
      ['`lambda`', 'A small unnamed function written as one expression'],
    ],
    extra: ['Repeats a block while a condition is true'],
    why: '`return` ends the call with a value, parameters receive arguments, `*args` gathers extras into a tuple, and `lambda` builds a one-expression function.',
  },

  /* ------------------------------------------------------ collections */
  {
    id: 'py101-co-01', module: 'collections', lesson: 'tuples', difficulty: 2, type: 'multi', review: R,
    objective: 'Distinguish mutable and immutable types',
    prompt: 'Which of these types can be changed in place after they are created? Choose all that apply.',
    options: ['list', 'tuple', 'dict', 'set', 'str'],
    answer: [0, 2, 3],
    why: 'Lists, dicts and sets have methods that change them (`append`, `update`, `add`). Tuples and strings are immutable: "changing" them builds a new object.',
  },
  {
    id: 'py101-co-02', module: 'collections', lesson: 'dictionaries', difficulty: 2, type: 'output', review: R,
    objective: 'Update and add dictionary keys',
    prompt: 'A stationery shop tracks stock in a dictionary. What does this print?',
    code: 'stock = {"pen": 4, "pad": 2}\nstock["pen"] += 1\nstock["ink"] = 7\nprint(len(stock), stock["pen"])',
    options: ['3 5', '2 5', '3 4', '3 13'],
    answer: 0,
    why: 'Assigning to a new key adds it, so there are 3 keys. "pen" went from 4 to 5.',
  },
  {
    id: 'py101-co-03', module: 'collections', lesson: 'lists', difficulty: 3, type: 'output', review: R,
    objective: 'Explain list aliasing',
    prompt: 'What does this print?',
    code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)',
    options: ['[1, 2, 3]', '[1, 2]', '[3]', 'None'],
    answer: 0,
    why: '`b = a` does not copy the list; both names point to the same list, so appending through `b` changes what `a` shows. Use `a.copy()` for a separate list.',
  },

  /* ----------------------------------------------------- strings-deep */
  {
    id: 'py101-sd-01', module: 'strings-deep', lesson: 'string-methods', difficulty: 1, type: 'output', review: R,
    objective: 'Split a string and index the result',
    prompt: 'What does this print?',
    code: 'code = "PY-101-CORE"\nprint(code.split("-")[1])',
    options: ['101', 'PY', 'CORE', '-'],
    answer: 0,
    why: '`split("-")` gives `["PY", "101", "CORE"]`, and index 1 is the second item.',
  },
  {
    id: 'py101-sd-02', module: 'strings-deep', lesson: 'slicing-patterns', difficulty: 3, type: 'output', review: R,
    objective: 'Combine reverse and prefix slices',
    prompt: 'What does this print?',
    code: 'word = "python"\nprint(word[::-1][:3])',
    options: ['noh', 'pyt', 'hon', 'nohtyp'],
    answer: 0,
    why: '`[::-1]` reverses to "nohtyp", then `[:3]` keeps the first three characters.',
  },
  {
    id: 'py101-sd-03', module: 'strings-deep', lesson: 'regular-expressions-basics', difficulty: 2, type: 'single', review: R,
    objective: 'Pick the right re function',
    prompt: 'Which call returns `["12", "3"]` for `text = "Order 12 has 3 items"`?',
    options: ['`re.findall(r"\\d+", text)`', '`re.match(r"\\d+", text)`', '`re.search(r"\\d", text)`', '`re.split(r"\\d+", text)`'],
    answer: 0,
    why: '`findall` returns every match as a list. `match` only checks the start (and fails here), `search` returns the first match object, and `split` returns the text between numbers.',
  },

  /* ------------------------------------------------------ files-errors */
  {
    id: 'py101-fe-01', module: 'files-errors', lesson: 'try-except-finally', difficulty: 2, type: 'output', review: R,
    objective: 'Trace try, except and finally',
    prompt: 'What does this print?',
    code: 'try:\n    value = int("4a")\n    print("parsed")\nexcept ValueError:\n    print("bad number")\nfinally:\n    print("checked")',
    options: ['bad number\nchecked', 'parsed\nchecked', 'bad number', 'checked'],
    answer: 0,
    why: '`int("4a")` raises ValueError before "parsed" can print. The except block runs, and `finally` always runs last.',
  },
  {
    id: 'py101-fe-02', module: 'files-errors', lesson: 'with-and-context-managers', difficulty: 2, type: 'scenario', review: R,
    objective: 'Choose a file mode and safe closing',
    prompt: 'A shop script adds each day\'s sales to `sales.log`. Old lines must be kept, and the file must close even if an error happens. Which line should open the file?',
    options: ['`with open("sales.log", "a") as f:`', '`with open("sales.log", "w") as f:`', '`f = open("sales.log", "a")`', '`f = open("sales.log", "r")`'],
    answer: 0,
    why: 'Mode "a" appends instead of wiping the file ("w"), and `with` closes the file even when an exception is raised.',
  },
  {
    id: 'py101-fe-03', module: 'files-errors', lesson: 'try-except-finally', difficulty: 2, type: 'order', review: R,
    objective: 'Know the structure of a full try statement',
    prompt: 'Put the clauses of a try statement in the order Python requires.',
    items: ['`try:`', '`except ValueError:`', '`else:`', '`finally:`'],
    why: '`try` comes first, then one or more `except` clauses, then the optional `else` (runs if nothing was raised), and `finally` is always last.',
  },

  /* ----------------------------------------------------------- modules */
  {
    id: 'py101-mo-01', module: 'modules', lesson: 'name-main-guard', difficulty: 2, type: 'single', review: R,
    objective: 'Explain the main guard',
    prompt: 'What does `if __name__ == "__main__":` do in `prices.py`?',
    options: [
      'Runs its block only when prices.py is run directly, not when it is imported',
      'Makes prices.py run faster',
      'Stops other files from importing prices.py',
      'Runs its block every time any module is imported',
    ],
    answer: 0,
    why: 'When a file is run directly its `__name__` is "__main__"; when it is imported, `__name__` is the module name, so the guarded block is skipped.',
  },
  {
    id: 'py101-mo-02', module: 'modules', lesson: 'standard-library-tour', difficulty: 1, type: 'match', review: R,
    objective: 'Choose a standard-library module for a job',
    prompt: 'Match each standard-library module to the job it is for.',
    pairs: [['`random`', 'Pick a random winner'], ['`datetime`', 'Work out a due date'], ['`json`', 'Turn a dict into text for an API'], ['`pathlib`', 'Build a file path that works on every OS']],
    extra: ['Draw a bar chart'],
    why: 'Each is in the standard library. Charts need an outside package such as matplotlib.',
  },
  {
    id: 'py101-mo-03', module: 'modules', lesson: 'pip-and-virtual-environments', difficulty: 2, type: 'order', review: R,
    objective: 'Set up a project environment',
    prompt: 'Arrange the steps to give a new project its own packages and record them.',
    items: ['`python -m venv .venv`', 'Activate the environment', '`pip install requests`', '`pip freeze > requirements.txt`'],
    why: 'Create the environment, activate it so pip installs into it, install what you need, then save the exact versions.',
  },

  /* --------------------------------------------------------------- oop */
  {
    id: 'py101-oo-01', module: 'oop', lesson: 'methods', difficulty: 3, type: 'output', review: R,
    objective: 'Trace methods that return self',
    prompt: 'What does this print?',
    code: 'class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def add(self, n=1):\n        self.value += n\n        return self\n\nc = Counter()\nc.add().add(5)\nprint(c.value)',
    options: ['6', '5', '1', 'AttributeError'],
    answer: 0,
    why: '`add()` returns the same object, so the calls chain: 0 + 1, then + 5.',
  },
  {
    id: 'py101-oo-02', module: 'oop', lesson: 'methods', difficulty: 2, type: 'error', review: R,
    objective: 'Spot a missing self parameter',
    prompt: 'Running this raises `TypeError` on the last line. Click the line that causes it.',
    code: 'class Wallet:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def spend(amount):\n        self.balance -= amount\n\nw = Wallet(50)\nw.spend(20)',
    line: 5,
    why: 'Methods receive the object as their first argument. `def spend(amount)` has no `self`, so `w.spend(20)` passes two arguments to a method that takes one.',
  },
  {
    id: 'py101-oo-03', module: 'oop', lesson: 'polymorphism', difficulty: 2, type: 'output', review: R,
    objective: 'Predict overridden methods',
    prompt: 'What does this print?',
    code: 'class Animal:\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return "Woof"\n\nfor pet in [Animal(), Dog()]:\n    print(pet.speak())',
    options: ['...\nWoof', 'Woof\nWoof', '...\n...', 'Woof\n...'],
    answer: 0,
    why: 'Each object uses its own class\'s `speak`. Dog overrides it; Animal keeps the original.',
  },

  /* ---------------------------------------------------------- advanced */
  {
    id: 'py101-ad-01', module: 'advanced', lesson: 'generators', difficulty: 2, type: 'output', review: R,
    objective: 'Trace a generator',
    prompt: 'What does this print?',
    code: 'def evens(limit):\n    n = 0\n    while n < limit:\n        yield n\n        n += 2\n\nprint(list(evens(7)))',
    options: ['[0, 2, 4, 6]', '[0, 2, 4, 6, 8]', '[2, 4, 6]', '<generator object evens>'],
    answer: 0,
    why: 'The generator yields 0, 2, 4, 6 and stops when n reaches 8. `list()` collects every value.',
  },
  {
    id: 'py101-ad-02', module: 'advanced', lesson: 'decorators', difficulty: 3, type: 'output', review: R,
    objective: 'Trace a decorator',
    prompt: 'What does this print?',
    code: 'def shout(fn):\n    def wrapper():\n        return fn().upper() + "!"\n    return wrapper\n\n@shout\ndef hello():\n    return "hi"\n\nprint(hello())',
    options: ['HI!', 'hi', 'hi!', 'HI'],
    answer: 0,
    why: '`@shout` replaces `hello` with `wrapper`, which calls the original, upper-cases it and adds "!".',
  },
  {
    id: 'py101-ad-03', module: 'advanced', lesson: 'type-hints', difficulty: 2, type: 'multi', review: R,
    objective: 'Describe what type hints do and do not do',
    prompt: 'Which statements about type hints are true? Choose all that apply.',
    options: ['Python does not enforce them when the code runs', 'Tools such as mypy use them to find mistakes before running', 'A wrong hint raises TypeError at runtime', '`list[int]` describes a list of integers', 'They make the code run faster'],
    answer: [0, 1, 3],
    why: 'Hints are notes for people and tools. The interpreter ignores them at runtime, so they neither raise errors nor speed code up.',
  },

  /* ----------------------------------------------------------- testing */
  {
    id: 'py101-te-01', module: 'testing', lesson: 'debugging-step-by-step', difficulty: 1, type: 'order', review: R,
    objective: 'Follow a debugging process',
    prompt: 'Arrange these debugging steps in a sensible order.',
    items: ['Reproduce the bug reliably', 'Read the last line of the traceback and the line it points to', 'Test a guess with a print or a breakpoint', 'Fix the code and rerun the test'],
    why: 'You cannot fix what you cannot repeat. The traceback tells you where to look, a small experiment confirms the cause, and rerunning proves the fix.',
  },
  {
    id: 'py101-te-02', module: 'testing', lesson: 'reading-tracebacks', difficulty: 2, type: 'error', review: R,
    objective: 'Find a logic error',
    prompt: '`average([2, 4])` should return 3 but returns 2.0. Click the line with the bug.',
    code: 'def average(values):\n    total = 0\n    for v in values:\n        total += v\n    return total / len(values) - 1',
    line: 5,
    why: 'The total is right (6), but `- 1` subtracts one from the average. There is no error message: it is a logic error.',
  },
  {
    id: 'py101-te-03', module: 'testing', lesson: 'pytest-basics', difficulty: 1, type: 'complete', review: R,
    objective: 'Write a pytest check',
    prompt: 'What fills the blank so pytest fails the test when the discount is wrong?',
    code: 'def test_discount():\n    ___ apply_discount(100, 0.2) == 80',
    options: ['assert', 'return', 'check', 'raise'],
    answer: 0,
    why: 'pytest uses plain `assert`. If the expression is false, the test fails and pytest shows both values.',
  },
];

export const PY101_EXAM: ExamSpec = {
  course: 'py-101',
  title: 'Python Core Certification Exam',
  modes: {
    cert: { label: 'Certification', questions: 50, minutes: 60, pass: 70, allowBack: false, showCount: false, review: 'summary', partial: true, certifies: true },
    practice: { label: 'Practice', questions: 20, minutes: 25, pass: 70, allowBack: true, showCount: true, review: 'full', partial: true, certifies: false },
  },
  blueprint: {
    'getting-started': 2, 'variables-and-types': 4, operators: 3, 'text-and-input': 3, 'control-flow': 4, loops: 4, functions: 5,
    collections: 5, 'strings-deep': 3, 'files-errors': 4, modules: 3, oop: 5, advanced: 3, testing: 2,
  },
  bank: BANK,
};
