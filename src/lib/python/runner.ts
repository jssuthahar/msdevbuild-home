/**
 * One Python worker per page, shared by every editor on it. Loads lazily (first
 * Run, or when a learner moves into an editor), so Pyodide's ~10 MB never costs
 * a visitor who only reads. A run that passes the time limit terminates the
 * worker, which is the only way to stop `while True: pass`; the next run
 * starts a fresh one.
 */
export interface RunResult {
  ok: boolean;
  stdout: string;
  error: string | null;
  test: { pass: boolean; message: string } | null;
  lab: string | null;
  ms: number;
  trace?: TraceResult;
  /** Playground: matplotlib figures as base64 PNG. */
  images?: string[];
  timedOut?: boolean;
}
/** One traced line: variables as [name, type, repr, items?] (items for list/tuple/set/dict); ret when a function returns. */
export interface TraceStep { line: number; scope: string; vars: [string, string, string, (string | [string, string])[] | null][]; out: string; ret?: string }
export interface TraceResult { steps: TraceStep[]; error: string | null; truncated: boolean }
export interface RunOptions {
  code: string;
  stdin?: string;
  test?: string;
  prelude?: string;
  onOut?: (text: string) => void;
  timeoutMs?: number;
  /** Visualiser: record every line instead of streaming output. */
  trace?: boolean;
  /** Playground: other files (name → text) written next to main.py so it can import them. */
  files?: Record<string, string>;
}
type State = 'idle' | 'loading' | 'ready' | 'running' | 'failed';

const WORKER_URL = '/python/py-worker.js';
let worker: Worker | null = null;
let state: State = 'idle';
let version = '';
let seq = 0;
const listeners = new Set<(s: State, text: string) => void>();
const pending = new Map<number, { resolve: (r: RunResult) => void; onOut?: (t: string) => void; onStart?: () => void }>();

function setState(s: State, text: string) {
  state = s;
  listeners.forEach((l) => l(s, text));
}

/** Subscribe to loader status (for "Loading Python…" lines). Returns an unsubscribe function. */
export function onStatus(fn: (s: State, text: string) => void) {
  listeners.add(fn);
  fn(state, state === 'ready' ? `Python ${version} ready` : '');
  return () => listeners.delete(fn);
}

/** Start the worker if it is not running. Safe to call often. */
export function warm() {
  if (worker) return;
  setState('loading', 'Loading Python… (about 10 MB, once per visit)');
  worker = new Worker(WORKER_URL);
  worker.onmessage = (e: MessageEvent) => {
    const m = e.data;
    if (m.type === 'status') setState(m.error ? 'failed' : state === 'idle' ? 'loading' : state, m.text);
    else if (m.type === 'ready') { version = m.version; setState('ready', `Python ${m.version} ready`); }
    else if (m.type === 'started') pending.get(m.id)?.onStart?.();
    else if (m.type === 'out') pending.get(m.id)?.onOut?.(m.text);
    else if (m.type === 'done') {
      const p = pending.get(m.id);
      pending.delete(m.id);
      if (!pending.size) setState('ready', `Python ${version} ready`);
      p?.resolve(m as RunResult);
    }
  };
  worker.onerror = () => setState('failed', 'Python could not start. Check your connection and reload.');
}

function reset() {
  worker?.terminate();
  worker = null;
  state = 'idle';
}

export function run(opts: RunOptions): Promise<RunResult> {
  warm();
  const id = ++seq;
  const limit = opts.timeoutMs ?? 10_000;
  return new Promise((resolve) => {
    let timer = 0;
    pending.set(id, {
      onOut: opts.onOut,
      // The limit counts from when the code starts, not while Python or a package downloads.
      onStart: () => {
        setState('running', 'Running…');
        timer = window.setTimeout(() => {
          if (!pending.has(id)) return;
          pending.delete(id);
          reset();
          setState('idle', 'Stopped. Python restarts on the next run.');
          resolve({ ok: false, stdout: '', error: `TimeoutError: the program ran for more than ${limit / 1000} seconds and was stopped. Look for a loop that never ends.`, test: null, lab: null, ms: limit, timedOut: true });
        }, limit);
      },
      resolve: (r) => { clearTimeout(timer); resolve(r); },
    });
    worker!.postMessage({ id, code: opts.code, stdin: opts.stdin ?? '', test: opts.test ?? '', prelude: opts.prelude ?? '', trace: !!opts.trace, files: opts.files ?? null });
  });
}

/** Stop whatever is running now. */
export function stop() {
  for (const [, p] of pending) p.resolve({ ok: false, stdout: '', error: 'Stopped.', test: null, lab: null, ms: 0 });
  pending.clear();
  reset();
  setState('idle', 'Stopped. Python restarts on the next run.');
}
