import type { Metadata } from 'next';
import { FAMILIES, LEVELS, looksOf } from '@/lib/anatomy/looks';
import { HomeHero, HomeIntro } from '@/components/a2/HomeClient';

export const metadata: Metadata = { title: 'ÆTY ONE — ANATOMY 2100', description: 'A fashion house from 2100: eight families, twenty-four conceptual looks, a garment engine and an institute. Concepts only.' };

export default function Home() {
  return (
    <>
      <HomeIntro />
      <HomeHero />
      <section className="a2-index" aria-labelledby="idx">
        <h2 id="idx" className="a2-sec-title">COLLECTION INDEX <span className="a2-mono">8 FAMILIES / 24 LOOKS</span></h2>
        <ol className="a2-index-list">
          {FAMILIES.map((f) => (
            <li key={f.id} style={{ ['--fam' as string]: f.accent }}>
              <a className="a2-index-head" href={`/journal#${f.id}`}>
                <span className="a2-mono">{f.no}</span><span className="a2-index-name">{f.name}</span><span className="a2-index-tag">{f.tagline}</span>
              </a>
              <ul className="a2-index-looks">
                {looksOf(f.id).map((l) => (
                  <li key={l.id}><a href={`/look/${l.id}`}>
                    <img src={`/renders/${l.id}.png`} alt={`Render still: ${l.name}, ${l.code}`} loading="lazy" width={300} height={300} />
                    <span className="a2-mono">{l.code} · L0{l.level}</span><b>{l.name}</b>
                  </a></li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <section className="a2-levels" aria-labelledby="lv">
        <h2 id="lv" className="a2-sec-title">THREE LEVELS OF TRUTH</h2>
        <div className="a2-levels-grid">
          {([1, 2, 3] as const).map((n) => (
            <article key={n}><span className={`a2-tag l${n}`}>{LEVELS[n].code}</span><h3>{LEVELS[n].name}</h3><p>{LEVELS[n].blurb}</p><p className="a2-mono">STATUS: {LEVELS[n].status}</p></article>
          ))}
        </div>
        <p className="a2-warn">Every garment on this site is a procedural 3D concept. None has been manufactured. Materials are research candidates and no performance data is claimed. See the <a href="/institute"><u>technology register</u></a>.</p>
      </section>
      <section className="a2-doors" aria-label="Explore">
        {[['/runway', 'RUNWAY OF 2100', 'Walk the Hyaline Concord and inspect a garment from city scale down to textile.'], ['/atelier', 'ÆTY ENGINE', 'Edit a garment’s geometry, save it, export it. Visual mesh, not a pattern.'], ['/materials', 'MATERIAL ARCHIVE', 'Research candidates, honestly labelled, with the tests they would need.'], ['/boutique', 'BOUTIQUE', 'Register interest in a concept, or buy DROP 01 without any 3D.']].map(([h, t, d]) => (
          <a key={h} href={h}><span className="a2-mono">→</span><h3>{t}</h3><p>{d}</p></a>
        ))}
      </section>
    </>
  );
}
