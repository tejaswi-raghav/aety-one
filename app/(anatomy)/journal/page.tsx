import type { Metadata } from 'next';
import { FAMILIES, looksOf } from '@/lib/anatomy/looks';
import { AeMark } from '@/components/a2/Brand';

export const metadata: Metadata = { title: 'Journal — ÆTY ONE ANATOMY 2100', description: 'A fashion magazine you can enter: eight chapters, eight layouts, twenty-four conceptual looks.' };

export default function Journal() {
  return (
    <div className="a2-journal">
      <header className="a2-j-cover">
        <p className="a2-mono">ÆTY ONE · JOURNAL Nº 01 · TRANSMISSION FROM 2100</p>
        <h1>THE ARCHITECTURE OF <em>BEING</em></h1>
        <div className="a2-j-cover-row">
          <AeMark size={120} stroke={4} />
          <p>A body is structure, surface and light. This issue reads it in eight chapters, each its own layout, each with three looks at three levels of truth. Scroll, or jump to a chapter.</p>
          <nav aria-label="Chapters" className="a2-j-toc">{FAMILIES.map((f) => <a key={f.id} href={`#${f.id}`}><span>{f.no}</span>{f.name}</a>)}</nav>
        </div>
      </header>
      {FAMILIES.map((f, i) => {
        const ls = looksOf(f.id);
        return (
          <section id={f.id} key={f.id} className="a2-chap" data-layout={f.layout} style={{ ['--fam' as string]: f.accent, ['--ground' as string]: f.ground, ['--ink' as string]: f.ink }} aria-labelledby={`h-${f.id}`}>
            <div className="a2-chap-head">
              <span className="a2-chap-no">{f.no}</span>
              <h2 id={`h-${f.id}`}>{f.name}</h2>
              <p className="a2-chap-tag">{f.tagline}</p>
            </div>
            <div className="a2-chap-copy">
              <p>{f.brief}</p>
              <ul className="a2-kw">{f.keywords.map((k) => <li key={k} className="a2-mono">{k}</li>)}</ul>
              <p className="a2-mono">CHAPTER {i + 1} OF 8 · {ls.length} LOOKS</p>
            </div>
            <div className="a2-chap-looks">
              {ls.map((l, j) => (
                <a key={l.id} href={`/look/${l.id}`} className={`a2-chap-look k${j}`}>
                  <img src={`/renders/${l.id}${j === 1 ? '' : '-n'}.png`} alt={`Render still of ${l.name}, ${l.code}`} loading="lazy" width={600} height={600} />
                  <span className="a2-mono">{l.code} · {['L01', 'L02', 'L03'][l.level - 1]}</span>
                  <b>{l.name}</b>
                  <small>{l.concept}</small>
                </a>
              ))}
            </div>
          </section>
        );
      })}
      <footer className="a2-j-end"><p className="a2-mono">END OF ISSUE Nº 01 · ALL LOOKS ARE PROCEDURAL CONCEPT VISUALISATIONS</p><a className="a2-btn solid" href="/runway">WALK THE RUNWAY</a></footer>
    </div>
  );
}
