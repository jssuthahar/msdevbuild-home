/** PY-401 module 3: Cleaning messy data. Checked by scripts/check-python-lessons.mjs (needs pandas, see that script). */
import { py, type Lesson } from './types';

const PD = 'https://pandas.pydata.org/docs';

export const CLEANING_LESSONS: Lesson[] = [
  {
    slug: 'missing-values',
    title: 'Missing values',
    seoTitle: 'pandas Missing Values: isna, dropna, fillna',
    description: 'Find empty cells in a pandas DataFrame with isna, then drop them with dropna or fill them with fillna. Pick the right fix for each column, with live code.',
    answer: 'Missing values are empty cells, which pandas shows as `NaN` (or `None` for text). `df.isna().sum()` counts them per column, `df.dropna()` removes rows that have any, and `df["col"].fillna(value)` fills them in. Decide per column: drop the row, fill with a sensible value such as the mean, or mark it as "Unknown".',
    learn: ['Count missing values per column', 'Drop rows with dropna', 'Fill gaps with fillna'],
    story: 'A store export has 4 rows, but Leeds forgot to send its units and nobody filled in Oslo\'s manager. Average the units now and the empty cell quietly changes the answer.',
    eli10: 'Missing values are blank boxes on a worksheet. Before you add up the answers, you either cross out the rows with blanks or write your best guess in each blank.',
    tip: '`dropna()` with no arguments drops a row if any column is empty, which can throw away most of your data. Use `subset=["units"]` to drop only rows missing the columns you need.',
    why: 'Real data always has gaps. Ignoring them gives wrong totals and averages, and many machine-learning tools refuse to run with NaN in the data.',
    explain: [
      '`NaN` means "not a number" and marks a missing value. In text columns pandas may show `None`. `isna()` finds both.',
      '`df.isna().sum()` is the first thing to run on a new file: one count per column.',
      '`df.dropna()` drops every row with any gap. `df.dropna(subset=["units"])` only looks at the columns you name.',
      '`fillna` fills gaps: a fixed value such as 0 or "Unknown", or a statistic such as `df["units"].mean()`. Assign the result back to the column.',
    ],
    syntax: py`
df.isna().sum()
df.dropna(subset=["col"])
df["col"] = df["col"].fillna(value)
`,
    code: py`
import numpy as np
import pandas as pd

sales = pd.DataFrame({
    "store": ["Pune", "Leeds", "Oslo", "Lyon"],
    "units": [12, np.nan, 9, 15],
    "manager": ["Asha", "Ben", None, "Dina"],
})
print(sales.isna().sum())
print(sales.dropna())
sales["units"] = sales["units"].fillna(sales["units"].mean())
sales["manager"] = sales["manager"].fillna("Unknown")
print(sales)
`,
    expected: py`
store      0
units      1
manager    1
dtype: int64
  store  units manager
0  Pune   12.0    Asha
3  Lyon   15.0    Dina
   store  units  manager
0   Pune   12.0     Asha
1  Leeds   12.0      Ben
2   Oslo    9.0  Unknown
3   Lyon   15.0     Dina
`,
    realWorld: 'A hospital dashboard fills missing heart-rate readings with the patient\'s previous reading (`ffill()`) instead of the ward average, because a gap of one minute means "probably unchanged".',
    challenge: {
      task: '`scores` has gaps. Fill missing "marks" with 0, then drop any row that is still missing a "name". Store the result in `clean`.',
      starter: py`
import numpy as np
import pandas as pd

scores = pd.DataFrame({
    "name": ["Asha", None, "Chen", "Dina"],
    "marks": [78, 64, np.nan, 91],
})
clean = scores
`,
      hint: 'clean = scores.copy(); clean["marks"] = clean["marks"].fillna(0); clean = clean.dropna(subset=["name"])',
      solution: py`
import numpy as np
import pandas as pd

scores = pd.DataFrame({
    "name": ["Asha", None, "Chen", "Dina"],
    "marks": [78, 64, np.nan, 91],
})
clean = scores.copy()
clean["marks"] = clean["marks"].fillna(0)
clean = clean.dropna(subset=["name"])
print(clean)
`,
      test: py`
assert clean["name"].tolist() == ["Asha", "Chen", "Dina"], "Drop the row with no name: dropna(subset=[\"name\"])"
assert clean["marks"].tolist() == [78, 0, 91], "Chen's missing marks should become 0: fillna(0)"
assert int(clean.isna().sum().sum()) == 0, "clean should have no missing values left"
`,
    },
    quiz: [
      { q: 'How do you count missing values in each column?', options: ['df.count()', 'df.isna().sum()', 'df.missing()', 'len(df)'], answer: 1, why: 'isna marks gaps as True, and sum counts the Trues per column.' },
      { q: 'What does df.dropna() do with no arguments?', options: ['Drops empty columns only', 'Drops every row that has any missing value', 'Fills gaps with 0', 'Nothing'], answer: 1, why: 'Any gap in a row removes that row.' },
      { q: 'How do you only drop rows missing "price"?', options: ['df.dropna("price")', 'df.dropna(subset=["price"])', 'df.drop("price")', 'df.price.dropna(all)'], answer: 1, why: 'subset limits which columns are checked.' },
      { q: 'What does NaN stand for?', options: ['Not a Name', 'Not a Number', 'No any Null', 'New and Null'], answer: 1, why: 'pandas uses NaN to mark missing numbers.' },
      { q: 'df["units"].fillna(df["units"].mean()) fills gaps with…', options: ['0', 'The column average', 'The previous value', 'Text "mean"'], answer: 1, why: 'mean() is computed from the values that are present.' },
    ],
    faq: [
      { q: 'Should I drop or fill missing values in pandas?', a: 'Drop rows when only a few are missing and they are not special. Fill when dropping would lose too much data: use 0 or "Unknown" when that is the true meaning, the mean or median for numbers, or the previous value for readings over time.' },
      { q: 'What is the difference between NaN and None in pandas?', a: 'NaN is a floating-point marker for a missing number; None is Python\'s empty value and often appears in text columns. pandas treats both as missing, so isna, dropna and fillna handle them the same way.' },
    ],
    docs: [{ label: 'Working with missing data', href: `${PD}/user_guide/missing_data.html` }],
  },
  {
    slug: 'fixing-types-and-dates',
    title: 'Fixing types and dates',
    seoTitle: 'pandas to_datetime, to_numeric and astype',
    description: 'Numbers stored as text and dates stored as strings break sums and sorting. Fix them with to_numeric, to_datetime and astype, then use .dt for dates.',
    answer: 'A column often loads as text (`object`) even when it holds numbers or dates. `pd.to_numeric(col, errors="coerce")` turns text into numbers and bad values into NaN, `pd.to_datetime(col)` turns text into real dates, and `col.astype(int)` changes a clean column\'s type. Once a column is a date, `.dt` gives you the day, month or weekday.',
    learn: ['Spot wrong types with dtypes', 'Convert text to numbers and dates', 'Read parts of a date with .dt'],
    story: 'Finance asks for the March total. You run `sum()` on the amount column and get "1,200350n/a", because the numbers are text with commas and a "n/a" in the middle.',
    eli10: 'A price written on paper is just ink. You have to read it as a number before you can add it up. Converting types is pandas reading the ink properly.',
    tip: 'Use `errors="coerce"` with `to_numeric` and `to_datetime`. Without it, one bad value like "n/a" stops the whole conversion with an error.',
    why: 'Sums, averages, sorting by date and grouping by month all need the right types. Wrong types are the most common reason an analysis gives nonsense.',
    explain: [
      '`df.dtypes` shows each column\'s type. `object` usually means text.',
      'Clean text first if needed, for example `.str.replace(",", "")` to remove thousands separators, then `pd.to_numeric(..., errors="coerce")`.',
      '`pd.to_datetime(col)` understands ISO dates like 2026-03-01. For other formats pass `format="%d/%m/%Y"` so 03/04 is read the way you mean.',
      '`col.astype(int)` works when every value is already a clean whole number. After conversion, `col.dt.day_name()`, `col.dt.month` and `col.dt.year` read parts of a date.',
    ],
    syntax: py`
pd.to_numeric(df["col"], errors="coerce")
pd.to_datetime(df["col"], format="%Y-%m-%d")
df["col"].astype(int)
df["date"].dt.month
`,
    code: py`
import pandas as pd

orders = pd.DataFrame({
    "order_date": ["2026-03-01", "2026-03-04", "2026-03-09"],
    "amount": ["1,200", "350", "n/a"],
    "qty": ["3", "1", "2"],
})
print(orders.dtypes)
orders["order_date"] = pd.to_datetime(orders["order_date"])
orders["amount"] = pd.to_numeric(orders["amount"].str.replace(",", ""), errors="coerce")
orders["qty"] = orders["qty"].astype(int)
print(orders.dtypes)
print(orders["order_date"].dt.day_name().tolist())
print(orders["amount"].sum())
`,
    expected: py`
order_date    object
amount        object
qty           object
dtype: object
order_date    datetime64[ns]
amount               float64
qty                    int64
dtype: object
['Sunday', 'Wednesday', 'Monday']
1550.0
`,
    realWorld: 'An e-commerce team converts order timestamps with `to_datetime` and then groups by `dt.hour` to find out that most orders arrive between 8 and 10 in the evening, so that is when they run promotions.',
    challenge: {
      task: 'Convert "price" to numbers (bad values become NaN) and "sold_on" to dates. Then set `total` to the sum of price.',
      starter: py`
import pandas as pd

items = pd.DataFrame({
    "sold_on": ["2026-05-02", "2026-05-03", "2026-05-03"],
    "price": ["19.99", "free", "5.01"],
})
total = 0
`,
      hint: 'items["price"] = pd.to_numeric(items["price"], errors="coerce"); items["sold_on"] = pd.to_datetime(items["sold_on"]); total = items["price"].sum()',
      solution: py`
import pandas as pd

items = pd.DataFrame({
    "sold_on": ["2026-05-02", "2026-05-03", "2026-05-03"],
    "price": ["19.99", "free", "5.01"],
})
items["price"] = pd.to_numeric(items["price"], errors="coerce")
items["sold_on"] = pd.to_datetime(items["sold_on"])
total = items["price"].sum()
print(total)
`,
      test: py`
import pandas as pd
assert pd.api.types.is_numeric_dtype(items["price"]), "price should be numeric: pd.to_numeric(..., errors=\"coerce\")"
assert pd.api.types.is_datetime64_any_dtype(items["sold_on"]), "sold_on should be dates: pd.to_datetime(...)"
assert abs(float(total) - 25.0) < 1e-9, "total should be 25.0 (19.99 + 5.01, with \"free\" as NaN)"
`,
    },
    quiz: [
      { q: 'A numbers column shows dtype object. What does that usually mean?', options: ['It is fine', 'The values are stored as text', 'It has dates', 'It is empty'], answer: 1, why: 'object usually means strings, so maths will not work properly.' },
      { q: 'What does errors="coerce" do?', options: ['Raises an error', 'Turns values it cannot convert into NaN', 'Deletes the column', 'Rounds numbers'], answer: 1, why: 'Bad values become missing instead of stopping the conversion.' },
      { q: 'Which turns "2026-03-01" text into a real date?', options: ['df.col.astype(date)', 'pd.to_datetime(df.col)', 'pd.date(df.col)', 'df.col.dt'], answer: 1, why: 'to_datetime parses text into datetime values.' },
      { q: 'After conversion, how do you get the month number?', options: ['df.date.month', 'df.date.dt.month', 'month(df.date)', 'df.date["month"]'], answer: 1, why: 'Date parts live under the .dt accessor.' },
      { q: 'Why remove "," before converting "1,200"?', options: ['Commas are bad style', 'to_numeric cannot read thousands separators', 'To save memory', 'It is not needed'], answer: 1, why: 'Without cleaning, "1,200" is not a valid number and becomes NaN.' },
    ],
    faq: [
      { q: 'How do I convert a column to numbers in pandas?', a: 'Use pd.to_numeric(df["col"], errors="coerce"). Clean symbols such as commas or currency signs first with .str.replace, because those make values unreadable and they become NaN.' },
      { q: 'How do I read dates like 03/04/2026 correctly in pandas?', a: 'Pass the format so pandas does not guess: pd.to_datetime(df["date"], format="%d/%m/%Y") for day first, or "%m/%d/%Y" for month first.' },
    ],
    docs: [
      { label: 'pandas.to_datetime', href: `${PD}/reference/api/pandas.to_datetime.html` },
      { label: 'pandas.to_numeric', href: `${PD}/reference/api/pandas.to_numeric.html` },
    ],
  },
  {
    slug: 'duplicates',
    title: 'Finding and removing duplicates',
    seoTitle: 'pandas drop_duplicates and duplicated',
    description: 'Find repeated rows with duplicated() and remove them with drop_duplicates(). Use subset and keep to decide which copy to keep, with live examples.',
    answer: 'Duplicates are rows that appear more than once, often from exporting the same data twice or a form submitted twice. `df.duplicated()` marks every repeat as True, and `df.drop_duplicates()` removes them. Use `subset=["email"]` to compare only some columns, and `keep="last"` to keep the newest copy instead of the first.',
    learn: ['Spot repeated rows with duplicated', 'Remove them with drop_duplicates', 'Choose which copy to keep with subset and keep'],
    story: 'Marketing says 5 people signed up this week. Asha clicked the button twice and Ben upgraded his plan later, so the real number of people is 3.',
    eli10: 'You have a pile of name cards and some names appear twice. Removing duplicates is going through the pile and keeping only one card for each name.',
    tip: 'Count before and after: `len(df)` then `len(df.drop_duplicates())`. If half your rows vanish, your subset is probably too narrow.',
    why: 'Duplicates inflate counts and totals: a customer counted twice, an order charged twice in a report. Removing them is a standard cleaning step.',
    explain: [
      '`df.duplicated()` is True for each row that exactly matches an earlier row in every column.',
      '`df.drop_duplicates()` keeps the first copy of each and removes the rest. The kept rows keep their index labels.',
      '`subset=["email"]` compares only that column, so two rows with the same email count as duplicates even if their plan differs.',
      '`keep="last"` keeps the latest copy, which is usually the most up to date. `keep=False` drops every copy, including the first.',
    ],
    syntax: py`
df.duplicated()
df.drop_duplicates()
df.drop_duplicates(subset=["col"], keep="last")
`,
    code: py`
import pandas as pd

signups = pd.DataFrame({
    "email": ["asha@x.com", "ben@x.com", "asha@x.com", "chen@x.com", "ben@x.com"],
    "plan": ["free", "pro", "free", "free", "team"],
})
print(signups.duplicated().tolist())
print(signups.drop_duplicates())
latest = signups.drop_duplicates(subset="email", keep="last")
print(latest)
`,
    expected: py`
[False, False, True, False, False]
        email  plan
0  asha@x.com  free
1   ben@x.com   pro
3  chen@x.com  free
4   ben@x.com  team
        email  plan
2  asha@x.com  free
3  chen@x.com  free
4   ben@x.com  team
`,
    realWorld: 'A CRM merges contacts from a web form and a trade-show scanner. `drop_duplicates(subset=["email"], keep="last")` keeps one record per person with their latest details.',
    challenge: {
      task: 'Set `unique_customers` to `orders` with one row per customer, keeping each customer\'s first order. Then print how many rows it has.',
      starter: py`
import pandas as pd

orders = pd.DataFrame({
    "customer": ["Asha", "Ben", "Asha", "Chen", "Ben", "Asha"],
    "amount": [120, 80, 45, 300, 60, 25],
})
unique_customers = orders
`,
      hint: 'unique_customers = orders.drop_duplicates(subset="customer") then print(len(unique_customers))',
      solution: py`
import pandas as pd

orders = pd.DataFrame({
    "customer": ["Asha", "Ben", "Asha", "Chen", "Ben", "Asha"],
    "amount": [120, 80, 45, 300, 60, 25],
})
unique_customers = orders.drop_duplicates(subset="customer")
print(len(unique_customers))
`,
      test: py`
assert unique_customers["customer"].tolist() == ["Asha", "Ben", "Chen"], "One row per customer: drop_duplicates(subset=\"customer\")"
assert unique_customers["amount"].tolist() == [120, 80, 300], "Keep each customer's first order (keep=\"first\" is the default)"
assert __stdout__.strip() == "3", "Print the number of rows: 3"
`,
    },
    quiz: [
      { q: 'What does df.duplicated() return?', options: ['The duplicate rows', 'True/False per row, True for repeats', 'A count', 'A cleaned DataFrame'], answer: 1, why: 'It marks each row that repeats an earlier one.' },
      { q: 'Which copy does drop_duplicates() keep by default?', options: ['The last', 'The first', 'None', 'A random one'], answer: 1, why: 'keep="first" is the default.' },
      { q: 'How do you treat rows with the same email as duplicates?', options: ['drop_duplicates("all")', 'drop_duplicates(subset=["email"])', 'drop_duplicates(email=True)', 'unique("email")'], answer: 1, why: 'subset limits the comparison to the named columns.' },
      { q: 'What does keep=False do?', options: ['Keeps everything', 'Drops every copy of a duplicated row', 'Keeps the first', 'Raises an error'], answer: 1, why: 'Rows that have any duplicate are all removed.' },
      { q: 'How do you count duplicate rows?', options: ['df.duplicated().sum()', 'len(df.duplicated)', 'df.count_dupes()', 'df.unique()'], answer: 0, why: 'True counts as 1, so sum counts the repeats.' },
    ],
    faq: [
      { q: 'How do I remove duplicates based on one column in pandas?', a: 'Use df.drop_duplicates(subset=["column"]). Add keep="last" to keep the most recent row for each value instead of the first.' },
      { q: 'How do I see the duplicate rows before removing them?', a: 'Filter with the mask: df[df.duplicated(keep=False)] shows every row that has a twin, including the first copy, so you can check them before deleting anything.' },
    ],
    docs: [{ label: 'pandas.DataFrame.drop_duplicates', href: `${PD}/reference/api/pandas.DataFrame.drop_duplicates.html` }],
  },
  {
    slug: 'cleaning-text-columns',
    title: 'Cleaning text columns',
    seoTitle: 'pandas .str: Clean Text Columns',
    description: 'Fix messy text in pandas with the .str accessor: strip spaces, fix capitals, remove characters with replace and search with contains. One line per column.',
    answer: 'Text columns are cleaned with the `.str` accessor, which runs a string method on every value: `df["name"].str.strip().str.title()` removes extra spaces and fixes capitals in one line. `.str.replace(r"\\D", "", regex=True)` removes every non-digit, and `.str.contains("Rao")` finds matching rows. Clean text before you group or count, or "Pune" and "pune " end up as two cities.',
    learn: ['Strip spaces and fix capitals', 'Remove unwanted characters with replace', 'Find rows with contains'],
    story: 'A sign-up form lets people type their city. The report shows "pune", "Pune " and "PUNE" as three different cities, and the Pune team looks smaller than it is.',
    eli10: 'Imagine everyone wrote their name on the register in their own style: some in capitals, some with big gaps. Cleaning text is rewriting them all neatly in the same style.',
    tip: '`.str` methods return NaN for missing values instead of crashing, so you can clean first and handle gaps afterwards.',
    why: 'Grouping, counting and joining all match text exactly. One stray space or capital letter splits a group in two and gives wrong numbers.',
    explain: [
      '`.str` gives a column the string methods you know from PY-101: `strip`, `lower`, `upper`, `title`, `replace`, `startswith` and more.',
      'Methods chain: `.str.strip().str.lower()` removes spaces, then lowers the case.',
      '`.str.replace(pattern, "", regex=True)` uses a regular expression. `\\D` means "any character that is not a digit".',
      '`.str.contains("text")` returns True/False per row, so it works as a filter. Add `case=False` to ignore capitals.',
    ],
    syntax: py`
df["col"].str.strip().str.title()
df["col"].str.replace(r"\D", "", regex=True)
df[df["col"].str.contains("text", case=False)]
`,
    code: py`
import pandas as pd

people = pd.DataFrame({
    "name": ["  asha RAO", "Ben smith ", "CHEN li"],
    "city": ["pune", "Pune ", "LEEDS"],
    "phone": ["+91-98450 12345", "(0113) 496 0000", "98450-55555"],
})
people["name"] = people["name"].str.strip().str.title()
people["city"] = people["city"].str.strip().str.capitalize()
people["phone"] = people["phone"].str.replace(r"\D", "", regex=True)
print(people)
print(people["city"].value_counts().to_dict())
print(people[people["name"].str.contains("Rao")]["name"].tolist())
`,
    expected: py`
        name   city         phone
0   Asha Rao   Pune  919845012345
1  Ben Smith   Pune   01134960000
2    Chen Li  Leeds    9845055555
{'Pune': 2, 'Leeds': 1}
['Asha Rao']
`,
    realWorld: 'A delivery company strips and upper-cases every postcode before matching addresses to depots, so "ls1 4ap " and "LS1 4AP" go to the same van.',
    challenge: {
      task: 'Clean the "city" column so each value has no outer spaces and is in title case, then set `counts` to `products["city"].value_counts().to_dict()`.',
      starter: py`
import pandas as pd

products = pd.DataFrame({
    "city": [" chennai", "Chennai", "CHENNAI ", "delhi", "Delhi "],
})
counts = {}
`,
      hint: 'products["city"] = products["city"].str.strip().str.title() then counts = products["city"].value_counts().to_dict()',
      solution: py`
import pandas as pd

products = pd.DataFrame({
    "city": [" chennai", "Chennai", "CHENNAI ", "delhi", "Delhi "],
})
products["city"] = products["city"].str.strip().str.title()
counts = products["city"].value_counts().to_dict()
print(counts)
`,
      test: py`
assert products["city"].tolist() == ["Chennai", "Chennai", "Chennai", "Delhi", "Delhi"], "Clean every city: .str.strip().str.title()"
assert counts == {"Chennai": 3, "Delhi": 2}, "counts should be {'Chennai': 3, 'Delhi': 2}"
`,
    },
    quiz: [
      { q: 'What does .str do on a pandas column?', options: ['Converts numbers to text', 'Runs a string method on every value', 'Sorts the column', 'Joins columns'], answer: 1, why: '.str applies string methods value by value.' },
      { q: 'Which removes spaces at both ends?', options: ['.str.trim()', '.str.strip()', '.str.clean()', '.str.replace(" ")'], answer: 1, why: 'strip removes leading and trailing whitespace.' },
      { q: '"asha RAO" after .str.title() is…', options: ['ASHA RAO', 'asha rao', 'Asha Rao', 'Asha RAO'], answer: 2, why: 'title capitalises the first letter of each word.' },
      { q: 'Why clean "pune" and "Pune " before counting?', options: ['They look ugly', 'Otherwise they count as two different cities', 'It is faster', 'value_counts needs capitals'], answer: 1, why: 'Text matches exactly, so small differences split a group.' },
      { q: 'df[df.name.str.contains("li", case=False)] returns…', options: ['Names that contain li, any case', 'Names equal to li', 'The count', 'An error'], answer: 0, why: 'contains gives a mask; case=False ignores capitals.' },
    ],
    faq: [
      { q: 'How do I remove spaces from a pandas column?', a: 'Use df["col"].str.strip() to remove spaces at both ends. To remove every space, use df["col"].str.replace(" ", "").' },
      { q: 'How do I make text lowercase in pandas?', a: 'Use df["col"].str.lower(). Lowercasing before grouping or joining means "Pune" and "PUNE" match.' },
    ],
    docs: [{ label: 'Working with text data', href: `${PD}/user_guide/text.html` }],
  },
];
