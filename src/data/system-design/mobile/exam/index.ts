/** System Design exam banks (Mobile domains and the AI agent course) by domain slug. Build-time only: never import from a client script. */
import type { ExamSpec } from '@msdevbuild/config/exam/types';
import { MSD101_EXAM } from './msd-101';
import { ASA101_EXAM } from '../../ai-shopping-agent/exam';
import { AIS102_EXAM } from '../../llm-gateway/exam';
import { AIS103_EXAM } from '../../rag-assistant/exam';
import { AIS104_EXAM } from '../../support-agent/exam';
import { AIS105_EXAM } from '../../doc-pipeline/exam';

export const SD_EXAMS: Record<string, ExamSpec> = { 'taxi-booking': MSD101_EXAM, 'ai-shopping-agent': ASA101_EXAM, 'llm-gateway': AIS102_EXAM, 'rag-assistant': AIS103_EXAM, 'support-agent': AIS104_EXAM, 'doc-pipeline': AIS105_EXAM };
