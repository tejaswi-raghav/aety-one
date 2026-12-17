'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildLook, DEFAULT_OV } from '@/lib/anatomy/builders';
import { lookById } from '@/lib/anatomy/looks';
import { Figure } from '../three/Figure';
import { StudioEnv, type EnvVariant } from '../three/Env';
import { FILM, clamp01, makeRig, sstep, type Key } from '../film/state';
import { CH_P, R, ang, facing, platPos, skyAt, wardrobe } from './dayData';

const buildFor = (id: string) => { const l = lookById(id)!; return buildLook(l.family, l.level, DEFAULT_OV); };
const rng = (a: number) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* camera: for each chapter, approach from the city centre and hold facing the platform */
function keys(): Key[] {
  const k: Key[] = [{ p: 0, pos: [0, 60, 4], target: [0, 0, 0], fov: 40 }, { p: 0.08, pos: [0, 24, 14], target: [0, 4, 0], fov: 40 }];
  CH_P.forEach((cp, i) => {
    const a = ang(i), c = platPos(i); const dx = Math.sin(a), dz = -Math.cos(a);
    const side = i === 5 ? 2.6 : 1.2;
    k.push({ p: cp - 0.07, pos: [dx * 2, 3.5, dz * 2], target: [c.x * 0.8, 1.4, c.z * 0.8], fov: 40 });
    k.push({ p: cp, pos: [c.x * 0.45 - dz * side, 1.55, c.z * 0.45 + dx * side], target: [c.x, 1.25, c.z], fov: 34 });
    k.push({ p: cp + 0.05, pos: [c.x * 0.5 + dz * side, 1.6, c.z * 0.5 - dx * side], target: [c.x, 1.25, c.z], fov: 32 });
  });
  const c5 = platPos(5); k.push({ p: 0.985, pos: [c5.x * 0.1, 6.5, c5.z * 0.1], target: [c5.x * 1.1, 0.6, c5.z * 1.1], fov: 42 }); k.push({ p: 1, pos: [c5.x * 0.05, 7.5, c5.z * 0.05], target: [c5.x * 1.1, 0.4, c5.z * 1.1], fov: 44 });
  return k.sort((x, y) => x.p - y.p).filter((x, i, arr) => i === 0 || x.p > arr[i - 1].p + 1e-4);
}

function City({ n }: { n: number }) {
  const a = useRef<THREE.InstancedMesh>(null!), b = useRef<THREE.InstancedMesh>(null!), win = useRef<THREE.InstancedMesh>(null!), g = useRef<THREE.Group>(null!);
  const data = useMemo(() => { const r = rng(2100); return Array.from({ length: n }, () => { const t = r() * Math.PI * 2, rad = 22 + r() * 60, h = 6 + Math.pow(r(), 2.4) * 50, w = 1.2 + r() * 3; return { x: Math.cos(t) * rad, z: Math.sin(t) * rad, h, w, r: r() * 3 }; }); }, [n]);
  const m = useMemo(() => new THREE.Object3D(), []);
  useFrame(() => {
    const p = FILM.sp; const grow = sstep(0.0, 0.1, p);
    data.forEach((d, i) => {
      const h = d.h * Math.max(0.02, grow); m.position.set(d.x, h / 2, d.z); m.rotation.set(0, d.r, 0); m.scale.set(d.w, h, d.w); m.updateMatrix(); a.current.setMatrixAt(i, m.matrix);
      m.position.set(d.x, h + 0.9 * grow, d.z); m.scale.set(d.w * 0.7, 1.8 * grow + 0.001, d.w * 0.7); m.updateMatrix(); b.current.setMatrixAt(i, m.matrix);
      m.position.set(d.x, h * 0.55, d.z); m.scale.set(d.w * 1.02, h * 0.04 + 0.001, d.w * 1.02); m.updateMatrix(); win.current.setMatrixAt(i, m.matrix);
    });
    a.current.instanceMatrix.needsUpdate = true; b.current.instanceMatrix.needsUpdate = true; win.current.instanceMatrix.needsUpdate = true;
    const night = sstep(0.62, 0.76, p); (win.current.material as THREE.MeshBasicMaterial).opacity = 0.3 + night * 0.7;
    g.current.visible = true;
  });
  return (
    <group ref={g}>
      <instancedMesh ref={a} args={[undefined, undefined, n]}><boxGeometry args={[1, 1, 1]} /><meshPhysicalMaterial color="#c9ced3" metalness={0.5} roughness={0.2} clearcoat={0.8} envMapIntensity={1.2} /></instancedMesh>
      <instancedMesh ref={b} args={[undefined, undefined, n]}><coneGeometry args={[0.6, 1, 4]} /><meshPhysicalMaterial color="#c5c9ce" metalness={1} roughness={0.08} /></instancedMesh>
      <instancedMesh ref={win} args={[undefined, undefined, n]}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color="#a6ddf2" transparent opacity={0.3} toneMapped={false} /></instancedMesh>
    </group>
  );
}

function Ground() {
  return (<>
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 0]}><circleGeometry args={[120, 64]} /><meshPhysicalMaterial color="#cfd5da" roughness={0.3} metalness={0.4} clearcoat={0.6} envMapIntensity={0.8} /></mesh>
    {[0, 1, 2, 3, 4, 5].map((k) => { const p = platPos(k); const y = facing(k); return (
      <group key={k} position={[p.x, 0, p.z]} rotation-y={y}>
        <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[3.2, 3.3, 0.12, 48]} /><meshPhysicalMaterial color="#eef1f3" metalness={0.6} roughness={0.15} clearcoat={1} envMapIntensity={1.1} /></mesh>
        <mesh position={[0, 0.125, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[3.0, 3.06, 64]} /><meshBasicMaterial color="#a6ddf2" toneMapped={false} /></mesh>
      </group>); })}
    {/* connecting avenues */}
    {[0, 1, 2, 3, 4, 5].map((k) => { const p = platPos(k); const L = R - 3.2; return <mesh key={k} position={[p.x / 2, 0.01, p.z / 2]} rotation={[-Math.PI / 2, 0, -Math.atan2(p.x, -p.z)]}><planeGeometry args={[1.6, L + 6]} /><meshBasicMaterial color="#9299a1" transparent opacity={0.25} /></mesh>; })}
  </>);
}

function Set({ k, children }: { k: number; children?: React.ReactNode }) { const p = platPos(k); return <group position={[p.x, 0.12, p.z]} rotation-y={facing(k)}>{children}</group>; }
const Stand = ({ id, x, z = 0, s = 1, pose = 'static' as 'static' | 'sway', ry = 0 }: { id: string; x: number; z?: number; s?: number; pose?: 'static' | 'sway'; ry?: number }) => {
  const parts = useMemo(() => buildFor(id), [id]);
  return <group position={[x, 0, z]} rotation-y={ry} scale={s}><Figure parts={parts} pose={pose} showBody /></group>;
};

function Frames({ ids }: { ids: string[] }) {
  const tex = useTexture(ids.map((i) => `/renders/${i}.png`)) as THREE.Texture[];
  return <>{tex.map((t, i) => { const a = lerpA(-1, 1, i / (tex.length - 1)); t.colorSpace = THREE.SRGBColorSpace; return (
    <group key={i} position={[Math.sin(a) * 3.1, 1.9, -Math.cos(a) * 3.1 + 0.3]} rotation-y={-a}>
      <mesh><planeGeometry args={[1.3, 1.3]} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>
      <mesh position={[0, 0, -0.02]}><boxGeometry args={[1.38, 1.38, 0.03]} /><meshStandardMaterial color="#080808" metalness={0.8} roughness={0.2} /></mesh>
    </group>); })}</>;
}
const lerpA = (a: number, b: number, t: number) => a + (b - a) * t;

function Chapters({ lite }: { lite: boolean }) {
  const grp = useRef<THREE.Group>(null!);
  return (
    <group ref={grp}>
      <Set k={0}>{/* balcony: railings */}
        {[-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].map((x) => <mesh key={x} position={[x, 0.7, 1.7]}><boxGeometry args={[0.04, 1.2, 0.04]} /><meshPhysicalMaterial color="#c5c9ce" metalness={1} roughness={0.1} /></mesh>)}
        <mesh position={[0, 1.3, 1.7]}><boxGeometry args={[5, 0.04, 0.06]} /><meshPhysicalMaterial color="#c5c9ce" metalness={1} roughness={0.1} /></mesh>
        <Stand id={wardrobe('adaem')} x={0} z={-0.4} pose="sway" /></Set>
      <Set k={1}>
        {[-2.3, -1.2, 0, 1.2, 2.3].map((x, i) => <mesh key={x} position={[x, 1.6, -2.4]}><boxGeometry args={[1, 3.2, 0.05]} /><meshPhysicalMaterial color="#cfe6f1" transparent opacity={0.28} roughness={0.05} metalness={0} clearcoat={1} /></mesh>)}
        {Array.from({ length: lite ? 6 : 12 }, (_, i) => <mesh key={i} position={[Math.sin(i * 1.9) * 2.5, 0.35 + (i % 3) * 0.18, -1.3 + Math.cos(i * 2.3) * 0.6]}><sphereGeometry args={[0.18 + (i % 3) * 0.06, 20, 14]} /><meshPhysicalMaterial color="#c5c9ce" metalness={1} roughness={0.12} /></mesh>)}
        <Stand id={wardrobe('evae')} x={-0.7} pose="sway" ry={0.25} /><Stand id={wardrobe('aebel')} x={0.8} pose="sway" ry={-0.25} /></Set>
      <Set k={2}>
        <Suspense fallback={null}><Frames ids={['costal-architecture', 'meniscus-dress', 'crane-coat', 'crevasse-coat', 'parametric-pallu']} /></Suspense>
        <Stand id={wardrobe('sophiae')} x={-0.7} pose="sway" ry={0.3} /><Stand id={wardrobe('kaein')} x={0.9} pose="sway" ry={-0.3} /></Set>
      <Set k={3}>
        <mesh position={[0, 0.3, -2.7]}><boxGeometry args={[4.6, 0.6, 0.5]} /><meshPhysicalMaterial color="#080808" metalness={0.9} roughness={0.12} clearcoat={1} /></mesh>
        {['rib-line-set', 'pleat-study-set', 'quicksilver-set', 'tessera-set'].map((id, i) => <Stand key={id} id={id} x={-2.1 + i * 1.4} z={-1.8} s={0.82} />)}
        <Stand id={wardrobe('aebel', 1)} x={0.3} z={0.4} pose="sway" /></Set>
      <Set k={4}>
        {[-2.4, -1.2, 0, 1.2, 2.4].map((x) => <mesh key={x} position={[x, 0.15, -1.9]}><boxGeometry args={[0.12, 0.2, 2.2]} /><meshBasicMaterial color="#a6ddf2" toneMapped={false} /></mesh>)}
        <Stand id={wardrobe('lucael')} x={-0.8} pose="sway" ry={0.4} /><Stand id={wardrobe('lilith')} x={0.9} pose="sway" ry={-0.4} /></Set>
      <Set k={5}>
        <mesh position={[0, 0.02, 3]}><boxGeometry args={[3.6, 0.04, 16]} /><meshPhysicalMaterial color="#12151a" metalness={0.8} roughness={0.12} clearcoat={1} /></mesh>
        {[-1.8, 1.8].map((x) => <mesh key={x} position={[x, 0.06, 3]}><boxGeometry args={[0.05, 0.03, 16]} /><meshBasicMaterial color="#a6ddf2" toneMapped={false} /></mesh>)}
      </Set>
    </group>
  );
}

function Walkers({ lite }: { lite: boolean }) {
  const ids = ['adaem', 'kaein', 'evae', 'lucael', 'aenoch', 'lilith'];
  const list = lite ? ids.filter((_, i) => i % 2 === 1) : ids;
  const p5 = platPos(5), f5 = facing(5);
  return <group position={[p5.x, 0.16, p5.z]} rotation-y={f5}>{list.map((id, i) => <Walk key={id} id={id} i={i} n={list.length} />)}</group>;
}
function Walk({ id, i, n }: { id: string; i: number; n: number }) {
  const parts = useMemo(() => buildFor(wardrobe(id)), [id]);
  const g = useRef<THREE.Group>(null!); const t = useRef(i * 2.6);
  useFrame((_, dt) => {
    const on = FILM.sp > 0.8; g.current.visible = on; if (!on) return;
    if (!FILM.paused) t.current += dt * 0.55;
    const u = ((t.current + 0) % 15) / 15; g.current.position.set(0, 0, 10.5 - u * 16);
    g.current.rotation.y = Math.PI;
  });
  return <group ref={g}><Figure parts={parts} pose="walk" /></group>;
}

function Director({ ks, inspect }: { ks: Key[]; inspect: boolean }) {
  const { camera, size } = useThree();
  const rig = useMemo(() => makeRig(ks), [ks]); const pos = useMemo(() => new THREE.Vector3(), []); const tgt = useMemo(() => new THREE.Vector3(), []);
  const portrait = size.width / size.height < 0.8;
  useFrame((_, dt) => {
    FILM.sp += (FILM.p - FILM.sp) * Math.min(1, dt * 5);
    const fov = rig(FILM.sp, pos, tgt);
    if (portrait) pos.sub(tgt).multiplyScalar(1.3).add(tgt);
    const cam = camera as THREE.PerspectiveCamera; cam.position.copy(pos); cam.fov = fov + (portrait ? 8 : 0); cam.updateProjectionMatrix(); cam.lookAt(tgt);
  });
  void inspect; return null;
}

export function DayScene({ lite, inspect }: { lite: boolean; inspect: boolean }) {
  const ks = useMemo(keys, []); const bg = useMemo(() => new THREE.Color(), []); const lc = useMemo(() => new THREE.Color(), []);
  const { scene } = useThree(); const sun = useRef<THREE.DirectionalLight>(null!); const amb = useRef<THREE.AmbientLight>(null!);
  const [env, setEnv] = useState<EnvVariant>('studio'); const er = useRef<EnvVariant>('studio');
  useFrame(() => {
    const p = FILM.sp; const inten = skyAt(p, bg, lc); scene.background = bg; if (scene.fog) (scene.fog as THREE.Fog).color.copy(bg);
    const night = sstep(0.62, 0.76, p); const sc = scene as THREE.Scene & { environmentIntensity: number }; sc.environmentIntensity = 1 - night * 0.95; if (scene.fog) { const f = scene.fog as THREE.Fog; f.near = 40 - night * 25; f.far = 130 - night * 60; }
    sun.current.color.copy(lc); sun.current.intensity = inten * (1.4 - night * 0.9); amb.current.intensity = 0.25 + inten * 0.25;
    const a = (p - 0.1) * 6.0; sun.current.position.set(Math.sin(a) * 30, 20, Math.cos(a) * 30);
    const e: EnvVariant = p > 0.84 ? 'noir' : p > 0.7 ? 'ice' : 'studio'; if (e !== er.current) { er.current = e; setEnv(e); }
  });
  return (<>
    <color attach="background" args={['#cfd3d7']} /><fog attach="fog" args={['#e9eef2', 40, 130]} />
    <StudioEnv variant={env} intensity={env === 'noir' ? 1.2 : 1} />
    <ambientLight ref={amb} /><directionalLight ref={sun} position={[10, 20, 10]} />
    <Ground /><City n={lite ? 90 : 220} /><Chapters lite={lite} /><Walkers lite={lite} />
    <Director ks={ks} inspect={inspect} />
  </>);
}
export { clamp01 };
