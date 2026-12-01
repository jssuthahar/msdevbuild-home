/**
 * Build-time traces for CodeScene: run each example once under the local python3 with
 * the same harness the browser uses (public/python/harness.py, __msdb_trace), so scenes
 * animate the moment a page opens, without downloading Pyodide. If python3 is missing
 * the scene simply runs the code in the browser instead (trace = null).
 */
import { spawnSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { mkdtempSync } from 'node:fs';
import type { TraceResult } from './runner';

// Astro bundles this file at build time, so resolve from the project root (where the build runs), not from here.
const HARNESS_DIR = resolve(process.cwd(), 'public/python');
const cache = new Map<string, TraceResult | null>();
/** Private working folder: lessons that write files (open, csv, json) never touch the repo. */
const WORK = mkdtempSync(join(tmpdir(), 'pytrace-'));

export function buildTrace(code: string, stdin = ''): TraceResult | null {
  const key = `${stdin}\u0000${code}`;
  if (cache.has(key)) return cache.get(key)!;
  const driver = `import sys, json\nsys.path.insert(0, ${JSON.stringify(HARNESS_DIR)})\nfrom harness import __msdb_trace\nj = json.load(sys.stdin)\nprint(json.dumps(__msdb_trace(j["code"], j["stdin"])))`;
  let result: TraceResult | null = null;
  try {
    const p = spawnSync('python3', ['-I', '-B', '-c', driver], { input: JSON.stringify({ code, stdin }), encoding: 'utf8', timeout: 15000, cwd: WORK });
    if (p.status === 0) result = JSON.parse(p.stdout) as TraceResult;
    else console.warn(`[trace-build] python3 failed, scene will run in the browser: ${p.stderr?.slice(0, 200)}`);
  } catch (e) {
    console.warn(`[trace-build] python3 unavailable, scene will run in the browser: ${(e as Error).message}`);
  }
  cache.set(key, result);
  return result;
}
