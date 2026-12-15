'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OC } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildLook, DEFAULT_OV, type Part } from '@/lib/anatomy/builders';
import { LOOKS, LEVELS, assess, familyById, lookById, type Look } from '@/lib/anatomy/looks';
import { MAT_LABEL } from '@/lib/anatomy/materials';
import { Figure, partCentre, partRadius } from './three/Figure';
import { StudioEnv } from './three/Env';
import { usePrefersReducedMotion } from './LookStage';
import { webglOk } from './three/LookCanvas';

type Stop = { id: string; name: string; kind: 'ARTISTIC' | 'CONCEPT GEOMETRY' | 'SCHEMATIC' | 'DOCUMENTED'; blurb: string; pos: [number, number, number]; target: [number, number, number]; fov: number; explode: number };
const FZ = -6; // featured figure z
const STOPS: Stop[] = [
  { id: 'civ', name: 'CIVILIZATION', kind: 'ARTISTIC', blurb: 'The Hyaline Concord: an invented city of crystalline spires around a runway. Fiction. It is lit and arranged for the clothes, and makes no claim about architecture or the future.', pos: [15, 9, 17], target: [0, 2.2, -2], fov: 40, explode: 0 },
  { id: 'run', name: 'RUNWAY', kind: 'ARTISTIC', blurb: 'Three looks walk in a loop. The walk is limb rotation with a hem-sway approximation. It is not a cloth simulation.', pos: [0.5, 1.5, 13], target: [0, 1.1, -1], fov: 34, explode: 0 },
  { id: 'sil', name: 'SILHOUETTE', kind: 'ARTISTIC', blurb: 'The selected look at rest on a neutral concept mannequin. The mannequin is not a body model and carries no size.', pos: [1.5, 1.3, -1.6], target: [0, 0.95, FZ], fov: 36, explode: 0 },
  { id: 'gar', name: 'GARMENT', kind: 'CONCEPT GEOMETRY', blurb: 'Procedural meshes. They show intent: volume, edge, fold. They are not production patterns.', pos: [0.9, 1.15, -3.3], target: [0, 1.0, FZ], fov: 30, explode: 0 },
  { id: 'con', name: 'CONSTRUCTION', kind: 'SCHEMATIC', blurb: 'The visual mesh pulled apart into its parts. These are mesh parts, not pattern pieces, and not how a maker would cut it.', pos: [2.4, 1.4, -2.2], target: [0, 1.0, FZ], fov: 38, explode: 1.1 },
  { id: 'tex', name: 'TEXTILE', kind: 'ARTISTIC', blurb: 'A close view of the lead part’s rendered surface. The weave and grain are procedural textures, not microscopy and not a measured fabric.', pos: [0, 1, 0], target: [0, 1, FZ], fov: 30, explode: 0 },
  { id: 'prop', name: 'PROPERTIES', kind: 'DOCUMENTED', blurb: 'What is on record. Materials are research candidates and nothing has been measured, so this panel lists what is open, not results.', pos: [1.9, 1.25, -2.4], target: [-0.35, 1.0, FZ], fov: 34, explode: 0 },
];

function mulberry(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function Spires({ lite }: { lite: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null!); const ref2 = useRef<THREE.InstancedMesh>(null!);
  const N = lite ? 48 : 120;
  useEffect(() => {
    const r = mulberry(2100); const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const e = new THREE.Euler();
    for (let i = 0; i < N; i++) {
      const ang = r() * Math.PI * 2; const rad = 16 + r() * 34; const h = 3 + Math.pow(r(), 2.2) * 26; const w = 0.7 + r() * 1.8;
      const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 2;
      e.set((r() - 0.5) * 0.12, r() * 3, (r() - 0.5) * 0.12); q.setFromEuler(e);
      m.compose(new THREE.Vector3(x, h * 0.35, z), q, new THREE.Vector3(w, h * 0.7, w)); ref.current.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(x, h * 0.7 + h * 0.15, z), q, new THREE.Vector3(w, h * 0.3, w)); ref2.current.setMatrixAt(i, m);
    }
    ref.current.instanceMatrix.needsUpdate = true; ref2.current.instanceMatrix.needsUpdate = true;
  }, [N]);
  const mat = <meshPhysicalMaterial color="#cfe6f1" metalness={0.75} roughness={0.12} clearcoat={1} flatShading envMapIntensity={1.3} />;
  return (<>
    <instancedMesh ref={ref} args={[undefined, undefined, N]}><cylinderGeometry args={[0.8, 1, 1, 6, 1]} />{mat}</instancedMesh>
    <instancedMesh ref={ref2} args={[undefined, undefined, N]}><coneGeometry args={[0.8, 1, 6, 1]} />{mat}</instancedMesh>
  </>);
}

function Venue({ lite }: { lite: boolean }) {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]}><circleGeometry args={[80, 64]} /><meshPhysicalMaterial color="#0d0f11" metalness={0.9} roughness={0.28} envMapIntensity={0.8} /></mesh>
      <mesh position={[0, 0.02, 3]}><boxGeometry args={[5.2, 0.04, 24]} /><meshPhysicalMaterial color="#1a1d20" metalness={0.8} roughness={0.12} clearcoat={1} envMapIntensity={1} /></mesh>
      {[-2.5, 2.5].map((x) => <mesh key={x} position={[x, 0.06, 3]}><boxGeometry args={[0.05, 0.03, 24]} /><meshBasicMaterial color="#a6ddf2" toneMapped={false} /></mesh>)}
      <mesh position={[0, 0.03, FZ - 0.5]}><cylinderGeometry args={[1.1, 1.1, 0.12, 48]} /><meshPhysicalMaterial color="#c5c9ce" metalness={1} roughness={0.08} clearcoat={1} /></mesh>
      <mesh position={[0, 8.5, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[11, 0.06, 8, 128]} /><meshBasicMaterial color="#a6ddf2" toneMapped={false} /></mesh>
      <mesh position={[0, 8.5, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[11, 0.35, 12, 128]} /><meshPhysicalMaterial color="#9299a1" metalness={1} roughness={0.1} transparent opacity={0.5} /></mesh>
      <Spires lite={lite} />
    </group>
  );
}

function Walker({ parts, offset, lane, reduced }: { parts: Part[]; offset: number; lane: number; reduced: boolean }) {
  const g = useRef<THREE.Group>(null!);
  const t = useRef(offset);
  useFrame((_, dt) => {
    if (!reduced) t.current += dt * 0.55;
    const u = (t.current % 14) / 14; g.current.position.set(lane, 0.04, FZ + 1.5 + u * 18);
  });
  return <group ref={g}><Figure parts={parts} pose={reduced ? 'static' : 'walk'} reduced={reduced} /></group>;
}

function Rig({ stop, tick, featured }: { stop: Stop; tick: number; featured: Part[] }) {
  const { camera, controls } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: OC | null };
  const anim = useRef<{ t: number; from: THREE.Vector3; fromT: THREE.Vector3; to: THREE.Vector3; toT: THREE.Vector3; f0: number; f1: number; dur: number } | null>(null);
  const first = useRef(true);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!controls) return;
    let pos = new THREE.Vector3(...stop.pos), tgt = new THREE.Vector3(...stop.target);
    if (stop.id === 'tex') {
      const p = featured.find((x) => x.primary) ?? featured[0];
      const c = partCentre(p).add(new THREE.Vector3(0, 0, FZ)); const r = Math.max(0.12, Math.min(partRadius(p), 0.6));
      tgt = c; pos = new THREE.Vector3(c.x + r * 0.9, c.y + r * 0.3, c.z + r * 2.4 + 0.2);
    }
    anim.current = { t: 0, from: camera.position.clone(), fromT: controls.target.clone(), to: pos, toT: tgt, f0: camera.fov, f1: stop.fov, dur: first.current || reduced ? 0.01 : 1.9 };
    first.current = false;
    const cancel = () => { anim.current = null; };
    controls.addEventListener('start', cancel);
    return () => controls.removeEventListener('start', cancel);
  }, [stop, tick, controls, camera, featured, reduced]);
  useFrame((_, dt) => {
    const a = anim.current; if (!a || !controls) return;
    a.t = Math.min(1, a.t + dt / a.dur); const e = a.t < 0.5 ? 4 * a.t ** 3 : 1 - (-2 * a.t + 2) ** 3 / 2;
    camera.position.lerpVectors(a.from, a.to, e); controls.target.lerpVectors(a.fromT, a.toT, e);
    camera.fov = a.f0 + (a.f1 - a.f0) * e; camera.updateProjectionMatrix(); controls.update();
    if (a.t >= 1) anim.current = null;
  });
  return null;
}

function Scene({ featured, walkers, stop, tick, lite, reduced }: { featured: Part[]; walkers: Part[][]; stop: Stop; tick: number; lite: boolean; reduced: boolean }) {
  const [ex, setEx] = useState(0);
  useEffect(() => { setEx(stop.explode); }, [stop]);
  return (
    <>
      <color attach="background" args={['#0a0b0c']} />
      <fog attach="fog" args={['#0a0b0c', 22, 70]} />
      <StudioEnv variant="noir" intensity={1.35} />
      <directionalLight position={[4, 8, 6]} intensity={0.8} />
      <spotLight position={[0, 9, FZ + 2]} angle={0.5} penumbra={0.8} intensity={60} color="#eaf6fb" />
      <Venue lite={lite} />
      <group position={[0, 0.09, FZ]}><Figure parts={featured} explode={ex} reduced={reduced} pose="static" bodyGhost={stop.id === 'con'} showBody /></group>
      {walkers.slice(0, lite ? 1 : 3).map((p, i) => <Walker key={i} parts={p} offset={i * 4.6} lane={i % 2 ? 1.5 : -1.5} reduced={reduced} />)}
      <Rig stop={stop} tick={tick} featured={featured} />
      <OrbitControls makeDefault enableDamping dampingFactor={0.08} minDistance={0.4} maxDistance={40} maxPolarAngle={Math.PI * 0.52} />
    </>
  );
}

const WALKER_IDS = ['crane-coat', 'cantilever-suit', 'parametric-pallu'];
const buildFor = (l: Look) => buildLook(l.family, l.level, DEFAULT_OV);

export function RunwayClient() {
  const reduced = usePrefersReducedMotion();
  const [gl, setGl] = useState<boolean | null>(null);
  const [lite, setLite] = useState(false);
  const [i, setI] = useState(0);
  const [lookId, setLookId] = useState('meniscus-dress');
  const [tick, setTick] = useState(0);
  useEffect(() => { setGl(webglOk()); if (window.matchMedia('(max-width: 700px)').matches) setLite(true); }, []);
  const look = lookById(lookId)!;
  const featured = useMemo(() => (gl ? buildFor(look) : []), [gl, look]);
  const walkers = useMemo(() => (gl ? WALKER_IDS.map((id) => buildFor(lookById(id)!)) : []), [gl]);
  const stop = STOPS[i];
  const go = (n: number) => { setI(Math.max(0, Math.min(STOPS.length - 1, n))); setTick((t) => t + 1); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.target as HTMLElement).closest('select,input,textarea')) return; if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });
  const rows = assess(look); const fam = familyById(look.family);
  return (
    <div className="a2-rw">
      <div className="a2-rw-canvas">
        {gl && <Canvas dpr={lite ? 1 : [1, 1.5]} camera={{ position: STOPS[0].pos, fov: STOPS[0].fov, near: 0.05, far: 200 }} gl={{ antialias: !lite, powerPreference: 'high-performance', preserveDrawingBuffer: true }} aria-label="Interactive 3D scene: the Hyaline Concord runway" role="img">
          <Suspense fallback={null}><Scene featured={featured} walkers={walkers} stop={stop} tick={tick} lite={lite} reduced={reduced} /></Suspense>
        </Canvas>}
        {gl === false && <div className="a2-rw-fallback"><p className="a2-note">WebGL is unavailable here. The runway is shown as a render still and the controls below still work as a text guide.</p><img src={`/renders/${look.id}-n.png`} alt={`Render still: ${look.name}`} /></div>}
        <div className="a2-rw-label a2-mono"><b className={`k-${stop.kind.replace(' ', '-')}`}>{stop.kind}</b> {String(i + 1).padStart(2, '0')}/07 · {stop.name}</div>
      </div>
      <aside className="a2-rw-panel" aria-label="Scale controls">
        <p className="a2-mono">HYALINE CONCORD · A FICTIONAL CITY · WEARING: {look.code} {look.name} ({LEVELS[look.level].code})</p>
        <h1>{stop.name}</h1>
        <p>{stop.blurb}</p>
        {stop.id === 'prop' && (
          <div className="a2-rw-props">
            <p className="a2-mono">CANDIDATE MATERIALS FOR THIS LOOK (UNVALIDATED)</p>
            <ul className="a2-list">{look.materials.map((m) => <li key={m}>{m}</li>)}</ul>
            <p className="a2-mono">RENDERED SURFACES IN THIS VIEW</p>
            <ul className="a2-list">{[...new Set(featured.map((p) => MAT_LABEL[p.mat.key]))].map((m) => <li key={m}>{m}</li>)}</ul>
            <p className="a2-mono">FEASIBILITY (QUALITATIVE, {fam.name})</p>
            <table className="a2-table"><tbody>{rows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{r.rating}</td></tr>)}</tbody></table>
            <p className="a2-warn">No measured weight, drape, strength, thermal or durability data exists for any item here.</p>
            <a className="a2-btn" href={`/look/${look.id}`}>FULL DOSSIER →</a>
          </div>
        )}
        <div className="a2-rw-steps" role="group" aria-label="Scale stops">
          {STOPS.map((s, n) => <button key={s.id} onClick={() => go(n)} aria-current={n === i ? 'step' : undefined} className={n === i ? 'on' : ''}><span>{String(n + 1).padStart(2, '0')}</span>{s.name}</button>)}
        </div>
        <div className="a2-ctl-row">
          <button className="a2-btn" onClick={() => go(i - 1)} disabled={i === 0}>← OUT</button>
          <button className="a2-btn solid" onClick={() => go(i + 1)} disabled={i === STOPS.length - 1}>IN →</button>
          <button className="a2-btn" onClick={() => setLite((l) => !l)} aria-pressed={lite}>LITE MODE {lite ? 'ON' : 'OFF'}</button>
        </div>
        <label>LOOK ON THE PLINTH
          <select value={lookId} onChange={(e) => { setLookId(e.target.value); setTick((t) => t + 1); }}>
            {LOOKS.map((l) => <option key={l.id} value={l.id}>{l.code} {l.name}</option>)}
          </select>
        </label>
        <p className="a2-mono">DRAG TO ORBIT · ← → KEYS CHANGE SCALE · {reduced ? 'REDUCED MOTION ON: WALKERS STILL' : 'WALKERS LOOP'}</p>
      </aside>
    </div>
  );
}
