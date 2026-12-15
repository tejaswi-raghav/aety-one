import type { Metadata } from 'next';
import { JewelleryClient } from '@/components/a2/JewelleryClient';
export const metadata: Metadata = { title: 'The Cabinet — sculptural jewellery — ÆTY ONE', description: 'Eight conceptual jewellery and carry objects, procedural 3D, not manufactured.' };
export default function Jewellery() { return <JewelleryClient />; }
