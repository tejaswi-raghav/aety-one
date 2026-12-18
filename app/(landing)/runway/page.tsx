import type { Metadata } from 'next';
import { LandingNav } from '../LandingNav';
import { Ceremony, type Walker } from './Ceremony';
import { envById } from '@/lib/world/environments';
import { has } from '@/lib/world/assets';

export const metadata: Metadata = { title: 'The ceremony: ÆTY ONE', description: 'A fictional show in a fictional place. Concept films, AI-generated.' };

const ORDER: [string, string, string][] = [
  ['adaem', 'Opens the show', 'adaem'], ['evae', 'Second', 'evae'], ['kaein', 'Third', 'kaein'], ['lucael', 'Fourth', 'lucael'], ['lilith', 'Closes the show', 'lilith'],
];

export default function Runway() {
  const walkers: Walker[] = ORDER.map(([id, role]) => ({ id, name: id.replace('ae', 'æ').toUpperCase(), role, room: envById(id)!.room, src: `/flow/clip-${id}.mp4`, poster: `/flow/poster-${id}.jpg`, bg: envById(id)!.bg }));
  // The existing hall plate is neon-lit science fiction and does not belong to this architecture. The ceremony opens on the first walker until a film of the real hall exists.
  const hall = has('/world/ceremony-hall.mp4') ? { src: '/world/ceremony-hall.mp4', poster: '/world/ceremony-hall.jpg' } : null;
  return (
    <>
      <style>{'html{background:#140d10}'}</style>
      <LandingNav blend />
      <Ceremony walkers={walkers} hall={hall} />
    </>
  );
}
