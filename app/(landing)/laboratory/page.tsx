import type { Metadata } from 'next';
import { has } from '@/lib/world/assets';
import { LabPlate } from '@/components/world/LabPlate';
import { LandingNav } from '../LandingNav';

export const metadata: Metadata = { title: 'The laboratory: ÆTY ONE', description: 'How a garment that does not exist yet is imagined, cut and fitted.' };

const STAGES = [
  ['01-sketch', 'Sketch', 'A garment begins as a decision, drawn fast. Most are abandoned on the same day.'],
  ['02-pattern', 'Pattern', 'The drawing is flattened into shapes. Every curve here becomes a volume later, and the first mistakes appear.'],
  ['03-toile', 'Toile', 'The shapes are cut in plain cloth and pinned on a form. A toile is cheap, so it is allowed to be wrong.'],
  ['04-material', 'Material', 'A cloth is chosen for what it does to light and weight. Here the choices are candidates, not specifications.'],
  ['05-construction', 'Construction', 'Seams, closures and structure decide whether the idea can be worn. This is where a concept meets physics.'],
  ['06-fitting', 'Fitting', 'A body has the last word. The garment is adjusted until it moves with the person wearing it.'],
] as const;

export default function Laboratory() {
  return (
    <main id="main" className="lb">
      <LandingNav />
      <header className="lb-intro"><h1>Nothing here has been made.</h1><p>This is how it would be. Six stages, each with its own room, between a sketch and a person wearing the result.</p></header>
      <ol className="lb-stages">
        {STAGES.map(([f, n, d], i) => { const src = `/lab/${f}.webp`; const ok = has(src); return (
          <li key={f} className={`lb-s lb-v${i % 3}`}>
            <span className="lb-n" aria-hidden="true" data-n={String(i + 1).padStart(2, '0')} />
            <figure>{ok ? <img src={src} alt={`${n}: an AI-generated image of the stage`} loading="lazy" /> : <LabPlate stage={f} />}</figure>
            <div className="lb-t"><h2>{n}</h2><p>{d}</p></div>
          </li>); })}
      </ol>
      <section className="lb-tools" aria-label="Tools">
        <p className="lb-lede">Try it yourself.</p>
        <a href="/atelier"><b>The workbench</b><span>Shape a garment as geometry and export it. Meshes only, not patterns.</span></a>
        <a href="/runway/inspect"><b>Construction studies</b><span>Turn the concept garments around on a mannequin, at seven scales.</span></a>
        <a href="/archives#materials"><b>Material candidates</b><span>Fourteen cloths and metals, described qualitatively.</span></a>
      </section>
      <p className="fine lb-foot">The laboratory is a fictional institution. The workbench produces visual geometry only: it is not a sewing pattern and makes no claim that a garment could be manufactured.</p>
    </main>
  );
}
