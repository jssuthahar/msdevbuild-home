/** Certification exam banks by course slug. Build-time only: never import from a client script. */
import type { ExamSpec } from '@msdevbuild/config/exam/types';
import { PY101_EXAM } from './py-101';

export const EXAMS: Record<string, ExamSpec> = { 'py-101': PY101_EXAM };
export type { ExamSpec, ExamQuestion, ExamMode } from '@msdevbuild/config/exam/types';
