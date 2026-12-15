'use client';

import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { bodyGeometry, HIP_X, HIP_Y, SHOULDER } from '@/lib/anatomy/body';
import { materialProps, type MatSpec } from '@/lib/anatomy/materials';
import type { Attach, Part } from '@/lib/anatomy/builders';

export type Pose = 'static' | 'walk' | 'sway';

const PIVOT: Record<Attach, [number, number, number]> = {
  root: [0, 0, 0], torso: [0, 0, 0], head: [0, 0, 0],
  legL: [HIP_X, HIP_Y, 0], legR: [-HIP_X, HIP_Y, 0],
  armL: [SHOULDER.x, SHOULDER.y, 0], armR: [-SHOULDER.x, SHOULDER.y, 0],
};
const ARM_Z = 0.12;

export function PMat({ spec, ghost }: { spec: MatSpec; ghost?: number }) {
  const props = useMemo(() => materialProps(spec.key, { tint: spec.tint, rough: spec.rough }), [spec.key, spec.tint, spec.rough]);
  return <meshPhysicalMaterial {...props} {...(ghost !== undefined ? { transparent: true, opacity: ghost, depthWrite: false } : {})} />;
}

function explodeVec(p: Part): THREE.Vector3 {
  if (p.float) return new THREE.Vector3();
  p.geo.computeBoundingBox();
  const c = p.geo.boundingBox!.getCenter(new THREE.Vector3());
  const pv = PIVOT[p.attach];
  const w = c.clone().add(new THREE.Vector3(...pv));
  const dir = new THREE.Vector3(w.x * 1.4, (w.y - 1.0) * 0.2 + p.layer * 0.015, w.z * 1.2 + p.layer * 0.2);
  if (Math.abs(w.x) < 0.04) dir.x += (p.layer % 2 ? 0.05 : -0.05);
  return dir;
}

type PartMeshProps = { part: Part; ex: RefObject<number>; pose: Pose; time: RefObject<number>; reduced: boolean; focus?: boolean; dim?: boolean; labels?: boolean; onPick?: (id: string) => void; showWire?: boolean };
function PartMesh({ part, ex, pose, time, reduced, dim, labels, onPick }: PartMeshProps) {
  const g = useRef<THREE.Group>(null!);
  const sw = useRef<THREE.Group>(null!);
  const vec = useMemo(() => explodeVec(part), [part]);
  const base = part.pos ?? [0, 0, 0];
  const pivotY = part.attach.startsWith('leg') || part.attach.startsWith('arm') ? 0 : 1.0;
  const centroid = useMemo(() => { part.geo.computeBoundingBox(); return part.geo.boundingBox!.getCenter(new THREE.Vector3()); }, [part]);
  useFrame(() => {
    const e = ex.current ?? 0;
    const t = time.current ?? 0;
    const fl = part.float && !reduced ? Math.sin(t * 0.8 + base[0] * 3) * 0.03 : 0;
    g.current.position.set(base[0] + vec.x * e, base[1] + vec.y * e + fl, base[2] + vec.z * e);
    if (part.float && !reduced) g.current.rotation.y = t * 0.25;
    if (sw.current) {
      const s = part.sway ?? 0;
      const k = pose === 'walk' && !reduced ? Math.sin(t * 2.6 + 1) * 0.05 * s : pose === 'sway' && !reduced ? Math.sin(t * 0.9) * 0.03 * s : 0;
      sw.current.rotation.z = k; sw.current.rotation.x = k * 0.6;
    }
  });
  return (
    <group ref={sw} position={[0, pivotY, 0]}>
      <group position={[0, -pivotY, 0]}>
        <group ref={g} rotation={part.rot ?? [0, 0, 0]}>
          <mesh geometry={part.geo} castShadow onClick={(ev) => { if (onPick) { ev.stopPropagation(); onPick(part.id); } }}>
            <PMat spec={part.mat} ghost={dim ? 0.12 : undefined} />
          </mesh>
          {labels && (
            <Html position={[centroid.x, centroid.y, centroid.z]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
              <span className="a2-pin"><i />{part.label}</span>
            </Html>
          )}
        </group>
      </group>
    </group>
  );
}

export type FigureProps = {
  parts: Part[]; pose?: Pose; explode?: number; showBody?: boolean; bodyGhost?: boolean; labels?: boolean; reduced?: boolean;
  speed?: number; stride?: number; dimExcept?: string | null; onPick?: (id: string) => void; manualPhase?: number | null; walkRef?: RefObject<THREE.Group | null>;
};

export function Figure({ parts, pose = 'static', explode = 0, showBody = true, bodyGhost = false, labels = false, reduced = false, speed = 1, stride, dimExcept = null, onPick, manualPhase = null }: FigureProps) {
  const B = useMemo(() => bodyGeometry(), []);
  const root = useRef<THREE.Group>(null!);
  const torso = useRef<THREE.Group>(null!);
  const head = useRef<THREE.Group>(null!);
  const legL = useRef<THREE.Group>(null!), legR = useRef<THREE.Group>(null!), armL = useRef<THREE.Group>(null!), armR = useRef<THREE.Group>(null!);
  const ex = useRef(0); const time = useRef(0);
  const hasLegs = useMemo(() => parts.some((p) => p.attach === 'legL' && p.id.startsWith('trouser') || p.id.startsWith('legging')), [parts]);
  const swing = stride ?? (hasLegs ? 0.34 : 0.1);
  useFrame((_, dt) => {
    ex.current += (explode - ex.current) * Math.min(1, dt * 4);
    time.current = manualPhase !== null ? manualPhase : time.current + dt * speed;
    const t = time.current;
    const ph = t * 2.6;
    const w = pose === 'walk' && !reduced || manualPhase !== null && pose === 'walk';
    const s = w ? Math.sin(ph) : 0;
    legL.current.rotation.x = s * swing; legR.current.rotation.x = -s * swing;
    armL.current.rotation.x = -s * 0.28; armR.current.rotation.x = s * 0.28;
    armL.current.rotation.z = ARM_Z; armR.current.rotation.z = -ARM_Z;
    torso.current.rotation.y = w ? s * 0.07 : pose === 'sway' && !reduced ? Math.sin(t * 0.7) * 0.05 : 0;
    head.current.rotation.y = w ? -s * 0.05 : pose === 'sway' && !reduced ? Math.sin(t * 0.5) * 0.12 : 0;
    root.current.position.y = w ? Math.abs(Math.cos(ph)) * 0.012 : 0;
  });
  const bodyMat = useMemo(() => materialProps('body'), []);
  const bm = (ghost: boolean) => <meshPhysicalMaterial {...bodyMat} {...(ghost ? { transparent: true, opacity: 0.16, depthWrite: false } : {})} />;
  const by = (a: Attach) => parts.filter((p) => p.attach === a);
  const render = (a: Attach) => by(a).map((p) => <PartMesh key={p.id} part={p} ex={ex} time={time} pose={pose} reduced={reduced} labels={labels} onPick={onPick} dim={dimExcept !== null && dimExcept !== p.id} />);
  const bodyOn = showBody;
  return (
    <group ref={root}>
      <group ref={torso}>
        {bodyOn && <mesh geometry={B.torso}>{bm(bodyGhost)}</mesh>}
        {bodyOn && [-1, 1].map((s) => <mesh key={s} geometry={B.shoulder} position={[s * SHOULDER.x, SHOULDER.y, 0]}>{bm(bodyGhost)}</mesh>)}
        {render('torso')}
      </group>
      {render('root')}
      <group ref={head}>
        {bodyOn && <mesh geometry={B.head} position={[0, 1.68, 0.002]}>{bm(bodyGhost)}</mesh>}
        {render('head')}
      </group>
      <group ref={legL} position={PIVOT.legL}>
        {bodyOn && <><mesh geometry={B.leg}>{bm(bodyGhost)}</mesh><mesh geometry={B.foot} position={[0, -0.82, 0.05]}>{bm(bodyGhost)}</mesh></>}
        {render('legL')}
      </group>
      <group ref={legR} position={PIVOT.legR}>
        {bodyOn && <><mesh geometry={B.leg}>{bm(bodyGhost)}</mesh><mesh geometry={B.foot} position={[0, -0.82, 0.05]}>{bm(bodyGhost)}</mesh></>}
        {render('legR')}
      </group>
      <group ref={armL} position={PIVOT.armL}>
        {bodyOn && <><mesh geometry={B.arm}>{bm(bodyGhost)}</mesh><mesh geometry={B.hand} position={[0, -0.66, 0]}>{bm(bodyGhost)}</mesh></>}
        {render('armL')}
      </group>
      <group ref={armR} position={PIVOT.armR}>
        {bodyOn && <><mesh geometry={B.arm}>{bm(bodyGhost)}</mesh><mesh geometry={B.hand} position={[0, -0.66, 0]}>{bm(bodyGhost)}</mesh></>}
        {render('armR')}
      </group>
    </group>
  );
}

/** World-space centroid of a part in the rest pose, for camera focus. */
export function partCentre(p: Part): THREE.Vector3 {
  p.geo.computeBoundingBox();
  const c = p.geo.boundingBox!.getCenter(new THREE.Vector3());
  const pv = PIVOT[p.attach];
  return c.add(new THREE.Vector3(...pv)).add(new THREE.Vector3(...(p.pos ?? [0, 0, 0])));
}
export function partRadius(p: Part) {
  p.geo.computeBoundingBox();
  return p.geo.boundingBox!.getSize(new THREE.Vector3()).length() / 2;
}
