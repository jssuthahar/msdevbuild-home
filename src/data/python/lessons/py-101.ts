/**
 * PY-101 Python Fundamentals: every lesson, in course order.
 * `expected` must match what `code` really prints; run `npm run check:python` after any edit.
 */
import { py, type Lesson } from './types';

const DOCS = 'https://docs.python.org/3';

export const PY101_LESSONS: Lesson[] = [
  /* ------------------------------------------------------------ Getting started */
  {
    slug: 'what-is-python',
    title: 'What is Python?',
    seoTitle: "What is Python? A Beginner's Guide",
    description: 'What Python is, why it leads AI and automation in 2026, and your first three lines of code, run live in the browser. No install needed.',
    answer: 'Python is a general-purpose programming language that reads almost like plain English. It is used for AI, data analysis, automation, web back ends and scripting. You write instructions in a .py file and the Python interpreter runs them line by line.',
    learn: ['What Python is and where it is used', 'Why Python is the main language of AI work', 'How to run your first line of Python'],
    story: "You ask an AI assistant to rename 300 holiday photos by date. It replies with 12 lines of Python. Do you run it? If you can read Python, you can tell in ten seconds whether it renames your photos or deletes them.",
    eli10: "A computer does exactly what it is told, nothing more. Python is a way of telling it, using words that look a lot like English. You write the steps, and Python follows them one by one, top to bottom.",
    tip: "Python 2 reached end of life in 2020. If a tutorial writes `print \"hi\"` without brackets, it is teaching Python 2: find a newer one.",
    why: 'Most AI libraries, data tools and automation scripts are written in Python. Even if an AI assistant writes the code for you, you need to read Python to check that it does the right thing.',
    explain: [
      'Python was created by Guido van Rossum and first released in 1991. It is **interpreted**: there is no separate compile step you run by hand. The interpreter reads your program from top to bottom and runs each line.',
      'Python cares about readability. Blocks of code are marked by indentation instead of curly braces, so well-formatted code is the only kind that runs.',
      'The editor on this page runs real Python 3 inside your browser using Pyodide, which is CPython compiled to WebAssembly. Nothing is sent to a server.',
    ],
    syntax: py`
print("text to show")
`,
    table: {
      head: ['Area', 'What Python does there', 'Popular libraries'],
      rows: [
        ['AI and machine learning', 'Train and call models', 'PyTorch, scikit-learn'],
        ['Data analysis', 'Clean and summarise data', 'pandas, NumPy'],
        ['Automation', 'Rename files, call APIs, send reports', 'requests, pathlib'],
        ['Web back ends', 'Serve APIs and websites', 'FastAPI, Django'],
        ['Games', 'Build 2D games', 'pygame'],
      ],
    },
    code: py`
print("Hello from Python!")
print(2 + 3)
print("Python" * 3)
`,
    expected: py`
Hello from Python!
5
PythonPythonPython
`,
    realWorld: 'A finance team gets 40 Excel files every month and copies totals into one sheet by hand. A 20-line Python script does it in two seconds and never mistypes a number.',
    challenge: {
      task: 'Change the program so it prints exactly: I am learning Python',
      starter: py`
print("Hello from Python!")
`,
      hint: 'Put your sentence between the quotes inside print(). Capital letters matter.',
      solution: py`
print("I am learning Python")
`,
      test: py`
assert __stdout__.strip() == "I am learning Python", "Your output should be exactly: I am learning Python"
`,
    },
    quiz: [
      { q: 'What kind of language is Python?', options: ['A general-purpose, interpreted language', 'A database query language', 'A markup language like HTML', 'A language that only runs in browsers'], answer: 0, why: 'Python is general purpose (AI, web, scripts, data) and interpreted: the interpreter runs your code line by line.' },
      { q: 'Who created Python?', options: ['James Gosling', 'Guido van Rossum', 'Bjarne Stroustrup', 'Brendan Eich'], answer: 1, why: 'Guido van Rossum created Python and released it in 1991. Gosling made Java, Stroustrup C++, Eich JavaScript.' },
      { q: 'What does print(2 + 3) show?', options: ['2 + 3', '"5"', '5', '23'], answer: 2, why: 'Python works out 2 + 3 first and prints the result, 5. Without quotes it is maths, not text.' },
      { q: 'Which file extension do Python programs use?', options: ['.pt', '.pyt', '.py', '.python'], answer: 2, why: 'Python source files end in .py, for example app.py.' },
      { q: 'How does Python mark a block of code, such as the body of a loop?', options: ['Curly braces { }', 'Indentation', 'BEGIN and END keywords', 'Semicolons'], answer: 1, why: 'Python uses indentation (usually four spaces) to group lines into a block.' },
    ],
    faq: [
      { q: 'Is Python good for beginners?', a: 'Yes. Python has short, readable syntax, so beginners spend their time on ideas rather than punctuation. It is also used in real jobs, so what you learn first stays useful.' },
      { q: 'Do I need to install Python to start?', a: 'No. Every lesson here runs real Python in your browser. Install Python from python.org later, when you want to build programs on your own computer.' },
      { q: 'Is Python still worth learning when AI can write code?', a: 'Yes. AI tools write a lot of Python, and someone has to read it, test it and fix it. Knowing Python is how you tell good generated code from code that only looks right.' },
    ],
    docs: [
      { label: 'The Python Tutorial', href: `${DOCS}/tutorial/index.html` },
      { label: 'Whetting your appetite', href: `${DOCS}/tutorial/appetite.html` },
    ],
  },
  {
    slug: 'print-and-first-program',
    title: 'print() and your first program',
    seoTitle: 'Python print() Function: sep, end and \\n',
    description: 'Learn Python print() with live examples: print text and numbers, change the separator with sep, stay on one line with end, and add new lines with \\n.',
    answer: 'print() is the built-in Python function that shows values on the screen. You can pass it several values separated by commas, and it puts a space between them and a new line at the end. The sep and end arguments change those two defaults.',
    learn: ['Print text and numbers', 'Print several values at once', 'Control spacing with sep and end', 'Use \\n for a new line'],
    story: "Your program runs, finishes, and shows nothing. Did it work? Without print() you cannot tell. Even senior developers still reach for print first when something looks wrong.",
    eli10: "print() is your program's voice. Whatever you put inside the brackets, it says out loud on the screen.",
    tip: "Commas add a space for you: `print(\"Total:\", 5)` shows `Total: 5`. Do not put your own space inside the quotes as well, or you get two.",
    why: 'print() is how you see what your program is doing. Professional developers still use it every day to check values while they debug.',
    explain: [
      'Text must be inside quotes. Single quotes and double quotes work the same: `print(\'hi\')` and `print("hi")` both print hi.',
      'When you pass several values, `print("Score:", 42)` prints them with one space between. Numbers do not need quotes.',
      '`sep` sets what goes between values and `end` sets what goes after the last one. By default they are a space and a new line.',
      'Inside a string, `\\n` starts a new line and `\\t` inserts a tab. These are called escape sequences.',
    ],
    syntax: py`
print(value1, value2, ..., sep=" ", end="\n")
`,
    code: py`
print("Hello, world!")
print("Score:", 42)
print("a", "b", "c", sep="-")
print("No new line", end=" ")
print("...continued")
print("Line 1\nLine 2")
`,
    expected: py`
Hello, world!
Score: 42
a-b-c
No new line ...continued
Line 1
Line 2
`,
    realWorld: 'Log files are mostly print-style lines: a time, a level and a message joined by a separator. Changing sep is how you turn the same values into a CSV row.',
    challenge: {
      task: 'Print today\'s date as 2026-12-01 by passing "2026", "12" and "01" as three separate values to one print() call. Use sep.',
      starter: py`
print("2026", "12", "01")
`,
      hint: 'Add sep="-" as the last argument.',
      solution: py`
print("2026", "12", "01", sep="-")
`,
      test: py`
assert __stdout__.strip() == "2026-12-01", "The output should be 2026-12-01"
assert "sep" in __code__, "Use the sep argument rather than typing the dashes into one string"
`,
    },
    quiz: [
      { q: 'What does print("a", "b") show?', options: ['ab', 'a b', 'a,b', 'a and b on two lines'], answer: 1, why: 'Values separated by commas are printed with a single space between them, because sep defaults to " ".' },
      { q: 'What does print("x", "y", sep="") show?', options: ['x y', 'x,y', 'xy', 'x-y'], answer: 2, why: 'sep="" puts nothing between the values.' },
      { q: 'Which argument stops print() from moving to a new line?', options: ['sep', 'end', 'line', 'stop'], answer: 1, why: 'end controls what is printed after the last value. end="" or end=" " keeps the next print on the same line.' },
      { q: 'What does \\n do inside a string?', options: ['Prints the letter n', 'Starts a new line', 'Ends the program', 'Adds a space'], answer: 1, why: '\\n is the newline escape sequence.' },
      { q: 'Which line is valid Python?', options: ['print "hi"', 'print(hi")', 'print("hi")', 'echo("hi")'], answer: 2, why: 'In Python 3, print is a function, so it needs parentheses, and text needs matching quotes.' },
    ],
    faq: [
      { q: 'What is the difference between single and double quotes in Python?', a: 'There is none for normal strings. Pick one style and stay with it. Use the other kind when your text contains a quote, for example "It\'s ready".' },
      { q: 'Why does print need brackets in Python 3?', a: 'In Python 3, print became a function, and functions are called with parentheses. The bracket-free form print "hi" only worked in Python 2, which reached end of life in 2020.' },
    ],
    docs: [{ label: 'Built-in functions: print()', href: `${DOCS}/library/functions.html#print` }],
  },
  {
    slug: 'comments',
    title: 'Comments',
    seoTitle: 'Python Comments: # and Docstrings',
    description: 'How to write comments in Python with #, how to use them to switch off a line while debugging, and what docstrings are. With live examples you can run.',
    answer: 'A comment is text in your code that Python ignores. In Python a comment starts with # and runs to the end of the line. Use comments to explain why code does something, and to switch a line off while you debug.',
    learn: ['Write single-line comments with #', 'Comment out code while debugging', 'Know what a docstring is'],
    story: "You open code you wrote three months ago. One line multiplies by 0.18 and you have no idea why. A five-word comment would have saved you twenty minutes.",
    eli10: "A comment is a sticky note for people. Python sees the # and skips the rest of the line, the way you skip the notes in the margin of a book.",
    tip: "Comment code out to switch it off while you test, but delete it before you share. Old commented-out code confuses the next reader.",
    why: 'Code is read far more often than it is written. A short comment that explains a decision saves the next person, often you, an hour.',
    explain: [
      'Everything after `#` on a line is ignored. A comment can sit on its own line or after code on the same line.',
      'Python has no special multi-line comment. Start each line with `#`. A string in triple quotes on its own line is ignored too, and when it is the first line of a function it becomes a **docstring**, the help text for that function.',
      'Good comments say **why**, not what. `# 18% GST` is useful. `# multiply price by 0.18` repeats the code.',
    ],
    syntax: py`
# a comment on its own line
x = 5  # a comment after code
`,
    code: py`
# This line is a comment. Python skips it.
price = 250  # price in rupees
tax = price * 0.18  # 18% GST
# print("debug:", tax)
print("Total:", price + tax)
"""
A string on its own like this is also skipped.
"""
`,
    expected: py`
Total: 295.0
`,
    realWorld: 'When a bug appears, developers often comment out one line at a time to find which one causes it. It is faster than deleting and retyping.',
    challenge: {
      task: 'The program prints a debug line. Comment it out (do not delete it) so only Ready is printed.',
      starter: py`
print("DEBUG: loading settings")
print("Ready")
`,
      hint: 'Put # at the start of the first line.',
      solution: py`
# print("DEBUG: loading settings")
print("Ready")
`,
      test: py`
assert __stdout__.strip() == "Ready", "Only Ready should be printed"
assert "DEBUG" in __code__, "Comment the debug line out instead of deleting it"
`,
    },
    quiz: [
      { q: 'Which character starts a comment in Python?', options: ['//', '#', '--', '/*'], answer: 1, why: 'Python comments start with #. // is used in C, Java and JavaScript.' },
      { q: 'What does Python do with a comment?', options: ['Prints it', 'Ignores it', 'Saves it to a log', 'Runs it later'], answer: 1, why: 'The interpreter skips comments completely.' },
      { q: 'What is a docstring?', options: ['A comment that starts with ##', 'A triple-quoted string that documents a function, class or module', 'A string with a spelling error', 'A way to import documents'], answer: 1, why: 'A triple-quoted string as the first statement of a function, class or module is its docstring, which help() shows.' },
      { q: 'What is printed by: print(1)  # print(2)', options: ['1', '2', '1 2', 'Nothing'], answer: 0, why: 'print(1) runs; everything after # is a comment.' },
      { q: 'Which comment is most useful?', options: ['# add 1 to i', '# retry once because the API drops the first call after idle', '# code', '# print'], answer: 1, why: 'Good comments explain why. The code already says what.' },
    ],
    faq: [
      { q: 'How do I comment multiple lines in Python?', a: 'Put # at the start of each line. Most editors do it for you: select the lines and press Ctrl+/ (Cmd+/ on a Mac).' },
      { q: 'Do comments slow down a Python program?', a: 'No. Comments are thrown away when Python reads the file, before anything runs.' },
    ],
    docs: [{ label: 'Lexical analysis: comments', href: `${DOCS}/reference/lexical_analysis.html#comments` }],
  },

  /* ------------------------------------------------------------ Variables and types */
  {
    slug: 'variables',
    title: 'Variables',
    seoTitle: 'Python Variables: Rules and Examples',
    description: 'What a variable is in Python, how assignment works, the naming rules, and how to change and swap values. Edit and run every example in your browser.',
    answer: 'A variable is a name that points to a value, such as age = 25. You create it by assigning with =, and you can assign a new value at any time. Python works out the type from the value, so you never declare it.',
    learn: ['Create variables with =', 'Change a variable\'s value', 'Follow Python\'s naming rules', 'Assign several variables in one line'],
    story: "A shopping cart shows ₹0. You add a ₹250 book and it shows ₹250. Add a pen and it changes again. Where does the app keep that number while it keeps changing?",
    eli10: "A variable is a labelled box. `age = 25` means: put 25 in the box labelled age. Later you can look inside the box, or swap what is in it.",
    tip: "Python works out the right side of = first. That is why `count = count + 1` works: it uses the old count to make the new one.",
    why: 'Every program stores data: a user\'s name, a cart total, a model\'s score. Variables are how you give that data a name you can use later.',
    explain: [
      '`=` means **assign**, not "equals". `age = 25` means "make the name age point to 25".',
      'The right side runs first. In `age = age + 1`, Python reads the current age, adds 1, then points age at the new value.',
      'Names can contain letters, digits and underscores, cannot start with a digit, and are case-sensitive: `Age` and `age` are different. Python style is lower case with underscores, called snake_case: `total_price`.',
      'You cannot use keywords such as `if`, `for` or `class` as names.',
    ],
    syntax: py`
name = value
a, b = 1, 2
`,
    table: {
      head: ['Name', 'Valid?', 'Why'],
      rows: [['total_price', 'Yes', 'snake_case, the Python style'], ['_count', 'Yes', 'Can start with an underscore'], ['2nd_place', 'No', 'Cannot start with a digit'], ['first-name', 'No', 'Hyphen means minus'], ['class', 'No', 'class is a keyword']],
    },
    code: py`
name = "Alex"
age = 25
age = age + 1
city, country = "Chennai", "India"
print(name, "is", age)
print(city, country)
`,
    expected: py`
Alex is 26
Chennai India
`,
    realWorld: 'In a shopping app, cart_total starts at 0 and changes every time an item is added. That running total is just a variable being reassigned.',
    challenge: {
      task: 'Swap the values of a and b so that the program prints 9 5. Do not type the numbers again; use the variables.',
      starter: py`
a = 5
b = 9
# swap a and b here

print(a, b)
`,
      hint: 'Python can do it in one line: a, b = b, a',
      solution: py`
a = 5
b = 9
a, b = b, a

print(a, b)
`,
      test: py`
assert a == 9 and b == 5, "After your swap, a should be 9 and b should be 5"
assert __stdout__.strip() == "9 5", "The output should be: 9 5"
`,
    },
    quiz: [
      { q: 'What does = do in Python?', options: ['Checks if two values are equal', 'Assigns a value to a name', 'Prints a value', 'Compares types'], answer: 1, why: '= assigns. == is the equality check.' },
      { q: 'Which variable name is valid?', options: ['2total', 'total-price', 'total_price', 'for'], answer: 2, why: 'total_price uses letters and an underscore. Names cannot start with a digit, contain a hyphen or be a keyword.' },
      { q: 'x = 4, then x = x * 2. What is x?', options: ['4', '8', '16', 'Error'], answer: 1, why: 'The right side runs first: 4 * 2 = 8, then x points to 8.' },
      { q: 'Are Score and score the same variable?', options: ['Yes', 'No, names are case-sensitive', 'Only in functions', 'Only for numbers'], answer: 1, why: 'Python names are case-sensitive.' },
      { q: 'After a, b = 1, 2 what is b?', options: ['1', '2', '(1, 2)', 'Error'], answer: 1, why: 'Multiple assignment pairs the names and values left to right.' },
    ],
    faq: [
      { q: 'Do you need to declare variables in Python?', a: 'No. A variable exists the moment you assign to it. Python works out the type from the value.' },
      { q: 'Can a Python variable change type?', a: 'Yes. x = 5 then x = "five" is allowed, because the name just points at a new value. It works, but it makes code harder to follow, so avoid it.' },
      { q: 'What is snake_case?', a: 'Lower-case words joined by underscores, such as total_price. It is the naming style recommended for Python variables and functions in PEP 8.' },
    ],
    docs: [{ label: 'Tutorial: an informal introduction', href: `${DOCS}/tutorial/introduction.html` }, { label: 'PEP 8 naming conventions', href: 'https://peps.python.org/pep-0008/#naming-conventions' }],
  },
  {
    slug: 'data-types',
    title: 'Data types',
    seoTitle: 'Python Data Types: int, float, str, bool, None',
    description: 'The core Python data types explained with live code: int, float, str, bool and None, how to check a type with type(), and how to choose the right one.',
    answer: 'A data type tells Python what kind of value something is and what you can do with it. The core types are int for whole numbers, float for decimals, str for text, bool for True or False, and None for "no value". type(x) tells you which one you have.',
    learn: ['Recognise int, float, str, bool and None', 'Check a value\'s type with type()', 'Pick the right type for real data'],
    story: "A form asks for your age. You type 29. The program adds 1 and shows 291. The program treated 29 as text, not as a number.",
    eli10: "Different things need different kinds of box. Numbers you can add, words you can spell out, and yes/no answers are True or False. Python labels every value with its kind, so it knows what is allowed.",
    tip: "When something behaves strangely, add `print(type(x))`. A huge share of beginner bugs are a str where you expected an int.",
    why: 'Types decide what is allowed. "5" + 5 is an error but 5 + 5 is 10. Most beginner bugs, and plenty of bugs in AI-generated code, are a value with the wrong type.',
    explain: [
      '**int** is a whole number of any size: `42`, `-7`, `10_000_000`. **float** has a decimal point: `3.14`, `2.0`.',
      '**str** is text in quotes: `"Chennai"`. **bool** is `True` or `False`, with a capital first letter.',
      '**None** means "nothing here yet". It is the value of a variable that has been created but not filled.',
      'Floats are stored in binary, so some decimals are approximate: `0.1 + 0.2` prints `0.30000000000000004`. For money, use whole paise or cents, or the decimal module.',
    ],
    syntax: py`
type(value)
isinstance(value, int)
`,
    table: {
      head: ['Type', 'Example', 'Use it for'],
      rows: [['int', 'count = 10', 'Counts, ages, IDs'], ['float', 'price = 99.5', 'Measurements, averages'], ['str', 'name = "Asha"', 'Names, messages, codes'], ['bool', 'is_paid = True', 'Yes/no flags'], ['None', 'result = None', 'Not set yet']],
    },
    code: py`
count = 10
price = 99.5
name = "Python"
is_active = True
nothing = None
print(type(count))
print(type(price))
print(type(name))
print(type(is_active))
print(type(nothing))
print(0.1 + 0.2)
`,
    expected: py`
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'NoneType'>
0.30000000000000004
`,
    realWorld: 'A phone number looks like a number but should be a str: you never add phone numbers, and int would drop a leading zero.',
    challenge: {
      task: 'Create temperature as a float with the value 31.5 and is_raining as a bool with the value False. Then print both types.',
      starter: py`
# create temperature and is_raining here

print(type(temperature))
print(type(is_raining))
`,
      hint: 'Booleans are written True and False, with no quotes.',
      solution: py`
temperature = 31.5
is_raining = False

print(type(temperature))
print(type(is_raining))
`,
      test: py`
assert isinstance(temperature, float) and temperature == 31.5, "temperature should be the float 31.5"
assert type(is_raining) is bool and is_raining is False, "is_raining should be the bool False (no quotes)"
`,
    },
    quiz: [
      { q: 'What is type(7.0)?', options: ['int', 'float', 'str', 'decimal'], answer: 1, why: 'Any number with a decimal point is a float, even 7.0.' },
      { q: 'Which value is a bool?', options: ['"True"', 'true', 'True', '1.0'], answer: 2, why: 'Booleans are True and False with a capital letter. "True" in quotes is a str.' },
      { q: 'Which type should a phone number like 09876543210 be?', options: ['int', 'float', 'str', 'bool'], answer: 2, why: 'You never do maths on it, and int would drop the leading zero, so store it as text.' },
      { q: 'What does None mean?', options: ['Zero', 'An empty string', 'No value', 'False'], answer: 2, why: 'None is its own type, NoneType, and means "no value here".' },
      { q: 'What does print(0.1 + 0.2 == 0.3) show?', options: ['True', 'False', 'Error', '0.3'], answer: 1, why: 'Floats are approximate in binary, so 0.1 + 0.2 is 0.30000000000000004, not exactly 0.3.' },
    ],
    faq: [
      { q: 'What are the basic data types in Python?', a: 'int (whole numbers), float (decimals), str (text), bool (True/False) and None. The collection types list, tuple, dict and set build on these.' },
      { q: 'Why is 0.1 + 0.2 not 0.3 in Python?', a: 'Floats are stored in binary, and 0.1 cannot be represented exactly in binary, so a tiny error appears. Every language that uses IEEE 754 floats does the same. Use round() for display, or the decimal module for money.' },
    ],
    docs: [{ label: 'Built-in types', href: `${DOCS}/library/stdtypes.html` }, { label: 'Floating point arithmetic', href: `${DOCS}/tutorial/floatingpoint.html` }],
  },
  {
    slug: 'type-conversion',
    title: 'Type conversion',
    seoTitle: 'Python Type Conversion: int(), float(), str()',
    description: 'Convert between Python types with int(), float(), str() and bool(). See why "5" + "7" is 57, how int() truncates, and which values count as False.',
    answer: 'Type conversion, also called casting, turns a value into another type with int(), float(), str() or bool(). You need it whenever text must become a number, for example input from a user. int() drops the decimal part instead of rounding.',
    learn: ['Convert text to numbers and back', 'Know that int() truncates', 'Know which values bool() treats as False'],
    story: "You read a price from a file: \"19.99\". You multiply it by 3 and get \"19.9919.9919.99\". The price was text all along.",
    eli10: "Conversion translates a value into another kind. `int(\"5\")` turns the text 5 into the number 5, and now you can do maths with it.",
    tip: "`int()` cuts off the decimals, it does not round: `int(2.99)` is 2. Use `round()` when you want the nearest whole number.",
    why: 'Data arrives as text: from input(), files, web forms and APIs. You have to convert it before you can do maths with it.',
    explain: [
      '`"5" + "7"` joins two strings and gives `"57"`. `int("5") + int("7")` adds two numbers and gives `12`.',
      '`int(3.9)` is `3`. It cuts off the decimal part. Use `round(3.9)` if you want `4`.',
      '`int("hello")` raises a **ValueError** because the text is not a number. Converting user input can fail, and later courses show how to handle that.',
      '`bool()` returns False for `0`, `0.0`, `""`, `None` and empty collections. Everything else is True.',
    ],
    syntax: py`
int(x)   float(x)   str(x)   bool(x)
`,
    code: py`
a = "5"
b = "7"
print(a + b)
print(int(a) + int(b))
print(int(3.9))
print(float("2.5") * 2)
print(str(100) + " percent")
print(bool(0), bool(""), bool("hi"))
`,
    expected: py`
57
12
3
5.0
100 percent
False False True
`,
    realWorld: 'A CSV export of orders has quantity "3" and price "19.99" as text. A report that forgets to convert them will join the strings instead of multiplying the numbers.',
    challenge: {
      task: 'qty and price arrive as text. Convert them, store qty times price in total, and print total rounded to 2 decimal places. The output should be 59.97.',
      starter: py`
qty = "3"
price = "19.99"
# work out total here

print(round(total, 2))
`,
      hint: 'total = int(qty) * float(price)',
      solution: py`
qty = "3"
price = "19.99"
total = int(qty) * float(price)

print(round(total, 2))
`,
      test: py`
assert isinstance(total, float), "total should be a number (float), not text"
assert abs(total - 59.97) < 1e-9, "total should be 3 x 19.99 = 59.97"
assert __stdout__.strip() == "59.97", "Print total rounded to 2 places"
`,
    },
    quiz: [
      { q: 'What is "3" + "4"?', options: ['7', '"34"', 'Error', '12'], answer: 1, why: '+ joins strings, so the result is the string "34".' },
      { q: 'What is int(9.99)?', options: ['10', '9', '9.99', 'Error'], answer: 1, why: 'int() truncates toward zero, it does not round.' },
      { q: 'What happens with int("ten")?', options: ['Returns 10', 'Returns 0', 'Raises ValueError', 'Returns None'], answer: 2, why: 'The text is not a valid number, so Python raises ValueError.' },
      { q: 'Which value is False when passed to bool()?', options: ['"0"', '" "', '0', '-1'], answer: 2, why: 'The number 0 is falsy. "0" and " " are non-empty strings, so they are True, and so is -1.' },
      { q: 'What does str(5) + "5" give?', options: ['10', '"55"', 'Error', '55 as an int'], answer: 1, why: 'str(5) is "5", and "5" + "5" joins them into "55".' },
    ],
    faq: [
      { q: 'How do I convert a string to an integer in Python?', a: 'Use int(), for example int("42") returns 42. If the text might not be a number, check it first or catch ValueError.' },
      { q: 'Does int() round in Python?', a: 'No. int() drops the decimal part, so int(2.9) is 2 and int(-2.9) is -2. Use round() to round to the nearest whole number.' },
    ],
    docs: [{ label: 'Built-in functions: int()', href: `${DOCS}/library/functions.html#int` }, { label: 'Truth value testing', href: `${DOCS}/library/stdtypes.html#truth-value-testing` }],
  },

  /* ------------------------------------------------------------ Operators */
  {
    slug: 'arithmetic-operators',
    title: 'Arithmetic operators',
    seoTitle: 'Python Arithmetic Operators: //, % and **',
    description: 'Python arithmetic operators with live examples: + - * /, floor division //, modulus %, power ** and the order Python works them out in.',
    answer: 'Arithmetic operators do maths on numbers: + - * and / work as you expect, // divides and drops the remainder, % gives the remainder, and ** raises to a power. / always returns a float. Python follows the usual order: brackets, powers, then * / // %, then + and -.',
    learn: ['Use the seven arithmetic operators', 'Know the difference between / and //', 'Use % to find remainders', 'Control order with brackets'],
    story: "A film is 135 minutes long and the cinema app shows 2 h 15 min. How does it split 135 into 2 and 15? With two operators most beginners have never met: // and %.",
    eli10: "Python is a calculator that never slips. `//` asks \"how many whole times does it fit?\" and `%` asks \"what is left over?\"",
    tip: "`/` always gives a float, even `10 / 2` is `5.0`. Use `//` when you need a whole number, like a page count.",
    why: 'Prices, timers, pagination and game scores are all arithmetic. // and % in particular show up everywhere: splitting minutes into hours, checking even numbers, wrapping around a grid.',
    explain: [
      '`17 / 5` is `3.4`. `/` always gives a float, even `10 / 2` gives `5.0`.',
      '`17 // 5` is `3`: how many whole times 5 fits in 17. `17 % 5` is `2`: what is left over.',
      '`n % 2 == 0` is the standard test for an even number.',
      'Python works out `2 + 3 * 4` as 14 because `*` comes before `+`. Brackets make the order clear: `(2 + 3) * 4` is 20.',
    ],
    syntax: py`
a + b   a - b   a * b   a / b
a // b  a % b   a ** b
`,
    table: {
      head: ['Operator', 'Name', 'Example', 'Result'],
      rows: [['+', 'Add', '17 + 5', '22'], ['-', 'Subtract', '17 - 5', '12'], ['*', 'Multiply', '17 * 5', '85'], ['/', 'Divide', '17 / 5', '3.4'], ['//', 'Floor divide', '17 // 5', '3'], ['%', 'Modulus', '17 % 5', '2'], ['**', 'Power', '2 ** 10', '1024']],
    },
    code: py`
a = 17
b = 5
print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(2 ** 10)
print(2 + 3 * 4)
print((2 + 3) * 4)
`,
    expected: py`
22
12
85
3.4
3
2
1024
14
20
`,
    realWorld: 'Paging through search results: page_count = (total + per_page - 1) // per_page. With 101 results and 10 per page you get 11 pages.',
    challenge: {
      task: 'A film runs for 135 minutes. Use // and % to print it as: 2 h 15 min',
      starter: py`
minutes = 135
# work out hours and the minutes left over

`,
      hint: 'hours = minutes // 60 and rest = minutes % 60. Then print(hours, "h", rest, "min")',
      solution: py`
minutes = 135
hours = minutes // 60
rest = minutes % 60
print(hours, "h", rest, "min")
`,
      test: py`
assert __stdout__.strip() == "2 h 15 min", "The output should be: 2 h 15 min"
assert "//" in __code__ and "%" in __code__, "Use // and % instead of typing 2 and 15"
`,
    },
    quiz: [
      { q: 'What is 20 // 6?', options: ['3.33', '3', '2', '4'], answer: 1, why: '6 fits into 20 three whole times, so 20 // 6 is 3.' },
      { q: 'What is 20 % 6?', options: ['2', '3', '0', '3.33'], answer: 0, why: '6 * 3 = 18, and 20 - 18 leaves a remainder of 2.' },
      { q: 'What is the type of 10 / 2?', options: ['int', 'float', 'str', 'bool'], answer: 1, why: '/ always returns a float, so 10 / 2 is 5.0.' },
      { q: 'What is 2 ** 3?', options: ['6', '8', '9', '5'], answer: 1, why: '** is power: 2 * 2 * 2 = 8.' },
      { q: 'What is 10 - 2 * 3?', options: ['24', '4', '6', '16'], answer: 1, why: 'Multiplication first: 2 * 3 = 6, then 10 - 6 = 4.' },
    ],
    faq: [
      { q: 'What is the difference between / and // in Python?', a: '/ is true division and always returns a float (7 / 2 is 3.5). // is floor division and returns the whole-number part, rounded down (7 // 2 is 3).' },
      { q: 'What does % mean in Python?', a: 'For numbers, % is the modulus operator: it returns the remainder after division. 10 % 3 is 1. It is often used to test for even numbers with n % 2 == 0.' },
    ],
    docs: [{ label: 'Tutorial: numbers', href: `${DOCS}/tutorial/introduction.html#numbers` }, { label: 'Operator precedence', href: `${DOCS}/reference/expressions.html#operator-precedence` }],
  },
  {
    slug: 'comparison-and-logical-operators',
    title: 'Comparison and logical operators',
    seoTitle: 'Python Comparison and Logical Operators',
    description: 'Compare values with == != < > <= >= and combine them with and, or and not. Live examples, chained comparisons and a leap-year challenge.',
    answer: 'Comparison operators such as ==, !=, < and >= compare two values and give True or False. Logical operators combine those results: and needs both sides True, or needs at least one, and not flips the value. They are the building blocks of every if statement.',
    learn: ['Compare values with the six comparison operators', 'Combine conditions with and, or, not', 'Avoid the = vs == mistake'],
    story: "A delivery app says: free delivery on orders over ₹499, or for members. Someone has to turn that sentence into code the app can check on every order.",
    eli10: "Comparisons are yes/no questions: is my age 18 or more? The answer is always True or False. `and` means both must be yes; `or` means at least one must be yes.",
    tip: "`=` puts a value in a box; `==` asks whether two values are equal. `if x = 5` is a syntax error; you mean `if x == 5`.",
    why: 'Every decision a program makes, such as "is the password right?" or "is the cart over the free-delivery limit?", is a comparison.',
    explain: [
      '`==` checks equality. A single `=` assigns. Mixing them up is the most common beginner mistake.',
      '`and` is True only if both sides are True. `or` is True if at least one side is True. `not` turns True into False and back.',
      'Python lets you chain comparisons: `10 < age < 30` means `10 < age and age < 30`.',
      'Comparing text is case-sensitive: `"Yes" == "yes"` is False.',
    ],
    syntax: py`
a == b   a != b   a < b   a > b   a <= b   a >= b
x and y   x or y   not x
`,
    code: py`
age = 20
has_ticket = True
print(age >= 18)
print(age == 21)
print(age != 21)
print(age >= 18 and has_ticket)
print(age < 13 or age > 65)
print(not has_ticket)
print(10 < age < 30)
`,
    expected: py`
True
False
True
True
False
False
True
`,
    realWorld: 'A delivery app shows "Free delivery" when cart_total >= 499 or is_member. That one line is a comparison joined with or.',
    challenge: {
      task: 'A year is a leap year if it divides by 4, except years that divide by 100, unless they also divide by 400. Set is_leap for year = 2024 using % with and/or, then print it.',
      starter: py`
year = 2024
is_leap = False  # replace False with your condition

print(is_leap)
`,
      hint: 'year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)',
      solution: py`
year = 2024
is_leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

print(is_leap)
`,
      test: py`
assert is_leap is True, "2024 is a leap year, so is_leap should be True"
assert "%" in __code__ and ("and" in __code__ or "or" in __code__), "Build is_leap from % checks joined with and/or"
for y, want in [(1900, False), (2000, True), (2023, False), (2028, True)]:
    out = __run_with__([], {r"year\s*=\s*2024": f"year = {y}"})
    assert out.strip() == str(want), f"Your condition gives {out.strip()} for {y}, but it should be {want}"
`,
    },
    quiz: [
      { q: 'What does 5 == 5.0 give?', options: ['True', 'False', 'Error', '5'], answer: 0, why: 'An int and a float with the same value compare equal.' },
      { q: 'What does True and False give?', options: ['True', 'False', 'None', 'Error'], answer: 1, why: 'and needs both sides to be True.' },
      { q: 'What does False or True give?', options: ['True', 'False', 'None', 'Error'], answer: 0, why: 'or needs only one side to be True.' },
      { q: 'Which line checks whether x equals 10?', options: ['x = 10', 'x == 10', 'x === 10', 'x := 10'], answer: 1, why: '== compares. = assigns, and === does not exist in Python.' },
      { q: 'What does "Apple" == "apple" give?', options: ['True', 'False', 'Error', 'None'], answer: 1, why: 'String comparison is case-sensitive.' },
    ],
    faq: [
      { q: 'What is the difference between = and == in Python?', a: '= assigns a value to a variable. == compares two values and returns True or False. if x = 5 is a syntax error; you mean if x == 5.' },
      { q: 'What is the difference between == and is in Python?', a: '== checks whether two values are equal. is checks whether they are the very same object. Use is only for None (x is None) and use == for everything else.' },
    ],
    docs: [{ label: 'Comparisons', href: `${DOCS}/library/stdtypes.html#comparisons` }, { label: 'Boolean operations', href: `${DOCS}/library/stdtypes.html#boolean-operations-and-or-not` }],
  },

  /* ------------------------------------------------------------ Strings and input */
  {
    slug: 'strings-and-f-strings',
    title: 'Strings and f-strings',
    seoTitle: 'Python Strings and f-strings with Examples',
    description: 'Work with Python strings: length, indexing, slicing, upper(), strip(), replace() and f-strings for formatting numbers and money. Run every example live.',
    answer: 'A string is text, stored as a sequence of characters you can index and slice. String methods such as upper(), strip() and replace() return new strings without changing the original. An f-string, written f"Hi {name}", puts values straight into text and can format numbers.',
    learn: ['Index and slice strings', 'Use common string methods', 'Format text and numbers with f-strings'],
    story: "Every receipt says something like \"Thank you, Priya! You paid ₹1,499.50\". The name and amount change, the sentence does not. How does the app fill in the blanks?",
    eli10: "A string is a row of characters, each in a numbered seat that starts at 0. An f-string is a sentence with blanks in curly brackets, and Python fills them in for you.",
    tip: "String methods never change the original. `name.upper()` gives you a new string, so write `name = name.upper()` if you want to keep it.",
    why: 'Most data people see is text: names, messages, reports, prompts sent to AI models. Cleaning and formatting strings is daily work.',
    explain: [
      'Positions start at 0. `s[0]` is the first character and `s[-1]` the last. `s[0:6]` takes positions 0 to 5; the end position is not included.',
      'Strings cannot be changed in place. `s.upper()` gives you a new string, so store it: `s = s.upper()`.',
      '`strip()` removes spaces from both ends, which is the first thing to do with text a user typed.',
      'In an f-string, anything in `{}` is worked out and inserted. `{price:,.2f}` adds thousands separators and two decimal places.',
    ],
    syntax: py`
s[i]   s[start:end]   len(s)
s.upper()  s.lower()  s.strip()  s.replace(old, new)
f"text {value} more {number:.2f}"
`,
    code: py`
name = "  Python Lessons  "
clean = name.strip()
print(clean)
print(len(clean))
print(clean.upper())
print(clean[0], clean[-1])
print(clean[0:6])
print(clean.replace("Lessons", "Lab"))
price = 1499.5
print(f"{clean} costs ₹{price:,.2f}")
`,
    expected: py`
Python Lessons
14
PYTHON LESSONS
P s
Python
Python Lab
Python Lessons costs ₹1,499.50
`,
    realWorld: 'Every invoice, receipt and email template fills names and amounts into fixed text. That is an f-string, or the same idea in another language.',
    challenge: {
      task: 'first and last are lower case. Use .title() and an f-string to print: Lovelace, Ada',
      starter: py`
first = "ada"
last = "lovelace"

`,
      hint: 'print(f"{last.title()}, {first.title()}")',
      solution: py`
first = "ada"
last = "lovelace"
print(f"{last.title()}, {first.title()}")
`,
      test: py`
assert __stdout__.strip() == "Lovelace, Ada", "The output should be: Lovelace, Ada"
assert 'f"' in __code__ or "f'" in __code__, "Use an f-string"
`,
    },
    quiz: [
      { q: 'If s = "Python", what is s[1]?', options: ['P', 'y', 't', 'n'], answer: 1, why: 'Indexes start at 0, so s[1] is the second character, y.' },
      { q: 'If s = "Python", what is s[-1]?', options: ['P', 'o', 'n', 'Error'], answer: 2, why: 'Negative indexes count from the end; -1 is the last character.' },
      { q: 'What is "data"[0:2]?', options: ['"da"', '"dat"', '"at"', '"d"'], answer: 0, why: 'The slice takes positions 0 and 1; the end position 2 is not included.' },
      { q: 'What does f"{3.14159:.2f}" give?', options: ['"3.14"', '"3.1"', '"3.14159"', '"3"'], answer: 0, why: '.2f formats the number with exactly two decimal places.' },
      { q: 's = "hi"; s.upper(); print(s) shows?', options: ['HI', 'hi', 'Hi', 'Error'], answer: 1, why: 'upper() returns a new string. The result was not stored, so s is still "hi".' },
    ],
    faq: [
      { q: 'What is an f-string in Python?', a: 'An f-string is a string literal with f before the quote, such as f"Total: {total}". Expressions inside the braces are evaluated and inserted. They were added in Python 3.6 and are the usual way to format text today.' },
      { q: 'How do I format a number to 2 decimal places in Python?', a: 'Use an f-string with a format spec: f"{value:.2f}". Add a comma for thousands separators: f"{value:,.2f}" turns 1499.5 into 1,499.50.' },
    ],
    docs: [{ label: 'Text sequence type: str', href: `${DOCS}/library/stdtypes.html#text-sequence-type-str` }, { label: 'Formatted string literals', href: `${DOCS}/reference/lexical_analysis.html#f-strings` }],
  },
  {
    slug: 'user-input',
    title: 'User input and Lab 01: Calculator',
    seoTitle: 'Python input() and a Calculator Lab',
    description: 'Read user input in Python with input(), convert it to numbers, and build Lab 01: a working calculator. Type your own input and run it live in the browser.',
    answer: 'input() pauses the program, shows a prompt and returns what the user typed, always as a string. To do maths with what the user typed, convert it first with int() or float(). In this editor, type the answers in the Input box before you press Run.',
    learn: ['Read text with input()', 'Convert input to numbers', 'Build a small calculator program'],
    story: "So far your programs say the same thing every time. Real tools ask you something first: a name, an amount, a choice. One function makes your program listen.",
    eli10: "`input()` makes the program stop and wait for you to type. What you type comes back as text, so convert it before you do maths with it.",
    tip: "`input()` always returns text. Forget `int()` or `float()` and `\"5\" + \"5\"` gives `\"55\"`, not 10.",
    why: 'Input turns a script into a tool other people can use. The same pattern (read, convert, calculate, print) is behind every form on the web.',
    explain: [
      '`input("Prompt: ")` always returns a **str**, even when the user types 42.',
      'Wrap it to convert: `age = int(input("Age: "))`. If the user types something that is not a number, int() raises ValueError.',
      'Here, the editor reads answers from the **Input** box, one line per input() call, so you can test with different values quickly.',
    ],
    syntax: py`
text = input("Prompt: ")
number = int(input("Number: "))
`,
    code: py`
name = input("What is your name? ")
age = int(input("How old are you? "))
print(f"Hi {name}, next year you will be {age + 1}.")
`,
    stdin: 'Priya\n29',
    expected: py`
What is your name? Priya
How old are you? 29
Hi Priya, next year you will be 30.
`,
    realWorld: 'Command-line tools ask questions the same way: git asks for a commit message, installers ask for a folder. Under the hood it is input().',
    challenge: {
      task: 'Lab 01: Calculator. Read two numbers with input(), convert them with float(), then print all four results in this format, one per line: 12.0 + 4.0 = 16.0 (then -, * and /).',
      starter: py`
a = float(input("First number: "))
b = float(input("Second number: "))
# print the sum, difference, product and quotient

`,
      stdin: '12\n4',
      hint: 'print(f"{a} + {b} = {a + b}") and the same for -, * and /',
      solution: py`
a = float(input("First number: "))
b = float(input("Second number: "))
print(f"{a} + {b} = {a + b}")
print(f"{a} - {b} = {a - b}")
print(f"{a} * {b} = {a * b}")
print(f"{a} / {b} = {a / b}")
`,
      test: py`
out = __run_with__(["9", "3"])
lines = [l.split(": ")[-1] for l in out.strip().splitlines()]
for want in ["9.0 + 3.0 = 12.0", "9.0 - 3.0 = 6.0", "9.0 * 3.0 = 27.0", "9.0 / 3.0 = 3.0"]:
    assert any(l.endswith(want) for l in lines), f"With inputs 9 and 3 I expected a line: {want}"
`,
    },
    quiz: [
      { q: 'What type does input() return?', options: ['int', 'float', 'str', 'Depends on what is typed'], answer: 2, why: 'input() always returns a string.' },
      { q: 'The user types 5. What is input() + input() if they type 5 twice?', options: ['10', '"55"', 'Error', '25'], answer: 1, why: 'Both are strings, so + joins them into "55".' },
      { q: 'Which line reads a whole number correctly?', options: ['n = input(int("Number: "))', 'n = int(input("Number: "))', 'n = input("Number: ", int)', 'n = int.input("Number: ")'], answer: 1, why: 'input() runs first and returns text; int() then converts it.' },
      { q: 'What happens with int(input()) if the user types "abc"?', options: ['Returns 0', 'Returns "abc"', 'Raises ValueError', 'Asks again'], answer: 2, why: 'int() cannot convert "abc", so it raises ValueError.' },
      { q: 'What is printed by print(f"{2.0} * {3.0} = {2.0 * 3.0}")?', options: ['2 * 3 = 6', '2.0 * 3.0 = 6.0', '2.0 * 3.0 = 6', 'Error'], answer: 1, why: 'Floats print with a decimal point, and 2.0 * 3.0 is the float 6.0.' },
    ],
    faq: [
      { q: 'How do I take integer input in Python?', a: 'Wrap input() in int(): age = int(input("Age: ")). Use float() instead for decimals.' },
      { q: 'Why does input() return a string?', a: 'Python cannot know what you plan to do with what the user typed, so it hands you the exact characters as text. Converting is your decision.' },
    ],
    docs: [{ label: 'Built-in functions: input()', href: `${DOCS}/library/functions.html#input` }],
  },
];
