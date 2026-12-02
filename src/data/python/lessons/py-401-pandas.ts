/** PY-401 module 2: pandas basics. Checked by scripts/check-python-lessons.mjs (needs pandas, see that script). */
import { py, type Lesson } from './types';

const PD = 'https://pandas.pydata.org/docs';

export const PANDAS_LESSONS: Lesson[] = [
  {
    slug: 'pandas-series',
    title: 'pandas Series',
    seoTitle: 'pandas Series: Labelled Columns of Data',
    description: 'A pandas Series is one column of data with a label on every value. Create one, read values by label, do maths on it and filter it, all running live.',
    answer: 'A pandas Series is a single column of values where every value has a label, called the index. It works like a NumPy array, so `sales.mean()` and `sales > 100` run on every value, but you can also read a value by its label, such as `sales["Tue"]`. Every column of a pandas table is a Series.',
    learn: ['Create a Series with an index', 'Read a value by its label', 'Do maths and filter like an array'],
    story: 'A café owner writes daily sales on a whiteboard: Mon 120, Tue 340, Wed 95. A NumPy array would keep the numbers but lose the day names. A Series keeps both.',
    eli10: 'A Series is a row of lockers. Each locker has a name tag on the door (the index) and something inside (the value). You can open a locker by its name instead of counting.',
    tip: '`sales[0]` on a Series with text labels is confusing and now warns. Use `sales["Mon"]` for labels and `sales.iloc[0]` for positions.',
    why: 'Real data has names attached: dates, products, customers. A Series keeps the name next to the number, so results stay readable.',
    explain: [
      'Start with `import pandas as pd`. pandas is built on NumPy, so the maths you learned in module 1 works the same way.',
      '`pd.Series([120, 340], index=["Mon", "Tue"])` makes a Series. Without `index=`, the labels are 0, 1, 2 and so on.',
      'Printing a Series shows the labels on the left, the values on the right and the `dtype` at the bottom.',
      '`sales.mean()`, `sales * 1.1` and `sales[sales > 100]` behave like a NumPy array, and the labels travel with the values.',
    ],
    syntax: py`
import pandas as pd
s = pd.Series(values, index=labels)
s["label"]       # by label
s.iloc[0]        # by position
s[s > 100]       # filter
`,
    code: py`
import pandas as pd

sales = pd.Series([120, 340, 95, 410], index=["Mon", "Tue", "Wed", "Thu"])
print(sales)
print(sales["Tue"])
print(sales.mean())
print(sales[sales > 100].index.tolist())
`,
    expected: py`
Mon    120
Tue    340
Wed     95
Thu    410
dtype: int64
340
241.25
['Mon', 'Tue', 'Thu']
`,
    realWorld: 'A stock app keeps a share price as a Series indexed by date, so "the price on 3 March" is `prices["2026-03-03"]` and a 7-day average is one call.',
    challenge: {
      task: 'Make a Series called `temps` with the values 31, 35, 28 and the labels "Delhi", "Chennai", "Shimla". Then print the temperature in Chennai.',
      starter: py`
import pandas as pd

temps = [31, 35, 28]
# make temps a Series with city labels, then print Chennai

`,
      hint: 'temps = pd.Series([31, 35, 28], index=["Delhi", "Chennai", "Shimla"]) then print(temps["Chennai"])',
      solution: py`
import pandas as pd

temps = pd.Series([31, 35, 28], index=["Delhi", "Chennai", "Shimla"])
print(temps["Chennai"])
`,
      test: py`
import pandas as pd
assert isinstance(temps, pd.Series), "temps should be a pandas Series: pd.Series([...], index=[...])"
assert temps.index.tolist() == ["Delhi", "Chennai", "Shimla"], "The index should be Delhi, Chennai, Shimla"
assert temps.tolist() == [31, 35, 28], "The values should be 31, 35, 28"
assert __stdout__.strip() == "35", "Print the value for Chennai: temps[\"Chennai\"]"
`,
    },
    quiz: [
      { q: 'What does a Series add on top of a NumPy array?', options: ['Colours', 'A label for every value', 'Faster maths', 'Rows and columns'], answer: 1, why: 'The index gives every value a label.' },
      { q: 's = pd.Series([5, 8], index=["a", "b"]). What is s["b"]?', options: ['5', '8', '"b"', 'Error'], answer: 1, why: 'Square brackets with a label read that value.' },
      { q: 'How do you read the first value by position?', options: ['s.first', 's.iloc[0]', 's.loc[0]', 's(0)'], answer: 1, why: 'iloc is position-based; loc is label-based.' },
      { q: 'What are the labels if you leave out index=?', options: ['None', '0, 1, 2 …', '1, 2, 3 …', 'a, b, c …'], answer: 1, why: 'pandas numbers the values from 0.' },
      { q: 'How does almost everyone import pandas?', options: ['import pandas as pd', 'import pd', 'import pandas as pa', 'from pandas import *'], answer: 0, why: 'pd is the universal short name.' },
    ],
    faq: [
      { q: 'What is the difference between a pandas Series and a DataFrame?', a: 'A Series is one column of values with an index. A DataFrame is a table of several Series that share the same index, one Series per column.' },
      { q: 'What is the difference between a Series and a Python dictionary?', a: 'Both map labels to values, but a Series keeps its labels in order, holds one type of value and supports vectorised maths and filtering like s > 100, which a dictionary does not.' },
    ],
    docs: [{ label: 'Intro to data structures: Series', href: `${PD}/user_guide/dsintro.html#series` }],
  },
  {
    slug: 'pandas-dataframes',
    title: 'pandas DataFrames',
    seoTitle: 'pandas DataFrame: Tables in Python',
    description: 'A pandas DataFrame is a table with named columns and labelled rows. Build one from a dictionary, read its shape and columns, summarise a column.',
    answer: 'A DataFrame is a table: rows of records and named columns, like a spreadsheet inside Python. You can build one from a dictionary where each key is a column name and each value is a list. Every column is a Series, so `staff["salary"].max()` works on one column at a time.',
    learn: ['Build a DataFrame from a dictionary', 'Read shape and column names', 'Pull out one column and summarise it'],
    story: 'HR sends you a staff list: names, teams and salaries. You need the highest salary and how many people there are. In Excel you would scroll and click. In pandas it is two short lines.',
    eli10: 'A DataFrame is a class register. Each row is one pupil, each column is one thing about them: name, class, marks. You can read down a column or across a row.',
    tip: 'Every list in the dictionary must have the same length. If one list is shorter, pandas raises "All arrays must be of the same length".',
    why: 'Almost all real data arrives as a table: CSV files, Excel sheets, database query results. The DataFrame is how Python holds them.',
    explain: [
      '`pd.DataFrame({"name": [...], "salary": [...]})` builds a table. Keys become column names, lists become columns.',
      '`df.shape` is (rows, columns). `df.columns` lists the column names and `df.index` the row labels.',
      '`df["salary"]` returns that column as a Series, so `.max()`, `.mean()` and `.sum()` work on it.',
      '`df.head()` shows the first 5 rows and `df.info()` shows each column\'s type and how many values are filled in.',
    ],
    syntax: py`
df = pd.DataFrame({"col": [...], "col2": [...]})
df.shape
df.columns
df["col"].mean()
df.head()
`,
    code: py`
import pandas as pd

staff = pd.DataFrame({
    "name": ["Asha", "Ben", "Chen", "Dina"],
    "team": ["Data", "Web", "Data", "Ops"],
    "salary": [72000, 58000, 81000, 64000],
})
print(staff)
print(staff.shape)
print(staff.columns.tolist())
print(staff["salary"].max())
`,
    expected: py`
   name  team  salary
0  Asha  Data   72000
1   Ben   Web   58000
2  Chen  Data   81000
3  Dina   Ops   64000
(4, 3)
['name', 'team', 'salary']
81000
`,
    realWorld: 'A delivery company loads every order of the day into one DataFrame: order id, driver, distance, minutes late. The morning dashboard is built from that table.',
    challenge: {
      task: 'Build a DataFrame called `books` with columns "title" (["Dune", "Emma", "Ivanhoe"]) and "pages" ([412, 474, 527]). Print the average number of pages.',
      starter: py`
import pandas as pd

books = None
# build the DataFrame, then print the average pages

`,
      hint: 'books = pd.DataFrame({"title": [...], "pages": [...]}) then print(books["pages"].mean())',
      solution: py`
import pandas as pd

books = pd.DataFrame({
    "title": ["Dune", "Emma", "Ivanhoe"],
    "pages": [412, 474, 527],
})
print(books["pages"].mean())
`,
      test: py`
import pandas as pd
assert isinstance(books, pd.DataFrame), "books should be a DataFrame: pd.DataFrame({...})"
assert books.columns.tolist() == ["title", "pages"], "Columns should be title, then pages"
assert books["pages"].tolist() == [412, 474, 527], "pages should be 412, 474, 527"
assert __stdout__.strip() == "471.0", "Print the average pages: books[\"pages\"].mean() is 471.0"
`,
    },
    quiz: [
      { q: 'df has 200 rows and 6 columns. What is df.shape?', options: ['(6, 200)', '(200, 6)', '1200', '(200,)'], answer: 1, why: 'shape is (rows, columns).' },
      { q: 'What does df["price"] return?', options: ['A DataFrame', 'A Series (one column)', 'A list', 'A row'], answer: 1, why: 'One column of a DataFrame is a Series.' },
      { q: 'In pd.DataFrame({"a": [1, 2]}), what does the key "a" become?', options: ['A row label', 'A column name', 'The index', 'The dtype'], answer: 1, why: 'Dictionary keys become column names.' },
      { q: 'What does df.head() show?', options: ['The column names only', 'The first 5 rows', 'The last row', 'A chart'], answer: 1, why: 'head shows the first rows (5 by default).' },
      { q: 'Lists of length 3 and 4 in one dictionary give…', options: ['A table with gaps', 'An error', 'The shorter list is repeated', '3 rows'], answer: 1, why: 'Every column must have the same length.' },
    ],
    faq: [
      { q: 'How do I create a pandas DataFrame from a dictionary?', a: 'Pass a dictionary of equal-length lists to pd.DataFrame. Each key becomes a column name and each list becomes that column\'s values.' },
      { q: 'How do I see the column types of a DataFrame?', a: 'Use df.dtypes for the type of each column, or df.info() for the types plus how many non-empty values each column has.' },
    ],
    docs: [{ label: '10 minutes to pandas', href: `${PD}/user_guide/10min.html` }],
  },
  {
    slug: 'reading-csv-and-excel',
    title: 'Reading CSV and Excel files',
    seoTitle: 'pandas read_csv and read_excel Explained',
    description: 'Load data files into pandas with read_csv and read_excel, then check what you got with head, shape and dtypes. The first step of every analysis, live.',
    answer: '`pd.read_csv("sales.csv")` reads a CSV file into a DataFrame, using the first line as column names. `pd.read_excel("report.xlsx")` does the same for an Excel sheet. Straight after loading, check `df.head()`, `df.shape` and `df.dtypes` so you know what you are working with.',
    learn: ['Load a CSV file with read_csv', 'Know how read_excel picks a sheet', 'Check head, shape and dtypes after loading'],
    story: 'Finance emails a CSV export every Monday. Opening it in Excel and copying numbers takes an hour. Three lines of pandas load it, check it and get it ready for the report.',
    eli10: 'read_csv is a scanner. You feed it a page with a table on it, and it turns the page into a table Python can work with, with the top line as the column names.',
    tip: 'Dates load as text (`object`) unless you ask: `pd.read_csv("f.csv", parse_dates=["date"])`. Check `df.dtypes` before doing date maths.',
    why: 'Most data you meet at work is a file someone exported. Loading it correctly is the step every analysis depends on.',
    explain: [
      '`pd.read_csv(path)` reads a file. Useful options: `sep=";"` for semicolon files, `usecols=[...]` to keep some columns, `parse_dates=["date"]` to turn text into dates.',
      'The example uses `io.StringIO` to treat a string as a file, so it runs in the browser without a real file. On your computer, pass a file name instead.',
      '`pd.read_excel("report.xlsx", sheet_name="March")` reads one sheet. It needs the openpyxl package installed (`pip install openpyxl`).',
      'After loading, `df.head()` shows the first rows, `df.shape` the size and `df.dtypes` the type pandas picked for each column.',
    ],
    syntax: py`
df = pd.read_csv("sales.csv")
df = pd.read_csv("sales.csv", parse_dates=["date"])
df = pd.read_excel("report.xlsx", sheet_name="March")
df.head(); df.shape; df.dtypes
`,
    code: py`
import io
import pandas as pd

csv_text = """date,region,product,units,price
2026-01-03,North,Tea,12,2.5
2026-01-03,South,Coffee,7,3.0
2026-01-04,North,Coffee,9,3.0
2026-01-05,East,Tea,15,2.5
2026-01-05,South,Cake,4,4.5
"""
df = pd.read_csv(io.StringIO(csv_text))
print(df.head(3))
print(df.shape)
print(df.dtypes)
`,
    expected: py`
         date region product  units  price
0  2026-01-03  North     Tea     12    2.5
1  2026-01-03  South  Coffee      7    3.0
2  2026-01-04  North  Coffee      9    3.0
(5, 5)
date        object
region      object
product     object
units        int64
price      float64
dtype: object
`,
    realWorld: 'A bank\'s fraud team loads the night\'s card transactions from a CSV export, about 3 million rows, with `read_csv` and `usecols` so only the 6 columns they need fill memory.',
    challenge: {
      task: 'Load `csv_text` into a DataFrame called `df` with `parse_dates=["day"]`, then print the number of rows.',
      starter: py`
import io
import pandas as pd

csv_text = """day,visitors
2026-02-01,310
2026-02-02,295
2026-02-03,402
2026-02-04,388
"""
df = None
`,
      hint: 'df = pd.read_csv(io.StringIO(csv_text), parse_dates=["day"]) then print(len(df))',
      solution: py`
import io
import pandas as pd

csv_text = """day,visitors
2026-02-01,310
2026-02-02,295
2026-02-03,402
2026-02-04,388
"""
df = pd.read_csv(io.StringIO(csv_text), parse_dates=["day"])
print(len(df))
`,
      test: py`
import pandas as pd
assert isinstance(df, pd.DataFrame), "df should be a DataFrame from pd.read_csv(io.StringIO(csv_text), ...)"
assert df.columns.tolist() == ["day", "visitors"], "Load both columns: day and visitors"
assert pd.api.types.is_datetime64_any_dtype(df["day"]), "day should be dates: add parse_dates=[\"day\"]"
assert __stdout__.strip() == "4", "Print the number of rows: len(df) is 4"
`,
    },
    quiz: [
      { q: 'What does read_csv use for column names by default?', options: ['A, B, C', 'The first line of the file', '0, 1, 2', 'Nothing'], answer: 1, why: 'The header row becomes the column names.' },
      { q: 'A date column loaded as object. What fixes it?', options: ['sep=","', 'parse_dates=["date"]', 'usecols', 'head()'], answer: 1, why: 'parse_dates converts those columns to datetime.' },
      { q: 'Which reads one sheet of an Excel file?', options: ['pd.read_csv("f.xlsx")', 'pd.read_excel("f.xlsx", sheet_name="March")', 'pd.open("f.xlsx")', 'pd.excel("March")'], answer: 1, why: 'read_excel with sheet_name picks the sheet.' },
      { q: 'A file uses ; between values. What do you add?', options: ['sep=";"', 'split=";"', 'delimiter=False', 'nothing'], answer: 0, why: 'sep tells read_csv what separates values.' },
      { q: 'What is the first thing to do after loading a file?', options: ['Plot it', 'Check head, shape and dtypes', 'Delete columns', 'Save it'], answer: 1, why: 'Confirm what you loaded before trusting any result.' },
    ],
    faq: [
      { q: 'How do I read only some columns from a CSV in pandas?', a: 'Pass usecols with the names you want, for example pd.read_csv("sales.csv", usecols=["date", "total"]). The other columns are never loaded, which saves memory on big files.' },
      { q: 'Why does pandas read_excel fail with "Missing optional dependency openpyxl"?', a: 'pandas uses the openpyxl package to read .xlsx files and does not install it for you. Run pip install openpyxl in the same environment and try again.' },
    ],
    docs: [
      { label: 'pandas.read_csv', href: `${PD}/reference/api/pandas.read_csv.html` },
      { label: 'pandas.read_excel', href: `${PD}/reference/api/pandas.read_excel.html` },
    ],
  },
  {
    slug: 'selecting-rows-and-columns',
    title: 'Selecting rows and columns',
    seoTitle: 'pandas loc vs iloc: Select Rows, Columns',
    description: 'Pick columns with df["col"] and df[["a", "b"]], and rows with loc (labels) and iloc (positions). Learn which to use and why, with live examples.',
    answer: 'Use `df["col"]` for one column and `df[["a", "b"]]` for several. For rows, `df.loc[...]` selects by label and `df.iloc[...]` selects by position, and both take a row and a column: `df.loc["B1", "price"]`. The rule to remember: loc means labels, iloc means integer positions.',
    learn: ['Select one or several columns', 'Select rows by label with loc', 'Select rows by position with iloc'],
    story: 'A stock list has a product code on every row. The warehouse asks for the price of item B1 and the units of the first item on the list. One is a label, one is a position, and pandas has a tool for each.',
    eli10: 'loc is finding a house by its name on the gate. iloc is finding it by counting: the third house on the street. Both get you to a house, in different ways.',
    tip: 'A loc slice includes the end label (`"A2":"B1"` keeps B1), but an iloc slice stops before the end position, like normal Python.',
    why: 'Every question you ask a table starts with picking the right rows and columns. Getting loc and iloc right avoids silent wrong answers.',
    explain: [
      '`df["product"]` gives one column as a Series. Double brackets, `df[["product", "price"]]`, give a smaller DataFrame.',
      '`df.loc["B1"]` is the row labelled B1. `df.loc["B1", "price"]` is one cell.',
      '`df.iloc[0]` is the first row whatever its label. `df.iloc[0, 1]` is row 0, column 1.',
      'Both accept slices and lists: `df.loc["A2":"B1", "units"]` or `df.iloc[:2, [0, 2]]`.',
    ],
    syntax: py`
df["col"]            # one column
df[["a", "b"]]       # several columns
df.loc[row_label, col_label]
df.iloc[row_pos, col_pos]
`,
    table: {
      head: ['', 'loc', 'iloc'],
      rows: [
        ['Selects by', 'Label (name)', 'Position (0, 1, 2 …)'],
        ['Slice end', 'Included', 'Excluded'],
        ['Example', 'df.loc["B1", "price"]', 'df.iloc[2, 2]'],
      ],
    },
    code: py`
import pandas as pd

df = pd.DataFrame({
    "product": ["Tea", "Coffee", "Cake", "Juice"],
    "units": [12, 7, 4, 9],
    "price": [2.5, 3.0, 4.5, 2.0],
}, index=["A1", "A2", "B1", "B2"])

print(df["product"].tolist())
print(df[["product", "price"]])
print(df.loc["B1"])
print(df.iloc[0, 1])
print(df.loc["A2":"B1", "units"].tolist())
`,
    expected: py`
['Tea', 'Coffee', 'Cake', 'Juice']
   product  price
A1     Tea    2.5
A2  Coffee    3.0
B1    Cake    4.5
B2   Juice    2.0
product    Cake
units         4
price       4.5
Name: B1, dtype: object
12
[7, 4]
`,
    realWorld: 'A hotel booking table is indexed by room number. Reception reads one room with `bookings.loc[214]`, while a report takes the 10 most recent rows with `bookings.iloc[-10:]`.',
    challenge: {
      task: 'From `df`, set `price_b2` to the price of row "B2" using loc, and `first_two` to the first two rows using iloc.',
      starter: py`
import pandas as pd

df = pd.DataFrame({
    "product": ["Tea", "Coffee", "Cake", "Juice"],
    "price": [2.5, 3.0, 4.5, 2.0],
}, index=["A1", "A2", "B1", "B2"])
price_b2 = None
first_two = None
`,
      hint: 'price_b2 = df.loc["B2", "price"] and first_two = df.iloc[:2]',
      solution: py`
import pandas as pd

df = pd.DataFrame({
    "product": ["Tea", "Coffee", "Cake", "Juice"],
    "price": [2.5, 3.0, 4.5, 2.0],
}, index=["A1", "A2", "B1", "B2"])
price_b2 = df.loc["B2", "price"]
first_two = df.iloc[:2]
`,
      test: py`
import pandas as pd
assert price_b2 == 2.0, "price_b2 should be 2.0: df.loc[\"B2\", \"price\"]"
assert isinstance(first_two, pd.DataFrame) and first_two.index.tolist() == ["A1", "A2"], "first_two should be rows A1 and A2: df.iloc[:2]"
`,
    },
    quiz: [
      { q: 'Which selects by label?', options: ['iloc', 'loc', 'both', 'neither'], answer: 1, why: 'loc uses labels; iloc uses integer positions.' },
      { q: 'df[["a", "b"]] returns…', options: ['A Series', 'A DataFrame with columns a and b', 'Two lists', 'An error'], answer: 1, why: 'A list of names in the brackets gives a smaller DataFrame.' },
      { q: 'df.iloc[0, 1] is…', options: ['Row 1, column 0', 'Row 0, column 1', 'The row labelled 0', 'Column 0'], answer: 1, why: 'iloc takes [row position, column position].' },
      { q: 'Does df.loc["A2":"B1"] include row B1?', options: ['Yes', 'No', 'Only if sorted', 'It raises an error'], answer: 0, why: 'loc slices include the end label.' },
      { q: 'Does df.iloc[0:2] include position 2?', options: ['Yes', 'No', 'Only for labels', 'Sometimes'], answer: 1, why: 'iloc slices stop before the end, like Python lists.' },
    ],
    faq: [
      { q: 'What is the difference between loc and iloc in pandas?', a: 'loc selects rows and columns by their labels and includes the end of a slice. iloc selects by integer position and excludes the end of a slice, like normal Python indexing.' },
      { q: 'Why do I get a SettingWithCopyWarning in pandas?', a: 'You probably changed a value on a selection made in two steps, such as df[df.x > 1]["y"] = 0, which may change a temporary copy. Do it in one step with df.loc[df.x > 1, "y"] = 0.' },
    ],
    docs: [{ label: 'Indexing and selecting data', href: `${PD}/user_guide/indexing.html` }],
  },
  {
    slug: 'filtering-rows',
    title: 'Filtering rows',
    seoTitle: 'pandas Filter Rows by Condition',
    description: 'Keep only the rows you need: filter a pandas DataFrame with a condition, combine conditions with & and |, match a list with isin and write it with query().',
    answer: 'You filter a DataFrame by putting a condition in square brackets: `orders[orders["total"] > 400]` keeps only the rows where it is True. Combine conditions with `&` and `|`, each in brackets, use `.isin([...])` to match a list of values, and `df.query("total < 350")` when you prefer to write the rule as text. It is the same boolean mask idea as in NumPy, applied to whole rows.',
    learn: ['Filter rows with one condition', 'Combine conditions with & and |', 'Match a list with isin, or use query'],
    story: 'Sales asks: "Which orders over 400 do we have, and which Leeds customers spent more than 200?" Each question is one filter.',
    eli10: 'Filtering is a sieve. You pour all the rows in, and only the ones that match your rule stay in the sieve.',
    tip: 'Use `&` and `|` with brackets: `(df.a > 1) & (df.b == "x")`. Writing `and` raises "The truth value of a Series is ambiguous".',
    why: 'Most business questions are filters: this region, this month, orders above a limit. pandas makes each one a single line.',
    explain: [
      '`orders["total"] > 400` is a True/False Series, one value per row. Putting it in `orders[...]` keeps the True rows.',
      'The kept rows keep their original index labels, which is why you see 0, 2, 4 in the output. `.reset_index(drop=True)` renumbers them.',
      '`df["city"].isin(["Oslo", "Pune"])` is True when the city is any of the listed values.',
      '`df.query("total < 350 and city == \'Leeds\'")` writes the same filter as a string, which can be easier to read.',
    ],
    syntax: py`
df[df["col"] > 10]
df[(df["a"] > 1) & (df["b"] == "x")]
df[df["col"].isin(["x", "y"])]
df.query("col < 10")
`,
    code: py`
import pandas as pd

orders = pd.DataFrame({
    "customer": ["Asha", "Ben", "Chen", "Dina", "Eli"],
    "city": ["Pune", "Leeds", "Pune", "Oslo", "Leeds"],
    "total": [450, 120, 980, 300, 760],
})
print(orders[orders["total"] > 400])
print(orders[(orders["city"] == "Leeds") & (orders["total"] > 200)])
print(orders[orders["city"].isin(["Oslo", "Pune"])]["customer"].tolist())
print(orders.query("total < 350").shape[0])
`,
    expected: py`
  customer   city  total
0     Asha   Pune    450
2     Chen   Pune    980
4      Eli  Leeds    760
  customer   city  total
4      Eli  Leeds    760
['Asha', 'Chen', 'Dina']
2
`,
    realWorld: 'An online shop sends a "your cart is waiting" email only to `carts[(carts["items"] > 0) & (carts["hours_idle"] > 24)]`, the shoppers who left something behind a day ago.',
    challenge: {
      task: 'Set `cheap_tea` to the rows of `menu` where the type is "tea" and the price is under 3.',
      starter: py`
import pandas as pd

menu = pd.DataFrame({
    "item": ["Masala chai", "Green tea", "Latte", "Earl Grey", "Mocha"],
    "type": ["tea", "tea", "coffee", "tea", "coffee"],
    "price": [2.5, 3.2, 3.5, 2.8, 4.0],
})
cheap_tea = menu
`,
      hint: 'cheap_tea = menu[(menu["type"] == "tea") & (menu["price"] < 3)]',
      solution: py`
import pandas as pd

menu = pd.DataFrame({
    "item": ["Masala chai", "Green tea", "Latte", "Earl Grey", "Mocha"],
    "type": ["tea", "tea", "coffee", "tea", "coffee"],
    "price": [2.5, 3.2, 3.5, 2.8, 4.0],
})
cheap_tea = menu[(menu["type"] == "tea") & (menu["price"] < 3)]
print(cheap_tea)
`,
      test: py`
assert cheap_tea["item"].tolist() == ["Masala chai", "Earl Grey"], "Expected Masala chai and Earl Grey: type is tea AND price < 3"
`,
    },
    quiz: [
      { q: 'What does df[df["age"] > 30] return?', options: ['True/False values', 'Rows where age is over 30', 'The age column', 'The count'], answer: 1, why: 'A boolean Series inside the brackets keeps the matching rows.' },
      { q: 'Which means "city is Leeds AND total over 200"?', options: ['df.city == "Leeds" and df.total > 200', '(df.city == "Leeds") & (df.total > 200)', 'df.city == "Leeds" & df.total > 200', 'df.and(city, total)'], answer: 1, why: 'Use & with brackets around each condition.' },
      { q: 'Which keeps rows where city is Oslo or Pune?', options: ['df[df.city == ["Oslo", "Pune"]]', 'df[df.city.isin(["Oslo", "Pune"])]', 'df[df.city in ["Oslo", "Pune"]]', 'df.isin("Oslo", "Pune")'], answer: 1, why: 'isin checks each value against the list.' },
      { q: 'After filtering, why is the index 0, 2, 4?', options: ['A bug', 'Rows keep their original labels', 'pandas sorts it', 'It is random'], answer: 1, why: 'Filtering keeps labels. Use reset_index(drop=True) to renumber.' },
      { q: 'df.query("total < 350") is the same as…', options: ['df[df["total"] < 350]', 'df["total"] < 350', 'df.loc[350]', 'df.total.min()'], answer: 0, why: 'query is the same filter written as a string.' },
    ],
    faq: [
      { q: 'How do I filter a pandas DataFrame by multiple conditions?', a: 'Wrap each condition in brackets and join them with & for and, | for or, and ~ for not, for example df[(df.city == "Leeds") & (df.total > 200)].' },
      { q: 'What does "The truth value of a Series is ambiguous" mean?', a: 'You used and, or or if with a whole column. Python needs one True or False, but a column has many. Use & and | between bracketed conditions, or .any() and .all() when you really want one answer.' },
    ],
    docs: [{ label: 'Boolean indexing', href: `${PD}/user_guide/indexing.html#boolean-indexing` }],
  },
];
