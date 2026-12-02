/** PY-401 module 5: Visualisation. Checked by scripts/check-python-lessons.mjs (needs pandas and matplotlib). */
import { py, type Lesson } from './types';

const MPL = 'https://matplotlib.org/stable';
const PD = 'https://pandas.pydata.org/docs';

export const VIZ_LESSONS: Lesson[] = [
  {
    slug: 'matplotlib-basics',
    title: 'matplotlib basics',
    seoTitle: 'matplotlib Basics: Your First Python Chart',
    description: 'Draw your first Python chart with matplotlib: a line chart with a title, axis labels and markers, using fig and ax. Press Run and the chart appears below.',
    answer: 'matplotlib is the standard Python library for charts. You create a figure and axes with `fig, ax = plt.subplots()`, draw on the axes with `ax.plot(x, y)` or `ax.bar(x, y)`, and label it with `ax.set_title`, `ax.set_xlabel` and `ax.set_ylabel`. pandas, seaborn and most Python chart tools draw with matplotlib underneath.',
    learn: ['Create a figure and axes', 'Draw a line and a bar chart', 'Add a title and axis labels'],
    story: 'Six months of sales in a table look flat. Put the same numbers on a line chart and the April dip jumps out before anyone reads a single number.',
    eli10: 'The figure is the sheet of paper, the axes are the box you draw the chart in, and plot is your pencil joining the dots.',
    tip: 'Always label the axes and give the chart a title that says the answer, such as "Sales dipped in April", not just "Sales".',
    why: 'People understand pictures faster than tables. A clear chart is often the whole point of an analysis.',
    explain: [
      'Import it as `import matplotlib.pyplot as plt`, the name every example uses.',
      '`fig, ax = plt.subplots()` gives you a figure (the whole image) and one axes (the chart area). You call drawing methods on `ax`.',
      '`ax.plot(x, y, marker="o")` draws a line with dots, `ax.bar(x, y)` draws bars. Both take lists, arrays or pandas columns.',
      'In this course the chart appears under the output when you press Run. On your computer, `plt.show()` opens a window and `fig.savefig("chart.png")` saves a file.',
    ],
    syntax: py`
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.plot(x, y, marker="o")
ax.set_title("..."); ax.set_xlabel("..."); ax.set_ylabel("...")
`,
    code: py`
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
sales = [120, 135, 150, 98, 160, 175]

fig, ax = plt.subplots(figsize=(6, 3))
ax.plot(months, sales, marker="o")
ax.set_title("Sales dipped in April, then recovered")
ax.set_xlabel("Month")
ax.set_ylabel("Sales (units)")

worst = months[sales.index(min(sales))]
print("Lowest month:", worst)
`,
    expected: py`
Lowest month: Apr
`,
    realWorld: 'A website team plots daily visitors every morning. When a line suddenly drops to zero, they know the tracking broke before any report is late.',
    challenge: {
      task: 'Draw a bar chart of `visits` per `day` on axes `ax`, with the title "Visits per day".',
      starter: py`
import matplotlib.pyplot as plt

day = ["Mon", "Tue", "Wed", "Thu", "Fri"]
visits = [320, 280, 410, 390, 450]
fig, ax = plt.subplots()
`,
      hint: 'ax.bar(day, visits) then ax.set_title("Visits per day")',
      solution: py`
import matplotlib.pyplot as plt

day = ["Mon", "Tue", "Wed", "Thu", "Fri"]
visits = [320, 280, 410, 390, 450]
fig, ax = plt.subplots()
ax.bar(day, visits)
ax.set_title("Visits per day")
`,
      test: py`
assert len(ax.patches) == 5, "Draw one bar per day: ax.bar(day, visits)"
assert [round(p.get_height()) for p in ax.patches] == [320, 280, 410, 390, 450], "Bar heights should be the visits"
assert ax.get_title() == "Visits per day", "Set the title: ax.set_title(\"Visits per day\")"
`,
    },
    quiz: [
      { q: 'How is pyplot usually imported?', options: ['import matplotlib as plt', 'import matplotlib.pyplot as plt', 'import plot', 'from matplotlib import chart'], answer: 1, why: 'plt is the shared convention.' },
      { q: 'What does plt.subplots() return?', options: ['A list', 'A figure and an axes', 'A chart image', 'Nothing'], answer: 1, why: 'fig is the image, ax is the chart area you draw on.' },
      { q: 'Which draws bars?', options: ['ax.plot', 'ax.bar', 'ax.line', 'ax.hist'], answer: 1, why: 'bar draws one bar per category.' },
      { q: 'Which saves the chart as a file?', options: ['fig.savefig("c.png")', 'plt.file("c.png")', 'ax.save()', 'plt.export()'], answer: 0, why: 'savefig writes the figure to an image file.' },
      { q: 'What makes a good chart title?', options: ['The file name', 'The answer the chart shows', 'Empty', 'The date'], answer: 1, why: 'A title that states the finding saves the reader time.' },
    ],
    faq: [
      { q: 'What is the difference between plt.plot and ax.plot?', a: 'plt.plot draws on the current axes that pyplot tracks for you. ax.plot draws on a specific axes you created with plt.subplots, which is clearer and works better when a figure has several charts.' },
      { q: 'Why does my matplotlib chart not show?', a: 'In a script you need plt.show() to open the window, or fig.savefig to write a file. Notebooks and this course display the figure for you.' },
    ],
    docs: [{ label: 'matplotlib quick start guide', href: `${MPL}/users/explain/quick_start.html` }],
  },
  {
    slug: 'charts-from-pandas',
    title: 'Charts straight from pandas',
    seoTitle: 'pandas plot: Charts in One Line',
    description: 'Plot straight from a pandas DataFrame or a groupby result with .plot: bar, horizontal bar and line charts in one line, using matplotlib under the hood.',
    answer: 'Every pandas Series and DataFrame has a `.plot()` method that draws with matplotlib for you. `df.plot(x="month", y="revenue")` draws a line, `kind="bar"` or `.plot.barh()` draws bars, and the index and column names become the axis labels. The common pattern is: groupby, sort, then plot.',
    learn: ['Plot a DataFrame with .plot', 'Chart a groupby result', 'Sort before you plot'],
    story: 'You already have revenue per region from groupby. Your manager wants it as a chart for a slide. It is one more method on the end of the line you already wrote.',
    eli10: 'pandas already knows your table\'s names and numbers, so you just say "draw it as bars" and it does the drawing for you.',
    tip: 'Sort bars by value before plotting, `.sort_values()`, so the biggest and smallest are easy to find. Alphabetical order rarely tells a story.',
    why: 'Most charts in real analysis come straight from a pandas result. Learning `.plot` turns every summary you make into a picture in seconds.',
    explain: [
      '`series.plot(kind="bar")` uses the index for the x-axis and the values for the bar heights.',
      '`df.plot(x="month", y=["north", "south"])` draws one line per column, with a legend.',
      '`.plot` returns a matplotlib axes, so `ax = s.plot.barh(); ax.set_title("...")` adds a title.',
      'Chain it: `df.groupby("region")["revenue"].sum().sort_values().plot.barh()`.',
    ],
    syntax: py`
s.plot(kind="bar")
s.plot.barh()
df.plot(x="col", y=["a", "b"])
ax = s.plot(); ax.set_title("...")
`,
    code: py`
import pandas as pd

sales = pd.DataFrame({
    "region": ["North", "South", "North", "East", "South", "West", "East"],
    "revenue": [120, 90, 200, 60, 150, 40, 110],
})
per_region = sales.groupby("region")["revenue"].sum().sort_values()
print(per_region)

ax = per_region.plot.barh(figsize=(6, 3), color="#2563eb")
ax.set_title("North brings in the most revenue")
ax.set_xlabel("Revenue")
`,
    expected: py`
region
West      40
East     170
South    240
North    320
Name: revenue, dtype: int64
`,
    realWorld: 'A support team runs `tickets.groupby("product")["minutes"].mean().sort_values().plot.barh()` every Friday to see which product takes longest to support.',
    challenge: {
      task: 'Set `per_city` to total "amount" per "city", sorted from smallest to largest, then draw it as a bar chart with `per_city.plot(kind="bar")`.',
      starter: py`
import pandas as pd

orders = pd.DataFrame({
    "city": ["Pune", "Leeds", "Pune", "Oslo", "Leeds", "Pune"],
    "amount": [40, 90, 60, 30, 20, 50],
})
per_city = None
`,
      hint: 'per_city = orders.groupby("city")["amount"].sum().sort_values(); ax = per_city.plot(kind="bar")',
      solution: py`
import pandas as pd

orders = pd.DataFrame({
    "city": ["Pune", "Leeds", "Pune", "Oslo", "Leeds", "Pune"],
    "amount": [40, 90, 60, 30, 20, 50],
})
per_city = orders.groupby("city")["amount"].sum().sort_values()
ax = per_city.plot(kind="bar")
`,
      test: py`
import matplotlib.pyplot as plt
assert per_city is not None and per_city.to_dict() == {"Oslo": 30, "Leeds": 110, "Pune": 150}, "Total amount per city: groupby(\"city\")[\"amount\"].sum()"
assert per_city.index.tolist() == ["Oslo", "Leeds", "Pune"], "Sort from smallest to largest: .sort_values()"
assert len(plt.gca().patches) == 3, "Draw it: per_city.plot(kind=\"bar\")"
`,
    },
    quiz: [
      { q: 'What does pandas .plot() draw with?', options: ['Its own engine', 'matplotlib', 'Excel', 'HTML'], answer: 1, why: 'pandas plotting is a wrapper around matplotlib.' },
      { q: 'In s.plot(kind="bar"), what is on the x-axis?', options: ['The values', 'The index', 'Row numbers always', 'Nothing'], answer: 1, why: 'The index labels the bars.' },
      { q: 'Which draws horizontal bars?', options: ['s.plot.barh()', 's.plot.hbar()', 's.bar(h=True)', 's.plot(kind="side")'], answer: 0, why: 'barh is horizontal bars.' },
      { q: 'How do you add a title to a pandas plot?', options: ['s.title("...")', 'ax = s.plot(); ax.set_title("...")', 'plot(title=False)', 'You cannot'], answer: 1, why: '.plot returns a matplotlib axes you can label.' },
      { q: 'Why sort before plotting bars?', options: ['It is required', 'Order by size makes the chart easier to read', 'To save memory', 'To remove NaN'], answer: 1, why: 'Sorted bars make the biggest and smallest obvious.' },
    ],
    faq: [
      { q: 'How do I plot a pandas groupby result?', a: 'Aggregate first so you have one value per group, then call .plot on it, for example df.groupby("region")["revenue"].sum().plot(kind="bar").' },
      { q: 'How do I plot several columns as lines in pandas?', a: 'Use df.plot(x="date", y=["north", "south"]). Each column becomes a line and pandas adds a legend with the column names.' },
    ],
    docs: [{ label: 'pandas chart visualization', href: `${PD}/user_guide/visualization.html` }],
  },
  {
    slug: 'choosing-the-right-chart',
    title: 'Choosing the right chart',
    seoTitle: 'Which Chart? Line, Bar, Histogram, Scatter',
    description: 'Line for change over time, bar to compare groups, histogram for spread and scatter for relationships. Pick the right chart for your question, with examples.',
    answer: 'Pick the chart from the question: a line chart for change over time, a bar chart to compare groups, a histogram to see how values are spread, and a scatter plot to see if two numbers move together. Avoid pie charts with more than a few slices, because people compare lengths far better than angles. A good chart answers one question at a glance.',
    learn: ['Match a question to a chart type', 'Draw a histogram and a scatter plot', 'Avoid charts that mislead'],
    story: 'Two analysts show the same data. One uses a 12-slice pie chart and the room squints. The other uses sorted bars and the decision is made in a minute.',
    eli10: 'Charts are tools in a toolbox. A line is a ruler for time, bars are for "who has more", a histogram shows "how many are small, medium or big", and dots show "does one go up when the other does?"',
    tip: 'Bar charts must start at zero. Cutting the axis at 90 makes a 2% difference look like a doubling.',
    why: 'The wrong chart hides the answer or, worse, suggests a wrong one. Choosing well is what makes analysis useful to other people.',
    explain: [
      '**Line**: one value over time, such as daily sales. **Bar**: compare categories, such as revenue per region.',
      '**Histogram** (`ax.hist(values, bins=10)`): how values are spread, such as delivery times. It shows the typical value and the outliers.',
      '**Scatter** (`ax.scatter(x, y)`): whether two numbers are related, such as ad spend and sales. `df["a"].corr(df["b"])` puts a number on it, from -1 to 1.',
      'Several charts in one figure: `fig, (ax1, ax2) = plt.subplots(1, 2)` gives two axes side by side.',
    ],
    syntax: py`
ax.hist(values, bins=10)
ax.scatter(x, y)
fig, (ax1, ax2) = plt.subplots(1, 2)
df["a"].corr(df["b"])
`,
    table: {
      head: ['Your question', 'Chart'],
      rows: [
        ['How did it change over time?', 'Line'],
        ['Which group is biggest?', 'Bar (sorted)'],
        ['How are the values spread?', 'Histogram'],
        ['Do two numbers move together?', 'Scatter'],
        ['What share is each part (2–4 parts)?', 'Pie or stacked bar'],
      ],
    },
    code: py`
import matplotlib.pyplot as plt
import pandas as pd

shops = pd.DataFrame({
    "ad_spend": [5, 8, 12, 3, 15, 10, 7, 20],
    "sales": [52, 61, 80, 40, 95, 70, 58, 118],
    "delivery_days": [2, 3, 2, 5, 1, 2, 3, 2],
})
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8, 3))
ax1.hist(shops["delivery_days"], bins=5)
ax1.set_title("Most deliveries take 2 days")
ax2.scatter(shops["ad_spend"], shops["sales"])
ax2.set_title("More ad spend, more sales")

print("Correlation:", round(shops["ad_spend"].corr(shops["sales"]), 2))
`,
    expected: py`
Correlation: 1.0
`,
    realWorld: 'A food delivery app plots a histogram of delivery times per city. Two cities with the same average look different: one has a long tail of 90-minute orders that the average hid.',
    challenge: {
      task: 'Draw a scatter plot of `hours` (x) against `score` (y) on `ax`, and set `r` to their correlation rounded to 2 decimal places.',
      starter: py`
import matplotlib.pyplot as plt
import pandas as pd

study = pd.DataFrame({"hours": [1, 2, 3, 4, 5, 6], "score": [52, 55, 63, 70, 74, 85]})
fig, ax = plt.subplots()
r = 0
`,
      hint: 'ax.scatter(study["hours"], study["score"]); r = round(study["hours"].corr(study["score"]), 2)',
      solution: py`
import matplotlib.pyplot as plt
import pandas as pd

study = pd.DataFrame({"hours": [1, 2, 3, 4, 5, 6], "score": [52, 55, 63, 70, 74, 85]})
fig, ax = plt.subplots()
ax.scatter(study["hours"], study["score"])
r = round(study["hours"].corr(study["score"]), 2)
print(r)
`,
      test: py`
assert len(ax.collections) == 1 and len(ax.collections[0].get_offsets()) == 6, "Draw a scatter plot: ax.scatter(study[\"hours\"], study[\"score\"])"
assert r == round(study["hours"].corr(study["score"]), 2) and r > 0.9, "r should be the correlation rounded to 2 places (about 0.99)"
`,
    },
    quiz: [
      { q: 'Best chart for daily visitors over a month?', options: ['Pie', 'Line', 'Histogram', 'Scatter'], answer: 1, why: 'Lines show change over time.' },
      { q: 'Best chart to compare revenue across 6 regions?', options: ['Sorted bar', 'Pie with 6 slices', 'Scatter', 'Line'], answer: 0, why: 'Bars compare categories; sorting helps.' },
      { q: 'What does a histogram show?', options: ['Change over time', 'How values are spread', 'Parts of a whole', 'Two variables'], answer: 1, why: 'It counts values in ranges (bins).' },
      { q: 'A correlation of 0.95 means…', options: ['No relationship', 'A strong positive relationship', 'A strong negative one', 'One causes the other'], answer: 1, why: 'Close to 1 means they rise together. Correlation is not causation.' },
      { q: 'Why should a bar chart start at zero?', options: ['Style rule only', 'Otherwise small differences look huge', 'matplotlib needs it', 'For colour'], answer: 1, why: 'A cut axis exaggerates differences in bar length.' },
    ],
    faq: [
      { q: 'When should I use a histogram instead of a bar chart?', a: 'Use a histogram for one numeric column to see how its values are spread across ranges. Use a bar chart to compare a value between named categories such as regions or products.' },
      { q: 'Does a high correlation mean one thing causes the other?', a: 'No. Correlation only says two numbers move together. A third factor may drive both, so test causes with experiments or domain knowledge.' },
    ],
    docs: [{ label: 'matplotlib plot types', href: `${MPL}/plot_types/index.html` }],
  },
];
