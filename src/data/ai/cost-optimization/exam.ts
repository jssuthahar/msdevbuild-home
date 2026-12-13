/**
 * AIC-101 AI cost optimization: certification exam bank. Original questions for MSDEVBUILD.
 * "module" = lesson slug. Build-time only (never import from a client script).
 */
import type { ExamQuestion, ExamSpec } from '@msdevbuild/config/exam/types';

const R = { author: 'MSDEVBUILD AI draft 2026-12-13' };
type Q = ExamQuestion extends infer T ? (T extends ExamQuestion ? Omit<T, 'review' | 'lesson'> : never) : never;
const q = (x: Q): ExamQuestion => ({ ...x, lesson: x.module, review: R }) as ExamQuestion;

/** Two to three questions per lesson, written once every lesson is live. */
const BANK: ExamQuestion[] = [];

export const AIC_EXAM: ExamSpec = {
  course: 'cost-optimization',
  title: 'AIC-101 AI Cost Optimization Certification Exam',
  modes: {
    cert: { label: 'Certification', questions: 25, minutes: 30, pass: 70, allowBack: false, showCount: false, review: 'summary', partial: true, certifies: true },
    practice: { label: 'Practice', questions: 12, minutes: 15, pass: 70, allowBack: true, showCount: true, review: 'full', partial: true, certifies: false },
  },
  blueprint: {},
  bank: BANK,
};
void q;
