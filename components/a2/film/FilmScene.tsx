'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildLook, jewelCollection, DEFAULT_OV, type Part } from '@/lib/anatomy/builders';
import { LOOKS, lookById } from '@/lib/anatomy/looks';
import { Figure, partCentre } from '../three/Figure';
import { PMat } from '../three/LookCanvas';
import { StudioEnv, type EnvVariant } from '../three/Env';
import { FILM, KEYS, bgAt, clamp01, makeRig, sstep, type Key } from './state';

const buildFor = (id: string) => { const l = lookById(id)!; return buildLook(l.family, l.level, DEFAULT_OV); };
const chromeMat = <meshPhysicalMaterial color="#d7dbe0" metalness={1} roughness={0.05} clearcoat={1} envMapIntensity={1.4} />;

/* ---------- Chapter 1: liquid-metal sculpture, converging fragments, the Æ emblem ---------- */
function Sculpture() {
  const mesh = useRef<THREE.Mesh>(null!);
  const geo = useMemo(() => { const g = new THREE.IcosahedronGeometry(1, 5); g.deleteAttribute('normal'); g.deleteAttribute('uv'); return mergeVertices(g); }, []);
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array as Float32Array), [geo]);
  const t = useRef(0);
  useFrame((_, dt) => {
    const p = FILM.sp; t.current += dt;
    const vis = p < 0.16; mesh.current.visible = vis; if (!vis) return;
    const m = sstep(0.0, 0.12, p); // morph: sphere -> elongated, folded form
    const pos = geo.attributes.position as THREE.BufferAttribute; const tt = t.current;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
      const n = Math.sin(x * 2.6 + tt * 0.9 + p * 9) * Math.cos(y * 2.3 - tt * 0.7) * 0.5 + Math.sin(z * 3.4 + tt * 0.6 + x * 1.5 + p * 6) * 0.5;
      const ring = Math.sin(y * (3 + m * 5) + p * 12) * 0.18 * m; // horizontal folds appear as it reshapes
      const k = 1 + n * (0.24 - 0.1 * m) + ring;
      pos.setXYZ(i, x * k * (1 - 0.22 * m), y * k * (1 + 0.55 * m), z * k * (1 - 0.22 * m));
    }
    pos.needsUpdate = true; geo.computeVertexNormals();
    const grow = 1.25 + sstep(0.11, 0.155, p) * 3.2; // the camera passes through it
    mesh.current.scale.setScalar(grow); mesh.current.position.set(0, 1.35, 0); mesh.current.rotation.y = p * 9 + tt * 0.1;
  });
  return <mesh ref={mesh} geometry={geo}>{chromeMat}</mesh>;
}

function Shards({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => {
    const r = (n: number) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
    const th = r(1) * Math.PI * 2, ph = Math.acos(2 * r(2) - 1), R = 4 + r(3) * 6;
    const tl = new THREE.Vector3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
    return { from: tl.clone().multiplyScalar(R).add(new THREE.Vector3(0, 1.4, 0)), to: tl.clone().multiplyScalar(1.15).add(new THREE.Vector3(0, 1.35, 0)), s: 0.1 + r(4) * 0.26, spin: r(5) * 3, ax: new THREE.Vector3(r(6), r(7), r(8)).normalize(), sw: r(9) * 2 - 1 };
  }), [count]);
  const m = useMemo(() => new THREE.Object3D(), []); const q = useMemo(() => new THREE.Quaternion(), []);
  useFrame(() => {
    const p = FILM.sp; ref.current.visible = p < 0.15; if (p >= 0.15) return;
    const c = sstep(0.01, 0.1, p);
    seeds.forEach((s, i) => {
      m.position.lerpVectors(s.from, s.to, c); m.position.x += Math.sin(p * 20 + i) * 0.35 * (1 - c); m.position.y += Math.cos(p * 14 + i * 2) * 0.3 * (1 - c);
      q.setFromAxisAngle(s.ax, (1 - c) * s.spin * 6 + p * 2); m.quaternion.copy(q); m.scale.setScalar(s.s * (1 - 0.7 * c * c)); m.updateMatrix(); ref.current.setMatrixAt(i, m.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, count]}><tetrahedronGeometry args={[1, 0]} />{chromeMat}</instancedMesh>;
}

/** The Æ emblem built from chrome tubes. It resolves out of the sculpture as the camera approaches. */
function Emblem() {
  const g = useRef<THREE.Group>(null!);
  const segs: [number, number, number, number][] = [[-1, 0, -0.4, 1.6], [-0.4, 1.6, 0.35, 0], [-0.75, 0.5, 0.1, 0.5], [0.35, 0, 0.35, 1.6], [-0.4, 1.6, 1.1, 1.6], [0.35, 0.8, 0.95, 0.8], [0.35, 0, 1.1, 0]];
  const geos = useMemo(() => segs.map(([a, b, c, d]) => new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(a, b, 0), new THREE.Vector3(c, d, 0)), 2, 0.055, 12, false)), []); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(() => {
    const p = FILM.sp; const a = sstep(0.05, 0.12, p) * (1 - sstep(0.125, 0.15, p)); g.current.visible = a > 0.01;
    g.current.scale.setScalar(a * 1.15); g.current.position.set(-0.05 * a, 0.45 + 1.0, 2.3 - sstep(0.05, 0.14, p) * 0.2); g.current.rotation.y = (1 - a) * 1.2;
  });
  return <group ref={g}><group position={[-0.05, -0.8, 0]}>{geos.map((geo, i) => <mesh key={i} geometry={geo}>{chromeMat}</mesh>)}</group></group>;
}

/* ---------- Environments ---------- */
function Hall() {
  const slabs = useMemo(() => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; const h = 9 + ((i * 7) % 5) * 1.6; return { x: Math.cos(a) * 15, z: Math.sin(a) * 15 - 3, h, r: -a }; }), []);
  const g = useRef<THREE.Group>(null!);
  useFrame(() => { const p = FILM.sp; g.current.visible = p < 0.315 || p > 0.575; });
  const stone = <meshStandardMaterial color="#f5f6f7" roughness={0.88} />;
  return (
    <group ref={g}>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 0]}><circleGeometry args={[40, 64]} /><meshPhysicalMaterial color="#eceff1" roughness={0.35} metalness={0.1} clearcoat={0.6} envMapIntensity={0.9} /></mesh>
      {slabs.map((s, i) => <mesh key={i} position={[s.x, s.h / 2, s.z]} rotation-y={s.r}><boxGeometry args={[1.5, s.h, 1.5]} />{stone}</mesh>)}
      <mesh position={[0, 6.2, -9]}><torusGeometry args={[5.6, 0.42, 24, 96]} />{stone}</mesh>
      <mesh position={[0, 6.2, -9]}><torusGeometry args={[5.6, 0.05, 12, 96]} /><meshPhysicalMaterial color="#c5c9ce" metalness={1} roughness={0.08} /></mesh>
      <mesh position={[0, 0.05, 0]}><cylinderGeometry args={[1.25, 1.3, 0.1, 64]} /><meshPhysicalMaterial color="#c5c9ce" metalness={1} roughness={0.12} clearcoat={1} /></mesh>
    </group>
  );
}

function mulberry(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function RunwayVenue({ n }: { n: number }) {
  const g = useRef<THREE.Group>(null!); const a = useRef<THREE.InstancedMesh>(null!); const b = useRef<THREE.InstancedMesh>(null!); const ring = useRef<THREE.Group>(null!);
  useEffect(() => {
    const r = mulberry(2100); const mm = new THREE.Matrix4(); const q = new THREE.Quaternion(); const e = new THREE.Euler();
    for (let i = 0; i < n; i++) {
      const ang = r() * Math.PI * 2, rad = 14 + r() * 28, h = 3 + Math.pow(r(), 2.2) * 24, w = 0.7 + r() * 1.7; const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad + 8;
      q.setFromEuler(e.set((r() - 0.5) * 0.1, r() * 3, (r() - 0.5) * 0.1));
      mm.compose(new THREE.Vector3(x, h * 0.35, z), q, new THREE.Vector3(w, h * 0.7, w)); a.current.setMatrixAt(i, mm);
      mm.compose(new THREE.Vector3(x, h * 0.85, z), q, new THREE.Vector3(w, h * 0.3, w)); b.current.setMatrixAt(i, mm);
    }
    a.current.instanceMatrix.needsUpdate = true; b.current.instanceMatrix.needsUpdate = true;
  }, [n]);
  useFrame((_, dt) => { const p = FILM.sp; g.current.visible = p > 0.3 && p < 0.585; ring.current.rotation.y += dt * 0.05; });
  const mat = <meshPhysicalMaterial color="#cfe6f1" metalness={0.75} roughness={0.12} clearcoat={1} flatShading envMapIntensity={1.3} />;
  return (
    <group ref={g}>
      <mesh rotation-x={-Math.PI / 2}><circleGeometry args={[90, 64]} /><meshPhysicalMaterial color="#0d0f11" metalness={0.9} roughness={0.28} envMapIntensity={0.8} /></mesh>
      <mesh position={[0, 0.02, 10]}><boxGeometry args={[5.2, 0.04, 24]} /><meshPhysicalMaterial color="#1a1d20" metalness={0.8} roughness={0.12} clearcoat={1} envMapIntensity={1} /></mesh>
      {[-2.5, 2.5].map((x) => <mesh key={x} position={[x, 0.06, 10]}><boxGeometry args={[0.05, 0.03, 24]} /><meshBasicMaterial color="#a6ddf2" toneMapped={false} /></mesh>)}
      <group ref={ring} position={[0, 9, 9]}><mesh rotation-x={Math.PI / 2}><torusGeometry args={[12, 0.07, 8, 128]} /><meshBasicMaterial color="#a6ddf2" toneMapped={false} /></mesh><mesh rotation-x={Math.PI / 2}><torusGeometry args={[12, 0.38, 12, 128]} /><meshPhysicalMaterial color="#9299a1" metalness={1} roughness={0.1} transparent opacity={0.5} /></mesh></group>
      <instancedMesh ref={a} args={[undefined, undefined, n]}><cylinderGeometry args={[0.8, 1, 1, 6, 1]} />{mat}</instancedMesh>
      <instancedMesh ref={b} args={[undefined, undefined, n]}><coneGeometry args={[0.8, 1, 6, 1]} />{mat}</instancedMesh>
      <spotLight position={[0, 9, 2]} angle={0.55} penumbra={0.8} intensity={70} color="#eaf6fb" />
    </group>
  );
}

function Walker({ parts, offset, lane }: { parts: Part[]; offset: number; lane: number }) {
  const g = useRef<THREE.Group>(null!); const t = useRef(offset);
  useFrame((_, dt) => {
    const on = FILM.sp > 0.3 && FILM.sp < 0.585; g.current.visible = on; if (!on) return;
    if (!FILM.paused) t.current += dt * 0.6;
    const u = (t.current % 15) / 15; g.current.position.set(lane, 0.04, 2.5 + u * 18);
  });
  return <group ref={g}><Figure parts={parts} pose="walk" /></group>;
}

/* ---------- Chapter 6: artifacts emerge from liquid chrome ---------- */
function Artifacts() {
  const jewels = useMemo(() => jewelCollection().map((j) => {
    const box = new THREE.Box3(); j.parts.forEach((p) => { p.geo.computeBoundingBox(); box.union(p.geo.boundingBox!); });
    const c = box.getCenter(new THREE.Vector3()); const r = Math.max(0.05, box.getSize(new THREE.Vector3()).length() / 2); return { ...j, c, r };
  }), []);
  const refs = useRef<(THREE.Group | null)[]>([]); const blobs = useRef<(THREE.Mesh | null)[]>([]); const root = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    const p = FILM.sp; root.current.visible = p > 0.79 && p < 0.96; if (!root.current.visible) return;
    root.current.rotation.y += FILM.paused ? 0 : dt * 0.06;
    jewels.forEach((j, i) => {
      const t = sstep(0.81 + i * 0.008, 0.86 + i * 0.008, p); const out = 1 - sstep(0.92, 0.95, p);
      const g = refs.current[i]!, bl = blobs.current[i]!;
      g.scale.setScalar((0.8 / j.r) * t * out); g.rotation.y = (1 - t) * 4 + p * 8 + i; g.rotation.x = (1 - t) * 1.2;
      bl.scale.setScalar(Math.max(0.0001, (1 - t) * 0.55 * out + 0.0001));
    });
  });
  return (
    <group ref={root} position={[0, 1.35, 0]}>
      {jewels.map((j, i) => {
        const a = (i / jewels.length) * Math.PI * 1.7 - Math.PI * 0.85; const R = 2.5; const x = Math.sin(a) * R, z = -Math.cos(a) * R + 1.2, y = ((i % 3) - 1) * 0.55;
        return (
          <group key={j.id} position={[x, y, z]}>
            <mesh ref={(m) => { blobs.current[i] = m; }}><sphereGeometry args={[1, 32, 24]} />{chromeMat}</mesh>
            <group ref={(m) => { refs.current[i] = m; }}>
              <group position={[-j.c.x, -j.c.y, -j.c.z]}>{j.parts.map((p) => <mesh key={p.id} geometry={p.geo}><PMat spec={p.mat} /></mesh>)}</group>
            </group>
          </group>
        );
      })}
    </group>
  );
}

/* ---------- Camera director ---------- */
function Director({ keys, inspect }: { keys: Key[]; inspect: boolean }) {
  const { camera, controls, size } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: { target: THREE.Vector3; update: () => void } | null; size: { width: number; height: number } };
  const rig = useMemo(() => makeRig(keys), [keys]);
  const pos = useMemo(() => new THREE.Vector3(), []); const tgt = useMemo(() => new THREE.Vector3(), []);
  const portrait = size.width / size.height < 0.8;
  useFrame((_, dt) => {
    FILM.sp += (FILM.p - FILM.sp) * Math.min(1, dt * 5.5);
    if (inspect && controls) { controls.update(); return; }
    const fov = rig(FILM.sp, pos, tgt);
    if (portrait) { pos.sub(tgt).multiplyScalar(1.28).add(tgt); }
    camera.position.copy(pos); camera.fov = fov + (portrait ? 8 : 0); camera.updateProjectionMatrix();
    camera.lookAt(tgt); if (controls) controls.target.copy(tgt);
  });
  return null;
}

/* ---------- Root ---------- */
export function FilmScene({ heroId, inspect }: { heroId: string; inspect: boolean }) {
  const hero = useMemo(() => buildFor(heroId), [heroId]);
  const walkIds = ['crane-coat', 'cantilever-suit', 'parametric-pallu'];
  const walkers = useMemo(() => walkIds.map(buildFor), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [env, setEnv] = useState<EnvVariant>('studio'); const envRef = useRef<EnvVariant>('studio');
  const heroRef = useRef<THREE.Group>(null!); const { scene } = useThree();
  const col = useMemo(() => new THREE.Color(), []);
  const maxLayer = useMemo(() => Math.max(...hero.map((p) => p.layer)), [hero]);
  const [stage, setStage] = useState(0); const stageRef = useRef(0); const [ex, setEx] = useState(2); const exRef = useRef(2);
  // textile macro keyframe from the hero's primary part
  const keys = useMemo(() => {
    const p0 = hero.find((p) => p.primary) ?? hero[0]; const c = partCentre(p0);
    const k = KEYS.map((x) => ({ ...x }));
    const i = k.findIndex((x) => x.p === 0.8); k[i] = { p: 0.8, pos: [c.x + 0.16, c.y + 0.06, c.z + 0.42], target: [c.x, c.y, c.z], fov: 22 };
    return k;
  }, [hero]);
  useFrame(() => {
    const p = FILM.sp; const e: EnvVariant = p > 0.31 && p < 0.585 ? 'noir' : p >= 0.585 ? 'ice' : 'studio';
    if (e !== envRef.current) { envRef.current = e; setEnv(e); }
    bgAt(p, col); scene.background = col; (scene.fog as THREE.Fog | null)?.color.copy(col);
    const build = clamp01((p - 0.165) / (0.3 - 0.165)); const sg = Math.min(maxLayer, Math.floor(sstep(0, 1, build) * (maxLayer + 1)));
    if (sg !== stageRef.current) { stageRef.current = sg; setStage(sg); }
    const x = Math.round(2 * (1 - sstep(0.17, 0.3, p)) * 50) / 50; if (x !== exRef.current) { exRef.current = x; setEx(x); }
    const s = sstep(0.16, 0.18, p) * (1 - sstep(0.8, 0.82, p)); heroRef.current.visible = s > 0.01; heroRef.current.scale.setScalar(Math.max(0.0001, s));
  });
  const shown = useMemo(() => hero.filter((q) => q.layer <= stage), [hero, stage]);
  return (
    <>
      <color attach="background" args={['#f5f6f7']} /><fog attach="fog" args={['#f5f6f7', 24, 80]} />
      <StudioEnv variant={env} intensity={env === 'noir' ? 1.35 : 1.05} />
      <directionalLight position={[3, 6, 4]} intensity={env === 'noir' ? 0.7 : 1} />
      <Hall /><Sculpture /><Shards count={FILM.lite ? 40 : 90} /><Emblem />
      <RunwayVenue n={FILM.lite ? 40 : 110} />
      {!FILM.lite && walkers.map((w, i) => <Walker key={i} parts={w} offset={i * 5} lane={i % 2 ? 1.6 : -1.6} />)}
      {FILM.lite && <Walker parts={walkers[0]} offset={0} lane={0} />}
      <group ref={heroRef}><Figure parts={shown} explode={ex} showBody pose="static" /></group>
      <Artifacts />
      <Director keys={keys} inspect={inspect} />
      <OrbitControls makeDefault enabled={inspect} enableDamping dampingFactor={0.08} minDistance={0.8} maxDistance={14} />
    </>
  );
}
export { LOOKS };
