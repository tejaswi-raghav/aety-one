'use client';

import { useState } from 'react';

export type Stand = { id: string; name: string; kind: string; concept: string; materials: string; structure: string };

/**
 * A garment exhibition built from what exists: the construction studies (renders of a mannequin model) shown at gallery scale,
 * with an outline traced from each study. Nothing here is a photograph, a product or a tested material. The notes are the concept's own text.
 */
export function Exhibit({ title, lede, items, label }: { title: string; lede?: string; items: Stand[]; label: string }) {
  return (
    <section className="ex" aria-labelledby={`ex-${label}`}>
      <div className="ex-head">
        <h2 id={`ex-${label}`}>{title}</h2>
        {lede && <p>{lede}</p>}
      </div>
      <ul className="ex-rail" tabIndex={0} aria-label={`${title}: scroll sideways`}>
        {items.map((it) => <Piece key={it.id} it={it} />)}
      </ul>
      <p className="ex-fine">Construction studies: renders of a mannequin model, not photographs. The outline is traced from each study. These are concepts; none has been made.</p>
    </section>
  );
}

function Piece({ it }: { it: Stand }) {
  const [line, setLine] = useState(false);
  return (
    <li className="ex-stand">
      <div className={`ex-fig${line ? ' line' : ''}`}>
        <span className="ex-ghost" aria-hidden="true" style={{ backgroundImage: `url(/exhibit/${it.id}-line.webp)` }} />
        <img className="ex-img" src={`/exhibit/${it.id}.webp`} alt={`Construction study of ${it.name} on a mannequin. A concept, not a finished garment.`} width={720} height={900} />
        <img className="ex-ol" src={`/exhibit/${it.id}-line.webp`} alt="" aria-hidden="true" width={720} height={900} />
      </div>
      <div className="ex-meta">
        <a className="ex-name" href={`/gallery/${it.id}`}>{it.name}</a>
        <p className="ex-kind">{it.kind}</p>
        <p className="ex-concept">{it.concept}</p>
        <dl className="ex-notes"><div><dt>Material candidates</dt><dd>{it.materials}</dd></div><div><dt>Structure</dt><dd>{it.structure}</dd></div></dl>
        <button type="button" className="ex-tog" aria-pressed={line} onClick={() => setLine(!line)}>{line ? 'Show the study' : 'Show the outline'}</button>
      </div>
    </li>
  );
}
