import type { Metadata } from 'next';
import { FAMILIES, LEVELS, looksOf } from '@/lib/anatomy/looks';
import { shots } from '@/lib/world/garment';
import { has } from '@/lib/world/assets';
import { Film } from '@/components/world/Film';
import { LandingNav } from '../LandingNav';

export const metadata: Metadata = { title: 'The gallery: ÆTY ONE', description: 'Twenty-seven concept garments in nine families. None has been made.' };

/** Each family gets its own colour of light. Decoration only; the garments are shown as the studies they are. */
const GLOW: Record<string, string> = { exoskeleton: '#3b5573', origami: '#8a7447', mercury: '#4a6279', cryogen: '#2b8aa8', monolith: '#7a6446', ananta: '#9a4f2c', lattice: '#2b7774', artifact: '#62508a', vanguard: '#8a2f40' };

export default function Gallery() {
  return (
    <main id="main" className="gl">
      <LandingNav film motion />
      <header className="gl-intro">
        <Film className="gl-film" src="/flow/plate-runway.mp4" poster="/flow/poster-runway.jpg" />
        <div className="gl-intro-in">
          <h1>Twenty-seven proposals.</h1>
          <p>Nine families. Every garment here is a concept: a drawing, a study, in time a photograph. None has been made.</p>
        </div>
        <p className="gl-filmcap">AI-generated concept film. Not a recording of a real place.</p>
      </header>
      {FAMILIES.map((f) => (
        <section key={f.id} className="gl-fam" style={{ '--g': f.ground, '--i': f.ink, '--a': f.accent, '--glow': GLOW[f.id] ?? '#3b5573' } as React.CSSProperties} aria-labelledby={`f-${f.id}`}>
          <div className="gl-head"><p className="gl-no">{f.no}</p><h2 id={`f-${f.id}`}>{f.name}</h2><p className="gl-tag">{f.tagline}</p><p className="gl-brief">{f.brief}</p></div>
          <ul className="gl-rail" tabIndex={0} aria-label={`${f.name}: scroll sideways`}>
            {looksOf(f.id).map((l) => { const s = shots(l.id); const crop = has(`/exhibit/${l.id}.webp`); return (
              <li key={l.id}>
                <a href={`/gallery/${l.id}`}>
                  <span className={`gl-fig${crop && !s.photographed ? ' study' : ''}`}>
                    {crop && !s.photographed && <span className="gl-ghost" aria-hidden="true" style={{ backgroundImage: `url(/exhibit/${l.id}-line.webp)` }} />}
                    <img src={s.photographed ? s.hero! : crop ? `/exhibit/${l.id}.webp` : s.study} alt={s.photographed ? `${l.name}, an AI-generated image of a concept garment` : `Construction study of ${l.name} on a mannequin`} loading="lazy" width={720} height={900} />
                  </span>
                  <span className="gl-n">{l.name.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())}</span>
                  <span className="gl-l">{LEVELS[l.level].name.toLowerCase()}{s.photographed ? '' : ' · study'}</span>
                </a>
              </li>); })}
          </ul>
        </section>
      ))}
      <footer className="gl-foot fine">Mannequin images are construction studies, not photographs of garments. Photographs replace them as they are made. All garments are fictional concepts; images are AI-generated.</footer>
    </main>
  );
}
