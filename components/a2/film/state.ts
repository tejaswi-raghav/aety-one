import * as THREE from 'three';

/** Scroll progress shared between the DOM overlays and the 3D scene. Plain object: no React re-renders per frame. */
export const FILM = { p: 0, sp: 0, paused: false, lite: false, fps: 0 };

export const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export type Key = { p: number; pos: [number, number, number]; target: [number, number, number]; fov: number };
export const KEYS: Key[] = [
  { p: 0.0, pos: [0, 1.7, 9.5], target: [0, 1.5, 0], fov: 34 },
  { p: 0.1, pos: [0.6, 1.5, 5.4], target: [0, 1.3, 0], fov: 34 },
  { p: 0.15, pos: [0, 1.3, 0.5], target: [0, 1.3, -3], fov: 46 },
  { p: 0.17, pos: [0, 1.25, 5.2], target: [0, 0.95, 0], fov: 32 },
  { p: 0.3, pos: [1.7, 1.3, 3.9], target: [0, 0.95, 0], fov: 32 },
  { p: 0.36, pos: [0, 1.3, 15], target: [0, 1.1, 2], fov: 36 },
  { p: 0.44, pos: [5.6, 1.5, 8], target: [0, 1.1, 5], fov: 34 },
  { p: 0.52, pos: [-4.2, 3.2, 14], target: [0, 1.0, 4], fov: 34 },
  { p: 0.57, pos: [1.5, 1.2, 3.0], target: [0, 1.0, 0], fov: 32 },
  { p: 0.64, pos: [2.5, 1.2, 4.3], target: [1.3, 1.0, 0], fov: 32 },
  { p: 0.69, pos: [2.5, 1.2, 4.3], target: [1.3, 1.0, 0], fov: 32 },
  { p: 0.74, pos: [0.5, 1.35, 1.5], target: [0, 1.3, 0.1], fov: 28 },
  { p: 0.8, pos: [0.12, 1.4, 0.55], target: [0, 1.38, 0.1], fov: 24 },
  { p: 0.84, pos: [0, 1.5, 6.6], target: [0, 1.3, 0], fov: 34 },
  { p: 0.9, pos: [1.6, 1.5, 5.8], target: [0, 1.3, 0], fov: 34 },
  { p: 0.94, pos: [0, 2.2, 8], target: [0, 3.2, -9], fov: 36 },
  { p: 1.0, pos: [0, 2.6, 6.5], target: [0, 4.4, -9], fov: 40 },
];

const posCurve = (ks: Key[]) => new THREE.CatmullRomCurve3(ks.map((k) => new THREE.Vector3(...k.pos)), false, 'centripetal');
const tgtCurve = (ks: Key[]) => new THREE.CatmullRomCurve3(ks.map((k) => new THREE.Vector3(...k.target)), false, 'centripetal');

export function makeRig(keys: Key[]) {
  const pc = posCurve(keys), tc = tgtCurve(keys);
  const n = keys.length - 1;
  return (p: number, outPos: THREE.Vector3, outT: THREE.Vector3) => {
    let i = 0; while (i < n - 1 && p > keys[i + 1].p) i++;
    const a = keys[i], b = keys[i + 1]; const l = clamp01((p - a.p) / (b.p - a.p)); const e = l * l * (3 - 2 * l);
    const t = (i + e) / n;
    pc.getPoint(t, outPos); tc.getPoint(t, outT);
    return a.fov + (b.fov - a.fov) * e;
  };
}

export const BG_KEYS: [number, string][] = [[0, '#f5f6f7'], [0.29, '#eef1f3'], [0.335, '#0a0b0c'], [0.56, '#0a0b0c'], [0.6, '#e4f1f7'], [0.9, '#f5f6f7'], [1, '#e9edf0']];
export function bgAt(p: number, out: THREE.Color) {
  let i = 0; while (i < BG_KEYS.length - 2 && p > BG_KEYS[i + 1][0]) i++;
  const [p0, c0] = BG_KEYS[i], [p1, c1] = BG_KEYS[i + 1];
  return out.set(c0).lerp(new THREE.Color(c1), clamp01((p - p0) / (p1 - p0)));
}
