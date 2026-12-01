/**
 * Python career paths (/python/careers/<slug>/). Each one maps a real job role to the
 * courses (codes in courses.ts), tools (tools.ts), projects, portfolio and interview prep
 * it needs. Responsibilities and skills describe the role as it is commonly advertised;
 * no salary figures, because they change by country and month.
 */
export interface Career {
  slug: string;
  title: string;
  icon: string;
  kind: 'career' | 'kids';
  /** One line for cards. */
  tagline: string;
  /** 2–3 sentences: what the role is. Also the 30-second answer. */
  intro: string;
  dayInLife: string[];
  responsibilities: string[];
  skills: { name: string; level: 'Core' | 'Important' | 'Useful' }[];
  /** Python topics the role leans on. */
  concepts: string[];
  /** Course codes, in study order. */
  roadmap: string[];
  tools: string[];
  projects: { title: string; text: string }[];
  portfolio: string[];
  interview: string[];
  /** For the "find your path" picker. */
  likes: ('build' | 'data' | 'automate' | 'ai' | 'cloud' | 'secure' | 'web' | 'play')[];
  related: string[];
}

export const CAREERS: Career[] = [
  {
    slug: 'young-coder', title: 'Young Coder (ages 8–14)', icon: '🚀', kind: 'kids',
    tagline: 'Robots, drawings and mini games. Learn to think like a programmer while playing.',
    intro: 'A path for children who are curious about how games and apps work. Every step is a short mission: move a robot, draw a pattern, build a tiny game, earn a badge. No job talk, just the joy of making the computer do what you say.',
    dayInLife: ['Pick a mission (5–10 minutes)', 'Write a few lines and press Run', 'Watch the robot move, or the picture appear', 'Earn XP and a badge, then show someone'],
    responsibilities: ['Have fun', 'Try things, even if they break', 'Explain your program to a friend or parent'],
    skills: [{ name: 'Giving exact instructions', level: 'Core' }, { name: 'Loops (repeat)', level: 'Core' }, { name: 'Choices (if)', level: 'Important' }, { name: 'Finding and fixing mistakes', level: 'Important' }],
    concepts: ['print and variables', 'for and while loops', 'if / else', 'functions as "new commands"', 'random numbers'],
    roadmap: ['KD-100', 'PY-101', 'GD-301'],
    tools: ['vscode'],
    projects: [
      { title: 'Robot Maze', text: 'Five levels: from moving forward to solving a spiral with one smart rule.' },
      { title: 'Guess the number', text: 'The computer picks a number; you get hints until you win.' },
      { title: 'My own quiz', text: 'Ask friends five questions and keep score.' },
    ],
    portfolio: ['A screenshot of every finished mission', 'One game a friend has played', 'A badge collection'],
    interview: ['What is a loop? Show one.', 'Why did your robot crash, and how did you fix it?', 'What would you build next?'],
    likes: ['play'],
    related: ['python-software-developer'],
  },
  {
    slug: 'python-software-developer', title: 'Python Software Developer', icon: '💻', kind: 'career',
    tagline: 'Write, test and maintain the Python programs a business runs on.',
    intro: 'A Python software developer turns requirements into working, tested code. They build features, fix bugs, review colleagues\' code and keep applications healthy over years, often with AI assistants writing the first draft that they then check.',
    dayInLife: ['Stand-up: what you did, what is next', 'Pick a ticket and write the code and tests', 'Review a colleague\'s pull request', 'Fix a bug reported by a user'],
    responsibilities: ['Build features from user stories', 'Write unit and integration tests', 'Review code and keep it readable', 'Debug production issues', 'Document what you build'],
    skills: [{ name: 'Core Python and OOP', level: 'Core' }, { name: 'Testing with pytest', level: 'Core' }, { name: 'Git and code review', level: 'Core' }, { name: 'SQL', level: 'Important' }, { name: 'APIs', level: 'Important' }, { name: 'Docker', level: 'Useful' }],
    concepts: ['functions and modules', 'classes and dataclasses', 'exceptions', 'files and JSON', 'typing', 'packaging'],
    roadmap: ['PY-101', 'TL-110', 'PY-320', 'PY-701'],
    tools: ['vscode', 'pycharm', 'git', 'github', 'pytest', 'sql', 'docker'],
    projects: [
      { title: 'Student management system', text: 'A command-line app with classes, a database and full tests.' },
      { title: 'Expense tracker', text: 'Categories, monthly totals and CSV export.' },
      { title: 'Library package', text: 'Publish a small, documented Python package.' },
    ],
    portfolio: ['3 GitHub repos with READMEs and tests', 'One project with a CI badge', 'A short write-up of a bug you fixed and why'],
    interview: ['What is the difference between a list and a tuple?', 'How do you test code that calls a database?', 'Explain a time you refactored messy code.', 'What happens when you import a module?'],
    likes: ['build'],
    related: ['python-backend-developer', 'python-full-stack-developer'],
  },
  {
    slug: 'python-automation-engineer', title: 'Python Automation Engineer', icon: '⚙️', kind: 'career',
    tagline: 'Remove repetitive work: reports, files, emails, data entry and tests run themselves.',
    intro: 'An automation engineer finds work people repeat every day and replaces it with reliable scripts. Excel reports, file handling, email, web data and test runs are the usual targets. The best ones save teams hundreds of hours a year.',
    dayInLife: ['Watch how a team does a manual task', 'Script it and handle the odd cases', 'Schedule it and add logging', 'Show the team the time saved'],
    responsibilities: ['Automate reports and data entry', 'Build scripts that run unattended', 'Handle errors and alert a human', 'Keep scripts documented and maintained'],
    skills: [{ name: 'Files, Excel and CSV', level: 'Core' }, { name: 'APIs and JSON', level: 'Core' }, { name: 'Error handling and logging', level: 'Core' }, { name: 'Scheduling', level: 'Important' }, { name: 'Test automation', level: 'Useful' }],
    concepts: ['pathlib and os', 'openpyxl and csv', 'requests', 'exceptions', 'logging', 'datetime'],
    roadmap: ['PY-101', 'TL-110', 'PY-310', 'AI-601'],
    tools: ['vscode', 'git', 'github', 'postman', 'pandas', 'azure'],
    projects: [
      { title: 'Monthly Excel report robot', text: 'Merge 40 branch spreadsheets into one report and email it.' },
      { title: 'Invoice folder organiser', text: 'Rename and file PDFs by vendor and date.' },
      { title: 'Website uptime checker', text: 'Check pages every 5 minutes and alert on failure.' },
    ],
    portfolio: ['Before/after time saved for each script', 'A scheduled job with logs', 'A README a non-developer can follow'],
    interview: ['How would you automate a report that arrives as 40 Excel files?', 'What happens if your script fails at 3 a.m.?', 'How do you avoid overwriting a file by mistake?'],
    likes: ['automate'],
    related: ['devops-automation-engineer', 'data-analyst'],
  },
  {
    slug: 'python-backend-developer', title: 'Python Backend Developer', icon: '🔌', kind: 'career',
    tagline: 'Build the server side: APIs, databases, authentication and business logic.',
    intro: 'A backend developer builds the part of an app you never see: the APIs that web and mobile apps call, the database behind them and the rules that keep data correct and secure. FastAPI, Django and Flask are the common Python choices.',
    dayInLife: ['Design an endpoint with the front-end team', 'Write it with validation and tests', 'Tune a slow database query', 'Check logs for errors after a release'],
    responsibilities: ['Design and build REST APIs', 'Model and query data', 'Secure endpoints', 'Write tests and API docs', 'Monitor performance'],
    skills: [{ name: 'FastAPI / Django / Flask', level: 'Core' }, { name: 'SQL and ORMs', level: 'Core' }, { name: 'HTTP and REST', level: 'Core' }, { name: 'Authentication', level: 'Important' }, { name: 'Docker', level: 'Important' }, { name: 'Cloud deployment', level: 'Useful' }],
    concepts: ['classes and dataclasses', 'type hints', 'async basics', 'exceptions', 'JSON', 'testing'],
    roadmap: ['PY-101', 'TL-110', 'PY-320', 'PY-510'],
    tools: ['vscode', 'pycharm', 'fastapi', 'django', 'flask', 'sql', 'postman', 'docker', 'git', 'github'],
    projects: [
      { title: 'Employee management REST API', text: 'CRUD, search, roles, tests and OpenAPI docs.' },
      { title: 'URL shortener', text: 'Short links, click counts and rate limiting.' },
      { title: 'Booking API', text: 'Time slots, double-booking protection and email confirmations.' },
    ],
    portfolio: ['An API with live docs', 'A Postman collection', 'Tests that run in CI', 'A deployed demo'],
    interview: ['What is the difference between PUT and PATCH?', 'How do you stop two people booking the same slot?', 'How would you secure this endpoint?', 'Explain an N+1 query.'],
    likes: ['build', 'web'],
    related: ['api-developer', 'python-full-stack-developer', 'python-cloud-engineer'],
  },
  {
    slug: 'api-developer', title: 'API Developer', icon: '🔗', kind: 'career',
    tagline: 'Design the contracts that let systems talk: clear, versioned, secure APIs.',
    intro: 'An API developer specialises in the interfaces between systems. They design endpoints other teams depend on, keep them stable as they change, document them well and integrate third-party APIs such as payments, maps and AI models.',
    dayInLife: ['Agree a contract with a consuming team', 'Build and document the endpoint', 'Integrate a partner\'s API', 'Version a breaking change safely'],
    responsibilities: ['API design and versioning', 'Integrations with third parties', 'Documentation (OpenAPI)', 'Rate limits and security', 'Contract tests'],
    skills: [{ name: 'REST design', level: 'Core' }, { name: 'FastAPI', level: 'Core' }, { name: 'OpenAPI', level: 'Core' }, { name: 'OAuth and tokens', level: 'Important' }, { name: 'Webhooks', level: 'Important' }, { name: 'GraphQL', level: 'Useful' }],
    concepts: ['requests and httpx', 'JSON and validation', 'error handling', 'retries and timeouts', 'async'],
    roadmap: ['PY-101', 'TL-110', 'PY-320', 'PY-510'],
    tools: ['fastapi', 'postman', 'vscode', 'git', 'github', 'docker', 'azure'],
    projects: [
      { title: 'Weather aggregator API', text: 'Combine two public APIs, cache results and handle outages.' },
      { title: 'Payments webhook receiver', text: 'Verify signatures, deduplicate events and update orders.' },
    ],
    portfolio: ['Published OpenAPI docs', 'A versioned API with a changelog', 'An integration that handles failures gracefully'],
    interview: ['How do you version an API without breaking clients?', 'What is idempotency and why does it matter for payments?', 'How do you handle a slow third-party API?'],
    likes: ['web', 'build'],
    related: ['python-backend-developer', 'ai-application-developer'],
  },
  {
    slug: 'python-full-stack-developer', title: 'Python Full-Stack Developer', icon: '🌐', kind: 'career',
    tagline: 'Build whole products: the pages people use and the Python that powers them.',
    intro: 'A full-stack developer builds both sides of a web app: the pages and forms people use, and the Python server and database behind them. Django is the most common Python route, with JavaScript on the front end.',
    dayInLife: ['Build a form and the view that saves it', 'Fix a layout bug on mobile', 'Add a database field and migration', 'Deploy the update'],
    responsibilities: ['Pages, forms and user flows', 'Server logic and data', 'Sign-in and permissions', 'Deployment and fixes'],
    skills: [{ name: 'Django', level: 'Core' }, { name: 'HTML, CSS and JavaScript', level: 'Core' }, { name: 'SQL', level: 'Core' }, { name: 'APIs', level: 'Important' }, { name: 'Deployment', level: 'Important' }],
    concepts: ['classes', 'templates', 'forms and validation', 'sessions', 'testing'],
    roadmap: ['PY-101', 'TL-110', 'PY-320', 'PY-330'],
    tools: ['django', 'vscode', 'sql', 'git', 'github', 'docker', 'azure'],
    projects: [
      { title: 'Appointment booking app', text: 'Customers book, staff confirm, emails go out.' },
      { title: 'Team task board', text: 'Boards, cards, users and comments.' },
    ],
    portfolio: ['A deployed app with a demo login', 'Screenshots on phone and desktop', 'A README with the architecture'],
    interview: ['Walk me through what happens when someone submits a form.', 'How do you stop one user seeing another\'s data?', 'How do you keep pages fast?'],
    likes: ['web', 'build'],
    related: ['python-backend-developer', 'python-software-developer'],
  },
  {
    slug: 'data-analyst', title: 'Data Analyst', icon: '📈', kind: 'career',
    tagline: 'Turn messy business data into clear answers, charts and dashboards.',
    intro: 'A data analyst answers business questions with data: which product sells best, why sign-ups dropped, where costs grow. Python with pandas, SQL and a dashboard tool such as Power BI does most of the work.',
    dayInLife: ['A manager asks why sales dipped', 'Pull data with SQL', 'Clean and explore it in a notebook', 'Present a chart and a recommendation'],
    responsibilities: ['Query and clean data', 'Analyse trends', 'Build reports and dashboards', 'Explain findings to non-technical people'],
    skills: [{ name: 'SQL', level: 'Core' }, { name: 'pandas', level: 'Core' }, { name: 'Charts', level: 'Core' }, { name: 'Power BI or similar', level: 'Important' }, { name: 'Statistics basics', level: 'Important' }, { name: 'Excel', level: 'Useful' }],
    concepts: ['lists and dicts', 'pandas DataFrames', 'groupby', 'dates', 'matplotlib'],
    roadmap: ['PY-101', 'PY-401', 'PY-410', 'AI-410'],
    tools: ['jupyter', 'pandas', 'sql', 'powerbi', 'vscode', 'git'],
    projects: [
      { title: 'Retail sales dashboard', text: 'Best products, regions and months, with a recommendation.' },
      { title: 'Customer churn report', text: 'Who leaves, when, and what they have in common.' },
    ],
    portfolio: ['2 notebooks that tell a story', 'A dashboard screenshot with insights', 'A one-page summary for a manager'],
    interview: ['How do you handle missing values?', 'Explain a JOIN to a non-technical manager.', 'Show me how you\'d find the top 5 products per region.'],
    likes: ['data'],
    related: ['data-scientist', 'python-automation-engineer'],
  },
  {
    slug: 'data-scientist', title: 'Data Scientist', icon: '🔬', kind: 'career',
    tagline: 'Use statistics and machine learning to predict, explain and decide.',
    intro: 'A data scientist goes beyond reporting: they build models that predict what will happen and test whether a change really worked. Strong Python, statistics and clear communication matter as much as algorithms.',
    dayInLife: ['Frame the question with the business', 'Prepare features from raw data', 'Train and evaluate a model', 'Explain the result and its limits'],
    responsibilities: ['Exploratory analysis', 'Model building and evaluation', 'Experiments and A/B tests', 'Communicating uncertainty'],
    skills: [{ name: 'pandas and NumPy', level: 'Core' }, { name: 'Statistics', level: 'Core' }, { name: 'scikit-learn', level: 'Core' }, { name: 'SQL', level: 'Important' }, { name: 'Model deployment', level: 'Useful' }],
    concepts: ['NumPy arrays', 'pandas', 'functions', 'classes', 'plotting'],
    roadmap: ['PY-101', 'PY-401', 'PY-410', 'AI-501'],
    tools: ['jupyter', 'pandas', 'sql', 'vscode', 'git', 'azure', 'gcp'],
    projects: [
      { title: 'House price model', text: 'Predict prices, explain which features matter.' },
      { title: 'A/B test analysis', text: 'Did the new checkout really increase sales?' },
    ],
    portfolio: ['A model with honest evaluation', 'A notebook explaining trade-offs', 'A small deployed prediction API'],
    interview: ['What is overfitting and how do you spot it?', 'Precision or recall: which matters for fraud, and why?', 'How would you explain a model to a manager?'],
    likes: ['data', 'ai'],
    related: ['ai-ml-engineer', 'data-analyst'],
  },
  {
    slug: 'ai-ml-engineer', title: 'AI and Machine Learning Engineer', icon: '🧠', kind: 'career',
    tagline: 'Train, evaluate and ship machine-learning models that run reliably in production.',
    intro: 'An ML engineer takes models from a notebook into production: training pipelines, evaluation, serving, monitoring and retraining. Python is the language of nearly every ML library and platform.',
    dayInLife: ['Check last night\'s training run', 'Improve a feature pipeline', 'Compare two models on held-out data', 'Ship the winner behind an API'],
    responsibilities: ['Data and training pipelines', 'Model evaluation', 'Serving models as APIs', 'Monitoring drift', 'Responsible AI checks'],
    skills: [{ name: 'scikit-learn / PyTorch', level: 'Core' }, { name: 'Evaluation', level: 'Core' }, { name: 'APIs and Docker', level: 'Important' }, { name: 'Cloud ML', level: 'Important' }, { name: 'MLOps', level: 'Useful' }],
    concepts: ['NumPy', 'classes', 'generators', 'packaging', 'testing'],
    roadmap: ['PY-101', 'PY-401', 'AI-501', 'PY-510'],
    tools: ['jupyter', 'pandas', 'fastapi', 'docker', 'azure', 'aws', 'gcp', 'git', 'github'],
    projects: [
      { title: 'Image classifier service', text: 'Train, evaluate and serve a model behind an API.' },
      { title: 'Model monitoring', text: 'Detect when live data drifts from training data.' },
    ],
    portfolio: ['A model served from a container', 'An evaluation report', 'A responsible-AI note: risks and mitigations'],
    interview: ['How do you know a model is ready for production?', 'What is data drift?', 'How do you version models and data?'],
    likes: ['ai', 'data'],
    related: ['ai-application-developer', 'data-scientist'],
  },
  {
    slug: 'ai-application-developer', title: 'AI Application Developer', icon: '🤖', kind: 'career',
    tagline: 'Build apps on top of AI models: chatbots, assistants, agents and smart features.',
    intro: 'An AI application developer builds products that use AI models through APIs: chatbots that answer from company documents, assistants that fill forms, agents that call tools. The skill is less training models and more designing prompts, retrieval, guardrails and evaluation.',
    dayInLife: ['Improve a chatbot\'s answers from real questions', 'Add a tool the agent can call', 'Write evaluation tests for answers', 'Add guardrails for unsafe requests'],
    responsibilities: ['Integrate model APIs', 'Retrieval over company data (RAG)', 'Prompt and tool design', 'Evaluation and safety', 'Cost and latency control'],
    skills: [{ name: 'Model APIs', level: 'Core' }, { name: 'Python APIs (FastAPI)', level: 'Core' }, { name: 'Prompting and evaluation', level: 'Core' }, { name: 'Vector search / RAG', level: 'Important' }, { name: 'Responsible AI', level: 'Important' }],
    concepts: ['requests and JSON', 'async', 'classes', 'exceptions', 'testing'],
    roadmap: ['PY-101', 'TL-110', 'PY-320', 'AI-601', 'AI-501'],
    tools: ['ai', 'fastapi', 'vscode', 'postman', 'azure', 'docker', 'git', 'github'],
    projects: [
      { title: 'Company FAQ chatbot', text: 'Answers only from approved documents and cites them.' },
      { title: 'Invoice extraction agent', text: 'Reads invoices, fills a form, flags odd ones for a human.' },
    ],
    portfolio: ['A chatbot demo with citations', 'An evaluation set and scores', 'A safety note: what it refuses and why'],
    interview: ['How do you stop a chatbot making things up?', 'How would you evaluate answer quality?', 'How do you control cost per request?'],
    likes: ['ai', 'build'],
    related: ['ai-ml-engineer', 'python-backend-developer'],
  },
  {
    slug: 'python-cloud-engineer', title: 'Python Cloud Engineer', icon: '☁️', kind: 'career',
    tagline: 'Run Python in the cloud: deploy, scale, secure and automate cloud services.',
    intro: 'A Python cloud engineer gets applications running reliably on Azure, AWS or Google Cloud and automates the cloud itself with Python SDKs. They care about deployment, identity, cost and what happens when something fails.',
    dayInLife: ['Deploy a new version with zero downtime', 'Write a script to tag and clean up resources', 'Move a secret into Key Vault', 'Review the monthly cloud bill'],
    responsibilities: ['Deploy and scale apps', 'Serverless functions', 'Identity and secrets', 'Automation with cloud SDKs', 'Cost and reliability'],
    skills: [{ name: 'Azure / AWS / GCP', level: 'Core' }, { name: 'Python SDKs', level: 'Core' }, { name: 'Docker', level: 'Important' }, { name: 'Networking basics', level: 'Important' }, { name: 'Infrastructure as code', level: 'Useful' }],
    concepts: ['modules and packages', 'environment variables', 'exceptions and retries', 'logging', 'JSON'],
    roadmap: ['PY-101', 'TL-110', 'PY-320', 'PY-510', 'PY-520'],
    tools: ['azure', 'aws', 'gcp', 'docker', 'vscode', 'git', 'github'],
    projects: [
      { title: 'Deploy the employee API to Azure', text: 'App Service, database, Key Vault and monitoring.' },
      { title: 'Serverless file processor', text: 'An Azure Function that resizes uploads and logs the work.' },
    ],
    portfolio: ['A live cloud deployment', 'An architecture diagram', 'A cost estimate you can defend'],
    interview: ['App Service, Functions or containers: when would you pick each?', 'How do you keep secrets out of code?', 'What happens when a region fails?'],
    likes: ['cloud'],
    related: ['devops-automation-engineer', 'python-backend-developer'],
  },
  {
    slug: 'devops-automation-engineer', title: 'DevOps Automation Engineer', icon: '🔄', kind: 'career',
    tagline: 'Automate build, test, deploy and monitor so teams ship safely and often.',
    intro: 'A DevOps automation engineer builds the pipelines and scripts that take code from a pull request to production and keep it healthy there. Python is the glue for tooling, checks and operations work.',
    dayInLife: ['A pipeline failed: find out why', 'Add a security scan to CI', 'Script a routine maintenance task', 'Tune an alert that fires too often'],
    responsibilities: ['CI/CD pipelines', 'Containers', 'Infrastructure scripts', 'Monitoring and alerting', 'Incident follow-ups'],
    skills: [{ name: 'CI/CD (GitHub Actions, Azure DevOps)', level: 'Core' }, { name: 'Docker', level: 'Core' }, { name: 'Python scripting', level: 'Core' }, { name: 'Linux', level: 'Important' }, { name: 'Cloud', level: 'Important' }, { name: 'Kubernetes', level: 'Useful' }],
    concepts: ['subprocess', 'files and paths', 'logging', 'argparse', 'exceptions'],
    roadmap: ['PY-101', 'TL-110', 'PY-310', 'PY-520', 'PY-510'],
    tools: ['git', 'github', 'docker', 'azure', 'aws', 'vscode', 'pytest'],
    projects: [
      { title: 'Deploy-on-merge pipeline', text: 'Test, build a container, deploy, roll back on failure.' },
      { title: 'Health dashboard script', text: 'Check services and post a daily summary.' },
    ],
    portfolio: ['A repo with a working pipeline', 'A runbook for one incident', 'A Dockerfile you can explain line by line'],
    interview: ['How do you roll back a bad release?', 'What should a CI pipeline check before deploy?', 'How do you avoid alert fatigue?'],
    likes: ['automate', 'cloud'],
    related: ['python-cloud-engineer', 'python-automation-engineer'],
  },
  {
    slug: 'cybersecurity-automation-developer', title: 'Cybersecurity Automation Developer', icon: '🛡️', kind: 'career',
    tagline: 'Automate defence: log analysis, alerting, configuration checks and incident reports.',
    intro: 'A security automation developer writes Python that helps defenders: it reads huge log files, spots suspicious patterns, checks systems against security baselines and drafts incident reports. This path is about protecting systems you are responsible for.',
    dayInLife: ['Review overnight alerts', 'Improve a detection rule', 'Automate a weekly configuration check', 'Write up an incident timeline'],
    responsibilities: ['Log parsing and detection', 'Alert triage automation', 'Configuration and patch checks', 'Incident reporting', 'Working with the security team'],
    skills: [{ name: 'Log analysis', level: 'Core' }, { name: 'Regular expressions', level: 'Core' }, { name: 'Python scripting', level: 'Core' }, { name: 'Networking basics', level: 'Important' }, { name: 'SIEM tools', level: 'Useful' }],
    concepts: ['files at scale', 're module', 'datetime windows', 'hashlib', 'JSON', 'exceptions'],
    roadmap: ['PY-101', 'PY-310', 'PY-530', 'PY-510'],
    tools: ['vscode', 'git', 'github', 'azure', 'docker'],
    projects: [
      { title: 'Sign-in monitor', text: 'Flag accounts with bursts of failed sign-ins.' },
      { title: 'File integrity checker', text: 'Hash important files and report changes.' },
    ],
    portfolio: ['A detection script with sample logs', 'An incident report write-up', 'A note on false positives and how you reduced them'],
    interview: ['How would you detect a password-spraying attack in logs?', 'What is a hash and why use it for integrity?', 'How do you reduce false positives?'],
    likes: ['secure', 'automate'],
    related: ['devops-automation-engineer', 'python-automation-engineer'],
  },
];

export const careerBySlug = (slug: string) => CAREERS.find((c) => c.slug === slug);
