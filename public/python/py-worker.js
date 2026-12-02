/* MSDEVBUILD Python Academy: real CPython (Pyodide, WebAssembly) in a Web Worker.
 * A worker keeps the page responsive, and the page can terminate it to stop an
 * endless loop (src/lib/python/runner.ts enforces the time limit).
 *
 * in : { id, code, stdin, test, prelude, trace?, files? }   files: other playground files by name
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
  const { id, code, stdin = '', test = '', prelude = '', trace = false, files = null } = e.data;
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
  // The challenge test counts too: it may import a package the learner's code does not.
  const all = (files ? Object.values(files).join('\n') + '\n' + code : code) + '\n' + test;
  try {
    // numpy, pandas and friends download on first import (pure-stdlib code skips this).
    await py.loadPackagesFromImports(all, { messageCallback: (m) => postMessage({ type: 'status', text: m }) });
    // pandas .plot() / .hist() import matplotlib internally, which import scanning cannot see.
    if (/\bpandas\b/.test(all) && /\.(plot|hist)\b/.test(all)) await py.loadPackage('matplotlib', { messageCallback: () => {} });
  } catch { /* an unknown import is reported by Python itself as ModuleNotFoundError */ }
  if (files) {
    // Playground: the learner's other files sit next to main.py, so `import helpers` works.
    for (const [name, text] of Object.entries(files)) py.FS.writeFile(name, text);
    py.globals.set('__msdb_mods', Object.keys(files).filter((n) => n.endsWith('.py')).map((n) => n.slice(0, -3)));
    py.runPython('import sys, os, importlib\nif os.getcwd() not in sys.path: sys.path.insert(0, os.getcwd())\nfor _m in __msdb_mods.to_py(): sys.modules.pop(_m, None)\nimportlib.invalidate_caches()');
  }
  const charts = /matplotlib|\.(plot|hist)\b/.test(all);
  if (charts) py.runPython("import os; os.environ['MPLBACKEND'] = 'AGG'");
  current = id;
  postMessage({ id, type: 'started' });
  let res;
  try {
    const fn = py.globals.get('__msdb_run');
    const r = fn(code, stdin, test, prelude, self.__msdb_emit);
    res = r.toJs({ dict_converter: Object.fromEntries });
    r.destroy(); fn.destroy();
    if (charts) {
      // Charts: every open matplotlib figure comes back as a PNG.
      const figs = py.runPython(`
import sys, io, base64
_imgs = []
_plt = sys.modules.get('matplotlib.pyplot')
if _plt:
    for _n in _plt.get_fignums():
        _b = io.BytesIO(); _plt.figure(_n).savefig(_b, format='png', dpi=110, bbox_inches='tight'); _imgs.append(base64.b64encode(_b.getvalue()).decode())
    _plt.close('all')
_imgs`);
      res.images = figs.toJs(); figs.destroy();
    }
  } catch (err) {
    res = { ok: false, stdout: '', error: String(err), test: null, lab: null };
  }
  current = null;
  postMessage({ id, type: 'done', ...res, ms: Math.round(performance.now() - t0) });
};
