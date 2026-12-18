import type { Metadata } from 'next';
import { FAMILIES, LEVELS, looksOf } from '@/lib/anatomy/looks';
import { shots } from '@/lib/world/garment';
import { LandingNav } from '../LandingNav';

export const metadata: Metadata = { title: 'The gallery: ÆTY ONE', description: 'Twenty-seven concept garments in nine families. None has been made.' };

export default function Gallery() {
  return (
    <main id="main" className="gl">
      <LandingNav />
      <header className="gl-intro">
        <h1>Twenty-seven proposals.</h1>
        <p>Nine families. Every garment here is a concept: a drawing, a study, in time a photograph. None has been made.</p>
      </header>
      {FAMILIES.map((f) => (
        <section key={f.id} className="gl-fam" style={{ '--g': f.ground, '--i': f.ink, '--a': f.accent } as React.CSSProperties} aria-labelledby={`f-${f.id}`}>
          <div className="gl-head"><p className="gl-no">{f.no}</p><h2 id={`f-${f.id}`}>{f.name}</h2><p className="gl-tag">{f.tagline}</p><p className="gl-brief">{f.brief}</p></div>
          <ul className="gl-rail">
            {looksOf(f.id).map((l) => { const s = shots(l.id); return (
              <li key={l.id}>
                <a href={`/gallery/${l.id}`}>
                  <img src={s.hero ?? s.study} alt={s.photographed ? `${l.name}, an AI-generated image of a concept garment` : `Construction study of ${l.name} on a mannequin`} loading="lazy" />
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
