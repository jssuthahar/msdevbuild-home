#!/usr/bin/env node
/**
 * npm run check:python
 * Proves the Python Academy content is true, using the same harness the browser runs
 * (public/python/harness.py) under the local python3:
 *   1. every lesson example prints exactly its `expected` output,
 *   2. every challenge solution passes its test,
 *   3. every challenge starter does NOT pass (otherwise the challenge is free),
 *   4. every quiz question has 4 distinct options, and SEO fields fit their budgets.
 * Exit 1 on any failure.
 */
import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const tmp = mkdtempSync(join(tmpdir(), 'pycheck-'));
const bundle = join(tmp, 'data.mjs');
await build({ entryPoints: [join(root, 'src/data/python/index.ts')], bundle: true, format: 'esm', platform: 'node', outfile: bundle, logLevel: 'error' });
const data = await import(pathToFileURL(bundle).href);

const jobs = [];
const problems = [];
for (const ref of data.allLessonRefs()) {
  const { lesson: l, course } = ref;
  const where = `${course.code}/${l.slug}`;
  jobs.push({ where, kind: 'example', code: l.code, stdin: l.stdin ?? '', test: '', expected: l.expected });
  jobs.push({ where, kind: 'solution', code: l.challenge.solution, stdin: l.challenge.stdin ?? '', test: l.challenge.test });
  jobs.push({ where, kind: 'starter', code: l.challenge.starter, stdin: l.challenge.stdin ?? '', test: l.challenge.test });
  if (l.quiz.length < 5) problems.push(`${where}: only ${l.quiz.length} quiz questions (need 5)`);
  for (const q of l.quiz) if (new Set(q.options).size !== 4) problems.push(`${where}: duplicate options in "${q.q}"`);
  if (l.seoTitle.length > 47) problems.push(`${where}: seoTitle is ${l.seoTitle.length} chars (max 47, " | MSDEVBUILD" is added)`);
  if (l.description.length < 110 || l.description.length > 160) problems.push(`${where}: description is ${l.description.length} chars (110-160)`);
  if (l.answer.split(/(?<=[.!?])\s+/).length > 3) problems.push(`${where}: the 30-second answer has more than 3 sentences`);
}

for (const lv of data.ROBOT_LEVELS) {
  const grids = lv.randomCorridor ? [0, 0.5, 0.99].map((r) => data.gridFor(lv, () => r)) : [lv.grid];
  for (const g of grids) {
    const prelude = data.buildPrelude(g, lv.dir);
    jobs.push({ where: `robot level ${lv.n} (${g[1].length} wide)`, kind: 'robot-win', code: lv.solution, stdin: '', test: '', prelude });
    jobs.push({ where: `robot level ${lv.n} (${g[1].length} wide)`, kind: 'robot-starter', code: lv.starter, stdin: '', test: '', prelude });
  }
}

const driver = `
import json, sys
sys.path.insert(0, ${JSON.stringify(join(root, 'public/python'))})
from harness import __msdb_run
jobs = json.load(sys.stdin)
print(json.dumps([__msdb_run(j["code"], j["stdin"], j["test"], j.get("prelude", "")) for j in jobs]))
`;
writeFileSync(join(tmp, 'driver.py'), driver);
const p = spawnSync('python3', ['-I', join(tmp, 'driver.py')], { input: JSON.stringify(jobs), encoding: 'utf8', maxBuffer: 50e6 });
rmSync(tmp, { recursive: true, force: true });
if (p.status !== 0) { console.error(p.stderr); process.exit(1); }
const results = JSON.parse(p.stdout);

jobs.forEach((j, i) => {
  const r = results[i];
  if (j.kind === 'example') {
    if (r.error) problems.push(`${j.where}: example raised\n${r.error}`);
    else if (r.stdout.trim() !== j.expected.trim()) problems.push(`${j.where}: example output differs\n--- expected\n${j.expected}\n--- got\n${r.stdout.trim()}`);
  } else if (j.kind === 'solution' && !r.test?.pass) problems.push(`${j.where}: solution fails its own test: ${r.test?.message ?? r.error}`);
  else if (j.kind === 'starter' && r.test?.pass) problems.push(`${j.where}: the starter code already passes the challenge`);
  else if (j.kind === 'robot-win' && !JSON.parse(r.lab ?? '{}').won) problems.push(`${j.where}: the solution does not reach the flag (${r.error ?? r.lab})`);
  else if (j.kind === 'robot-starter' && JSON.parse(r.lab ?? '{}').won) problems.push(`${j.where}: the starter already wins`);
});

const n = data.allLessonRefs().length;
if (problems.length) {
  console.error(`✗ Python lessons: ${problems.length} problem(s)\n\n${problems.join('\n\n')}`);
  process.exit(1);
}
console.log(`✓ Python lessons: ${n} lessons + ${data.ROBOT_LEVELS.length} robot levels: examples match, solutions pass, starters fail (CPython ${spawnSync('python3', ['-V'], { encoding: 'utf8' }).stdout.trim()})`);
