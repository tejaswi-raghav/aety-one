'use client';

import { useEffect, useRef, useState } from 'react';

type Stage = 'now' | 'travel' | 'then';

export function Arrival() {
  const [stage, setStage] = useState<Stage>('now');
  const [year, setYear] = useState(2026);
  const reduce = useRef(false);
  const raf = useRef(0);
  useEffect(() => { reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches; return () => cancelAnimationFrame(raf.current); }, []);

  function arrive() { cancelAnimationFrame(raf.current); setYear(2100); setStage('then'); }
  function go() {
    if (stage !== 'now') return;
    if (reduce.current) return arrive();
    setStage('travel');
    const t0 = performance.now(); const D = 3400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / D);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setYear(Math.round(2026 + 74 * e));
      if (p < 1) raf.current = requestAnimationFrame(tick); else setStage('then');
    };
    raf.current = requestAnimationFrame(tick);
  }

  return (
    <main id="main" className={`arr arr-${stage}`}>
      <div className="arr-scene">
        <img className="arr-img" src="/flow/lp-hero-lilith.webp" alt="Lilith, close-cropped dark hair, in a black sculpted shell collar against a pale studio wall. AI-generated image of a fictional person." width={2200} height={1238} fetchPriority="high" />
        <div className="arr-caption">
          <p className="arr-name">Lilith</p>
          <p className="arr-links"><a href="/genesis">Meet the inhabitants</a><a href="/philosophy">What the house believes</a></p>
        </div>
      </div>
      <div className="arr-veil" aria-hidden="true" />
      <p className="arr-year" aria-hidden="true">{year}</p>
      <p className="sr" aria-live="polite">{stage === 'then' ? 'The year is 2100.' : ''}</p>
      <div className="arr-prompt">
        <p className="arr-lede">You are here.</p>
        <button className="arr-go" onClick={go}>Move forward</button>
        <button className="arr-skip" onClick={arrive}>Skip to 2100</button>
        <noscript><a className="arr-skip" href="/genesis">Enter the house</a></noscript>
      </div>
    </main>
  );
}
