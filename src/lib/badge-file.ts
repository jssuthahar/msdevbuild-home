/**
 * Digital badge files (Open Badges 3.0). "Baking" puts the signed certificate inside the badge PNG
 * as an iTXt chunk, so the picture itself can be checked by any site that supports the standard.
 */
const KEYWORD = 'openbadgecredential';

function crc(d: Uint8Array) {
  let c = ~0;
  for (const b of d) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0); }
  return ~c >>> 0;
}
export function bake(png: Uint8Array, jws: string) {
  const text = new TextEncoder().encode(`${KEYWORD}\0\0\0\0\0${jws}`);
  const body = new Uint8Array(4 + text.length);
  body.set([105, 84, 88, 116]); body.set(text, 4); // iTXt
  const out = new Uint8Array(png.length + body.length + 8), view = new DataView(out.buffer);
  const at = 33; // after the signature and the IHDR chunk
  out.set(png.subarray(0, at));
  view.setUint32(at, text.length); out.set(body, at + 4); view.setUint32(at + 4 + body.length, crc(body));
  out.set(png.subarray(at), at + 8 + body.length);
  return out;
}
/** The signed certificate inside a badge file: a baked PNG or the plain signed text. null = none. */
export function unbake(file: Uint8Array): string | null {
  const dec = new TextDecoder();
  if (file[0] !== 0x89) { const t = dec.decode(file).trim(); return /^[\w-]+\.[\w-]+\.[\w-]+$/.test(t) ? t : null; }
  const view = new DataView(file.buffer, file.byteOffset, file.byteLength);
  for (let at = 8; at + 12 <= file.length; at += view.getUint32(at) + 12) {
    const data = file.subarray(at + 8, at + 8 + view.getUint32(at));
    if (dec.decode(file.subarray(at + 4, at + 8)) === 'iTXt' && dec.decode(data.subarray(0, KEYWORD.length)) === KEYWORD) return dec.decode(data.subarray(KEYWORD.length + 5));
  }
  return null;
}
export function save(data: BlobPart, type: string, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
/** Downloads the course badge with the signed certificate inside. Throws when the picture cannot be loaded. */
export async function saveBadge(course: string, id: string, jws: string) {
  const r = await fetch(`/badges/${course}.png`);
  if (!r.ok) throw new Error(`badge ${r.status}`);
  save(bake(new Uint8Array(await r.arrayBuffer()), jws), 'image/png', `${id}-badge.png`);
}
