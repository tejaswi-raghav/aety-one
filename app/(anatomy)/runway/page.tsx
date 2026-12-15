import type { Metadata } from 'next';
import { RunwayClient } from '@/components/a2/RunwayClient';

export const metadata: Metadata = { title: 'Runway of 2100 — ÆTY ONE', description: 'A fictional city, a runway and seven scales of inspection, from civilisation to documented properties.' };
export default function Runway() { return <RunwayClient />; }
