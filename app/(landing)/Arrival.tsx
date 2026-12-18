'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Three experiences, not a counter: the familiar page breaks apart (disorientation), an unfamiliar room takes its place (arrival),
 * and the room's light opens onto a person who looks back (recognition). Built from stills, optics and architecture.
 * It is not a film and does not pretend to be one. The visitor can skip at any moment; nothing waits on a loader.
 */
type Stage = 'now' | 'break' | 'hall' | 'meet';
const BANDS = 7;

export function Arrival({ room, hall }: { room?: string; hall: React.ReactNode }) {
  const [stage, setStage] = useState<Stage>('now');
  const timers = useRef<number[]>([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => () => clear(), []);
  function meet() { clear(); setStage('meet'); }
  function go() {
    if (stage !== 'now') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return meet();
    setStage('break');
    timers.current.push(window.setTimeout(() => setStage('hall'), 1250), window.setTimeout(() => setStage('meet'), 4700));
  }
  const page = (
    <div className="arr-page">
      <p className="arr-lede">You are here.</p>
      <p className="arr-big">Before this, clothing was something you bought.</p>
    </div>
  );
  return (
    <main id="main" className={`arr st-${stage}`}>
      <div className="arr-photo">
        <img src="/flow/lp-hero-lilith.webp" alt="Lilith, close-cropped dark hair, in a black sculpted shell collar against a pale studio wall, looking at the camera. AI-generated image of a fictional person." width={2200} height={1238} fetchPriority="high" />
      </div>
      <div className="arr-void" aria-hidden="true">{room ? <img src={room} alt="" /> : hall}</div>
      <div className="arr-light" aria-hidden="true" />
      <div className="arr-now" aria-hidden={stage !== 'now'}>
        {Array.from({ length: BANDS }, (_, i) => (
          <div key={i} className="arr-band" style={{ '--i': i, '--top': `${(100 / BANDS) * i}%`, '--bot': `${100 - (100 / BANDS) * (i + 1)}%` } as React.CSSProperties} aria-hidden={i > 0 ? 'true' : undefined}>{page}</div>
        ))}
      </div>
      <div className="arr-prompt">
        <button className="arr-go" onClick={go}>Move forward</button>
        <button className="arr-skip" onClick={meet}>Skip</button>
        <noscript><a className="arr-skip" href="/genesis">Enter the house</a></noscript>
      </div>
      <div className="arr-caption">
        <p className="arr-name">Lilith</p>
        <p className="arr-enter"><a href="/genesis">Come in</a></p>
        <p className="arr-links"><a href="/philosophy">What the house believes</a></p>
      </div>
      <p className="sr" aria-live="polite">{stage === 'meet' ? 'You have arrived. A person is looking at you.' : ''}</p>
    </main>
  );
}
