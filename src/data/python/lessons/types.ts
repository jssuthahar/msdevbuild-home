/** One Python Academy lesson. Prose fields accept `inline code` and **bold**, nothing else. */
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
}

/** Code block helper: keeps backslashes as typed (so "\n" stays two characters) and trims the edges. */
export const py = (s: TemplateStringsArray) => s.raw[0].replace(/^\n/, '').replace(/\s+$/, '');
