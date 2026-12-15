import type { Metadata } from 'next';
import { MaterialsClient } from '@/components/a2/MaterialsClient';
export const metadata: Metadata = { title: 'Material archive — ÆTY ONE', description: 'Fourteen candidate materials with open questions and candidate test methods. No validated data.' };
export default function Materials() { return <MaterialsClient />; }
