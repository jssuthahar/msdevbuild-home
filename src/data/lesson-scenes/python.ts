import type { SceneSpec } from '@msdevbuild/config/scenes';

/**
 * Python: one stick-figure scene per lesson, shown under "Explain it like I'm 10".
 * Key = <course>/<lesson slug>. A lesson's own `scene` field (a hand-made
 * scene, e.g. for-loops-and-range) wins over this map.
 * Templates and their data: @msdevbuild/config src/scenes.ts.
 */
const A = 'py-101/';
const B = 'py-401/';

export const PYTHON_SCENES: Record<string, SceneSpec> = {
  /* ----------------------------------------------------- getting started */
  [`${A}what-is-python`]: { scene: 'py-a/py-steps', caption: 'Python follows your steps one at a time, top to bottom.' },
  [`${A}print-and-first-program`]: { scene: 'py-a/py-print-voice', caption: 'print() is your program\'s voice: it shows whatever you give it.' },
  [`${A}comments`]: { scene: 'py-a/py-comments', caption: 'Python skips everything after #; comments are notes for people.' },

  /* ---------------------------------------------- variables and types */
  [`${A}variables`]: { scene: 'py-a/py-variable-box', caption: 'A variable is a labelled box: put a value in, swap it later, read it back by name.' },
  [`${A}data-types`]: { scene: 'py-a/py-type-jars', caption: 'Every value has a type: int, float, str or bool.' },
  [`${A}type-conversion`]: { scene: 'py-a/py-int-machine', caption: '"42" is text; int("42") is the number you can do maths with.' },

  /* ------------------------------------------------------- operators */
  [`${A}arithmetic-operators`]: { scene: 'py-a/py-apples-divmod', caption: '7 // 2 is each child\'s share (3); 7 % 2 is what is left over (1).' },
  [`${A}comparison-and-logical-operators`]: { scene: 'py-a/py-ride-sign', caption: 'Comparisons give True or False; "and" needs both to be true.' },

  /* ------------------------------------------------ strings and input */
  [`${A}strings-and-f-strings`]: { scene: 'py-a/py-fstring-card', caption: 'An f-string fills the gaps with your variables\' values.' },
  [`${A}user-input`]: { scene: 'py-a/py-input-text', caption: 'input() waits for the user and always gives back text.' },

  /* ------------------------------------------------------ conditions */
  [`${A}if-elif-else`]: { scene: 'py-b/py-traffic-if', caption: 'Python checks each condition in order and runs only the first one that is true.' },
  [`${A}nested-conditions`]: { scene: 'py-b/py-nested-guard', caption: 'The inner question is only asked when the outer answer is yes.' },
  [`${A}match-statements`]: { scene: 'py-b/py-match-sorter', caption: 'match drops each value into the case whose pattern fits; case _ catches the rest.' },

  /* ----------------------------------------------------------- loops */
  [`${A}while-loops`]: { scene: 'py-b/py-while-sweets', caption: 'A while loop keeps going while its condition is true, then stops.' },
  [`${A}break-continue-else`]: { scene: 'py-b/py-break-continue', caption: 'continue skips to the next item; break stops the moment you find it.' },
  [`${A}nested-loops`]: { scene: 'py-b/py-nested-clock', caption: 'The inner loop goes all the way round for every step of the outer loop.' },

  /* ------------------------------------------------------- functions */
  [`${A}defining-functions`]: { scene: 'py-b/py-def-recipe', caption: 'def writes the recipe; each call is what actually cooks it.' },
  [`${A}parameters-and-return`]: { scene: 'py-b/py-juice-return', caption: 'Parameters go in, the return value comes back out to the caller.' },
  [`${A}default-and-keyword-arguments`]: { scene: 'py-b/py-default-settings', caption: 'Defaults fill in what you leave out; keyword arguments change just the ones you name.' },
  [`${A}args-and-kwargs`]: { scene: 'py-b/py-args-bags', caption: '*args collects extra values as a tuple; **kwargs collects named values as a dict.' },
  [`${A}scope`]: { scene: 'py-b/py-scope-desks', caption: 'Local variables live on the function\'s desk and vanish after; globals are on the wall for everyone.' },
  [`${A}lambda-functions`]: { scene: 'py-b/py-lambda-note', caption: 'A lambda is a tiny nameless function, handed to sorted, map or filter.' },
  [`${A}recursion`]: { scene: 'py-b/py-recursion-dolls', caption: 'A recursive function opens smaller and smaller copies until the base case, then the answers come back out.' },

  /* ----------------------------------------------------- collections */
  [`${A}lists`]: { scene: 'py-c/py-list-shelf', caption: 'A list is a numbered shelf: append adds to the end, [1] reads box 1, pop takes the last one.' },
  [`${A}tuples`]: { scene: 'py-c/py-tuple-sealed', caption: 'You can read a tuple, but you cannot change it.' },
  [`${A}sets`]: { scene: 'py-c/py-set-album', caption: 'A set keeps each value once; adding a duplicate does nothing.' },
  [`${A}dictionaries`]: { scene: 'py-c/py-dict-drawers', caption: 'Look values up by their label (the key), not by position.' },
  [`${A}comprehensions`]: { scene: 'py-c/py-comprehension-apples', caption: 'A comprehension builds a new list from each item that passes the test, in one line.' },
  [`${A}unpacking`]: { scene: 'py-c/py-unpack-parcel', caption: 'Unpacking sends each value straight into its own variable.' },
  [`${A}sorting-and-searching`]: { scene: 'py-c/py-sort-line', caption: 'sorted() lines things up by a key; "in" and index() find them.' },

  /* ------------------------------------------------- strings in depth */
  [`${A}string-methods`]: { scene: 'py-c/py-string-toolbox', caption: 'strip, find, split and join: a toolbox for text.' },
  [`${A}formatting-numbers-and-dates`]: { scene: 'py-c/py-format-outfit', caption: 'Format specs change how a number or date looks, not its value.' },
  [`${A}slicing-patterns`]: { scene: 'py-c/py-slice-cake', caption: 'A slice takes from start up to, but not including, stop.' },
  [`${A}regular-expressions-basics`]: { scene: 'py-c/py-regex-poster', caption: 'A regex describes a pattern; Python finds the text that fits it.' },

  /* ------------------------------------------------- files and errors */
  [`${A}reading-and-writing-files`]: { scene: 'py-d/py-file-notebook', caption: '"w" starts the notebook fresh, "a" adds to the end, "r" just reads.' },
  [`${A}with-and-context-managers`]: { scene: 'py-d/py-with-library', caption: 'with always hands the book back, even when something goes wrong.' },
  [`${A}csv-and-json`]: { scene: 'py-d/py-csv-json', caption: 'CSV is a flat table; JSON is boxes inside boxes.' },
  [`${A}try-except-finally`]: { scene: 'py-d/py-try-net', caption: 'except is the safety net; finally tidies up either way.' },
  [`${A}raising-and-custom-exceptions`]: { scene: 'py-d/py-raise-cord', caption: 'raise pulls the emergency cord when the data is wrong.' },

  /* --------------------------------------------- modules and packages */
  [`${A}import-and-from`]: { scene: 'py-d/py-import-toolbox', caption: 'import fetches the whole toolbox; from … import takes one tool.' },
  [`${A}standard-library-tour`]: { scene: 'py-d/py-stdlib-tour', caption: 'The standard library: tools already in the house, no install needed.' },
  [`${A}pip-and-virtual-environments`]: { scene: 'py-d/py-venv-cases', caption: 'Each project gets its own suitcase of packages, so versions never clash.' },
  [`${A}name-main-guard`]: { scene: 'py-d/py-main-guard', caption: 'The welcome show runs only when you run the file, not when you import it.' },

  /* ---------------------------------------------- object-oriented */
  [`${A}classes-and-objects`]: { scene: 'py-d/py-class-cutter', caption: 'A class is the cookie cutter; each object is one cookie.' },
  [`${A}init-and-attributes`]: { scene: 'py-d/py-init-label', caption: '__init__ puts a name tag on every new object as it is made.' },
  [`${A}methods`]: { scene: 'py-d/py-method-buttons', caption: 'A method is a button on one object; pressing it changes only that object.' },
  [`${A}inheritance`]: { scene: 'py-d/py-inherit-phone', caption: 'The child class gets the parent\'s buttons for free, then adds its own.' },
  [`${A}polymorphism`]: { scene: 'py-d/py-poly-speak', caption: 'One call, speak(), and each pet answers in its own way.' },
  [`${A}encapsulation`]: { scene: 'py-d/py-encap-piggy', caption: 'Use the slot (the method), not a hammer on the private balance.' },
  [`${A}dunder-methods`]: { scene: 'py-d/py-dunder-handshake', caption: 'print, == and + quietly call the object\'s dunder methods.' },
  [`${A}dataclasses`]: { scene: 'py-d/py-dataclass-form', caption: '@dataclass writes __init__, __repr__ and __eq__ for you.' },

  /* --------------------------------------------------------- advanced */
  [`${A}iterators`]: { scene: 'py-e/py-iter-dispenser', caption: 'Each next() drops one item; when it is empty you get StopIteration.' },
  [`${A}generators`]: { scene: 'py-e/py-gen-pancake', caption: 'A generator makes one value when asked, yields it, and pauses.' },
  [`${A}decorators`]: { scene: 'py-e/py-decorator-wrap', caption: '@timer wraps greet(): start the clock, run greet, report the time.' },
  [`${A}type-hints`]: { scene: 'py-e/py-typehint-jars', caption: 'Hints label what goes in each jar; the checker spots the wrong kind.' },

  /* ------------------------------------------- testing and debugging */
  [`${A}reading-tracebacks`]: { scene: 'py-e/py-traceback-stairs', caption: 'Read a traceback from the bottom up: what broke, then who called it.' },
  [`${A}debugging-step-by-step`]: { scene: 'py-e/py-debug-step', caption: 'Pause, step one line at a time, watch the values until one goes wrong.' },
  [`${A}assert`]: { scene: 'py-e/py-assert-check', caption: 'assert lets good values through and stops the program on a broken promise.' },
  [`${A}pytest-basics`]: { scene: 'py-e/py-pytest-lights', caption: 'Every test_ function is a light: green passes, red tells you why.' },

  /* ============================================================ PY-401 */
  [`${B}numpy-arrays`]: { scene: 'py-f/py-np-tray', caption: 'A list is a bag of anything; an array is a tray where one command hits every slot.' },
  [`${B}array-indexing-and-slicing`]: { scene: 'py-f/py-np-slice', caption: 'grid[row, col] picks one seat; a colon takes the whole row or column.' },
  [`${B}vectorised-maths`]: { scene: 'py-f/py-np-stamp', caption: 'prices * 1.1 stamps every value at once, with no loop.' },
  [`${B}boolean-masks`]: { scene: 'py-f/py-np-mask', caption: 'scores > 50 marks each value True or False; only the True ones are kept.' },
  [`${B}aggregations-and-axes`]: { scene: 'py-f/py-np-axes', caption: 'axis=0 adds down each column; axis=1 adds across each row.' },
  [`${B}pandas-series`]: { scene: 'py-f/py-pd-series', caption: 'A Series is lockers with name tags: s["Ravi"] opens one.' },
  [`${B}pandas-dataframes`]: { scene: 'py-f/py-pd-frame', caption: 'A DataFrame is a spreadsheet; each column on its own is a Series.' },
  [`${B}reading-csv-and-excel`]: { scene: 'py-f/py-pd-read', caption: 'read_csv pours a plain file in and a tidy table comes out.' },
  [`${B}selecting-rows-and-columns`]: { scene: 'py-f/py-pd-loc', caption: 'loc finds rows by label; iloc finds them by position.' },
  [`${B}filtering-rows`]: { scene: 'py-f/py-pd-filter', caption: 'Ask every row a yes/no question; only the yes rows stay.' },
  [`${B}missing-values`]: { scene: 'py-g/py-pd-missing', caption: 'dropna() throws out rows with holes; fillna() plugs the holes.' },
  [`${B}fixing-types-and-dates`]: { scene: 'py-g/py-pd-types', caption: 'Text that looks like a date or number becomes a real one.' },
  [`${B}duplicates`]: { scene: 'py-g/py-pd-dupes', caption: 'drop_duplicates keeps the first copy and removes the repeats.' },
  [`${B}cleaning-text-columns`]: { scene: 'py-g/py-pd-clean', caption: 'strip() and title() wash the text so equal names match.' },
  [`${B}groupby`]: { scene: 'py-g/py-pd-groupby', caption: 'groupby sorts rows into piles, then counts or sums each pile.' },
  [`${B}pivot-tables`]: { scene: 'py-g/py-pd-pivot', caption: 'A pivot table turns a long list into a grid of totals.' },
  [`${B}merge-and-join`]: { scene: 'py-g/py-pd-merge', caption: 'merge joins rows from two tables that share the same key.' },
  [`${B}apply-and-map`]: { scene: 'py-g/py-pd-map', caption: 'map looks each value up in a dictionary and swaps it.' },
  [`${B}matplotlib-basics`]: { scene: 'py-g/py-plt-layers', caption: 'Figure is the paper, axes is the box, plot() draws inside.' },
  [`${B}charts-from-pandas`]: { scene: 'py-g/py-pd-plot', caption: 'df.plot.bar() draws the chart straight from the table.' },
  [`${B}choosing-the-right-chart`]: { scene: 'py-g/py-chart-choose', caption: 'The question picks the chart: line, bar or histogram.' },
  [`${B}exploratory-analysis-checklist`]: { scene: 'py-g/py-eda-check', caption: 'Check shape, blanks, repeats and odd values before you analyse.' },
  [`${B}sales-analysis-lab`]: { scene: 'py-g/py-sales-lab', caption: 'Load, clean, group, chart: each station hands on a tidier result.' },
};
