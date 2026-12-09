/** AIS-105 document intelligence pipeline: certification exam bank. Original questions. Build-time only. */
import type { ExamQuestion, ExamSpec } from '@msdevbuild/config/exam/types';

const R = { author: 'MSDEVBUILD System Design draft 2026-12-09' };
type Q = ExamQuestion extends infer T ? (T extends ExamQuestion ? Omit<T, 'review' | 'lesson'> : never) : never;
const q = (x: Q): ExamQuestion => ({ ...x, lesson: x.module, review: R }) as ExamQuestion;

const BANK: ExamQuestion[] = [
  q({ id: 'ais105-ov-01', module: 'overall-design', difficulty: 1, type: 'order', objective: 'Stages', prompt: 'Order the pipeline stages for one document.', items: ['Store the original', 'Queue the job', 'Classify the type', 'Extract fields with confidence', 'Validate against rules', 'Post or send to review'], why: 'Store, queue, classify, extract, validate, route.' }),
  q({ id: 'ais105-ov-02', module: 'overall-design', difficulty: 2, type: 'match', objective: 'Map services', prompt: 'Match each job to the Azure service.', pairs: [['Buffer month-end bursts', 'Azure Service Bus'], ['Extract fields with confidence', 'Azure Document Intelligence'], ['Keep the original file', 'Azure Blob Storage']], extra: ['Azure Front Door'], why: 'One job each.' }),
  q({ id: 'ais105-ov-03', module: 'overall-design', difficulty: 1, type: 'single', objective: 'Routing', prompt: 'A field’s confidence is below the threshold. The document should…', options: ['Be posted anyway', 'Go to human review', 'Be deleted', 'Be re-uploaded by the sender'], answer: 1, why: 'Doubtful → a person.' }),
  q({ id: 'ais105-ce-01', module: 'classify-and-extract', difficulty: 2, type: 'scenario', objective: 'Mixed inbox', prompt: 'Contracts and receipts arrive in the invoice mailbox. Best design?', options: ['Invoice model for all', 'Classifier first, then a model per type', 'Ask senders to stop', 'Manual sorting forever'], answer: 1, why: 'Route by type.' }),
  q({ id: 'ais105-ce-02', module: 'classify-and-extract', difficulty: 2, type: 'single', objective: 'Custom vs prebuilt', prompt: 'Your company’s own claim form needs…', options: ['The prebuilt invoice model', 'A custom model', 'No model', 'Only OCR'], answer: 1, why: 'Train on your layout.' }),
  q({ id: 'ais105-cr-01', module: 'confidence-and-review', difficulty: 2, type: 'single', objective: 'Threshold by risk', prompt: 'Which fields deserve the highest confidence threshold?', options: ['Free-text notes', 'Totals and bank details', 'Page numbers', 'Logos'], answer: 1, why: 'Money fields.' }),
  q({ id: 'ais105-cr-02', module: 'confidence-and-review', difficulty: 3, type: 'scenario', objective: 'Backlog', prompt: 'The review backlog grows. Someone proposes lowering the threshold to 0.6. Best response?', options: ['Agree', 'Add reviewers or improve the model; keep money thresholds high', 'Turn review off', 'Delete the backlog'], answer: 1, why: 'Don’t buy speed with errors.' }),
  q({ id: 'ais105-cr-03', module: 'confidence-and-review', difficulty: 2, type: 'multi', objective: 'Review app', prompt: 'What makes a good review screen? Choose all that apply.', options: ['Original beside the extracted fields', 'Low-confidence fields highlighted', 'Corrections saved as labels', 'Re-type every field from scratch'], answer: [0, 1, 2], why: 'Fast, focused, learning.' }),
  q({ id: 'ais105-vf-01', module: 'validation-and-fraud', difficulty: 2, type: 'single', objective: 'Confidence vs fraud', prompt: 'A fake invoice reads at 0.97 confidence. Why isn’t that enough?', options: ['0.97 is too low', 'Confidence measures reading, not honesty', 'The model is broken', 'It is enough'], answer: 1, why: 'Rules catch fraud.' }),
  q({ id: 'ais105-vf-02', module: 'validation-and-fraud', difficulty: 2, type: 'match', objective: 'Checks', prompt: 'Match each risk to its check.', pairs: [['New bank account for a vendor', 'Compare with vendor master, verify by phone'], ['Same invoice twice', 'Duplicate check on vendor + number + amount'], ['Lines don’t add up', 'Arithmetic check']], extra: ['Raise the threshold'], why: 'Business rules.' }),
  q({ id: 'ais105-vf-03', module: 'validation-and-fraud', difficulty: 2, type: 'error', objective: 'Spot the gap', prompt: 'Which line lets a duplicate invoice be paid?', code: 'fields = extract(doc)\nif min_confidence(fields) < 0.9: return review(doc)\nif not vendor_known(fields.vendor): return review(doc)\nerp.post(fields)', line: 4, why: 'No duplicate check before posting.' }),
  q({ id: 'ais105-sq-01', module: 'scale-and-queues', difficulty: 2, type: 'single', objective: 'Throttling', prompt: 'Analyze requests above the resource’s TPS limit return…', options: ['200', '429 Too Many Requests', '500', '404'], answer: 1, why: 'Throttled.' }),
  q({ id: 'ais105-sq-02', module: 'scale-and-queues', difficulty: 2, type: 'multi', objective: 'Resilience', prompt: 'Which keep month-end documents from being lost? Choose all that apply.', options: ['A queue in front of extraction', 'Backoff honouring Retry-After', 'A dead-letter queue with alerts', 'Retrying immediately in a tight loop'], answer: [0, 1, 2], why: 'Buffer, back off, park.' }),
  q({ id: 'ais105-fl-01', module: 'feedback-loop', difficulty: 2, type: 'single', objective: 'Learning', prompt: 'Reviewer corrections should…', options: ['Stay only in the ERP', 'Become labelled training data', 'Be discarded', 'Be emailed'], answer: 1, why: 'Every correction teaches.' }),
  q({ id: 'ais105-fl-02', module: 'feedback-loop', difficulty: 2, type: 'scenario', objective: 'Layout change', prompt: 'One vendor’s new layout drops confidence sharply. Best fix?', options: ['Lower the threshold', 'Label samples and add or retrain a model for that layout', 'Reject the vendor', 'Ignore'], answer: 1, why: 'New layout, new training.' }),
  q({ id: 'ais105-ae-01', module: 'accuracy-and-evaluation', difficulty: 2, type: 'single', objective: 'Metric', prompt: 'Which measure matters most for invoice totals?', options: ['Word error rate', 'Per-field (entity) accuracy', 'Pages per second', 'Model size'], answer: 1, why: 'The field that costs money.' }),
  q({ id: 'ais105-ae-02', module: 'accuracy-and-evaluation', difficulty: 2, type: 'single', objective: 'Trade-off', prompt: 'Raising the confidence threshold usually…', options: ['Raises errors and reviews', 'Lowers posted errors and raises review rate', 'Changes nothing', 'Lowers both'], answer: 1, why: 'Trade-off.' }),
  q({ id: 'ais105-ct-01', module: 'cost-and-throughput', difficulty: 2, type: 'single', objective: 'Cost driver', prompt: 'In most pipelines the biggest cost is…', options: ['Model price per page', 'Human review time and errors', 'Blob storage', 'Queue messages'], answer: 1, why: 'People and mistakes.' }),
  q({ id: 'ais105-sp-01', module: 'security-and-pii', difficulty: 2, type: 'multi', objective: 'PII', prompt: 'Which practices protect personal data in the pipeline? Choose all that apply.', options: ['Private endpoints and managed identity', 'Masked logs', 'Reviewers see only needed fields', 'Keep originals forever'], answer: [0, 1, 2], why: 'Least access, least retention.' }),
  q({ id: 'ais105-iv-01', module: 'design-a-document-pipeline', difficulty: 3, type: 'order', objective: 'Interview flow', prompt: 'Order a 45-minute answer.', items: ['Types, volume, peaks, cost of an error', 'Store, queue, classify, extract', 'Thresholds, rules and review', 'TPS, backoff and dead-letter', 'Metrics, security and feedback loop'], why: 'Scope, read, trust, scale, improve.' }),
  q({ id: 'ais105-iv-02', module: 'design-a-document-pipeline', difficulty: 2, type: 'multi', objective: 'Strong answer', prompt: 'Which belong in a strong design? Choose all that apply.', options: ['Per-field thresholds', 'Duplicate and bank-change checks', 'Posting by confidence alone', 'A queue with dead-letter', 'Idempotent posting'], answer: [0, 1, 3, 4], why: 'Confidence alone is the trap.' }),
];

export const AIS105_EXAM: ExamSpec = {
  course: 'doc-pipeline',
  title: 'AIS-105 Document Intelligence Pipeline Certification Exam',
  modes: {
    cert: { label: 'Certification', questions: 20, minutes: 25, pass: 70, allowBack: false, showCount: false, review: 'summary', partial: true, certifies: true },
    practice: { label: 'Practice', questions: 12, minutes: 15, pass: 70, allowBack: true, showCount: true, review: 'full', partial: true, certifies: false },
  },
  blueprint: {
    'overall-design': 3, 'classify-and-extract': 2, 'confidence-and-review': 3, 'validation-and-fraud': 3, 'scale-and-queues': 2,
    'feedback-loop': 2, 'accuracy-and-evaluation': 2, 'cost-and-throughput': 1, 'security-and-pii': 1, 'design-a-document-pipeline': 1,
  },
  bank: BANK,
};
