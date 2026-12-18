import { lookById } from '@/lib/anatomy/looks';

/**
 * Until the six stages are photographed, each is shown as what it can honestly be: a diagram. Everything here is drawn in code or taken
 * from the project's own construction studies. None is a photograph, a real pattern or a measured fitting, and each says so.
 */
const dark = (id: string) => `/exhibit/${id}.webp`;
const line = (id: string) => `/exhibit/${id}-line.webp`;

function Study({ id, tone, ol = false, ghost = false }: { id: string; tone?: string; ol?: boolean; ghost?: boolean }) {
  return (
    <div className="lbp-study">
      {ghost && <span className="lbp-ghost" aria-hidden="true" style={{ backgroundImage: `url(${line(id)})` }} />}
      <img src={dark(id)} alt="" aria-hidden="true" style={tone ? { filter: tone } : undefined} width={720} height={900} loading="lazy" />
      {ol && <img className="lbp-ol" src={line(id)} alt="" aria-hidden="true" width={720} height={900} loading="lazy" />}
    </div>
  );
}

export function LabPlate({ stage }: { stage: string }) {
  if (stage === '01-sketch') return (
    <div className="lbp lbp-sketch" role="img" aria-label="Diagram of the sketch stage: an outline traced from a construction study, over construction guide lines.">
      <i className="lbp-guides" aria-hidden="true" />
      <div className="lbp-study"><img src={line('cathedral-mesh')} alt="" aria-hidden="true" width={720} height={900} loading="lazy" /></div>
      <p className="lbp-cap">Diagram. An outline traced from a construction study, on guide lines.</p>
    </div>
  );
  if (stage === '02-pattern') return (
    <div className="lbp lbp-pattern" role="img" aria-label="Diagram of the pattern stage: generic flat pattern pieces with grain lines and notches. Not a pattern for any garment.">
      <svg viewBox="0 0 640 400" aria-hidden="true">
        <g fill="none" stroke="#dfe3e7" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M70 70 Q112 48 154 70 L176 112 Q166 168 172 232 L48 232 Q56 168 46 112 Z" />
          <path d="M70 70 Q112 48 154 70 L176 112 Q166 168 172 232 L48 232 Q56 168 46 112 Z" transform="translate(110 150) scale(.92) translate(-110 -150)" strokeDasharray="4 5" opacity=".45" />
          <path d="M262 62 Q330 40 392 74 L408 288 Q332 304 254 288 Z" />
          <path d="M470 70 L548 70 L604 346 Q516 372 432 346 Z" />
        </g>
        <g stroke="#9fb4c8" strokeWidth="1.2" fill="none">
          <path d="M110 110 V200 M104 120 L110 108 L116 120 M104 190 L110 202 L116 190" />
          <path d="M330 110 V250 M324 120 L330 108 L336 120 M324 240 L330 252 L336 240" />
          <path d="M518 120 V300 M512 130 L518 118 L524 130 M512 290 L518 302 L524 290" />
          <path d="M176 112 l9 0 M172 232 l9 0 M408 288 l-9 0 M262 62 l0 -9 M548 70 l0 -9" />
        </g>
      </svg>
      <p className="lbp-cap">Diagram. Generic pieces with grain lines and notches. Not a pattern for any garment.</p>
    </div>
  );
  if (stage === '03-toile') return (
    <div className="lbp lbp-toile" role="img" aria-label="Diagram of the toile stage: a white construction study tinted like plain cloth.">
      <Study id="crane-coat" tone="sepia(.85) saturate(.55) brightness(1.15) contrast(.95)" />
      <p className="lbp-cap">Diagram. A white study, tinted like plain cloth, stands in for a toile.</p>
    </div>
  );
  if (stage === '04-material') return (
    <div className="lbp lbp-mat" role="img" aria-label="Illustration of six material qualities as swatches. Not photographs of samples.">
      {[['brushed', 'Brushed metal'], ['twill', 'Technical twill'], ['satin', 'Black satin'], ['organza', 'Organza'], ['chrome', 'Liquid chrome'], ['paper', 'Fine paper']].map(([k, n]) => <span key={k} className={`lbp-sw sw-${k}`}><b>{n}</b></span>)}
      <p className="lbp-cap">Illustrated qualities, drawn in code. Not photographs of samples.</p>
    </div>
  );
  if (stage === '05-construction') {
    const l = lookById('diagrid-set');
    return (
      <div className="lbp lbp-con" role="group" aria-label="Diagram of the construction stage: a study with its outline and notes from the concept.">
        <Study id="diagrid-set" ol ghost />
        {l && <dl className="lbp-notes"><div><dt>Structure</dt><dd>{l.structure[0]}</dd></div><div><dt>Seams</dt><dd>{l.seams[0]}</dd></div><div><dt>Closures</dt><dd>{l.closures[0]}</dd></div></dl>}
        <p className="lbp-cap">Diagram. A construction study with the concept&rsquo;s own notes.</p>
      </div>
    );
  }
  return (
    <div className="lbp lbp-fit" role="img" aria-label="Diagram of the fitting stage: a construction study with illustrative fitting guides at the shoulder, waist and hem. No measurements.">
      <Study id="liquid-sovereign" />
      <div className="lbp-rules" aria-hidden="true"><span style={{ top: '27%' }}>shoulder</span><span style={{ top: '49%' }}>waist</span><span style={{ top: '84%' }}>hem</span></div>
      <p className="lbp-cap">Diagram. Illustrative guides on a study. No measurements are implied.</p>
    </div>
  );
}
