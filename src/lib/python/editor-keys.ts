/**
 * Code-editor behaviour for a <textarea> with a highlighted <pre> behind it.
 * Used by the lesson editor (PyEditor) and the playground, so both type the same way:
 * Tab indents (Escape first to tab out of the editor), Enter keeps the indentation
 * and adds a level after a colon, Ctrl/Cmd+Enter runs.
 */
import { highlight } from './highlight';

export function attachEditor(src: HTMLTextAreaElement, hl: HTMLElement, onRun: () => void) {
  let escaped = false;
  const paint = () => { hl.innerHTML = highlight(src.value) + '\n'; hl.scrollTop = src.scrollTop; hl.scrollLeft = src.scrollLeft; };
  const insert = (text: string) => {
    const { selectionStart: a, selectionEnd: b, value } = src;
    src.value = value.slice(0, a) + text + value.slice(b);
    src.selectionStart = src.selectionEnd = a + text.length;
    paint();
    src.dispatchEvent(new Event('input', { bubbles: true }));
  };
  src.addEventListener('input', paint);
  src.addEventListener('scroll', () => { hl.scrollTop = src.scrollTop; hl.scrollLeft = src.scrollLeft; });
  src.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { escaped = true; return; }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); onRun(); return; }
    if (e.key === 'Tab' && !escaped && !e.shiftKey) { e.preventDefault(); insert('    '); return; }
    if (e.key === 'Enter' && !e.shiftKey) {
      const line = src.value.slice(0, src.selectionStart).split('\n').pop()!;
      const indent = line.match(/^\s*/)![0] + (/:\s*(#.*)?$/.test(line) ? '    ' : '');
      e.preventDefault();
      insert('\n' + indent);
    }
    escaped = false;
  });
  return { paint, set: (code: string) => { src.value = code; paint(); } };
}
