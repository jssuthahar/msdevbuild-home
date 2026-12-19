/** Build-time helper for share images: a member's Google photo as a data URI, '' when there is none. */
import sharp from 'sharp';

const cache = new Map<string, Promise<string>>();
export function photoData(url: string): Promise<string> {
  if (!cache.has(url)) cache.set(url, load(url));
  return cache.get(url)!;
}
async function load(url: string) {
  if (!/^https:\/\/lh3\.googleusercontent\.com\//.test(url)) return '';
  try {
    const r = await fetch(url.replace(/=s\d+(-c)?$/, '=s400-c'), { signal: AbortSignal.timeout(8000) });
    if (!r.ok) return '';
    const png = await sharp(Buffer.from(await r.arrayBuffer())).resize(240, 240).png().toBuffer();
    return `data:image/png;base64,${png.toString('base64')}`;
  } catch { return ''; }
}
