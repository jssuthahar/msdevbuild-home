/** Industry tools Python Academy teaches: what each is, and when and why companies use it. */
export interface PyTool { id: string; name: string; icon: string; what: string; when: string }

export const PY_TOOLS: PyTool[] = [
  { id: 'vscode', name: 'VS Code', icon: '🧩', what: 'A free code editor with Python support, a debugger and Git built in.', when: 'Most teams write and debug Python here every day.' },
  { id: 'pycharm', name: 'PyCharm', icon: '🖥️', what: 'An IDE made only for Python, with deep refactoring and test tools.', when: 'Larger Python codebases, Django projects and teams that want everything in one tool.' },
  { id: 'jupyter', name: 'Jupyter Notebook', icon: '📓', what: 'Code, results, charts and notes in one document.', when: 'Exploring data, trying models and sharing analysis with non-developers.' },
  { id: 'git', name: 'Git', icon: '🌿', what: 'Version control: every change saved, compared and undoable.', when: 'On every professional project, from the first line.' },
  { id: 'github', name: 'GitHub', icon: '🐙', what: 'Hosts Git repositories, reviews, issues and automation (Actions).', when: 'Team collaboration, code review, CI/CD and your public portfolio.' },
  { id: 'postman', name: 'Postman', icon: '📮', what: 'Sends requests to APIs and saves them as test collections.', when: 'Building, testing and documenting APIs, and debugging other teams\' APIs.' },
  { id: 'fastapi', name: 'FastAPI', icon: '⚡', what: 'A modern framework for fast, typed, self-documenting APIs.', when: 'New REST APIs and AI model endpoints.' },
  { id: 'flask', name: 'Flask', icon: '🧪', what: 'A small, flexible web framework.', when: 'Small services and tools, and many existing company apps.' },
  { id: 'django', name: 'Django', icon: '🎸', what: 'A full web framework with database, admin and users included.', when: 'Complete web products where speed of building matters.' },
  { id: 'sql', name: 'SQL databases', icon: '🗄️', what: 'PostgreSQL, SQL Server, MySQL and SQLite store business data in tables.', when: 'Almost every app and every data job reads or writes SQL.' },
  { id: 'docker', name: 'Docker', icon: '🐳', what: 'Packages an app with everything it needs into a container.', when: 'So the app runs the same on a laptop, a test server and the cloud.' },
  { id: 'azure', name: 'Microsoft Azure', icon: '☁️', what: 'Microsoft\'s cloud: App Service, Functions, storage, databases and Azure AI.', when: 'Running Python in production, especially in companies on Microsoft 365.' },
  { id: 'aws', name: 'AWS', icon: '🟧', what: 'Amazon\'s cloud: Lambda, S3, EC2 and many more services.', when: 'The most widely used cloud; common in start-ups and large tech firms.' },
  { id: 'gcp', name: 'Google Cloud', icon: '🔷', what: 'Google\'s cloud: Cloud Run, BigQuery and Vertex AI.', when: 'Data-heavy and AI-heavy teams, and companies on Google Workspace.' },
  { id: 'powerbi', name: 'Power BI', icon: '📊', what: 'Microsoft\'s dashboard and reporting tool, which can run Python visuals.', when: 'Sharing data results with managers who live in dashboards.' },
  { id: 'ai', name: 'AI development tools', icon: '🤖', what: 'GitHub Copilot, model APIs (Azure OpenAI and others) and libraries like LangChain.', when: 'Writing code faster, and building chatbots, agents and AI features into apps.' },
  { id: 'pandas', name: 'pandas and NumPy', icon: '🐼', what: 'The standard Python libraries for tables and numbers.', when: 'Any job that cleans, joins or summarises data.' },
  { id: 'pytest', name: 'pytest', icon: '✅', what: 'Python\'s most popular testing framework.', when: 'Every serious codebase, and every CI pipeline.' },
];

export const toolById = (id: string) => PY_TOOLS.find((t) => t.id === id);
