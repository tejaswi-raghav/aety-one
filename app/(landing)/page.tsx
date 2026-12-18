import type { Metadata } from 'next';
import { LandingNav } from './LandingNav';
import { Arrival } from './Arrival';

export const metadata: Metadata = {
  title: 'ÆTY ONE: no permanent form',
  description: 'A fashion house imagined for the year 2100. Concept garments and fictional people, AI-generated.',
};

export default function Home() {
  return (
    <>
      <LandingNav film motion />
      <Arrival />
    </>
  );
}
