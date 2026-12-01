/**
 * Small sound effects for Python Academy, synthesised with Web Audio (no audio files).
 * Quiet by design; one 🔊/🔇 switch for every scene, remembered in this browser.
 * Browsers only allow sound after the visitor's first tap or key press, so autoplaying
 * scenes stay silent until then.
 */
const KEY = 'msdb:sound';
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let unlocked = false;

export const soundOn = () => { try { return localStorage.getItem(KEY) !== '0'; } catch { return true; } };
export function setSound(on: boolean) {
  try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* private mode */ }
  window.dispatchEvent(new CustomEvent('msdb-sound', { detail: on }));
}

function audio() {
  if (!unlocked || !soundOn()) return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
// The first gesture anywhere unlocks sound for the page.
for (const ev of ['pointerdown', 'keydown'] as const) addEventListener(ev, () => { unlocked = true; }, { once: true, capture: true });

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 1, glideTo?: number) {
  const c = audio(); if (!c || !master) return;
  const t = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise(start: number, dur: number, from: number, to: number, vol = 0.7) {
  const c = audio(); if (!c || !master) return;
  const t = c.currentTime + start;
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(master);
  src.start(t);
}

export const sfx = {
  /** A new variable jar drops in. */
  drop: () => { tone(520, 0, 0.16, 'sine', 0.9, 220); tone(180, 0.05, 0.12, 'sine', 0.5); },
  /** A value changes. */
  change: () => { tone(880, 0, 0.12, 'triangle', 0.6); tone(1320, 0.07, 0.18, 'triangle', 0.5); },
  /** Output printed: typewriter clicks. */
  print: () => { for (let i = 0; i < 4; i++) tone(1900 + Math.random() * 600, i * 0.045, 0.03, 'square', 0.18); },
  /** Back to the top of a loop. */
  loop: () => noise(0, 0.32, 400, 2600, 0.5),
  /** Into a function machine. */
  gear: () => { for (let i = 0; i < 3; i++) tone(140, i * 0.07, 0.05, 'square', 0.35); },
  /** A function hands back its result. */
  ret: () => { tone(660, 0, 0.12, 'sine', 0.7); tone(990, 0.09, 0.2, 'sine', 0.6); },
  /** Program finished / lesson complete. */
  done: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.28, 'triangle', 0.6)),
  /** A right answer. */
  correct: () => { tone(784, 0, 0.12, 'triangle', 0.7); tone(1175, 0.1, 0.22, 'triangle', 0.6); },
  /** A wrong answer: a soft buzz, not a punishment. */
  wrong: () => { tone(220, 0, 0.22, 'sawtooth', 0.25, 160); },
  /** Robot steps. */
  step: () => tone(330, 0, 0.05, 'square', 0.15),
  /** Robot hits a wall. */
  crash: () => { noise(0, 0.25, 900, 120, 0.8); tone(110, 0, 0.25, 'sawtooth', 0.4, 60); },
};
