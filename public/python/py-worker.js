/* MSDEVBUILD Python Academy: real CPython (Pyodide, WebAssembly) in a Web Worker.
 * A worker keeps the page responsive, and the page can terminate it to stop an
 * endless loop (src/lib/python/runner.ts enforces the time limit).
 *
 * in : { id, code, stdin, test, prelude, trace? }
 * out: { type: 'status', text } | { type: 'ready', version }
 *      { id, type: 'started' } | { id, type: 'out', text } | { id, type: 'done', ok, stdout, error, test, lab, ms }
 */
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';
importScripts(PYODIDE + 'pyodide.js');

let current = null;
self.__msdb_emit = (text) => { if (current !== null) postMessage({ id: current, type: 'out', text }); };

const ready = (async () => {
  postMessage({ type: 'status', text: 'Loading Python…' });
  const py = await loadPyodide({ indexURL: PYODIDE });
  const harness = await (await fetch(new URL('harness.py', self.location.href))).text();
  py.runPython(harness);
  const version = py.runPython('import sys; sys.version.split()[0]');
  postMessage({ type: 'ready', version });
  return py;
})().catch((e) => { postMessage({ type: 'status', text: 'Python could not load. Check your connection and reload the page.', error: String(e) }); throw e; });

self.onmessage = async (e) => {
  const { id, code, stdin = '', test = '', prelude = '', trace = false } = e.data;
  const py = await ready;
  if (trace) {
    // Visualiser: run once with a line tracer and return every step.
    postMessage({ id, type: 'started' });
    let res;
    try {
      const fn = py.globals.get('__msdb_trace');
      const r = fn(code, stdin);
      res = r.toJs({ dict_converter: Object.fromEntries });
      r.destroy(); fn.destroy();
    } catch (err) {
      res = { steps: [], error: String(err), truncated: false };
    }
    postMessage({ id, type: 'done', ok: !res.error, stdout: '', test: null, lab: null, ms: 0, trace: res });
    return;
  }
  const t0 = performance.now();
  try {
    // numpy, pandas and friends download on first import (pure-stdlib code skips this).
    await py.loadPackagesFromImports(code, { messageCallback: (m) => postMessage({ type: 'status', text: m }) });
  } catch { /* an unknown import is reported by Python itself as ModuleNotFoundError */ }
  current = id;
  postMessage({ id, type: 'started' });
  let res;
  try {
    const fn = py.globals.get('__msdb_run');
    const r = fn(code, stdin, test, prelude, self.__msdb_emit);
    res = r.toJs({ dict_converter: Object.fromEntries });
    r.destroy(); fn.destroy();
  } catch (err) {
    res = { ok: false, stdout: '', error: String(err), test: null, lab: null };
  }
  current = null;
  postMessage({ id, type: 'done', ...res, ms: Math.round(performance.now() - t0) });
};
