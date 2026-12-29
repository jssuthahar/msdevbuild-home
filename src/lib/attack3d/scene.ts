/**
 * One attack in 3D: the attacker on the left, four stations (the lesson's attack steps), you on the right.
 * A red ball is the attack. A shield is a defence: the ball bounces off it.
 * Steps: 0 = the whole attack, 1..n = one station, n+1 = every shield up.
 */
import { Stage, Packets, after, box, cyl, person, mat, ground, glow, arc, v, C, THREE, reducedMotion } from './kit';

export type Prop = 'phone' | 'laptop' | 'mail' | 'chat' | 'bank' | 'shop' | 'tower' | 'card' | 'lock' | 'sign' | 'parcel' | 'check' | 'keys' | 'ghost' | 'atm' | 'office' | 'money' | 'person';
export interface Station { icon: string; name: string; bad: string; shield: string; good: string; prop: Prop }
export interface Ui { hud: (text: string, tone?: 'ok' | 'bad' | 'info') => void }

export function webglOk() {
  try { const c = document.createElement('canvas'); return Boolean(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

/** Every prop is built from boxes and cylinders, about 3 units tall, standing on y = 0. */
function prop(kind: Prop) {
  const g = new THREE.Group();
  const body = mat(0x2b3b52, { roughness: 0.45 }), screen = mat(0xbfe3ff, { emissive: 0x7cc4ff, emissiveIntensity: 0.35 });
  const white = mat(0xf7f9fc), blue = mat(C.azure), gold = mat(C.amber), grey = mat(C.steel), green = mat(C.green);
  const add = (...m: THREE.Object3D[]) => g.add(...m);
  switch (kind) {
    case 'phone': add(box(1.7, 3.2, 0.25, body), box(1.45, 2.6, 0.05, screen, [0, 0.35, 0.14])); break;
    case 'chat': add(box(1.7, 3.2, 0.25, body), box(1.45, 2.6, 0.05, white, [0, 0.35, 0.14]), box(0.9, 0.4, 0.06, green, [-0.2, 2.2, 0.18]), box(0.9, 0.4, 0.06, blue, [0.2, 1.6, 0.18]), box(0.9, 0.4, 0.06, green, [-0.2, 1, 0.18])); break;
    case 'laptop': { add(box(3, 0.18, 2, body)); const lid = box(3, 2, 0.14, body, [0, 0.18, -0.95]); lid.rotation.x = -0.15; const s = box(2.7, 1.7, 0.05, screen, [0, 0.32, -0.87]); s.rotation.x = -0.15; add(lid, s); break; }
    case 'mail': { add(box(2.8, 1.8, 0.25, white, [0, 0.7, 0])); for (const d of [-1, 1]) { const f = box(1.7, 0.08, 0.05, blue, [d * 0.68, 1.85, 0.16]); f.rotation.z = d * 0.62; add(f); } break; }
    case 'bank': add(box(3.6, 0.35, 2.4, white), box(3.2, 1.7, 1.6, mat(0xdfe6ee), [0, 0.35, -0.2]), ...[-1.3, -0.45, 0.45, 1.3].map((x) => cyl(0.16, 1.7, white, [x, 0.35, 0.95])), box(3.7, 0.3, 2.5, white, [0, 2.05, 0]), (() => { const r = new THREE.Mesh(new THREE.ConeGeometry(2, 0.9, 4), gold); r.position.y = 2.8; r.rotation.y = Math.PI / 4; r.scale.z = 0.65; return r; })()); break;
    case 'shop': add(box(3.2, 2.2, 2, mat(0xf0d9b5)), box(3.4, 0.25, 0.9, blue, [0, 2, 1.1]), box(0.8, 1.4, 0.08, body, [0.8, 0, 1.01]), box(1.2, 0.9, 0.08, screen, [-0.6, 0.6, 1.01])); break;
    case 'office': add(box(2.6, 3.4, 2, mat(0xc8d6e5)), ...[0.5, 1.4, 2.3].flatMap((y) => [-0.75, 0, 0.75].map((x) => box(0.45, 0.5, 0.05, screen, [x, y, 1])))); break;
    case 'tower': { add(cyl(0.12, 3.4, grey)); for (const a of [0, 2.1, 4.2]) { const l = cyl(0.07, 3.3, grey, [Math.cos(a) * 0.9, 0, Math.sin(a) * 0.9]); l.rotation.set(-Math.sin(a) * 0.27, 0, Math.cos(a) * 0.27); add(l); } for (const r of [0.6, 1, 1.4]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 6, 28, Math.PI), mat(C.red)); t.position.y = 3.2; add(t); } break; }
    case 'card': { const c = box(2.8, 1.75, 0.12, blue, [0, 0.6, 0]); add(c, box(2.8, 0.3, 0.04, body, [0, 1.75, 0.07]), box(0.5, 0.4, 0.04, gold, [-0.8, 1.1, 0.07])); break; }
    case 'lock': { add(box(1.9, 1.6, 0.8, gold)); const t = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.15, 8, 24, Math.PI), grey); t.position.y = 1.6; add(t, cyl(0.2, 0.05, body, [0, 0.8, 0.4])); break; }
    case 'sign': { add(cyl(0.12, 1.4, grey), box(2, 2, 0.15, white, [0, 1.3, 0])); for (let i = 0; i < 25; i++) if ([0, 1, 3, 4, 5, 9, 12, 14, 15, 18, 20, 21, 23].includes(i)) add(box(0.3, 0.3, 0.05, body, [((i % 5) - 2) * 0.34, 1.48 + Math.floor(i / 5) * 0.34, 0.09])); break; }
    case 'parcel': add(box(2.2, 1.7, 1.8, mat(0xc79a62)), box(0.35, 1.72, 1.82, mat(0xe8cfa6))); break;
    case 'check': add(box(3, 1.9, 0.2, white, [0, 0.5, 0]), box(0.7, 0.7, 0.06, green, [-0.8, 1.1, 0.12]), box(1.2, 0.18, 0.06, grey, [0.45, 1.35, 0.12]), box(0.8, 0.18, 0.06, grey, [0.25, 1.0, 0.12])); break;
    case 'keys': add(box(3.2, 0.25, 1.5, body), ...[...Array(21)].map((_, i) => box(0.34, 0.15, 0.32, i === 20 ? mat(C.red) : white, [((i % 7) - 3) * 0.43, 0.25, (Math.floor(i / 7) - 1) * 0.43]))); break;
    case 'ghost': { const m = mat(0xffffff, { transparent: true, opacity: 0.8 }); const h = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 16), m); h.position.y = 2; add(h, cyl(0.95, 1.7, m, [0, 0.3, 0]), ...[-0.32, 0.32].map((x) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), body); e.position.set(x, 2.15, 0.86); return e; })); break; }
    case 'atm': add(box(2, 3, 1.4, mat(0x4d6785)), box(1.4, 0.9, 0.05, screen, [0, 1.8, 0.71]), box(1.2, 0.15, 0.3, body, [0, 1.2, 0.75]), box(1, 0.05, 0.6, green, [0, 0.75, 0.9])); break;
    case 'money': add(...[0, 1, 2, 3].map((i) => box(2.2, 0.32, 1.1, i % 2 ? white : green, [i % 2 ? 0 : 0.06, i * 0.34, 0])), ...[0, 1, 2].map((i) => cyl(0.45, 0.18, gold, [1.7, i * 0.2, 0.4]))); break;
    case 'person': g.add(person(C.purple, [0, 0, 0], 2.4)); break;
  }
  return g;
}

export function mount(host: HTMLElement, layer: HTMLElement, stations: Station[], goal: { label: string }, ui: Ui) {
  const stage = new Stage(host, layer);
  const n = stations.length, GAP = 6.8;
  const x = (i: number) => (i - (n - 1) / 2) * GAP;
  const x0 = x(0) - 6, x1 = x(n - 1) + 5;
  ground(stage, 46, 0xdbe6f0);
  stage.scene.add(box(x1 - x0, 0.06, 2.2, mat(0x8fa5bb), [0, 0, 3.2]));

  const attacker = person(0x3a1418, [x0, 0, 3.2], 2.4);
  const you = person(C.azure, [x1, 0, 3.2], 2.4);
  stage.scene.add(attacker, you);
  const youMat = (you.children[0] as THREE.Mesh).material as THREE.Material;
  stage.label('🕵️ Attacker', [x0, 3.6, 3.2]);
  const youLabel = stage.label(goal.label, [x1, 3.6, 3.2], 'd3-label-strong');

  const pads: THREE.Material[] = [];
  const names: ReturnType<Stage['label']>[] = [];
  const shields = stations.map((s, i) => {
    const pad = mat(0xffffff);
    pads.push(pad);
    stage.scene.add(box(4.6, 0.25, 4.2, pad, [x(i), 0, -0.6]));
    const p = prop(s.prop);
    p.position.set(x(i), 0.25, -0.6);
    stage.scene.add(p);
    names.push(stage.label(`${s.icon} ${i + 1}. ${s.name}`, [x(i), i % 2 ? 6.3 : 4.5, -0.6]));
    const m = mat(C.green, { transparent: true, opacity: 0.55, emissive: C.green, emissiveIntensity: 0.35 });
    const w = box(0.3, 3.4, 3, m, [x(i) - 2.6, 0, 3.2]);
    w.scale.y = 0.001; w.visible = false;
    stage.scene.add(w);
    const lab = stage.label(`🛡️ ${s.shield}`, [x(i) - 2.6, 3.6, 3.2], 'd3-label-ok');
    lab.show(false);
    return { w, lab, on: false };
  });
  stage.onTick((_, dt) => {
    for (const s of shields) {
      const to = s.on ? 1 : 0.001;
      if (s.w.scale.y !== to) s.w.scale.y = reducedMotion() ? to : THREE.MathUtils.clamp(s.w.scale.y + Math.sign(to - s.w.scale.y) * dt * 3, Math.min(to, s.w.scale.y), Math.max(to, s.w.scale.y));
      s.w.visible = s.w.scale.y > 0.01;
    }
  });

  const packets = new Packets(stage, 0.5);
  const later = after(stage);
  const secs = reducedMotion() ? 0.05 : 0.95;
  let run = 0, at = 0;
  /** In the overview only the names show; close up, the shield label shows too. */
  const setShield = (i: number, on: boolean) => { shields[i].on = on; shields[i].lab.show(on && at > 0 && at <= n); };
  const clean = () => {
    run++; packets.clear(); later.cancelAll();
    pads.forEach((p) => glow(p, null)); glow(youMat, null);
    youLabel.set(goal.label); youLabel.cls('d3-label-ok', false);
  };
  /** Send the attack from station `from`. `only` stops after that station (close-up view). */
  const send = (from: number, only: boolean, done?: (stopped: number) => void) => {
    clean();
    const me = run;
    const hop = (i: number) => {
      if (me !== run) return;
      const a = v(i === 0 ? x0 + 1 : x(i - 1), 1.3, 3.2);
      const b = i === n ? v(x1 - 0.8, 1.6, 3.2) : v(x(i), 1.3, 3.2);
      const held = i < n && shields[i].on;
      const end = held ? v(x(i) - 3.1, 1.3, 3.2) : b;
      const path = held ? new THREE.LineCurve3(a, end) : arc(a, end, 1.4);
      packets.send(path, C.red, secs, () => {
        if (me !== run) return;
        if (held) {
          packets.send(new THREE.LineCurve3(end, a), C.amber, secs);
          glow(pads[i], C.green, 0.5);
          ui.hud(`🛡️ Stopped at step ${i + 1}. ${stations[i].shield}. ${stations[i].good}`, 'ok');
          done?.(i);
          return;
        }
        if (i === n) {
          glow(youMat, C.red, 0.9);
          ui.hud('💥 The attack worked. No defence was in the way.', 'bad');
          done?.(-1);
          return;
        }
        glow(pads[i], C.red, 0.5);
        ui.hud(`${stations[i].icon} Step ${i + 1}: ${stations[i].bad}`, 'bad');
        if (only) done?.(-1); else later(reducedMotion() ? 0.6 : 0.9, () => hop(i + 1));
      });
    };
    hop(from);
  };

  const view = (cx: number, width: number, ms = 1200) => {
    const dist = Math.max(11, width / 2 / (Math.tan((21 * Math.PI) / 180) * stage.camera.aspect));
    stage.fly([cx, dist * 0.42 + 1.5, dist * 0.92 + 2], [cx, 2.2, 0.8], ms);
  };
  const frame = (ms?: number) => { if (at === 0 || at === n + 1) view((x0 + x1) / 2, x1 - x0 + 3, ms); else view(x(at - 1) - 1.4, 13, ms); };
  let wasAspect = 0;
  new ResizeObserver(() => { const a = host.clientWidth / Math.max(1, host.clientHeight); if (Math.abs(a - wasAspect) > 0.05) { wasAspect = a; requestAnimationFrame(() => frame(0)); } }).observe(host);
  stage.start();
  return {
    go(step: number) {
      at = step;
      clean(); ui.hud('');
      const small = host.clientWidth < 620 && (step === 0 || step === n + 1);
      stations.forEach((s, i) => {
        setShield(i, step === n + 1);
        names[i].set(small ? `${s.icon} ${i + 1}` : `${s.icon} ${i + 1}. ${s.name}`);
        names[i].show(step === 0 || step === n + 1 || i === step - 1);
      });
      frame();
    },
    act(id: string, done?: (stopped: number) => void) {
      if (at === n + 1) {
        stations.forEach((_, i) => setShield(i, id === 'all' || (id === 'first-fails' ? i > 0 : i === n - 1)));
        send(0, false, done);
      } else if (at === 0) send(0, false, done);
      else { setShield(at - 1, id === 'shield'); send(at - 1, true, done); }
    },
  };
}
