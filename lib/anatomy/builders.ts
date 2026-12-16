import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { loft, surface, taperTube, tri, lerp, rng, type Section, type LoftOpts } from './geo';
import { HIP_X, torsoAt, legAt, armAt } from './body';
import type { MatKey, MatSpec } from './materials';

export type Attach = 'root' | 'torso' | 'head' | 'legL' | 'legR' | 'armL' | 'armR';
export type Part = {
  id: string; label: string; geo: THREE.BufferGeometry; mat: MatSpec; attach: Attach;
  layer: number; primary?: boolean; kind: 'garment' | 'hardware' | 'accessory';
  pos?: [number, number, number]; rot?: [number, number, number]; float?: boolean; sway?: number; note?: string;
};
export type Overrides = { fold: number; density: number; ease: number; colorway: number; rough?: number; mat?: MatKey };
export const DEFAULT_OV: Overrides = { fold: 0.5, density: 0.5, ease: 0.5, colorway: 0 };

export type FamilyId = 'exoskeleton' | 'origami' | 'mercury' | 'cryogen' | 'monolith' | 'ananta' | 'lattice' | 'artifact' | 'vanguard';

export const TINTS: Record<FamilyId, (string | undefined)[]> = {
  exoskeleton: [undefined, '#8d949b', '#a6ddf2'],
  origami: [undefined, '#ddd3c2', '#a6ddf2'],
  mercury: [undefined, '#c5c9ce', '#a6ddf2'],
  cryogen: [undefined, '#e7f6fb', '#c5c9ce'],
  monolith: [undefined, '#9299a1', '#ddd3c2'],
  ananta: [undefined, '#c5c9ce', '#a99e8b'],
  lattice: [undefined, '#a6ddf2', '#ddd3c2'],
  artifact: [undefined, '#9299a1', '#ddd3c2'],
  vanguard: [undefined, '#c5c9ce', '#a6ddf2'],
};

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const xf = (g: THREE.BufferGeometry, pos: [number, number, number] = [0, 0, 0], rot: [number, number, number] = [0, 0, 0], sc: [number, number, number] = [1, 1, 1]) => {
  g.applyMatrix4(new THREE.Matrix4().compose(V(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), V(...sc)));
  return g;
};
const join = (gs: THREE.BufferGeometry[]) => {
  const out = gs.map((g) => {
    const n = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') n.deleteAttribute(k);
    const c = n.getAttribute('position').count;
    if (!n.getAttribute('normal')) n.computeVertexNormals();
    if (!n.getAttribute('uv')) n.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(c * 2), 2));
    return n;
  });
  return mergeGeometries(out, false) ?? gs[0];
};
const rbox = (w: number, h: number, d: number, r = 0.008) => new RoundedBoxGeometry(w, h, d, 3, r);

function torsoLoft(y0: number, y1: number, ease: (y: number) => number, o: Partial<LoftOpts> = {}, n = 10) {
  const secs: Section[] = [];
  for (let i = 0; i <= n; i++) { const y = lerp(y0, y1, i / n); const b = torsoAt(y); const e = ease(y); secs.push({ y, rx: b.rx + e, rz: b.rz + e }); }
  return loft({ sections: secs, radial: 56, rows: 70, ...o });
}
function legLoft(yEnd: number, ease: (yl: number) => number, o: Partial<LoftOpts> = {}, n = 10) {
  const secs: Section[] = [];
  for (let i = 0; i <= n; i++) { const yl = lerp(0, yEnd, i / n); const b = legAt(yl); const e = ease(yl); secs.push({ y: yl, rx: b.rx + e, rz: b.rz + e }); }
  return loft({ sections: secs, radial: 36, rows: 60, ...o });
}
function armLoft(yEnd: number, ease: (yl: number) => number, o: Partial<LoftOpts> = {}, n = 8) {
  const secs: Section[] = [];
  for (let i = 0; i <= n; i++) { const yl = lerp(0.04, yEnd, i / n); const b = armAt(yl); const e = ease(yl); secs.push({ y: yl, rx: b.rx + e, rz: b.rz + e }); }
  return loft({ sections: secs, radial: 32, rows: 40, ...o });
}
function skirtLoft(a: { yTop: number; yHem: number; topEase?: number; hemRx: number; hemRz: number; shape?: number; n?: number } & Partial<LoftOpts>) {
  const { yTop, yHem, topEase = 0.012, hemRx, hemRz, shape = 1.5, n = 10, ...o } = a;
  const b = torsoAt(yTop); const secs: Section[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n; const k = Math.pow(t, shape); secs.push({ y: lerp(yTop, yHem, t), rx: lerp(b.rx + topEase, hemRx, k), rz: lerp(b.rz + topEase, hemRz, k) }); }
  return loft({ sections: secs, radial: 64, rows: 80, ...o });
}

const part = (p: Omit<Part, 'kind' | 'layer'> & { kind?: Part['kind']; layer?: number }): Part => ({ kind: 'garment', layer: 1, ...p });
const pair = (id: string, label: string, geo: THREE.BufferGeometry, mat: MatSpec, layer = 1, extra: Partial<Part> = {}): Part[] => [
  part({ id: id + '-L', label: label + ' (L)', geo, mat, attach: 'legL', layer, ...extra }),
  part({ id: id + '-R', label: label + ' (R)', geo, mat, attach: 'legR', layer, ...extra }),
];
const arms = (id: string, label: string, geo: THREE.BufferGeometry, mat: MatSpec, layer = 1, extra: Partial<Part> = {}): Part[] => [
  part({ id: id + '-L', label: label + ' (L)', geo, mat, attach: 'armL', layer, ...extra }),
  part({ id: id + '-R', label: label + ' (R)', geo, mat, attach: 'armR', layer, ...extra }),
];

function bootGeo(flare = 0.012, plat = 0.055, spike = false) {
  const shaft = (() => {
    const secs: Section[] = [];
    for (let i = 0; i <= 6; i++) { const yl = lerp(-0.4, -0.8, i / 6); const b = legAt(yl); secs.push({ y: yl, rx: b.rx + flare + (i === 0 ? 0.004 : 0), rz: b.rz + flare + 0.006 }); }
    return loft({ sections: secs, radial: 32, rows: 30 });
  })();
  const s = new THREE.Shape();
  s.moveTo(-0.044, 0.07); s.bezierCurveTo(-0.062, -0.04, -0.055, -0.17, 0, -0.2); s.bezierCurveTo(0.055, -0.17, 0.062, -0.04, 0.044, 0.07); s.bezierCurveTo(0.03, 0.1, -0.03, 0.1, -0.044, 0.07);
  const sole = new THREE.ExtrudeGeometry(s, { depth: plat, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 16 });
  sole.rotateX(-Math.PI / 2); sole.translate(0, -0.86, 0);
  const toe = spike ? xf(new THREE.ConeGeometry(0.03, 0.12, 4), [0, -0.78, 0.2], [Math.PI / 2, 0, Math.PI / 4]) : null;
  const gs = [shaft, sole]; if (toe) gs.push(toe);
  return join(gs);
}
const boots = (mat: MatSpec, spike = false, plat = 0.055): Part[] => pair('boot', 'Platform boot', bootGeo(0.012, plat, spike), mat, 1, { kind: 'accessory' });

const facet = (n: number, amp: number, shear: number) => (th: number, v: number) => {
  const u = th / (Math.PI * 2);
  return 1 + amp * (tri(n * u + shear * v) + tri(n * u - shear * v) - 1);
};
const wave = (amp: number, k1: number, k2: number, grow = 1) => (th: number, v: number) => 1 + amp * (0.5 + v * grow) * (Math.sin(k1 * th + 4 * v) + 0.55 * Math.sin(k2 * th - 3 * v));

const mat = (key: MatKey, ov: Overrides, tintable = true, d: Partial<MatSpec> = {}): MatSpec => {
  const tint = tintable ? TINTS_CURRENT[ov.colorway % 3] : undefined;
  return { key: ov.mat && tintable && d.key !== 'ink' ? ov.mat : key, tint: tint ?? d.tint, rough: ov.rough ?? d.rough };
};
let TINTS_CURRENT: (string | undefined)[] = [];

/* ------------------------------------------------------------------ */
/* EXOSKELETON                                                        */
function ribFrame(ov: Overrides, opt: { y0: number; y1: number; count: number; ease: number; spread?: number; tube?: number; dip?: number; rot?: number }) {
  const gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < opt.count; i++) {
    const y = lerp(opt.y0, opt.y1, i / (opt.count - 1));
    const b = torsoAt(y); const e = opt.ease + i * 0.0035;
    const pts: THREE.Vector3[] = [];
    const a0 = -0.35, a1 = Math.PI + 0.35;
    for (let k = 0; k <= 24; k++) {
      const th = lerp(a0, a1, k / 24) + (opt.rot ?? 0);
      const s = Math.sin(th - (opt.rot ?? 0));
      pts.push(V((b.rx + e) * Math.cos(th), y - (opt.dip ?? 0.05) * s * s, (b.rz + e) * Math.sin(th)));
    }
    gs.push(taperTube(new THREE.CatmullRomCurve3(pts), (t) => (opt.tube ?? 0.0065) * (0.45 + Math.sin(Math.PI * t) * 0.8), 40, 6));
  }
  return join(gs);
}
function spineGeo(y0: number, y1: number, n: number) {
  const gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1); const y = lerp(y1, y0, t); const b = torsoAt(y);
    const w = lerp(0.04, 0.062, t);
    gs.push(xf(rbox(w, 0.02, 0.03, 0.006), [0, y, -(b.rz + 0.016)]));
    gs.push(xf(new THREE.ConeGeometry(0.008, 0.045, 4), [0, y - 0.004, -(b.rz + 0.04)], [-Math.PI / 2 - 0.35, 0, 0]));
  }
  return join(gs);
}
function exoskeleton(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const brushed = mat('brushed', ov), steel = mat('steel', ov);
  if (variant === 0) {
    P.push(part({ id: 'knit', label: 'Bonded knit top', geo: torsoLoft(0.92, 1.43, () => 0.012), mat: mat('charcoal', ov), attach: 'torso', primary: true, layer: 1 }));
    P.push(...arms('sleeve', 'Knit sleeve', armLoft(-0.58, () => 0.01), mat('charcoal', ov), 1, { primary: true }));
    P.push(part({ id: 'piping', label: 'Moulded TPU rib piping', geo: ribFrame(ov, { y0: 1.34, y1: 1.06, count: 7, ease: 0.016, tube: 0.0045, dip: 0.035 }), mat: { key: 'polymer', tint: '#bfe6f6' }, attach: 'torso', layer: 2, kind: 'hardware' }));
    P.push(part({ id: 'waist', label: 'Waistband', geo: torsoLoft(0.82, 1.04, () => 0.014), mat: mat('charcoal', ov), attach: 'root', layer: 1, primary: true }));
    P.push(...pair('trouser', 'Straight trouser', legLoft(-0.8, (y) => 0.018 + (y < -0.5 ? 0.01 : 0)), mat('charcoal', ov), 1, { primary: true }));
  } else if (variant === 1) {
    P.push(part({ id: 'sheath', label: 'Satin column sheath', geo: torsoLoft(0.82, 1.42, () => 0.008), mat: mat('ink', ov), attach: 'torso', primary: true, layer: 1 }));
    P.push(part({ id: 'skirt', label: 'Column skirt', geo: skirtLoft({ yTop: 1.0, yHem: 0.1, hemRx: 0.2, hemRz: 0.17, shape: 0.9, caps: 'none' }), mat: mat('ink', ov), attach: 'root', primary: true, layer: 1, sway: 0.4 }));
    P.push(part({ id: 'ribs', label: 'Costal rib frame', geo: ribFrame(ov, { y0: 1.38, y1: 1.0, count: 11, ease: 0.026 }), mat: brushed, attach: 'torso', layer: 3, kind: 'hardware', note: 'Flexible TPU / aluminium-clad concept; see dossier' }));
    const n = torsoAt(1.2);
    P.push(part({ id: 'sternum', label: 'Sternum spine plate', geo: surface((u, v, t) => { const y = lerp(1.4, 1.0, v); t.set((u - 0.5) * 0.04 * (1 - 0.5 * v), y, torsoAt(y).rz + 0.04 + 0.01 * Math.sin(v * Math.PI)); }, 4, 16), mat: steel, attach: 'torso', layer: 3, kind: 'hardware' }));
    P.push(part({ id: 'spine', label: 'Vertebral backpiece', geo: spineGeo(0.98, 1.4, 14), mat: brushed, attach: 'torso', layer: 3, kind: 'hardware' }));
    P.push(part({ id: 'pelvis', label: 'Pelvic crest arcs', geo: join([-1, 1].map((s) => {
      const pts = [0, 1, 2, 3, 4, 5].map((k) => V(s * (0.17 + 0.04 * Math.sin(k / 5 * Math.PI) + 0.02) * Math.cos(k * 0.22), 0.98 - k * 0.012, 0.11 * Math.sin(0.5 + k * 0.32)));
      return taperTube(new THREE.CatmullRomCurve3(pts), (t) => 0.011 * (1 - t * 0.6), 30, 8);
    })), mat: steel, attach: 'root', layer: 3, kind: 'hardware' }));
    P.push(part({ id: 'scapulae', label: 'Scapular shells', geo: join([-1, 1].map((s) => xf(new THREE.SphereGeometry(1, 24, 14, 0, Math.PI), [s * 0.085, 1.31, -0.1], [0.1, s * 0.4 + Math.PI, 0.2 * s], [0.07, 0.085, 0.03]))), mat: brushed, attach: 'torso', layer: 3, kind: 'hardware' }));
    void n;
  } else {
    P.push(part({ id: 'under', label: 'Sheer under-gown', geo: skirtLoft({ yTop: 1.38, yHem: 0.02, topEase: 0.01, hemRx: 0.5, hemRz: 0.46, shape: 1.7, fold: wave(0.03, 5, 8) }), mat: mat('organza', ov), attach: 'root', layer: 1, primary: true, sway: 0.8 }));
    P.push(part({ id: 'bodice', label: 'Bodice', geo: torsoLoft(1.05, 1.42, () => 0.006), mat: mat('ink', ov), attach: 'torso', layer: 1 }));
    for (let i = 0; i < 3; i++) {
      P.push(part({ id: 'orbit' + i, label: 'Floating rib cage ' + (i + 1), geo: ribFrame(ov, { y0: 1.3, y1: 1.1, count: 7, ease: 0.15 + i * 0.1, dip: 0.08 + i * 0.03, rot: i * 2.1 }), mat: i === 1 ? steel : brushed, attach: 'root', layer: 3 + i, kind: 'hardware', float: true, pos: [0, i * 0.12 - 0.1, 0], note: 'Digital-only: detached frame is not a wearable structure' }));
    }
  }
  P.push(...boots(variant === 2 ? { key: 'chrome' } : steel));
  return P;
}

/* ------------------------------------------------------------------ */
/* ORIGAMI                                                            */
function origami(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const amp = 0.03 + ov.fold * 0.14;
  const paper = mat('paper', ov), taupe = mat('taupe', ov);
  const n = Math.round(8 + ov.density * 10);
  if (variant === 0) {
    P.push(part({ id: 'jacket', label: 'Cropped box jacket', geo: torsoLoft(1.0, 1.44, () => 0.045 + (ov.ease - 0.5) * 0.04, { power: 3.2, flat: true, fold: facet(n, amp * 0.5, 2), radial: 48, rows: 20 }), mat: taupe, attach: 'torso', primary: true, layer: 2 }));
    P.push(...arms('sleeve', 'Folded sleeve', armLoft(-0.5, (y) => 0.03 + (-y) * 0.03, { flat: true, fold: facet(8, amp * 0.5, 2), radial: 24, rows: 14 }), taupe, 2, { primary: true }));
    P.push(part({ id: 'skirt', label: 'Tessellated asymmetric skirt', geo: skirtLoft({ yTop: 1.04, yHem: 0.3, topEase: 0.02, hemRx: 0.34, hemRz: 0.32, shape: 1.3, flat: true, radial: n * 3, rows: 18, fold: facet(n, amp, 3), yWarp: (th, v) => -v * 0.16 * Math.cos(th - 0.6) }), mat: paper, attach: 'root', primary: true, layer: 1, sway: 0.5 }));
    P.push(part({ id: 'base', label: 'Base layer', geo: torsoLoft(0.82, 1.43, () => 0.006), mat: mat('ink', ov, false), attach: 'torso', layer: 0 }));
    P.push(...pair('legging', 'Base legging', legLoft(-0.8, () => 0.006), mat('ink', ov, false), 0));
  } else if (variant === 1) {
    P.push(part({ id: 'coat', label: 'Crane fold coat', geo: torsoLoft(0.45, 1.47, (y) => 0.07 + (1.47 - y) * 0.16 * (0.6 + ov.ease * 0.8) + (y > 1.38 ? 0.05 : 0), { power: 3.4, flat: true, fold: facet(n, amp, 2.4), radial: n * 3, rows: 30 }, 12), mat: paper, attach: 'torso', primary: true, layer: 3, sway: 0.25 }));
    P.push(...arms('sleeve', 'Folded sleeve', armLoft(-0.6, (y) => 0.05 + (-y) * 0.05, { flat: true, fold: facet(10, amp * 0.8, 2), power: 2.6, radial: 30, rows: 20 }), paper, 3, { primary: true }));
    P.push(part({ id: 'collar', label: 'Faceted stand collar', geo: loft({ sections: [{ y: 1.43, rx: 0.1, rz: 0.09 }, { y: 1.55, rx: 0.085, rz: 0.08 }, { y: 1.66, rx: 0.07, rz: 0.07 }], radial: 12, rows: 8, flat: true, power: 3 }), mat: taupe, attach: 'torso', layer: 4 }));
    P.push(part({ id: 'yoke', label: 'Laser-cut mesh yoke', geo: torsoLoft(1.3, 1.45, () => 0.085, { power: 3.4, radial: 48, rows: 8 }, 4), mat: { key: 'mesh', tint: ov.colorway ? TINTS_CURRENT[ov.colorway % 3] : undefined }, attach: 'torso', layer: 4, kind: 'hardware', note: 'Laser-cut panel; mesh read is illustrative' }));
    P.push(part({ id: 'under', label: 'Column under-layer', geo: torsoLoft(0.82, 1.43, () => 0.01), mat: mat('ink', ov, false), attach: 'torso', layer: 0 }));
    P.push(part({ id: 'waist', label: 'Modular waistband', geo: torsoLoft(0.82, 1.05, () => 0.016), mat: taupe, attach: 'root', layer: 1 }));
    P.push(...pair('trouser', 'Panel trouser', legLoft(-0.8, (y) => 0.04 + (-y) * 0.06, { power: 3, flat: true, fold: facet(8, amp * 0.5, 2), radial: 32, rows: 20 }), taupe, 1, { primary: true }));
  } else {
    P.push(part({ id: 'gown', label: 'Net gown', geo: skirtLoft({ yTop: 1.3, yHem: 0.02, topEase: 0.01, hemRx: 0.65, hemRz: 0.55, shape: 2.1, flat: true, radial: n * 3, rows: 26, fold: facet(n, amp * 1.6, 3), yWarp: (th, v) => -v * 0.2 * Math.max(0, Math.cos(th - 1.2)) }), mat: paper, attach: 'root', primary: true, layer: 2, sway: 0.9 }));
    P.push(part({ id: 'bodice', label: 'Bodice', geo: torsoLoft(1.0, 1.43, () => 0.012, { flat: true, radial: 24, rows: 10, fold: facet(8, 0.04, 2) }), mat: taupe, attach: 'torso', layer: 2 }));
    const net = surface((u, v, t) => { const a = u * Math.PI * 2; const r = (1 - Math.abs(v - 0.5) * 2) * 0; void r; const k = Math.floor(u * 8); const tt = (u * 8) % 1; const R = 0.55 * (1 - Math.abs(tt - 0.5) * 2 * 0.5); t.set(Math.cos(a) * R * v, 0, Math.sin(a) * R * v + k * 0); }, 64, 4, true);
    P.push(part({ id: 'net', label: 'Flat pattern net (floating)', geo: net, mat: { key: 'paper', tint: '#a6ddf2' }, attach: 'root', layer: 4, float: true, pos: [0.95, 1.1, -0.1], rot: [Math.PI / 2, 0.2, 0.3], note: 'The gown’s own flat pattern — digital couture only' }));
  }
  P.push(...boots(variant === 2 ? { key: 'chrome' } : mat('charcoal', ov, false)));
  return P;
}

/* ------------------------------------------------------------------ */
/* MERCURY                                                            */
const teardrop = (r: number, h: number) => {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20; const y = -t * h; const rr = r * Math.pow(Math.sin(Math.PI * Math.pow(1 - t, 0.55)), 0.9) * (1 - t * 0.2); pts.push(new THREE.Vector2(Math.max(rr, 0.0005), y)); }
  return new THREE.LatheGeometry(pts, 20);
};
function mercury(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const chrome = mat('chrome', ov);
  const coated = mat('chrome', ov, true, { rough: ov.rough ?? 0.16 });
  const a = 0.03 + ov.fold * 0.07;
  if (variant === 0) {
    P.push(part({ id: 'suit', label: 'Metal-coated stretch top', geo: torsoLoft(0.82, 1.43, () => 0.006, { fold: wave(0.012, 3, 5) }), mat: coated, attach: 'torso', primary: true, layer: 1 }));
    P.push(...arms('sleeve', 'Fitted sleeve', armLoft(-0.58, () => 0.006), coated, 1, { primary: true }));
    P.push(...pair('trouser', 'Wide liquid trouser', legLoft(-0.8, (y) => 0.035 + (-y) * 0.14 * (0.6 + ov.ease * 0.8), { fold: wave(a, 3, 5, 1.3), radial: 48, rows: 70 }), coated, 1, { primary: true, sway: 0.4 }));
  } else if (variant === 1) {
    P.push(part({ id: 'bodice', label: 'Liquid bodice', geo: torsoLoft(0.98, 1.42, () => 0.008, { fold: wave(0.012, 3, 5) }), mat: chrome, attach: 'torso', primary: true, layer: 1 }));
    P.push(part({ id: 'skirt', label: 'Meniscus skirt', geo: skirtLoft({ yTop: 1.02, yHem: 0.1, hemRx: 0.42, hemRz: 0.36, shape: 1.8, fold: wave(a * 1.4, 4, 7, 1.6), yWarp: (th, v) => -v * v * 0.05 * Math.sin(3 * th), rows: 100, radial: 80 }), mat: chrome, attach: 'root', primary: true, layer: 1, sway: 0.7 }));
    P.push(part({ id: 'lobes', label: 'Thermoformed shoulder lobes', geo: join([-1, 1].map((s) => xf(new THREE.SphereGeometry(1, 40, 28), [s * 0.23, 1.45, -0.01], [0, 0, s * 0.4], [0.115, 0.07, 0.1]))), mat: chrome, attach: 'torso', layer: 2, kind: 'hardware', note: 'Thermoformed shell concept; coating durability unverified' }));
    P.push(part({ id: 'neck', label: 'Collar swell', geo: loft({ sections: [{ y: 1.44, rx: 0.1, rz: 0.085 }, { y: 1.52, rx: 0.075, rz: 0.07 }, { y: 1.6, rx: 0.06, rz: 0.06 }], radial: 32, rows: 12 }), mat: chrome, attach: 'torso', layer: 2 }));
    const rr = rng(4); const drops: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 9; i++) { const th = (i / 9) * Math.PI * 2; drops.push(xf(teardrop(0.026 + rr() * 0.014, 0.1 + rr() * 0.08), [Math.cos(th) * 0.4, 0.1 - rr() * 0.03, Math.sin(th) * 0.35])); }
    P.push(part({ id: 'drips', label: 'Hem drips', geo: join(drops), mat: chrome, attach: 'root', layer: 2, sway: 0.7, kind: 'accessory' }));
  } else {
    P.push(part({ id: 'form', label: 'Liquid silhouette', geo: skirtLoft({ yTop: 1.45, yHem: 0.04, topEase: 0.02, hemRx: 0.52, hemRz: 0.44, shape: 2.2, fold: wave(0.11, 3, 6, 1.4), rows: 120, radial: 90 }), mat: chrome, attach: 'root', primary: true, layer: 1, sway: 1 }));
    P.push(part({ id: 'hood', label: 'Liquid hood', geo: xf(new THREE.SphereGeometry(1, 48, 32), [0, 1.685, -0.005], [0, 0, 0], [0.108, 0.135, 0.12]), mat: chrome, attach: 'head', layer: 2 }));
    P.push(...arms('sleeve', 'Fluid sleeve', armLoft(-0.6, (y) => 0.01 + (-y) * 0.05, { fold: wave(0.08, 3, 4, 1.4) }), chrome, 1, { primary: true }));
    const rr = rng(11); const gs: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 14; i++) gs.push(xf(teardrop(0.03 + rr() * 0.03, 0.12 + rr() * 0.12), [(rr() - 0.5) * 1.5, 0.3 + rr() * 1.5, (rr() - 0.5) * 1.1], [0, 0, 0], [1, -1, 1]));
    P.push(part({ id: 'orbit', label: 'Suspended droplets', geo: join(gs), mat: chrome, attach: 'root', layer: 3, float: true, kind: 'accessory', note: 'Digital-only: no physical analogue' }));
  }
  P.push(...boots(variant === 2 ? chrome : { key: 'chrome', rough: 0.2 }));
  return P;
}

/* ------------------------------------------------------------------ */
/* CRYOGEN                                                            */
function shards(seed: number, n: number, origin: [number, number, number], spread: number, size: number) {
  const r = rng(seed); const gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < n; i++) {
    const h = size * (0.5 + r() * 1.1);
    const g = new THREE.ConeGeometry(size * 0.16 * (0.6 + r() * 0.8), h, 5 + Math.floor(r() * 2));
    g.translate(0, h / 2, 0);
    gs.push(xf(g, [origin[0] + (r() - 0.5) * spread, origin[1] + (r() - 0.5) * spread * 0.4, origin[2] + (r() - 0.5) * spread], [(r() - 0.5) * 1.2, r() * 6.28, (r() - 0.5) * 1.5 + (origin[0] > 0 ? -0.5 : 0.5)]));
  }
  return join(gs);
}
function cryogen(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const amp = 0.02 + ov.fold * 0.08;
  const n = Math.round(6 + ov.density * 8);
  const org = mat('organza', ov), pol = mat('polymer', ov), irid = mat('irid', ov);
  if (variant === 0) {
    P.push(part({ id: 'under', label: 'Ice-grey technical top', geo: torsoLoft(0.86, 1.43, () => 0.01), mat: { key: 'irid', tint: '#cfdfe7' }, attach: 'torso', layer: 1 }));
    P.push(part({ id: 'over', label: 'Organza overshirt', geo: torsoLoft(0.7, 1.45, (y) => 0.04 + (1.45 - y) * 0.06, { fold: wave(0.02, 5, 9, 0.8) }), mat: org, attach: 'torso', primary: true, layer: 2, sway: 0.3 }));
    P.push(...arms('sleeve', 'Organza sleeve', armLoft(-0.6, (y) => 0.03 + (-y) * 0.07, { fold: wave(0.03, 4, 7) }), org, 2, { primary: true }));
    P.push(part({ id: 'waist', label: 'Waistband', geo: torsoLoft(0.82, 1.05, () => 0.014), mat: { key: 'irid', tint: '#cfdfe7' }, attach: 'root', layer: 1 }));
    P.push(...pair('trouser', 'Technical trouser', legLoft(-0.8, (y) => 0.025 + (-y) * 0.04), { key: 'irid', tint: '#cfdfe7' }, 1));
  } else if (variant === 1) {
    P.push(part({ id: 'under', label: 'Iridescent column', geo: torsoLoft(0.3, 1.42, () => 0.008), mat: irid, attach: 'torso', layer: 1 }));
    P.push(part({ id: 'coat', label: 'Translucent coat', geo: torsoLoft(0.22, 1.46, (y) => 0.05 + (1.46 - y) * 0.11 * (0.6 + ov.ease * 0.8), { fold: wave(amp, 5, 9, 1.2), radial: 72, rows: 80 }, 12), mat: pol, attach: 'torso', primary: true, layer: 3, sway: 0.5 }));
    P.push(part({ id: 'overlay', label: 'Ice-blue overlay panels', geo: torsoLoft(0.5, 1.4, (y) => 0.1 + (1.46 - y) * 0.12, { fold: facet(n, 0.05, 2), flat: true, radial: n * 3, rows: 14 }, 8), mat: { key: 'ice' }, attach: 'torso', layer: 4, sway: 0.5 }));
    P.push(...arms('sleeve', 'Layered sleeve', armLoft(-0.6, (y) => 0.045 + (-y) * 0.06, { fold: wave(amp, 4, 7) }), pol, 3, { primary: true }));
    P.push(part({ id: 'shards', label: 'Crystalline shoulder cluster', geo: join([shards(3, 9, [0.22, 1.5, 0], 0.12, 0.2), shards(8, 5, [-0.22, 1.49, 0], 0.08, 0.13)]), mat: { key: 'crystal' }, attach: 'torso', layer: 5, kind: 'hardware', note: 'Cast acrylic / resin concept; weight and edge safety unresolved' }));
    const fr: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 34; i++) { const th = (i / 34) * Math.PI * 2; const h = 0.07 + 0.06 * Math.abs(Math.sin(i * 2.3)); const g = new THREE.ConeGeometry(0.01, h, 4); g.rotateX(Math.PI); g.translate(0, -h / 2, 0); const R = torsoAt(0.9); fr.push(xf(g, [Math.cos(th) * (R.rx + 0.05 + 0.34 * 0.85), 0.22, Math.sin(th) * (R.rz + 0.05 + 0.32 * 0.85)])); }
    P.push(part({ id: 'fringe', label: 'Icicle hem fringe', geo: join(fr), mat: { key: 'ice' }, attach: 'torso', layer: 4, sway: 0.5, kind: 'hardware' }));
    P.push(part({ id: 'visor', label: 'Cryo visor', geo: join([new THREE.CylinderGeometry(0.108, 0.108, 0.05, 40, 1, true, -1.2, 2.4).translate(0, 1.705, 0), taperTube(new THREE.CatmullRomCurve3(Array.from({ length: 20 }, (_, k) => { const a = lerp(-1.25, 1.25, k / 19); return V(Math.sin(a) * 0.112, 1.733, Math.cos(a) * 0.112); })), () => 0.0035, 30, 6)]), mat: { key: 'ice' }, attach: 'head', layer: 2, kind: 'accessory' }));
  } else {
    P.push(part({ id: 'under', label: 'Irid slip', geo: skirtLoft({ yTop: 1.38, yHem: 0.04, hemRx: 0.34, hemRz: 0.3, shape: 1.3 }), mat: irid, attach: 'root', layer: 1, sway: 0.6 }));
    P.push(part({ id: 'gown', label: 'Frozen light gown', geo: skirtLoft({ yTop: 1.4, yHem: 0.0, topEase: 0.03, hemRx: 0.62, hemRz: 0.55, shape: 1.6, flat: true, radial: 14, rows: 12, fold: facet(7, 0.09 + ov.fold * 0.12, 2) }), mat: { key: 'crystal' }, attach: 'root', primary: true, layer: 2, sway: 0.4 }));
    P.push(part({ id: 'cloud', label: 'Floating crystal field', geo: join([shards(21, 12, [0.5, 1.2, 0.2], 0.9, 0.2), shards(22, 12, [-0.5, 0.9, -0.2], 0.9, 0.2)]), mat: { key: 'ice' }, attach: 'root', layer: 3, float: true, kind: 'accessory', note: 'Digital-only crystalline field' }));
  }
  P.push(...boots(variant === 2 ? { key: 'ice' } : { key: 'irid', tint: '#cfdfe7' }, false, 0.065));
  return P;
}

/* ------------------------------------------------------------------ */
/* MONOLITH                                                           */
function monolith(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const charcoal = mat('charcoal', ov), beige = mat('beige', ov, false), ti = mat('titanium', ov, false);
  const ex = (ov.ease - 0.5) * 0.05;
  if (variant === 0) {
    P.push(part({ id: 'coat', label: 'Plinth coat', geo: torsoLoft(0.36, 1.47, (y) => 0.085 + ex + (1.47 - y) * 0.035, { power: 4, rows: 70 }, 10), mat: charcoal, attach: 'torso', primary: true, layer: 2, sway: 0.15 }));
    P.push(...arms('sleeve', 'Wide sleeve', armLoft(-0.6, () => 0.05 + ex, { power: 3.2 }), charcoal, 2, { primary: true }));
    P.push(part({ id: 'waist', label: 'Waistband', geo: torsoLoft(0.82, 1.06, () => 0.02), mat: charcoal, attach: 'root', layer: 1 }));
    P.push(...pair('trouser', 'Wide trouser', legLoft(-0.8, (y) => 0.07 + ex + (-y) * 0.04, { power: 3.2 }), charcoal, 1, { primary: true }));
  } else if (variant === 1) {
    P.push(part({ id: 'shirt', label: 'Architectural beige shirt', geo: torsoLoft(0.86, 1.44, () => 0.012), mat: beige, attach: 'torso', layer: 1 }));
    P.push(part({ id: 'jacket', label: 'Cantilever jacket', geo: torsoLoft(0.7, 1.45, (y) => 0.06 + ex + (y > 1.3 ? 0.02 : 0), { power: 4.2, rows: 60 }), mat: charcoal, attach: 'torso', primary: true, layer: 2 }));
    P.push(part({ id: 'slabs', label: 'Cantilever shoulder slabs', geo: join([-1, 1].map((s) => xf(rbox(0.42 + ov.fold * 0.2, 0.05, 0.2, 0.012), [s * 0.36, 1.48, 0], [0, 0, -s * 0.13]))), mat: ti, attach: 'torso', layer: 4, kind: 'hardware', note: 'Rigid insert concept; wearer comfort + balance untested' }));
    P.push(...arms('sleeve', 'Column sleeve', armLoft(-0.6, () => 0.045 + ex, { power: 3.4 }), charcoal, 2, { primary: true }));
    P.push(part({ id: 'belt', label: 'Architectural belt plate', geo: join([rbox(0.2, 0.07, 0.03, 0.01).translate(0, 0.98, 0.14), torsoLoft(0.95, 1.0, () => 0.085, { power: 4.2, radial: 40, rows: 3 }, 2)]), mat: { key: 'brushed' }, attach: 'torso', layer: 4, kind: 'hardware' }));
    P.push(part({ id: 'waist', label: 'Modular waistband', geo: torsoLoft(0.82, 1.04, () => 0.02), mat: charcoal, attach: 'root', layer: 1 }));
    P.push(...pair('trouser', 'Modular trouser', legLoft(-0.8, (y) => 0.075 + ex + (-y) * 0.03, { power: 3.4 }), mat('charcoal', ov, true, { tint: '#3a3d40' }), 1, { primary: true }));
    P.push(...pair('plate', 'Thigh plate', xf(rbox(0.11, 0.2, 0.012, 0.005), [0, -0.3, 0.165]), beige, 2, { kind: 'hardware' }));
    P.push(...pair('knee', 'Knee plate', xf(rbox(0.1, 0.07, 0.012, 0.005), [0, -0.42, 0.17]), ti, 2, { kind: 'hardware' }));
  } else {
    P.push(part({ id: 'coat', label: 'Colossus coat', geo: torsoLoft(0.12, 1.5, (y) => 0.16 + (1.5 - y) * 0.2, { power: 5, rows: 70 }, 10), mat: { key: 'concrete' }, attach: 'torso', primary: true, layer: 2 }));
    P.push(part({ id: 'slabs', label: 'Monumental shoulders', geo: join([-1, 1].map((s) => xf(rbox(0.75, 0.12, 0.34, 0.02), [s * 0.5, 1.52, 0], [0, 0, -s * 0.18]))), mat: { key: 'titanium' }, attach: 'torso', layer: 4, kind: 'hardware' }));
    P.push(part({ id: 'cape', label: 'Back plane', geo: surface((u, v, t) => { t.set((u - 0.5) * 1.1, lerp(1.55, 0.05, v), -0.3 - v * 0.35 + 0.04 * Math.sin(u * 12)); }, 14, 20), mat: beige, attach: 'root', layer: 3, sway: 0.2 }));
    P.push(...arms('sleeve', 'Slab sleeve', armLoft(-0.6, () => 0.1, { power: 4 }), charcoal, 2, { primary: true }));
  }
  P.push(...boots(variant === 2 ? mat('concrete', ov, false) : mat('charcoal', ov, false), false, 0.07));
  return P;
}

/* ------------------------------------------------------------------ */
/* ANANTA — computational drape studies. Pleat geometry is artistic.   */
function pleatRibbon(path: THREE.Vector3[], width: number, pleats: number, amp: number, up = V(0, 1, 0)) {
  const curve = new THREE.CatmullRomCurve3(path);
  const N = 120;
  const pts = curve.getSpacedPoints(N);
  return surface((u, v, t) => {
    const i = Math.min(Math.floor(v * N), N - 1);
    const p = pts[i]; const q = pts[i + 1];
    const tan = q.clone().sub(p).normalize();
    const side = tan.clone().cross(up).normalize();
    const nrm = side.clone().cross(tan).normalize();
    const w = (u - 0.5) * width;
    const fold = amp * (tri(u * pleats) - 0.5);
    t.copy(p).addScaledVector(side, w).addScaledVector(nrm, fold);
  }, pleats * 6, N);
}
function ananta(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const pleats = Math.round(6 + ov.density * 8);
  const amp = 0.014 + ov.fold * 0.03;
  const fab = mat('irid', ov, true, { tint: ov.colorway ? undefined : '#d9ceb8' });
  const under = mat('taupe', ov, false);
  const ring = (R: number, r: number, y: number) => xf(new THREE.TorusGeometry(R, r, 4, 6), [0, y, 0], [Math.PI / 2, 0, 0.3]);
  if (variant === 0) {
    P.push(part({ id: 'blouse', label: 'Cropped blouse', geo: torsoLoft(1.2, 1.42, () => 0.01), mat: mat('brushed', ov), attach: 'torso', layer: 2 }));
    P.push(...arms('sleeve', 'Short sleeve', armLoft(-0.2, () => 0.01), mat('brushed', ov), 2));
    P.push(part({ id: 'skirt', label: 'Pre-pleated skirt', geo: skirtLoft({ yTop: 1.05, yHem: 0.12, topEase: 0.014, hemRx: 0.34, hemRz: 0.3, shape: 1.2, radial: 144, rows: 40, fold: (th) => 1 + amp * 0.9 * (tri(th / (Math.PI * 2) * 40) - 0.5) }), mat: fab, attach: 'root', primary: true, layer: 1, sway: 0.5 }));
    P.push(part({ id: 'drape', label: 'Pre-stitched drape panel', geo: pleatRibbon([V(-0.16, 1.05, 0.14), V(-0.05, 1.2, 0.17), V(0.1, 1.33, 0.14), V(0.21, 1.42, 0.02), V(0.19, 1.2, -0.13), V(0.15, 0.7, -0.17)], 0.26, pleats, amp), mat: fab, attach: 'torso', primary: true, layer: 3 }));
  } else if (variant === 1) {
    P.push(part({ id: 'petticoat', label: 'Petticoat', geo: skirtLoft({ yTop: 1.04, yHem: 0.1, topEase: 0.01, hemRx: 0.27, hemRz: 0.25, shape: 1.1 }), mat: under, attach: 'root', layer: 0 }));
    P.push(part({ id: 'pleats', label: 'Front pleat bundle', geo: surface((u, v, t) => { const y = lerp(1.03, 0.1, v); const w = lerp(0.1, 0.26, Math.pow(v, 0.8)); const R = torsoAt(Math.max(y, 0.9)); const zz = lerp(R.rz + 0.025, 0.27, Math.pow(v, 0.9)); t.set(-0.03 + (u - 0.5) * w * 2, y, zz + amp * 1.8 * (tri(u * pleats) - 0.5) * (0.4 + v)); }, pleats * 8, 60), mat: fab, attach: 'root', primary: true, layer: 2, sway: 0.5 }));
    P.push(part({ id: 'skirtwrap', label: 'Wrapped skirt body', geo: skirtLoft({ yTop: 1.045, yHem: 0.12, topEase: 0.02, hemRx: 0.32, hemRz: 0.29, shape: 1.15, radial: 160, rows: 40, fold: (th) => 1 + amp * 0.7 * (tri(th / (Math.PI * 2) * 46) - 0.5) }), mat: fab, attach: 'root', primary: true, layer: 1, sway: 0.5 }));
    P.push(part({ id: 'pallu', label: 'Computational pallu', geo: pleatRibbon([V(-0.17, 1.04, 0.15), V(-0.02, 1.2, 0.18), V(0.12, 1.34, 0.15), V(0.22, 1.43, 0.04), V(0.2, 1.3, -0.12), V(0.16, 0.9, -0.17), V(0.12, 0.45, -0.2)], 0.34, pleats, amp * 1.4), mat: fab, attach: 'torso', primary: true, layer: 3, sway: 0.25 }));
    P.push(part({ id: 'border', label: 'Geometric border (chrome embroidery study)', geo: pleatRibbon([V(-0.17, 1.04, 0.15), V(-0.02, 1.2, 0.18), V(0.12, 1.34, 0.15), V(0.22, 1.43, 0.04), V(0.2, 1.3, -0.12), V(0.16, 0.9, -0.17), V(0.12, 0.45, -0.2)], 0.022, 1, 0).translate(0.0, 0, 0), mat: { key: 'chrome' }, attach: 'torso', layer: 4, kind: 'hardware', note: 'Metallic embroidery to be developed with artisans' }));
    P.push(part({ id: 'blouse', label: 'Sculptural faceted blouse', geo: torsoLoft(1.17, 1.41, () => 0.014, { flat: true, power: 3, fold: facet(10, 0.05, 2), radial: 40, rows: 12 }), mat: mat('brushed', ov), attach: 'torso', layer: 2 }));
    P.push(...arms('sleeve', 'Faceted sleeve', armLoft(-0.26, () => 0.012, { flat: true, fold: facet(8, 0.05, 2), radial: 24, rows: 10 }), mat('brushed', ov), 2));
    P.push(part({ id: 'collar', label: 'Architectural collar', geo: join([ring(0.095, 0.011, 1.5), ring(0.085, 0.01, 1.53), ring(0.075, 0.009, 1.56)]), mat: { key: 'chrome' }, attach: 'torso', layer: 4, kind: 'accessory' }));
    P.push(part({ id: 'kamar', label: 'Waist belt study', geo: join([torsoLoft(1.03, 1.07, () => 0.03, { power: 3, flat: true, radial: 18, rows: 2, fold: facet(9, 0.06, 0) }, 2)]), mat: mat('brushed', ov), attach: 'torso', layer: 4, kind: 'accessory', note: 'Belt study inspired by traditional waist chains; geometry only' }));
    P.push(...arms('armlet', 'Faceted armlet', xf(new THREE.TorusGeometry(0.05, 0.01, 4, 6), [0, -0.15, 0], [Math.PI / 2, 0, 0.3]), { key: 'chrome' }, 4, { kind: 'accessory' }));
  } else {
    P.push(part({ id: 'skirt', label: 'Tessellated skirt', geo: skirtLoft({ yTop: 1.05, yHem: 0.04, hemRx: 0.45, hemRz: 0.4, shape: 1.3, flat: true, radial: 24, rows: 14, fold: facet(12, 0.08, 2) }), mat: { key: 'crystal' }, attach: 'root', layer: 1, sway: 0.5, primary: true }));
    P.push(part({ id: 'blouse', label: 'Blouse', geo: torsoLoft(1.17, 1.41, () => 0.012, { flat: true, radial: 24, rows: 8, fold: facet(8, 0.05, 2) }), mat: { key: 'chrome' }, attach: 'torso', layer: 2 }));
    const spiral = Array.from({ length: 14 }, (_, k) => { const a = k * 0.7; const rr = 0.45 + k * 0.03; return V(Math.cos(a) * rr, 0.2 + k * 0.1, Math.sin(a) * rr); });
    P.push(part({ id: 'pallu', label: 'Unbound pallu (floating)', geo: pleatRibbon(spiral, 0.34, pleats, amp * 2), mat: { key: 'irid', tint: '#e5dcc8' }, attach: 'root', primary: true, layer: 3, float: true, note: 'Digital-only: a drape that orbits the wearer' }));
  }
  P.push(...boots(mat('brushed', ov, false), false, 0.04));
  return P;
}

/* ------------------------------------------------------------------ */
/* LATTICE                                                            */
function diagrid(secs: Section[], nHelix: number, turns: number, tube: number, nodeR: number, ease: number) {
  const gs: THREE.BufferGeometry[] = [];
  const S = 70;
  const at = (th: number, v: number) => { const s = (secs.length > 1) ? (() => { const f = Math.min(Math.max(v, 0), 1) * (secs.length - 1); const i = Math.min(Math.floor(f), secs.length - 2); const t = f - i; const a = secs[i], b = secs[i + 1]; return { y: lerp(a.y, b.y, t), rx: lerp(a.rx, b.rx, t), rz: lerp(a.rz, b.rz, t) }; })() : secs[0]; return V((s.rx + ease) * Math.cos(th), s.y, (s.rz + ease) * Math.sin(th)); };
  for (const dir of [1, -1]) for (let k = 0; k < nHelix; k++) {
    const th0 = (k / nHelix) * Math.PI * 2;
    const pts = Array.from({ length: S + 1 }, (_, i) => at(th0 + dir * turns * Math.PI * 2 * (i / S), i / S));
    gs.push(taperTube(new THREE.CatmullRomCurve3(pts), () => tube, S, 5));
  }
  const nodes: THREE.BufferGeometry[] = [];
  for (let a = 0; a < nHelix; a++) for (let b = 0; b < nHelix; b++) for (let m = -2; m <= 2; m++) {
    const th0a = (a / nHelix) * Math.PI * 2, th0b = (b / nHelix) * Math.PI * 2;
    const v = (th0b - th0a + m * Math.PI * 2) / (2 * turns * Math.PI * 2);
    if (v > 0.015 && v < 0.985) { const p = at(th0a + turns * Math.PI * 2 * v, v); nodes.push(xf(new THREE.SphereGeometry(nodeR, 8, 6), [p.x, p.y, p.z])); }
  }
  return { tubes: join(gs), nodes: nodes.length ? join(nodes) : null };
}
function lattice(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const nH = Math.round(7 + ov.density * 10);
  const brushed = mat('brushed', ov), steel = mat('steel', ov);
  const dressSecs = (flare: number, top = 1.42, bottom = 0.1): Section[] => {
    const arr: Section[] = [];
    for (let i = 0; i <= 8; i++) { const t = i / 8; const y = lerp(top, bottom, t); const b = torsoAt(Math.max(y, 0.8)); const k = Math.pow(t, 1.6); arr.push({ y, rx: lerp(b.rx + 0.02, flare, k), rz: lerp(b.rz + 0.02, flare * 0.88, k) }); }
    return arr;
  };
  if (variant === 0) {
    const t = diagrid(Array.from({ length: 6 }, (_, i) => { const y = lerp(0.9, 1.42, i / 5); const b = torsoAt(y); return { y, rx: b.rx, rz: b.rz }; }), nH, 0.35, 0.0045, 0.0085, 0.022);
    P.push(part({ id: 'knit', label: 'Knit base top', geo: torsoLoft(0.9, 1.43, () => 0.012), mat: mat('ink', ov, false), attach: 'torso', layer: 1, primary: true }));
    P.push(part({ id: 'grid', label: 'Diagrid structure', geo: t.tubes, mat: brushed, attach: 'torso', layer: 2, kind: 'hardware' }));
    if (t.nodes) P.push(part({ id: 'nodes', label: 'Junction nodes', geo: t.nodes, mat: { key: 'chrome' }, attach: 'torso', layer: 3, kind: 'hardware' }));
    P.push(...arms('sleeve', 'Knit sleeve', armLoft(-0.58, () => 0.008), mat('ink', ov, false), 1, { primary: true }));
    P.push(part({ id: 'waist', label: 'Waistband', geo: torsoLoft(0.82, 1.04, () => 0.012), mat: mat('ink', ov, false), attach: 'root', layer: 1 }));
    P.push(...pair('trouser', 'Straight trouser', legLoft(-0.8, () => 0.022), mat('ink', ov, false), 1, { primary: true }));
  } else if (variant === 1) {
    const secs = dressSecs(0.44);
    const t = diagrid(secs, nH, 0.45, 0.0052, 0.0105, 0.03);
    P.push(part({ id: 'under', label: 'Translucent under-dress', geo: loft({ sections: secs.map((s) => ({ ...s, rx: s.rx + 0.012, rz: s.rz + 0.012 })), radial: 56, rows: 80 }), mat: mat('polymer', ov, false), attach: 'root', layer: 1, primary: true, sway: 0.4 }));
    P.push(part({ id: 'grid', label: 'Cellular cage', geo: t.tubes, mat: steel, attach: 'root', layer: 2, kind: 'hardware', sway: 0.4 }));
    if (t.nodes) P.push(part({ id: 'nodes', label: 'Cell nodes', geo: t.nodes, mat: { key: 'chrome' }, attach: 'root', layer: 3, kind: 'hardware', sway: 0.4 }));
    P.push(part({ id: 'collar', label: 'Lattice collar', geo: loft({ sections: [{ y: 1.44, rx: 0.12, rz: 0.1 }, { y: 1.56, rx: 0.08, rz: 0.075 }], radial: 12, rows: 4, flat: true, jitter: 0.012 }), mat: { key: 'mesh' }, attach: 'torso', layer: 3, kind: 'accessory' }));
  } else {
    const secs: Section[] = Array.from({ length: 10 }, (_, i) => { const t = i / 9; const y = lerp(1.5, 0.0, t); const arch = Math.pow(t, 2.4); return { y, rx: lerp(0.12, 0.78, arch), rz: lerp(0.1, 0.66, arch) }; });
    const t = diagrid(secs, Math.round(nH * 1.2), 0.3, 0.008, 0.015, 0);
    P.push(part({ id: 'grid', label: 'Cathedral diagrid', geo: t.tubes, mat: { key: 'steel' }, attach: 'root', layer: 2, kind: 'hardware', primary: true }));
    if (t.nodes) P.push(part({ id: 'nodes', label: 'Gothic nodes', geo: t.nodes, mat: { key: 'chrome' }, attach: 'root', layer: 3, kind: 'hardware' }));
    P.push(part({ id: 'skin', label: 'Ice membrane', geo: loft({ sections: secs.map((s) => ({ ...s, rx: s.rx * 0.97, rz: s.rz * 0.97 })), radial: 60, rows: 60 }), mat: { key: 'frosted' }, attach: 'root', layer: 1 }));
    P.push(part({ id: 'under', label: 'Body stocking', geo: torsoLoft(0.82, 1.43, () => 0.006), mat: mat('ink', ov, false), attach: 'torso', layer: 0 }));
  }
  P.push(...boots(variant === 2 ? { key: 'chrome' } : steel, false, 0.06));
  return P;
}

/* ------------------------------------------------------------------ */
/* ARTIFACT — jewellery & objects. Also used standalone by the cabinet. */
export function eyewearGeo() {
  const lens = new THREE.CylinderGeometry(0.108, 0.108, 0.052, 48, 1, true, -1.25, 2.5).translate(0, 1.705, 0);
  const rail = (y: number) => taperTube(new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, k) => { const a = lerp(-1.3, 1.3, k / 23); return V(Math.sin(a) * 0.112, y, Math.cos(a) * 0.112); })), () => 0.0036, 40, 6);
  const wing = (s: number) => xf(new THREE.ConeGeometry(0.014, 0.12, 4), [s * 0.12, 1.74, 0.02], [Math.PI / 2 + 0.4, 0, -s * 1.1]);
  const temple = (s: number) => taperTube(new THREE.CatmullRomCurve3([V(s * 0.108, 1.705, 0.04), V(s * 0.1, 1.7, -0.05), V(s * 0.09, 1.68, -0.13)]), (t) => 0.0045 * (1 - t * 0.5), 12, 6);
  const frame = join([rail(1.731), rail(1.679), wing(1), wing(-1), temple(1), temple(-1)]);
  const DROP = -0.075; // sits at eye level on the mannequin head (centre 1.68)
  lens.translate(0, DROP, 0); frame.translate(0, DROP, 0);
  return { lens, frame };
}
export function cuffGeo() {
  const knot = (s: number) => xf(new THREE.TorusKnotGeometry(0.02, 0.0045, 90, 8, 2, 3), [s * 0.086, 1.685, -0.005], [0, Math.PI / 2, 0.4]);
  const spike = (s: number) => xf(new THREE.ConeGeometry(0.006, 0.07, 5), [s * 0.093, 1.73, -0.03], [0.6, 0, -s * 1.2]);
  return join([knot(1), knot(-1), spike(1), spike(-1)]);
}
export function collarGeo() {
  const ring = (R: number, r: number, y: number, rot = 0) => xf(new THREE.TorusGeometry(R, r, 4, 6), [0, y, 0], [Math.PI / 2, 0, rot]);
  const spikes = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return xf(new THREE.ConeGeometry(0.008, 0.05, 4), [Math.cos(a) * 0.094, 1.47, Math.sin(a) * 0.094], [0, 0, 0], [1, 1, 1]); });
  return join([ring(0.096, 0.012, 1.5, 0.2), ring(0.086, 0.011, 1.53, 0.5), ring(0.076, 0.01, 1.56, 0.8), ...spikes.map((g) => g)]);
}
export function braceletGeo() {
  const helix = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const t = i / 59; const a = t * Math.PI * 2 * 4; return V(Math.cos(a) * 0.038, -0.52 - t * 0.07, Math.sin(a) * 0.038); }));
  const band = xf(new THREE.TorusGeometry(0.036, 0.006, 6, 32), [0, -0.575, 0], [Math.PI / 2, 0, 0]);
  return join([taperTube(helix, () => 0.0035, 120, 6), band]);
}
export function ringsGeo() {
  return join([xf(new THREE.TorusGeometry(0.026, 0.0055, 8, 28), [0, -0.63, 0], [Math.PI / 2, 0, 0], [1, 1, 0.65]), xf(new THREE.TorusKnotGeometry(0.024, 0.0045, 80, 8, 2, 5), [0, -0.675, 0], [Math.PI / 2, 0, 0], [1, 1, 0.7])]);
}
export function crownGeo(count = 11) {
  const gs: THREE.BufferGeometry[] = [xf(new THREE.TorusGeometry(0.1, 0.006, 6, 40), [0, 1.775, 0], [Math.PI / 2 - 0.25, 0, 0])];
  const r = rng(9);
  for (let i = 0; i < count; i++) {
    const a = lerp(-Math.PI * 0.95, Math.PI * 0.95, i / (count - 1)) + Math.PI; const h = 0.12 + (0.5 + 0.5 * Math.cos(a - Math.PI)) * 0.2 + r() * 0.04;
    const g = new THREE.ConeGeometry(0.014, h, 4); g.translate(0, h / 2, 0);
    gs.push(xf(g, [Math.sin(a) * 0.1, 1.77 + Math.cos(a) * 0.03, Math.cos(a) * 0.1], [Math.cos(a) * 0.1 - 0.5, 0, -Math.sin(a) * 0.9]));
  }
  return join(gs);
}
export function beltGeo() {
  const gs: THREE.BufferGeometry[] = [];
  const n = 22;
  for (let i = 0; i < n; i++) {
    const th = (i / n) * Math.PI * 2; const b = torsoAt(1.06);
    const g = rbox(0.062, 0.034, 0.014, 0.005);
    gs.push(xf(g, [Math.cos(th) * (b.rx + 0.022), 1.06 + 0.004 * Math.sin(i * 1.7), Math.sin(th) * (b.rz + 0.022)], [0, -th + Math.PI / 2, 0.1 * Math.sin(i * 2)]));
  }
  gs.push(xf(rbox(0.14, 0.085, 0.024, 0.01), [0, 1.06, torsoAt(1.06).rz + 0.03]));
  return join(gs);
}
export function bagGeo() {
  const body = rbox(0.24, 0.17, 0.09, 0.016).translate(0, -0.86, 0.02);
  const mod = rbox(0.13, 0.08, 0.04, 0.012).translate(0.02, -0.89, 0.075);
  const mod2 = rbox(0.06, 0.15, 0.04, 0.01).translate(-0.095, -0.86, 0.075);
  const handle = xf(new THREE.TorusGeometry(0.07, 0.007, 8, 28, Math.PI), [0, -0.77, 0.02], [0, 0, 0]);
  const rod = xf(new THREE.CylinderGeometry(0.004, 0.004, 0.2, 8), [0, -0.78, 0.02], [0, 0, Math.PI / 2]);
  return { body, mod: join([mod, mod2]), hw: join([handle, rod]) };
}

function artifact(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const charcoal = mat('charcoal', ov, false);
  P.push(part({ id: 'jacket', label: 'Monochrome jacket', geo: torsoLoft(0.78, 1.44, (y) => 0.028 + (y < 1.05 ? 0.02 : 0), { power: 2.6 }), mat: charcoal, attach: 'torso', primary: true, layer: 1 }));
  P.push(...arms('sleeve', 'Jacket sleeve', armLoft(-0.6, () => 0.02), charcoal, 1, { primary: true }));
  P.push(part({ id: 'waist', label: 'Waistband', geo: torsoLoft(0.82, 1.04, () => 0.018), mat: charcoal, attach: 'root', layer: 1 }));
  P.push(...pair('trouser', 'Straight trouser', legLoft(-0.8, (y) => 0.03 + (-y) * 0.02), charcoal, 1, { primary: true }));
  const chrome = mat('chrome', ov, false), steel = mat('steel', ov, false);
  const ew = eyewearGeo();
  const jewels = (opts: { optics?: boolean; cuff?: boolean; collar?: boolean; wrist?: boolean; ring?: boolean }) => {
    if (opts.optics) { P.push(part({ id: 'lens', label: 'Optic lens', geo: ew.lens, mat: { key: 'ice' }, attach: 'head', kind: 'accessory', layer: 5 })); P.push(part({ id: 'frame', label: 'Optic frame', geo: ew.frame, mat: chrome, attach: 'head', kind: 'accessory', layer: 6 })); }
    if (opts.cuff) P.push(part({ id: 'cuff', label: 'Orbital ear cuffs', geo: cuffGeo(), mat: chrome, attach: 'head', kind: 'accessory', layer: 5 }));
    if (opts.collar) P.push(part({ id: 'collar', label: 'Vertebra collar', geo: collarGeo(), mat: steel, attach: 'torso', kind: 'accessory', layer: 4 }));
    if (opts.wrist) P.push(...arms('bracelet', 'Helix bracelet', braceletGeo(), chrome, 4, { kind: 'accessory' }));
    if (opts.ring) P.push(...arms('rings', 'Meniscus rings', ringsGeo(), chrome, 4, { kind: 'accessory' }));
  };
  if (variant === 0) {
    jewels({ optics: true, cuff: true, wrist: true, ring: true });
  } else if (variant === 1) {
    jewels({ optics: false, cuff: true, collar: true, wrist: true, ring: true });
    P.push(part({ id: 'belt', label: 'Architectural link belt', geo: beltGeo(), mat: mat('brushed', ov, false), attach: 'torso', kind: 'accessory', layer: 4 }));
    const bag = bagGeo();
    P.push(part({ id: 'bag', label: 'Modular carry — shell', geo: bag.body, mat: mat('titanium', ov, false), attach: 'armR', kind: 'accessory', layer: 4, primary: false, pos: [0.0, -0.1, 0.0] }));
    P.push(part({ id: 'bagmod', label: 'Modular carry — modules', geo: bag.mod, mat: mat('beige', ov, false), attach: 'armR', kind: 'accessory', layer: 5, pos: [0.0, -0.1, 0.0] }));
    P.push(part({ id: 'baghw', label: 'Modular carry — hardware', geo: bag.hw, mat: chrome, attach: 'armR', kind: 'accessory', layer: 6, pos: [0.0, -0.1, 0.0] }));
  } else {
    P.push(part({ id: 'crown', label: 'Crown of the unknown', geo: crownGeo(13), mat: chrome, attach: 'head', kind: 'accessory', layer: 5 }));
    jewels({ optics: true, cuff: true, collar: true });
    P.push(part({ id: 'object', label: 'Wearable art object', geo: new THREE.TorusKnotGeometry(0.12, 0.018, 220, 14, 2, 5), mat: chrome, attach: 'root', kind: 'accessory', layer: 6, float: true, pos: [0.0, 2.05, -0.1], note: 'Digital-only floating object' }));
  }
  P.push(...boots(variant === 1 ? { key: 'steel' } : charcoal, variant === 1, 0.06));
  return P;
}

/* ------------------------------------------------------------------ */
/* VANGUARD — androgynous hero-wear. Original forms: shoulder fins,   */
/* tether harness, gauntlets, mantle. Every look is a concept.        */
function armSeg(y0: number, y1: number, ease: (yl: number) => number, o: Partial<LoftOpts> = {}, n = 6) {
  const secs: Section[] = [];
  for (let i = 0; i <= n; i++) { const yl = lerp(y0, y1, i / n); const b = armAt(yl); const e = ease(yl); secs.push({ y: yl, rx: b.rx + e, rz: b.rz + e }); }
  return loft({ sections: secs, radial: 32, rows: 30, ...o });
}
function emblemGeo(scale = 1) {
  const segs: [number, number, number, number][] = [[-1, 0, -0.4, 1.6], [-0.4, 1.6, 0.35, 0], [-0.75, 0.5, 0.1, 0.5], [0.35, 0, 0.35, 1.6], [-0.4, 1.6, 1.1, 1.6], [0.35, 0.8, 0.95, 0.8], [0.35, 0, 1.1, 0]];
  const gs = segs.map(([a, b, c, d]) => new THREE.TubeGeometry(new THREE.LineCurve3(V(a, b, 0), V(c, d, 0)), 2, 0.055, 8, false));
  const g = join(gs); g.translate(-0.05, -0.8, 0); g.scale(0.052 * scale, 0.052 * scale, 0.052 * scale * 1.4); return g;
}
const strap = (pts: THREE.Vector3[], r = 0.009) => taperTube(new THREE.CatmullRomCurve3(pts), () => r, 60, 6);
function tetherHarness(): THREE.BufferGeometry {
  const f = (y: number) => torsoAt(y).rz + 0.03; const sx = (y: number) => torsoAt(y).rx + 0.03;
  const gs: THREE.BufferGeometry[] = [];
  for (const s of [-1, 1]) {
    gs.push(strap([V(s * 0.12, 1.43, f(1.43) - 0.01), V(s * 0.09, 1.3, f(1.3)), V(s * 0.04, 1.16, f(1.16)), V(-s * 0.05, 1.02, f(1.02))], 0.011));
    gs.push(strap([V(s * 0.19, 1.3, -(f(1.3)) + 0.02), V(s * 0.12, 1.18, -(f(1.18))), V(-s * 0.02, 1.04, -(f(1.04)))], 0.01));
  }
  gs.push(xf(rbox(0.07, 0.05, 0.018, 0.006), [0, 1.2, f(1.2) + 0.004]));
  gs.push(xf(rbox(0.05, 0.04, 0.016, 0.006), [0, 1.04, f(1.04) + 0.004]));
  return join(gs);
}
function pauldron(s: number, r = 0.13, lift = 0.02) {
  const sh = new THREE.SphereGeometry(r, 28, 12, 0, Math.PI * 2, 0, Math.PI * 0.46); sh.scale(1.2, 0.62, 1.05);
  const rim = new THREE.TorusGeometry(r * 1.2, 0.007, 6, 36); rim.rotateX(Math.PI / 2); rim.scale(1, 1, 1.05 / 1.2 * 1.0);
  return xf(join([sh, rim]), [s * 0.235, 1.41 + lift, 0], [0, 0, -s * 0.42]);
}
function shoulderFin(s: number, len = 0.22, h = 0.07) {
  const g = new THREE.ConeGeometry(0.03, len, 4); g.rotateZ(-s * Math.PI / 2); g.scale(1, h / 0.06, 0.55);
  return xf(g, [s * (0.27 + len * 0.36), 1.49 + len * 0.1, -0.01], [0, 0, s * 0.42]);
}
function gauntlet(variant: number) {
  const body = armSeg(-0.27, -0.6, (yl) => 0.03 + 0.012 * Math.sin((yl + 0.27) * 55), { power: 2.4 });
  const rings = [-0.31, -0.4, -0.49].map((y) => xf(new THREE.TorusGeometry(0.052 - (0.27 + y) * -0.0, 0.006, 6, 32), [0, y, 0], [Math.PI / 2, 0, 0]));
  const fin = xf(new THREE.ConeGeometry(0.02, variant ? 0.22 : 0.14, 4), [0, -0.4, -0.075], [Math.PI, 0, 0], [1, 1, 0.5]);
  return { body, hw: join([...rings, fin]) };
}
function mantle(wide: number, longer: number) {
  return surface((u, v, t) => {
    const w = lerp(0.17, 0.3 + wide, Math.pow(v, 0.85));
    t.set((u - 0.5) * 2 * w, lerp(1.5, 1.5 - longer, v), -0.1 - Math.pow(v, 1.4) * 0.34 + 0.03 * Math.sin(u * 14 + v * 5) * v);
  }, 26, 34);
}

function vanguard(variant: number, ov: Overrides): Part[] {
  const P: Part[] = [];
  const ex = (ov.ease - 0.5) * 0.04;
  const char = mat('charcoal', ov), ink = mat('ink', ov, false), ti = mat('titanium', ov, false), steel = mat('steel', ov, false), chrome = mat('chrome', ov, false);
  const ew = eyewearGeo();
  if (variant === 0) {
    /* L01 — SENTINEL SUIT: structured tailoring, wide trouser, tether harness */
    P.push(part({ id: 'shirt', label: 'Stand-collar underlayer', geo: torsoLoft(0.86, 1.5, () => 0.01, { power: 2.4 }), mat: ink, attach: 'torso', layer: 1 }));
    P.push(part({ id: 'jacket', label: 'Structured jacket', geo: torsoLoft(0.66, 1.46, (y) => 0.034 + ex + (y > 1.3 ? 0.03 : 0) + (y < 0.9 ? 0.02 : 0), { power: 2.5, rows: 70 }), mat: mat('titanium', ov), attach: 'torso', primary: true, layer: 2 }));
    P.push(...arms('sleeve', 'Jacket sleeve', armLoft(-0.58, () => 0.03 + ex, { power: 2.8 }), mat('titanium', ov), 2, { primary: true }));
    P.push(part({ id: 'fins', label: 'Shoulder fins', geo: join([shoulderFin(-1), shoulderFin(1)]), mat: steel, attach: 'torso', layer: 4, kind: 'hardware', note: 'Rigid inserts: balance and comfort untested' }));
    P.push(part({ id: 'harness', label: 'Tether harness', geo: tetherHarness(), mat: ink, attach: 'torso', layer: 4, kind: 'hardware' }));
    P.push(part({ id: 'waist', label: 'Waistband', geo: torsoLoft(0.82, 1.04, () => 0.02), mat: char, attach: 'root', layer: 1 }));
    P.push(...pair('trouser', 'Wide trouser', legLoft(-0.8, (y) => 0.075 + ex + (-y) * 0.045, { power: 3 }), mat('ink', ov, false), 1, { primary: true }));
    P.push(...pair('rail', 'Side rail seam', strap([V(0.13, -0.02, 0), V(0.16, -0.3, 0), V(0.19, -0.6, 0.01), V(0.2, -0.8, 0.01)], 0.007), steel, 2, { kind: 'hardware' }).map((q, i) => (i === 0 ? { ...q, geo: xf(q.geo.clone(), [-0.0, 0, 0], [0, 0, 0], [-1, 1, 1]).clone() } : q)));
    P.push(part({ id: 'lens', label: 'Visor lens', geo: ew.lens, mat: { key: 'ice' }, attach: 'head', kind: 'accessory', layer: 5 }));
    P.push(part({ id: 'frame', label: 'Visor frame', geo: ew.frame, mat: chrome, attach: 'head', kind: 'accessory', layer: 5 }));
  } else if (variant === 1) {
    /* L02 — AEGIS: bodysuit, pauldrons, gauntlets, chest emblem, mantle */
    P.push(part({ id: 'suit', label: 'Bodysuit', geo: torsoLoft(0.78, 1.5, () => 0.006, { power: 2.2 }), mat: ink, attach: 'torso', layer: 1 }));
    P.push(...arms('sleeve', 'Suit sleeve', armLoft(-0.58, () => 0.008, { power: 2.2 }), ink, 1));
    P.push(...pair('legging', 'Suit leg', legLoft(-0.8, () => 0.008, { power: 2.2 }), ink, 1));
    P.push(part({ id: 'cuirass', label: 'Cuirass', geo: torsoLoft(0.98, 1.44, (y) => 0.03 + (y > 1.25 ? 0.012 : 0), { power: 2.6 }), mat: ti, attach: 'torso', primary: true, layer: 2 }));
    P.push(part({ id: 'emblem', label: 'Æ chest emblem', geo: emblemGeo(1.7), mat: chrome, attach: 'torso', layer: 4, kind: 'hardware', pos: [0, 1.27, torsoAt(1.27).rz + 0.05] }));
    P.push(part({ id: 'pauldrons', label: 'Pauldron shells', geo: join([pauldron(-1, 0.115, 0), pauldron(1, 0.115, 0)]), mat: ti, attach: 'torso', layer: 4, kind: 'hardware', primary: true, note: 'Rigid concept shells; range-of-motion untested' }));
    const g = gauntlet(1);
    P.push(...arms('gaunt', 'Gauntlet', g.body, steel, 3, { primary: true, kind: 'hardware' }));
    P.push(...arms('gauntfin', 'Gauntlet fins', g.hw, chrome, 4, { kind: 'hardware' }));
    P.push(part({ id: 'belt', label: 'Utility belt', geo: beltGeo(), mat: mat('brushed', ov, false), attach: 'torso', layer: 4, kind: 'accessory' }));
    P.push(...pair('thigh', 'Thigh plate', xf(rbox(0.1, 0.24, 0.012, 0.005), [0, -0.3, 0.165]), steel, 2, { kind: 'hardware' }));
    P.push(part({ id: 'mantle', label: 'Mantle', geo: mantle(0.1, 1.2), mat: mat('reflective', ov), attach: 'root', layer: 3, sway: 0.25, primary: true }));
    P.push(part({ id: 'lens', label: 'Visor lens', geo: ew.lens, mat: { key: 'ice' }, attach: 'head', kind: 'accessory', layer: 5 }));
    P.push(part({ id: 'frame', label: 'Visor frame', geo: ew.frame, mat: chrome, attach: 'head', kind: 'accessory', layer: 5 }));
  } else {
    /* L03 — ZENITH: digital-only; floating halo, blade-wings, mantle of ice */
    P.push(part({ id: 'suit', label: 'Bodysuit', geo: torsoLoft(0.78, 1.5, () => 0.006, { power: 2.2 }), mat: ink, attach: 'torso', layer: 1 }));
    P.push(...arms('sleeve', 'Suit sleeve', armLoft(-0.58, () => 0.008, { power: 2.2 }), ink, 1));
    P.push(...pair('legging', 'Suit leg', legLoft(-0.8, () => 0.008, { power: 2.2 }), ink, 1));
    P.push(part({ id: 'mantle', label: 'Ice mantle', geo: mantle(0.3, 1.45), mat: mat('ice', ov), attach: 'root', layer: 3, sway: 0.3, primary: true }));
    P.push(part({ id: 'emblem', label: 'Æ chest emblem', geo: emblemGeo(1.9), mat: chrome, attach: 'torso', layer: 4, kind: 'hardware', pos: [0, 1.27, torsoAt(1.27).rz + 0.05] }));
    const blades = join([-1, 1].flatMap((sd) => Array.from({ length: 4 }, (_, i) => { const L = 1.15 - i * 0.14; const c = new THREE.ConeGeometry(0.024, L, 4); c.translate(0, L / 2, 0); return xf(c, [sd * 0.09, 1.3 - i * 0.03, -0.36], [0.18, 0, -sd * (0.4 + i * 0.22)], [1, 1, 0.3]); })));
    P.push(part({ id: 'blades', label: 'Blade-wings', geo: blades, mat: chrome, attach: 'root', layer: 4, float: true, kind: 'accessory', sway: 0.2, note: 'Digital-only: unsupported floating geometry' }));
    P.push(part({ id: 'halo', label: 'Halo ring', geo: join([xf(new THREE.TorusGeometry(0.28, 0.01, 8, 80), [0, 1.93, -0.08], [Math.PI / 2 - 0.15, 0, 0]), xf(new THREE.TorusGeometry(0.34, 0.004, 6, 80), [0, 1.93, -0.08], [Math.PI / 2 - 0.15, 0, 0])]), mat: chrome, attach: 'root', layer: 5, float: true, kind: 'accessory', note: 'Digital-only floating object' }));
    P.push(part({ id: 'pauldrons', label: 'Pauldron shells', geo: join([pauldron(-1, 0.13, 0.01), pauldron(1, 0.13, 0.01)]), mat: ti, attach: 'torso', layer: 4, kind: 'hardware' }));
    const g = gauntlet(1);
    P.push(...arms('gaunt', 'Gauntlet', g.body, chrome, 3, { primary: true, kind: 'hardware' }));
    P.push(...arms('gauntfin', 'Gauntlet fins', g.hw, steel, 4, { kind: 'hardware' }));
    P.push(part({ id: 'lens', label: 'Visor lens', geo: ew.lens, mat: { key: 'ice' }, attach: 'head', kind: 'accessory', layer: 5 }));
    P.push(part({ id: 'frame', label: 'Visor frame', geo: ew.frame, mat: chrome, attach: 'head', kind: 'accessory', layer: 5 }));
  }
  P.push(...boots(variant === 0 ? mat('ink', ov, false) : steel, variant === 2, variant === 0 ? 0.06 : 0.07));
  return P;
}

/* ------------------------------------------------------------------ */
export function buildLook(family: FamilyId, level: 1 | 2 | 3, ov: Overrides = DEFAULT_OV): Part[] {
  TINTS_CURRENT = TINTS[family];
  const v = level - 1;
  switch (family) {
    case 'exoskeleton': return exoskeleton(v, ov);
    case 'origami': return origami(v, ov);
    case 'mercury': return mercury(v, ov);
    case 'cryogen': return cryogen(v, ov);
    case 'monolith': return monolith(v, ov);
    case 'ananta': return ananta(v, ov);
    case 'lattice': return lattice(v, ov);
    case 'artifact': return artifact(v, ov);
    case 'vanguard': return vanguard(v, ov);
  }
}

/** Standalone sculptural jewellery set for the cabinet: parts positioned in own space. */
export type Jewel = { id: string; name: string; note: string; parts: Part[]; camera: [number, number, number]; target: [number, number, number] };
export function jewelCollection(): Jewel[] {
  const j = (id: string, name: string, note: string, parts: Omit<Part, 'attach' | 'kind' | 'layer'>[], camera: [number, number, number], target: [number, number, number]): Jewel =>
    ({ id, name, note, camera, target, parts: parts.map((p, i) => ({ ...p, attach: 'root' as Attach, kind: 'accessory' as const, layer: i + 1 })) });
  const chrome: MatSpec = { key: 'chrome' }; const steel: MatSpec = { key: 'steel' };
  const ew = eyewearGeo(); const bag = bagGeo(); const cuff = cuffGeo();
  const bracelet = braceletGeo();
  return [
    j('relic-optics', 'Relic Optics', 'Wrap visor with asymmetric wing spikes. Cast metal frame, tinted polymer lens.', [{ id: 'f', label: 'Frame', geo: ew.frame, mat: chrome }, { id: 'l', label: 'Lens', geo: ew.lens, mat: { key: 'ice' } }], [0.1, 1.82, 0.62], [0, 1.705, 0]),
    j('orbital-cuffs', 'Orbital Ear Cuffs', 'Trefoil-knot cuffs with a single blade spike. Pair.', [{ id: 'c', label: 'Cuffs', geo: cuff, mat: chrome }], [0.3, 1.74, 0.34], [0, 1.69, 0]),
    j('vertebra-collar', 'Vertebra Collar', 'Faceted ring stack with a spike row. Stainless steel concept.', [{ id: 'c', label: 'Collar', geo: collarGeo(), mat: steel }], [0.2, 1.62, 0.4], [0, 1.52, 0]),
    j('helix-bracelet', 'Helix Bracelet', 'Four-turn wire helix over a polished band.', [{ id: 'b', label: 'Bracelet', geo: bracelet, mat: chrome }], [0.15, -0.5, 0.22], [0, -0.55, 0]),
    j('meniscus-rings', 'Meniscus Rings', 'Flattened torus and a 2:5 torus-knot ring.', [{ id: 'r', label: 'Rings', geo: ringsGeo(), mat: chrome }], [0.1, -0.6, 0.16], [0, -0.65, 0]),
    j('unknown-crown', 'Crown of the Unknown', 'Thirteen-spike headpiece, tallest at the nape.', [{ id: 'c', label: 'Crown', geo: crownGeo(13), mat: chrome }], [0.5, 1.95, 0.7], [0, 1.82, 0]),
    j('link-belt', 'Architectural Link Belt', 'Twenty-two rounded plates around a monolithic buckle.', [{ id: 'b', label: 'Belt', geo: beltGeo(), mat: { key: 'brushed' } }], [0.45, 1.2, 0.6], [0, 1.06, 0]),
    j('modular-carry', 'Modular Carry', 'Shell, modules and rod hardware. Reconfigurable concept.', [{ id: 's', label: 'Shell', geo: bag.body, mat: { key: 'titanium' } }, { id: 'm', label: 'Modules', geo: bag.mod, mat: { key: 'beige' } }, { id: 'h', label: 'Hardware', geo: bag.hw, mat: chrome }], [0.3, -0.78, 0.55], [0, -0.82, 0.04]),
  ];
}
