import type { Metadata } from 'next';
import { RunwayClient } from '@/components/a2/RunwayClient';

export const metadata: Metadata = { title: 'Construction studies: ÆTY ONE', description: 'Inspect the concept garments as 3D construction studies on a mannequin.' };
export default function Inspect() { return <RunwayClient />; }
