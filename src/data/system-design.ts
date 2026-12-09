/**
 * System Design hub: topic groups and their topics (New MSDEVBUILD.md, 8.6).
 * A topic with `href` is published; without one it shows as "coming soon".
 * Add the page under src/pages/system-design/<group>/<topic> and set href.
 */
export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Topic {
  title: string;
  level: Level;
  href?: string;
}

export interface TopicGroup {
  id: string;
  title: string;
  icon: string;
  summary: string;
  topics: Topic[];
}

export const SYSTEM_DESIGN: TopicGroup[] = [
  {
    id: 'fundamentals',
    title: 'Fundamentals',
    icon: '◎',
    summary: 'The vocabulary every design discussion uses, and how to estimate before you draw.',
    topics: [
      { title: 'Scalability: vertical vs horizontal', level: 'Beginner' },
      { title: 'Latency vs throughput', level: 'Beginner' },
      { title: 'Availability and SLAs', level: 'Beginner' },
      { title: 'CAP and PACELC', level: 'Intermediate' },
      { title: 'Consistency models', level: 'Intermediate' },
      { title: 'Back-of-the-envelope estimation', level: 'Intermediate' },
    ],
  },
  {
    id: 'building-blocks',
    title: 'Building blocks',
    icon: '▦',
    summary: 'The components that appear in almost every architecture diagram, and when to reach for each.',
    topics: [
      { title: 'DNS and load balancers', level: 'Beginner' },
      { title: 'CDN and edge caching', level: 'Beginner' },
      { title: 'Caching strategies', level: 'Intermediate' },
      { title: 'API gateway and rate limiting', level: 'Intermediate' },
      { title: 'SQL vs NoSQL', level: 'Beginner' },
      { title: 'Replication and sharding', level: 'Advanced' },
      { title: 'Consistent hashing', level: 'Advanced' },
      { title: 'Message queues and streams', level: 'Intermediate' },
      { title: 'Object storage and search', level: 'Intermediate' },
    ],
  },
  {
    id: 'patterns',
    title: 'Architecture patterns',
    icon: '⬡',
    summary: 'Proven shapes for services and data, with the trade-offs nobody puts on the slide.',
    topics: [
      { title: 'Monolith vs microservices', level: 'Beginner' },
      { title: 'Event-driven architecture', level: 'Intermediate' },
      { title: 'CQRS and event sourcing', level: 'Advanced' },
      { title: 'Saga and distributed transactions', level: 'Advanced' },
      { title: 'Circuit breaker, retries and idempotency', level: 'Intermediate' },
      { title: 'Strangler fig migration', level: 'Intermediate' },
    ],
  },
  {
    id: 'reliability',
    title: 'Reliability and operations',
    icon: '◈',
    summary: 'Keeping a system up, knowing when it is not, and recovering when it falls over.',
    topics: [
      { title: 'Observability: logs, metrics, traces', level: 'Beginner' },
      { title: 'SLOs and error budgets', level: 'Intermediate' },
      { title: 'Disaster recovery and backups', level: 'Intermediate' },
      { title: 'Multi-region design', level: 'Advanced' },
      { title: 'Deployment strategies', level: 'Intermediate' },
    ],
  },
  {
    id: 'security',
    title: 'Security design',
    icon: '⛨',
    summary: 'Identity, secrets and isolation designed in from the first diagram.',
    topics: [
      { title: 'Authentication vs authorization', level: 'Beginner' },
      { title: 'OAuth 2.0 and OpenID Connect', level: 'Intermediate' },
      { title: 'Secrets management', level: 'Intermediate' },
      { title: 'Zero trust', level: 'Advanced' },
      { title: 'Multi-tenant isolation', level: 'Advanced' },
    ],
  },
  {
    id: 'case-studies',
    title: 'Case studies',
    icon: '✎',
    summary: 'Classic interview and real-world systems, designed end to end.',
    topics: [
      { title: 'URL shortener', level: 'Beginner' },
      { title: 'Rate limiter', level: 'Intermediate' },
      { title: 'Chat system', level: 'Intermediate' },
      { title: 'News feed', level: 'Intermediate' },
      { title: 'Notification service', level: 'Intermediate' },
      { title: 'Search autocomplete', level: 'Intermediate' },
      { title: 'Payment system', level: 'Advanced' },
      { title: 'Video streaming', level: 'Advanced' },
      { title: 'Ride-hailing', level: 'Advanced', href: '/system-design/mobile/taxi-booking/' },
    ],
  },
  {
    id: 'ai',
    title: 'AI system design',
    icon: '✦',
    summary: 'Designing with LLMs in the loop: retrieval, agents, cost, latency and guardrails.',
    topics: [
      { title: 'RAG pipelines', level: 'Intermediate', href: '/system-design/ai/rag-assistant/' },
      { title: 'LLM gateway', level: 'Intermediate', href: '/system-design/ai/llm-gateway/' },
      { title: 'AI System Design: real AI products', level: 'Intermediate', href: '/system-design/ai/' },
      { title: 'AI shopping agent: the full design', level: 'Intermediate', href: '/system-design/ai-shopping-agent/' },
      { title: 'Agent architectures', level: 'Advanced', href: '/system-design/ai-shopping-agent/one-agent-or-many/' },
      { title: 'Evaluation and guardrails', level: 'Advanced', href: '/system-design/ai-shopping-agent/guardrails/' },
      { title: 'Cost and latency control', level: 'Intermediate', href: '/system-design/ai-shopping-agent/cost-and-latency/' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile and client design',
    icon: '▯',
    summary: 'Apps that work offline, sync safely and talk to APIs built for phones.',
    topics: [
      { title: 'Mobile System Design: taxi booking and more', level: 'Intermediate', href: '/system-design/mobile/' },
      { title: 'Taxi booking app: the overall design', level: 'Intermediate', href: '/system-design/mobile/taxi-booking/overall-design/' },
      { title: 'Offline-first sync', level: 'Intermediate' },
      { title: 'Push notifications at scale', level: 'Intermediate' },
      { title: '.NET MAUI and Flutter app architecture', level: 'Intermediate' },
      { title: 'API design for mobile clients', level: 'Beginner' },
    ],
  },
  {
    id: 'azure',
    title: 'Azure mapping',
    icon: '☁',
    summary: 'Every pattern above, mapped to the Azure services that implement it.',
    topics: [
      { title: 'Azure building blocks cheat sheet', level: 'Beginner' },
      { title: 'Azure reference architectures', level: 'Intermediate' },
      { title: 'Well-Architected Framework in practice', level: 'Advanced' },
    ],
  },
];

export const topicCount = SYSTEM_DESIGN.reduce((n, g) => n + g.topics.length, 0);
