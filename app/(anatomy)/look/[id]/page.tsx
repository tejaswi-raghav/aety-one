import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOOKS, LEVELS, assess, bomOf, familyById, lookById } from '@/lib/anatomy/looks';
import { LookStage } from '@/components/a2/LookStage';
import { TechFlat } from '@/components/a2/TechFlat';

export function generateStaticParams() { return LOOKS.map((l) => ({ id: l.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; const l = lookById(id);
  return { title: l ? `${l.code} ${l.name} — ÆTY ONE ANATOMY 2100` : 'Look — ÆTY ONE' };
}

export default async function LookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const look = lookById(id); if (!look) notFound();
  const fam = familyById(look.family);
  const lvl = LEVELS[look.level];
  const rows = assess(look); const bom = bomOf(look);
  const i = LOOKS.indexOf(look); const prev = LOOKS[(i + 23) % 24]; const next = LOOKS[(i + 1) % 24];
  return (
    <article className="a2-look" data-layout={fam.layout} style={{ ['--fam' as string]: fam.accent, ['--ground' as string]: fam.ground }}>
      <header className="a2-look-head">
        <div className="a2-look-id"><span>{look.code}</span><span>{fam.no} / {fam.name}</span><span className={`a2-tag l${look.level}`}>{lvl.code} {lvl.name}</span></div>
        <h1>{look.name}</h1>
        <p className="a2-look-concept">{look.concept}</p>
        {look.note && <p className="a2-warn">{look.note}</p>}
      </header>
      <LookStage look={look} initialMode={look.level === 3 ? 'EDITORIAL' : 'SCULPTURE'} />
      <section className="a2-look-cols">
        <div className="a2-col">
          <h2>SILHOUETTE</h2>
          <dl className="a2-dl"><div><dt>FRONT</dt><dd>{look.silhouette.front}</dd></div><div><dt>BACK</dt><dd>{look.silhouette.back}</dd></div><div><dt>SIDE</dt><dd>{look.silhouette.side}</dd></div></dl>
          <h2>STYLING</h2><p>{look.styling}</p>
          <h2>MOVEMENT</h2><p>{look.motion}</p>
        </div>
        <div className="a2-col">
          <h2>MATERIAL RESEARCH CANDIDATES</h2>
          <ul className="a2-list">{look.materials.map((m) => <li key={m}>{m}</li>)}</ul>
          <p className="a2-mono">CANDIDATES ONLY. NO SUPPLIER OR PERFORMANCE DATA HAS BEEN VALIDATED. <a href="/materials">MATERIAL ARCHIVE →</a></p>
          <h2>COLOURWAYS</h2>
          <ul className="a2-colorways">{look.colorways.map((c) => <li key={c.name}><span>{c.swatches.map((s) => <i key={s} style={{ background: s }} />)}</span>{c.name}</li>)}</ul>
          <h2>CONSTRUCTION</h2>
          <dl className="a2-dl"><div><dt>SEAMS</dt><dd>{look.seams.join(' · ')}</dd></div><div><dt>CLOSURES</dt><dd>{look.closures.join(' · ')}</dd></div><div><dt>STRUCTURE</dt><dd>{look.structure.join(' · ')}</dd></div><div><dt>ACCESSORIES</dt><dd>{look.accessories.join(' · ')}</dd></div></dl>
        </div>
      </section>
      <section className="a2-flatwrap"><h2>TECHNICAL FLAT</h2><TechFlat look={look} accent={fam.accent} /></section>
      <section className="a2-look-cols">
        <div className="a2-col wide">
          <h2>MANUFACTURING FEASIBILITY — {lvl.status}</h2>
          <p className="a2-mono">QUALITATIVE DESK ASSESSMENT BEFORE ANY PROTOTYPE. NOT A TEST RESULT.</p>
          <table className="a2-table"><thead><tr><th>FACTOR</th><th>RATING</th><th>NOTE</th></tr></thead><tbody>{rows.map((r) => <tr key={r.k}><td>{r.k}</td><td><span className={`a2-r ${r.rating.replace('/', '')}`}>{r.rating}</span></td><td>{r.note}</td></tr>)}</tbody></table>
        </div>
        <div className="a2-col">
          <h2>PRELIMINARY BILL OF MATERIALS</h2>
          {bom.length ? <table className="a2-table"><tbody>{bom.map((b) => <tr key={b.item}><td>{b.item}</td><td>{b.spec}</td></tr>)}</tbody></table> : <p>None. This look is digital-only.</p>}
          <p className="a2-mono">QUANTITIES AND SUPPLIERS ARE UNSET UNTIL A PATTERN EXISTS.</p>
          <h2>PROTOTYPE REQUIREMENTS</h2>
          <ul className="a2-list">{look.prototype.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </section>
      <nav className="a2-look-nav" aria-label="Look navigation">
        <a href={`/look/${prev.id}`}>← {prev.code} {prev.name}</a>
        <a href={`/atelier?look=${look.id}`}>OPEN IN ENGINE</a>
        {look.level < 3 && <a href={`/boutique?look=${look.id}#interest`}>REGISTER INTEREST</a>}
        <a href={`/look/${next.id}`}>{next.code} {next.name} →</a>
      </nav>
    </article>
  );
}
