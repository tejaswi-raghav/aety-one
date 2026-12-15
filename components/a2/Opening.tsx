'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildLook } from '@/lib/anatomy/builders';
import { Figure } from './three/Figure';
import { StudioEnv } from './three/Env';
import { Wordmark } from './Brand';
import { webglOk } from './three/LookCanvas';

export const INTRO_KEY = 'aety-intro-v2';

type S = { blob: number; ex: number; a: number; b: number; orbit: number; dist: number; lift: number; t: number };

function Blob({ s }: { s: React.MutableRefObject<S> }) {
  const mesh = useRef<THREE.Mesh>(null!);
  const geo = useMemo(() => { const g0 = new THREE.IcosahedronGeometry(0.62, 5); g0.deleteAttribute('normal'); g0.deleteAttribute('uv'); return mergeVertices(g0); }, []);
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array as Float32Array), [geo]);
  useFrame(() => {
    const t = s.current.t; const p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
      const n = Math.sin(x * 3.1 + t * 1.3) * Math.cos(y * 2.7 - t * 1.1) * 0.5 + Math.sin(z * 4.2 + t * 0.9 + x) * 0.5;
      const k = 1 + n * 0.22;
      p.setXYZ(i, x * k, y * k * 1.35 - 0.0, z * k);
    }
    p.needsUpdate = true; geo.computeVertexNormals();
    const sc = Math.max(0.0001, s.current.blob);
    mesh.current.scale.setScalar(sc); mesh.current.position.y = 0.95 + (1 - sc) * 0.2 + s.current.lift;
    mesh.current.visible = s.current.blob > 0.002;
  });
  return <mesh ref={mesh} geometry={geo}><meshPhysicalMaterial color="#d7dbe0" metalness={1} roughness={0.04} clearcoat={1} envMapIntensity={1.4} /></mesh>;
}

function Stage({ s }: { s: React.MutableRefObject<S> }) {
  const A = useMemo(() => buildLook('exoskeleton', 2), []);
  const B = useMemo(() => buildLook('origami', 2), []);
  const ga = useRef<THREE.Group>(null!); const gb = useRef<THREE.Group>(null!);
  const { camera } = useThree();
  const [ex, setEx] = useState(2); const exRef = useRef(2);
  useFrame((_, dt) => {
    const v = s.current;
    ga.current.scale.setScalar(Math.max(0.0001, v.a)); gb.current.scale.setScalar(Math.max(0.0001, v.b));
    ga.current.visible = v.a > 0.002; gb.current.visible = v.b > 0.002;
    if (Math.abs(exRef.current - v.ex) > 0.005) { exRef.current = v.ex; setEx(v.ex); }
    const ang = 0.5 + v.orbit * Math.PI * 2;
    camera.position.set(Math.sin(ang) * v.dist, 1.2 + Math.sin(v.orbit * Math.PI) * 0.25, Math.cos(ang) * v.dist);
    camera.lookAt(0, 0.9, 0); (camera as THREE.PerspectiveCamera).fov = 32; (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    void dt;
  });
  return (
    <>
      <color attach="background" args={['#080808']} />
      <StudioEnv variant="noir" intensity={1.25} />
      <directionalLight position={[3, 5, 3]} intensity={0.7} />
      <Blob s={s} />
      <group ref={ga}><Figure parts={A} explode={ex} showBody={false} reduced /></group>
      <group ref={gb}><Figure parts={B} explode={ex} showBody={false} reduced /></group>
    </>
  );
}

/** Cinematic opening, shown once. Skippable (button, Esc, Enter), pausable, never shown with reduced motion unless forced. */
export function Opening({ onDone }: { onDone: () => void }) {
  const s = useRef<S>({ blob: 0.001, ex: 2, a: 0, b: 0, orbit: 0, dist: 5.8, lift: 0, t: 0 });
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState(0);
  const [out, setOut] = useState(false);
  const finish = (remember = true) => {
    if (remember) { try { localStorage.setItem(INTRO_KEY, '1'); } catch { /* storage unavailable */ } }
    setOut(true); setTimeout(onDone, 700);
  };
  useEffect(() => {
    const v = s.current; const clock = { t: 0 };
    const t = gsap.timeline({ onComplete: () => setPhase(6) });
    tl.current = t;
    t.to(clock, { t: 20, duration: 20, ease: 'none', onUpdate: () => { v.t = clock.t; } }, 0);
    t.call(() => setPhase(1), [], 0.4);
    t.to(v, { blob: 1, duration: 2.6, ease: 'power2.out' }, 0.2);
    t.to(v, { dist: 5.2, duration: 4, ease: 'sine.inOut' }, 0);
    t.call(() => setPhase(2), [], 3.2);
    t.to(v, { blob: 0, duration: 1.6, ease: 'power3.in' }, 3.2);
    t.to(v, { a: 1, duration: 0.01 }, 3.6);
    t.to(v, { ex: 0, duration: 2.8, ease: 'power3.inOut' }, 3.7);
    t.call(() => setPhase(3), [], 6.6);
    t.to(v, { ex: 2, duration: 1.2, ease: 'power2.in' }, 6.8);
    t.to(v, { a: 0, duration: 0.01 }, 8.0);
    t.to(v, { b: 1, duration: 0.01 }, 8.0);
    t.to(v, { ex: 0, duration: 2.6, ease: 'power3.out' }, 8.0);
    t.to(v, { orbit: 1, dist: 5.4, duration: 6, ease: 'sine.inOut' }, 8.0);
    t.call(() => setPhase(4), [], 10.5);
    t.call(() => setPhase(5), [], 14.4);
    t.call(() => finish(), [], 19.5);
    return () => { t.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Enter') finish(); if (e.key === ' ') { e.preventDefault(); toggle(); } };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);
  const toggle = () => { const t = tl.current; if (!t) return; if (t.paused()) { t.play(); setPaused(false); } else { t.pause(); setPaused(true); } };
  const caption = ['', 'LIQUID METAL. A RENDERED VOLUME, NOT A MATERIAL.', 'A FRAME ASSEMBLES. EXOSKELETON, L02 CONCEPT.', 'THE FRAME COMES APART.', 'PANELS FOLD INTO A COAT. ORIGAMI, L02 CONCEPT.', 'ANATOMY 2100. EIGHT FAMILIES. TWENTY-FOUR LOOKS.', 'ENTER.'][phase];
  return (
    <div className={`a2-open${out ? ' out' : ''}`} role="dialog" aria-modal="true" aria-label="Opening sequence. Press Escape to skip.">
      <Canvas className="a2-open-canvas" dpr={[1, 1.5]} camera={{ position: [0, 1.2, 5.8], fov: 32 }} gl={{ antialias: true }} aria-hidden="true">
        <Suspense fallback={null}><Stage s={s} /></Suspense>
      </Canvas>
      <div className="a2-open-ui">
        <div className="a2-open-top">
          <span className="a2-mono" style={{ color: '#9299a1' }}>ÆTY ONE · TRANSMISSION</span>
          <span className="a2-open-btns">
            <button onClick={toggle} aria-pressed={paused}>{paused ? 'PLAY' : 'PAUSE'}</button>
            <button onClick={() => finish()}>SKIP ⏭</button>
          </span>
        </div>
        <p className="a2-open-cap" aria-live="polite">{caption}</p>
        {phase >= 4 && <div className="a2-open-flats" aria-hidden="true"><i /><i /><i /></div>}
        {phase >= 5 && (
          <div className="a2-open-title">
            <Wordmark size={56} style={{ color: '#f5f6f7' }} />
            <h1>ANATOMY 2100</h1>
            <button className="a2-btn solid inv" onClick={() => finish()}>ENTER</button>
          </div>
        )}
      </div>
    </div>
  );
}

export function useIntro() {
  const [state, setState] = useState<'idle' | 'play' | 'off'>('idle');
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).has('intro');
    let seen = false; try { seen = !!localStorage.getItem(INTRO_KEY); } catch { /* ignore */ }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ((forced || (!seen && !reduced)) && webglOk()) setState('play'); else setState('off');
  }, []);
  return [state, () => setState('off')] as const;
}
