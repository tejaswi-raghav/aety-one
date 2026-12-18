import type { Metadata } from 'next';
import '@fontsource/barlow-condensed/200.css';
import '@fontsource/barlow-condensed/300.css';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/ibm-plex-mono/400.css';
import '../../(anatomy)/a2.css';
import { EngineClient } from '@/components/a2/EngineClient';
import { LandingNav } from '../LandingNav';

export const metadata: Metadata = { title: 'The workbench: ÆTY ONE', description: 'Edit, save and export conceptual garment geometry. Visual meshes only.' };

export default async function Atelier({ searchParams }: { searchParams: Promise<{ look?: string }> }) {
  const { look } = await searchParams;
  return (
    <main id="main" className="at">
      <LandingNav />
      <header className="at-intro">
        <h1>The workbench.</h1>
        <p>The one place in the house where you make something yourself. Shape a concept garment as geometry, keep what you like, export it. It produces a visual mesh. It is not a sewing pattern, and it does not claim the result could be made.</p>
        <p className="fine"><a href="/laboratory">Back to the laboratory</a></p>
      </header>
      <div className="a2 at-tool"><EngineClient initialLook={look} /></div>
    </main>
  );
}
