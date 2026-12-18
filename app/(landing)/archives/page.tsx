import type { Metadata } from 'next';
import { ARCHIVE } from '@/lib/anatomy/archive';
import { has } from '@/lib/world/assets';
import { Film } from '@/components/world/Film';
import { LandingNav } from '../LandingNav';

export const metadata: Metadata = { title: 'The archives: ÆTY ONE', description: 'Seventy-four years of one garment, imagined. And the materials it would be made from.' };

/** The same person, five times. The years are fiction; each line is an idea, not a history. */
/** Atmosphere for each year, from the project's own concept footage. These are places, not photographs of the coat. */
const PLATE: Record<string, { still: string; film?: [string, string]; tone: string }> = {
  '2026': { still: '/flow/still-street.webp', tone: 'grayscale(.75) contrast(1.05) brightness(.95)' },
  '2045': { still: '/flow/still-turning.webp', tone: 'sepia(.55) saturate(.8) contrast(1.05)' },
  '2065': { still: '/flow/still-city.webp', tone: 'sepia(.3) saturate(.75) contrast(1.08) brightness(.9)' },
  '2085': { still: '/flow/still-glasshouse.webp', tone: 'saturate(.85) hue-rotate(-8deg) brightness(.92)' },
  '2100': { still: '/flow/still-runway.webp', film: ['/flow/plate-runway.mp4', '/flow/poster-runway.jpg'], tone: 'saturate(1) contrast(1.1)' },
};
const ERAS = [
  { y: '2026', bg: '#e8e4db', ink: '#191b19', t: 'The last ordinary wardrobe.', d: 'A grey wool coat and trousers. Clothing is chosen for how it looks in a photograph and discarded within a season.' },
  { y: '2045', bg: '#c8c1af', ink: '#262820', t: 'The collar rises.', d: 'Heat-set pleats hold their shape for years. Outerwear starts to be built rather than sewn, and the first repair studios open.' },
  { y: '2065', bg: '#5f5b4d', ink: '#f0ede4', t: 'Tailoring at the scale of buildings.', d: 'The coat is monumental and cantilevered. It is worn rarely, passed on, and altered by each owner.' },
  { y: '2085', bg: '#424e49', ink: '#e8ebe7', t: 'Layers you can see through.', d: 'Fluid, translucent layers over a fitted base. A garment is judged by what it lets light do.' },
  { y: '2100', bg: '#0e100f', ink: '#e8e4db', t: 'No permanent form.', d: 'A sculpted shell collar in matte black with a fine metallic edge. It is decided on the day and worn once as itself.' },
];

export default function Archives() {
  return (
    <main id="main" className="ar">
      <LandingNav blend motion />
      <header className="ar-intro"><h1>Seventy-four years of one coat.</h1><p>An exhibition in five rooms. The same fictional person in each, dressed for their year. The years are invented; so is every garment.</p></header>
      {ERAS.map((e, n) => { const src = `/archive/${e.y}.webp`; const ok = has(src); return (
        <section key={e.y} className={`ar-era${n % 2 ? ' flip' : ''}`} style={{ '--bg': e.bg, '--ink': e.ink } as React.CSSProperties} aria-labelledby={`y${e.y}`}>
          <h2 id={`y${e.y}`} className="ar-year">{e.y}</h2>
          <figure className="ar-plate">{ok ? <img src={src} alt={`A fictional person in ${e.y}: ${e.t} AI-generated image.`} loading="lazy" /> : (
            <div className="ar-atmo" style={{ filter: PLATE[e.y].tone }}>
              {PLATE[e.y].film ? <Film src={PLATE[e.y].film![0]} poster={PLATE[e.y].film![1]} /> : <img src={PLATE[e.y].still} alt={`Concept imagery for ${e.y}: an AI-generated place, not a photograph of the coat.`} loading="lazy" />}
            </div>)}
            {!ok && <figcaption>AI-generated concept imagery of the year. The coat itself is a drawing, not yet photographed.</figcaption>}
          </figure>
          <div className="ar-text"><p className="ar-t">{e.t}</p><p>{e.d}</p></div>
        </section>); })}
      <section id="materials" className="ar-mat" aria-labelledby="mat">
        <h2 id="mat">What it would be made from</h2>
        <p className="ar-matlede">Fourteen research candidates. Qualities are described, not measured: no supplier, datasheet or test result stands behind any line.</p>
        <ol>
          {ARCHIVE.map((m, i) => (
            <li key={m.id}>
              <span className="ar-i">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{m.name}</h3><p>{m.what}</p><p className="ar-q">{m.qualities.join(' · ')}</p><p className="ar-open"><b>Still unknown:</b> {m.open.join('; ')}</p></div>
              <span className="ar-cls">{m.cls === 'ESTABLISHED' ? 'established' : 'experimental'}</span>
            </li>))}
        </ol>
      </section>
      <p className="fine ar-foot">The archive is a fictional institution. Garments and people shown are AI-generated concepts; none has been made.</p>
    </main>
  );
}
