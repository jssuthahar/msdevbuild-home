/**
 * Reads a CV or a LinkedIn "Save to PDF" file into lines of text, in the browser.
 * The file is never uploaded or stored. What the lines mean is src/lib/cv-parse.ts.
 */
export interface Line { t: string; /** Font size, 0 when unknown. */ size: number; /** Space above, 0 when unknown. */ gap: number; /** A new column starts here. */ col?: boolean }
export interface CvText { lines: Line[]; links: string[] }
export const CV_MAX_MB = 10;
const MAX_PAGES = 12;

export const linesOf = (text: string): Line[] => text.split(/\r?\n/).map((t) => ({ t: t.replace(/[\u00a0\u200b]/g, ' ').trim(), size: 0, gap: 0 })).filter((l) => l.t);

/** Throws an Error with a message for the member. */
export async function readCv(file: File): Promise<CvText> {
  if (file.size > CV_MAX_MB * 1024 * 1024) throw new Error(`This file is larger than ${CV_MAX_MB} MB. Try a smaller one, or paste the text.`);
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = String.fromCharCode(...data.slice(0, 1024)).includes('%PDF-');
  const zip = data[0] === 0x50 && data[1] === 0x4b;
  if (!pdf && !zip && !/\.(txt|md)$/i.test(file.name)) throw new Error('Use a PDF, Word (.docx) or text file.');
  let out: CvText;
  try {
    if (pdf) {
      const [lib, worker] = await Promise.all([import('pdfjs-dist/legacy/build/pdf.min.mjs'), import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')]);
      lib.GlobalWorkerOptions.workerSrc = worker.default;
      out = await readPdf(lib, data);
    } else out = zip ? await readDocx(data) : { lines: linesOf(new TextDecoder().decode(data)), links: [] };
  } catch (e) {
    if ((e as Error)?.name === 'PasswordException') throw new Error('This PDF has a password. Save a copy without one, or paste the text.');
    throw new Error('We could not open this file. Try another one, or paste the text.');
  }
  if (out.lines.reduce((n, l) => n + l.t.length, 0) < 60) throw new Error('We found no text in this file. It may be a scan. Paste the text instead.');
  return out;
}

/* ------------------------------------------------------------ PDF */

interface Item { t: string; x: number; y: number; w: number; size: number }
const DATEISH = /\b(19|20)\d{2}\b|present|current/i;

function toLines(items: Item[]): Line[] {
  const rows: Item[][] = [];
  for (const it of [...items].sort((a, b) => b.y - a.y || a.x - b.x)) {
    const row = rows.at(-1);
    if (row && Math.abs(row[0].y - it.y) <= Math.max(2, Math.min(row[0].size, it.size) * 0.35)) row.push(it); else rows.push([it]);
  }
  let last = 0;
  return rows.map((r) => {
    r.sort((a, b) => a.x - b.x);
    let t = '';
    let end = 0;
    for (const it of r) {
      const space = it.x - end;
      // A wide space inside a line separates two things, such as a job title and its dates.
      t += !t ? it.t : space > it.size * 2 ? `\t${it.t}` : space > it.size * 0.15 && !/\s$/.test(t) ? ` ${it.t}` : it.t;
      end = it.x + it.w;
    }
    const gap = last ? last - r[0].y : 0;
    last = r[0].y;
    return { t: t.replace(/[\u00a0\u200b ]+/g, ' ').replace(/ ?\t ?/g, '\t').trim(), size: Math.max(...r.map((i) => i.size)), gap };
  }).filter((l) => l.t);
}

/** Finds the empty strip between a sidebar and the main column; 0 for a page with one column. */
function gutter(items: Item[], width: number, height: number): number {
  let best = { n: 0, at: 0 };
  let run: number[] = [];
  const close = () => { if (run.length > best.n) best = { n: run.length, at: run[Math.floor(run.length / 2)] }; run = []; };
  for (let cut = width * 0.22; cut <= width * 0.75; cut += 3) {
    // A name banner across the top of the page is allowed to cross the strip.
    const crosses = items.some((i) => i.x < cut && i.x + i.w > cut && i.y < height * 0.75);
    const left = items.filter((i) => i.x + i.w <= cut);
    const right = items.filter((i) => i.x >= cut);
    const column = (xs: Item[]) => { const l = toLines(xs); return l.length >= 6 && l.filter((x) => DATEISH.test(x.t) && x.t.length < 40).length < l.length * 0.35; };
    if (!crosses && column(left) && column(right)) run.push(cut); else close();
  }
  close();
  return best.at;
}

export async function readPdf(lib: { getDocument: (o: any) => any }, data: Uint8Array): Promise<CvText> {
  const task = lib.getDocument({ data });
  const doc = await task.promise;
  const main: Line[] = [];
  const side: Line[] = [];
  const links: string[] = [];
  try {
    for (let n = 1; n <= Math.min(doc.numPages, MAX_PAGES); n++) {
      const page = await doc.getPage(n);
      const [, , width, height] = page.view;
      const items: Item[] = (await page.getTextContent()).items.filter((i: any) => i.str?.trim())
        .map((i: any) => ({ t: i.str, x: i.transform[4], y: i.transform[5], w: i.width, size: Math.hypot(i.transform[2], i.transform[3]) }));
      const at = gutter(items, width, height);
      if (!at) main.push(...toLines(items));
      else {
        const left = items.filter((i) => i.x + i.w <= at);
        const right = items.filter((i) => i.x + i.w > at);
        const [small, big] = at < width / 2 ? [left, right] : [right.filter((i) => i.x >= at), items.filter((i) => i.x < at)];
        main.push(...toLines(big));
        side.push(...toLines(small).map((l, i) => (i ? l : { ...l, col: true })));
      }
      for (const a of await page.getAnnotations()) if (typeof a.url === 'string') links.push(a.url);
    }
  } finally { await task.destroy(); }
  return { lines: [...main, ...side], links };
}

/* ------------------------------------------------------------ Word */

async function unzip(data: Uint8Array, names: string[]): Promise<Record<string, string>> {
  const v = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let end = data.length - 22;
  while (end >= 0 && v.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error('not a zip');
  const out: Record<string, string> = {};
  let p = v.getUint32(end + 16, true);
  for (let i = v.getUint16(end + 10, true); i > 0; i--) {
    const [method, size, nameLen] = [v.getUint16(p + 10, true), v.getUint32(p + 20, true), v.getUint16(p + 28, true)];
    const name = new TextDecoder().decode(data.subarray(p + 46, p + 46 + nameLen));
    if (names.includes(name)) {
      const at = v.getUint32(p + 42, true);
      const from = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true);
      const raw = data.slice(from, from + size);
      out[name] = await new Response(method === 8 ? new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')) : raw).text();
    }
    p += 46 + nameLen + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
  }
  return out;
}

async function readDocx(data: Uint8Array): Promise<CvText> {
  const files = await unzip(data, ['word/document.xml', 'word/_rels/document.xml.rels']);
  const xml = (s: string) => new DOMParser().parseFromString(s, 'application/xml');
  const doc = xml(files['word/document.xml']);
  const lines: Line[] = [];
  for (const p of doc.getElementsByTagName('w:p')) {
    if (p.closest('mc\\:Fallback, Fallback')) continue;
    let t = '';
    for (const e of p.getElementsByTagName('*')) {
      if (e.parentElement?.closest('w\\:p, p') !== p) continue;
      if (e.tagName === 'w:t') t += e.textContent; else if (e.tagName === 'w:tab' && e.parentElement?.tagName === 'w:r') t += '\t'; else if (e.tagName === 'w:br') t += '\n';
    }
    const size = Math.max(0, ...[...p.getElementsByTagName('w:sz')].map((e) => Number(e.getAttribute('w:val')) / 2 || 0));
    const bullet = p.getElementsByTagName('w:numPr').length > 0;
    lines.push(...linesOf(t).map((l, i) => ({ ...l, t: bullet && !i ? `• ${l.t}` : l.t, size })));
  }
  const links = [...xml(files['word/_rels/document.xml.rels'] ?? '<x/>').getElementsByTagName('Relationship')].filter((r) => r.getAttribute('TargetMode') === 'External').map((r) => r.getAttribute('Target') ?? '');
  return { lines, links };
}
