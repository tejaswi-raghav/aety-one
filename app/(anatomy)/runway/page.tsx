import type { Metadata } from 'next';
import { RunwayExperience } from '@/components/a2/RunwayExperience';

export const metadata: Metadata = { title: 'Runway of 2100 — ÆTY ONE', description: 'Watch the show, or inspect the creation in seven scales.' };
export default function Runway() { return <RunwayExperience />; }
