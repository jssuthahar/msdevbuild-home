// Every certification exam: course → code, name, badge texts and sealed paper. Read by msdevbuild-admin/api/src/certs.js, so a new course needs no change there.
import type { APIRoute } from 'astro';
import { EXAM_LIST } from '../lib/exam-list';
export const GET: APIRoute = () => new Response(JSON.stringify(Object.fromEntries(EXAM_LIST.map(({ slug, ...e }) => [slug, e]))), { headers: { 'Content-Type': 'application/json' } });
