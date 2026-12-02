/**
 * Share cards (1200×630 Open Graph / X / LinkedIn) for Mobile System Design pages.
 *
 *   node scripts/og/mobile-system-design.mjs
 *
 * Writes the SVG source of each card to scripts/og/mobile-system-design/<name>.svg and the PNG to
 * public/og/system-design/mobile/.../og.png. Every PNG is named og.png on purpose: BaseLayout
 * only sends summary_large_image and the 1200×630 size hints for paths ending in /og.png.
 * Pages pick the card up through the `og` field on the lesson or the domain page data.
 *
 * Layout: words on the left (eyebrow, short headline, one-line subhead, wordmark and author),
 * the page's idea drawn on the right. Rendered with sharp (librsvg); needs the Inter font installed.
 */
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = join(ROOT, 'scripts', 'og', 'mobile-system-design');
const OUT = join(ROOT, 'public', 'og', 'system-design', 'mobile');

const W = 1200, H = 630;
const FONT = "Inter, 'Segoe UI', Arial, sans-serif";
const MONO = "Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const C = {
  blue: '#0078d4', sky: '#5cb8ff', ink: '#ffffff', soft: '#c3d3e6', mute: '#8ea6c2',
  box: '#0f3157', boxLine: '#2e7fd0', green: '#3fb950', greenBg: '#123d2a', red: '#ff6b6b', redBg: '#4a1d24',
  amber: '#ffd75e', amberBg: '#45391a', panel: '#0d2340',
};
const x = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- shared pieces ---------- */

const defs = `<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b2a4a"/><stop offset="1" stop-color="#0b1526"/></linearGradient>
  <radialGradient id="glow" cx="1" cy="0" r="0.75"><stop offset="0" stop-color="#00b7c3" stop-opacity=".32"/><stop offset="1" stop-color="#00b7c3" stop-opacity="0"/></radialGradient>
  <radialGradient id="glow2" cx="0" cy="1" r="0.6"><stop offset="0" stop-color="#0078d4" stop-opacity=".35"/><stop offset="1" stop-color="#0078d4" stop-opacity="0"/></radialGradient>
  <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.sky}"/></marker>
  <marker id="ahg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.green}"/></marker>
  <marker id="ahr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.red}"/></marker>
  <marker id="aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.amber}"/></marker>
</defs>`;

/** Left column: eyebrow, headline lines, subhead lines, rule, wordmark, author. */
function words({ eyebrow, head, size = 60, sub = [], tagline }) {
  const lh = Math.round(size * 1.12);
  const top = 150;
  let s = `<text x="72" y="96" font-size="19" font-weight="700" letter-spacing="2.2" fill="${C.sky}">${x(eyebrow.toUpperCase())}</text>`;
  head.forEach((line, i) => {
    s += `<text x="70" y="${top + size * 0.9 + i * lh}" font-size="${size}" font-weight="800" letter-spacing="-1.2" fill="${C.ink}">${line}</text>`;
  });
  const subTop = top + size * 0.9 + (head.length - 1) * lh + 52;
  sub.forEach((line, i) => {
    s += `<text x="72" y="${subTop + i * 34}" font-size="25" font-weight="500" fill="${C.soft}">${x(line)}</text>`;
  });
  s += `<rect x="72" y="508" width="44" height="4" rx="2" fill="${C.blue}"/>`;
  s += `<text x="72" y="556" font-size="26" font-weight="800" letter-spacing="0.5"><tspan fill="${C.sky}">MS</tspan><tspan fill="${C.ink}">DEVBUILD</tspan></text>`;
  s += `<text x="72" y="588" font-size="18" font-weight="500" fill="${C.mute}">Suthahar Jegatheesan${tagline ? `  ·  ${x(tagline)}` : ''}</text>`;
  return s;
}

/** A labelled box. tone: blue (ordinary), green (wanted), red (unwanted), amber (decision). */
function box(bx, by, bw, bh, label, { sub, tone = 'blue', size = 17, mono = false, r = 10 } = {}) {
  const t = { blue: [C.box, C.boxLine, C.ink], green: [C.greenBg, C.green, '#d6ffe1'], red: [C.redBg, C.red, '#ffd9d9'], amber: [C.amberBg, C.amber, '#fff1c4'], dim: ['#0e2238', '#2a4563', C.mute] }[tone];
  const cy = by + bh / 2;
  let s = `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${r}" fill="${t[0]}" stroke="${t[1]}" stroke-width="2"/>`;
  const fam = mono ? `font-family="${MONO}"` : '';
  if (sub) {
    s += `<text x="${bx + bw / 2}" y="${cy - 3}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${t[2]}" ${fam}>${x(label)}</text>`;
    s += `<text x="${bx + bw / 2}" y="${cy + 17}" text-anchor="middle" font-size="13" font-weight="500" fill="${C.mute}">${x(sub)}</text>`;
  } else {
    s += `<text x="${bx + bw / 2}" y="${cy + size * 0.36}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${t[2]}" ${fam}>${x(label)}</text>`;
  }
  return s;
}
const arrow = (x1, y1, x2, y2, { color = C.sky, dash = '', marker = 'ah', w = 2.5 } = {}) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${color}" stroke-width="${w}" fill="none" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#${marker})"/>`;
const label = (lx, ly, s, { color = C.soft, size = 14, anchor = 'middle', weight = 600, mono = false } = {}) =>
  `<text x="${lx}" y="${ly}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${mono ? `font-family="${MONO}"` : ''}>${x(s)}</text>`;
/** Simple phone outline with a screen area; returns markup, caller draws on the screen. */
const phone = (px, py, pw, ph) =>
  `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="#08192d" stroke="#3b6a9c" stroke-width="3"/>` +
  `<rect x="${px + pw / 2 - 28}" y="${py + 12}" width="56" height="7" rx="3.5" fill="#3b6a9c"/>`;

/* ---------- right-hand motifs ---------- */

function hubMotif() {
  const apps = [
    ['Taxi booking', 'MSD-101', true], ['Food delivery', 'MSD-102'], ['E-wallet and QR', 'MSD-103'],
    ['Chat app', 'MSD-104'], ['Shopping app', 'MSD-105'], ['Short video', 'MSD-106'],
  ];
  let s = '';
  const x0 = 700, y0 = 120, cw = 200, ch = 112, gx = 22, gy = 22;
  apps.forEach(([name, code, live], i) => {
    const cx = x0 + (i % 2) * (cw + gx), cy = y0 + Math.floor(i / 2) * (ch + gy);
    s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="14" fill="${live ? C.box : '#0e2238'}" stroke="${live ? C.sky : '#2a4563'}" stroke-width="${live ? 3 : 2}"/>`;
    s += label(cx + 18, cy + 34, code, { anchor: 'start', size: 14, color: live ? C.sky : C.mute, weight: 700, mono: true });
    s += label(cx + 18, cy + 66, name, { anchor: 'start', size: 21, color: live ? C.ink : '#a9bdd4', weight: 700 });
    if (live) {
      s += `<rect x="${cx + 18}" y="${cy + 80}" width="62" height="22" rx="11" fill="${C.greenBg}" stroke="${C.green}" stroke-width="1.5"/>`;
      s += label(cx + 49, cy + 96, 'LIVE', { size: 12, color: C.green, weight: 800 });
    } else {
      s += label(cx + 18, cy + 96, 'Coming soon', { anchor: 'start', size: 13, color: C.mute, weight: 500 });
    }
  });
  return s;
}

function courseMotif() {
  // Phone with a city map: streets, a route, the pickup pin and the car.
  const px = 730, py = 70, pw = 230, ph = 450;
  let s = phone(px, py, pw, ph);
  s += `<rect x="${px + 12}" y="${py + 30}" width="${pw - 24}" height="${ph - 44}" rx="16" fill="#10273f"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${px + 12} ${py + 70 + i * 52} L${px + pw - 12} ${py + 50 + i * 52}" stroke="#1d3d60" stroke-width="7"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M${px + 40 + i * 52} ${py + 30} L${px + 60 + i * 52} ${py + ph - 140}" stroke="#1d3d60" stroke-width="7"/>`;
  s += `<path d="M${px + 52} ${py + 270} L${px + 92} ${py + 190} L${px + 148} ${py + 180} L${px + 172} ${py + 96}" stroke="${C.sky}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 0"/>`;
  s += `<circle cx="${px + 52}" cy="${py + 270}" r="11" fill="${C.green}" stroke="#fff" stroke-width="3"/>`;
  s += `<rect x="${px + 160}" y="${py + 84}" width="24" height="24" rx="6" fill="${C.amber}" stroke="#fff" stroke-width="3"/>`;
  // Bottom sheet
  const sy = py + ph - 128;
  s += `<rect x="${px + 12}" y="${sy}" width="${pw - 24}" height="114" rx="16" fill="#f4f8fc"/>`;
  s += label(px + 30, sy + 32, 'CityHop', { anchor: 'start', size: 15, color: '#0b2a4a', weight: 800 });
  s += label(px + 30, sy + 56, 'Driver 3 min away', { anchor: 'start', size: 15, color: '#33506f', weight: 600 });
  s += `<rect x="${px + 30}" y="${sy + 70}" width="${pw - 60}" height="30" rx="15" fill="${C.blue}"/>`;
  s += label(px + pw / 2, sy + 90, 'Book ride', { size: 14, color: '#fff', weight: 700 });
  // Fact chips to the right of the phone
  const chips = [['14', 'lessons'], ['Live', 'simulator on Azure'], ['Exam', 'and certificate']];
  chips.forEach(([big, small], i) => {
    const cx = 985, cy = 120 + i * 130;
    s += `<rect x="${cx}" y="${cy}" width="160" height="96" rx="14" fill="${C.box}" stroke="${C.boxLine}" stroke-width="2"/>`;
    s += label(cx + 18, cy + 44, big, { anchor: 'start', size: 30, color: i === 0 ? C.amber : C.ink, weight: 800 });
    s += label(cx + 18, cy + 72, small, { anchor: 'start', size: 14, color: C.soft, weight: 600 });
  });
  return s;
}

function overallMotif() {
  // One phone, three roads: a lossy live stream, an exactly-once command, push only to wake.
  const px = 690, py = 120, pw = 124, ph = 400, ex = px + pw + 8, bx = 1020;
  let s = phone(px, py, pw, ph);
  s += label(px + pw / 2, py + 196, 'CityHop', { size: 18, color: C.ink, weight: 800 });
  s += label(px + pw / 2, py + 220, 'rider + driver', { size: 13, color: C.mute, weight: 600 });
  // Stream road
  let y = 190;
  s += label(ex + 14, y - 46, 'LIVE STREAM', { anchor: 'start', size: 14, color: C.sky, weight: 800 });
  s += label(ex + 14, y - 22, 'WebSocket, every 4 s', { anchor: 'start', size: 15, color: C.soft });
  s += `<path d="M${ex} ${y} L${bx - 8} ${y}" stroke="${C.sky}" stroke-width="3" stroke-dasharray="3 10" stroke-linecap="round" fill="none" marker-end="url(#ah)"/>`;
  [870, 910, 990].forEach((cx) => { s += `<circle cx="${cx}" cy="${y}" r="7" fill="${C.sky}"/>`; });
  s += `<circle cx="950" cy="${y}" r="7" fill="#0b2038" stroke="${C.red}" stroke-width="2.5"/>`;
  s += label(950, y + 28, 'lost? fine', { size: 13, color: C.red, weight: 700 });
  s += box(bx, y - 28, 120, 56, 'Live map');
  // Command road
  y = 340;
  s += label(ex + 14, y - 46, 'COMMAND · HTTPS', { anchor: 'start', size: 14, color: C.green, weight: 800 });
  s += label(ex + 14, y - 16, 'POST /rides', { anchor: 'start', size: 17, color: C.ink, weight: 700, mono: true });
  s += arrow(ex, y, bx - 6, y, { color: C.green, marker: 'ahg', w: 3 });
  s += label(ex + 14, y + 26, 'Idempotency-Key', { anchor: 'start', size: 14, color: C.amber, weight: 600, mono: true });
  s += label(ex + 14, y + 46, 'same on every retry', { anchor: 'start', size: 13, color: C.soft });
  s += box(bx, y - 28, 120, 56, '1 trip', { tone: 'green', size: 20 });
  // Push road (back to the phone)
  y = 470;
  s += label(ex + 14, y - 22, 'PUSH', { anchor: 'start', size: 14, color: C.amber, weight: 800 });
  s += label(ex + 14, y + 28, 'wakes a sleeping app', { anchor: 'start', size: 13, color: C.soft });
  s += `<path d="M${bx - 4} ${y} L${ex + 6} ${y}" stroke="${C.amber}" stroke-width="2.5" stroke-dasharray="8 6" fill="none" marker-end="url(#aha)"/>`;
  s += box(bx, y - 28, 120, 56, 'Wake up', { tone: 'amber' });
  return s;
}

function architectureMotif() {
  let s = '';
  // Command path (top), live path (bottom), matching in the middle.
  const bw = 132, bh = 54;
  s += label(690, 96, 'COMMAND PATH', { anchor: 'start', size: 13, color: C.green, weight: 800 });
  const top = [['Rider app', 'iOS / Android', 690], ['Front Door', 'global entry', 840], ['API Mgmt', 'token + limits', 990]];
  top.forEach(([l, sub, bx]) => { s += box(bx, 110, bw, bh, l, { sub }); });
  s += arrow(822, 137, 838, 137); s += arrow(972, 137, 988, 137);
  s += arrow(1056, 164, 1056, 206);
  s += box(990, 208, bw, bh, 'Trip service', { sub: 'state machine' });
  s += arrow(988, 235, 974, 235);
  s += box(840, 208, bw, bh, 'Cosmos DB', { sub: 'trips, multi-region', tone: 'green' });
  s += arrow(1056, 262, 1056, 304);
  s += box(990, 306, bw, bh, 'Matching', { sub: 'by drive time', tone: 'amber' });
  s += arrow(988, 333, 974, 333);
  s += box(840, 306, bw, bh, 'Azure Maps', { sub: 'ETA and routes' });
  // Live path
  s += label(690, 404, 'LIVE PATH', { anchor: 'start', size: 13, color: C.sky, weight: 800 });
  const bot = [['Driver app', 'GPS every 4 s', 690], ['Web PubSub', 'one WebSocket', 840], ['Event Hubs', '250k events/s', 990]];
  bot.forEach(([l, sub, bx]) => { s += box(bx, 418, bw, bh, l, { sub }); });
  s += arrow(822, 445, 838, 445, { dash: '6 5' }); s += arrow(972, 445, 988, 445, { dash: '6 5' });
  s += arrow(1056, 472, 1056, 506, { dash: '6 5' });
  s += box(840, 508, 300, 50, 'Redis geo index', { sub: 'latest point, 30 s expiry' });
  // Matching reads Redis
  s += `<path d="M1124 360 L1124 395 Q1124 404 1133 404 L1160 404 L1160 533 L1142 533" stroke="${C.amber}" stroke-width="2.5" fill="none" stroke-dasharray="6 5" marker-end="url(#aha)"/>`;
  return s;
}

function paymentsMotif() {
  let s = '';
  // Two identical requests (tap, then a network retry) with the same key.
  const req = (by, tag) => {
    let r = `<rect x="690" y="${by}" width="250" height="78" rx="12" fill="${C.box}" stroke="${C.boxLine}" stroke-width="2"/>`;
    r += label(708, by + 30, 'POST /payments', { anchor: 'start', size: 17, color: C.ink, weight: 700, mono: true });
    r += label(708, by + 56, 'Idempotency-Key: trip-8841', { anchor: 'start', size: 13, color: C.amber, weight: 600, mono: true });
    r += label(690, by - 10, tag, { anchor: 'start', size: 13, color: C.mute, weight: 700 });
    return r;
  };
  s += req(110, '1. RIDER TAPS PAY');
  s += req(240, '2. SIGNAL DROPS, APP RETRIES');
  s += box(990, 150, 150, 130, 'Ledger', { sub: 'one row per trip' });
  s += arrow(942, 149, 986, 190, { w: 2.5 });
  s += arrow(942, 279, 986, 240, { w: 2.5 });
  // Outcomes
  s += `<rect x="690" y="372" width="450" height="56" rx="12" fill="${C.greenBg}" stroke="${C.green}" stroke-width="2"/>`;
  s += label(712, 407, '✓', { anchor: 'start', size: 22, color: C.green, weight: 800 });
  s += label(744, 407, '201 Charged $18.40', { anchor: 'start', size: 18, color: '#d6ffe1', weight: 700, mono: true });
  s += label(1124, 407, 'once', { anchor: 'end', size: 15, color: C.green, weight: 800 });
  s += `<rect x="690" y="440" width="450" height="56" rx="12" fill="${C.greenBg}" stroke="${C.green}" stroke-width="2"/>`;
  s += label(712, 475, '✓', { anchor: 'start', size: 22, color: C.green, weight: 800 });
  s += label(744, 475, '200 Same charge, not new', { anchor: 'start', size: 18, color: '#d6ffe1', weight: 700, mono: true });
  s += `<rect x="690" y="508" width="450" height="50" rx="12" fill="${C.redBg}" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += label(712, 540, '✕', { anchor: 'start', size: 20, color: C.red, weight: 800 });
  s += `<text x="744" y="540" font-size="17" font-weight="700" fill="#ffb3b3" font-family="${MONO}" text-decoration="line-through">Charged twice: $36.80</text>`;
  return s;
}

function liveLocationMotif() {
  let s = '';
  // A cloud of drivers, all pinging.
  const pts = [[712, 140], [760, 112], [742, 196], [800, 168], [700, 252], [776, 240], [822, 222], [730, 310], [796, 300], [712, 380], [770, 362], [820, 340], [748, 430], [806, 410], [700, 470], [790, 480]];
  pts.forEach(([px, py]) => { s += `<path d="M${px} ${py} L852 300" stroke="#2e6aa8" stroke-width="1.2" opacity=".45"/>`; });
  pts.forEach(([px, py], i) => {
    s += `<circle cx="${px}" cy="${py}" r="${i % 3 === 0 ? 9 : 7}" fill="${i % 5 === 0 ? C.amber : C.sky}" opacity="${i % 4 === 0 ? 1 : 0.85}"/>`;
  });
  s += label(760, 528, '1M drivers', { size: 18, color: C.ink, weight: 800 });
  s += label(760, 550, 'a point every 4 s', { size: 14, color: C.soft });
  // Funnel into the stream
  s += arrow(850, 300, 890, 300, { w: 3 });
  s += box(894, 250, 116, 100, 'Event Hubs', { sub: '250k events/s' });
  s += arrow(1012, 300, 1040, 300, { w: 3 });
  s += box(1042, 236, 104, 128, 'Redis geo', { sub: 'latest only' });
  s += label(1094, 386, '30 s expiry', { size: 13, color: C.amber, weight: 700 });
  // Query from the rider side
  s += box(894, 430, 252, 56, 'GEOSEARCH 3 km', { mono: true, size: 16, tone: 'green' });
  s += arrow(1094, 428, 1094, 400, { color: C.green, marker: 'ahg' });
  s += label(1020, 512, '~10 free drivers in a few ms', { size: 14, color: C.soft });
  // Phone side note: battery
  s += box(894, 130, 252, 56, 'On trip 4 s · idle 15–30 s', { size: 15, tone: 'amber' });
  s += label(1020, 214, 'GPS interval sets battery and traffic', { size: 13, color: C.soft });
  return s;
}

function mockInterviewMotif() {
  let s = '';
  const plan = [[5, 'Requirements'], [5, 'Estimates'], [10, 'High-level design'], [15, 'Deep dives'], [5, 'Failures and trade-offs'], [5, 'Your questions']];
  const x0 = 700, y0 = 96, rowH = 66, unit = 18; // 15 min → 270 px
  let t = 0;
  plan.forEach(([m, name], i) => {
    const y = y0 + i * rowH;
    const deep = name === 'Deep dives';
    s += label(x0, y + 30, `${t}′`, { anchor: 'start', size: 15, color: C.mute, weight: 700, mono: true });
    const bx = x0 + 58, bw = m * unit;
    s += `<rect x="${bx}" y="${y + 6}" width="${bw}" height="38" rx="9" fill="${deep ? C.amberBg : C.box}" stroke="${deep ? C.amber : C.boxLine}" stroke-width="2"/>`;
    s += label(bx + 14, y + 31, `${m} min`, { anchor: 'start', size: 15, color: deep ? C.amber : C.sky, weight: 800 });
    s += label(bx + bw + 14, y + 31, name, { anchor: 'start', size: 17, color: C.ink, weight: 700 });
    if (deep) s += label(bx + 14, y + 62, 'location · matching · payments', { anchor: 'start', size: 13, color: C.soft });
    t += m;
  });
  s += label(x0, y0 + plan.length * rowH + 26, `${t}′`, { anchor: 'start', size: 15, color: C.mute, weight: 700, mono: true });
  s += label(x0 + 58, y0 + plan.length * rowH + 26, 'Graded on decisions, not box count', { anchor: 'start', size: 15, color: C.green, weight: 700 });
  return s;
}

/* ---------- the cards ---------- */

const CARDS = [
  {
    name: 'hub', out: 'og.png',
    eyebrow: 'System Design · Mobile',
    head: ['Real apps,', `designed on <tspan fill="${C.sky}">Azure</tspan>`], size: 62,
    sub: ['AI writes the code. You design the system.'],
    motif: hubMotif,
  },
  {
    name: 'taxi-booking', out: 'taxi-booking/og.png',
    eyebrow: 'Mobile System Design · MSD-101',
    head: ['Design a global', 'taxi booking app'], size: 60,
    sub: ['Rider app, driver app, live maps,', 'payments and failures, on Azure.'],
    motif: courseMotif,
  },
  {
    name: 'overall-design', out: 'taxi-booking/overall-design/og.png',
    eyebrow: 'Mobile System Design · MSD-101',
    head: ['Taxi booking:', 'the big picture'], size: 62,
    sub: ['A live map may lose a point.', 'A booking must happen once.'],
    motif: overallMotif,
  },
  {
    name: 'architecture', out: 'taxi-booking/architecture/og.png',
    eyebrow: 'Mobile System Design · MSD-101',
    head: ['The full', 'architecture', `on <tspan fill="${C.sky}">Azure</tspan>`], size: 60,
    sub: ['Follow one booking, box by box.'],
    motif: architectureMotif,
  },
  {
    name: 'payments', out: 'taxi-booking/payments/og.png',
    eyebrow: 'Mobile System Design · MSD-101',
    head: ['Payments', 'without double', 'charges'], size: 60,
    sub: ['Networks retry. Riders pay once.'],
    motif: paymentsMotif,
  },
  {
    name: 'live-location', out: 'taxi-booking/live-location/og.png',
    eyebrow: 'Mobile System Design · MSD-101',
    head: ['Live driver', 'location at scale'], size: 60,
    sub: ['250,000 GPS points a second,', 'and the map still never lags.'],
    motif: liveLocationMotif,
  },
  {
    name: 'mock-interview', out: 'taxi-booking/mock-interview/og.png',
    eyebrow: 'Mobile System Design · Mock interview',
    head: ['Design the taxi', `app in <tspan fill="${C.amber}">45 minutes</tspan>`], size: 58,
    sub: ['Spend the time like an architect.', 'Say the trade-offs out loud.'],
    motif: mockInterviewMotif,
  },
];

mkdirSync(SRC, { recursive: true });
for (const c of CARDS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${FONT}">
${defs}
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
<rect width="${W}" height="${H}" fill="url(#glow2)"/>
<rect x="0" y="0" width="${W}" height="6" fill="${C.blue}"/>
${words(c)}
${c.motif()}
</svg>`;
  writeFileSync(join(SRC, `${c.name}.svg`), svg);
  const file = join(OUT, c.out);
  mkdirSync(dirname(file), { recursive: true });
  await sharp(Buffer.from(svg), { density: 144 }).resize(W, H).png({ compressionLevel: 9 }).toFile(file);
  console.log(`og: public/og/system-design/mobile/${c.out}`);
}
