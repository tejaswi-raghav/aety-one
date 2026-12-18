import type { Metadata } from 'next';
import { LandingNav } from './LandingNav';
import { Arrival } from './Arrival';
import { Section } from '@/components/world/Section';
import { envById } from '@/lib/world/environments';
import { firstOf } from '@/lib/world/assets';

export const metadata: Metadata = {
  title: 'ÆTY ONE: no permanent form',
  description: 'A fashion house imagined for the year 2100. Concept garments and fictional people, AI-generated.',
};

export default function Home() {
  return (
    <>
      <LandingNav blend />
      <Arrival room={firstOf('/world/room-lilith.webp')} hall={<Section env={envById('lilith')!} />} />
    </>
  );
}
