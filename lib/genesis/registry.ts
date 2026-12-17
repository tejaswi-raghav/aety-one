import { CAST } from './cast';
import { lookById } from '@/lib/anatomy/looks';

/**
 * Asset registry. Every campaign asset links to a character, garment, material, collection and its generation
 * metadata. Status is stated plainly. Procedural 3D stills are ours; the portraits and character films listed as EXISTS were AI-generated in Google Flow and are concept imagery of fictional people.
 */
export type AssetStatus = 'EXISTS' | 'SPEC ONLY' | 'NOT GENERATED';
export type Asset = {
  id: string; kind: string; title: string; character: string | null; garment: string | null; material: string | null; collection: string | null;
  status: AssetStatus; source: string; tool: string; licence: string; costUsd: number; file?: string; note: string;
};

const mat = (id: string) => { const l = lookById(id); return l ? l.materials[0] : null; };
const PORTRAITS = ['adaem', 'aebel', 'evae', 'kaein', 'lilith', 'lucael'];
const FILMS = ['adaem', 'evae', 'kaein', 'lilith', 'lucael'];
export const ASSETS: Asset[] = [
  ...CAST.flatMap((c): Asset[] => [
    { id: `sheet-${c.id}`, kind: 'Character reference sheet', title: `${c.name} · identity spec`, character: c.id, garment: null, material: null, collection: 'GENESIS / 2100', status: 'SPEC ONLY', source: 'Written design spec (this repo)', tool: 'none', licence: 'Original', costUsd: 0, file: `/genesis/${c.id}`, note: 'Face, proportions, hair, movement and wardrobe are written down. No image has been made from them.' },
    PORTRAITS.includes(c.id)
      ? { id: `portrait-${c.id}`, kind: 'Digital-human portrait', title: `${c.name} · reference portrait`, character: c.id, garment: null, material: null, collection: 'GENESIS / 2100', status: 'EXISTS', source: 'AI image generation, Google Flow', tool: 'Google Flow (Nano Banana 3)', licence: 'Generated for this project; fictional person. Terms of the tool apply.', costUsd: 0, file: `/flow/portrait-${c.id}.webp`, note: 'Matched to the written spec by eye, not verified for consistency. Not a real person.' }
      : { id: `portrait-${c.id}`, kind: 'Digital-human portrait', title: `${c.name} · reference portrait`, character: c.id, garment: null, material: null, collection: 'GENESIS / 2100', status: 'NOT GENERATED', source: 'Image generation (not run)', tool: 'Google Flow, credits reset 17 Jan', licence: 'To be confirmed per tool', costUsd: 0, note: 'Brief written in docs/BRAND-VOICE-AND-BRIEFS.md; waiting on generation credits.' },
    ...(FILMS.includes(c.id) ? [{ id: `film-${c.id}`, kind: 'Character film', title: `${c.name} · concept film`, character: c.id, garment: null, material: null, collection: 'GENESIS / 2100', status: 'EXISTS' as const, source: 'AI video generation, Google Flow', tool: 'Google Flow', licence: 'Generated for this project; fictional person. Terms of the tool apply.', costUsd: 0, file: `/flow/clip-${c.id}.mp4`, note: 'Prerecorded AI footage. Not a live simulation and not a cloth simulation.' }] : []),
    ...c.wardrobe.map((w): Asset => { const l = lookById(w)!; return { id: `look-${c.id}-${w}`, kind: 'Garment concept still', title: `${c.name} · ${l.name}`, character: c.id, garment: l.code, material: mat(w), collection: 'ANATOMY 2100', status: 'EXISTS', source: 'Procedural 3D model, browser render', tool: 'three.js (this repo)', licence: 'Original', costUsd: 0, file: `/renders/${w}.png`, note: 'A screenshot of the concept model on a neutral mannequin. It is not a photograph and not the character.' }; }),
  ]),
  { id: 'show-runway', kind: 'Runway film', title: 'GENESIS / 2100 fashion show', character: null, garment: null, material: null, collection: 'GENESIS / 2100', status: 'NOT GENERATED', source: 'Video generation or 3D cloth simulation (not run)', tool: 'TBD, needs approval', licence: 'TBD', costUsd: 0, note: 'The existing /runway page is a live 3D scene and is not a film.' },
  ...['The City Awakens (07:00)', 'Private Life (10:00)', 'Culture and Creativity (14:00)', 'The Boutique (17:00)', 'After Hours (20:00)', 'The Runway (00:00)'].map((t, i): Asset => ({ id: `env-${i + 1}`, kind: 'Lifestyle environment', title: t, character: null, garment: null, material: null, collection: 'GENESIS / 2100', status: 'NOT GENERATED', source: 'Environment art (not made)', tool: 'TBD', licence: 'TBD', costUsd: 0, note: 'Written as a scene in the cast file; not yet visualised.' })),
  { id: 'logo-animation', kind: 'Logo animation', title: 'Emblem animation', character: null, garment: null, material: null, collection: null, status: 'NOT GENERATED', source: 'Motion design', tool: 'TBD', licence: 'Original', costUsd: 0, note: 'The static emblem exists on /genesis; no animated metal version has been made.' },
  { id: 'soundscape', kind: 'Soundscape', title: 'City and runway sound', character: null, garment: null, material: null, collection: 'GENESIS / 2100', status: 'NOT GENERATED', source: 'Licensed or original audio', tool: 'TBD', licence: 'TBD', costUsd: 0, note: 'No audio has been made or licensed.' },
];
export const summary = () => ({ total: ASSETS.length, exists: ASSETS.filter((a) => a.status === 'EXISTS').length, spec: ASSETS.filter((a) => a.status === 'SPEC ONLY').length, none: ASSETS.filter((a) => a.status === 'NOT GENERATED').length });
