/** One Python lesson. Prose fields accept `inline code` and **bold**, nothing else. */
export interface McqQuestion {
  q: string;
  /** Exactly four options. */
  options: [string, string, string, string];
  /** Index of the correct option. */
  answer: 0 | 1 | 2 | 3;
  /** Why the right answer is right (shown after answering). */
  why: string;
}

export interface Lesson {
  slug: string;
  title: string;
  /** <title> text before " | MSDEVBUILD". Keep it ≤ 47 characters. */
  seoTitle: string;
  /** Meta description, 120–160 characters. */
  description: string;
  /** The 30-second answer: ≤ 3 sentences, defines the topic in sentence one. Spoken by voice assistants. */
  answer: string;
  learn: string[];
  /** "Start with a question": a short real situation that makes the topic matter. */
  story: string;
  /** "Explain it like I'm 10": the idea with no jargon. */
  eli10: string;
  /** Optional stick-figure scene under "Explain it like I'm 10" (msdevbuild-config scenes/<id>.js). */
  scene?: { id: string; caption: string };
  /** Pro tip: the mistake people make and how to avoid it. */
  tip: string;
  why: string;
  explain: string[];
  syntax: string;
  table?: { head: string[]; rows: string[][] };
  /** The editable example that opens in the editor. */
  code: string;
  /** Exactly what `code` prints (checked by scripts/check-python-lessons.mjs). */
  expected: string;
  /** Lines fed to input(), one per line. */
  stdin?: string;
  realWorld: string;
  challenge: {
    task: string;
    starter: string;
    hint: string;
    /** Reference answer, shown behind "Show solution" and used by the checker. */
    solution: string;
    stdin?: string;
    /**
     * Python run after the learner's code, in the same namespace. Raise AssertionError with a
     * learner-friendly message to fail. Available: __stdout__ (what their code printed),
     * __code__ (their source), __run_with__(lines) -> stdout of their code fed those inputs.
     */
    test: string;
  };
  quiz: McqQuestion[];
  faq: { q: string; a: string }[];
  docs: { label: string; href: string }[];
  /** Interview questions (Full lesson view). Defaults to the FAQ plus two quiz questions. */
  interview?: { level: 'beginner' | 'intermediate' | 'advanced'; q: string; a: string }[];
  /** Step-by-step mode. Lessons without steps show only the full lesson. */
  steps?: Step[];
  /** Lesson quest framing: one-line mission and the badge earned at the end. */
  quest?: Quest;
}

export interface Quest {
  /** One short sentence: what the learner is helping with. */
  mission: string;
  badge: { icon: string; name: string };
}

/** Code block helper: keeps backslashes as typed (so "\n" stays two characters) and trims the edges. */
export const py = (s: TemplateStringsArray) => s.raw[0].replace(/^\n/, '').replace(/\s+$/, '');

/**
 * "Learn it step by step": a lesson as small screens, one idea each, answered by tapping.
 *   learn   an idea with a code sample
 *   choice  pick one of the options (set `predict` when the options are the code's output; the checker runs it)
 *   fill    tap tokens into the ___ blanks of `template`, in order
 *   order   tap the lines into the right order (`lines` is the correct order)
 *   code    write a few lines; `test` runs like a challenge test
 *   trace   run `code` one line at a time and watch the variable boxes and output change (traced at build time)
 *   sort    drag each item into the right bucket (`items[].b` is the bucket index)
 */
export type Step =
  | { kind: 'learn'; title: string; text: string; code?: string }
  | { kind: 'choice'; title: string; text?: string; code?: string; options: string[]; answer: number; why: string; predict?: boolean }
  | { kind: 'fill'; title: string; text?: string; template: string; tokens: string[]; answer: string[]; why: string }
  | { kind: 'order'; title: string; text?: string; lines: string[]; why: string }
  | { kind: 'code'; title: string; text: string; starter: string; solution: string; test: string; hint: string }
  | { kind: 'trace'; title: string; text?: string; code: string }
  | { kind: 'sort'; title: string; text?: string; buckets: string[]; items: { t: string; b: number }[]; why: string };
