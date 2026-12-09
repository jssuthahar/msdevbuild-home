/** AIS-105 user flows and use cases. Metrics are illustrative, for comparing designs. */
import type { UserFlowDef } from '../../../components/sysdesign/UserFlow.astro';
import type { UseCase } from '../../../components/sysdesign/UseCases.astro';

export const DOC_FLOWS: UserFlowDef[] = [
  {
    id: 'invoice', icon: '🧾', persona: 'A clean invoice', goal: 'A supplier emails a PDF invoice.',
    outcome: 'Posted to the ERP in 40 seconds, no human touch.',
    steps: [
      { screen: '📧', title: 'Arrives', user: 'Supplier sends the PDF.', system: 'Saved to Blob; Event Grid queues a job.', services: ['Blob Storage', 'Service Bus'], ms: 2000 },
      { screen: '🗂️', title: 'Classify', user: '—', system: 'Type: invoice (0.98).', services: ['Document Intelligence'], ms: 1500 },
      { screen: '🧾', title: 'Extract', user: '—', system: 'Vendor 0.98, number 0.97, date 0.96, total 0.95.', services: ['Document Intelligence'], ms: 3000 },
      { screen: '📏', title: 'Validate', user: '—', system: 'Vendor known, bank matches, not a duplicate, lines add up.', services: ['Azure SQL'], ms: 300, tone: 'fix' },
      { screen: '🏦', title: 'Post', user: 'Finance sees it ready to pay.', system: 'Posted with an idempotency key.', services: ['ERP'], ms: 500, tone: 'fix' },
    ],
  },
  {
    id: 'review', icon: '👀', persona: 'A blurry fax goes to review', goal: 'A faxed invoice; the total is smudged.',
    outcome: 'A reviewer fixed one field in 40 seconds; the correction trains the model.',
    steps: [
      { screen: '📠', title: 'Extract', user: '—', system: 'Total confidence 0.66 < 0.90.', services: ['Document Intelligence'], ms: 3000, tone: 'bad' },
      { screen: '👀', title: 'Review queue', user: 'Reviewer opens the task.', system: 'Original beside the form; only “Total” highlighted.', services: ['Review app'], ms: 0 },
      { screen: '✏️', title: 'Fix', user: 'Types $146.60.', system: 'Correction stored as a label.', services: ['Review app', 'Blob Storage'], ms: 0, tone: 'fix' },
      { screen: '🏦', title: 'Post', user: '—', system: 'Validated and posted.', services: ['ERP'], ms: 0, tone: 'fix' },
    ],
  },
  {
    id: 'claim', icon: '✍️', persona: 'A handwritten claim with PII', goal: 'A customer uploads a handwritten claim form with an ID number.',
    outcome: 'Processed privately; the reviewer saw only what they needed; deleted on schedule.',
    steps: [
      { screen: '📤', title: 'Upload', user: 'Customer uploads a photo.', system: 'Private endpoint; encrypted at rest.', services: ['Blob Storage'], ms: 0 },
      { screen: '🗂️', title: 'Classify', user: '—', system: 'Type: claim form → custom model.', services: ['Document Intelligence'], ms: 0 },
      { screen: '👀', title: 'Review', user: 'Reviewer sees a cropped “Amount” field.', system: 'Role-based access; ID number masked.', services: ['Review app'], ms: 0, tone: 'fix' },
      { screen: '🗑️', title: 'Retention', user: '—', system: 'Original deleted after 90 days; logs never held the ID.', services: ['Blob Storage'], ms: 0, tone: 'fix' },
    ],
  },
];

export const DOC_USECASES: UseCase[] = [
  { icon: '🧾', title: 'Accounts payable', who: 'Finance', problem: '30,000 invoices typed by hand.', solution: 'Classify, extract, validate, review exceptions.', metric: { label: 'Straight-through', before: 0, after: 82, unit: '%', better: 'higher' }, patterns: ['Thresholds', 'Vendor master'] },
  { icon: '🎭', title: 'Payment fraud', who: 'Finance and security', problem: 'Fake bank details on perfect invoices.', solution: 'Bank-change rule + out-of-band verification.', metric: { label: 'Fraudulent payments / quarter', before: 3, after: 0, unit: '', better: 'lower' }, patterns: ['Business rules', 'Verify by phone'] },
  { icon: '♊', title: 'Duplicate payments', who: 'Finance', problem: 'The same invoice paid twice.', solution: 'Vendor + number + amount check.', metric: { label: 'Duplicates paid / month', before: 14, after: 0, unit: '', better: 'lower' }, patterns: ['Duplicate detection'] },
  { icon: '🧾', title: 'Expense receipts', who: 'All employees', problem: 'Receipts typed into expense reports.', solution: 'Prebuilt receipt model, photo upload.', metric: { label: 'Minutes per report', before: 15, after: 3, unit: 'm', better: 'lower' }, patterns: ['Prebuilt model', 'Classifier'] },
  { icon: '✍️', title: 'Claim forms', who: 'Insurance team', problem: 'Handwriting slows everything.', solution: 'Custom model + review of low-confidence fields.', metric: { label: 'Days to process', before: 5, after: 1, unit: 'd', better: 'lower' }, patterns: ['Custom model', 'Human review'] },
  { icon: '📅', title: 'Month-end peaks', who: 'Operations', problem: '1,200 documents lost to throttling.', solution: 'Queue, backoff, dead-letter.', metric: { label: 'Lost documents', before: 1200, after: 0, unit: '', better: 'lower' }, patterns: ['Service Bus', 'Retry-After'] },
];
