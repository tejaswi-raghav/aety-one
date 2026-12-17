import * as THREE from 'three';
import { CAST, castById } from '@/lib/genesis/cast';

export type Chapter = { t: string; name: string; line: string; cast: string[]; href: string; cta: string };
export const CHAPTERS: Chapter[] = [
  { t: '07:00', name: 'THE CITY AWAKENS', line: 'The shutters open on a city that has been awake for centuries.', cast: ['adaem'], href: '/genesis/adaem', cta: 'MEET ADÆM' },
  { t: '10:00', name: 'PRIVATE LIFE', line: 'In the glasshouse, a coat is tried on and the light changes it.', cast: ['evae', 'aebel'], href: '/genesis/evae', cta: 'MEET EVÆ AND ÆBEL' },
  { t: '14:00', name: 'CULTURE AND CREATIVITY', line: 'A gallery of notes, sketches and garments, and the people who argue about them.', cast: ['sophiae', 'kaein'], href: '/genesis/sophiae', cta: 'MEET SOPHIÆ AND KÆIN' },
  { t: '17:00', name: 'THE BOUTIQUE', line: 'Everyday essentials on the same rail as the experiments. Nothing is hidden.', cast: ['aebel'], href: '/boutique', cta: 'ENTER THE BOUTIQUE' },
  { t: '20:00', name: 'AFTER HOURS', line: 'Two old rivals, one quiet room, and a city lit from below.', cast: ['lucael', 'lilith'], href: '/genesis/lucael', cta: 'MEET LUCÆL' },
  { t: '00:00', name: 'THE RUNWAY', line: 'Six walk. The last one is the one nobody can define.', cast: ['adaem', 'kaein', 'evae', 'lucael', 'aenoch', 'lilith'], href: '/runway', cta: 'WALK THE RUNWAY' },
];
// progress at which each chapter is in full view
export const CH_P = [0.17, 0.32, 0.47, 0.62, 0.77, 0.92];
export const R = 13; // platform radius from city centre
export const ang = (k: number) => (k / 6) * Math.PI * 2;
export const platPos = (k: number) => new THREE.Vector3(Math.sin(ang(k)) * R, 0, -Math.cos(ang(k)) * R);
export const facing = (k: number) => { const p = platPos(k); return Math.atan2(-p.x, -p.z); };
export const wardrobe = (id: string, i = 0) => { const c = castById(id)!; return c.wardrobe[i % c.wardrobe.length]; };
export const NAMES = Object.fromEntries(CAST.map((c) => [c.id, c.name]));

export const SKY: [number, string, string, number][] = [ // p, bg, light colour, light intensity
  [0, '#cfd3d7', '#ffffff', 0.9], [0.1, '#e7edf2', '#ffe9d0', 1.0], [0.2, '#e9eef2', '#ffe3c4', 1.1], [0.32, '#f4f6f7', '#ffffff', 1.2], [0.47, '#eef1f3', '#ffffff', 1.2],
  [0.62, '#e9d6bd', '#ffc58a', 1.0], [0.77, '#1d2c42', '#9fb8ff', 0.6], [0.88, '#05070a', '#a6ddf2', 0.5], [1, '#05070a', '#a6ddf2', 0.5],
];
export function skyAt(p: number, bg: THREE.Color, lc: THREE.Color) {
  let i = 0; while (i < SKY.length - 2 && p > SKY[i + 1][0]) i++;
  const a = SKY[i], b = SKY[i + 1]; const t = Math.min(1, Math.max(0, (p - a[0]) / (b[0] - a[0])));
  bg.set(a[1]).lerp(new THREE.Color(b[1]), t); lc.set(a[2]).lerp(new THREE.Color(b[2]), t); return a[3] + (b[3] - a[3]) * t;
}
