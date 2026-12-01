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
  track: 'python' | 'ai' | 'games';
  modules: PyModule[];
  labs: { id: string; title: string; text: string; href?: string }[];
  exam?: { questions: number; minutes: number; pass: number };
}

export const DISCLAIMER =
  'PY-101, AI-501, GD-301 and the other codes here are MSDEVBUILD course codes. They are not official Microsoft or Python Software Foundation certifications.';

/** Date the content was last reviewed. Shown on pages and used for sitemap/llms freshness. */
export const PY_UPDATED = '2026-12-01';

export const PY_COURSES: PyCourse[] = [
  {
    code: 'PY-101', slug: 'py-101', name: 'Python Fundamentals', tier: 'Foundation', difficulty: 'Beginner', status: 'live',
    credential: 'Python Foundations Certificate', icon: '🐍', track: 'python', hours: 6,
    blurb: 'Start from zero: print, variables, data types, operators, strings and input. Every lesson runs real Python in your browser.',
    audience: 'Anyone who has never written code, and anyone who copies AI-generated Python without being sure what it does.',
    prerequisites: ['None. A laptop, tablet or phone with a modern browser is enough.'],
    objectives: [
      'Write and run Python programs without installing anything',
      'Store values in variables and pick the right data type',
      'Use arithmetic, comparison and logical operators',
      'Format text with f-strings and read input from the user',
      'Read a Python error message and fix the line it points to',
    ],
    modules: [
      { id: 'getting-started', title: 'Getting started with Python', lessons: ['what-is-python', 'print-and-first-program', 'comments'] },
      { id: 'variables-and-types', title: 'Variables and data types', lessons: ['variables', 'data-types', 'type-conversion'] },
      { id: 'operators', title: 'Operators', lessons: ['arithmetic-operators', 'comparison-and-logical-operators'] },
      { id: 'text-and-input', title: 'Strings and input', lessons: ['strings-and-f-strings', 'user-input'] },
    ],
    labs: [
      { id: 'calculator', title: 'Lab 01: Calculator', text: 'Variables, input and operators in one small program. It is the challenge at the end of the user input lesson.', href: '/python/py-101/user-input/#challenge' },
      { id: 'robot', title: 'Game lab: Robot Maze', text: 'Steer a robot through five mazes with Python commands. Later levels need loops.', href: '/python/labs/robot-maze/' },
    ],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },
  {
    code: 'PY-201', slug: 'py-201', name: 'Python Logic & Programming', tier: 'Associate', difficulty: 'Beginner', status: 'planned',
    credential: 'Python Programming Associate', icon: '🔁', track: 'python', hours: 10,
    blurb: 'Make decisions and repeat work: if/else, loops, functions, lists, dictionaries, sets and tuples.',
    audience: 'Learners who finished PY-101 or already know variables and print.',
    prerequisites: ['PY-101 or equivalent'],
    objectives: ['Control program flow with conditions and loops', 'Write reusable functions', 'Choose between list, dict, set and tuple'],
    modules: [
      { id: 'conditions', title: 'Conditions', outline: ['if, elif, else', 'Nested conditions', 'match statements'] },
      { id: 'loops', title: 'Loops', outline: ['for loops and range', 'while loops', 'break and continue'] },
      { id: 'functions', title: 'Functions', outline: ['Defining functions', 'Parameters and return values', 'Scope'] },
      { id: 'collections', title: 'Data structures', outline: ['Lists', 'Dictionaries', 'Sets and tuples', 'Comprehensions'] },
    ],
    labs: [{ id: 'atm', title: 'Lab: ATM simulation', text: 'Balance, withdraw and PIN checks with loops and functions.' }],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },
  {
    code: 'PY-301', slug: 'py-301', name: 'Python Application Development', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'Python Application Developer', icon: '🧱', track: 'python', hours: 16,
    blurb: 'Classes and objects, files, error handling, packages, REST APIs with FastAPI, databases and testing with pytest.',
    audience: 'Developers who can write functions and want to build real applications.',
    prerequisites: ['PY-201 or equivalent'],
    objectives: ['Model a domain with classes', 'Build and test a REST API', 'Persist data in a database'],
    modules: [
      { id: 'oop', title: 'Object-oriented Python', outline: ['Classes and objects', 'Inheritance', 'Dataclasses'] },
      { id: 'files-errors', title: 'Files and errors', outline: ['Reading and writing files', 'Exceptions', 'Context managers'] },
      { id: 'apis', title: 'APIs and databases', outline: ['HTTP and JSON', 'FastAPI basics', 'SQL with SQLite'] },
      { id: 'testing', title: 'Testing', outline: ['pytest', 'Fixtures', 'Testing an API'] },
    ],
    labs: [{ id: 'students', title: 'Lab: Student management system', text: 'A CRUD app with classes, a database and tests.' }],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },
  {
    code: 'PY-401', slug: 'py-401', name: 'Python Data Science & Analytics', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'Python Data Analytics Professional', icon: '📊', track: 'python', hours: 18,
    blurb: 'NumPy, pandas, cleaning messy data, grouping, joining and charts that answer business questions.',
    audience: 'Analysts, testers and DBAs moving into data work.',
    prerequisites: ['PY-201 or equivalent'],
    objectives: ['Load, clean and reshape data with pandas', 'Summarise data with groupby', 'Plot results clearly'],
    modules: [
      { id: 'numpy', title: 'NumPy', outline: ['Arrays', 'Vectorised maths'] },
      { id: 'pandas', title: 'pandas', outline: ['DataFrames', 'Cleaning', 'groupby and merge'] },
      { id: 'viz', title: 'Visualisation', outline: ['matplotlib basics', 'Choosing a chart'] },
    ],
    labs: [{ id: 'sales', title: 'Lab: Sales analysis', text: 'Find the best month, region and product from a real-looking sales file.' }],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },
  {
    code: 'GD-301', slug: 'gd-301', name: 'Python Game Development', tier: 'Professional', difficulty: 'Intermediate', status: 'planned',
    credential: 'Python Game Developer', icon: '🎮', track: 'games', hours: 14,
    blurb: 'The game loop, sprites, input, collisions, scoring and levels. Build small 2D games and learn why every game engine works the same way.',
    audience: 'Learners who finished PY-201 and want a fun way to practise classes, loops and state.',
    prerequisites: ['PY-201 or equivalent', 'Classes are helpful (PY-301 module 1)'],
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
    code: 'AI-601', slug: 'ai-601', name: 'Python Intelligent Automation', tier: 'Advanced', difficulty: 'Advanced', status: 'planned',
    credential: 'AI Automation Professional', icon: '🤖', track: 'ai', hours: 18,
    blurb: 'Automate business work with Python: AI APIs, tool calling, agents and workflows you can trust in production.',
    audience: 'Developers and analysts automating real processes with AI.',
    prerequisites: ['PY-301 or equivalent'],
    objectives: ['Build a tool-calling agent', 'Add checks so an agent cannot do damage', 'Schedule and monitor automations'],
    modules: [
      { id: 'apis', title: 'AI APIs', outline: ['Prompts and structured output', 'Tool calling'] },
      { id: 'agents', title: 'Agents', outline: ['Agent loops', 'Guardrails', 'Evaluation'] },
      { id: 'workflows', title: 'Workflows', outline: ['Scheduling', 'Logging and alerts'] },
    ],
    labs: [{ id: 'workflow', title: 'Lab: Invoice workflow', text: 'Read invoices, extract fields, flag the odd ones for a human.' }],
    exam: { questions: 25, minutes: 30, pass: 70 },
  },
  {
    code: 'PY-701', slug: 'py-701', name: 'Python Expert Engineering', tier: 'Expert', difficulty: 'Advanced', status: 'planned',
    credential: 'Python Expert Developer', icon: '🏗️', track: 'python', hours: 24,
    blurb: 'Async, performance profiling, packaging, typing, architecture and deploying Python services to the cloud.',
    audience: 'Experienced Python developers moving into senior and lead roles.',
    prerequisites: ['PY-301 or equivalent', 'Production experience helps'],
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
