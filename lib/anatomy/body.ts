import * as THREE from 'three';
import { loft, type Section } from './geo';

/** Neutral, slender concept mannequin. Metres. Floor y=0, head top ~1.78. Not a body-scan or a sizing model. */
export const TORSO: Section[] = [
  { y: 0.8, rx: 0.16, rz: 0.108 },
  { y: 0.92, rx: 0.176, rz: 0.114 },
  { y: 1.02, rx: 0.152, rz: 0.104 },
  { y: 1.1, rx: 0.136, rz: 0.095 },
  { y: 1.22, rx: 0.15, rz: 0.104 },
  { y: 1.32, rx: 0.166, rz: 0.112 },
  { y: 1.405, rx: 0.19, rz: 0.092 },
  { y: 1.46, rx: 0.08, rz: 0.066 },
  { y: 1.52, rx: 0.052, rz: 0.052 },
  { y: 1.6, rx: 0.05, rz: 0.052 },
];

export const HIP_Y = 0.86;
export const HIP_X = 0.095;
export const SHOULDER = { x: 0.205, y: 1.415 };

/** Leg sections in hip-pivot local space (y descends from 0 to -0.80). */
export const LEG_LOCAL: Section[] = [
  { y: 0.0, rx: 0.098, rz: 0.095 },
  { y: -0.16, rx: 0.088, rz: 0.086 },
  { y: -0.3, rx: 0.068, rz: 0.07 },
  { y: -0.36, rx: 0.058, rz: 0.062 },
  { y: -0.46, rx: 0.058, rz: 0.064 },
  { y: -0.6, rx: 0.044, rz: 0.046 },
  { y: -0.76, rx: 0.033, rz: 0.036 },
  { y: -0.8, rx: 0.034, rz: 0.04 },
];

/** Arm sections in shoulder-pivot local space. */
export const ARM_LOCAL: Section[] = [
  { y: 0.04, rx: 0.05, rz: 0.05 },
  { y: -0.06, rx: 0.049, rz: 0.049 },
  { y: -0.18, rx: 0.043, rz: 0.043 },
  { y: -0.3, rx: 0.037, rz: 0.037 },
  { y: -0.42, rx: 0.036, rz: 0.036 },
  { y: -0.54, rx: 0.029, rz: 0.029 },
  { y: -0.6, rx: 0.026, rz: 0.026 },
];

function lerpAtY(secs: Section[], y: number) {
  const asc = secs[secs.length - 1].y > secs[0].y;
  const s = asc ? secs : [...secs].reverse();
  if (y <= s[0].y) return { rx: s[0].rx, rz: s[0].rz };
  for (let i = 0; i < s.length - 1; i++) {
    if (y <= s[i + 1].y) {
      const t = (y - s[i].y) / (s[i + 1].y - s[i].y);
      return { rx: s[i].rx + (s[i + 1].rx - s[i].rx) * t, rz: s[i].rz + (s[i + 1].rz - s[i].rz) * t };
    }
  }
  const l = s[s.length - 1];
  return { rx: l.rx, rz: l.rz };
}
export const torsoAt = (y: number) => lerpAtY(TORSO, y);
export const legAt = (yLocal: number) => lerpAtY(LEG_LOCAL, yLocal);
export const armAt = (yLocal: number) => lerpAtY(ARM_LOCAL, yLocal);

let cache: null | { torso: THREE.BufferGeometry; leg: THREE.BufferGeometry; arm: THREE.BufferGeometry; head: THREE.BufferGeometry; hand: THREE.BufferGeometry; foot: THREE.BufferGeometry; shoulder: THREE.BufferGeometry } = null;
export function bodyGeometry() {
  if (cache) return cache;
  const head = new THREE.SphereGeometry(1, 48, 32);
  head.scale(0.083, 0.108, 0.097);
  const hand = new THREE.SphereGeometry(1, 20, 14); hand.scale(0.024, 0.05, 0.016);
  const foot = new THREE.SphereGeometry(1, 24, 16); foot.scale(0.04, 0.034, 0.115);
  const shoulder = new THREE.SphereGeometry(1, 24, 18); shoulder.scale(0.056, 0.056, 0.056);
  cache = {
    torso: loft({ sections: TORSO, radial: 56, rows: 90, caps: 'both' }),
    leg: loft({ sections: LEG_LOCAL, radial: 40, rows: 60, caps: 'bottom' }),
    arm: loft({ sections: ARM_LOCAL, radial: 32, rows: 40 }),
    head, hand, foot, shoulder,
  };
  return cache;
}
