'use client';

import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const vert = `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const frag = (top: string, mid: string, hor: string, band: string, bot: string) => `
varying vec3 vP;
void main(){
  float h = vP.y;
  vec3 top = vec3(${top}); vec3 mid = vec3(${mid}); vec3 hor = vec3(${hor}); vec3 band = vec3(${band}); vec3 bot = vec3(${bot});
  vec3 c = mix(hor, mid, smoothstep(0.0, 0.35, h));
  c = mix(c, top, smoothstep(0.35, 1.0, h));
  c = mix(c, band, smoothstep(0.0, -0.12, h));
  c = mix(c, bot, smoothstep(-0.12, -0.7, h));
  gl_FragColor = vec4(c, 1.0);
}`;
const hex = (h: string) => { const c = new THREE.Color(h); return `${c.r.toFixed(3)},${c.g.toFixed(3)},${c.b.toFixed(3)}`; };

export type EnvVariant = 'studio' | 'noir' | 'ice';
const DOME: Record<EnvVariant, [string, string, string, string, string]> = {
  studio: ['#bfe6f6', '#f5f6f7', '#ffffff', '#3a4045', '#aeb6bd'],
  ice: ['#8fd0ea', '#dff3fa', '#ffffff', '#30424b', '#9bb4c0'],
  noir: ['#0b0c0e', '#17191c', '#4b525a', '#050505', '#0a0a0a'],
};

export function StudioEnv({ variant = 'studio', intensity = 1 }: { variant?: EnvVariant; intensity?: number }) {
  const d = DOME[variant];
  const noir = variant === 'noir';
  return (
    <Environment resolution={256} frames={1} environmentIntensity={intensity}>
      <mesh scale={50}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial side={THREE.BackSide} vertexShader={vert} fragmentShader={frag(hex(d[0]), hex(d[1]), hex(d[2]), hex(d[3]), hex(d[4]))} toneMapped={false} />
      </mesh>
      <Lightformer form="rect" intensity={noir ? 3 : 2.2} color="#ffffff" position={[0, 7, 0]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
      <Lightformer form="rect" intensity={noir ? 14 : 5} color={variant === 'ice' ? '#d9f2fb' : '#ffffff'} position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[1.2, 8, 1]} />
      <Lightformer form="rect" intensity={noir ? 14 : 5} color="#ffffff" position={[6, 2, -1]} rotation-y={-Math.PI / 2} scale={[1.2, 8, 1]} />
      <Lightformer form="rect" intensity={noir ? 8 : 3} color="#a6ddf2" position={[0, 2.5, -7]} scale={[10, 1.6, 1]} />
      <Lightformer form="ring" intensity={noir ? 5 : 2} color="#ffffff" position={[0, 1.5, 6]} scale={3} />
    </Environment>
  );
}
