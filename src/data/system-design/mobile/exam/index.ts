/** System Design exam banks (Mobile domains and the AI agent course) by domain slug. Build-time only: never import from a client script. */
import type { ExamSpec } from '@msdevbuild/config/exam/types';
import { MSD101_EXAM } from './msd-101';
import { ASA101_EXAM } from '../../ai-shopping-agent/exam';

export const SD_EXAMS: Record<string, ExamSpec> = { 'taxi-booking': MSD101_EXAM, 'ai-shopping-agent': ASA101_EXAM };
