'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OC } from 'three/examples/jsm/controls/OrbitControls.js';
import { jewelCollection, type Jewel } from '@/lib/anatomy/builders';
import { Figure } from './three/Figure';
import { StudioEnv } from './three/Env';
import { webglOk } from './three/LookCanvas';
import { usePrefersReducedMotion } from './LookStage';

function Rig({ j, reduced }: { j: Jewel; reduced: boolean }) {
  const { camera, controls } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: OC | null };
  const a = useRef<{ t: number; p0: THREE.Vector3; t0: THREE.Vector3; p1: THREE.Vector3; t1: THREE.Vector3 } | null>(null);
  useEffect(() => {
    if (!controls) return;
    a.current = { t: reduced ? 1 : 0, p0: camera.position.clone(), t0: controls.target.clone(), p1: new THREE.Vector3(...j.camera), t1: new THREE.Vector3(...j.target) };
    const stop = () => { a.current = null; }; controls.addEventListener('start', stop); return () => controls.removeEventListener('start', stop);
  }, [j, controls, camera, reduced]);
  useFrame((_, dt) => {
    const s = a.current; if (!s || !controls) return; s.t = Math.min(1, s.t + dt / 1.4); const e = s.t * s.t * (3 - 2 * s.t);
    camera.position.lerpVectors(s.p0, s.p1, e); controls.target.lerpVectors(s.t0, s.t1, e); controls.update(); if (s.t >= 1) a.current = null;
  });
  return null;
}

export function JewelleryClient() {
  const [gl, setGl] = useState<boolean | null>(null); const [sel, setSel] = useState(0); const reduced = usePrefersReducedMotion();
  useEffect(() => { setGl(webglOk()); }, []);
  const jewels = useMemo(() => (gl ? jewelCollection() : []), [gl]);
  const j = jewels[sel];
  const names = ['Relic Optics', 'Orbital Ear Cuffs', 'Vertebra Collar', 'Helix Bracelet', 'Meniscus Rings', 'Crown of the Unknown', 'Architectural Link Belt', 'Modular Carry'];
  return (
    <div className="a2-jw">
      <header className="a2-page-head">
        <p className="a2-mono">ARTIFACT · SCULPTURAL JEWELLERY · EIGHT CONCEPTS · NOT MANUFACTURED</p>
        <h1>THE CABINET</h1>
        <p className="a2-lede">Objects that look recovered rather than designed. Shown on a ghost mannequin for scale and placement. Each is a procedural model.</p>
      </header>
      <div className="a2-jw-stage">
        <div className="a2-jw-canvas">
          {gl && j && <Canvas dpr={[1, 1.75]} camera={{ position: j.camera, fov: 30, near: 0.02, far: 40 }} gl={{ antialias: true, preserveDrawingBuffer: true }} aria-label={`3D model: ${j.name}`} role="img">
            <Suspense fallback={null}>
              <color attach="background" args={['#e4e8eb']} /><StudioEnv variant="studio" /><directionalLight position={[2, 4, 3]} intensity={1} />
              <Figure parts={j.parts} bodyGhost showBody reduced={reduced} pose="static" />
              <Rig j={j} reduced={reduced} /><OrbitControls makeDefault enableDamping minDistance={0.15} maxDistance={4} />
            </Suspense></Canvas>}
          {gl === false && <p className="a2-note">WebGL is unavailable. The list shows each piece and its note.</p>}
          <div className="a2-badge"><b>DIGITAL CONCEPT</b> drag to orbit · scroll to zoom</div>
        </div>
        <ol className="a2-jw-list">
          {names.map((n, i) => (
            <li key={n}><button className={i === sel ? 'on' : ''} aria-pressed={i === sel} onClick={() => setSel(i)}><span className="a2-mono">J{String(i + 1).padStart(2, '0')}</span><b>{n}</b>{jewels[i] && <small>{jewels[i].note}</small>}</button></li>
          ))}
        </ol>
      </div>
      <p className="a2-warn">Metal jewellery sits against skin. Any real version needs a nickel-release check (EN 1811), edge and point inspection, a weight test, and a clasp that opens under load. None of that has been done.</p>
    </div>
  );
}
