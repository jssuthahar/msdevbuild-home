// The badge picture of each course. The signed copy a member downloads is this file with their badge inside (src/lib/badge-file.ts).
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { EXAM_LIST } from '../../lib/exam-list';
import { badgeSvg } from '../../lib/python/certificate';
export const getStaticPaths = () => EXAM_LIST.map((e) => ({ params: { course: e.slug }, props: { e } }));
export const GET: APIRoute = async ({ props: { e } }) => new Response(new Uint8Array(await sharp(Buffer.from(badgeSvg({ code: e.code, title: e.name, course: e.slug }))).png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
