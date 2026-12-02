/** PY-401 module 1: NumPy foundations. Checked by scripts/check-python-lessons.mjs (needs numpy, see that script). */
import { py, type Lesson } from './types';

const NP = 'https://numpy.org/doc/stable';

export const NUMPY_LESSONS: Lesson[] = [
  {
    slug: 'numpy-arrays',
    title: 'NumPy arrays',
    seoTitle: 'NumPy Arrays: Create, Shape and dtype',
    description: 'A NumPy array holds many numbers of one type. Create arrays from lists or with zeros, arange and linspace, and read shape, ndim and dtype. Run it live.',
    answer: 'A NumPy array is a grid of values that all have the same type, stored side by side in memory so maths on millions of them runs fast. You make one with `np.array([...])`, and every array knows its `shape` (rows and columns), `ndim` (number of dimensions) and `dtype` (the type of every value). It is the building block under pandas, matplotlib and almost every Python AI library.',
    learn: ['Create an array from a list', 'Read shape, ndim and dtype', 'Make arrays with zeros, arange and linspace'],
    story: 'A shop has 2 million sales rows. Adding 18% tax to each price with a Python for loop takes seconds. With a NumPy array it is one line and finishes before you blink.',
    eli10: 'A Python list is a bag where you can throw in anything: a toy, a sock, a number. A NumPy array is an egg box: every slot is the same size and holds the same kind of thing, so you can check all the eggs at once.',
    tip: 'Every value in an array has the same type. `np.array([1, 2, "3"])` quietly turns all three into text. Check `.dtype` when numbers come from a file.',
    why: 'Data science is maths on many numbers at once. NumPy does that maths in fast compiled code, and pandas tables are NumPy arrays underneath.',
    explain: [
      'Start with `import numpy as np`. Everyone uses the short name np, so every example you find online matches yours.',
      '`np.array([120.0, 80.5])` copies a list into an array. A list of lists becomes a 2-D array: rows and columns.',
      '`.shape` is a tuple: `(4,)` is 4 values in a row, `(2, 3)` is 2 rows of 3. `.ndim` counts the dimensions. `.dtype` is the type, such as `float64` or `int64`.',
      '`np.zeros((2, 3))` makes a 2 by 3 grid of 0.0, `np.arange(0, 10, 2)` works like `range` but returns an array, and `np.linspace(0, 1, 5)` gives 5 evenly spaced numbers from 0 to 1, end included.',
    ],
    syntax: py`
import numpy as np
a = np.array([1.5, 2.0, 3.5])
a.shape, a.ndim, a.dtype
np.zeros((rows, cols))
np.arange(start, stop, step)
np.linspace(start, stop, count)
`,
    table: {
      head: ['', 'Python list', 'NumPy array'],
      rows: [
        ['Types inside', 'Anything, mixed', 'One type for all'],
        ['Maths on all items', 'Needs a loop', 'One expression'],
        ['Speed on a million numbers', 'Slow', 'Fast (compiled code)'],
        ['Size can change', 'Yes, append', 'No, make a new array'],
      ],
    },
    code: py`
import numpy as np

prices = np.array([120.0, 80.5, 99.9, 45.0])
print(prices)
print(prices.dtype, prices.shape, prices.ndim)

print(np.zeros((2, 3)))
print(np.arange(0, 10, 2))
print(np.linspace(0, 1, 5))
`,
    expected: py`
[120.   80.5  99.9  45. ]
float64 (4,) 1
[[0. 0. 0.]
 [0. 0. 0.]]
[0 2 4 6 8]
[0.   0.25 0.5  0.75 1.  ]
`,
    realWorld: 'A fitness app stores a year of step counts as one array of 365 numbers. The weekly chart, the monthly average and the "best day" badge all come from that one array.',
    challenge: {
      task: 'Turn the step counts into a NumPy array called `steps`, make `days = np.arange(1, 8)` (the numbers 1 to 7), and print `steps.shape`.',
      starter: py`
import numpy as np

steps = [4000, 7500, 10200, 6800, 9100, 12000, 3000]
# make steps an array, make days, print the shape

`,
      hint: 'steps = np.array([...]) then days = np.arange(1, 8) then print(steps.shape)',
      solution: py`
import numpy as np

steps = np.array([4000, 7500, 10200, 6800, 9100, 12000, 3000])
days = np.arange(1, 8)
print(steps.shape)
`,
      test: py`
import numpy as np
assert isinstance(steps, np.ndarray), "steps should be a NumPy array: wrap the list in np.array(...)"
assert steps.tolist() == [4000, 7500, 10200, 6800, 9100, 12000, 3000], "Keep the same seven step counts"
assert "days" in globals() and isinstance(days, np.ndarray), "Make days with np.arange"
assert days.tolist() == [1, 2, 3, 4, 5, 6, 7], "days should be 1 to 7: np.arange(1, 8)"
assert __stdout__.strip() == "(7,)", "Print steps.shape, which is (7,)"
`,
    },
    quiz: [
      { q: 'How does almost everyone import NumPy?', options: ['import numpy as np', 'import np', 'from numpy import all', 'import numpy as n'], answer: 0, why: 'np is the shared convention, so examples everywhere look the same.' },
      { q: 'a = np.zeros((3, 4)). What is a.shape?', options: ['(4, 3)', '(3, 4)', '12', '(12,)'], answer: 1, why: 'shape is (rows, columns): 3 rows of 4.' },
      { q: 'What is special about the values in one NumPy array?', options: ['They must be positive', 'They are sorted', 'They all have the same type', 'They are strings'], answer: 2, why: 'An array has one dtype for every value, which is what makes it fast.' },
      { q: 'What does np.arange(0, 6, 2) contain?', options: ['[0 2 4 6]', '[0 2 4]', '[2 4 6]', '[0 1 2]'], answer: 1, why: 'Like range, the stop value 6 is not included.' },
      { q: 'np.linspace(0, 10, 3) gives…', options: ['[0. 5. 10.]', '[0 3 6]', '[0. 3.3 6.6]', '[10. 5. 0.]'], answer: 0, why: 'linspace returns 3 evenly spaced values and includes the end.' },
    ],
    faq: [
      { q: 'What is the difference between a Python list and a NumPy array?', a: 'A list can hold mixed types and grow with append. A NumPy array holds one type in a fixed-size block of memory, so maths on every value runs in fast compiled code without a Python loop.' },
      { q: 'Why is NumPy faster than a Python loop?', a: 'The loop over the values runs inside NumPy\'s compiled C code instead of the Python interpreter, and the numbers sit next to each other in memory, so the CPU can process them in bulk.' },
    ],
    docs: [
      { label: 'NumPy: the absolute basics for beginners', href: `${NP}/user/absolute_beginners.html` },
      { label: 'Array creation', href: `${NP}/user/basics.creation.html` },
    ],
  },
  {
    slug: 'array-indexing-and-slicing',
    title: 'Indexing and slicing arrays',
    seoTitle: 'NumPy Indexing and Slicing Explained',
    description: 'Read single values, whole rows, whole columns and blocks from NumPy arrays with [row, col] indexing and slices. See why a slice is a view, not a copy.',
    answer: 'NumPy arrays are indexed with square brackets like lists, but a 2-D array takes a row and a column in one pair: `sales[1, 2]` is row 1, column 2. A colon means "everything", so `sales[:, 0]` is the whole first column. Slices give you a view of the same data, not a copy.',
    learn: ['Read one value with [row, col]', 'Take a whole row or column', 'Know when a slice changes the original'],
    story: 'Your manager sends a sheet: 3 stores, 3 days of sales. "How did store B do on day 3? And what did every store sell on Monday?" Two questions, two short indexes.',
    eli10: 'Think of a chocolate bar with rows and columns of squares. `[1, 2]` points at one square. `[:, 0]` snaps off the whole first column, top to bottom.',
    tip: 'A slice is a window onto the same numbers. `week = sales[0]` then `week[0] = 99` changes `sales` too. Use `.copy()` when you want your own copy.',
    why: 'Every analysis starts by picking the part of the data you care about: one customer, one month, one column.',
    explain: [
      'Indexes start at 0, and negative indexes count from the end, exactly like lists: `a[-1]` is the last value.',
      'For 2-D arrays write `a[row, col]`. `a[0]` alone is the whole first row.',
      '`:` means all, so `a[:, 2]` is column 2 of every row, and `a[1:, 1:]` is everything from row 1 and column 1 onward.',
      'Slicing does not copy. The slice and the original share memory, which is fast but means writes go through. `a[0].copy()` makes an independent array.',
    ],
    syntax: py`
a[i]          # 1-D: one value
a[row, col]   # 2-D: one value
a[row]        # whole row
a[:, col]     # whole column
a[r1:r2, c1:c2]
`,
    code: py`
import numpy as np

# rows = stores A, B, C   columns = Mon, Tue, Wed
sales = np.array([[10, 12, 9],
                  [14, 11, 15],
                  [8, 13, 10]])
print(sales[0])        # store A, every day
print(sales[1, 2])     # store B on Wednesday
print(sales[:, 0])     # Monday, every store
print(sales[1:, 1:])   # stores B and C, Tue and Wed
`,
    expected: py`
[10 12  9]
15
[10 14  8]
[[11 15]
 [13 10]]
`,
    realWorld: 'An image is a 2-D array of pixels. Cropping a profile photo to a square is one slice: `photo[100:400, 200:500]`.',
    challenge: {
      task: '`marks` has one row per student (Asha, Ben, Chen) and one column per test. Set `ben` to Ben\'s whole row and `last_test` to the last column for every student.',
      starter: py`
import numpy as np

marks = np.array([[72, 85, 90, 64],
                  [55, 61, 70, 88],
                  [91, 79, 83, 95]])
ben = None
last_test = None
`,
      hint: 'Ben is row 1: marks[1]. The last column of every row: marks[:, -1]',
      solution: py`
import numpy as np

marks = np.array([[72, 85, 90, 64],
                  [55, 61, 70, 88],
                  [91, 79, 83, 95]])
ben = marks[1]
last_test = marks[:, -1]
`,
      test: py`
assert ben is not None and list(ben) == [55, 61, 70, 88], "ben should be row 1: marks[1]"
assert last_test is not None and list(last_test) == [64, 88, 95], "last_test should be the last column: marks[:, -1]"
`,
    },
    quiz: [
      { q: 'a = np.array([[1, 2], [3, 4]]). What is a[1, 0]?', options: ['1', '2', '3', '4'], answer: 2, why: 'Row 1 is [3, 4]; column 0 of it is 3.' },
      { q: 'What does a[:, 1] select?', options: ['Row 1', 'Column 1 of every row', 'The first value', 'Everything except column 1'], answer: 1, why: 'The colon means every row, and 1 picks column 1.' },
      { q: 'a = np.array([5, 6, 7, 8]). What is a[-2:]?', options: ['[5 6]', '[7 8]', '[8]', '[6 7]'], answer: 1, why: 'From the second-to-last value to the end.' },
      { q: 'row = a[0]; row[0] = 99. What happens to a?', options: ['Nothing', 'a[0, 0] becomes 99 too', 'An error', 'a is copied'], answer: 1, why: 'A slice is a view of the same memory. Use .copy() to avoid this.' },
      { q: 'How do you make an independent copy of a row?', options: ['a[0].copy()', 'a[0]', 'copy a[0]', 'a.row(0)'], answer: 0, why: '.copy() makes new memory that does not affect the original.' },
    ],
    faq: [
      { q: 'What is the difference between a[1][2] and a[1, 2] in NumPy?', a: 'They return the same value, but a[1, 2] does it in one step. a[1][2] first builds row 1 and then indexes it, which is slower and does not work for column selections like a[:, 2].' },
      { q: 'Does slicing a NumPy array copy it?', a: 'No. A basic slice returns a view that shares memory with the original, so changing the view changes the original. Call .copy() when you need an independent array.' },
    ],
    docs: [{ label: 'Indexing on ndarrays', href: `${NP}/user/basics.indexing.html` }],
  },
  {
    slug: 'vectorised-maths',
    title: 'Vectorised maths and broadcasting',
    seoTitle: 'NumPy Vectorised Maths and Broadcasting',
    description: 'Do maths on whole NumPy arrays at once: multiply prices by quantities, add tax to every price and convert units, no loop. See how broadcasting works.',
    answer: 'Vectorised maths means writing an operation once and NumPy applies it to every value: `prices * qty` multiplies matching pairs, and `prices * 1.18` multiplies every price by 1.18. Stretching a single number (or a smaller array) to fit a bigger one is called broadcasting. It replaces most for loops in data work and runs far faster.',
    learn: ['Do maths on two arrays of the same shape', 'Apply one number to every value', 'Replace a for loop with one expression'],
    story: 'Finance wants every price in the catalogue with 18% tax added, and a line total for each order. In plain Python that is two loops. In NumPy it is two short lines.',
    eli10: 'Imagine a row of cups and a magic jug. Pour once and every cup fills at the same time. That is a vectorised operation: one pour, all cups.',
    tip: 'Arrays must line up. A shape (3,) array times a shape (4,) array raises "operands could not be broadcast together". Print both `.shape` values first.',
    why: 'Shorter code, fewer bugs and 10 to 100 times the speed. Every pandas column calculation you will write is vectorised maths.',
    explain: [
      '`a + b`, `a * b`, `a / b` and `a ** 2` work value by value when the arrays have the same shape.',
      'With a single number, `a * 1.18`, NumPy broadcasts the number to every position.',
      'Broadcasting also works between a 2-D table and one row: each row of the table is combined with that row.',
      'Functions such as `np.round`, `np.sqrt` and `np.abs` also run on the whole array.',
    ],
    syntax: py`
a + b       # same shape: value by value
a * 2       # broadcast one number
np.round(a, 2)
`,
    code: py`
import numpy as np

prices = np.array([100.0, 250.0, 40.0])
qty = np.array([3, 1, 10])

print(prices * qty)            # line totals
print((prices * qty).sum())    # order total
print(prices * 1.18)           # every price plus 18% tax

celsius = np.array([0, 25, 100])
print(celsius * 9 / 5 + 32)
`,
    expected: py`
[300. 250. 400.]
950.0
[118.  295.   47.2]
[ 32.  77. 212.]
`,
    realWorld: 'A weather service turns a whole day of sensor readings from Kelvin to Celsius with one line, `readings - 273.15`, for thousands of stations at once.',
    challenge: {
      task: 'Convert the race distances in `km` to miles (1 km = 0.621371 miles), rounded to 2 decimal places, into an array called `miles`. No for loop.',
      starter: py`
import numpy as np

km = np.array([5, 10, 21.1, 42.2])
miles = []

`,
      hint: 'miles = np.round(km * 0.621371, 2)',
      solution: py`
import numpy as np

km = np.array([5, 10, 21.1, 42.2])
miles = np.round(km * 0.621371, 2)
print(miles)
`,
      test: py`
import numpy as np
assert isinstance(miles, np.ndarray), "miles should be an array: multiply the km array"
assert np.allclose(miles, [3.11, 6.21, 13.11, 26.22]), "Expected [3.11 6.21 13.11 26.22]: km * 0.621371, rounded to 2"
assert "for " not in __code__, "Try it without a for loop: one expression on the whole array"
`,
    },
    quiz: [
      { q: 'np.array([1, 2, 3]) * 2 gives…', options: ['[1 2 3 1 2 3]', '[2 4 6]', '12', 'An error'], answer: 1, why: 'The 2 is broadcast to every value. (A list * 2 would repeat the list.)' },
      { q: 'np.array([1, 2]) + np.array([10, 20]) gives…', options: ['[11 22]', '[1 2 10 20]', '33', '[10 40]'], answer: 0, why: 'Same shape, so values are added pair by pair.' },
      { q: 'What is broadcasting?', options: ['Sending data over a network', 'Stretching a smaller array or number to fit a bigger one', 'Printing an array', 'Sorting'], answer: 1, why: 'Broadcasting lets shapes that differ in a compatible way work together.' },
      { q: 'Shape (3,) times shape (4,) gives…', options: ['Shape (7,)', 'Shape (12,)', 'An error', 'Shape (3, 4)'], answer: 2, why: 'They cannot be broadcast together: the lengths differ and neither is 1.' },
      { q: 'Why prefer prices * 1.18 to a for loop?', options: ['It is shorter and much faster', 'Loops do not work on arrays', 'It sorts the result', 'It uses less maths'], answer: 0, why: 'The loop happens in compiled code, so it is fast and the line is easy to read.' },
    ],
    faq: [
      { q: 'What does vectorised mean in NumPy?', a: 'It means one expression works on every value of an array, such as prices * 1.18. The loop still happens, but inside NumPy\'s compiled code instead of a Python for loop, so it is much faster.' },
      { q: 'What are the broadcasting rules in NumPy?', a: 'NumPy compares shapes from the right. Two dimensions fit if they are equal or one of them is 1. A single number fits any shape. If any pair does not fit, you get "operands could not be broadcast together".' },
    ],
    docs: [{ label: 'Broadcasting', href: `${NP}/user/basics.broadcasting.html` }],
  },
  {
    slug: 'boolean-masks',
    title: 'Filtering with boolean masks',
    seoTitle: 'NumPy Boolean Masks: Filter Arrays',
    description: 'Filter NumPy arrays with conditions: temps > 32 makes a True/False mask and temps[mask] keeps the matches. Combine masks with & and | in one line.',
    answer: 'A boolean mask is an array of True and False made by a condition, such as `temps > 32`. Putting the mask inside square brackets, `temps[temps > 32]`, keeps only the values where the mask is True. Combine conditions with `&` (and) and `|` (or), each wrapped in brackets.',
    learn: ['Build a mask with a condition', 'Filter values with the mask', 'Combine conditions with & and |'],
    story: 'The operations team asks: "On which days was it above 32°C, and how many?" With a mask, that is one line for the days and one for the count.',
    eli10: 'A mask is a stencil. You hold it over the numbers, and only the ones under the holes (the True spots) show through.',
    tip: 'Use `&` and `|`, not `and` and `or`, and put brackets around each condition: `(a > 1) & (a < 5)`. Without brackets Python reads it in the wrong order.',
    why: 'Filtering is the most common question in data work: which customers, which orders, which days. pandas filters rows the same way.',
    explain: [
      '`temps > 32` compares every value and returns an array of booleans with the same shape.',
      '`temps[mask]` keeps the values where the mask is True and drops the rest.',
      'True counts as 1, so `mask.sum()` counts the matches.',
      '`np.where(condition, if_true, if_false)` builds a new array by choosing per value, for labels such as "hot" and "ok".',
    ],
    syntax: py`
mask = a > 10
a[mask]
a[(a > 10) & (a < 20)]
np.where(a > 10, "big", "small")
`,
    code: py`
import numpy as np

temps = np.array([28, 35, 31, 38, 26, 33])
hot = temps > 32
print(hot)
print(temps[hot])
print(hot.sum(), "hot days")
print(temps[(temps > 27) & (temps < 34)])
print(np.where(temps > 32, "hot", "ok"))
`,
    expected: py`
[False  True False  True False  True]
[35 38 33]
3 hot days
[28 31 33]
['ok' 'hot' 'ok' 'hot' 'ok' 'hot']
`,
    realWorld: 'A bank flags card payments with `amounts[(amounts > 5000) & (country != home)]` and sends only those for a fraud check.',
    challenge: {
      task: 'Keep only the orders worth 500 or more in an array called `big`, then print how many there are.',
      starter: py`
import numpy as np

orders = np.array([120, 640, 85, 990, 500, 310, 750])
big = orders

`,
      hint: 'big = orders[orders >= 500] then print(len(big))',
      solution: py`
import numpy as np

orders = np.array([120, 640, 85, 990, 500, 310, 750])
big = orders[orders >= 500]
print(len(big))
`,
      test: py`
assert list(big) == [640, 990, 500, 750], "big should keep values >= 500: orders[orders >= 500]"
assert __stdout__.strip() == "4", "Print how many big orders there are (4)"
`,
    },
    quiz: [
      { q: 'a = np.array([1, 5, 9]). What is a > 4?', options: ['[5 9]', '[False  True  True]', '2', 'True'], answer: 1, why: 'A comparison gives one True/False per value.' },
      { q: 'What does a[a > 4] return for a = [1, 5, 9]?', options: ['[5 9]', '[1]', '[False True True]', '[1 5 9]'], answer: 0, why: 'The mask keeps only the True positions.' },
      { q: 'Which correctly means "between 2 and 8"?', options: ['a > 2 and a < 8', '(a > 2) & (a < 8)', 'a > 2 & a < 8', '2 < a < 8'], answer: 1, why: 'Arrays need & with brackets around each condition.' },
      { q: 'How do you count the True values in a mask?', options: ['mask.count()', 'mask.sum()', 'len(mask)', 'mask.true()'], answer: 1, why: 'True counts as 1 and False as 0.' },
      { q: 'np.where(a > 0, "pos", "neg") returns…', options: ['The positions of positives', 'A label for every value', 'Only positive values', 'True or False'], answer: 1, why: 'With three arguments, np.where picks one of two values per position.' },
    ],
    faq: [
      { q: 'Why does "and" not work with NumPy arrays?', a: 'and asks for one True or False for the whole array, which NumPy refuses because it is ambiguous. & combines two masks value by value. Wrap each condition in brackets because & binds tighter than >.' },
      { q: 'How do I find the positions where a condition is true in NumPy?', a: 'Use np.where(condition) with one argument, or np.flatnonzero(condition) for a 1-D array. Both return the indexes of the True values.' },
    ],
    docs: [{ label: 'Boolean array indexing', href: `${NP}/user/basics.indexing.html#boolean-array-indexing` }],
  },
  {
    slug: 'aggregations-and-axes',
    title: 'Aggregations and axes',
    seoTitle: 'NumPy sum, mean and max with axis',
    description: 'Summarise NumPy arrays with sum, mean, max and argmax, and use axis=0 or axis=1 to get totals per column or per row. The base of every report.',
    answer: 'Aggregations reduce many values to one: `sum()`, `mean()`, `min()`, `max()` and `std()`. On a 2-D array, `axis=0` collapses the rows and gives one result per column, while `axis=1` collapses the columns and gives one result per row. `argmax()` tells you where the biggest value is instead of what it is.',
    learn: ['Total, average and spread with one call', 'Choose axis=0 or axis=1', 'Find the position of the best value with argmax'],
    story: 'Monday morning report: total sales, sales per day, sales per store, and which day was each store\'s best. Four questions, all answered by the same table with different axes.',
    eli10: 'Picture a sticker chart for three friends over three days. Adding down each column tells you how many stickers were given each day. Adding across a row tells you how many one friend got all week.',
    tip: 'axis is the direction that disappears. `axis=0` squashes the rows away (one answer per column); `axis=1` squashes the columns away (one answer per row).',
    why: 'Reports, dashboards and machine-learning features are built from these summaries. pandas `groupby` uses the same idea.',
    explain: [
      'With no axis, `a.sum()` adds every value in the whole array.',
      '`a.sum(axis=0)` adds down each column, so the result has one value per column. `a.sum(axis=1)` adds across each row.',
      '`mean`, `max`, `min` and `std` take the same axis argument.',
      '`argmax` returns the index of the largest value. With `axis=1` you get, for each row, the column where its best value sits.',
    ],
    syntax: py`
a.sum()           # everything
a.sum(axis=0)     # one per column
a.mean(axis=1)    # one per row
a.argmax(axis=1)  # where each row's max is
`,
    code: py`
import numpy as np

# rows = stores A, B, C   columns = Mon, Tue, Wed
sales = np.array([[10, 12, 9],
                  [14, 11, 15],
                  [8, 13, 10]])
print(sales.sum())
print(sales.sum(axis=0))    # per day
print(sales.sum(axis=1))    # per store
print(sales.mean(axis=1).round(1))
print(sales.argmax(axis=1)) # best day of each store
`,
    expected: py`
102
[32 36 34]
[31 40 31]
[10.3 13.3 10.3]
[1 2 1]
`,
    realWorld: 'A school report card system stores marks as students × subjects. `marks.mean(axis=1)` gives each student\'s average and `marks.mean(axis=0)` shows which subject the class found hardest.',
    challenge: {
      task: 'Each row of `marks` is a student (Asha, Ben, Chen). Set `avg` to each student\'s average mark and `best` to the row number (as an int) of the student with the highest average.',
      starter: py`
import numpy as np

marks = np.array([[72, 85, 90, 64],
                  [55, 61, 70, 88],
                  [91, 79, 83, 95]])
avg = marks.mean()
best = 0
`,
      hint: 'One average per row is axis=1. Then best = int(avg.argmax())',
      solution: py`
import numpy as np

marks = np.array([[72, 85, 90, 64],
                  [55, 61, 70, 88],
                  [91, 79, 83, 95]])
avg = marks.mean(axis=1)
best = int(avg.argmax())
print(avg, best)
`,
      test: py`
import numpy as np
assert np.ndim(avg) == 1 and len(avg) == 3, "avg should have one value per student: use axis=1"
assert np.allclose(avg, [77.75, 68.5, 87.0]), "avg should be [77.75 68.5 87.]"
assert best == 2, "Chen (row 2) has the best average: best = int(avg.argmax())"
`,
    },
    quiz: [
      { q: 'a = np.array([[1, 2], [3, 4]]). What is a.sum(axis=0)?', options: ['[3 7]', '[4 6]', '10', '[1 4]'], answer: 1, why: 'axis=0 adds down each column: 1+3 and 2+4.' },
      { q: 'Same a. What is a.sum(axis=1)?', options: ['[3 7]', '[4 6]', '10', '[2 4]'], answer: 0, why: 'axis=1 adds across each row: 1+2 and 3+4.' },
      { q: 'What does argmax return?', options: ['The largest value', 'The index of the largest value', 'The average', 'A sorted array'], answer: 1, why: 'arg functions return positions, not values.' },
      { q: 'Rows are students, columns are subjects. Which gives one average per subject?', options: ['mean(axis=0)', 'mean(axis=1)', 'mean()', 'max(axis=1)'], answer: 0, why: 'axis=0 collapses the students and leaves one value per subject column.' },
      { q: 'What does a.std() measure?', options: ['The middle value', 'How spread out the values are', 'The total', 'The count'], answer: 1, why: 'Standard deviation is the typical distance from the mean.' },
    ],
    faq: [
      { q: 'What does axis=0 mean in NumPy?', a: 'axis=0 is the rows direction. An aggregation with axis=0 collapses the rows and returns one result per column. axis=1 collapses the columns and returns one result per row.' },
      { q: 'What is the difference between max and argmax in NumPy?', a: 'max returns the largest value itself. argmax returns its index, which you use to look up something else, such as the name of the best store or the date of the busiest day.' },
    ],
    docs: [
      { label: 'numpy.sum', href: `${NP}/reference/generated/numpy.sum.html` },
      { label: 'numpy.argmax', href: `${NP}/reference/generated/numpy.argmax.html` },
    ],
  },
];
