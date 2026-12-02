/** PY-401 module 4: Summarising and joining. Checked by scripts/check-python-lessons.mjs (needs pandas, see that script). */
import { py, type Lesson } from './types';

const PD = 'https://pandas.pydata.org/docs';

export const SUMMARISE_LESSONS: Lesson[] = [
  {
    slug: 'groupby',
    title: 'groupby: totals per group',
    seoTitle: 'pandas groupby: Totals per Group',
    description: 'Answer "how much per region?" with pandas groupby: split rows into groups, total or average each one, use agg for several results, group by two columns.',
    answer: '`groupby` splits a table into groups that share a value, runs a calculation on each group and puts the results back together. `sales.groupby("region")["revenue"].sum()` gives one total per region. Use `.agg(["sum", "mean", "count"])` for several results at once, and a list of columns to group by two things.',
    learn: ['Total a column per group', 'Get several statistics with agg', 'Group by two columns'],
    story: 'The sales director asks one question every Monday: "How much did each region make?" Six rows today, sixty thousand next year. The answer is the same single line.',
    eli10: 'Tip a bag of sweets on the table and sort them into piles by colour. Then count each pile. groupby is the sorting into piles, sum or count is what you do with each pile.',
    tip: 'The groups become the index of the result. Add `.reset_index()` to turn them back into a normal column before you save, merge or plot.',
    why: 'Most business questions are "per something": revenue per region, orders per customer, average score per class. groupby answers all of them.',
    explain: [
      'Read `df.groupby("region")["revenue"].sum()` as: split by region, take the revenue column, add up each group.',
      'Any aggregation works after groupby: `sum`, `mean`, `count`, `min`, `max`, `median`, `nunique`.',
      '`.agg(["sum", "mean", "count"])` returns one column per statistic. Named aggregation, `.agg(total=("revenue", "sum"))`, lets you name the result columns.',
      '`groupby(["region", "product"])` makes one group per combination. `.reset_index()` turns the result back into a flat table.',
    ],
    syntax: py`
df.groupby("key")["col"].sum()
df.groupby("key")["col"].agg(["sum", "mean"])
df.groupby(["a", "b"])["col"].sum().reset_index()
`,
    code: py`
import pandas as pd

sales = pd.DataFrame({
    "region": ["North", "South", "North", "East", "South", "North"],
    "product": ["Tea", "Tea", "Cake", "Tea", "Cake", "Tea"],
    "revenue": [120, 90, 200, 60, 150, 80],
})
print(sales.groupby("region")["revenue"].sum())
print(sales.groupby("region")["revenue"].agg(["sum", "mean", "count"]).round(1))
print(sales.groupby(["region", "product"])["revenue"].sum().reset_index())
`,
    expected: py`
region
East      60
North    400
South    240
Name: revenue, dtype: int64
        sum   mean  count
region                   
East     60   60.0      1
North   400  133.3      3
South   240  120.0      2
  region product  revenue
0   East     Tea       60
1  North    Cake      200
2  North     Tea      200
3  South    Cake      150
4  South     Tea       90
`,
    realWorld: 'A ride-hailing company runs `trips.groupby("driver_id")["rating"].mean()` every night and contacts drivers whose average drops below 4.5.',
    challenge: {
      task: 'Set `per_class` to the average "score" for each "class" in `results`, as a Series indexed by class.',
      starter: py`
import pandas as pd

results = pd.DataFrame({
    "class": ["7A", "7B", "7A", "7B", "7A"],
    "score": [78, 64, 90, 70, 84],
})
per_class = results["score"].mean()
`,
      hint: 'per_class = results.groupby("class")["score"].mean()',
      solution: py`
import pandas as pd

results = pd.DataFrame({
    "class": ["7A", "7B", "7A", "7B", "7A"],
    "score": [78, 64, 90, 70, 84],
})
per_class = results.groupby("class")["score"].mean()
print(per_class)
`,
      test: py`
import pandas as pd
assert isinstance(per_class, pd.Series), "per_class should be a Series: results.groupby(\"class\")[\"score\"].mean()"
assert per_class.to_dict() == {"7A": 84.0, "7B": 67.0}, "Expected 7A: 84.0 and 7B: 67.0"
`,
    },
    quiz: [
      { q: 'What does df.groupby("city")["sales"].sum() return?', options: ['One total for the whole table', 'One total per city', 'The number of cities', 'The sales column sorted'], answer: 1, why: 'groupby makes one group per city and sums each.' },
      { q: 'Which counts rows in each group?', options: ['.sum()', '.count()', '.mean()', '.max()'], answer: 1, why: 'count gives the number of non-missing values per group.' },
      { q: 'What becomes the index of a groupby result?', options: ['0, 1, 2', 'The group values', 'The first column', 'Nothing'], answer: 1, why: 'Group keys become the index; reset_index turns them back into a column.' },
      { q: 'How do you get sum and mean together?', options: ['.sum().mean()', '.agg(["sum", "mean"])', '.both()', '.describe("sum")'], answer: 1, why: 'agg takes a list of statistics.' },
      { q: 'groupby(["region", "product"]) makes groups for…', options: ['Each region only', 'Each product only', 'Each region and product combination', 'The whole table'], answer: 2, why: 'A list of keys groups by every combination.' },
    ],
    faq: [
      { q: 'How do I get a DataFrame instead of a Series from pandas groupby?', a: 'Add .reset_index() to the result, or pass as_index=False to groupby. Both give you a flat table with the group values as a normal column.' },
      { q: 'What is the difference between count and size in pandas groupby?', a: 'count gives the number of non-missing values in each column per group. size gives the number of rows per group, including rows with missing values.' },
    ],
    docs: [{ label: 'Group by: split-apply-combine', href: `${PD}/user_guide/groupby.html` }],
  },
  {
    slug: 'pivot-tables',
    title: 'Pivot tables',
    seoTitle: 'pandas pivot_table: Pivot Tables in Python',
    description: 'Build an Excel-style pivot table in pandas: regions as rows, months as columns and revenue totals in the cells, with pivot_table and crosstab. Live code.',
    answer: 'A pivot table turns long data into a grid: one row per value of one column, one column per value of another, and a summary in each cell. `df.pivot_table(index="region", columns="month", values="revenue", aggfunc="sum")` gives revenue per region per month. `pd.crosstab(a, b)` is the shortcut for counting how often each pair appears.',
    learn: ['Build a pivot table with pivot_table', 'Fill empty cells with fill_value', 'Count pairs with crosstab'],
    story: 'Your manager loves the Excel pivot table on the monthly report. Rebuilding it by hand each month takes an hour. pandas builds the same grid in one call.',
    eli10: 'Imagine a sticker chart with friends down the side and days across the top. Each square shows how many stickers that friend got that day. That grid is a pivot table.',
    tip: 'Months sort alphabetically (Feb before Jan). Pick the order you want with `table[["Jan", "Feb", "Mar"]]`, or convert months to real dates first.',
    why: 'Grids are how people read summaries: in reports, slides and dashboards. pivot_table is groupby by two keys, laid out the way managers expect.',
    explain: [
      '`index` picks the rows, `columns` picks the columns, `values` is the number to summarise and `aggfunc` is how (sum, mean, count).',
      'Combinations with no data are NaN. `fill_value=0` shows 0 instead.',
      '`margins=True` adds an "All" row and column with the totals.',
      '`pd.crosstab(df["region"], df["month"])` counts how many rows have each pair, which is handy for "how many orders" questions.',
    ],
    syntax: py`
df.pivot_table(index="rows", columns="cols", values="num",
               aggfunc="sum", fill_value=0)
pd.crosstab(df["a"], df["b"])
`,
    code: py`
import pandas as pd

sales = pd.DataFrame({
    "month": ["Jan", "Jan", "Feb", "Feb", "Feb", "Mar"],
    "region": ["North", "South", "North", "South", "North", "South"],
    "revenue": [120, 90, 200, 150, 80, 60],
})
table = sales.pivot_table(index="region", columns="month", values="revenue",
                          aggfunc="sum", fill_value=0)
print(table[["Jan", "Feb", "Mar"]])
print(pd.crosstab(sales["region"], sales["month"])[["Jan", "Feb", "Mar"]])
`,
    expected: py`
month   Jan  Feb  Mar
region               
North   120  280    0
South    90  150   60
month   Jan  Feb  Mar
region               
North     1    2    0
South     1    1    1
`,
    realWorld: 'A school builds `marks.pivot_table(index="student", columns="subject", values="score")` so each teacher sees the whole class on one screen, one student per row.',
    challenge: {
      task: 'Set `grid` to a pivot table of `visits` with "page" as rows, "day" as columns and the sum of "views" in each cell, with 0 for empty cells.',
      starter: py`
import pandas as pd

visits = pd.DataFrame({
    "day": ["Mon", "Mon", "Tue", "Tue", "Wed"],
    "page": ["home", "blog", "home", "home", "blog"],
    "views": [100, 40, 80, 30, 55],
})
grid = visits
`,
      hint: 'grid = visits.pivot_table(index="page", columns="day", values="views", aggfunc="sum", fill_value=0)',
      solution: py`
import pandas as pd

visits = pd.DataFrame({
    "day": ["Mon", "Mon", "Tue", "Tue", "Wed"],
    "page": ["home", "blog", "home", "home", "blog"],
    "views": [100, 40, 80, 30, 55],
})
grid = visits.pivot_table(index="page", columns="day", values="views", aggfunc="sum", fill_value=0)
print(grid)
`,
      test: py`
assert sorted(grid.index) == ["blog", "home"], "Rows should be the pages: index=\"page\""
assert sorted(grid.columns) == ["Mon", "Tue", "Wed"], "Columns should be the days: columns=\"day\""
assert grid.loc["home", "Tue"] == 110 and grid.loc["blog", "Mon"] == 40, "Cells should be the sum of views: aggfunc=\"sum\""
assert grid.loc["home", "Wed"] == 0, "Empty cells should be 0: fill_value=0"
`,
    },
    quiz: [
      { q: 'In pivot_table, what does index= choose?', options: ['The columns', 'The rows', 'The values', 'The sort order'], answer: 1, why: 'index sets the row labels.' },
      { q: 'Which argument shows 0 instead of NaN?', options: ['dropna=0', 'fill_value=0', 'margins=0', 'na=0'], answer: 1, why: 'fill_value replaces empty cells.' },
      { q: 'What does margins=True add?', options: ['Wider columns', 'Total row and column', 'Colours', 'Percentages'], answer: 1, why: 'margins adds "All" totals.' },
      { q: 'pd.crosstab(a, b) by default shows…', options: ['Sums', 'Counts of each pair', 'Averages', 'Missing values'], answer: 1, why: 'crosstab counts how often each combination occurs.' },
      { q: 'A pivot table is like groupby by…', options: ['One key', 'Two keys, laid out as a grid', 'No keys', 'The index'], answer: 1, why: 'Rows and columns are the two grouping keys.' },
    ],
    faq: [
      { q: 'What is the difference between pivot and pivot_table in pandas?', a: 'pivot only reshapes and fails if a row and column pair appears twice. pivot_table also summarises duplicates with aggfunc, so it works on raw transaction data.' },
      { q: 'How do I flatten a pandas pivot table?', a: 'Call .reset_index() to turn the row labels into a column. If the columns have several levels, join them with table.columns = ["_".join(map(str, c)) for c in table.columns].' },
    ],
    docs: [{ label: 'Reshaping and pivot tables', href: `${PD}/user_guide/reshaping.html` }],
  },
  {
    slug: 'merge-and-join',
    title: 'merge and join',
    seoTitle: 'pandas merge: Join Two Tables (inner, left)',
    description: 'Combine two pandas tables on a shared column with merge, like a SQL JOIN or Excel VLOOKUP. Learn inner and left joins, and stack tables with concat.',
    answer: '`merge` combines two tables by matching values in a shared column, like a SQL JOIN or an Excel VLOOKUP. `orders.merge(customers, on="customer_id")` adds each customer\'s name to their orders. `how="inner"` (the default) keeps only matches, `how="left"` keeps every row of the left table, and `pd.concat` stacks tables on top of each other.',
    learn: ['Join two tables on a key column', 'Choose inner or left join', 'Stack tables with concat'],
    story: 'The orders table has customer numbers, and the customer table has names. The report needs names next to amounts. In Excel that is a VLOOKUP per row. In pandas it is one merge.',
    eli10: 'Two lists: one says "ticket 10 ordered pizza", the other says "ticket 10 is Asha". Match the ticket numbers and you know Asha ordered pizza.',
    tip: 'After a merge, check the row count. If it grew, the key repeats on both sides. `validate="many_to_one"` makes pandas raise an error instead of silently duplicating rows.',
    why: 'Data lives in separate tables: orders, customers, products. Almost every real analysis joins two or more of them.',
    explain: [
      '`left.merge(right, on="key")` matches rows where the key is equal. Use `left_on` and `right_on` when the names differ.',
      '`how="inner"` keeps only keys found in both tables. `how="left"` keeps every left row and fills NaN where the right table has no match. `"right"` and `"outer"` also exist.',
      'An order for customer 30 disappears in an inner join because customer 30 is not in the customer table. A left join keeps it with NaN for the name.',
      '`pd.concat([a, b], ignore_index=True)` stacks tables with the same columns, such as January and February exports.',
    ],
    syntax: py`
left.merge(right, on="key")
left.merge(right, on="key", how="left")
pd.concat([a, b], ignore_index=True)
`,
    table: {
      head: ['how=', 'Keeps', 'Like in SQL'],
      rows: [
        ['"inner"', 'Only keys in both tables', 'INNER JOIN'],
        ['"left"', 'Every left row, NaN where no match', 'LEFT JOIN'],
        ['"outer"', 'Every row from both', 'FULL OUTER JOIN'],
      ],
    },
    code: py`
import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4],
    "customer_id": [10, 20, 10, 30],
    "amount": [250, 90, 120, 400],
})
customers = pd.DataFrame({
    "customer_id": [10, 20, 40],
    "name": ["Asha", "Ben", "Dina"],
})
print(orders.merge(customers, on="customer_id"))
print(orders.merge(customers, on="customer_id", how="left"))
`,
    expected: py`
   order_id  customer_id  amount  name
0         1           10     250  Asha
1         2           20      90   Ben
2         3           10     120  Asha
   order_id  customer_id  amount  name
0         1           10     250  Asha
1         2           20      90   Ben
2         3           10     120  Asha
3         4           30     400   NaN
`,
    realWorld: 'An online shop merges the orders table with the products table on product_id to get each order\'s category, then groups by category for the weekly report.',
    challenge: {
      task: 'Set `report` to `scores` merged with `students` on "student_id", keeping every score row even when the student is unknown.',
      starter: py`
import pandas as pd

scores = pd.DataFrame({"student_id": [1, 2, 3], "score": [88, 72, 95]})
students = pd.DataFrame({"student_id": [1, 2], "name": ["Asha", "Ben"]})
report = scores
`,
      hint: 'report = scores.merge(students, on="student_id", how="left")',
      solution: py`
import pandas as pd

scores = pd.DataFrame({"student_id": [1, 2, 3], "score": [88, 72, 95]})
students = pd.DataFrame({"student_id": [1, 2], "name": ["Asha", "Ben"]})
report = scores.merge(students, on="student_id", how="left")
print(report)
`,
      test: py`
assert "name" in report.columns, "Merge in the students table to get the name column"
assert len(report) == 3, "Keep all 3 score rows: how=\"left\""
assert report["name"].iloc[:2].tolist() == ["Asha", "Ben"] and report["name"].isna().iloc[2], "Student 3 has no name, so it should be NaN"
`,
    },
    quiz: [
      { q: 'What does merge do?', options: ['Stacks tables', 'Combines tables by matching a key column', 'Sorts a table', 'Deletes duplicates'], answer: 1, why: 'merge matches rows on equal key values.' },
      { q: 'Which keeps every row of the left table?', options: ['how="inner"', 'how="left"', 'how="right"', 'how="cross"'], answer: 1, why: 'A left join keeps all left rows.' },
      { q: 'An order has a customer_id that is not in customers. With the default merge it…', options: ['Is kept with NaN', 'Is dropped', 'Raises an error', 'Gets a random name'], answer: 1, why: 'The default is inner, which keeps only matches.' },
      { q: 'Which stacks January and February tables?', options: ['merge', 'pd.concat', 'join("stack")', 'append_rows'], answer: 1, why: 'concat puts tables one after another.' },
      { q: 'After a merge you have more rows than before. Likely cause?', options: ['A bug in pandas', 'The key repeats in the right table', 'how="inner"', 'Missing values'], answer: 1, why: 'Each left row matches every right row with the same key.' },
    ],
    faq: [
      { q: 'What is the difference between merge and join in pandas?', a: 'merge joins on columns and is the general tool. join is a shortcut that joins on the index by default. Both can do inner, left, right and outer joins.' },
      { q: 'How do I merge on columns with different names?', a: 'Use left_on and right_on, for example orders.merge(customers, left_on="cust", right_on="customer_id"). You can drop the extra key column afterwards.' },
    ],
    docs: [{ label: 'Merge, join, concatenate and compare', href: `${PD}/user_guide/merging.html` }],
  },
  {
    slug: 'apply-and-map',
    title: 'apply and map',
    seoTitle: 'pandas apply and map Explained',
    description: 'Add columns with your own rules: map codes to names with map, label values with apply and a function, and combine columns per row with axis=1.',
    answer: '`map` replaces each value in a column using a dictionary or function, such as turning "D" into "Data". `apply` runs a function on every value of a column, or on every row with `axis=1`, for rules that built-in methods cannot express. Prefer plain vectorised maths like `df["salary"] / 12` when it works, because it is much faster.',
    learn: ['Translate codes with map', 'Label values with apply', 'Combine columns per row with axis=1'],
    story: 'HR exports teams as single letters and wants salary bands on the report: Senior from 70,000, Mid below. No pandas method does exactly that, so you write the rule once and apply it.',
    eli10: 'map is a translation card: every time you see "D", write "Data". apply is a helper who looks at each item and follows your rule, such as "if it costs more than 70, mark it Senior".',
    tip: '`map` with a dictionary turns values missing from the dictionary into NaN. Check with `.isna().sum()` after mapping, or add the missing keys.',
    why: 'Real reports need business rules: bands, categories, labels and flags. map and apply are how you add your own rules to a table.',
    explain: [
      '`df["team"].map({"D": "Data", "W": "Web"})` looks up each value in the dictionary.',
      '`df["salary"].apply(func)` calls `func` with each value. A short `lambda` is common for one-line rules.',
      '`df.apply(func, axis=1)` calls `func` with each whole row, so the function can read several columns: `row["name"]`, `row["team"]`.',
      'apply runs Python code per value, which is slow on millions of rows. Use vectorised maths, `np.where` or `pd.cut` when they fit.',
    ],
    syntax: py`
df["col"].map({"a": "Apple"})
df["col"].apply(lambda x: ...)
df.apply(lambda row: ..., axis=1)
`,
    code: py`
import pandas as pd

staff = pd.DataFrame({
    "name": ["Asha", "Ben", "Chen"],
    "team": ["D", "W", "D"],
    "salary": [72000, 58000, 81000],
})
staff["team"] = staff["team"].map({"D": "Data", "W": "Web"})
staff["band"] = staff["salary"].apply(lambda s: "Senior" if s >= 70000 else "Mid")
staff["monthly"] = (staff["salary"] / 12).round()
print(staff)
print(staff.apply(lambda row: f"{row['name']} ({row['team']})", axis=1).tolist())
`,
    expected: py`
   name  team  salary    band  monthly
0  Asha  Data   72000  Senior   6000.0
1   Ben   Web   58000     Mid   4833.0
2  Chen  Data   81000  Senior   6750.0
['Asha (Data)', 'Ben (Web)', 'Chen (Data)']
`,
    realWorld: 'A logistics team maps country codes to regions with a dictionary, then applies a function that sets "express" or "standard" from both the weight and the destination of each parcel.',
    challenge: {
      task: 'Add a column "grade" to `marks`: "Pass" when score is 50 or more, otherwise "Fail". Then map "subject" codes using `names`.',
      starter: py`
import pandas as pd

marks = pd.DataFrame({"subject": ["M", "S", "E"], "score": [72, 45, 50]})
names = {"M": "Maths", "S": "Science", "E": "English"}
`,
      hint: 'marks["grade"] = marks["score"].apply(lambda s: "Pass" if s >= 50 else "Fail"); marks["subject"] = marks["subject"].map(names)',
      solution: py`
import pandas as pd

marks = pd.DataFrame({"subject": ["M", "S", "E"], "score": [72, 45, 50]})
names = {"M": "Maths", "S": "Science", "E": "English"}
marks["grade"] = marks["score"].apply(lambda s: "Pass" if s >= 50 else "Fail")
marks["subject"] = marks["subject"].map(names)
print(marks)
`,
      test: py`
assert "grade" in marks.columns, "Add a grade column"
assert marks["grade"].tolist() == ["Pass", "Fail", "Pass"], "50 or more is Pass, so 72 Pass, 45 Fail, 50 Pass"
assert marks["subject"].tolist() == ["Maths", "Science", "English"], "Map the subject codes with marks[\"subject\"].map(names)"
`,
    },
    quiz: [
      { q: 'df["code"].map({"A": "Apple"}) turns "B" into…', options: ['"B"', 'NaN', '"Apple"', 'An error'], answer: 1, why: 'Values missing from the dictionary become NaN.' },
      { q: 'What does apply(func) do on a column?', options: ['Sorts it', 'Calls func with each value', 'Sums it', 'Drops NaN'], answer: 1, why: 'apply runs the function value by value.' },
      { q: 'How do you give a function a whole row?', options: ['axis=0', 'axis=1', 'row=True', 'map'], answer: 1, why: 'df.apply(func, axis=1) passes each row.' },
      { q: 'Which is fastest for df["salary"] / 12?', options: ['apply with lambda', 'A for loop', 'The vectorised expression', 'map'], answer: 2, why: 'Vectorised maths runs in compiled code.' },
      { q: 'When is apply the right tool?', options: ['Always', 'For rules built-in methods cannot express', 'Never', 'Only for text'], answer: 1, why: 'Use it for custom logic; prefer built-ins for speed.' },
    ],
    faq: [
      { q: 'What is the difference between map and apply in pandas?', a: 'map works on a Series and is ideal for translating values with a dictionary. apply calls a function on each value of a Series, or on each row or column of a DataFrame with axis.' },
      { q: 'Why is pandas apply slow?', a: 'apply calls your Python function once per value or row, so it loses NumPy\'s compiled speed. Vectorised operations, np.where, np.select and pd.cut do the same jobs much faster on large tables.' },
    ],
    docs: [
      { label: 'pandas.Series.map', href: `${PD}/reference/api/pandas.Series.map.html` },
      { label: 'pandas.DataFrame.apply', href: `${PD}/reference/api/pandas.DataFrame.apply.html` },
    ],
  },
];
