# MSDEVBUILD Python Academy: runs a learner's program and, optionally, the
# lesson's hidden test. One file, two users: the browser worker
# (public/python/py-worker.js, under Pyodide) and scripts/check-python-lessons.mjs
# (under the local CPython), so what the checker verifies is what learners get.
#
#   __msdb_run(code, stdin, test, prelude, emit) -> dict
#     code     the learner's source (shown in tracebacks as main.py)
#     stdin    text; each input() call takes the next line and echoes it
#     test     Python run after the code, in the same namespace (may be "")
#     prelude  Python run before the code, e.g. a game lab's robot API (may be "")
#     emit     callable(str) for live output, or None
import contextlib
import json
import re
import traceback

MAX_OUTPUT = 200_000  # characters; stops print-in-an-infinite-loop from flooding the page


class _OutputLimit(Exception):
    pass


class _Sink:
    def __init__(self, emit):
        self.parts = []
        self.size = 0
        self.emit = emit

    def write(self, text):
        text = str(text)
        self.size += len(text)
        if self.size > MAX_OUTPUT:
            raise _OutputLimit("Output limit reached (200,000 characters). Is something printing in an endless loop?")
        self.parts.append(text)
        if self.emit is not None:
            self.emit(text)
        return len(text)

    def flush(self):
        pass

    def value(self):
        return "".join(self.parts)


def _make_input(lines):
    pending = list(lines)

    def _input(prompt=""):
        if not pending:
            raise EOFError("input() wanted another line, but the Input box is empty. Add one line per input() call.")
        value = pending.pop(0)
        print(f"{prompt}{value}")  # echo like a terminal, so the output reads naturally
        return value

    return _input


def _format_error(exc):
    """A traceback that shows only the learner's own lines (main.py), not this harness."""
    if isinstance(exc, _OutputLimit):
        return f"OutputLimit: {exc}"
    frames = [f for f in traceback.extract_tb(exc.__traceback__) if f.filename == "main.py"]
    head = ["Traceback (most recent call last):\n"] + traceback.format_list(frames) if frames else []
    return "".join(head + traceback.format_exception_only(type(exc), exc)).rstrip()


def _exec(code, lines, prelude, emit, ns=None):
    """Run code in a fresh namespace. Returns (namespace, stdout, error or None)."""
    ns = ns if ns is not None else {"__name__": "__main__"}
    sink = _Sink(emit)
    ns["input"] = _make_input(lines)
    error = None
    with contextlib.redirect_stdout(sink):
        try:
            if prelude:
                exec(compile(prelude, "<lab>", "exec"), ns)
            exec(compile(code, "main.py", "exec"), ns)
        except SystemExit:
            pass
        except BaseException as exc:  # noqa: BLE001 - every learner error must be reported, not raised
            error = _format_error(exc)
    return ns, sink.value(), error


def __msdb_run(code, stdin="", test="", prelude="", emit=None):
    lines = stdin.split("\n") if stdin else []
    ns, out, error = _exec(code, lines, prelude, emit)
    result = {"ok": error is None, "stdout": out, "error": error, "test": None, "lab": None}

    if "__lab__" in ns:
        try:
            result["lab"] = json.dumps(ns["__lab__"]())
        except Exception as exc:  # noqa: BLE001
            result["lab"] = json.dumps({"error": str(exc)})

    if test:
        if error is not None:
            result["test"] = {"pass": False, "message": "Your code stopped with an error. Fix it first, then check again."}
            return result

        def run_with(inputs, subs=None):
            src = code
            for pattern, repl in (subs or {}).items():
                src, n = re.subn(pattern, lambda _m, r=repl: r, src)
                if not n:
                    raise AssertionError("Keep the starter line that sets up the values; the checker swaps in other values to test your code.")
            _ns, o, err = _exec(src, list(inputs), prelude, None)
            if err:
                raise AssertionError(f"With other inputs your code stopped with: {err.splitlines()[-1]}")
            return o

        tns = dict(ns)
        tns.update({"__stdout__": out, "__code__": code, "__run_with__": run_with})
        try:
            exec(compile(test, "<test>", "exec"), tns)
            result["test"] = {"pass": True, "message": "Correct! Challenge complete."}
        except AssertionError as exc:
            result["test"] = {"pass": False, "message": str(exc) or "Not quite. Check the task again."}
        except NameError as exc:
            result["test"] = {"pass": False, "message": f"Something the task asks for is missing: {exc}"}
        except Exception as exc:  # noqa: BLE001
            result["test"] = {"pass": False, "message": f"{type(exc).__name__}: {exc}"}
    return result


# ---------------------------------------------------------------- visualiser
# __msdb_trace(code, stdin) -> {"steps": [...], "error": str|None, "truncated": bool}
# One step per line Python is about to run, with the variables in scope and the
# output so far, so the page can play the program back line by line.
import sys
import types

MAX_STEPS = 300


class _StepLimit(Exception):
    pass


def _items(value):
    """Structured contents for the scene: list/tuple/set items, dict pairs (first 8)."""
    try:
        if isinstance(value, (list, tuple, set)):
            return [repr(v)[:24] for v in list(value)[:8]]
        if isinstance(value, dict):
            return [[repr(k)[:16], repr(v)[:16]] for k, v in list(value.items())[:8]]
    except Exception:  # noqa: BLE001
        pass
    return None


def _describe(name, value):
    text = repr(value)
    return [name, type(value).__name__, text if len(text) <= 80 else text[:77] + "...", _items(value)]


def _skip(name, value):
    return name.startswith("__") or name == "input" or isinstance(value, (types.ModuleType, types.FunctionType, type))


def _snapshot(frame):
    return [_describe(k, v) for k, v in frame.f_locals.items() if not _skip(k, v)]


def __msdb_trace(code, stdin=""):
    lines = stdin.split("\n") if stdin else []
    ns = {"__name__": "__main__", "input": _make_input(lines)}
    sink = _Sink(None)
    steps = []
    state = {"truncated": False}

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "main.py":
            return None
        if event == "line":
            if len(steps) >= MAX_STEPS:
                state["truncated"] = True
                raise _StepLimit()
            scope = "global" if frame.f_code.co_name == "<module>" else f"{frame.f_code.co_name}()"
            steps.append({"line": frame.f_lineno, "scope": scope, "vars": _snapshot(frame), "out": sink.value()})
        elif event == "return" and frame.f_code.co_name != "<module>":
            # A function hands back its result: the scene shows it leaving the machine.
            steps.append({"line": frame.f_lineno, "scope": f"{frame.f_code.co_name}()", "vars": _snapshot(frame), "out": sink.value(), "ret": repr(arg)[:40]})
        return tracer

    error = None
    with contextlib.redirect_stdout(sink):
        try:
            compiled = compile(code, "main.py", "exec")
            sys.settrace(tracer)
            try:
                exec(compiled, ns)
            finally:
                sys.settrace(None)
        except _StepLimit:
            pass
        except SystemExit:
            pass
        except BaseException as exc:  # noqa: BLE001
            error = _format_error(exc)
    # A final step: the state after the last line ran.
    final = [_describe(k, v) for k, v in ns.items() if not _skip(k, v)]
    steps.append({"line": 0, "scope": "global", "vars": final, "out": sink.value()})
    return {"steps": steps, "error": error, "truncated": state["truncated"]}
