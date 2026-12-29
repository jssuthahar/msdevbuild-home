/**
 * Python course certificates (same approach as Azure's "Ready" certificate).
 * Issued in the browser after passing a course's final exam, stored in localStorage, and
 * shared as a link whose query string carries the details plus a checksum, so an edited
 * link is detected. That detects edits, not forgery; the page says so. When the server marked the
 * exam, the certificate is signed instead (exam-client.ts claimCert).
 */
import { load, type ExamAttempt } from './progress';
import { SD_TRACKS } from '../../data/system-design/mobile/tracks';

export interface Cert {
  name: string;
  /** e.g. MSDB-PY101-4K9QX2A */
  id: string;
  course: string;   // slug, e.g. py-101
  code: string;     // PY-101
  title: string;    // Python Core
  percent: number;
  date: string;     // YYYY-MM-DD
  /** Signed by the server (src/lib/signed-cert.ts); shared as /verify/?id=… */
  signed?: true;
}

/** Branding per track: Python courses (py-*), AI section courses (SD_TRACKS track 'AI'), Security courses (track 'Security') or System Design domains. */
export function brandFor(course: string) {
  return course.startsWith('py-')
    ? { badge: 'PYTHON', line: 'MSDEVBUILD · PYTHON', by: 'MSDEVBUILD · Python', path: '/python/certificate/', li: 'Python',
        note: ['Course completion certificate from MSDEVBUILD Python, issued after a browser-based final exam.', 'It is not a Python Software Foundation or vendor certification.'] }
    : (() => {
        const t = SD_TRACKS.find((x) => x.slug === course);
        const li = t?.track ?? 'Mobile System Design';
        if (li === 'AI') return { badge: 'AI', line: 'MSDEVBUILD · AI', by: 'MSDEVBUILD · AI', path: `${t!.base}certificate/`, li: 'AI',
          note: ['Course completion certificate from MSDEVBUILD AI, issued after a browser-based final exam.', 'It is not a Microsoft or vendor certification.'] };
        if (li === 'Security') return { badge: 'SECURITY', line: 'MSDEVBUILD · SECURITY', by: 'MSDEVBUILD · Security', path: `${t!.base}certificate/`, li: 'Security',
          note: ['Course completion certificate from MSDEVBUILD Security, issued after a browser-based final exam.', 'It is not a Microsoft or vendor certification.'] };
        return { badge: 'SYSTEM DESIGN', line: 'MSDEVBUILD · SYSTEM DESIGN', by: 'MSDEVBUILD · System Design', path: `${t?.base ?? `/system-design/mobile/${course}/`}certificate/`, li,
          note: [`Course completion certificate from MSDEVBUILD ${li}, issued after a browser-based final exam.`, 'It is not a Microsoft or vendor certification.'] };
      })();
}

const KEY = (course: string) => `msdb:python:cert:${course}`;
const SALT = 'msdevbuild-python-academy-v1';

/** FNV-1a, base36. Detects edits, not forgery. */
export function fnv(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}
export const checksum = (c: Cert) => fnv(`${SALT}|${c.name}|${c.id}|${c.course}|${c.percent}|${c.date}`);

/** Best passing final-exam attempt for a course, if any. One the server marked comes first: it can be signed. */
export function bestPass(course: string): ExamAttempt | undefined {
  return (load().exams[course] ?? []).filter((a) => a.passed).sort((a, b) => Number(!!b.session) - Number(!!a.session) || b.pct - a.pct)[0];
}

export function loadCert(course: string): Cert | null {
  try { const raw = localStorage.getItem(KEY(course)); return raw ? (JSON.parse(raw) as Cert) : null; } catch { return null; }
}

/** The learner's certificate to show. null also when a later pass can replace an unsigned one with a signed one. */
export function currentCert(course: string): Cert | null {
  const c = loadCert(course);
  return c && !c.signed && bestPass(course)?.session ? null : c;
}

export function issueCert(name: string, course: { slug: string; code: string; title: string }, a: ExamAttempt): Cert {
  const clean = name.trim().replace(/\s+/g, ' ').slice(0, 60);
  const id = `MSDB-${course.code.replace(/-/g, '')}-${fnv(`${clean}|${a.at}`).toUpperCase().padStart(7, '0').slice(0, 7)}`;
  const cert: Cert = { name: clean, id, course: course.slug, code: course.code, title: course.title, percent: a.pct, date: a.at.slice(0, 10) };
  return saveCert(cert);
}
export function saveCert(cert: Cert): Cert {
  try { localStorage.setItem(KEY(cert.course), JSON.stringify(cert)); } catch { /* private mode: the link still works */ }
  return cert;
}
/** The link to give to others: the live check for a signed certificate, else the link that carries the details. */
export const shareUrl = (c: Cert) => (c.signed ? `${location.origin}/verify/?id=${c.id}` : certUrl(c));

export function certUrl(c: Cert, origin = location.origin) {
  const q = new URLSearchParams({ n: c.name, id: c.id, k: c.course, code: c.code, t: c.title, p: String(c.percent), d: c.date, c: checksum(c) });
  return `${origin}${brandFor(c.course).path}?${q}`;
}

export function certFromUrl(search: string): { cert: Cert; valid: boolean } | null {
  const q = new URLSearchParams(search);
  const name = q.get('n'), id = q.get('id'), course = q.get('k'), date = q.get('d');
  if (!name || !id || !course || !date) return null;
  const cert: Cert = { name, id, course, code: q.get('code') ?? course.toUpperCase(), title: q.get('t') ?? '', percent: Number(q.get('p')), date };
  return { cert, valid: q.get('c') === checksum(cert) && cert.percent >= 70 };
}

export function linkedInAddUrl(c: Cert) {
  const [y, m] = c.date.split('-');
  const q = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME', name: `${c.code} ${c.title} (${brandFor(c.course).li})`, organizationName: 'MSDEVBUILD',
    issueYear: y, issueMonth: String(Number(m)), certUrl: shareUrl(c), certId: c.id,
  });
  return `https://www.linkedin.com/profile/add?${q}`;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const pretty = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Round badge (600×600). */
export function badgeSvg(c: Pick<Cert, 'code' | 'title'> & { course?: string }, size = 600) {
  const label = brandFor(c.course ?? 'py-').badge;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="${size}" height="${size}" role="img" aria-label="${esc(c.code)} badge">
  <defs><linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b2a4a"/><stop offset=".55" stop-color="#0078d4"/><stop offset="1" stop-color="#00b7c3"/></linearGradient></defs>
  <circle cx="300" cy="300" r="282" fill="url(#pbg)"/>
  <circle cx="300" cy="300" r="250" fill="none" stroke="#ffd75e" stroke-width="7" stroke-dasharray="14 10"/>
  <text x="300" y="190" text-anchor="middle" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" font-weight="800" fill="#ffd75e" letter-spacing="5">${label}</text>
  <text x="300" y="300" text-anchor="middle" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="104" font-weight="900" fill="#fff">${esc(c.code)}</text>
  <rect x="140" y="335" width="320" height="70" rx="35" fill="#ffd75e"/>
  <text x="300" y="383" text-anchor="middle" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" font-weight="900" fill="#1b2a3d" letter-spacing="3">CERTIFIED</text>
  <text x="300" y="455" text-anchor="middle" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="28" fill="#deecf9">${esc(c.title)}</text>
  <text x="300" y="500" text-anchor="middle" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="22" fill="#9cc9ee" letter-spacing="3">MSDEVBUILD</text>
</svg>`;
}

/** The certificate (1600×1130, landscape A4-ish). */
export function certSvg(c: Cert, verifyHost = c.signed ? 'msdevbuild.com/verify' : `msdevbuild.com${brandFor(c.course).path.replace(/\/$/, '')}`) {
  const b = brandFor(c.course);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1130" width="1600" height="1130" role="img" aria-label="${esc(c.code)} certificate for ${esc(c.name)}">
  <rect width="1600" height="1130" fill="#fdfcf7"/>
  <rect x="30" y="30" width="1540" height="1070" rx="28" fill="none" stroke="#0b2a4a" stroke-width="10"/>
  <rect x="56" y="56" width="1488" height="1018" rx="18" fill="none" stroke="#e0a800" stroke-width="3"/>
  <path d="M30 250 C 420 120, 1180 360, 1570 210 L1570 58 Q1570 30 1542 30 L58 30 Q30 30 30 58 Z" fill="#00b7c3" opacity=".08"/>
  <g transform="translate(1260 100) scale(0.44)">${badgeSvg(c).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
  <text x="120" y="170" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" font-weight="800" fill="#0078d4" letter-spacing="8">${b.line}</text>
  <text x="120" y="206" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="24" fill="#4a5163">Multi-Stack Dev Build</text>
  <text x="120" y="295" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="76" font-weight="800" fill="#0b1020">Certificate of Completion</text>
  <text x="120" y="372" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="32" fill="#4a5163">This certifies that</text>
  <text x="120" y="490" font-family="Georgia, 'Times New Roman', serif" font-size="96" font-style="italic" fill="#0b2a4a">${esc(c.name)}</text>
  <line x1="120" y1="522" x2="1180" y2="522" stroke="#d8d2bd" stroke-width="3"/>
  <text x="120" y="602" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" fill="#0b1020">has completed the course <tspan font-weight="800">${esc(c.code)} ${esc(c.title)}</tspan></text>
  <text x="120" y="654" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" fill="#0b1020">and passed its final examination with a score of <tspan font-weight="800" fill="#107c10">${c.percent}%</tspan>.</text>
  <g font-family="Segoe UI, Inter, Arial, sans-serif" fill="#4a5163" font-size="26">
    <text x="120" y="822">COMPLETION DATE</text><text x="120" y="864" font-size="34" fill="#0b1020" font-weight="600">${pretty(c.date)}</text>
    <text x="620" y="822">CERTIFICATE ID</text><text x="620" y="864" font-size="34" fill="#0b1020" font-weight="600">${esc(c.id)}</text>
    <text x="1120" y="822">ISSUED BY</text><text x="1120" y="864" font-size="34" fill="#0b1020" font-weight="600">Suthahar Jegatheesan</text><text x="1120" y="900" font-size="24">${b.by}</text>
  </g>
  <text x="120" y="992" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="21" fill="#6b7280">${b.note[0]}</text>
  <text x="120" y="1020" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="21" fill="#6b7280">${b.note[1]}</text>
  <text x="120" y="1048" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="21" fill="#6b7280">Verify: ${esc(verifyHost)} · ID ${esc(c.id)}</text>
</svg>`;
}

/** SVG → PNG download. */
export async function downloadPng(svg: string, filename: string, w: number, h: number) {
  const img = new Image();
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = rej; img.src = url; });
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  canvas.getContext('2d')!.drawImage(img, 0, 0, w, h);
  URL.revokeObjectURL(url);
  const blob: Blob = await new Promise((r) => canvas.toBlob((b) => r(b!), 'image/png'));
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
