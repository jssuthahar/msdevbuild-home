/**
 * Three.js toolkit for the 3D View of the Security lessons: stage (renderer, camera, orbit controls,
 * HTML labels, camera fly-to), packets on a path, timers and simple shapes.
 * Same kit as the Azure lessons (Azure repo, src/lib/dc3d/kit.ts), only the parts used here.
 * Loaded only when a 3D View is on screen.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export { THREE };
export type V3 = [number, number, number];
export const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export const C = {
  azure: 0x0078d4,
  azureLight: 0x50a5ea,
  green: 0x13a10e,
  red: 0xd13438,
  amber: 0xffb900,
  purple: 0x8764b8,
  rack: 0x1f2a37,
  wall: 0xe9eef4,
  roof: 0x9fb2c6,
  steel: 0x7b8a9a,
  concrete: 0xc9d3dd,
  grass: 0xcfe3c4,
  cold: 0x4aa3ff,
  hot: 0xff6a3d,
};

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isDark = () => document.documentElement.dataset.theme === 'dark';

export function mat(color: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.05, ...o });
}

/** Box whose base sits on y = 0 at the given position. */
export function box(w: number, h: number, d: number, m: THREE.Material, at: V3 = [0, 0, 0]) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(0, h / 2, 0);
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set(...at);
  return mesh;
}

export function cyl(r: number, h: number, m: THREE.Material, at: V3 = [0, 0, 0], seg = 20) {
  const g = new THREE.CylinderGeometry(r, r, h, seg);
  g.translate(0, h / 2, 0);
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set(...at);
  return mesh;
}

export function arc(a: THREE.Vector3, b: THREE.Vector3, lift: number) {
  const mid = a.clone().add(b).multiplyScalar(0.5);
  mid.y += lift;
  return new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
}

/* ------------------------------------------------------------------ */
/* Stage                                                               */
/* ------------------------------------------------------------------ */

interface Label { el: HTMLElement; at: () => THREE.Vector3; show: boolean }
interface Flight { from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; t: number; ms: number }

export class Stage {
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  controls: OrbitControls;
  labels: Label[] = [];
  private tickers: ((t: number, dt: number) => void)[] = [];
  private flight: Flight | null = null;
  private running = false;
  private last = 0;
  private visible = true;
  private ro: ResizeObserver;
  private io: IntersectionObserver;

  constructor(private host: HTMLElement, private labelLayer: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.prepend(this.renderer.domElement);
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 2000);
    this.camera.position.set(90, 90, 120);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    // The page keeps scrolling: no wheel zoom, and a vertical swipe scrolls on phones.
    this.controls.enableZoom = false;
    this.renderer.domElement.style.touchAction = 'pan-y';
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.minDistance = 1.2;
    this.controls.maxDistance = 220;
    this.controls.addEventListener('start', () => { this.flight = null; });

    const hemi = new THREE.HemisphereLight(0xffffff, 0x8a9bb0, 1.9);
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(30, 60, 25);
    this.scene.add(hemi, sun);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
    this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; });
    this.io.observe(host);
    this.resize();
  }

  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  onTick(fn: (t: number, dt: number) => void) { this.tickers.push(fn); }

  /** Fly the camera to a position looking at a target. */
  fly(pos: V3 | THREE.Vector3, target: V3 | THREE.Vector3, ms = 1400) {
    const to = Array.isArray(pos) ? v(...pos) : pos.clone();
    const tTo = Array.isArray(target) ? v(...target) : target.clone();
    if (reducedMotion() || ms === 0) {
      this.camera.position.copy(to);
      this.controls.target.copy(tTo);
      this.flight = null;
      return;
    }
    this.flight = { from: this.camera.position.clone(), to, tFrom: this.controls.target.clone(), tTo, t: 0, ms };
  }

  label(text: string, at: V3 | THREE.Vector3 | (() => THREE.Vector3), cls = '') {
    const el = document.createElement('div');
    el.className = `d3-label ${cls}`;
    el.innerHTML = text;
    this.labelLayer.append(el);
    const fixed = Array.isArray(at) ? v(...at) : at instanceof THREE.Vector3 ? at : null;
    const lab: Label = { el, at: fixed ? () => fixed : (at as () => THREE.Vector3), show: true };
    this.labels.push(lab);
    return {
      set: (t: string) => { el.innerHTML = t; },
      show: (s: boolean) => { lab.show = s; },
      cls: (c: string, on: boolean) => el.classList.toggle(c, on),
    };
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = (now: number) => {
      if (!this.running) return;
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
      this.last = now;
      if (!this.visible || document.hidden) return;
      if (this.flight) {
        const f = this.flight;
        f.t = Math.min(1, f.t + (dt * 1000) / f.ms);
        const e = f.t < 0.5 ? 4 * f.t ** 3 : 1 - (-2 * f.t + 2) ** 3 / 2;
        this.camera.position.lerpVectors(f.from, f.to, e);
        this.controls.target.lerpVectors(f.tFrom, f.tTo, e);
        if (f.t >= 1) this.flight = null;
      }
      for (const fn of this.tickers) fn(now / 1000, dt);
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      this.placeLabels();
    };
    requestAnimationFrame(loop);
  }

  private tmp = new THREE.Vector3();
  private placeLabels() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    for (const l of this.labels) {
      if (!l.show) { l.el.style.display = 'none'; continue; }
      this.tmp.copy(l.at()).project(this.camera);
      const off = this.tmp.z > 1 || Math.abs(this.tmp.x) > 1.05 || Math.abs(this.tmp.y) > 1.05;
      l.el.style.display = off ? 'none' : '';
      if (!off) l.el.style.transform = `translate(-50%,-100%) translate(${THREE.MathUtils.clamp(((this.tmp.x + 1) / 2) * w, l.el.offsetWidth / 2 + 6, w - l.el.offsetWidth / 2 - 6)}px, ${((1 - this.tmp.y) / 2) * h}px)`;
    }
  }

  dispose() {
    this.running = false;
    this.ro.disconnect();
    this.io.disconnect();
    this.renderer.dispose();
  }
}

/* ------------------------------------------------------------------ */
/* Packets: glowing dots that travel along a path                      */
/* ------------------------------------------------------------------ */

interface Packet { mesh: THREE.Mesh; curve: THREE.Curve<THREE.Vector3>; t: number; speed: number; done?: () => void; bounce?: number }

export class Packets {
  private live: Packet[] = [];
  private pool: THREE.Mesh[] = [];
  private geo: THREE.SphereGeometry;
  private mats = new Map<number, THREE.Material>();

  constructor(stage: Stage, size = 0.35, private parent: THREE.Object3D = stage.scene) {
    this.geo = new THREE.SphereGeometry(size, 12, 10);
    stage.onTick((_, dt) => this.update(dt));
  }

  private m(color: number) {
    if (!this.mats.has(color)) this.mats.set(color, new THREE.MeshBasicMaterial({ color }));
    return this.mats.get(color)!;
  }

  /** Send a packet along a curve. `bounce` (0..1) makes it stop there and return (blocked). */
  send(curve: THREE.Curve<THREE.Vector3>, color: number, seconds = 1.6, done?: () => void, bounce?: number) {
    const mesh = this.pool.pop() ?? new THREE.Mesh(this.geo);
    mesh.material = this.m(color);
    mesh.visible = true;
    this.parent.add(mesh);
    this.live.push({ mesh, curve, t: 0, speed: 1 / seconds, done, bounce });
  }

  clear() {
    for (const p of this.live) { p.mesh.visible = false; this.pool.push(p.mesh); }
    this.live = [];
  }

  private update(dt: number) {
    for (let i = this.live.length - 1; i >= 0; i--) {
      const p = this.live[i];
      p.t += p.speed * dt;
      let at = p.t;
      if (p.bounce !== undefined && p.t > p.bounce) at = Math.max(0, 2 * p.bounce - p.t);
      if (p.t >= 1 || (p.bounce !== undefined && at <= 0 && p.t > p.bounce)) {
        p.mesh.visible = false;
        this.pool.push(p.mesh);
        this.live.splice(i, 1);
        p.done?.();
        continue;
      }
      p.curve.getPoint(at, p.mesh.position);
    }
  }
}

/** Simple timers that only advance while the stage renders. */
export function after(stage: Stage) {
  const jobs: { at: number; fn: () => void }[] = [];
  let now = 0;
  stage.onTick((_, dt) => {
    now += dt;
    for (let i = jobs.length - 1; i >= 0; i--) if (jobs[i].at <= now) { const j = jobs.splice(i, 1)[0]; j.fn(); }
  });
  const api = (sec: number, fn: () => void) => { jobs.push({ at: now + sec, fn }); };
  api.cancelAll = () => { jobs.length = 0; };
  return api;
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

export function ground(stage: Stage, size: number, color = C.concrete) {
  const g = new THREE.Mesh(new THREE.CircleGeometry(size, 64), mat(isDark() ? 0x2a3b52 : color));
  g.rotation.x = -Math.PI / 2;
  g.position.y = -0.02;
  stage.scene.add(g);
  return g;
}

/** Tint a material's emissive glow (used to highlight or fail things). */
export function glow(m: THREE.Material | THREE.Material[], color: number | null, intensity = 0.6) {
  for (const x of Array.isArray(m) ? m : [m]) {
    const s = x as THREE.MeshStandardMaterial;
    if (!s.emissive) continue;
    s.emissive.setHex(color ?? 0x000000);
    s.emissiveIntensity = color === null ? 0 : intensity;
  }
}

/** A tiny person (for users, guards, engineers). */
export function person(color: number, at: V3, scale = 1) {
  const g = new THREE.Group();
  g.position.set(...at);
  g.scale.setScalar(scale);
  const m = mat(color);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.5, 4, 10), m);
  body.position.y = 0.5;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), mat(0xf1c7a0));
  head.position.y = 1.08;
  g.add(body, head);
  return g;
}
