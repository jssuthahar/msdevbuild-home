/**
 * AI section (/ai/): practical AI engineering courses, next to Python and System Design.
 * AI System Design (case studies) stays under /system-design/ai/ and is linked from the hub.
 * Built one course at a time: AIC-101 AI cost optimization is live, AI_PLANNED lists what comes next.
 */
import { AIC_COURSE, aicLessonCount, aicLiveCount } from './cost-optimization';

export const AI_SECTION = { label: 'AI', href: '/ai/' };

export interface AiSectionCourse {
  code: string;
  icon: string;
  title: string;
  line: string;
  teaches: string[];
  href: string;
  lessons: number;
  /** Lessons written so far. */
  live: number;
}

export const AI_SECTION_COURSES: AiSectionCourse[] = [
  { code: AIC_COURSE.code, icon: AIC_COURSE.icon, title: AIC_COURSE.title, line: AIC_COURSE.line, teaches: AIC_COURSE.teaches, href: AIC_COURSE.base!, lessons: aicLessonCount(), live: aicLiveCount() },
];

/** Courses planned for the AI section, shown on the hub as "Coming next" (no page yet, so no link). */
export interface AiPlannedCourse { icon: string; title: string; line: string; teaches: string[] }

export const AI_PLANNED: AiPlannedCourse[] = [
  { icon: '🧠', title: 'How LLMs work', line: 'Tokens, embeddings, context windows and sampling, seen live instead of in formulas.', teaches: ['Tokens', 'Embeddings', 'Temperature'] },
  { icon: '✍️', title: 'Prompt engineering', line: 'System prompts, examples and structured output that hold up in production.', teaches: ['System prompts', 'Few-shot', 'JSON output'] },
  { icon: '📚', title: 'RAG: answers from your data', line: 'Chunk, embed, search and ground answers, then measure whether retrieval helped.', teaches: ['Chunking', 'Vector search', 'Grounding'] },
  { icon: '🤖', title: 'AI agents and tools', line: 'Tool calling, agent loops, memory and when one agent beats many.', teaches: ['Tool calling', 'Agent loops', 'MCP'] },
  { icon: '🧪', title: 'Evaluating AI', line: 'Test sets, LLM-as-judge and regression checks before every prompt change.', teaches: ['Eval sets', 'LLM judge', 'Regression'] },
  { icon: '🛡️', title: 'AI security and safety', line: 'Prompt injection, data leaks, content filters and guardrails.', teaches: ['Prompt injection', 'Guardrails', 'Red teaming'] },
];
