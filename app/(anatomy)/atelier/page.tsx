import type { Metadata } from 'next';
import { EngineClient } from '@/components/a2/EngineClient';

export const metadata: Metadata = { title: 'ÆTY Engine — parametric garment editor', description: 'Edit, save and export conceptual garment geometry. Visual meshes only.' };
export default async function Atelier({ searchParams }: { searchParams: Promise<{ look?: string }> }) {
  const { look } = await searchParams;
  return <EngineClient initialLook={look} />;
}
