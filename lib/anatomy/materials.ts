import * as THREE from 'three';

export type MatKey =
  | 'chrome' | 'brushed' | 'steel' | 'titanium' | 'frosted' | 'polymer' | 'ice' | 'irid' | 'paper'
  | 'concrete' | 'crystal' | 'reflective' | 'mesh' | 'charcoal' | 'beige' | 'taupe' | 'ink' | 'organza' | 'body';

export type MatSpec = { key: MatKey; tint?: string; rough?: number };

export const MAT_LABEL: Record<MatKey, string> = {
  chrome: 'Liquid chrome', brushed: 'Brushed aluminium', steel: 'Polished steel', titanium: 'Titanium', frosted: 'Frosted glass',
  polymer: 'Translucent polymer', ice: 'Ice crystal', irid: 'Iridescent textile', paper: 'Fine paper', concrete: 'Architectural concrete',
  crystal: 'Crystalline surface', reflective: 'Reflective fabric', mesh: 'Metallic mesh', charcoal: 'Charcoal technical twill',
  beige: 'Architectural beige wool', taupe: 'Taupe crepe', ink: 'Absolute black satin', organza: 'Organza', body: 'Mannequin',
};

const cache = new Map<string, THREE.Texture>();
function canvasTex(key: string, size: number, draw: (c: CanvasRenderingContext2D, s: number) => void, repeat: [number, number] = [1, 1]) {
  if (typeof document === 'undefined') return undefined;
  const hit = cache.get(key);
  if (hit) return hit;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const c = cv.getContext('2d')!;
  draw(c, size);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  cache.set(key, t);
  return t;
}

export const weaveBump = () => canvasTex('weave', 128, (c, s) => {
  c.fillStyle = '#808080'; c.fillRect(0, 0, s, s);
  const n = 16, w = s / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const over = (x + y) % 2 === 0;
    const g = c.createLinearGradient(x * w, y * w, over ? (x + 1) * w : x * w, over ? y * w : (y + 1) * w);
    g.addColorStop(0, over ? '#d8d8d8' : '#9a9a9a'); g.addColorStop(0.5, over ? '#ffffff' : '#c8c8c8'); g.addColorStop(1, over ? '#b0b0b0' : '#5a5a5a');
    c.fillStyle = g; c.fillRect(x * w + 1, y * w + 1, w - 2, w - 2);
  }
}, [28, 28]);

export const hexAlpha = () => canvasTex('hex', 128, (c, s) => {
  c.fillStyle = '#000'; c.fillRect(0, 0, s, s);
  c.strokeStyle = '#fff'; c.lineWidth = 6;
  const r = 16, h = r * Math.sqrt(3);
  for (let row = -1; row < s / h + 2; row++) for (let col = -1; col < s / (r * 1.5) + 2; col++) {
    const x = col * r * 1.5, y = row * h + (col % 2 ? h / 2 : 0);
    c.beginPath();
    for (let k = 0; k < 6; k++) { const a = (Math.PI / 3) * k; const px = x + r * Math.cos(a), py = y + r * Math.sin(a); k ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.closePath(); c.stroke();
  }
}, [10, 10]);

export const brushedBump = () => canvasTex('brushed', 256, (c, s) => {
  c.fillStyle = '#808080'; c.fillRect(0, 0, s, s);
  for (let i = 0; i < 1800; i++) {
    const g = 90 + Math.random() * 90; c.strokeStyle = `rgba(${g},${g},${g},0.35)`; c.lineWidth = Math.random() * 1.2;
    const y = Math.random() * s; c.beginPath(); c.moveTo(0, y); c.lineTo(s, y + (Math.random() - 0.5) * 2); c.stroke();
  }
}, [3, 3]);

export const grainBump = () => canvasTex('grain', 256, (c, s) => {
  const d = c.createImageData(s, s);
  for (let i = 0; i < d.data.length; i += 4) { const v = 110 + Math.random() * 60; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  c.putImageData(d, 0, 0);
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(0,0,0,${Math.random() * 0.25})`; c.beginPath(); c.arc(Math.random() * s, Math.random() * s, Math.random() * 4, 0, 7); c.fill(); }
}, [4, 4]);

export function materialProps(key: MatKey, o: { tint?: string; rough?: number } = {}): THREE.MeshPhysicalMaterialParameters & { side?: THREE.Side } {
  const col = (d: string) => o.tint ?? d;
  const rough = (d: number) => o.rough ?? d;
  switch (key) {
    case 'chrome': return { color: col('#f4f6f8'), metalness: 1, roughness: rough(0.05), envMapIntensity: 1.7 };
    case 'steel': return { color: col('#8a9198'), metalness: 1, roughness: rough(0.14), envMapIntensity: 1.5 };
    case 'titanium': return { color: col('#9ba2a9'), metalness: 1, roughness: rough(0.3), envMapIntensity: 1.3, bumpMap: brushedBump(), bumpScale: 0.3 };
    case 'brushed': return { color: col('#cfd4d8'), metalness: 1, roughness: rough(0.36), anisotropy: 0.85, envMapIntensity: 1.4, bumpMap: brushedBump(), bumpScale: 0.5 };
    case 'frosted': return { color: col('#eef3f6'), transmission: 0.6, roughness: rough(0.5), thickness: 0.4, ior: 1.45, side: THREE.DoubleSide };
    case 'polymer': return { color: col('#dcebf3'), transmission: 0.9, roughness: rough(0.18), thickness: 0.5, ior: 1.4, attenuationColor: new THREE.Color('#a6ddf2'), attenuationDistance: 1.2, side: THREE.DoubleSide };
    case 'ice': return { color: col('#c6ecf9'), transmission: 1, roughness: rough(0.05), thickness: 0.8, ior: 1.31, iridescence: 0.5, iridescenceIOR: 1.3, attenuationColor: new THREE.Color('#a6ddf2'), attenuationDistance: 0.8, side: THREE.DoubleSide };
    case 'crystal': return { color: col('#ffffff'), transmission: 0.98, roughness: rough(0.02), thickness: 1.1, ior: 1.5, dispersion: 0.7, envMapIntensity: 1.5 };
    case 'irid': return { color: col('#e9eff2'), metalness: 0.55, roughness: rough(0.24), iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [220, 720], bumpMap: weaveBump(), bumpScale: 0.25, envMapIntensity: 1.3, side: THREE.DoubleSide };
    case 'paper': return { color: col('#f5f6f7'), roughness: rough(0.9), sheen: 0.5, sheenColor: new THREE.Color('#ffffff'), side: THREE.DoubleSide };
    case 'concrete': return { color: col('#b9b4aa'), roughness: rough(0.95), bumpMap: grainBump(), bumpScale: 1.2 };
    case 'reflective': return { color: col('#d3d7da'), metalness: 0.75, roughness: rough(0.32), clearcoat: 1, clearcoatRoughness: 0.2, bumpMap: weaveBump(), bumpScale: 0.2, envMapIntensity: 1.5, side: THREE.DoubleSide };
    case 'mesh': return { color: col('#b8bec4'), metalness: 0.95, roughness: rough(0.34), alphaMap: hexAlpha(), alphaTest: 0.5, transparent: false, side: THREE.DoubleSide, envMapIntensity: 1.4 };
    case 'charcoal': return { color: col('#2a2c2e'), roughness: rough(0.78), sheen: 0.7, sheenColor: new THREE.Color('#666d75'), sheenRoughness: 0.5, bumpMap: weaveBump(), bumpScale: 0.35, side: THREE.DoubleSide };
    case 'beige': return { color: col('#ddd3c2'), roughness: rough(0.88), sheen: 0.6, sheenColor: new THREE.Color('#f5f6f7'), bumpMap: grainBump(), bumpScale: 0.25, side: THREE.DoubleSide };
    case 'taupe': return { color: col('#a99e8b'), roughness: rough(0.7), sheen: 0.6, sheenColor: new THREE.Color('#ddd3c2'), bumpMap: weaveBump(), bumpScale: 0.2, side: THREE.DoubleSide };
    case 'ink': return { color: col('#0a0a0a'), roughness: rough(0.32), clearcoat: 0.6, clearcoatRoughness: 0.25, sheen: 1, sheenColor: new THREE.Color('#666d75'), side: THREE.DoubleSide };
    case 'organza': return { color: col('#f5f6f7'), transmission: 0.75, roughness: rough(0.35), thickness: 0.05, sheen: 0.6, sheenColor: new THREE.Color('#a6ddf2'), side: THREE.DoubleSide };
    case 'body': return { color: '#e6e8ea', roughness: 0.5, clearcoat: 0.2, clearcoatRoughness: 0.4 };
  }
}

export const isTransmissive = (k: MatKey) => ['frosted', 'polymer', 'ice', 'crystal', 'organza'].includes(k);
