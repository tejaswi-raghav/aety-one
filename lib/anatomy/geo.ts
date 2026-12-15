import * as THREE from 'three';

export type Section = { y: number; rx: number; rz: number; cx?: number; cz?: number };

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const cr = (p0: number, p1: number, p2: number, p3: number, t: number) =>
  0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);

export function sampleSection(secs: Section[], v: number) {
  const n = secs.length;
  const f = Math.min(Math.max(v, 0), 1) * (n - 1);
  const i = Math.min(Math.floor(f), n - 2);
  const t = f - i;
  const g = (k: number) => secs[Math.min(Math.max(k, 0), n - 1)];
  const ch = (key: 'y' | 'rx' | 'rz' | 'cx' | 'cz') =>
    cr(g(i - 1)[key] ?? 0, g(i)[key] ?? 0, g(i + 1)[key] ?? 0, g(i + 2)[key] ?? 0, t);
  return { y: ch('y'), rx: ch('rx'), rz: ch('rz'), cx: ch('cx'), cz: ch('cz') };
}

export type LoftOpts = {
  sections: Section[];
  radial?: number;
  rows?: number;
  power?: number;
  fold?: (th: number, v: number) => number;
  yWarp?: (th: number, v: number) => number;
  twist?: (v: number) => number;
  flat?: boolean;
  caps?: 'none' | 'top' | 'bottom' | 'both';
  jitter?: number;
  seed?: number;
};

/** Lofted surface of superelliptical rings. Outward-facing for ascending or descending y. */
export function loft(o: LoftOpts): THREE.BufferGeometry {
  const radial = o.radial ?? 48;
  const rows = o.rows ?? 60;
  const p = o.power ?? 2;
  const e = 2 / p;
  const secs = o.sections;
  const flip = secs[secs.length - 1].y < secs[0].y;
  const cols = radial + 1;
  const pos: number[] = [];
  const uv: number[] = [];
  const rand = rng(o.seed ?? 7);
  for (let j = 0; j <= rows; j++) {
    const v = j / rows;
    const s = sampleSection(secs, v);
    const tw = o.twist ? o.twist(v) : 0;
    for (let i = 0; i <= radial; i++) {
      const th = (i / radial) * Math.PI * 2;
      const c = Math.cos(th), sn = Math.sin(th);
      let x = Math.sign(c) * Math.pow(Math.abs(c), e) * s.rx;
      let z = Math.sign(sn) * Math.pow(Math.abs(sn), e) * s.rz;
      const f = o.fold ? o.fold(th, v) : 1;
      x *= f; z *= f;
      if (tw) { const ct = Math.cos(tw), st = Math.sin(tw); const nx = x * ct - z * st; z = x * st + z * ct; x = nx; }
      const y = s.y + (o.yWarp ? o.yWarp(th, v) : 0);
      pos.push(x + s.cx, y, z + s.cz);
      uv.push(i / radial, v);
    }
  }
  if (o.jitter) {
    for (let j = 0; j <= rows; j++) for (let i = 0; i < radial; i++) {
      const k = (j * cols + i) * 3;
      const jx = (rand() - 0.5) * o.jitter, jy = (rand() - 0.5) * o.jitter, jz = (rand() - 0.5) * o.jitter;
      pos[k] += jx; pos[k + 1] += jy; pos[k + 2] += jz;
      if (i === 0) { const k2 = (j * cols + radial) * 3; pos[k2] = pos[k]; pos[k2 + 1] = pos[k + 1]; pos[k2 + 2] = pos[k + 2]; }
    }
  }
  const idx: number[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < radial; i++) {
    const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
    if (flip) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
  }
  const addCap = (row: number, up: boolean) => {
    const cIdx = pos.length / 3;
    let cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < radial; i++) { const k = (row * cols + i) * 3; cx += pos[k]; cy += pos[k + 1]; cz += pos[k + 2]; }
    pos.push(cx / radial, cy / radial, cz / radial); uv.push(0.5, row ? 1 : 0);
    for (let i = 0; i < radial; i++) {
      const a = row * cols + i, b = a + 1;
      if (up !== flip) idx.push(cIdx, b, a); else idx.push(cIdx, a, b);
    }
  };
  const caps = o.caps ?? 'none';
  const topRow = rows, botRow = 0;
  if (caps === 'top' || caps === 'both') addCap(topRow, secs[secs.length - 1].y > secs[0].y);
  if (caps === 'bottom' || caps === 'both') addCap(botRow, secs[0].y < secs[secs.length - 1].y ? false : true);
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  if (o.flat) {
    g = g.toNonIndexed();
    g.computeVertexNormals();
  } else {
    g.computeVertexNormals();
    const n = g.getAttribute('normal') as THREE.BufferAttribute;
    for (let j = 0; j <= rows; j++) {
      const a = j * cols, b = j * cols + radial;
      const x = (n.getX(a) + n.getX(b)) / 2, y = (n.getY(a) + n.getY(b)) / 2, z = (n.getZ(a) + n.getZ(b)) / 2;
      n.setXYZ(a, x, y, z); n.setXYZ(b, x, y, z);
    }
  }
  return g;
}

/** Parametric surface; fn writes the point for (u,v) into target. Double-sided material expected. */
export function surface(fn: (u: number, v: number, t: THREE.Vector3) => void, nu: number, nv: number, flat = false) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const t = new THREE.Vector3();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    fn(i / nu, j / nv, t); pos.push(t.x, t.y, t.z); uv.push(i / nu, j / nv);
  }
  const cols = nu + 1;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  if (flat) g = g.toNonIndexed();
  g.computeVertexNormals();
  return g;
}

/** Tube along a curve with a radius profile. */
export function taperTube(curve: THREE.Curve<THREE.Vector3>, radiusFn: (t: number) => number, tubular = 64, radial = 8) {
  const frames = curve.computeFrenetFrames(tubular, false);
  const pos: number[] = [], idx: number[] = [], uv: number[] = [];
  const p = new THREE.Vector3();
  for (let i = 0; i <= tubular; i++) {
    const t = i / tubular;
    curve.getPointAt(t, p);
    const N = frames.normals[i], B = frames.binormals[i];
    const r = radiusFn(t);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const cx = Math.cos(a) * r, cy = Math.sin(a) * r;
      pos.push(p.x + N.x * cx + B.x * cy, p.y + N.y * cx + B.y * cy, p.z + N.z * cx + B.z * cy);
      uv.push(t, j / radial);
    }
  }
  const cols = radial + 1;
  for (let i = 0; i < tubular; i++) for (let j = 0; j < radial; j++) {
    const a = i * cols + j, b = a + 1, c = a + cols, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export const tri = (x: number) => Math.abs(((x % 1) + 1) % 1 * 2 - 1); // 0..1 triangle wave
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, x: number) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
