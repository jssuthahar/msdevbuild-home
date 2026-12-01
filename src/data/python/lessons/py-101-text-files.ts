/** PY-101 modules 9–10: Strings in depth, Files and errors. Checked by scripts/check-python-lessons.mjs. */
import { py, type Lesson } from './types';

const DOCS = 'https://docs.python.org/3';

export const TEXT_FILE_LESSONS: Lesson[] = [
  /* ------------------------------------------------------------ Strings in depth */
  {
    slug: 'string-methods',
    title: 'String methods',
    seoTitle: 'Python String Methods: split, join, find',
    description: 'The Python string methods you use every day: split, join, find, startswith, count, isdigit and more. Clean real-world text in a live example and challenge.',
    answer: 'String methods are built-in tools you call on any string with a dot, such as text.split() or name.startswith("Dr"). They clean, search and reshape text, and they always return a new string or value because strings never change. split() turns text into a list and join() turns a list back into text.',
    learn: ['Split and join text', 'Search with find, startswith, count', 'Check content with isdigit and isalpha'],
    story: 'A sign-up form gets "  ASHA@Mail.COM ". Before you save it you need it trimmed, lower-cased and checked that it contains an @. Three method calls do it.',
    eli10: 'String methods are a toolbox for words: scissors (split), glue (join), a magnifying glass (find) and an eraser (strip).',
    tip: '`"a,b,,c".split(",")` keeps empty pieces. `" a  b ".split()` with no argument splits on any run of spaces and drops the empties.',
    why: 'Most real data arrives as messy text: names, emails, CSV lines, chat messages. These methods are how you tidy it.',
    explain: [
      '`text.split(",")` cuts text at every comma into a list; `", ".join(items)` glues a list back together.',
      '`find(x)` returns the position of x, or -1 if missing. `startswith` and `endswith` return True or False.',
      '`isdigit()` is True when every character is a digit, handy for checking a phone number or PIN.',
    ],
    syntax: py`
text.split(sep)    sep.join(items)
text.find(x)    text.startswith(x)    text.count(x)
`,
    code: py`
raw = "  ASHA@Mail.COM "
email = raw.strip().lower()
print(email, "@" in email)
csv_line = "tea,milk,bread"
items = csv_line.split(",")
print(items)
print(" | ".join(items))
print("Report.pdf".endswith(".pdf"), "2026".isdigit())
`,
    expected: py`
asha@mail.com True
['tea', 'milk', 'bread']
tea | milk | bread
True True
`,
    realWorld: 'Log analysis scripts split each line on spaces to pull out the time, the level and the message.',
    challenge: {
      task: 'Turn the sentence into a hashtag: remove spaces at the ends, make every word start with a capital, join them with no spaces and put # in front. Print #LearnPythonToday.',
      starter: py`
sentence = "  learn python today "
# build the hashtag

`,
      hint: 'tag = "#" + "".join(w.capitalize() for w in sentence.split())',
      solution: py`
sentence = "  learn python today "
tag = "#" + "".join(w.capitalize() for w in sentence.split())
print(tag)
`,
      test: py`
assert __stdout__.strip() == "#LearnPythonToday", "Expected #LearnPythonToday"
out = __run_with__([], {r'sentence\s*=\s*"[^"]*"': 'sentence = "code is fun"'})
assert out.strip() == "#CodeIsFun", "Build it from the sentence, so other sentences work too"
`,
    },
    quiz: [
      { q: '"a-b-c".split("-")?', options: ['"abc"', "['a', 'b', 'c']", "['a-b-c']", 'Error'], answer: 1, why: 'split cuts at every dash.' },
      { q: '"-".join(["x", "y"])?', options: ['"x-y"', '"xy"', "['x', 'y']", '"-xy"'], answer: 0, why: 'join puts the separator between items.' },
      { q: '"hello".find("z")?', options: ['0', 'None', '-1', 'Error'], answer: 2, why: 'find returns -1 when missing.' },
      { q: '"12a".isdigit()?', options: ['True', 'False', 'Error', '"12"'], answer: 1, why: '"a" is not a digit.' },
      { q: '"banana".count("a")?', options: ['1', '2', '3', '0'], answer: 2, why: 'Three a characters.' },
    ],
    faq: [
      { q: 'How do I split a string into words in Python?', a: 'Use text.split() with no argument. It splits on any whitespace and ignores extra spaces.' },
      { q: 'How do I join a list of numbers into a string?', a: 'Convert them first: ", ".join(str(n) for n in nums). join only accepts strings.' },
    ],
    docs: [{ label: 'String methods', href: `${DOCS}/library/stdtypes.html#string-methods` }],
  },
  {
    slug: 'formatting-numbers-and-dates',
    title: 'Formatting numbers and dates',
    seoTitle: 'Python Format Numbers and Dates (f-strings)',
    description: 'Format numbers and dates in Python with f-strings: decimals, thousands separators, percentages, padding, and dates with strftime. Live receipt example.',
    answer: 'Inside an f-string, a colon after a value adds a format spec: f"{price:,.2f}" gives 1,499.50 and f"{rate:.1%}" gives 12.5%. Dates use the datetime module and strftime codes such as %d %b %Y for 01 Dec 2026. Formatting changes how a value looks, never the value itself.',
    learn: ['Format decimals, thousands and percent', 'Pad and align text', 'Format dates with strftime'],
    story: 'Your report shows 1499.5 and 0.125 and 2026-12-01. Your manager wants ₹1,499.50, 12.5% and 01 Dec 2026. Same numbers, readable at a glance.',
    eli10: 'Formatting is choosing the outfit for a number: the number stays the same person, it just dresses up for the occasion.',
    tip: 'Format only when you display. Keep the real number for calculations, or rounding errors creep in when you turn text back into numbers.',
    why: 'Receipts, invoices, dashboards and emails all need numbers and dates people can read instantly.',
    explain: [
      '`.2f` means two decimal places; `,` adds thousands separators; `%` multiplies by 100 and adds a percent sign.',
      '`{name:<10}` pads to 10 characters left-aligned, `>` right-aligns, `^` centres. Great for tidy tables.',
      '`date(2026, 12, 1).strftime("%d %b %Y")` formats a date. `%A` is the weekday name.',
    ],
    syntax: py`
f"{value:,.2f}"   f"{ratio:.1%}"   f"{text:>8}"
date.strftime("%d %b %Y")
`,
    code: py`
from datetime import date

price = 1499.5
rate = 0.125
print(f"Total: ₹{price:,.2f}")
print(f"Discount: {rate:.1%}")
for item, cost in [("Tea", 40), ("Biscuits", 120)]:
    print(f"{item:<10}{cost:>6}")
bill_day = date(2026, 12, 1)
print(bill_day.strftime("%d %b %Y, %A"))
`,
    expected: py`
Total: ₹1,499.50
Discount: 12.5%
Tea           40
Biscuits     120
01 Dec 2026, Tuesday
`,
    realWorld: 'Banking apps format every amount with separators and two decimals, and every statement line with a readable date.',
    challenge: {
      task: 'Print the salary with thousands separators and no decimals, and the tax rate as a percentage with one decimal, like: Salary: 1,250,000 | Tax: 30.0%',
      starter: py`
salary = 1250000
tax = 0.3
print(salary, tax)
`,
      hint: 'print(f"Salary: {salary:,} | Tax: {tax:.1%}")',
      solution: py`
salary = 1250000
tax = 0.3
print(f"Salary: {salary:,} | Tax: {tax:.1%}")
`,
      test: py`
assert __stdout__.strip() == "Salary: 1,250,000 | Tax: 30.0%", "Expected: Salary: 1,250,000 | Tax: 30.0%"
`,
    },
    quiz: [
      { q: 'f"{3.14159:.2f}"?', options: ['3.14', '3.1', '3.142', '3'], answer: 0, why: 'Two decimal places.' },
      { q: 'f"{1234567:,}"?', options: ['1234567', '1,234,567', '1.234.567', '12,34,567'], answer: 1, why: 'Comma adds thousands separators.' },
      { q: 'f"{0.25:.0%}"?', options: ['0.25%', '25%', '25.0%', '0%'], answer: 1, why: 'Multiplied by 100, no decimals.' },
      { q: 'What does f"{x:>5}" do?', options: ['Left-align', 'Right-align in 5 characters', 'Centre', 'Repeat 5 times'], answer: 1, why: '> means right-aligned.' },
      { q: 'Which strftime code gives the full weekday name?', options: ['%d', '%b', '%A', '%Y'], answer: 2, why: '%A is Monday, Tuesday…' },
    ],
    faq: [
      { q: 'How do I format a number as currency in Python?', a: 'Use an f-string with a separator and two decimals: f"₹{amount:,.2f}". For locale-aware formats (like lakhs) use the babel library.' },
      { q: 'How do I get today\'s date as text in Python?', a: 'from datetime import date, then date.today().strftime("%d %b %Y").' },
    ],
    docs: [{ label: 'Format specification mini-language', href: `${DOCS}/library/string.html#format-specification-mini-language` }, { label: 'strftime codes', href: `${DOCS}/library/datetime.html#strftime-and-strptime-format-codes` }],
  },
  {
    slug: 'slicing-patterns',
    title: 'Slicing patterns',
    seoTitle: 'Python Slicing: [start:stop:step] Patterns',
    description: 'Master Python slicing with [start:stop:step]: first and last n items, every second item, reversing with [::-1], and masking card numbers. Live examples.',
    answer: 'A slice takes part of a string or list with [start:stop:step]. Any part can be left out: s[:3] is the first three, s[-4:] the last four, s[::2] every second item and s[::-1] the whole thing reversed. Slicing never raises an error for out-of-range positions; it just returns what exists.',
    learn: ['Take the first or last n items', 'Skip with a step', 'Reverse with [::-1]'],
    story: 'A payment page must show a card number as "************4242". You need the last four digits and stars for the rest: one slice and a little maths.',
    eli10: 'Slicing is cutting a piece of a cake: say where to start, where to stop, and whether to take every slice or every other one.',
    tip: 'Slices copy. `backup = items[:]` gives you a new list, so changing backup does not change items.',
    why: 'Previews, masking, pagination and "last 7 days" views are all slices.',
    explain: [
      '`start` is included, `stop` is not. Missing start means the beginning; missing stop means the end.',
      'Negative numbers count from the end: `s[-3:]` is the last three characters.',
      'A negative step walks backwards, so `s[::-1]` reverses.',
    ],
    syntax: py`
s[start:stop:step]
s[:n]   s[-n:]   s[::2]   s[::-1]
`,
    code: py`
card = "4111222233334242"
print("*" * (len(card) - 4) + card[-4:])
word = "Python"
print(word[:3], word[3:], word[::2], word[::-1])
days = list(range(1, 11))
print("Last 3:", days[-3:])
print("Page 2:", days[5:10])
`,
    expected: py`
************4242
Pyt hon Pto nohtyP
Last 3: [8, 9, 10]
Page 2: [6, 7, 8, 9, 10]
`,
    realWorld: 'Paging through search results is a slice: items[(page - 1) * size : page * size].',
    challenge: {
      task: 'Write is_palindrome(word) that returns True when the word reads the same backwards (ignore capital letters). Print is_palindrome("Level").',
      starter: py`
def is_palindrome(word):
    return False

print(is_palindrome("Level"))
`,
      hint: 'w = word.lower(); return w == w[::-1]',
      solution: py`
def is_palindrome(word):
    w = word.lower()
    return w == w[::-1]

print(is_palindrome("Level"))
`,
      test: py`
assert is_palindrome("Level") is True, "Level is a palindrome"
assert is_palindrome("racecar") is True, "racecar is a palindrome"
assert is_palindrome("python") is False, "python is not"
`,
    },
    quiz: [
      { q: '"hello"[1:4]?', options: ['"hel"', '"ell"', '"ello"', '"llo"'], answer: 1, why: 'Positions 1, 2 and 3.' },
      { q: '"hello"[-2:]?', options: ['"he"', '"lo"', '"llo"', '"o"'], answer: 1, why: 'The last two characters.' },
      { q: '"abcdef"[::2]?', options: ['"ace"', '"bdf"', '"ab"', '"abcdef"'], answer: 0, why: 'Every second character from the start.' },
      { q: '[1, 2, 3][::-1]?', options: ['[1, 2, 3]', '[3, 2, 1]', '[3]', 'Error'], answer: 1, why: 'Reversed.' },
      { q: '"abc"[0:10]?', options: ['Error', '"abc"', '"abc       "', '""'], answer: 1, why: 'Slices stop at the end without errors.' },
    ],
    faq: [
      { q: 'How do I reverse a string in Python?', a: 'Use a slice with step -1: text[::-1]. For a list you can also call items.reverse() to reverse it in place.' },
      { q: 'Why does slicing not raise IndexError?', a: 'Slices are clamped to the sequence length, so they return whatever part exists. Single-item indexing like s[10] does raise IndexError.' },
    ],
    docs: [{ label: 'Common sequence operations', href: `${DOCS}/library/stdtypes.html#common-sequence-operations` }],
  },
  {
    slug: 'regular-expressions-basics',
    title: 'Regular expressions basics',
    seoTitle: 'Python Regex Basics: re.findall and search',
    description: 'Find patterns in text with Python regular expressions: \\d, \\w, +, re.findall, re.search and re.sub. Pull numbers, emails and dates out of messy text live.',
    answer: 'A regular expression is a pattern that describes text, like \\d+ for "one or more digits". Python\'s re module uses it to search: re.findall(pattern, text) returns every match, re.search finds the first, and re.sub replaces matches. Write patterns as raw strings, r"...", so backslashes stay as typed.',
    learn: ['Read simple patterns (\\d, \\w, +)', 'Find all matches with re.findall', 'Replace with re.sub'],
    story: 'A support inbox has 2,000 messages and you need every order number, which looks like ORD- followed by digits. Searching by hand would take a day; a regex takes a line.',
    eli10: 'A regex is a "wanted poster" for text: "looks like three digits, a dash, then four digits". Python checks every word against the poster.',
    tip: 'Always use raw strings for patterns: r"\\d+". Without the r, Python may treat backslashes as its own escape codes.',
    why: 'Validating input, extracting IDs from logs and cleaning data all rely on regular expressions.',
    explain: [
      '`\\d` is a digit, `\\w` a letter, digit or underscore, `\\s` a space. `+` means one or more, `*` zero or more.',
      '`re.findall(r"\\d+", text)` returns a list of every match as strings.',
      '`re.sub(r"\\d", "#", text)` replaces every digit with #.',
    ],
    syntax: py`
import re
re.findall(r"pattern", text)
re.search(r"pattern", text)
re.sub(r"pattern", replacement, text)
`,
    code: py`
import re

msg = "Hi, orders ORD-1042 and ORD-77 are late. Call 98765 43210."
print(re.findall(r"ORD-\d+", msg))
first = re.search(r"\d+", msg)
print("First number:", first.group())
print(re.sub(r"\d", "#", "PIN 4821"))
`,
    expected: py`
['ORD-1042', 'ORD-77']
First number: 1042
PIN ####
`,
    realWorld: 'Banks mask account numbers in emails and logs with re.sub so only the last digits are ever visible.',
    challenge: {
      task: 'Use re.findall to print every email address in text as a list. A simple pattern is r"[\\w.]+@[\\w.]+\\.\\w+".',
      starter: py`
import re

text = "Write to asha@mail.com or ravi.k@work.co.in, not to @nobody."
# find the emails

`,
      hint: 'print(re.findall(r"[\\w.]+@[\\w.]+\\.\\w+", text))',
      solution: py`
import re

text = "Write to asha@mail.com or ravi.k@work.co.in, not to @nobody."
print(re.findall(r"[\w.]+@[\w.]+\.\w+", text))
`,
      test: py`
assert "findall" in __code__, "Use re.findall"
assert __stdout__.strip() == "['asha@mail.com', 'ravi.k@work.co.in']", "Expected the two email addresses"
`,
    },
    quiz: [
      { q: 'What does \\d match?', options: ['Any letter', 'A digit', 'A space', 'A dot'], answer: 1, why: '\\d is a digit 0–9.' },
      { q: 'What does + mean in a pattern?', options: ['Add', 'One or more', 'Zero or one', 'End of text'], answer: 1, why: '+ repeats one or more times.' },
      { q: 're.findall(r"\\d+", "a1b22") returns?', options: ["['1', '22']", '[1, 22]', "['1', '2', '2']", '"122"'], answer: 0, why: 'Each run of digits, as strings.' },
      { q: 'Why use r"..." for patterns?', options: ['It is faster', 'Backslashes stay as typed', 'Required by re', 'It ignores case'], answer: 1, why: 'Raw strings avoid escape surprises.' },
      { q: 'Which replaces matches?', options: ['re.find', 're.search', 're.sub', 're.split'], answer: 2, why: 'sub substitutes.' },
    ],
    faq: [
      { q: 'When should I use regex instead of string methods?', a: 'Use string methods for fixed text (startswith, split on a comma). Use regex when the text follows a pattern, like "letters, an @, then a domain".' },
      { q: 'How do I make a regex ignore case in Python?', a: 'Pass flags=re.IGNORECASE, for example re.findall(r"python", text, flags=re.IGNORECASE).' },
    ],
    docs: [{ label: 'Regular expression HOWTO', href: `${DOCS}/howto/regex.html` }],
  },

  /* ------------------------------------------------------------ Files and errors */
  {
    slug: 'reading-and-writing-files',
    title: 'Reading and writing files',
    seoTitle: 'Python Read and Write Text Files',
    description: 'Read and write text files in Python with open(): write mode, append mode, reading all text or line by line. Runs live in a safe, browser-only file system.',
    answer: 'open(name, mode) opens a file: "w" writes (replacing what was there), "a" appends to the end and "r" reads. Use .write() to save text and .read() or a for loop to read it back. Files hold text, so convert numbers with str() before writing.',
    learn: ['Write and append to a file', 'Read a whole file or line by line', 'Know the w, a and r modes'],
    story: 'Your to-do app forgets everything when you close it. To remember tasks between runs, the program has to write them to a file and read them back next time.',
    eli10: 'A file is a notebook the program keeps in a drawer. "w" tears out the old pages and starts fresh, "a" adds to the last page, "r" just reads.',
    tip: '"w" wipes the file first. If you meant to add, use "a", or you will lose yesterday\'s data.',
    why: 'Saving settings, logs, reports and exports all means writing files. Reading them is how scripts process data.',
    explain: [
      '`with open("notes.txt", "w") as f: f.write("text\\n")` creates or replaces the file. `\\n` ends a line.',
      '`with open("notes.txt") as f: text = f.read()` reads it all. `for line in f:` reads one line at a time.',
      'In this course the code runs in a private file system inside your browser, so nothing touches your computer.',
    ],
    syntax: py`
with open("file.txt", "w") as f:
    f.write("text\n")
with open("file.txt") as f:
    for line in f: ...
`,
    code: py`
with open("tasks.txt", "w") as f:
    f.write("Buy milk\n")
    f.write("Call Ravi\n")
with open("tasks.txt", "a") as f:
    f.write("Learn Python\n")
with open("tasks.txt") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())
`,
    expected: py`
1 Buy milk
2 Call Ravi
3 Learn Python
`,
    realWorld: 'Servers append a line to a log file for every request, and engineers read those logs when something breaks.',
    challenge: {
      task: 'Write each score in scores to scores.txt, one per line. Then read the file back and print the total of all the numbers (271).',
      starter: py`
scores = [88, 92, 91]
# write the file, then read it back and print the total

`,
      hint: 'Write str(s) + "\\n" for each score; when reading, add int(line) for each line.',
      solution: py`
scores = [88, 92, 91]
with open("scores.txt", "w") as f:
    for s in scores:
        f.write(str(s) + "\n")
total = 0
with open("scores.txt") as f:
    for line in f:
        total += int(line)
print(total)
`,
      test: py`
assert "open" in __code__, "Use open() to write and read the file"
with open("scores.txt") as fh:
    assert [l.strip() for l in fh if l.strip()] == ["88", "92", "91"], "scores.txt should have one score per line"
assert __stdout__.strip() == "271", "Print the total, 271"
`,
    },
    quiz: [
      { q: 'Which mode adds to the end of a file?', options: ['"w"', '"a"', '"r"', '"x"'], answer: 1, why: '"a" appends.' },
      { q: 'What does "w" do to an existing file?', options: ['Adds to it', 'Replaces its contents', 'Reads it', 'Locks it'], answer: 1, why: 'Write mode starts the file again.' },
      { q: 'What does f.read() return?', options: ['A list', 'The whole file as a string', 'The first line', 'Bytes always'], answer: 1, why: 'All the text in one string.' },
      { q: 'Can you write the number 5 directly with f.write(5)?', options: ['Yes', 'No, convert with str(5)', 'Only in "a" mode', 'Only in "r" mode'], answer: 1, why: 'write needs a string.' },
      { q: 'What does \\n add when writing?', options: ['A space', 'A new line', 'A tab', 'Nothing'], answer: 1, why: 'It ends the line.' },
    ],
    faq: [
      { q: 'What is the difference between read(), readline() and readlines()?', a: 'read() returns the whole file as one string, readline() the next line, readlines() a list of all lines. Looping with for line in f is the most memory-friendly way.' },
      { q: 'Why should I specify encoding when opening files?', a: 'Different computers use different default encodings. open(name, encoding="utf-8") makes sure text like ₹ or é reads the same everywhere.' },
    ],
    docs: [{ label: 'Reading and writing files', href: `${DOCS}/tutorial/inputoutput.html#reading-and-writing-files` }],
  },
  {
    slug: 'with-and-context-managers',
    title: 'with and context managers',
    seoTitle: 'Python with Statement and Context Managers',
    description: 'Why Python uses with open(...): context managers clean up for you, even when errors happen. See the file close automatically, and write your own one.',
    answer: 'A with statement runs a block of code inside a context manager, which sets something up at the start and always cleans it up at the end, even if an error happens. with open(...) as f: closes the file for you. The same pattern is used for database connections, locks and timers.',
    learn: ['Use with for files', 'Know why cleanup matters', 'Write a tiny context manager'],
    story: 'A script opens 500 files and forgets to close them. Around file 250 the computer refuses to open any more. with makes "forgot to close" impossible.',
    eli10: 'with is like a library that checks books back in for you the moment you leave the reading room, even if you rush out.',
    tip: 'You do not need f.close() inside a with block. It happens automatically when the block ends.',
    why: 'Leaked files, connections and locks are classic production bugs. with prevents them by design.',
    explain: [
      'When the with block ends (normally or by an exception) the context manager\'s cleanup runs.',
      '`f.closed` is False inside the block and True afterwards.',
      'With `contextlib.contextmanager`, code before `yield` is the setup and code after it is the cleanup.',
    ],
    syntax: py`
with something() as name:
    ...
`,
    code: py`
from contextlib import contextmanager

with open("log.txt", "w") as f:
    f.write("started\n")
    print("Inside, closed?", f.closed)
print("After, closed?", f.closed)

@contextmanager
def step(name):
    print("Start", name)
    yield
    print("Done", name)

with step("backup"):
    print("Copying files...")
`,
    expected: py`
Inside, closed? False
After, closed? True
Start backup
Copying files...
Done backup
`,
    realWorld: 'Database libraries use with to make sure a transaction is committed when all goes well and rolled back when something fails.',
    challenge: {
      task: 'Write a context manager tag(name) with @contextmanager that prints <name> before the block and </name> after it. Use it so the output is <b>, Hello, </b> on three lines.',
      starter: py`
from contextlib import contextmanager

# write tag(name) here

print("Hello")
`,
      hint: 'def tag(name): print(f"<{name}>"); yield; print(f"</{name}>"), then with tag("b"): print("Hello")',
      solution: py`
from contextlib import contextmanager

@contextmanager
def tag(name):
    print(f"<{name}>")
    yield
    print(f"</{name}>")

with tag("b"):
    print("Hello")
`,
      test: py`
assert "with tag" in __code__, "Use your context manager with a with statement"
assert __stdout__.strip().splitlines() == ["<b>", "Hello", "</b>"], "Expected <b>, Hello, </b>"
`,
    },
    quiz: [
      { q: 'What does with open(...) do at the end of the block?', options: ['Deletes the file', 'Closes the file', 'Prints the file', 'Nothing'], answer: 1, why: 'The file is closed automatically.' },
      { q: 'Does cleanup still run if an error happens inside with?', options: ['Yes', 'No', 'Only for files', 'Only with except'], answer: 0, why: 'That is the whole point.' },
      { q: 'In a @contextmanager function, what separates setup from cleanup?', options: ['return', 'yield', 'pass', 'break'], answer: 1, why: 'Code before yield is setup, after is cleanup.' },
      { q: 'Do you need f.close() inside a with open block?', options: ['Yes', 'No', 'Only for writing', 'Only on Windows'], answer: 1, why: 'with closes it for you.' },
      { q: 'Which is also commonly used with with?', options: ['print', 'Database connections and locks', 'range', 'len'], answer: 1, why: 'Anything that needs reliable cleanup.' },
    ],
    faq: [
      { q: 'Why use with open instead of open and close?', a: 'with closes the file even if an error happens halfway, and it is shorter. Forgetting close() leaks files.' },
      { q: 'Can I open two files in one with statement?', a: 'Yes: with open("in.txt") as src, open("out.txt", "w") as dst:.' },
    ],
    docs: [{ label: 'The with statement', href: `${DOCS}/reference/compound_stmts.html#the-with-statement` }, { label: 'contextlib', href: `${DOCS}/library/contextlib.html` }],
  },
  {
    slug: 'csv-and-json',
    title: 'CSV and JSON',
    seoTitle: 'Python CSV and JSON: Read and Write Data',
    description: 'Save and load structured data in Python with the csv and json modules: write a spreadsheet-style CSV, read it as dictionaries, and round-trip JSON.',
    answer: 'CSV stores rows and columns as text with commas, like a spreadsheet, and Python\'s csv module reads and writes it. JSON stores nested data such as dictionaries and lists, and json.dumps / json.loads convert between Python objects and JSON text. Most data you exchange with spreadsheets and web APIs is in one of the two.',
    learn: ['Write and read CSV with the csv module', 'Read rows as dictionaries', 'Convert to and from JSON'],
    story: 'Finance sends you a spreadsheet export as CSV; a web API sends you JSON. Your script needs to read both, combine them and save a result.',
    eli10: 'CSV is a table written with commas. JSON is a set of labelled boxes inside boxes. Python can read and write both.',
    tip: 'csv reads every value as text. Convert numbers with int() or float() before doing maths.',
    why: 'Exports, imports, configs and APIs all use CSV or JSON. Reading them is one of the most common jobs in Python.',
    explain: [
      '`csv.writer(f).writerow([...])` writes one row. Open the file with `newline=""` so rows are not doubled on Windows.',
      '`csv.DictReader(f)` reads each row as a dict keyed by the header row.',
      '`json.dumps(data, indent=2)` turns Python into JSON text; `json.loads(text)` turns it back.',
    ],
    syntax: py`
import csv, json
csv.writer(f).writerow(row)
for row in csv.DictReader(f): ...
json.dumps(obj)   json.loads(text)
`,
    code: py`
import csv, json

with open("sales.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["item", "qty"])
    w.writerow(["tea", 3])
    w.writerow(["milk", 5])
with open("sales.csv", newline="") as f:
    rows = list(csv.DictReader(f))
total = sum(int(r["qty"]) for r in rows)
print(rows[0], total)
text = json.dumps({"total": total, "items": [r["item"] for r in rows]})
print(text)
print(json.loads(text)["items"][1])
`,
    expected: py`
{'item': 'tea', 'qty': '3'} 8
{"total": 8, "items": ["tea", "milk"]}
milk
`,
    realWorld: 'Most "automate my report" scripts read a CSV export, total some columns and send the result as JSON to another system.',
    challenge: {
      task: 'Parse the JSON text, add 1 to the "visits" value, and print the updated data as JSON. Expected: {"page": "home", "visits": 42}',
      starter: py`
import json

text = '{"page": "home", "visits": 41}'
# parse, update, print as JSON

`,
      hint: 'data = json.loads(text); data["visits"] += 1; print(json.dumps(data))',
      solution: py`
import json

text = '{"page": "home", "visits": 41}'
data = json.loads(text)
data["visits"] += 1
print(json.dumps(data))
`,
      test: py`
assert "json.loads" in __code__ and "json.dumps" in __code__, "Use json.loads and json.dumps"
assert __stdout__.strip() == '{"page": "home", "visits": 42}', 'Expected {"page": "home", "visits": 42}'
`,
    },
    quiz: [
      { q: 'What type are values read by csv.DictReader?', options: ['Numbers', 'Strings', 'Mixed automatically', 'Bytes'], answer: 1, why: 'CSV values are text.' },
      { q: 'json.loads does what?', options: ['Writes a file', 'JSON text → Python object', 'Python → JSON text', 'Loads a module'], answer: 1, why: 'loads = load from a string.' },
      { q: 'Which keeps nested data like lists inside dicts?', options: ['CSV', 'JSON', 'Both equally', 'Neither'], answer: 1, why: 'CSV is flat rows; JSON nests.' },
      { q: 'Why open CSV files with newline=""?', options: ['Speed', 'To avoid extra blank rows', 'Required for reading only', 'To add headers'], answer: 1, why: 'The csv module handles line endings itself.' },
      { q: 'json.dumps({"a": True})?', options: ['{"a": True}', '{"a": true}', "{'a': True}", 'Error'], answer: 1, why: 'JSON writes true in lower case.' },
    ],
    faq: [
      { q: 'What is the difference between json.load and json.loads?', a: 'json.load reads JSON from a file object; json.loads reads it from a string. Likewise json.dump writes to a file and json.dumps returns a string.' },
      { q: 'Should I use pandas for CSV files?', a: 'For quick scripts the csv module is enough. For analysis, filtering and joining large tables, pandas.read_csv is much easier.' },
    ],
    docs: [{ label: 'csv module', href: `${DOCS}/library/csv.html` }, { label: 'json module', href: `${DOCS}/library/json.html` }],
  },
  {
    slug: 'try-except-finally',
    title: 'try, except and finally',
    seoTitle: 'Python try, except, else, finally',
    description: 'Handle errors in Python with try and except instead of crashing. Catch specific exceptions, use else and finally, and keep asking until input is valid.',
    answer: 'try runs code that might fail; if it raises an exception, the matching except block handles it instead of the program crashing. else runs when nothing failed, and finally always runs, error or not. Catch specific errors such as ValueError, not everything.',
    learn: ['Catch specific exceptions', 'Use else and finally', 'Keep a program running after bad input'],
    story: 'A user types "twelve" where you expected 12. Without error handling the whole app crashes. With try/except it says "please type a number" and carries on.',
    eli10: 'try is "have a go". except is the safety net that catches you if you slip. finally is tidying up, whether you slipped or not.',
    tip: 'A bare `except:` catches everything, including typos in your own code, and hides real bugs. Name the errors you expect.',
    why: 'Real input is messy and networks fail. Handling errors is what separates a script from a product.',
    explain: [
      '`except ValueError:` catches only ValueError. You can list several: `except (ValueError, TypeError):`.',
      '`except ValueError as e:` gives you the error message in e.',
      '`else` runs only if the try block succeeded; `finally` always runs, which is ideal for cleanup.',
    ],
    syntax: py`
try:
    ...
except SomeError as e:
    ...
else:
    ...
finally:
    ...
`,
    code: py`
for text in ["12", "twelve", "0"]:
    try:
        n = int(text)
        result = 100 / n
    except ValueError:
        print(text, "-> not a number")
    except ZeroDivisionError:
        print(text, "-> cannot divide by zero")
    else:
        print(text, "->", result)
    finally:
        print("checked", text)
`,
    expected: py`
12 -> 8.333333333333334
checked 12
twelve -> not a number
checked twelve
0 -> cannot divide by zero
checked 0
`,
    realWorld: 'Payment code wraps the call to the bank in try/except so a timeout shows "please try again" instead of an error page.',
    challenge: {
      task: 'Keep asking for an age until the input is a whole number, then print "Age: 30". The Input box has: abc, 3o, 30.',
      starter: py`
age = int(input("Age? "))
print(f"Age: {age}")
`,
      stdin: 'abc\n3o\n30',
      hint: 'while True: try: age = int(input("Age? ")); break, except ValueError: print("Try again")',
      solution: py`
while True:
    try:
        age = int(input("Age? "))
        break
    except ValueError:
        print("Please type a whole number")
print(f"Age: {age}")
`,
      test: py`
assert "except ValueError" in __code__, "Catch ValueError specifically"
assert __stdout__.strip().splitlines()[-1] == "Age: 30", "After two bad tries it should print Age: 30"
out = __run_with__(["x", "7"])
assert out.strip().splitlines()[-1] == "Age: 7", "It should keep asking until it gets a number"
`,
    },
    quiz: [
      { q: 'When does except run?', options: ['Always', 'When the try block raises a matching error', 'Never', 'Before try'], answer: 1, why: 'Only on a matching exception.' },
      { q: 'When does finally run?', options: ['Only on errors', 'Only on success', 'Always', 'Never'], answer: 2, why: 'Error or not.' },
      { q: 'When does else run in try/except/else?', options: ['When an error happened', 'When no error happened', 'Always', 'Never'], answer: 1, why: 'else means the try succeeded.' },
      { q: 'int("hi") raises?', options: ['TypeError', 'ValueError', 'KeyError', 'NameError'], answer: 1, why: 'The value cannot become an int.' },
      { q: 'Why avoid a bare except:?', options: ['It is slower', 'It hides real bugs', 'It is a syntax error', 'It only catches ValueError'], answer: 1, why: 'It catches everything, even mistakes in your own code.' },
    ],
    faq: [
      { q: 'What is the difference between an error and an exception in Python?', a: 'In everyday speech they mean the same thing. Technically, an exception is the object Python raises when something goes wrong, and you can catch it with except.' },
      { q: 'Should I use try/except or check with if first?', a: 'Python style often prefers "try it and handle the failure" (EAFP), especially for conversions and files, because the check and the action can drift apart.' },
    ],
    docs: [{ label: 'Handling exceptions', href: `${DOCS}/tutorial/errors.html#handling-exceptions` }],
  },
  {
    slug: 'raising-and-custom-exceptions',
    title: 'Raising and custom exceptions',
    seoTitle: 'Python raise and Custom Exception Classes',
    description: 'Raise your own errors in Python with raise, write custom exception classes, and give callers clear messages. Build a bank withdrawal that refuses overdrafts.',
    answer: 'raise stops a function and signals a problem, such as raise ValueError("amount must be positive"). A custom exception is a small class that inherits from Exception, which lets callers catch your specific problem by name. Raising early with a clear message makes bugs obvious.',
    learn: ['Raise built-in exceptions with a message', 'Create a custom exception class', 'Catch it by name'],
    story: 'A banking function is asked to withdraw ₹5,000 from an account holding ₹2,000. Silently returning a negative balance would be a disaster. Raising an error stops it at once.',
    eli10: 'raise is pulling the emergency cord on a train: everything stops and everyone hears why.',
    tip: 'Raise with a helpful message that says what went wrong and what was expected: "amount must be positive, got -50".',
    why: 'Good libraries fail loudly with clear errors. That is how you catch mistakes in testing instead of in production.',
    explain: [
      '`raise ValueError("message")` creates the error and stops the function immediately.',
      '`class InsufficientFunds(Exception): pass` defines a new kind of error.',
      'Callers can `except InsufficientFunds:` to handle exactly that case and let others pass.',
    ],
    syntax: py`
class MyError(Exception):
    pass

raise MyError("what went wrong")
`,
    code: py`
class InsufficientFunds(Exception):
    pass

def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError(f"amount must be positive, got {amount}")
    if amount > balance:
        raise InsufficientFunds(f"balance {balance} is less than {amount}")
    return balance - amount

print(withdraw(2000, 500))
for amount in (5000, -50):
    try:
        withdraw(2000, amount)
    except InsufficientFunds as e:
        print("Refused:", e)
    except ValueError as e:
        print("Invalid:", e)
`,
    expected: py`
1500
Refused: balance 2000 is less than 5000
Invalid: amount must be positive, got -50
`,
    realWorld: 'Web frameworks define exceptions like NotFound and PermissionDenied; raising one anywhere turns into the right error page.',
    challenge: {
      task: 'Make set_age(age) raise ValueError when age is below 0 or above 150, and return age otherwise. set_age(30) should print 30.',
      starter: py`
def set_age(age):
    return age

print(set_age(30))
`,
      hint: 'if age < 0 or age > 150: raise ValueError("age must be 0-150")',
      solution: py`
def set_age(age):
    if age < 0 or age > 150:
        raise ValueError("age must be between 0 and 150")
    return age

print(set_age(30))
`,
      test: py`
assert set_age(30) == 30, "Valid ages are returned"
for bad in (-1, 151):
    try:
        set_age(bad)
    except ValueError:
        pass
    else:
        raise AssertionError(f"set_age({bad}) should raise ValueError")
`,
    },
    quiz: [
      { q: 'What does raise do?', options: ['Prints a message', 'Signals an error and stops the function', 'Ignores an error', 'Restarts the program'], answer: 1, why: 'It raises an exception.' },
      { q: 'A custom exception should inherit from?', options: ['object only', 'Exception', 'str', 'list'], answer: 1, why: 'Inherit from Exception.' },
      { q: 'Why create custom exceptions?', options: ['Speed', 'Callers can catch your specific problem by name', 'They print in colour', 'Required by Python'], answer: 1, why: 'Specific errors are easier to handle.' },
      { q: 'What is a good error message?', options: ['"Error"', '"Oops"', '"amount must be positive, got -50"', '""'], answer: 2, why: 'Says what was wrong and what was expected.' },
      { q: 'After raise inside a function, does the next line run?', options: ['Yes', 'No', 'Only in finally', 'Only once'], answer: 1, why: 'The function stops at raise (finally blocks still run).' },
    ],
    faq: [
      { q: 'How do I create a custom exception in Python?', a: 'Define a class that inherits from Exception: class PaymentFailed(Exception): pass. Raise it with raise PaymentFailed("reason").' },
      { q: 'Should I raise or return an error value?', a: 'Raise. Error values are easy to ignore by accident; exceptions stop the program unless someone deliberately handles them.' },
    ],
    docs: [{ label: 'Raising exceptions', href: `${DOCS}/tutorial/errors.html#raising-exceptions` }, { label: 'User-defined exceptions', href: `${DOCS}/tutorial/errors.html#user-defined-exceptions` }],
  },
];
