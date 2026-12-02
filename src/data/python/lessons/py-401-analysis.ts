/** PY-401 module 6: Analysis end to end. Checked by scripts/check-python-lessons.mjs (needs pandas). */
import { py, type Lesson } from './types';

const PD = 'https://pandas.pydata.org/docs';

/** One small but realistic export, shared by the lab example and its challenge. */
const SALES_CSV = `date,region,product,units,unit_price
2026-01-05,North,Tea,30,2.5
2026-01-12,South,Coffee,22,3.0
2026-01-19,East,Cake,8,4.5
2026-01-26,North,Coffee,25,3.0
2026-02-02,South,Tea,40,2.5
2026-02-09,East,Coffee,18,3.0
2026-02-16,North,Cake,12,4.5
2026-02-23,West,Tea,15,2.5
2026-03-02,North,Tea,35,2.5
2026-03-09,South,Cake,20,4.5
2026-03-16,East,Tea,28,2.5
2026-03-23,West,Coffee,30,3.0
2026-03-30,North,Coffee,33,3.0`;

export const ANALYSIS_LESSONS: Lesson[] = [
  {
    slug: 'exploratory-analysis-checklist',
    title: 'Exploratory analysis checklist',
    seoTitle: 'pandas EDA: First-Look Checklist',
    description: 'A repeatable first-hour checklist for any new dataset: shape, types, missing values, duplicates, describe, value_counts and one question at a time.',
    answer: 'Exploratory data analysis (EDA) is the first look at a new dataset to learn what it holds and what is wrong with it before you trust any answer. A repeatable checklist covers size (`shape`), types (`dtypes`), gaps (`isna().sum()`), repeats (`duplicated().sum()`), ranges (`describe()`) and categories (`value_counts()`). Only then do you start answering the business question.',
    learn: ['Run the same first checks on every dataset', 'Read describe() and value_counts()', 'Turn findings into cleaning steps'],
    story: 'An analyst reported that the average order was 4,000. It was 40. One row had a price typed in pence instead of pounds. Five minutes of checks would have caught it.',
    eli10: 'Before you cook, you check the fridge: what is there, what has gone off, what is missing. EDA is checking the data fridge before you start cooking the answer.',
    tip: 'Write your checks as a function, `def first_look(df):`, and run it on every new file. A checklist you do not have to remember is a checklist you actually run.',
    why: 'Every wrong result in data work traces back to data nobody looked at. EDA is cheap, and it protects every chart and number that comes after.',
    explain: [
      '**Size and types**: `df.shape` and `df.dtypes`. Numbers stored as text and dates stored as text show up here.',
      '**Gaps and repeats**: `df.isna().sum()` and `df.duplicated().sum()`. Each one becomes a cleaning step from module 3.',
      '**Ranges**: `df.describe()` gives count, mean, min, max and quartiles per number column. A min of -5 units or a max 100 times the median is a red flag.',
      '**Categories**: `df["region"].value_counts()` shows each category and how often it appears, which reveals typos like "north" and "North".',
    ],
    syntax: py`
df.shape; df.dtypes
df.isna().sum(); df.duplicated().sum()
df.describe()
df["col"].value_counts()
`,
    code: py`
import io
import pandas as pd

csv_text = """order_id,region,units,price
1,North,3,2.5
2,north,2,2.5
3,South,,3.0
4,East,5,250
4,East,5,250
5,South,4,3.0
"""
df = pd.read_csv(io.StringIO(csv_text))
print(df.shape)
print(df.isna().sum().to_dict())
print("duplicates:", df.duplicated().sum())
print(df["region"].value_counts().to_dict())
print(df["price"].describe()[["min", "50%", "max"]].to_dict())
`,
    expected: py`
(6, 4)
{'order_id': 0, 'region': 0, 'units': 1, 'price': 0}
duplicates: 1
{'South': 2, 'East': 2, 'North': 1, 'north': 1}
{'min': 2.5, '50%': 3.0, 'max': 250.0}
`,
    realWorld: 'A bank\'s data team runs the same EDA notebook on every new data feed before it reaches the risk models. It once caught a feed where every amount was suddenly 100 times larger: a change from pounds to pence.',
    challenge: {
      task: 'Write `first_look(df)` that returns a dictionary with "rows" (row count), "missing" (total missing cells) and "duplicates" (number of duplicate rows).',
      starter: py`
import numpy as np
import pandas as pd

def first_look(df):
    return {}

data = pd.DataFrame({"a": [1, 1, np.nan, 4], "b": ["x", "x", "y", None]})
print(first_look(data))
`,
      hint: 'return {"rows": len(df), "missing": int(df.isna().sum().sum()), "duplicates": int(df.duplicated().sum())}',
      solution: py`
import numpy as np
import pandas as pd

def first_look(df):
    return {
        "rows": len(df),
        "missing": int(df.isna().sum().sum()),
        "duplicates": int(df.duplicated().sum()),
    }

data = pd.DataFrame({"a": [1, 1, np.nan, 4], "b": ["x", "x", "y", None]})
print(first_look(data))
`,
      test: py`
import numpy as np
import pandas as pd
assert first_look(data) == {"rows": 4, "missing": 2, "duplicates": 1}, "For data expect rows 4, missing 2, duplicates 1"
other = pd.DataFrame({"k": [1, 2, 2, 2, np.nan]})
assert first_look(other) == {"rows": 5, "missing": 1, "duplicates": 2}, "first_look must work on any DataFrame, not just data"
`,
    },
    quiz: [
      { q: 'What is exploratory data analysis for?', options: ['Making final charts', 'Learning what the data holds and what is wrong before trusting answers', 'Deleting data', 'Training models'], answer: 1, why: 'EDA comes first and protects every later step.' },
      { q: 'Which shows min, max and mean of number columns?', options: ['df.info()', 'df.describe()', 'df.head()', 'df.shape'], answer: 1, why: 'describe summarises numeric columns.' },
      { q: 'value_counts shows "North": 40 and "north": 3. What does that reveal?', options: ['Two regions', 'A text-cleaning problem', 'Missing values', 'Duplicates'], answer: 1, why: 'The same region is written two ways.' },
      { q: 'The max price is 100 times the median. What do you do?', options: ['Ignore it', 'Investigate the row before using the data', 'Delete the column', 'Use the mean'], answer: 1, why: 'Extreme values are often entry errors, such as pence typed as pounds.' },
      { q: 'Why wrap your checks in a function?', options: ['Functions are faster', 'So the same checklist runs on every new file', 'pandas requires it', 'To hide errors'], answer: 1, why: 'A reusable checklist actually gets run.' },
    ],
    faq: [
      { q: 'What are the first steps of exploratory data analysis in Python?', a: 'Load the data, then check shape, dtypes, missing values with isna().sum(), duplicates with duplicated().sum(), number ranges with describe() and categories with value_counts(). Fix what you find before analysing.' },
      { q: 'What is the difference between df.info() and df.describe()?', a: 'info lists every column with its type and count of non-missing values. describe gives statistics such as mean, min, max and quartiles for the number columns.' },
    ],
    docs: [{ label: 'pandas.DataFrame.describe', href: `${PD}/reference/api/pandas.DataFrame.describe.html` }],
  },
  {
    slug: 'sales-analysis-lab',
    title: 'Lab: Sales analysis',
    seoTitle: 'Sales Analysis with pandas: Full Lab',
    description: 'Put PY-401 together: load a sales CSV, add a revenue column, then find the best month, region and product with groupby and chart the trend. A full lab.',
    answer: 'A sales analysis loads the raw export, adds the numbers you need (revenue = units × price), and answers each business question with one groupby: revenue by month, by region and by product. `idxmax()` names the winner of each, and a line chart shows the trend for the slide. This lab combines every module of PY-401 in about 20 lines.',
    learn: ['Load and prepare a real-looking export', 'Answer three questions with groupby and idxmax', 'Present the trend as a chart'],
    story: 'It is the first Monday of April. The owner of a small café chain wants three answers before lunch: best month, best region, best product. You have a CSV export and the skills from this course.',
    eli10: 'You have a big pile of receipts. You add up money per month, per shop and per item, then point at the biggest pile in each. That is the whole analysis.',
    tip: 'Answer the question that was asked, then add one surprise you found. "Tea sold most units, but Coffee made the most money" is the kind of line people remember.',
    why: 'Employers hire analysts to turn exports into decisions. This end-to-end flow is the exact work of a junior data analyst, and it makes a strong first portfolio project.',
    explain: [
      '**Load and fix types**: `read_csv(..., parse_dates=["date"])`, so dates group by month.',
      '**Add measures**: `df["revenue"] = df["units"] * df["unit_price"]` is vectorised maths from module 1.',
      '**Answer with groupby**: `df.groupby(df["date"].dt.to_period("M"))["revenue"].sum()` gives revenue per month. `idxmax()` returns the label of the biggest value.',
      '**Present**: plot the monthly series as a line with a title that states the finding. Save your notebook and the chart to a GitHub repo as a portfolio piece.',
    ],
    syntax: py`
df["revenue"] = df["units"] * df["unit_price"]
monthly = df.groupby(df["date"].dt.to_period("M"))["revenue"].sum()
monthly.idxmax()
`,
    code: `import io
import pandas as pd

csv_text = """${SALES_CSV}
"""
df = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"])
df["revenue"] = df["units"] * df["unit_price"]

monthly = df.groupby(df["date"].dt.to_period("M"))["revenue"].sum()
by_region = df.groupby("region")["revenue"].sum().sort_values(ascending=False)
by_product = df.groupby("product")["revenue"].sum().sort_values(ascending=False)

print(monthly)
print("Best month:", monthly.idxmax())
print("Best region:", by_region.idxmax(), by_region.max())
print("Best product:", by_product.idxmax(), by_product.max())

ax = monthly.plot(marker="o", figsize=(6, 3), title="March was the best month by far")
ax.set_ylabel("Revenue")`,
    expected: py`
date
2026-01    252.0
2026-02    245.5
2026-03    436.5
Freq: M, Name: revenue, dtype: float64
Best month: 2026-03
Best region: North 390.5
Best product: Coffee 384.0
`,
    realWorld: 'This is the weekly job of a retail analyst: the same groupbys on a fresh export every Monday, often turned into a scheduled script (PY-310 Automation) or a dashboard (PY-410).',
    challenge: {
      task: 'Using the same data, set `units_by_product` to total units per product, and `top_units` to the product that sold the most units. Is it the same as the top revenue product?',
      starter: `import io
import pandas as pd

csv_text = """${SALES_CSV}
"""
df = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"])
units_by_product = None
top_units = None`,
      hint: 'units_by_product = df.groupby("product")["units"].sum(); top_units = units_by_product.idxmax()',
      solution: `import io
import pandas as pd

csv_text = """${SALES_CSV}
"""
df = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"])
units_by_product = df.groupby("product")["units"].sum()
top_units = units_by_product.idxmax()
print(units_by_product)
print("Most units:", top_units)`,
      test: py`
assert units_by_product is not None and units_by_product.to_dict() == {"Cake": 40, "Coffee": 128, "Tea": 148}, "Total units per product: df.groupby(\"product\")[\"units\"].sum()"
assert top_units == "Tea", "Tea sold the most units: units_by_product.idxmax()"
`,
    },
    quiz: [
      { q: 'How do you add a revenue column?', options: ['df.revenue()', 'df["revenue"] = df["units"] * df["unit_price"]', 'df.add("revenue")', 'df.apply(revenue)'], answer: 1, why: 'Vectorised maths creates the column in one line.' },
      { q: 'What does idxmax() return on a Series?', options: ['The largest value', 'The label of the largest value', 'The position 0', 'A chart'], answer: 1, why: 'idxmax names the winner, such as the best region.' },
      { q: 'Why parse_dates when loading?', options: ['Smaller file', 'So dates can be grouped by month', 'It sorts the file', 'It is required'], answer: 1, why: 'Only real dates support .dt.to_period("M").' },
      { q: 'Which chart suits revenue per month?', options: ['Pie', 'Line', 'Histogram', 'Scatter'], answer: 1, why: 'Change over time is a line chart.' },
      { q: 'Top product by units and by revenue can differ because…', options: ['A pandas bug', 'Products have different prices', 'Units are text', 'Of rounding'], answer: 1, why: 'Revenue is units × price, so a pricier product can earn more from fewer units.' },
    ],
    faq: [
      { q: 'How do I group sales by month in pandas?', a: 'Make sure the date column is a datetime (parse_dates or pd.to_datetime), then group by df["date"].dt.to_period("M"), or use df.resample("MS", on="date") for a time-series result.' },
      { q: 'Is a sales analysis a good data analyst portfolio project?', a: 'Yes, if it starts from a raw file, shows the cleaning steps, answers clear business questions and ends with one or two charts and a written conclusion. Put it in a GitHub repository with a short README.' },
    ],
    docs: [
      { label: 'Time series: periods', href: `${PD}/user_guide/timeseries.html#time-span-representation` },
      { label: 'pandas.Series.idxmax', href: `${PD}/reference/api/pandas.Series.idxmax.html` },
    ],
  },
];
