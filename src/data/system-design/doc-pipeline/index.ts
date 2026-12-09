/**
 * AIS-105 document intelligence pipeline (/system-design/ai/doc-pipeline/): invoices and forms
 * extracted at scale with confidence, validation and human review. Animation first: the live
 * pipeline in every lesson.
 */
import type { SdDomain } from '../mobile';
import { DOC_LESSONS, DOC_DEEP, DOC_INTERVIEW } from './lessons';

export { DOC_DESIGN, DOC_EVAL_ROWS } from './design';
export type { DocLesson } from './lessons';

export const DOC_PIPELINE: SdDomain = {
  slug: 'doc-pipeline',
  base: '/system-design/ai/doc-pipeline/',
  hub: { label: 'AI System Design', crumb: 'AI', href: '/system-design/ai/' },
  code: 'AIS-105',
  icon: '🧾',
  title: 'Document intelligence pipeline',
  line: 'Reads invoices and forms at scale, with human review for low confidence.',
  teaches: ['Extraction', 'Confidence', 'Queues', 'Review loop'],
  exam: { questions: 20, minutes: 25, pass: 70 },
  page: {
    heading: 'Document intelligence pipeline: the full system design',
    subtitle: 'Design a pipeline that turns invoices, receipts and forms into clean ERP data: classify, extract with confidence, validate against rules, send doubtful documents to people, and survive month-end. Learn it by running a live document pipeline.',
    objectives: [
      'Design the store → queue → classify → extract → validate → route pipeline',
      'Pick prebuilt, custom and composed models',
      'Set confidence thresholds by risk and design human review',
      'Stop fraud and duplicates with business rules',
      'Handle bursts with queues, backoff and dead-letter',
      'Turn reviewer corrections into better models',
      'Measure per-field accuracy, cost and security',
    ],
    hours: 2,
    updated: '2026-12-09',
  },
  modules: [
    { id: 'pipeline-design', title: 'The pipeline design', lessons: DOC_LESSONS },
    { id: 'deep-dives', title: 'Deep dives', lessons: DOC_DEEP },
    { id: 'interview', title: 'Interview mastery', lessons: DOC_INTERVIEW },
  ],
};
