/** PY-101 module 7: Functions. Checked by scripts/check-python-lessons.mjs. */
import { py, type Lesson } from './types';

const DOCS = 'https://docs.python.org/3';

export const FUNCTION_LESSONS: Lesson[] = [
  {
    slug: 'defining-functions',
    title: 'Defining functions',
    seoTitle: 'Python Functions: def and Calling a Function',
    description: 'Write your own Python functions with def, call them as often as you like, and see how a function is a reusable machine. Live code and a greeting challenge.',
    answer: 'A function is a named block of code you can run whenever you need it, by calling its name with brackets. You create one with def, a name, brackets and a colon, then an indented body. Functions stop you repeating yourself and make programs easier to read.',
    learn: ['Define a function with def', 'Call it more than once', 'Name functions clearly'],
    story: 'Your app shows the same welcome banner on five screens. Copying the code five times means fixing a typo five times. A function means fixing it once.',
    eli10: 'A function is a recipe card. Writing the card (def) does not cook anything. Cooking happens every time someone reads the card out (calls it).',
    tip: 'Defining a function does not run it. If nothing happens, check that you actually called it with brackets: `show_banner()`.',
    why: 'Every real program is built from functions. They are how you split a big problem into small, testable pieces.',
    explain: [
      '`def show_banner():` creates the function. The indented lines under it are its body.',
      '`show_banner()` calls it. Without the brackets you are only naming it, not running it.',
      'Use verbs for names, in snake_case: `send_email`, `print_report`.',
    ],
    syntax: py`
def name():
    ...

name()
`,
    code: py`
def show_banner():
    print("*********")
    print("* HELLO *")
    print("*********")

show_banner()
print("Welcome back!")
show_banner()
`,
    expected: py`
*********
* HELLO *
*********
Welcome back!
*********
* HELLO *
*********
`,
    realWorld: 'Web apps have functions like send_welcome_email() that dozens of features call, so the email looks the same everywhere.',
    challenge: {
      task: 'Define a function cheer() that prints "Go Python!" and call it three times.',
      starter: py`
# define cheer() here

# call it three times
`,
      hint: 'def cheer(): print("Go Python!"), then cheer() three times.',
      solution: py`
def cheer():
    print("Go Python!")

cheer()
cheer()
cheer()
`,
      test: py`
assert "def cheer" in __code__, "Define a function called cheer"
assert __stdout__.strip().splitlines() == ["Go Python!"] * 3, "Call cheer() three times"
`,
    },
    quiz: [
      { q: 'Which keyword creates a function?', options: ['func', 'def', 'function', 'fn'], answer: 1, why: 'Python uses def.' },
      { q: 'What does defining a function do on its own?', options: ['Runs it', 'Nothing visible until it is called', 'Prints its name', 'Raises an error'], answer: 1, why: 'The body runs only when called.' },
      { q: 'How do you call a function named go?', options: ['go', 'call go', 'go()', 'def go()'], answer: 2, why: 'Brackets run it.' },
      { q: 'What must follow def name()?', options: ['A semicolon', 'A colon', 'Curly braces', 'Nothing'], answer: 1, why: 'A colon, then an indented body.' },
      { q: 'Best function name?', options: ['x', 'DoIt', 'calculate_total', 'calculate-total'], answer: 2, why: 'Descriptive snake_case.' },
    ],
    faq: [
      { q: 'Why use functions in Python?', a: 'To avoid repeating code, to give a block a meaningful name, and to test pieces of a program on their own.' },
      { q: 'Can a function call another function?', a: 'Yes. Most programs are functions calling functions. A function can even call itself, which is called recursion.' },
    ],
    docs: [{ label: 'Defining functions', href: `${DOCS}/tutorial/controlflow.html#defining-functions` }],
  },
  {
    slug: 'parameters-and-return',
    title: 'Parameters and return values',
    seoTitle: 'Python Function Parameters and return',
    description: 'Pass values into Python functions with parameters and get results back with return. Watch inputs go into the function machine and the result come out.',
    answer: 'Parameters are the names in a function\'s brackets that receive the values you pass in, called arguments. return sends a value back to whoever called the function, and ends the function. A function without return gives back None.',
    learn: ['Give a function parameters', 'Return a result', 'Know print vs return'],
    story: 'A tax calculator is useless if it only prints. The checkout needs the number back, so it can add it to the total and show it on the receipt.',
    eli10: 'A juice machine: fruit goes in (parameters), juice comes out (return). The machine does not drink the juice; it hands it to you.',
    tip: '`print` shows a value on screen; `return` hands it back to your code. If you need to use the result later, you need return.',
    why: 'Functions that take inputs and return outputs can be reused anywhere and tested easily. That is how real libraries work.',
    explain: [
      '`def area(width, height):` declares two parameters. `area(4, 3)` passes 4 and 3 as arguments.',
      '`return width * height` ends the function and gives the result back. Store it: `room = area(4, 3)`.',
      'Arguments are matched to parameters by position: the first goes to the first parameter.',
    ],
    syntax: py`
def name(param1, param2):
    return result

value = name(arg1, arg2)
`,
    code: py`
def area(width, height):
    return width * height

room = area(4, 3)
hall = area(6, 2)
print("Room:", room)
print("Total:", room + hall)
`,
    expected: py`
Room: 12
Total: 24
`,
    realWorld: 'A shipping service has calculate_shipping(weight, distance) that every part of the checkout calls and uses the returned price.',
    challenge: {
      task: 'Write celsius_to_f(c) that returns c * 9 / 5 + 32. Print celsius_to_f(100), which should be 212.0.',
      starter: py`
def celsius_to_f(c):
    pass  # return the Fahrenheit value

print(celsius_to_f(100))
`,
      hint: 'return c * 9 / 5 + 32',
      solution: py`
def celsius_to_f(c):
    return c * 9 / 5 + 32

print(celsius_to_f(100))
`,
      test: py`
assert celsius_to_f(0) == 32, "0 °C should be 32 °F"
assert celsius_to_f(100) == 212, "100 °C should be 212 °F"
assert celsius_to_f(-40) == -40, "-40 is the same in both"
assert "return" in __code__, "Return the value instead of printing it"
`,
    },
    quiz: [
      { q: 'In def add(a, b):, what are a and b?', options: ['Arguments', 'Parameters', 'Returns', 'Variables only'], answer: 1, why: 'Names in the definition are parameters; values passed in are arguments.' },
      { q: 'What does a function return with no return statement?', options: ['0', '""', 'None', 'Error'], answer: 2, why: 'Python returns None by default.' },
      { q: 'def f(x): return x * 2. What is f(5) + 1?', options: ['10', '11', '12', 'Error'], answer: 1, why: 'f(5) is 10, plus 1 is 11.' },
      { q: 'What happens after return runs?', options: ['The next line runs', 'The function ends', 'It loops', 'It prints'], answer: 1, why: 'return exits the function.' },
      { q: 'Why return instead of print?', options: ['It is shorter', 'So the caller can use the value', 'print is slower', 'No reason'], answer: 1, why: 'Returned values can be stored and reused.' },
    ],
    faq: [
      { q: 'What is the difference between a parameter and an argument?', a: 'A parameter is the name in the function definition (def f(x):). An argument is the actual value you pass when calling it (f(5)).' },
      { q: 'Can a Python function return two values?', a: 'Yes: return a, b returns a tuple, and you can unpack it with x, y = f().' },
    ],
    docs: [{ label: 'Defining functions', href: `${DOCS}/tutorial/controlflow.html#defining-functions` }],
  },
  {
    slug: 'default-and-keyword-arguments',
    title: 'Default and keyword arguments',
    seoTitle: 'Python Default and Keyword Arguments',
    description: 'Give Python function parameters default values and call functions with keyword arguments by name, so calls are clearer and options are optional.',
    answer: 'A default value makes a parameter optional: def greet(name, greeting="Hello"): uses "Hello" unless you pass something else. Keyword arguments name the parameter in the call, such as greet("Asha", greeting="Hi"), so order no longer matters and the call explains itself.',
    learn: ['Set default values', 'Call with keyword arguments', 'Avoid mutable defaults'],
    story: 'A pizza order has a default size (medium) and crust (regular). Most people only say the topping; the shop fills in the rest unless told otherwise.',
    eli10: 'Defaults are the settings a game starts with. You only change the ones you care about.',
    tip: 'Never use a list or dict as a default, like `def f(items=[])`. Python reuses the same list on every call. Use `None` and create the list inside.',
    why: 'Libraries use defaults everywhere so beginners can call them simply and experts can still tune every option.',
    explain: [
      'Parameters with defaults must come after those without: `def f(a, b=2):` is fine, `def f(a=1, b):` is a syntax error.',
      'Keyword arguments use the parameter name: `make_pizza("paneer", size="large")`.',
      'Positional arguments must come before keyword arguments in a call.',
    ],
    syntax: py`
def name(required, option="default"):
    ...

name(1)
name(1, option="other")
`,
    code: py`
def make_pizza(topping, size="medium", crust="regular"):
    return f"{size} {topping} pizza, {crust} crust"

print(make_pizza("paneer"))
print(make_pizza("corn", size="large"))
print(make_pizza(crust="thin", topping="veg"))
`,
    expected: py`
medium paneer pizza, regular crust
large corn pizza, regular crust
medium veg pizza, thin crust
`,
    realWorld: 'print itself has defaults: sep=" " and end="\\n". You have been using keyword arguments since your first lesson.',
    challenge: {
      task: 'Write price_with_tax(amount, rate=18) that returns amount plus rate percent. price_with_tax(100) should be 118.0 and price_with_tax(100, rate=5) should be 105.0.',
      starter: py`
def price_with_tax(amount):
    return amount

print(price_with_tax(100))
print(price_with_tax(100, rate=5))
`,
      hint: 'def price_with_tax(amount, rate=18): return amount + amount * rate / 100',
      solution: py`
def price_with_tax(amount, rate=18):
    return amount + amount * rate / 100

print(price_with_tax(100))
print(price_with_tax(100, rate=5))
`,
      test: py`
assert price_with_tax(100) == 118, "Default rate is 18%"
assert price_with_tax(200, rate=5) == 210, "rate=5 should add 5%"
assert price_with_tax(50, 10) == 55, "rate can also be passed by position"
`,
    },
    quiz: [
      { q: 'def f(a, b=3): return a + b. What is f(2)?', options: ['2', '5', '3', 'Error'], answer: 1, why: 'b defaults to 3.' },
      { q: 'Which definition is valid?', options: ['def f(a=1, b):', 'def f(a, b=1):', 'def f(=1):', 'def f(a b):'], answer: 1, why: 'Defaults go after required parameters.' },
      { q: 'What is a keyword argument?', options: ['A reserved word', 'An argument passed by parameter name', 'A default value', 'A global'], answer: 1, why: 'For example size="large".' },
      { q: 'Why avoid def f(items=[])?', options: ['Syntax error', 'The same list is shared between calls', 'Lists are slow', 'It returns None'], answer: 1, why: 'Defaults are created once.' },
      { q: 'print("a", "b", sep="-") uses what?', options: ['A keyword argument', 'A positional default', 'A lambda', 'A global'], answer: 0, why: 'sep is passed by name.' },
    ],
    faq: [
      { q: 'Can I pass arguments in any order in Python?', a: 'Yes, if you pass them as keyword arguments by name. Positional arguments must follow the order of the parameters.' },
      { q: 'Why is a mutable default argument a bug?', a: 'Default values are created once when the function is defined. A default list is shared by every call, so items pile up. Use None and create a new list inside.' },
    ],
    docs: [{ label: 'Default argument values', href: `${DOCS}/tutorial/controlflow.html#default-argument-values` }],
  },
  {
    slug: 'args-and-kwargs',
    title: '*args and **kwargs',
    seoTitle: 'Python *args and **kwargs Explained',
    description: 'Accept any number of arguments in Python functions with *args (a tuple) and **kwargs (a dict). Live examples and a total-of-anything challenge.',
    answer: '*args collects any number of extra positional arguments into a tuple, and **kwargs collects any number of keyword arguments into a dictionary. They let one function accept as many inputs as the caller wants. The names args and kwargs are a convention; the * and ** do the work.',
    learn: ['Collect extra arguments with *args', 'Collect named options with **kwargs', 'Loop over them'],
    story: 'A shopping cart total should work for 2 items or 20. You cannot write a parameter for each one, so the function takes "as many as you give me".',
    eli10: '*args is a bag that holds however many toys you put in. **kwargs is a bag of labelled boxes.',
    tip: 'Order in a definition: normal parameters, then *args, then keyword-only ones, then **kwargs.',
    why: 'Logging, formatting and framework code all accept flexible arguments. Reading library code needs this.',
    explain: [
      '`def total(*prices):` makes `prices` a tuple of everything passed in.',
      '`def profile(**info):` makes `info` a dict: `profile(name="Asha", city="Pune")` gives `{"name": "Asha", "city": "Pune"}`.',
      'You can loop over them like any tuple or dict.',
    ],
    syntax: py`
def f(*args, **kwargs):
    ...
`,
    code: py`
def total(*prices):
    print("Got", len(prices), "prices")
    return sum(prices)

def profile(**info):
    for key, value in info.items():
        print(key, "=", value)

print(total(120, 80, 45))
profile(name="Asha", city="Pune")
`,
    expected: py`
Got 3 prices
245
name = Asha
city = Pune
`,
    realWorld: 'Python\'s own print(*objects, sep=" ", end="\\n") uses *objects so you can print any number of values.',
    challenge: {
      task: 'Write average(*nums) that returns the average of any number of values. average(2, 4, 6) should be 4.0.',
      starter: py`
def average(*nums):
    return 0

print(average(2, 4, 6))
`,
      hint: 'return sum(nums) / len(nums)',
      solution: py`
def average(*nums):
    return sum(nums) / len(nums)

print(average(2, 4, 6))
`,
      test: py`
assert average(2, 4, 6) == 4, "average(2, 4, 6) is 4"
assert average(10) == 10, "One value is its own average"
assert average(1, 2, 3, 4) == 2.5, "average(1, 2, 3, 4) is 2.5"
`,
    },
    quiz: [
      { q: 'What type is args in def f(*args)?', options: ['list', 'tuple', 'dict', 'set'], answer: 1, why: '*args collects a tuple.' },
      { q: 'What type is kwargs in def f(**kwargs)?', options: ['list', 'tuple', 'dict', 'str'], answer: 2, why: '**kwargs collects a dict.' },
      { q: 'def f(*a): return len(a). f(1, 2, 3)?', options: ['1', '3', '6', 'Error'], answer: 1, why: 'Three arguments.' },
      { q: 'Are the names args and kwargs required?', options: ['Yes', 'No, the stars matter', 'Only kwargs', 'Only args'], answer: 1, why: 'They are conventions.' },
      { q: 'def f(**k): return k["x"]. f(x=5)?', options: ['x', '5', '{"x": 5}', 'Error'], answer: 1, why: 'k is {"x": 5}.' },
    ],
    faq: [
      { q: 'What does * mean before a parameter in Python?', a: 'It collects any extra positional arguments into a tuple. In a call, *list does the opposite: it spreads a list into separate arguments.' },
      { q: 'When should I use **kwargs?', a: 'When a function passes options through to another function, or accepts settings whose names you cannot list in advance.' },
    ],
    docs: [{ label: 'Arbitrary argument lists', href: `${DOCS}/tutorial/controlflow.html#arbitrary-argument-lists` }],
  },
  {
    slug: 'scope',
    title: 'Scope',
    seoTitle: 'Python Variable Scope: Local vs Global',
    description: 'Understand Python variable scope: local variables live inside a function, global ones outside, and why changing a global inside a function surprises people.',
    answer: 'Scope is where a variable can be seen. Variables created inside a function are local: they exist only while the function runs. Variables created outside are global; functions can read them, but assigning to the name inside a function creates a new local variable instead.',
    learn: ['Tell local from global variables', 'Know why a function cannot see another function\'s variables', 'Prefer return over global'],
    story: 'Two functions both use a variable called total. If they shared it, one would wreck the other\'s maths. Scope keeps each function\'s workings private.',
    eli10: 'Each function has its own desk. What it writes on its desk stays there. Everyone can read the noticeboard on the wall (globals), but writing on your desk does not change the noticeboard.',
    tip: 'If you need a function to change a value, return the new value and assign it outside: `score = add_points(score, 10)`. Avoid the global keyword.',
    why: 'Most confusing beginner bugs with functions are scope bugs. Understanding it makes functions predictable.',
    explain: [
      'A variable assigned inside a function is local. It disappears when the function returns.',
      'A function can read a global variable, but `x = ...` inside the function makes a new local `x`.',
      'The `global` keyword lets a function change a global, but it makes code harder to follow. Returning values is cleaner.',
    ],
    syntax: py`
x = 1          # global

def f():
    y = 2      # local
    return x + y
`,
    code: py`
bonus = 100

def salary(base):
    total = base + bonus
    return total

pay = salary(5000)
print("Pay:", pay)
print("Bonus is still", bonus)
`,
    expected: py`
Pay: 5100
Bonus is still 100
`,
    realWorld: 'Large codebases avoid global variables because any function could change them, making bugs very hard to trace.',
    challenge: {
      task: 'Fix the code so score becomes 15. Make add_points return the new score and assign it back, without using the global keyword.',
      starter: py`
score = 5

def add_points(points):
    new_score = score + points

add_points(10)
print(score)
`,
      hint: 'def add_points(current, points): return current + points, then score = add_points(score, 10)',
      solution: py`
score = 5

def add_points(current, points):
    return current + points

score = add_points(score, 10)
print(score)
`,
      test: py`
assert "global" not in __code__, "Solve it by returning a value, without global"
assert score == 15, "score should be 15"
assert __stdout__.strip() == "15", "Print 15"
`,
    },
    quiz: [
      { q: 'Where does a local variable exist?', options: ['Everywhere', 'Only inside its function', 'In every file', 'Only in loops'], answer: 1, why: 'Locals live inside the function call.' },
      { q: 'Can a function read a global variable?', options: ['Yes', 'No', 'Only with import', 'Only once'], answer: 0, why: 'Reading works without any keyword.' },
      { q: 'x = 1; def f(): x = 2. After f(), what is x outside?', options: ['1', '2', 'None', 'Error'], answer: 0, why: 'f created a local x.' },
      { q: 'What happens to locals when a function returns?', options: ['They become global', 'They are gone', 'They are printed', 'They stay forever'], answer: 1, why: 'They only live during the call.' },
      { q: 'Cleanest way to let a function change a value?', options: ['global', 'Return the new value', 'print it', 'Use a loop'], answer: 1, why: 'Return it and assign it outside.' },
    ],
    faq: [
      { q: 'What is the LEGB rule in Python?', a: 'The order Python looks for a name: Local, Enclosing function, Global, Built-in. The first place that has the name wins.' },
      { q: 'Why is using global bad?', a: 'Any function could change the value, so bugs are hard to trace. Passing values in and returning them out keeps functions independent and testable.' },
    ],
    docs: [{ label: 'Scopes and namespaces', href: `${DOCS}/tutorial/classes.html#python-scopes-and-namespaces` }],
  },
  {
    slug: 'lambda-functions',
    title: 'Lambda functions',
    seoTitle: 'Python Lambda Functions with sorted()',
    description: 'Python lambda functions are tiny one-line functions without a name. Use them with sorted(), max() and filters. Live examples and a sorting challenge.',
    answer: 'A lambda is a small, unnamed function written in one line: lambda x: x * 2 takes x and returns x * 2. It is used where a short function is needed once, most often as the key for sorted(), max() or min(). For anything longer than one expression, use def.',
    learn: ['Write a lambda', 'Sort with key=lambda', 'Know when def is better'],
    story: 'You have a list of products and want them sorted by price, not by name. sorted() needs a tiny rule saying "look at the price". A lambda is that rule.',
    eli10: 'A lambda is a sticky note with one instruction on it, handed to someone else to use. No name, no fuss.',
    tip: 'If you are tempted to give a lambda a name (`double = lambda x: x * 2`), write a normal def instead. It is clearer and shows up properly in error messages.',
    why: 'Sorting and picking the best item by some rule is constant in real code, and lambdas keep those rules right where they are used.',
    explain: [
      '`lambda x: x * 2` is a function that returns `x * 2`. It has no return keyword; the expression is returned.',
      '`sorted(items, key=lambda p: p[1])` sorts by the second element of each item.',
      'A lambda can take several parameters: `lambda a, b: a + b`.',
    ],
    syntax: py`
lambda parameters: expression
sorted(items, key=lambda item: ...)
`,
    code: py`
products = [("pen", 20), ("bag", 450), ("book", 120)]
cheap_first = sorted(products, key=lambda p: p[1])
print(cheap_first)
priciest = max(products, key=lambda p: p[1])
print("Most expensive:", priciest[0])
`,
    expected: py`
[('pen', 20), ('book', 120), ('bag', 450)]
Most expensive: bag
`,
    realWorld: 'Leaderboards sort players by score with key=lambda p: p.score, often with reverse=True for highest first.',
    challenge: {
      task: 'Sort words by length, shortest first, using sorted() with a lambda key. Print the result.',
      starter: py`
words = ["banana", "fig", "apple", "kiwi"]
# sort by length

`,
      hint: 'print(sorted(words, key=lambda w: len(w)))',
      solution: py`
words = ["banana", "fig", "apple", "kiwi"]
print(sorted(words, key=lambda w: len(w)))
`,
      test: py`
assert "lambda" in __code__, "Use a lambda as the key"
assert __stdout__.strip() == "['fig', 'kiwi', 'apple', 'banana']", "Shortest word first"
`,
    },
    quiz: [
      { q: 'What does (lambda x: x + 1)(4) return?', options: ['4', '5', 'x + 1', 'Error'], answer: 1, why: 'It adds 1 to 4.' },
      { q: 'Can a lambda contain several statements?', options: ['Yes', 'No, one expression only', 'Only in loops', 'Only with return'], answer: 1, why: 'A lambda is a single expression.' },
      { q: 'Most common use of lambda?', options: ['Replacing classes', 'key= for sorted, max, min', 'Reading files', 'Imports'], answer: 1, why: 'Short rules for other functions.' },
      { q: 'sorted([3, 1, 2], key=lambda n: -n)?', options: ['[1, 2, 3]', '[3, 2, 1]', '[-3, -2, -1]', 'Error'], answer: 1, why: 'Sorting by -n puts the biggest first.' },
      { q: 'Does lambda need the return keyword?', options: ['Yes', 'No', 'Only with two parameters', 'Only in Python 2'], answer: 1, why: 'The expression is returned automatically.' },
    ],
    faq: [
      { q: 'When should I use lambda in Python?', a: 'For a short, one-off function passed to another function, especially key= in sorted, min and max. Use def for anything you name or reuse.' },
      { q: 'Is lambda faster than def?', a: 'No. They create the same kind of function object. The difference is only how you write it.' },
    ],
    docs: [{ label: 'Lambda expressions', href: `${DOCS}/tutorial/controlflow.html#lambda-expressions` }, { label: 'Sorting HOW TO', href: `${DOCS}/howto/sorting.html` }],
  },
  {
    slug: 'recursion',
    title: 'Recursion',
    seoTitle: 'Python Recursion: Functions Calling Themselves',
    description: 'Python recursion explained: a function that calls itself with a smaller problem until a base case stops it. Watch each call stack up in the live scene.',
    answer: 'Recursion is when a function calls itself to solve a smaller version of the same problem. Every recursive function needs a base case, the simplest input it answers directly, or it would call itself forever. It suits problems that are naturally nested, like folders inside folders.',
    learn: ['Write a recursive function', 'Always include a base case', 'Know when a loop is simpler'],
    story: 'To find every file on a drive, you open a folder, list its files, and for each folder inside it you do the very same thing. That "do the same thing inside" is recursion.',
    eli10: 'Russian dolls: to find the smallest doll, open the doll, and if there is another doll inside, do the same again. You stop when a doll has nothing inside.',
    tip: 'Python stops after about 1,000 nested calls with RecursionError. For long counts, a loop is the better tool.',
    why: 'Tree-shaped data (folders, menus, JSON, family trees) is everywhere, and recursion is the natural way to walk it.',
    explain: [
      'The base case answers the simplest input without recursing, for example `if n == 0: return 1`.',
      'The recursive case calls the function with a smaller input: `return n * factorial(n - 1)`.',
      'Each call waits for the one below it, then finishes in reverse order. Watch it in the scene above.',
    ],
    syntax: py`
def f(n):
    if base_case:
        return answer
    return combine(n, f(smaller_n))
`,
    code: py`
def countdown(n):
    if n == 0:
        print("Lift off!")
        return
    print(n)
    countdown(n - 1)

countdown(3)
`,
    expected: py`
3
2
1
Lift off!
`,
    realWorld: 'File explorers, website menus with sub-menus and JSON parsers all walk nested structures recursively.',
    challenge: {
      task: 'Write a recursive factorial(n): factorial(0) is 1, and factorial(n) is n * factorial(n - 1). Print factorial(5), which is 120.',
      starter: py`
def factorial(n):
    return 1  # add a base case and a recursive case

print(factorial(5))
`,
      hint: 'if n == 0: return 1, otherwise return n * factorial(n - 1)',
      solution: py`
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
`,
      test: py`
assert factorial(0) == 1, "factorial(0) is 1"
assert factorial(5) == 120, "factorial(5) is 120"
assert factorial(7) == 5040, "factorial(7) is 5040"
assert __code__.count("factorial(") >= 3, "factorial should call itself"
`,
    },
    quiz: [
      { q: 'What is recursion?', options: ['A loop keyword', 'A function calling itself', 'Importing a module', 'A type of list'], answer: 1, why: 'The function calls itself on a smaller problem.' },
      { q: 'What stops recursion?', options: ['break', 'The base case', 'else', 'Nothing'], answer: 1, why: 'The base case returns without recursing.' },
      { q: 'What happens with no base case?', options: ['It returns None', 'RecursionError', 'It loops quietly forever', 'Nothing'], answer: 1, why: 'Python stops it at the recursion limit.' },
      { q: 'def f(n): return 0 if n == 0 else n + f(n - 1). f(3)?', options: ['3', '6', '0', '9'], answer: 1, why: '3 + 2 + 1 + 0 = 6.' },
      { q: 'Best fit for recursion?', options: ['Counting to a million', 'Walking folders inside folders', 'Reading one number', 'Printing a line'], answer: 1, why: 'Nested structures suit recursion.' },
    ],
    faq: [
      { q: 'Is recursion better than loops in Python?', a: 'Not usually for simple repetition; loops are faster and have no depth limit. Recursion shines for nested, tree-like data.' },
      { q: 'What is the recursion limit in Python?', a: 'About 1,000 nested calls by default. sys.getrecursionlimit() shows it. Hitting it raises RecursionError.' },
    ],
    docs: [{ label: 'Recursion limit', href: `${DOCS}/library/sys.html#sys.getrecursionlimit` }],
  },
];
