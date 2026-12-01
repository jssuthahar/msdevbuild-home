/**
 * Python roadmaps (/python/roadmaps/), drawn as one metro map: every line starts at
 * Python Core (PY-101), then runs through the courses of one area. A course can sit on
 * two lines (an interchange), like AI-410 on AI and Data. Codes must exist in courses.ts
 * and careers in careers.ts (checked by scripts/check-python-lessons.mjs).
 */
export interface PyRoadmap {
  id: string;
  name: string;
  icon: string;
  color: string;
  tagline: string;
  forWho: string;
  /** Courses after Python Core, in order. */
  stations: string[];
  /** Courses before Python Core (the kids' line starts earlier). */
  before?: string[];
  careers: string[];
}

export const CORE = 'PY-101';

export const PY_ROADMAPS: PyRoadmap[] = [
  {
    id: 'ai', name: 'AI', icon: '🤖', color: '#8b5cf6',
    tagline: 'Analyse data with AI, train models, then build AI agents that do real work.',
    forWho: 'You want to build with AI: assistants, agents, smart analytics and machine-learning features.',
    stations: ['AI-410', 'AI-501', 'AI-601'],
    careers: ['ai-application-developer', 'ai-ml-engineer', 'data-scientist'],
  },
  {
    id: 'developer', name: 'Developer', icon: '💻', color: '#0078d4',
    tagline: 'Professional tools, APIs, full web apps, then expert engineering.',
    forWho: 'You want to build software: back ends, APIs and complete web products.',
    stations: ['TL-110', 'PY-320', 'PY-330', 'PY-701'],
    careers: ['python-software-developer', 'python-backend-developer', 'api-developer', 'python-full-stack-developer'],
  },
  {
    id: 'data', name: 'Data', icon: '📊', color: '#10b981',
    tagline: 'NumPy and pandas, dashboards, AI-assisted analytics and machine learning.',
    forWho: 'You like finding answers in numbers and explaining them to people.',
    stations: ['PY-401', 'PY-410', 'AI-410', 'AI-501'],
    careers: ['data-analyst', 'data-scientist'],
  },
  {
    id: 'automation', name: 'Automation & Cloud', icon: '⚙️', color: '#f59e0b',
    tagline: 'Automate office work, run Python in the cloud, ship with DevOps and defend systems.',
    forWho: 'You want to remove repetitive work, or run and protect systems in production.',
    stations: ['TL-110', 'PY-310', 'PY-510', 'PY-520', 'PY-530'],
    careers: ['python-automation-engineer', 'python-cloud-engineer', 'devops-automation-engineer', 'cybersecurity-automation-developer'],
  },
  {
    id: 'games', name: 'Games & Kids', icon: '🎮', color: '#ec4899',
    tagline: 'Young coders start with Code Quest, then everyone can build real games.',
    forWho: 'You are 8–14, or you learn best by making something fun.',
    before: ['KD-100'],
    stations: ['GD-301'],
    careers: ['young-coder'],
  },
];
