'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ARCHIVE } from '@/lib/anatomy/archive';
import { StudioEnv } from './three/Env';
import { PMat, webglOk } from './three/LookCanvas';
import { usePrefersReducedMotion } from './LookStage';

function Specimens({ sel, reduced }: { sel: number; reduced: boolean }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const { camera } = useThree();
  const tx = useRef(0);
  useFrame((_, dt) => {
    tx.current += (sel * 1.7 - tx.current) * Math.min(1, dt * (reduced ? 40 : 3.2));
    camera.position.x = tx.current; camera.lookAt(tx.current, 0, 0);
    refs.current.forEach((g, i) => { if (!g) return; const on = i === sel; g.rotation.y += reduced ? 0 : dt * (on ? 0.5 : 0.15); g.position.y = reduced ? 0 : Math.sin(performance.now() / 1200 + i) * 0.04; const s = on ? 1 : 0.62; g.scale.setScalar(g.scale.x + (s - g.scale.x) * Math.min(1, dt * 5)); });
  });
  return (<>
    <color attach="background" args={['#e9edf0']} />
    <StudioEnv variant="studio" />
    <directionalLight position={[2, 4, 3]} intensity={0.9} />
    {ARCHIVE.map((s, i) => (
      <group key={s.id} position={[i * 1.7, 0, 0]} ref={(el) => { refs.current[i] = el; }}>
        <mesh><sphereGeometry args={[0.55, 64, 48]} /><PMat spec={{ key: s.key, tint: s.tint }} /></mesh>
        <mesh position={[0, 0, 0]} rotation={[0.6, 0.4, 0]}><torusGeometry args={[0.78, 0.012, 8, 96]} /><meshBasicMaterial color="#9299A1" /></mesh>
      </group>
    ))}
  </>);
}

export function MaterialsClient() {
  const [sel, setSel] = useState(0); const [gl, setGl] = useState<boolean | null>(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => { setGl(webglOk()); }, []);
  const s = ARCHIVE[sel];
  return (
    <div className="a2-mat">
      <header className="a2-page-head">
        <p className="a2-mono">MATERIAL ARCHIVE · RESEARCH CANDIDATES · NO VALIDATED DATA</p>
        <h1>MATERIAL ARCHIVE</h1>
        <p className="a2-lede">Fourteen candidate materials. Each sphere shows how the site renders a surface. The text lists what is open and which tests would settle it. No supplier has been chosen and nothing has been measured.</p>
      </header>
      <div className="a2-mat-stage">
        <div className="a2-mat-canvas">
          {gl && <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.1, 3.6], fov: 32 }} gl={{ antialias: true, preserveDrawingBuffer: true }} aria-label={`Rendered specimen: ${s.name}`} role="img"><Suspense fallback={null}><Specimens sel={sel} reduced={reduced} /></Suspense></Canvas>}
          {gl === false && <p className="a2-note">WebGL is unavailable. The list below carries the same information.</p>}
          <div className="a2-badge"><b>RENDERED SURFACE</b> a procedural look, not a measurement of the real material</div>
        </div>
        <div className="a2-mat-detail">
          <p className="a2-mono">{String(sel + 1).padStart(2, '0')}/{ARCHIVE.length} · {s.cls} METHOD · USED IN {s.families}</p>
          <h2>{s.name}</h2>
          <p>{s.what}</p>
          <h3>QUALITATIVE NOTES</h3><ul className="a2-list">{s.qualities.map((q) => <li key={q}>{q}</li>)}</ul>
          <h3>OPEN QUESTIONS</h3><ul className="a2-list">{s.open.map((q) => <li key={q}>{q}</li>)}</ul>
          <h3>CANDIDATE TEST METHODS</h3><ul className="a2-list">{s.tests.map((q) => <li key={q}>{q}</li>)}</ul>
          <p className="a2-mono">TEST METHODS ARE NAMED SO A LAB CAN BE BRIEFED. WHICH APPLY, AND WHAT RESULTS WOULD PASS, IS FOR A TEXTILE LAB TO CONFIRM.</p>
          <p className="a2-mono">SUPPLIER: NOT CHOSEN · DATASHEET: NONE · TEST REPORT: NONE</p>
        </div>
      </div>
      <nav className="a2-mat-chips" aria-label="Specimens">{ARCHIVE.map((m, i) => <button key={m.id} className={i === sel ? 'on' : ''} aria-pressed={i === sel} onClick={() => setSel(i)}>{m.name}</button>)}</nav>
    </div>
  );
}
