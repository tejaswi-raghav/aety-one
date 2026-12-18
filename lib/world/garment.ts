import { has } from './assets';

/** A garment is shown by its photograph when one exists in /public/garments/<id>/, otherwise by its construction study. Never the reverse, never mixed up. */
export type View = 'hero' | 'back' | 'detail';
export function shots(id: string) {
  const f = (k: View) => (has(`/garments/${id}/${k}.webp`) ? `/garments/${id}/${k}.webp` : undefined);
  return { hero: f('hero'), back: f('back'), detail: f('detail'), study: `/renders/${id}.png`, photographed: has(`/garments/${id}/hero.webp`) };
}
export const LABEL = {
  photo: 'AI-generated image of a concept garment. It has not been made.',
  study: 'Construction study on a mannequin. The garment has not been photographed or made.',
};
