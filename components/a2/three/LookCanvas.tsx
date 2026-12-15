'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OC } from 'three/examples/jsm/controls/OrbitControls.js';
import { Figure, partCentre, partRadius, type Pose } from './Figure';
import { StudioEnv, type EnvVariant } from './Env';
import { PMat } from './Figure';
import type { Part } from '@/lib/anatomy/builders';

export type ViewMode = 'EDITORIAL' | 'SCULPTURE' | 'ANATOMY' | 'MATERIAL' | 'MOTION' | 'PATTERN' | 'ATELIER';

export const BG: Record<EnvVariant, string> = { studio: '#e9edf0', ice: '#e4f1f7', noir: '#0a0b0c' };

type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number };
export const SHOTS: Record<string, Shot> = {
  EDITORIAL: { pos: [2.2, 1.3, 4.2], target: [0, 0.85, 0], fov: 30 },
  SCULPTURE: { pos: [1.3, 1.15, 3.6], target: [0, 0.88, 0], fov: 33 },
  ANATOMY: { pos: [2.6, 1.25, 4.4], target: [0, 0.95, 0], fov: 32 },
  MOTION: { pos: [1.1, 1.1, 5.0], target: [0, 0.88, 0], fov: 32 },
  ATELIER: { pos: [1.3, 1.15, 3.6], target: [0, 0.88, 0], fov: 33 },
  FULL: { pos: [0.4, 1.0, 4.4], target: [0, 0.9, 0], fov: 34 },
};

function Rig({ shot, tick }: { shot: Shot; tick: string }) {
  const { camera } = useThree();
  const ctl = useRef<OC>(null);
  const anim = useRef({ t: 1, from: new THREE.Vector3(), fromT: new THREE.Vector3(), to: new THREE.Vector3(), toT: new THREE.Vector3(), fromFov: 32, toFov: 32 });
  useEffect(() => {
    const c = ctl.current; if (!c) return;
    const a = anim.current;
    a.from.copy(camera.position); a.fromT.copy(c.target);
    a.to.set(...shot.pos); a.toT.set(...shot.target);
    a.fromFov = (camera as THREE.PerspectiveCamera).fov; a.toFov = shot.fov; a.t = 0;
    const stop = () => { a.t = 1; };
    c.addEventListener('start', stop);
    return () => c.removeEventListener('start', stop);
  }, [shot, tick, camera]);
  useFrame((_, dt) => {
    const c = ctl.current; if (!c) return;
    const a = anim.current;
    if (a.t < 1) {
      a.t = Math.min(1, a.t + dt / 1.4);
      const e = a.t * a.t * (3 - 2 * a.t);
      camera.position.lerpVectors(a.from, a.to, e); c.target.lerpVectors(a.fromT, a.toT, e);
      const cam = camera as THREE.PerspectiveCamera; cam.fov = a.fromFov + (a.toFov - a.fromFov) * e; cam.updateProjectionMatrix();
    }
    c.update();
  });
  return <OrbitControls ref={ctl as never} makeDefault enableDamping dampingFactor={0.08} minDistance={0.25} maxDistance={9} enablePan={false} />;
}

function Pedestal({ variant }: { variant: EnvVariant }) {
  return (
    <group>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <cylinderGeometry args={[1.15, 1.18, 0.04, 96]} />
        <meshPhysicalMaterial color={variant === 'noir' ? '#16181a' : '#f5f6f7'} roughness={variant === 'noir' ? 0.25 : 0.7} metalness={variant === 'noir' ? 0.8 : 0} clearcoat={0.4} />
      </mesh>
      <ContactShadows position={[0, 0.005, 0]} opacity={variant === 'noir' ? 0.8 : 0.45} scale={4.5} blur={2.6} far={2.2} resolution={512} />
    </group>
  );
}

export type SceneProps = {
  parts: Part[]; mode: ViewMode; explode: number; focusId: string | null; reduced: boolean; speed: number; playing: boolean; manualPhase: number | null;
  tick: string; env?: EnvVariant;
};

function Scene({ parts, mode, explode, focusId, reduced, speed, playing, manualPhase, tick, env }: SceneProps) {
  const variant: EnvVariant = env ?? (mode === 'EDITORIAL' ? 'noir' : 'studio');
  const focus = useMemo(() => parts.find((p) => p.id === focusId) ?? parts.find((p) => p.primary) ?? parts[0], [parts, focusId]);
  const shot: Shot = useMemo(() => {
    if (mode === 'MATERIAL' && focus) {
      const c = partCentre(focus); const r = Math.max(0.12, Math.min(partRadius(focus), 0.7));
      return { pos: [c.x + r * 0.9, c.y + r * 0.35, c.z + r * 2.2 + 0.25], target: [c.x, c.y, c.z], fov: 30 };
    }
    return SHOTS[mode] ?? SHOTS.SCULPTURE;
  }, [mode, focus]);
  const pose: Pose = mode === 'MOTION' ? 'walk' : mode === 'EDITORIAL' ? 'sway' : 'static';
  const ex = mode === 'ANATOMY' ? explode : 0;
  const showBody = true;
  const bg = BG[variant];
  return (
    <>
      <color attach="background" args={[bg]} />
      {variant === 'noir' ? <fog attach="fog" args={['#0a0b0c', 7, 16]} /> : null}
      <StudioEnv variant={variant} intensity={variant === 'noir' ? 1.1 : 1} />
      <directionalLight position={[3, 5, 3]} intensity={variant === 'noir' ? 0.6 : 0.9} />
      <Pedestal variant={variant} />
      <Figure parts={parts} pose={playing ? pose : 'static'} explode={ex} showBody={showBody} bodyGhost={mode === 'ANATOMY' || mode === 'SCULPTURE'} labels={mode === 'ANATOMY'} reduced={reduced} speed={speed} dimExcept={mode === 'MATERIAL' ? focus?.id ?? null : null} manualPhase={manualPhase} />
      <Rig shot={shot} tick={tick} />
      <AutoSpin on={!reduced && (mode === 'EDITORIAL' || mode === 'SCULPTURE' || mode === 'ATELIER')} />
    </>
  );
}

function AutoSpin({ on }: { on: boolean }) {
  const { controls } = useThree() as unknown as { controls: OC | null };
  useEffect(() => {
    if (!controls) return;
    controls.autoRotate = on; controls.autoRotateSpeed = 0.9;
    const stop = () => { controls.autoRotate = false; };
    controls.addEventListener('start', stop);
    return () => controls.removeEventListener('start', stop);
  }, [controls, on]);
  return null;
}

export function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

export default function LookCanvas(props: SceneProps & { dpr?: [number, number]; className?: string; label: string }) {
  return (
    <Canvas className={props.className} dpr={props.dpr ?? [1, 1.75]} shadows={false} camera={{ position: SHOTS.SCULPTURE.pos, fov: 33, near: 0.05, far: 60 }} gl={{ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true }} aria-label={props.label} role="img">
      <Suspense fallback={null}><Scene {...props} /></Suspense>
    </Canvas>
  );
}

export { PMat };
