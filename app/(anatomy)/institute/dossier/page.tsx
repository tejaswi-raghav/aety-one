import type { Metadata } from 'next';
import { LOOKS, LEVELS, assess, bomOf, familyById } from '@/lib/anatomy/looks';

export const metadata: Metadata = { title: 'Manufacturing feasibility dossier — ÆTY ONE', description: 'Qualitative feasibility of all 24 ANATOMY 2100 looks, with deep-dives on three. Print-friendly.' };
const DEEP = ['costal-architecture', 'meniscus-dress', 'crevasse-coat'];

export default function Dossier() {
  return (
    <div className="a2-dos">
      <header className="a2-page-head">
        <p className="a2-mono">MANUFACTURING FEASIBILITY DOSSIER · ANATOMY 2100 · DRAFT 1</p>
        <h1>FEASIBILITY DOSSIER</h1>
        <p className="a2-lede">Nine factors, rated by judgement from the geometry and the material class: weight, flexibility, ventilation, skin contact, movement, durability, sharp edges, thermal comfort, manufacturing. OK / WATCH / RISK. There are no measurements behind any rating. L03 looks are digital-only and are not rated.</p>
        <p className="a2-warn">No look has been prototyped. Ratings are a to-do list for a prototype, not a result. Use the browser’s print command to make a PDF.</p>
      </header>
      <section aria-labelledby="ov"><h2 id="ov">OVERVIEW</h2>
        <div className="a2-scroll"><table className="a2-table dense"><thead><tr><th>LOOK</th><th>LEVEL</th>{assess(LOOKS[0]).map((r) => <th key={r.k}>{r.k.replace('THERMAL COMFORT', 'THERMAL').replace('MANUFACTURING', 'MAKING').replace('FLEXIBILITY', 'FLEX').replace('VENTILATION', 'AIR').replace('SKIN CONTACT', 'SKIN').replace('SHARP EDGES', 'EDGES').replace('DURABILITY', 'DURABLE')}</th>)}</tr></thead>
          <tbody>{LOOKS.map((l) => <tr key={l.id}><th scope="row"><a href={`/look/${l.id}`}>{l.code} {l.name}</a></th><td>{LEVELS[l.level].code}</td>{assess(l).map((r) => <td key={r.k} className={`r-${r.rating.replace('/', '')}`}>{r.rating}</td>)}</tr>)}</tbody></table></div>
      </section>
      {DEEP.map((id) => {
        const l = LOOKS.find((x) => x.id === id)!; const f = familyById(l.family); const rows = assess(l);
        return (
          <section key={id} className="a2-dos-deep" aria-labelledby={`d-${id}`}>
            <p className="a2-mono">DEEP DIVE · {l.code} · {f.name} · {LEVELS[l.level].code} {LEVELS[l.level].name}</p>
            <h2 id={`d-${id}`}>{l.name}</h2>
            <p>{l.concept}</p>
            <div className="a2-dos-cols">
              <div><h3>FACTORS</h3><table className="a2-table"><tbody>{rows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td className={`r-${r.rating}`}>{r.rating}</td><td>{r.note}</td></tr>)}</tbody></table></div>
              <div>
                <h3>CONSTRUCTION</h3><ul className="a2-list">{[...l.seams, ...l.closures, ...l.structure].map((x) => <li key={x}>{x}</li>)}</ul>
                <h3>BILL OF MATERIALS (SPEC TBD)</h3><ul className="a2-list">{bomOf(l).map((b) => <li key={b.item}><b>{b.item}:</b> {b.spec}</li>)}</ul>
                <h3>PROTOTYPE REQUIREMENTS</h3><ul className="a2-list">{l.prototype.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
