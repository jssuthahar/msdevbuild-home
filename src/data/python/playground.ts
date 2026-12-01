/**
 * Python playground examples (/python/playground/). Each one opens as a set of files;
 * main.py is what runs. `stdin` fills the Input box. Kept small and correct:
 * scripts/check-python-lessons.mjs runs the pure-Python ones under CPython.
 */
export interface PlaygroundExample {
  id: string;
  title: string;
  /** Needs a package Pyodide downloads (numpy, pandas, matplotlib): not run by the CPython checker. */
  packages?: string[];
  stdin?: string;
  files: Record<string, string>;
}

export const PLAYGROUND_EXAMPLES: PlaygroundExample[] = [
  {
    id: 'hello', title: 'Hello, Python',
    files: { 'main.py': 'name = "World"\nprint(f"Hello, {name}!")\n\nfor i in range(1, 4):\n    print("Line", i)\n' },
  },
  {
    id: 'input', title: 'Ask for input', stdin: 'Priya\n29',
    files: { 'main.py': 'name = input("Your name? ")\nage = int(input("Your age? "))\nprint(f"Hi {name}! In 10 years you will be {age + 10}.")\n' },
  },
  {
    id: 'fizzbuzz', title: 'FizzBuzz',
    files: { 'main.py': 'for n in range(1, 16):\n    if n % 15 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)\n' },
  },
  {
    id: 'words', title: 'Count words (dict)',
    files: { 'main.py': 'text = "the cat sat on the mat the end"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\n\nfor word, n in sorted(counts.items(), key=lambda kv: -kv[1]):\n    print(f"{word:>4} {\'#\' * n} {n}")\n' },
  },
  {
    id: 'class', title: 'Bank account (class)',
    files: { 'main.py': 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError("Not enough money")\n        self.balance -= amount\n\n\nacc = Account("Asha", 1000)\nacc.deposit(500)\nacc.withdraw(200)\nprint(acc.owner, "has", acc.balance)\n' },
  },
  {
    id: 'modules', title: 'Two files (import)',
    files: {
      'main.py': 'from helpers import greet, area\n\nprint(greet("Python"))\nprint("Area:", area(3, 4))\n',
      'helpers.py': '"""Functions main.py imports."""\n\ndef greet(name):\n    return f"Hello, {name}!"\n\n\ndef area(w, h):\n    return w * h\n',
    },
  },
  {
    id: 'numpy', title: 'NumPy statistics', packages: ['numpy'],
    files: { 'main.py': 'import numpy as np\n\nmarks = np.array([72, 85, 90, 64, 88, 79])\nprint("Mean:", marks.mean().round(1))\nprint("Highest:", marks.max())\nprint("Above 80:", marks[marks > 80])\n' },
  },
  {
    id: 'pandas', title: 'pandas sales table', packages: ['pandas'],
    files: { 'main.py': 'import pandas as pd\n\nsales = pd.DataFrame({\n    "month": ["Jan", "Jan", "Feb", "Feb", "Mar"],\n    "region": ["North", "South", "North", "South", "North"],\n    "amount": [1200, 900, 1500, 1100, 1700],\n})\nprint(sales.groupby("month", sort=False)["amount"].sum())\nprint()\nprint("Best region:", sales.groupby("region")["amount"].sum().idxmax())\n' },
  },
  {
    id: 'chart', title: 'Chart (matplotlib)', packages: ['matplotlib'],
    files: { 'main.py': 'import matplotlib.pyplot as plt\n\nmonths = ["Jan", "Feb", "Mar", "Apr"]\nsales = [120, 150, 170, 210]\n\nplt.plot(months, sales, marker="o")\nplt.title("Monthly sales")\nplt.ylabel("Units")\nplt.show()\nprint("Chart drawn below.")\n' },
  },
];
