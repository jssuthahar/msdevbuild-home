import type { SceneSpec } from '@msdevbuild/config/scenes';

/**
 * Python: one stick-figure scene per lesson, shown under "Explain it like I'm 10".
 * Key = <course>/<lesson slug>. A lesson's own `scene` field (a hand-made
 * scene, e.g. for-loops-and-range) wins over this map.
 * Templates and their data: @msdevbuild/config src/scenes.ts.
 */
const A = 'py-101/';
const B = 'py-401/';

export const PYTHON_SCENES: Record<string, SceneSpec> = {
  /* ----------------------------------------------------- getting started */
  [`${A}what-is-python`]: { template: 'flow', data: { steps: ['You write steps', 'Python reads them', 'Computer does them'], item: 'hello.py' }, caption: 'Python runs your instructions one by one, top to bottom.' },
  [`${A}print-and-first-program`]: { template: 'flow', data: { steps: ['print("Hello")', 'Python runs it', 'Hello on screen'], item: 'code' }, caption: 'print() shows whatever you give it on the screen.' },
  [`${A}comments`]: { template: 'gate', data: { gate: 'Python skips #', good: 'print(total)', bad: '# a note', target: 'Runs' }, caption: 'Python skips everything after # on a line; comments are notes for people.' },

  /* ---------------------------------------------- variables and types */
  [`${A}variables`]: { template: 'store', data: { box: 'age', item: '25', op: 'both' }, caption: 'A variable is a labelled box: put a value in, read it back by its name.' },
  [`${A}data-types`]: { template: 'router', data: { hub: 'type()', targets: ['int', 'float', 'str', 'bool'], tags: ['42', '3.14', '"hi"', 'True'] }, caption: 'Every value has a type: whole numbers, decimals, text or True/False.' },
  [`${A}type-conversion`]: { template: 'lever', data: { machine: 'int()', from: '"42" (text)', to: '42 (number)' }, caption: 'int(), float() and str() turn a value into another type.' },

  /* ------------------------------------------------------- operators */
  [`${A}arithmetic-operators`]: { template: 'lever', data: { machine: '7 // 2 and 7 % 2', from: '7 apples, 2 kids', to: '3 each, 1 left' }, caption: '// gives the whole share, % gives what is left over.' },
  [`${A}comparison-and-logical-operators`]: { template: 'gate', data: { gate: 'age >= 13 and ticket', good: '15, has ticket', bad: '10, has ticket', target: 'True: enter' }, caption: 'Comparisons give True or False; and/or combine them.' },

  /* ------------------------------------------------ strings and input */
  [`${A}strings-and-f-strings`]: { template: 'lever', data: { machine: 'f"Hi {name}"', from: 'name = "Asha"', to: 'Hi Asha' }, caption: 'An f-string drops values straight into text.' },
  [`${A}user-input`]: { template: 'flow', data: { steps: ['input("Name? ")', 'User types', 'name = "Ravi"'], item: 'prompt' }, caption: 'input() waits for the user and always gives you back text.' },

  /* ------------------------------------------------------ conditions */
  [`${A}if-elif-else`]: { template: 'router', data: { hub: 'if / elif / else', targets: ['go', 'slow down', 'stop'], tags: ['green', 'yellow', 'red'] }, caption: 'Python checks each condition in order and runs only the first one that is true.' },
  [`${A}nested-conditions`]: { template: 'flow', data: { steps: ['Has ticket?', 'Age 13+?', 'Enter'], item: 'visitor' }, caption: 'The inner question is only asked if the outer one was yes.' },
  [`${A}match-statements`]: { template: 'router', data: { hub: 'match command', targets: ['case "start"', 'case "stop"', 'case _'], tags: ['start', 'stop', 'dance'] }, caption: 'match drops each value into the case whose pattern fits; _ catches the rest.' },

  /* ----------------------------------------------------------- loops */
  [`${A}while-loops`]: { template: 'belt', data: { items: ['3', '2', '1'], code: 'while sweets > 0:', var: 'sweets', out: 'eat one, {x} left' }, caption: 'A while loop keeps going as long as its condition is true.' },
  [`${A}break-continue-else`]: { template: 'belt', data: { items: ['"a"', '"x"', '"key"'], code: 'for item in box:', var: 'item', out: 'checked {x}' }, caption: 'continue skips to the next item; break stops as soon as you find it.' },
  [`${A}nested-loops`]: { template: 'belt', data: { items: ['(1, a)', '(1, b)', '(2, a)', '(2, b)'], code: 'for n in [1, 2]: for c in "ab":', var: 'pair', out: '{x}' }, caption: 'The inner loop runs all the way round for every step of the outer loop.' },

  /* ------------------------------------------------------- functions */
  [`${A}defining-functions`]: { template: 'store', data: { box: 'def greet():', item: 'print("Hi")', op: 'both' }, caption: 'def stores the recipe; calling greet() is what actually cooks it.' },
  [`${A}parameters-and-return`]: { template: 'lever', data: { machine: 'square(n)', from: 'n = 4 goes in', to: 'return 16' }, caption: 'Parameters go in, the return value comes out for the caller to use.' },
  [`${A}default-and-keyword-arguments`]: { template: 'lever', data: { machine: 'greet(name, greeting="Hi")', from: 'greet("Ana")', to: 'Hi Ana' }, caption: 'Defaults fill in what you leave out; keywords let you name what you pass.' },
  [`${A}args-and-kwargs`]: { template: 'compare', data: { a: { title: '*args', note: 'Any number of values, as a tuple.' }, b: { title: '**kwargs', note: 'Any named values, as a dict.' }, pick: 'both' }, caption: '*args collects extra positional values; **kwargs collects extra named ones.' },
  [`${A}scope`]: { template: 'stack', data: { title: 'Where Python looks', layers: ['Local (inside the function)', 'Enclosing', 'Global', 'Built-in'] }, caption: 'Python looks for a name locally first, then outward: LEGB.' },
  [`${A}lambda-functions`]: { template: 'belt', data: { items: ['3', '1', '2'], code: 'sorted(nums, key=lambda n: -n)', var: 'n', out: 'key {x}' }, caption: 'A lambda is a tiny nameless function, handed to sorted, map or filter.' },
  [`${A}recursion`]: { template: 'stack', data: { title: 'fact(3)', layers: ['fact(1) = 1 (base case)', 'fact(2) = 2 * fact(1)', 'fact(3) = 3 * fact(2)'] }, caption: 'A recursive function calls itself on a smaller problem until it hits the base case.' },

  /* ----------------------------------------------------- collections */
  [`${A}lists`]: { template: 'store', data: { box: 'fruits list', item: '"kiwi"', op: 'both' }, caption: 'append() adds to the end of a list; index or pop() reads it back.' },
  [`${A}tuples`]: { template: 'gate', data: { gate: 'tuple: no changes', good: 'point[0]', bad: 'point[0] = 5', target: 'Read' }, caption: 'You can read a tuple, but you cannot change it.' },
  [`${A}sets`]: { template: 'gate', data: { gate: 'set: no repeats', good: '"blue"', bad: '"red" again', target: 'In the set' }, caption: 'A set keeps each value once; adding a duplicate does nothing.' },
  [`${A}dictionaries`]: { template: 'store', data: { box: 'ages dict', item: '"Ravi": 11', op: 'both' }, caption: 'A dictionary stores values under keys; look them up by key, not position.' },
  [`${A}comprehensions`]: { template: 'belt', data: { items: ['1', '2', '3'], code: '[n * n for n in nums]', var: 'n', out: 'add {x} squared' }, caption: 'A comprehension builds a new list from each item, in one line.' },
  [`${A}unpacking`]: { template: 'router', data: { hub: 'x, y, z = point', targets: ['x', 'y', 'z'], tags: ['3', '5', '7'] }, caption: 'Unpacking sends each value straight into its own variable.' },
  [`${A}sorting-and-searching`]: { template: 'lever', data: { machine: 'sorted()', from: '[5, 2, 9, 1]', to: '[1, 2, 5, 9]' }, caption: 'sorted() returns a new list in order; in and index() search it.' },

  /* ------------------------------------------------- strings in depth */
  [`${A}string-methods`]: { template: 'flow', data: { steps: ['strip()', 'lower()', 'split(",")'], item: '" A,B "' }, caption: 'Chain string methods to clean and split text.' },
  [`${A}formatting-numbers-and-dates`]: { template: 'lever', data: { machine: 'f"{price:,.2f}"', from: '1234.5', to: '1,234.50' }, caption: 'Format specs change how a number looks, not its value.' },
  [`${A}slicing-patterns`]: { template: 'lever', data: { machine: 'word[1:4]', from: '"python"', to: '"yth"' }, caption: 'A slice takes from start up to, but not including, stop.' },
  [`${A}regular-expressions-basics`]: { template: 'gate', data: { gate: 'r"\\d{3}-\\d{4}"', good: '555-1234', bad: 'call me', target: 'Match' }, caption: 'A regex describes a text pattern; re.search finds text that fits it.' },

  /* ------------------------------------------------- files and errors */
  [`${A}reading-and-writing-files`]: { template: 'store', data: { box: 'notes.txt', item: '"buy milk"', op: 'both' }, caption: 'Write text to a file, then open it again to read it back.' },
  [`${A}with-and-context-managers`]: { template: 'flow', data: { steps: ['with open()', 'Use the file', 'Closed for you'], item: 'file' }, caption: 'with closes the file for you, even if an error happens inside.' },
  [`${A}csv-and-json`]: { template: 'compare', data: { a: { title: 'CSV', note: 'A table: rows, commas between values.' }, b: { title: 'JSON', note: 'Labelled boxes inside boxes.' }, pick: 'none' }, caption: 'CSV for flat tables, JSON for nested data; Python reads and writes both.' },
  [`${A}try-except-finally`]: { template: 'gate', data: { gate: 'try / except', good: 'int("42")', bad: 'int("abc")', target: 'Program continues' }, caption: 'except catches the error so the program can carry on; finally always runs.' },
  [`${A}raising-and-custom-exceptions`]: { template: 'gate', data: { gate: 'raise ValueError', good: 'age = 12', bad: 'age = -5', target: 'Saved' }, caption: 'raise stops the code on purpose with a clear error message.' },

  /* --------------------------------------------- modules and packages */
  [`${A}import-and-from`]: { template: 'compare', data: { a: { title: 'import math', note: 'The whole toolbox: math.sqrt().' }, b: { title: 'from math import sqrt', note: 'Just the one tool: sqrt().' }, pick: 'none' }, caption: 'import brings in a module; from … import brings in one name from it.' },
  [`${A}standard-library-tour`]: { template: 'checklist', data: { title: 'Already in Python', items: ['random', 'datetime', 'pathlib', 'collections'] }, caption: 'Check the standard library before you write or install a tool.' },
  [`${A}pip-and-virtual-environments`]: { template: 'flow', data: { steps: ['python -m venv .venv', 'activate', 'pip install requests'], item: 'project' }, caption: 'Each project gets its own environment, so its packages never clash.' },
  [`${A}name-main-guard`]: { template: 'gate', data: { gate: '__name__ == "__main__"', good: 'python app.py', bad: 'import app', target: 'main() runs' }, caption: 'Code under the guard runs only when you run the file, not when you import it.' },

  /* ---------------------------------------------- object-oriented */
  [`${A}classes-and-objects`]: { template: 'router', data: { hub: 'class Cookie', targets: ['cookie 1', 'cookie 2', 'cookie 3'], tags: ['choc', 'jam', 'plain'] }, caption: 'One class, many objects, each with its own values.' },
  [`${A}init-and-attributes`]: { template: 'flow', data: { steps: ['Pet("Rex")', '__init__ runs', 'self.name = "Rex"'], item: 'new pet' }, caption: '__init__ runs when an object is made and sets its attributes on self.' },
  [`${A}methods`]: { template: 'lever', data: { machine: 'account.deposit(50)', from: 'balance 100', to: 'balance 150' }, caption: 'A method changes that one object, not every object of the class.' },
  [`${A}inheritance`]: { template: 'stack', data: { title: 'class SmartPhone(Phone)', layers: ['SmartPhone: + camera', 'Phone: call(), text()'] }, caption: 'A child class keeps everything from its parent and adds or changes some parts.' },
  [`${A}polymorphism`]: { template: 'router', data: { hub: 'pet.speak()', targets: ['Dog', 'Cat', 'Parrot'], tags: ['Woof', 'Meow', 'Hello'] }, caption: 'The same method call does the right thing for each type.' },
  [`${A}encapsulation`]: { template: 'gate', data: { gate: 'Only via methods', good: 'bank.deposit(5)', bad: 'bank._balance = 999', target: 'Balance' }, caption: 'Keep data inside the object and change it only through its methods.' },
  [`${A}dunder-methods`]: { template: 'router', data: { hub: 'Python sees…', targets: ['__str__', '__eq__', '__add__'], tags: ['print(x)', 'x == y', 'x + y'] }, caption: 'Dunder methods tell Python what print, == and + mean for your class.' },
  [`${A}dataclasses`]: { template: 'lever', data: { machine: '@dataclass', from: '3 fields written', to: '__init__, __repr__, ==' }, caption: '@dataclass writes __init__, __repr__ and == for you from the field list.' },

  /* --------------------------------------------------------- advanced */
  [`${A}iterators`]: { template: 'belt', data: { items: ['"a"', '"b"', '"c"'], code: 'it = iter(letters)', var: 'next(it)', out: 'got {x}' }, caption: 'next() gives the next item each time, until StopIteration.' },
  [`${A}generators`]: { template: 'belt', data: { items: ['1', '2', '3'], code: 'def count(): yield …', var: 'yield', out: 'gave {x}, paused' }, caption: 'A generator yields one value, pauses, and continues when asked for the next.' },
  [`${A}decorators`]: { template: 'stack', data: { title: '@timer', layers: ['timer: start clock', 'your function', 'timer: print time'] }, caption: 'A decorator wraps a function with extra behaviour without changing it.' },
  [`${A}type-hints`]: { template: 'gate', data: { gate: 'age: int (checker)', good: 'age = 12', bad: 'age = "twelve"', target: 'OK' }, caption: 'Type hints label what a value should be; a checker warns when it does not match.' },

  /* ------------------------------------------- testing and debugging */
  [`${A}reading-tracebacks`]: { template: 'stack', data: { title: 'Traceback (read bottom up)', layers: ['main() line 10', 'total() line 4', 'ZeroDivisionError'] }, caption: 'Read a traceback from the bottom: the last line says what went wrong and where.' },
  [`${A}debugging-step-by-step`]: { template: 'flow', data: { steps: ['Reproduce', 'Breakpoint', 'Step + inspect', 'Fix'], item: 'bug' }, caption: 'Reproduce it, pause at a breakpoint, step through and inspect the values.' },
  [`${A}assert`]: { template: 'gate', data: { gate: 'assert total >= 0', good: 'total = 12', bad: 'total = -3', target: 'Carry on' }, caption: 'assert stops the program with your message if something you promised is false.' },
  [`${A}pytest-basics`]: { template: 'checklist', data: { title: 'pytest', items: ['test_add passed', 'test_zero passed', 'test_negative passed'] }, caption: 'pytest runs every test_ function and reports what passed and failed.' },

  /* ============================================================ PY-401 */
  [`${B}numpy-arrays`]: { template: 'compare', data: { a: { title: 'list', note: 'Anything goes. Slow for maths.' }, b: { title: 'NumPy array', note: 'One type, fixed shape. Fast maths.' }, pick: 'b', verdict: 'Numbers: use arrays' }, caption: 'A NumPy array holds one type in a fixed shape, so maths runs fast.' },
  [`${B}array-indexing-and-slicing`]: { template: 'lever', data: { machine: 'grid[:, 0]', from: '3 x 3 grid', to: 'first column' }, caption: 'arr[row, col] picks one value; a : takes a whole row or column.' },
  [`${B}vectorised-maths`]: { template: 'lever', data: { machine: 'prices * 1.1', from: '[10, 20, 30]', to: '[11, 22, 33]' }, caption: 'One operation applies to every element at once, with no loop.' },
  [`${B}boolean-masks`]: { template: 'gate', data: { gate: 'scores > 50', good: '72', bad: '41', target: 'Kept' }, caption: 'A mask of True and False keeps only the values that pass the test.' },
  [`${B}aggregations-and-axes`]: { template: 'compare', data: { a: { title: 'sum(axis=0)', note: 'Down each column.' }, b: { title: 'sum(axis=1)', note: 'Across each row.' }, pick: 'none' }, caption: 'axis=0 works down the columns, axis=1 across the rows.' },
  [`${B}pandas-series`]: { template: 'store', data: { box: 'Series (index: name)', item: 'Asha: 91', op: 'both' }, caption: 'A Series is values with labels; look one up by its label.' },
  [`${B}pandas-dataframes`]: { template: 'stack', data: { title: 'DataFrame', layers: ['columns: name, class, mark', 'row 0: Asha, 5A, 91', 'row 1: Ravi, 5B, 78'] }, caption: 'A DataFrame is a table: each row a record, each column one field.' },
  [`${B}reading-csv-and-excel`]: { template: 'flow', data: { steps: ['sales.csv', 'pd.read_csv()', 'DataFrame'], item: 'file' }, caption: 'read_csv and read_excel turn a file into a DataFrame.' },
  [`${B}selecting-rows-and-columns`]: { template: 'compare', data: { a: { title: 'loc', note: 'By label: df.loc["Asha"].' }, b: { title: 'iloc', note: 'By position: df.iloc[0].' }, pick: 'none' }, caption: 'loc selects by label, iloc by position.' },
  [`${B}filtering-rows`]: { template: 'gate', data: { gate: 'df[df.city == "KL"]', good: 'city = KL', bad: 'city = Penang', target: 'Result' }, caption: 'A filter keeps only the rows that match your rule.' },
  [`${B}missing-values`]: { template: 'compare', data: { a: { title: 'dropna()', note: 'Remove rows with blanks.' }, b: { title: 'fillna()', note: 'Fill blanks with a value.' }, pick: 'none' }, caption: 'Drop rows with missing values, or fill them, before you calculate.' },
  [`${B}fixing-types-and-dates`]: { template: 'lever', data: { machine: 'pd.to_datetime()', from: '"03/01/2026" (text)', to: '2026-01-03 (date)' }, caption: 'Convert text to numbers and dates so you can sort and calculate.' },
  [`${B}duplicates`]: { template: 'gate', data: { gate: 'drop_duplicates()', good: 'Asha (first)', bad: 'Asha (again)', target: 'Kept' }, caption: 'drop_duplicates keeps the first copy of each row.' },
  [`${B}cleaning-text-columns`]: { template: 'flow', data: { steps: ['str.strip()', 'str.title()', 'replace()'], item: '"  asha RAO "' }, caption: 'Strip spaces, fix the case and tidy text so equal names match.' },
  [`${B}groupby`]: { template: 'router', data: { hub: 'groupby("colour")', targets: ['red: 4', 'blue: 3', 'green: 5'] }, caption: 'groupby sorts rows into piles, then counts or sums each pile.' },
  [`${B}pivot-tables`]: { template: 'lever', data: { machine: 'pivot_table()', from: 'long list of rows', to: 'friends x days grid' }, caption: 'A pivot table turns a long list into a grid of totals.' },
  [`${B}merge-and-join`]: { template: 'flow', data: { steps: ['orders', 'match on ticket', 'orders + names'], item: 'ticket 10' }, caption: 'merge matches rows from two tables on a shared key.' },
  [`${B}apply-and-map`]: { template: 'belt', data: { items: ['"D"', '"E"', '"F"'], code: 'df.grade.map(names)', var: 'grade', out: '{x} → full name' }, caption: 'map translates each value; apply runs your function on each one.' },
  [`${B}matplotlib-basics`]: { template: 'stack', data: { title: 'A matplotlib chart', layers: ['plot(): the line', 'axes: the chart box', 'figure: the paper'] }, caption: 'A figure holds axes; you draw lines and bars on the axes.' },
  [`${B}charts-from-pandas`]: { template: 'flow', data: { steps: ['DataFrame', 'df.plot.bar()', 'Bar chart'], item: 'sales' }, caption: 'pandas draws the chart from the table, labels included.' },
  [`${B}choosing-the-right-chart`]: { template: 'router', data: { hub: 'What is the question?', targets: ['Line', 'Bar', 'Histogram'], tags: ['over time?', 'who has more?', 'how spread?'] }, caption: 'Pick the chart that answers your question.' },
  [`${B}exploratory-analysis-checklist`]: { template: 'checklist', data: { title: 'Before analysing', items: ['Shape and types', 'Missing values', 'Duplicates', 'Odd values'] }, caption: 'Check what is in the data, and what is wrong with it, before you analyse.' },
  [`${B}sales-analysis-lab`]: { template: 'flow', data: { steps: ['Load', 'Clean', 'Group by month', 'Chart'], item: 'receipts' }, caption: 'Load, clean, summarise and chart: a full analysis from receipts to answer.' },
};
