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
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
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
  // Step-by-step mode: every screen must be true when run.
  (l.steps ?? []).forEach((st, n) => {
    const at = `${where} step ${n + 1}`;
    if (st.kind === 'choice' && st.predict) jobs.push({ where: at, kind: 'predict', code: st.code, stdin: '', test: '', expected: st.options[st.answer] });
    if (st.kind === 'choice' && (st.answer < 0 || st.answer >= st.options.length)) problems.push(`${at}: answer index out of range`);
    if (st.kind === 'fill') {
      const parts = st.template.split('___');
      if (parts.length - 1 !== st.answer.length) problems.push(`${at}: ${parts.length - 1} gaps but ${st.answer.length} answers`);
      const pool = [...st.tokens];
      for (const a of st.answer) { const k = pool.indexOf(a); if (k < 0) problems.push(`${at}: answer "${a}" is not among the tokens`); else pool.splice(k, 1); }
      jobs.push({ where: at, kind: 'runs', code: parts.map((p, k) => p + (st.answer[k] ?? '')).join(''), stdin: '', test: '' });
    }
    if (st.kind === 'trace') jobs.push({ where: at, kind: 'runs', code: st.code, stdin: '', test: '' });
    if (st.kind === 'sort') for (const it of st.items) if (!(it.b >= 0 && it.b < st.buckets.length)) problems.push(`${at}: "${it.t}" points at bucket ${it.b}`);
    if (st.kind === 'order') jobs.push({ where: at, kind: 'runs', code: st.lines.join('\n'), stdin: '', test: '' });
    if (st.kind === 'code') {
      jobs.push({ where: at, kind: 'solution', code: st.solution, stdin: '', test: st.test });
      jobs.push({ where: at, kind: 'starter', code: st.starter, stdin: '', test: st.test });
    }
  });
}

for (const lv of data.ROBOT_LEVELS) {
  const grids = lv.randomCorridor ? [0, 0.5, 0.99].map((r) => data.gridFor(lv, () => r)) : [lv.grid];
  for (const g of grids) {
    const prelude = data.buildPrelude(g, lv.dir);
    jobs.push({ where: `robot level ${lv.n} (${g[1].length} wide)`, kind: 'robot-win', code: lv.solution, stdin: '', test: '', prelude });
    jobs.push({ where: `robot level ${lv.n} (${g[1].length} wide)`, kind: 'robot-starter', code: lv.starter, stdin: '', test: '', prelude });
  }
}

for (const ex of data.PLAYGROUND_EXAMPLES) {
  if (ex.packages?.length) continue; // numpy/pandas/matplotlib run only in the browser
  const { 'main.py': main, ...others } = ex.files;
  jobs.push({ where: `playground example "${ex.id}"`, kind: 'runs', code: main, stdin: ex.stdin ?? '', test: '', files: others });
}

// Career paths: every roadmap code, tool and related career must exist.
const codes = new Set(data.PY_COURSES.map((c) => c.code));
for (const c of data.CAREERS) {
  for (const code of c.roadmap) if (!codes.has(code)) problems.push(`career ${c.slug}: unknown course ${code}`);
  for (const t of c.tools) if (!data.toolById(t)) problems.push(`career ${c.slug}: unknown tool ${t}`);
  for (const r of c.related) if (!data.careerBySlug(r)) problems.push(`career ${c.slug}: unknown related career ${r}`);
  if (c.intro.split(/(?<=[.!?])\s+/).length > 3) problems.push(`career ${c.slug}: intro is over 3 sentences`);
}

// Roadmaps: every station and career must exist.
for (const r of data.PY_ROADMAPS) {
  for (const code of [...(r.before ?? []), ...r.stations]) if (!codes.has(code)) problems.push(`roadmap ${r.id}: unknown course ${code}`);
  for (const c of r.careers) if (!data.careerBySlug(c)) problems.push(`roadmap ${r.id}: unknown career ${c}`);
}

const driver = `
import json, sys
sys.path.insert(0, ${JSON.stringify(join(root, 'public/python'))})
from harness import __msdb_run
jobs = json.load(sys.stdin)
import os, tempfile
def run(j):
    files = j.get("files") or {}
    if files:  # playground: other files next to main.py, importable
        d = tempfile.mkdtemp(); os.chdir(d); sys.path.insert(0, d)
        for n, t in files.items():
            open(os.path.join(d, n), "w").write(t)
            sys.modules.pop(n[:-3], None)
    if "matplotlib.pyplot" in sys.modules:  # like the browser worker: every run starts with no open charts
        sys.modules["matplotlib.pyplot"].close("all")
    return __msdb_run(j["code"], j["stdin"], j["test"], j.get("prelude", ""))
print(json.dumps([run(j) for j in jobs]))
`;
writeFileSync(join(tmp, 'driver.py'), driver);
// Data-science lessons (PY-401 …) import numpy and pandas. The browser gets them from Pyodide;
// here they come from a cached venv outside the repo, built once with the versions Pyodide 0.29 ships.
const PYTHON = (() => {
  if (process.env.PY_CHECK_PYTHON) return process.env.PY_CHECK_PYTHON;
  if (!jobs.some((j) => /^\s*(import|from)\s+(numpy|pandas|matplotlib)\b/m.test(j.code + '\n' + j.test))) return 'python3';
  const venv = join(homedir(), '.cache/msdevbuild/pycheck-venv');
  const bin = join(venv, 'bin/python');
  if (!existsSync(bin)) {
    console.log(`Creating ${venv} with numpy and pandas (once)…`);
    const base = spawnSync('python3.13', ['-V']).status === 0 ? 'python3.13' : 'python3';
    for (const args of [[base, '-m', 'venv', venv], [bin, '-m', 'pip', 'install', '-q', 'numpy>=2.2,<2.3', 'pandas>=2.3,<2.4', 'matplotlib']]) {
      const r = spawnSync(args[0], args.slice(1), { stdio: 'inherit' });
      if (r.status !== 0) { console.error(`✗ could not set up ${venv}. Set PY_CHECK_PYTHON to a python that has numpy and pandas.`); process.exit(1); }
    }
  }
  return bin;
})();
// cwd = a temp folder: lessons that write files (open, csv, json) must never write into the repo.
const p = spawnSync(PYTHON, ['-I', '-B', join(tmp, 'driver.py')], { input: JSON.stringify(jobs), encoding: 'utf8', maxBuffer: 50e6, cwd: tmp, env: { ...process.env, MPLBACKEND: 'Agg' } });
rmSync(tmp, { recursive: true, force: true });
if (p.status !== 0) { console.error(p.stderr); process.exit(1); }
const results = JSON.parse(p.stdout);

jobs.forEach((j, i) => {
  const r = results[i];
  if (j.kind === 'example') {
    if (r.error) problems.push(`${j.where}: example raised\n${r.error}`);
    else if (r.stdout.trim() !== j.expected.trim()) problems.push(`${j.where}: example output differs\n--- expected\n${j.expected}\n--- got\n${r.stdout.trim()}`);
  } else if (j.kind === 'predict') {
    if (r.error || r.stdout.trim() !== j.expected.trim()) problems.push(`${j.where}: the marked answer "${j.expected}" is not what the code prints ("${r.error ?? r.stdout.trim()}")`);
  } else if (j.kind === 'runs' && r.error) problems.push(`${j.where}: the correct answer raises\n${r.error}`);
  else if (j.kind === 'solution' && !r.test?.pass) problems.push(`${j.where}: solution fails its own test: ${r.test?.message ?? r.error}`);
  else if (j.kind === 'starter' && r.test?.pass) problems.push(`${j.where}: the starter code already passes the challenge`);
  else if (j.kind === 'robot-win' && !JSON.parse(r.lab ?? '{}').won) problems.push(`${j.where}: the solution does not reach the flag (${r.error ?? r.lab})`);
  else if (j.kind === 'robot-starter' && JSON.parse(r.lab ?? '{}').won) problems.push(`${j.where}: the starter already wins`);
});

const n = data.allLessonRefs().length;
if (problems.length) {
  console.error(`✗ Python lessons: ${problems.length} problem(s)\n\n${problems.join('\n\n')}`);
  process.exit(1);
}
console.log(`✓ Python lessons: ${n} lessons, ${data.allLessonRefs().reduce((n, r) => n + (r.lesson.steps?.length ?? 0), 0)} learn steps, ${data.PLAYGROUND_EXAMPLES.length} playground examples + ${data.ROBOT_LEVELS.length} robot levels, ${data.CAREERS.length} career paths: examples match, solutions pass, starters fail (CPython ${spawnSync(PYTHON, ['-V'], { encoding: 'utf8' }).stdout.trim()})`);
