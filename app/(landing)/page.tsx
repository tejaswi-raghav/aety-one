import type { Metadata } from 'next';
import { LandingNav } from './LandingNav';
import { LandingRunway } from './LandingRunway';

export const metadata: Metadata = {
  title: 'ÆTY ONE: no permanent form',
  description: 'A fashion house imagined for the year 2100. The first collection, Genesis, and its eight figures.',
};

const LOOKS = [
  { id: 'kaein', name: 'Kæin', line: 'Work-wear, made monumental.', cls: 'a' },
  { id: 'evae', name: 'Evæ', line: 'Soft architecture.', cls: 'b' },
  { id: 'lucael', name: 'Lucæl', line: 'Light as material.', cls: 'c' },
  { id: 'adaem', name: 'Adæm', line: 'Structure first.', cls: 'd' },
  { id: 'aebel', name: 'Æbel', line: 'Made to be lived in.', cls: 'e' },
];
const EIGHT: [string, string][] = [['adaem', 'Adæm'], ['evae', 'Evæ'], ['lilith', 'Lilith'], ['lucael', 'Lucæl'], ['kaein', 'Kæin'], ['aebel', 'Æbel'], ['sophiae', 'Sophiæ'], ['aenoch', 'Ænoch']];

export default function Home() {
  return (
    <>
      <LandingNav />
      <main id="main">
        <section className="lp-hero" aria-label="Lilith, Genesis campaign">
          <img className="lp-hero-img" src="/flow/lp-hero-lilith.webp" alt="Lilith, close-cropped dark hair, in a black sculpted shell collar against a pale studio wall" width={2200} height={1238} fetchPriority="high" />
          <div className="lp-hero-text">
            <p className="lp-kicker">Genesis, 2100</p>
            <h1>Lilith</h1>
          </div>
        </section>

        <section className="lp-statement" aria-label="Statement">
          <p className="lp-big">No permanent form<i>.</i></p>
          <p className="lp-small">A house for people who will not hold one shape.</p>
        </section>

        <section className="lp-looks" aria-labelledby="looks">
          <header className="lp-looks-head">
            <h2 id="looks">Anatomy 2100</h2>
            <a className="lp-arrow" href="/journal">The collection</a>
          </header>
          <div className="lp-plates">
            {LOOKS.map((l) => (
              <a key={l.id} href={`/genesis/${l.id}`} className={`lp-plate ${l.cls}`}>
                <img src={`/flow/lp-${l.id}.webp`} alt={`${l.name}, studio portrait`} loading="lazy" width={1000} height={1250} />
                <span className="n">{l.name}</span><span className="l">{l.line}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="lp-genesis" aria-labelledby="gen">
          <img className="lp-lockup" src="/brand/emblem-white-alpha.webp" alt="ÆTY ONE, Genesis / 2100" width={1536} height={1024} loading="lazy" />
          <div className="lp-gen-text">
            <h2 id="gen">Genesis</h2>
            <p>The first collection. Eight figures open the house, each dressed against the idea that a person is one thing.</p>
            <p className="lp-names">{EIGHT.map(([id, n], i) => <span key={id}><a href={`/genesis/${id}`}>{n}</a>{i < 7 ? ', ' : '.'}</span>)}</p>
            <a className="lp-arrow" href="/genesis">Meet the eight</a>
          </div>
        </section>

        <LandingRunway />
      </main>

      <footer className="lp-foot">
        <p className="lp-foot-name">ÆTY ONE</p>
        <nav aria-label="Footer"><a href="/genesis">Genesis</a><a href="/journal">Collections</a><a href="/runway">Runway</a><a href="/boutique">Boutique</a><a href="/atelier">Atelier</a><a href="/institute">Institute</a></nav>
        <p className="lp-fine">Dubai. Every garment shown is a concept; none is manufactured or for sale. Images and films are AI-generated, and the people in them are fictional.</p>
      </footer>
    </>
  );
}
