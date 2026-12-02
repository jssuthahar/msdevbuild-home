#!/usr/bin/env node
/**
 * node scripts/check-python-exam.mjs
 * Proves the certification exam banks are sound:
 *   1. every "output" question's correct option is exactly what its code prints (python3),
 *   2. every other code snippet at least compiles, except "error" questions (which may not),
 *   3. ids are unique, modules and lessons exist, options are distinct, answers are in range,
 *   4. "complete" code has exactly one ___, "error" lines exist, the blueprint names real modules,
 *   5. the sealed paper grades the authored answers as fully correct (hash round trip).
 * Exit 1 on any failure.
 */
import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const tmp = mkdtempSync(join(tmpdir(), 'pyexam-'));
const entry = join(tmp, 'entry.ts');
const { writeFileSync } = await import('node:fs');
writeFileSync(entry, `
export * from ${JSON.stringify(join(root, 'src/data/python/index.ts'))};
export { EXAMS } from ${JSON.stringify(join(root, 'src/data/python/exam/index.ts'))};
export { sealPaper } from ${JSON.stringify(join(root, '../msdevbuild-config/src/exam/build.ts'))};
export { slotInput } from ${JSON.stringify(join(root, '../msdevbuild-config/src/exam/sealed.ts'))};
`);
const bundle = join(tmp, 'data.mjs');
await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile: bundle, logLevel: 'error' });
const data = await import(pathToFileURL(bundle).href);

const problems = [];
// numpy/pandas questions run in the same cached venv as scripts/check-python-lessons.mjs.
const { homedir } = await import('node:os');
const VENV = process.env.PY_CHECK_PYTHON ?? join(homedir(), '.cache/msdevbuild/pycheck-venv/bin/python');
const needsData = (code) => /^\s*(import|from)\s+(numpy|pandas|matplotlib)\b/m.test(code);
const py = (code, mode) => spawnSync(needsData(code) ? VENV : 'python3', ['-B', '-c', mode === 'compile' ? `compile(${JSON.stringify(code)}, "q", "exec")` : code], { encoding: 'utf8', timeout: 10_000 });
const hash = (qid, slot, value) => createHash('sha256').update(data.slotInput(qid, slot, value)).digest('hex').slice(0, 24);

for (const [slug, spec] of Object.entries(data.EXAMS)) {
  const course = data.PY_COURSES.find((c) => c.slug === slug);
  if (!course) { problems.push(`${slug}: no such course`); continue; }
  const modules = new Set(course.modules.map((m) => m.id));
  const lessons = new Set(data.courseLessons(course).map((r) => r.lesson.slug));
  const seen = new Set();
  const counts = {};
  for (const q of spec.bank) {
    const at = `${slug}/${q.id}`;
    if (seen.has(q.id)) problems.push(`${at}: duplicate id`);
    seen.add(q.id);
    if (!modules.has(q.module)) problems.push(`${at}: unknown module ${q.module}`);
    if (!lessons.has(q.lesson)) problems.push(`${at}: unknown lesson ${q.lesson}`);
    counts[q.type] = (counts[q.type] ?? 0) + 1;
    if ('options' in q) {
      if (new Set(q.options).size !== q.options.length) problems.push(`${at}: duplicate options`);
      if (q.options.length < 4) problems.push(`${at}: fewer than 4 options`);
    }
    if (q.type === 'multi') {
      if (!q.answer.length || q.answer.some((n) => n < 0 || n >= q.options.length)) problems.push(`${at}: answer out of range`);
    } else if ('answer' in q && (q.answer < 0 || q.answer >= q.options.length)) problems.push(`${at}: answer out of range`);
    if (q.type === 'order' && new Set(q.items).size !== q.items.length) problems.push(`${at}: duplicate items`);
    if (q.type === 'match' && new Set([...q.pairs.map((p) => p[1]), ...(q.extra ?? [])]).size !== q.pairs.length + (q.extra ?? []).length) problems.push(`${at}: duplicate right-hand cards`);
    if (q.type === 'complete' && (q.code ?? '').split('___').length !== 2) problems.push(`${at}: needs exactly one ___`);
    if (q.type === 'error' && (q.line < 1 || q.line > q.code.split('\n').length)) problems.push(`${at}: line out of range`);
    if (q.type === 'output') {
      const r = py(q.code);
      const got = (r.stdout ?? '').replace(/\n$/, '');
      const want = q.options[q.answer];
      const errored = r.status !== 0;
      if (want === 'TypeError' || want.endsWith('Error')) { if (!errored || !r.stderr.includes(want)) problems.push(`${at}: expected ${want}, got ${JSON.stringify(got)}`); }
      else if (errored) problems.push(`${at}: code raised\n${r.stderr.trim().split('\n').pop()}`);
      else if (got !== want) problems.push(`${at}: prints ${JSON.stringify(got)} but the answer is ${JSON.stringify(want)}`);
      for (const [n, o] of q.options.entries()) if (n !== q.answer && o === got) problems.push(`${at}: a wrong option equals the real output`);
    } else if (q.code && q.type !== 'error') {
      const code = q.type === 'complete' ? q.code.replace('___', q.options[q.answer]) : q.code;
      const r = py(code, 'compile');
      if (r.status !== 0) problems.push(`${at}: does not compile\n${r.stderr.trim().split('\n').pop()}`);
    }
  }
  for (const m of Object.keys(spec.blueprint)) if (!modules.has(m)) problems.push(`${slug}: blueprint names unknown module ${m}`);
  const sum = Object.values(spec.blueprint).reduce((a, b) => a + b, 0);
  if (sum !== spec.modes.cert.questions) problems.push(`${slug}: blueprint sums to ${sum}, certification exam has ${spec.modes.cert.questions}`);

  // Sealed round trip: the authored answer must match every hashed slot.
  const paper = data.sealPaper(spec, {}, {});
  for (const q of spec.bank) {
    const s = paper.questions.find((x) => x.i === q.id);
    const at = `${slug}/${q.id} (sealed)`;
    if (JSON.stringify(s).includes(q.why.slice(0, 30))) problems.push(`${at}: explanation visible in plain text`);
    if (q.type === 'order') {
      const ids = s.opts.map((o) => o.id);
      const byText = Object.fromEntries(s.opts.map((o) => [o.text, o.id]));
      q.items.forEach((t, n) => { if (s.h[n] !== hash(q.id, String(n), byText[t])) problems.push(`${at}: slot ${n} mismatch`); });
      if (ids.every((id, n) => s.h[n] === hash(q.id, String(n), id))) problems.push(`${at}: items ship in the correct order`);
    } else if (q.type === 'match') {
      const right = Object.fromEntries(s.opts.map((o) => [o.text, o.id]));
      for (const l of s.left) {
        const pair = q.pairs.find((p) => p[0] === l.text);
        if (s.h[l.id] !== hash(q.id, l.id, right[pair[1]])) problems.push(`${at}: pair mismatch`);
      }
    } else if (q.type === 'multi') {
      for (const o of s.opts) {
        const n = q.options.indexOf(o.text);
        if (s.h[o.id] !== hash(q.id, o.id, q.answer.includes(n) ? '1' : '0')) problems.push(`${at}: option slot mismatch`);
      }
    } else if (q.type === 'error') {
      if (s.h.a !== hash(q.id, 'a', String(q.line))) problems.push(`${at}: line mismatch`);
    } else {
      const id = s.opts.find((o) => o.text === q.options[q.answer]).id;
      if (s.h.a !== hash(q.id, 'a', id)) problems.push(`${at}: answer mismatch`);
    }
  }
  const pending = spec.bank.filter((q) => !q.review.approved).length;
  console.log(`${slug}: ${spec.bank.length} questions · ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(', ')} · ${pending} awaiting approval`);
}

rmSync(tmp, { recursive: true, force: true });
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('Exam banks OK.');
