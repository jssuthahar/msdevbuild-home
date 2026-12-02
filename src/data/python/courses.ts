/**
 * Python Academy learning paths (msdevbuild.com/python/).
 *
 * Course codes (PY-101, AI-501, GD-301 …) and credential names are MSDEVBUILD's own.
 * They are not Microsoft, Python Software Foundation or any other vendor's certifications;
 * every page that shows them says so (see DISCLAIMER).
 *
 * A path is `live` only when its lessons exist in src/data/python/lessons/. Planned paths
 * show their outline on the hub but get no page of their own, so we never publish
 * a "coming soon" shell that search engines (and AdSense) read as thin content.
 */
export type Tier = 'Foundation' | 'Associate' | 'Professional' | 'Advanced' | 'Expert';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface PyModule {
  id: string;
  title: string;
  /** Lesson slugs, in order. Only for live courses. */
  lessons?: string[];
  /** Outline for planned courses. */
  outline?: string[];
}

export interface PyCourse {
  code: string;
  slug: string;
  name: string;
  tier: Tier;
  difficulty: Difficulty;
  status: 'live' | 'planned';
  credential: string;
  blurb: string;
  /** Who it is for, one sentence. */
  audience: string;
  prerequisites: string[];
  objectives: string[];
  hours: number;
  icon: string;
  track: 'python' | 'ai' | 'games' | 'kids' | 'automation' | 'web' | 'data' | 'cloud' | 'devops' | 'security' | 'tools';
  modules: PyModule[];
  labs: { id: string; title: string; text: string; href?: string }[];
  exam?: { questions: number; minutes: number; pass: number };
  /** Course page copy that differs per course. Python Core's text is the default. */
  page?: {
    /** <title> before " | MSDEVBUILD", when the default "CODE Name: Free Course" is too wide. */
    title?: string;
    heading: string;
    heroCode: string;
    audience: { icon: string; title: string; text: string }[];
    after: string;
  };
}

export const DISCLAIMER =
  'PY-101, AI-601, GD-301 and the other codes here are MSDEVBUILD course codes. They are not official Microsoft or Python Software Foundation certifications.';

import UPDATED from './updated.json';

/** Date the content was last reviewed (updated.json: a default plus per-course dates). Shown on pages, in schema and as sitemap lastmod. */
export const PY_UPDATED: string = UPDATED.default;
export const courseUpdated = (slug: string): string => (UPDATED as Record<string, string>)[slug] ?? UPDATED.default;

export const PY_COURSES: PyCourse[] = [
  {
    code: 'PY-101', slug: 'py-101', name: 'Python Core', tier: 'Foundation', difficulty: 'Beginner', status: 'live',
    credential: 'Python Core Certificate', icon: '🐍', track: 'python', hours: 40,
    blurb: 'Every Python fundamental in one course: basics, control flow, functions, collections, strings, files, errors, modules, OOP, generators and testing. Each topic comes alive, then you practise it live.',
    audience: 'Anyone starting Python, and anyone who uses AI-generated Python without being sure what it does. Every roadmap starts here.',
    prerequisites: ['None. A laptop, tablet or phone with a modern browser is enough.'],
    objectives: [
      'Write, run and debug Python programs with confidence',
      'Control flow with conditions and loops, and write reusable functions',
      'Choose and use lists, tuples, sets and dictionaries, including comprehensions',
      'Read and write files, handle errors and organise code into modules',
      'Model real things with classes, inheritance and dataclasses',
      'Use iterators, generators, decorators and type hints, and test your code with pytest',
    ],
    modules: [
      { id: 'getting-started', title: 'Getting started with Python', lessons: ['what-is-python', 'print-and-first-program', 'comments'] },
      { id: 'variables-and-types', title: 'Variables and data types', lessons: ['variables', 'data-types', 'type-conversion'] },
      { id: 'operators', title: 'Operators', lessons: ['arithmetic-operators', 'comparison-and-logical-operators'] },
      { id: 'text-and-input', title: 'Strings and input', lessons: ['strings-and-f-strings', 'user-input'] },
      { id: 'control-flow', title: 'Conditions', lessons: ['if-elif-else', 'nested-conditions', 'match-statements'] },
      { id: 'loops', title: 'Loops', lessons: ['for-loops-and-range', 'while-loops', 'break-continue-else', 'nested-loops'] },
      { id: 'functions', title: 'Functions', lessons: ['defining-functions', 'parameters-and-return', 'default-and-keyword-arguments', 'args-and-kwargs', 'scope', 'lambda-functions', 'recursion'] },
      { id: 'collections', title: 'Collections', lessons: ['lists', 'tuples', 'sets', 'dictionaries', 'comprehensions', 'unpacking', 'sorting-and-searching'] },
      { id: 'strings-deep', title: 'Strings in depth', lessons: ['string-methods', 'formatting-numbers-and-dates', 'slicing-patterns', 'regular-expressions-basics'] },
      { id: 'files-errors', title: 'Files and errors', lessons: ['reading-and-writing-files', 'with-and-context-managers', 'csv-and-json', 'try-except-finally', 'raising-and-custom-exceptions'] },
      { id: 'modules', title: 'Modules and packages', lessons: ['import-and-from', 'standard-library-tour', 'pip-and-virtual-environments', 'name-main-guard'] },
      { id: 'oop', title: 'Object-oriented Python', lessons: ['classes-and-objects', 'init-and-attributes', 'methods', 'inheritance', 'polymorphism', 'encapsulation', 'dunder-methods', 'dataclasses'] },
      { id: 'advanced', title: 'Advanced Python', lessons: ['iterators', 'generators', 'decorators', 'type-hints'] },
      { id: 'testing', title: 'Testing and debugging', lessons: ['reading-tracebacks', 'debugging-step-by-step', 'assert', 'pytest-basics'] },
    ],
    labs: [
      { id: 'calculator', title: 'Lab 01: Calculator', text: 'Variables, input and operators in one small program. It is the challenge at the end of the user input lesson.', href: '/python/py-101/user-input/#challenge' },
      { id: 'robot', title: 'Game lab: Robot Maze', text: 'Steer a robot through five mazes with Python commands. Later levels need loops.', href: '/python/labs/robot-maze/' },
      { id: 'todo', title: 'Project: To-do app', text: 'Lists, dictionaries, functions and a JSON file that remembers your tasks.' },
      { id: 'bank', title: 'Project: Bank account (OOP)', text: 'Classes, methods, exceptions and tests in one small system.' },
      { id: 'quiz', title: 'Project: Quiz game', text: 'Questions from a file, scoring, a high-score table.' },
    ],
    exam: { questions: 50, minutes: 60, pass: 70 },
  },
  {
    code: 'PY-401', slug: 'py-401', name: 'Python Data Science & Analytics', tier: 'Professional', difficulty: 'Intermediate', status: 'live',
    credential: 'Python Data Analytics Professional', icon: '📊', track: 'python', hours: 18,
    blurb: 'NumPy, pandas, cleaning messy data, grouping, joining and charts that answer business questions. Every example runs real NumPy and pandas in your browser.',
    audience: 'Analysts, testers and DBAs moving into data work.',
    prerequisites: ['PY-101 Python Core'],
    objectives: [
      'Hold and calculate on thousands of numbers at once with NumPy arrays',
      'Load, clean and reshape data with pandas',
      'Summarise data with groupby, pivot tables and joins',
      'Plot results clearly and pick the right chart',
      'Answer a real business question from a raw file, end to end',
    ],
    modules: [
      { id: 'numpy', title: 'NumPy foundations', lessons: ['numpy-arrays', 'array-indexing-and-slicing', 'vectorised-maths', 'boolean-masks', 'aggregations-and-axes'] },
      { id: 'pandas', title: 'pandas basics', lessons: ['pandas-series', 'pandas-dataframes', 'reading-csv-and-excel', 'selecting-rows-and-columns', 'filtering-rows'] },
      { id: 'cleaning', title: 'Cleaning messy data', lessons: ['missing-values', 'fixing-types-and-dates', 'duplicates', 'cleaning-text-columns'] },
      { id: 'summarise', title: 'Summarising and joining', lessons: ['groupby', 'pivot-tables', 'merge-and-join', 'apply-and-map'] },
      { id: 'viz', title: 'Visualisation', lessons: ['matplotlib-basics', 'charts-from-pandas', 'choosing-the-right-chart'] },
      { id: 'analysis', title: 'Analysis end to end', lessons: ['exploratory-analysis-checklist', 'sales-analysis-lab'] },
    ],
    labs: [{ id: 'sales', title: 'Lab: Sales analysis', text: 'Find the best month, region and product from a real-looking sales file.' }],
    page: {
      title: 'PY-401 Python Data Science: Free Course',
      heading: 'turn raw numbers into answers',
      heroCode: 'import numpy as np\n\nsales = np.array([120, 340, 95, 410, 280])\nprint("Total:", sales.sum())\nprint("Best day:", sales.argmax() + 1)\nprint("Days over 200:", sales[sales > 200])',
      audience: [
        { icon: '📈', title: 'Excel and report users', text: 'You build the same spreadsheet every week and want Python to do it for you.' },
        { icon: '🧪', title: 'Testers and DBAs', text: 'You already work with data and want pandas next to your SQL.' },
        { icon: '🤖', title: 'Future AI engineers', text: 'Machine learning starts with arrays and clean tables. This is that start.' },
        { icon: '🎓', title: 'Python Core graduates', text: 'You know lists, loops and functions and want a first job-ready skill.' },
      ],
      after: 'Data Analytics & Dashboards (PY-410) adds SQL and dashboards, AI Data Analytics (AI-410) adds AI tools to your analysis, and Python AI & Machine Learning (AI-501) builds models on the same arrays and tables.',
    },
    // exam: added with its question bank (src/data/python/exam/) once all six modules are live.
  },
  {
    code: 'GD-301', slug: 'gd-301', name: 'Python Game Development', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'Python Game Developer', icon: '🎮', track: 'games', hours: 14,
    blurb: 'The game loop, sprites, input, collisions, scoring and levels. Build small 2D games and learn why every game engine works the same way.',
    audience: 'Learners who finished Python Core and want a fun way to practise classes, loops and state.',
    prerequisites: ['PY-101 Python Core'],
    objectives: ['Explain and write a game loop', 'Move sprites with keyboard input', 'Detect collisions and keep score', 'Structure a game with classes and states'],
    modules: [
      { id: 'loop', title: 'The game loop', outline: ['Update, draw, repeat', 'Frames and delta time', 'Game states: menu, play, game over'] },
      { id: 'sprites', title: 'Sprites and input', outline: ['Coordinates and the screen', 'Keyboard input', 'Animation frames'] },
      { id: 'physics', title: 'Collisions and physics', outline: ['Rectangles and hit boxes', 'Gravity and jumping', 'Simple AI enemies'] },
      { id: 'ship', title: 'Finishing a game', outline: ['Levels and scoring', 'Sound', 'Packaging with pygame'] },
    ],
    labs: [
      { id: 'robot', title: 'Game lab: Robot Maze', text: 'Available now: steer a robot with Python.', href: '/python/labs/robot-maze/' },
      { id: 'snake', title: 'Lab: Snake', text: 'Grid movement, growing body, self-collision.' },
      { id: 'platformer', title: 'Lab: Platformer', text: 'Gravity, jumping and moving platforms.' },
    ],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },

  /* ---------------- Career tracks (planned). Outlines follow what the roles in careers.ts need. */
  {
    code: 'KD-100', slug: 'kd-100', name: 'Python for Kids: Code Quest', tier: 'Foundation', difficulty: 'Beginner', status: 'planned',
    credential: 'Young Coder Badge', icon: '🚀', track: 'kids', hours: 8,
    blurb: 'For ages 8 to 14: steer robots, draw with code, build tiny games and earn badges. Short missions, big buttons, no boring bits.',
    audience: 'Children aged about 8 to 14, on their own or with a parent or teacher.',
    prerequisites: ['Can read simple instructions in English', 'A grown-up nearby for the first session helps'],
    objectives: ['Give a computer exact instructions', 'Repeat things with loops', 'Make choices with if', 'Make a small game they can show their friends'],
    modules: [
      { id: 'robots', title: 'Robot missions', outline: ['Move the robot', 'Turn and find the flag', 'Loops: the staircase', 'While: the endless corridor'] },
      { id: 'draw', title: 'Draw with code', outline: ['Lines and colours', 'Shapes with loops', 'Your own pattern'] },
      { id: 'story', title: 'Story maker', outline: ['Ask the player questions', 'Choose your own adventure', 'Random surprises'] },
      { id: 'games', title: 'Mini games', outline: ['Guess the number', 'Rock, paper, scissors', 'Quiz master'] },
    ],
    labs: [{ id: 'robot', title: 'Game lab: Robot Maze', text: 'Available now: steer a robot with Python.', href: '/python/labs/robot-maze/' }],
  },
  {
    code: 'TL-110', slug: 'tl-110', name: 'Python Developer Tools', tier: 'Foundation', difficulty: 'Beginner', status: 'planned',
    credential: 'Python Tools Practitioner', icon: '🧰', track: 'tools', hours: 8,
    blurb: 'The tools every Python job uses: VS Code, PyCharm, Jupyter, virtual environments, pip, Git and GitHub, Postman and Docker basics.',
    audience: 'Learners who can write small programs and now need to work the way teams do.',
    prerequisites: ['PY-101 or equivalent'],
    objectives: ['Set up Python, a virtual environment and an editor', 'Use Git and GitHub for every project', 'Test an API with Postman', 'Run a project in a Docker container'],
    modules: [
      { id: 'editors', title: 'Editors and notebooks', outline: ['VS Code for Python', 'PyCharm', 'Jupyter notebooks'] },
      { id: 'env', title: 'Environments and packages', outline: ['venv and pip', 'requirements.txt', 'Project layout'] },
      { id: 'git', title: 'Git and GitHub', outline: ['Commits and branches', 'Pull requests', 'A portfolio repo'] },
      { id: 'ship', title: 'Testing and shipping tools', outline: ['Postman', 'Docker basics', 'GitHub Actions basics'] },
    ],
    labs: [{ id: 'repo', title: 'Lab: First portfolio repository', text: 'A clean GitHub repo with a README, tests and a release.' }],
  },
  {
    code: 'PY-310', slug: 'py-310', name: 'Python Automation', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'Python Automation Practitioner', icon: '⚙️', track: 'automation', hours: 14,
    blurb: 'Automate the boring work: Excel reports, files and folders, PDFs, emails, web data and scheduled jobs.',
    audience: 'Office staff, testers and admins who repeat the same task every week.',
    prerequisites: ['PY-101 Python Core'],
    objectives: ['Read and write Excel files', 'Rename, move and back up files safely', 'Call web APIs and scrape responsibly', 'Schedule a script and log what it did'],
    modules: [
      { id: 'files', title: 'Files and folders', outline: ['pathlib', 'Bulk rename', 'Zip and back up'] },
      { id: 'excel', title: 'Excel and reports', outline: ['openpyxl', 'Merge 40 sheets', 'Charts in Excel'] },
      { id: 'web', title: 'Web and email', outline: ['requests and JSON', 'Sending email', 'Respectful scraping'] },
      { id: 'run', title: 'Running unattended', outline: ['Scheduling', 'Logging', 'Failing safely'] },
    ],
    labs: [{ id: 'excel', title: 'Project: Monthly Excel report robot', text: 'Combine 40 branch sheets into one report and email it.' }],
  },
  {
    code: 'PY-320', slug: 'py-320', name: 'Python Backend & APIs', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'Python API Developer', icon: '🔌', track: 'web', hours: 18,
    blurb: 'HTTP, REST, FastAPI, Flask and Django, SQL databases, authentication and testing an API end to end.',
    audience: 'Developers who want to build the server side of web and mobile apps.',
    prerequisites: ['PY-101 Python Core'],
    objectives: ['Design and build a REST API', 'Store data in a SQL database', 'Secure an API with authentication', 'Test and document an API'],
    modules: [
      { id: 'http', title: 'How APIs talk', outline: ['HTTP requests and responses', 'JSON', 'Status codes'] },
      { id: 'fastapi', title: 'FastAPI', outline: ['Routes and models', 'Validation', 'OpenAPI docs'] },
      { id: 'data', title: 'Databases', outline: ['SQL basics', 'SQLAlchemy', 'Migrations'] },
      { id: 'secure', title: 'Secure and test', outline: ['Auth and tokens', 'pytest for APIs', 'Postman collections'] },
      { id: 'frameworks', title: 'Flask and Django', outline: ['When to pick which', 'Django admin', 'Flask blueprints'] },
    ],
    labs: [{ id: 'employees', title: 'Project: Employee management REST API', text: 'CRUD, search, auth and tests, documented for other teams.' }],
  },
  {
    code: 'PY-330', slug: 'py-330', name: 'Python Full-Stack Web Apps', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'Python Full-Stack Developer', icon: '🌐', track: 'web', hours: 20,
    blurb: 'Build a complete web app with Django: pages, forms, users, a database, a JavaScript front end and deployment.',
    audience: 'Developers who want to build and ship whole products on their own.',
    prerequisites: ['PY-320 or equivalent', 'Basic HTML and CSS'],
    objectives: ['Build pages and forms with Django', 'Add sign-in and permissions', 'Connect a JavaScript front end to your API', 'Deploy the app'],
    modules: [
      { id: 'django', title: 'Django apps', outline: ['Models, views, templates', 'Forms', 'Users and permissions'] },
      { id: 'front', title: 'Front end', outline: ['HTML and CSS for developers', 'Calling your API from JavaScript'] },
      { id: 'deploy', title: 'Ship it', outline: ['Static files', 'Environment settings', 'Deploying'] },
    ],
    labs: [{ id: 'booking', title: 'Project: Appointment booking app', text: 'Customers book, staff confirm, everyone gets an email.' }],
  },
  {
    code: 'PY-410', slug: 'py-410', name: 'Data Analytics & Dashboards', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'Python Data Analyst', icon: '📈', track: 'data', hours: 16,
    blurb: 'Answer business questions with data: SQL, pandas, cleaning, statistics, charts, Jupyter reports and Power BI dashboards.',
    audience: 'Analysts and Excel power users moving to Python.',
    prerequisites: ['PY-401 or equivalent'],
    objectives: ['Query data with SQL', 'Clean and summarise with pandas', 'Explain results with charts', 'Publish a dashboard'],
    modules: [
      { id: 'sql', title: 'SQL for analysts', outline: ['SELECT, WHERE, GROUP BY', 'JOINs', 'SQL from Python'] },
      { id: 'stats', title: 'Statistics that matter', outline: ['Averages and spread', 'Trends', 'A/B tests'] },
      { id: 'dash', title: 'Dashboards', outline: ['Jupyter reports', 'Power BI with Python', 'Telling the story'] },
    ],
    labs: [{ id: 'retail', title: 'Project: Retail sales dashboard', text: 'Find the best products, regions and months, then present it.' }],
  },
  {
    code: 'PY-510', slug: 'py-510', name: 'Python on Azure & the Cloud', tier: 'Advanced', difficulty: 'Advanced', status: 'planned',
    credential: 'Python Cloud Developer', icon: '☁️', track: 'cloud', hours: 16,
    blurb: 'Run Python in the cloud: Azure App Service and Functions, storage, Key Vault, the Azure SDK, plus how AWS and Google Cloud compare.',
    audience: 'Developers whose Python has to run in production, not just on a laptop.',
    prerequisites: ['PY-320 or equivalent', 'AZ-900 on Azure Academy helps'],
    objectives: ['Deploy a Python web app to Azure', 'Write serverless functions', 'Use cloud storage and secrets safely', 'Compare the same setup on AWS and Google Cloud'],
    modules: [
      { id: 'deploy', title: 'Deploy', outline: ['App Service', 'Containers', 'Environment settings'] },
      { id: 'serverless', title: 'Serverless', outline: ['Azure Functions', 'Triggers and bindings', 'Timers'] },
      { id: 'sdk', title: 'Azure SDK for Python', outline: ['Blob Storage', 'Key Vault', 'Managed identity'] },
      { id: 'clouds', title: 'Other clouds', outline: ['AWS Lambda', 'Google Cloud Run', 'Choosing'] },
    ],
    labs: [{ id: 'deploy', title: 'Project: Deploy the employee API to Azure', text: 'App Service, a database, secrets in Key Vault and monitoring.' }],
  },
  {
    code: 'PY-520', slug: 'py-520', name: 'DevOps Automation with Python', tier: 'Advanced', difficulty: 'Advanced', status: 'planned',
    credential: 'DevOps Automation Engineer', icon: '🔄', track: 'devops', hours: 16,
    blurb: 'Automate build, test, deploy and monitor: Git workflows, Docker, CI/CD pipelines, infrastructure scripts and alerting.',
    audience: 'Developers and system administrators moving into DevOps and platform roles.',
    prerequisites: ['TL-110 and PY-310 or equivalent'],
    objectives: ['Build a CI/CD pipeline', 'Containerise a Python app', 'Script infrastructure tasks', 'Monitor and alert on failures'],
    modules: [
      { id: 'ci', title: 'CI/CD', outline: ['GitHub Actions', 'Azure DevOps Pipelines', 'Testing in the pipeline'] },
      { id: 'containers', title: 'Containers', outline: ['Dockerfiles', 'Compose', 'Registries'] },
      { id: 'ops', title: 'Operations', outline: ['Health checks', 'Logs and metrics', 'Alerts'] },
    ],
    labs: [{ id: 'pipeline', title: 'Project: Deploy-on-merge pipeline', text: 'Every merge tests, builds a container and deploys, with a rollback.' }],
  },
  {
    code: 'PY-530', slug: 'py-530', name: 'Security Automation with Python', tier: 'Advanced', difficulty: 'Advanced', status: 'planned',
    credential: 'Security Automation Developer', icon: '🛡️', track: 'security', hours: 14,
    blurb: 'Defensive security with Python: parse logs, spot suspicious activity, check configurations, hash and verify files, and report findings.',
    audience: 'IT and security staff who want to automate monitoring and checks. Defensive use only.',
    prerequisites: ['PY-310 or equivalent'],
    objectives: ['Parse and search large log files', 'Detect patterns like repeated failed sign-ins', 'Check systems against a security baseline', 'Write clear incident reports'],
    modules: [
      { id: 'logs', title: 'Log analysis', outline: ['Reading logs at scale', 'Regular expressions', 'Time windows'] },
      { id: 'detect', title: 'Detection', outline: ['Failed sign-in bursts', 'Unusual locations', 'Allow and block lists'] },
      { id: 'harden', title: 'Checks and reports', outline: ['Config baselines', 'File integrity with hashes', 'Reporting'] },
    ],
    labs: [{ id: 'siem', title: 'Project: Sign-in monitor', text: 'Read a week of sign-in logs and flag accounts under attack.' }],
  },
  {
    code: 'AI-501', slug: 'ai-501', name: 'Python AI & Machine Learning', tier: 'Advanced', difficulty: 'Advanced', status: 'planned',
    credential: 'Python AI Developer', icon: '🧠', track: 'ai', hours: 22,
    blurb: 'Machine learning with scikit-learn, model evaluation, neural network basics and calling AI models from Python.',
    audience: 'Developers comfortable with pandas who want to train and use models.',
    prerequisites: ['PY-401 or equivalent'],
    objectives: ['Train and evaluate a model', 'Explain overfitting and how to spot it', 'Call a hosted AI model from Python safely'],
    modules: [
      { id: 'ml', title: 'Machine learning basics', outline: ['Features and labels', 'Train/test split', 'Regression and classification'] },
      { id: 'eval', title: 'Evaluating models', outline: ['Accuracy, precision, recall', 'Overfitting'] },
      { id: 'nn', title: 'Neural networks', outline: ['Neurons and layers', 'Training loop'] },
    ],
    labs: [{ id: 'assistant', title: 'Lab: AI assistant', text: 'A small assistant that calls a model API with guardrails.' }],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },
  {
    code: 'AI-601', slug: 'ai-601', name: 'AI Agents with Python', tier: 'Advanced', difficulty: 'Advanced', status: 'planned',
    credential: 'Python AI Agent Developer', icon: '🤖', track: 'ai', hours: 20,
    blurb: 'Build AI agents in Python: call model APIs, give agents tools, ground them in your data (RAG), connect them with MCP, add guardrails and evaluate them before they reach users.',
    audience: 'Developers who know Python Core and want to build assistants and agents that do real work.',
    prerequisites: ['PY-101 Python Core', 'PY-320 helps for the API parts'],
    objectives: ['Call AI models from Python with structured output', 'Give an agent tools and let it plan', 'Ground answers in company data with RAG', 'Add guardrails, human approval and evaluation'],
    modules: [
      { id: 'models', title: 'AI models from Python', outline: ['Prompts and roles', 'Structured (JSON) output', 'Streaming', 'Cost and tokens'] },
      { id: 'tools', title: 'Tools and agents', outline: ['Tool calling', 'The agent loop', 'Planning and memory', 'MCP servers'] },
      { id: 'rag', title: 'Grounding in your data', outline: ['Embeddings', 'Vector search', 'RAG with citations'] },
      { id: 'safe', title: 'Safe and reliable agents', outline: ['Guardrails', 'Human in the loop', 'Evaluation sets', 'Monitoring'] },
      { id: 'multi', title: 'Multi-agent systems', outline: ['Orchestrator and workers', 'Hand-offs', 'When not to use agents'] },
    ],
    labs: [
      { id: 'faq-bot', title: 'Project: Company FAQ agent', text: 'Answers only from approved documents and cites them.' },
      { id: 'invoice', title: 'Project: Invoice workflow agent', text: 'Reads invoices, fills a form, flags odd ones for a human.' },
    ],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },
  {
    code: 'AI-410', slug: 'ai-410', name: 'AI Data Analytics with Python', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'AI Data Analytics Practitioner', icon: '📊', track: 'ai', hours: 16,
    blurb: 'Analyse data with Python and AI together: pandas for the facts, AI for questions in plain English, anomaly spotting, forecasts and auto-written reports you can check.',
    audience: 'Analysts and developers who want AI to speed up analysis without trusting it blindly.',
    prerequisites: ['PY-101 Python Core', 'PY-401 helps'],
    objectives: ['Clean and explore data with pandas', 'Ask questions of data in plain English and verify the answer', 'Spot anomalies and forecast trends', 'Generate a report and check every number'],
    modules: [
      { id: 'pandas', title: 'Data with pandas', outline: ['Loading data', 'Cleaning', 'Grouping and joining'] },
      { id: 'ask', title: 'Ask your data', outline: ['Natural-language questions to pandas', 'Checking AI answers', 'Charts on request'] },
      { id: 'patterns', title: 'Patterns and predictions', outline: ['Anomaly detection', 'Simple forecasting', 'Explaining results'] },
      { id: 'report', title: 'AI-written reports', outline: ['Summaries with numbers', 'Fact-checking the summary', 'Dashboards'] },
    ],
    labs: [{ id: 'sales-ai', title: 'Project: Ask-your-sales-data assistant', text: 'Type a question, get a chart and an answer with the numbers behind it.' }],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },
  {
    code: 'PY-701', slug: 'py-701', name: 'Python Expert Engineering', tier: 'Expert', difficulty: 'Advanced', status: 'planned',
    credential: 'Python Expert Developer', icon: '🏗️', track: 'python', hours: 24,
    blurb: 'Async, performance profiling, packaging, typing, architecture and deploying Python services to the cloud.',
    audience: 'Experienced Python developers moving into senior and lead roles.',
    prerequisites: ['PY-101 Python Core', 'Production experience helps'],
    objectives: ['Profile and speed up Python code', 'Design a maintainable service', 'Deploy and observe Python in production'],
    modules: [
      { id: 'async', title: 'Concurrency', outline: ['asyncio', 'Threads vs processes'] },
      { id: 'perf', title: 'Performance', outline: ['Profiling', 'Memory'] },
      { id: 'prod', title: 'Production', outline: ['Packaging', 'Containers', 'Observability'] },
    ],
    labs: [{ id: 'prod-ai', title: 'Lab: Production-ready AI service', text: 'Ship an API with tests, CI, logging and a container.' }],
    exam: { questions: 50, minutes: 60, pass: 70 },
  },
];

export const pyCourse = (slug: string) => PY_COURSES.find((c) => c.slug === slug);
export const livePyCourses = PY_COURSES.filter((c) => c.status === 'live');
