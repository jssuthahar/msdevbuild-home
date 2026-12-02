/** Mobile System Design exam banks by domain slug. Build-time only: never import from a client script. */
import type { ExamSpec } from '@msdevbuild/config/exam/types';
import { MSD101_EXAM } from './msd-101';

export const SD_EXAMS: Record<string, ExamSpec> = { 'taxi-booking': MSD101_EXAM };
