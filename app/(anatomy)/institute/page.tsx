import type { Metadata } from 'next';
import { TECH, LOOKS } from '@/lib/anatomy/looks';
import lab from '@/lib/anatomy/lab.json';

export const metadata: Metadata = { title: 'Institute — ÆTY ONE', description: 'The technology register, brand architecture and LAB interface specifications. What is real, what is experimental, what is fiction.' };

const MODULES: [string, string, 'LIVE' | 'PLANNED', string?][] = [
  ['ÆTY ENGINE', 'Parametric garment editor', 'LIVE', '/atelier'], ['ÆTY MATERIALS', 'Candidate material archive', 'LIVE', '/materials'], ['ÆTY OBJECTS', 'Sculptural jewellery cabinet', 'LIVE', '/jewellery'],
  ['ÆTY ATELIER', 'Commission enquiries for L02 concepts', 'LIVE', '/boutique#commission'], ['ÆTY ESSENTIALS', 'DROP 01 range (existing shop)', 'LIVE', '/drop-01'], ['ÆTY INSTITUTE', 'This page and the dossier', 'LIVE', '/institute/dossier'],
  ['ÆTY FUTURES', 'The L03 speculative looks', 'LIVE', '/look/liquid-sovereign'],
  ['ÆTY SKIN', 'Textile and surface research', 'PLANNED'], ['ÆTY OPTICS', 'Eyewear beyond the one concept', 'PLANNED'], ['ÆTY MOTION', 'Movement studies', 'PLANNED'], ['ÆTY HABITAT', 'Spaces and objects', 'PLANNED'],
  ['ÆTY DIGITAL', 'Wearables for virtual worlds', 'PLANNED'], ['ÆTY CINEMA', 'Moving-image work', 'PLANNED'], ['ÆTY MUSEUM', 'A lasting archive', 'PLANNED'],
];

export default function Institute() {
  return (
    <div className="a2-inst">
      <header className="a2-page-head">
        <p className="a2-mono">ÆTY INSTITUTE · RECORD OF WHAT IS TRUE</p>
        <h1>INSTITUTE</h1>
        <p className="a2-lede">A fashion house that makes claims about the future has to say which claims are engineering and which are fiction. This is where that is written down.</p>
        <a className="a2-btn solid" href="/institute/dossier">OPEN THE FEASIBILITY DOSSIER ({LOOKS.length} LOOKS) →</a>
      </header>
      <section aria-labelledby="t1">
        <h2 id="t1">TECHNOLOGY REGISTER</h2>
        <p className="a2-mono">ESTABLISHED = in industrial use · EXPERIMENTAL = possible but unproven for this use · SPECULATIVE = fiction or an open research question</p>
        <div className="a2-scroll"><table className="a2-table">
          <thead><tr><th>ID</th><th>TECHNOLOGY</th><th>CLASS</th><th>WHAT IT IS</th><th>STATUS HERE</th><th>USED IN</th></tr></thead>
          <tbody>{TECH.map((t) => <tr key={t.id}><td>{t.id}</td><th scope="row">{t.name}</th><td><span className={`a2-cls ${t.cls}`}>{t.cls}</span></td><td>{t.what}</td><td>{t.status}</td><td>{t.used}</td></tr>)}</tbody>
        </table></div>
      </section>
      <section aria-labelledby="t2">
        <h2 id="t2">BRAND ARCHITECTURE</h2>
        <p>Modules are added only when there is something real behind them. Planned ones have no page, on purpose.</p>
        <ul className="a2-mods">{MODULES.map(([n, d, s, h]) => <li key={n} className={s}><b>{n}</b><span>{d}</span><span className="a2-mono">{s}</span>{h && <a href={h} aria-label={`Open ${n}`}>OPEN →</a>}</li>)}</ul>
      </section>
      <section aria-labelledby="t3">
        <h2 id="t3">LAB INTERFACES</h2>
        <p className="a2-warn">Specification only. No code in any other repository was read or changed. Nothing is connected.</p>
        <ul className="a2-list">{lab.principles.map((p) => <li key={p}>{p}</li>)}</ul>
        <div className="a2-lab">{lab.ventures.map((v) => (
          <article key={v.id}><h3>{v.name}</h3><p className="a2-note">{v.role}</p>
            <p className="a2-mono">ÆTY COULD PROVIDE</p><ul className="a2-list">{v.provides.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="a2-mono">OPEN QUESTIONS</p><ul className="a2-list">{v.open.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="a2-mono">FULL TEXT: docs/lab-interfaces/{v.id}.md IN THE REPOSITORY</p></article>
        ))}</div>
      </section>
    </div>
  );
}
