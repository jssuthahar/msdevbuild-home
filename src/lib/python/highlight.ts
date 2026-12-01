/** A small Python syntax highlighter for the editor overlay and static code blocks. Returns HTML. */
const KEYWORDS = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(' '));
const BUILTINS = new Set('print input len range int float str bool list dict set tuple type isinstance round abs min max sum sorted enumerate zip open map filter any all repr help'.split(' '));

const TOKEN = /(#[^\n]*)|([rRbBfFuU]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\b)|(@\w+)|([A-Za-z_]\w*)/g;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlight(src: string): string {
  let out = '';
  let last = 0;
  for (const m of src.matchAll(TOKEN)) {
    out += esc(src.slice(last, m.index));
    const [t, com, str, num, dec, word] = m;
    if (com) out += `<span class="tk-c">${esc(t)}</span>`;
    else if (str) out += `<span class="tk-s">${esc(t)}</span>`;
    else if (num) out += `<span class="tk-n">${esc(t)}</span>`;
    else if (dec) out += `<span class="tk-d">${esc(t)}</span>`;
    else if (word && KEYWORDS.has(word)) out += `<span class="tk-k">${t}</span>`;
    else if (word && BUILTINS.has(word)) out += `<span class="tk-b">${t}</span>`;
    else out += esc(t);
    last = m.index! + t.length;
  }
  return out + esc(src.slice(last));
}
