'use client';

import { useEffect, useRef, useState } from 'react';
import { RunwayClient } from './RunwayClient';
import { usePrefersReducedMotion } from './LookStage';
import { FLOW, poster } from '@/lib/genesis/media';

const SHOW = [
  { k: 'runway', src: FLOW.plate('runway'), name: 'THE HYALINE CONCORD', note: 'The room before the first walker.' },
  { k: 'adaem', src: FLOW.clip('adaem'), name: 'ADÆM', note: 'The First Form opens the show.' },
  { k: 'evae', src: FLOW.clip('evae'), name: 'EVÆ', note: 'The First Creation.' },
  { k: 'kaein', src: FLOW.clip('kaein'), name: 'KÆIN', note: 'The Defiant.' },
  { k: 'lucael', src: FLOW.clip('lucael'), name: 'LUCÆL', note: 'The Fallen Light.' },
  { k: 'lilith', src: FLOW.clip('lilith'), name: 'LILITH', note: 'The Unbound Form closes the show.' },
];

function Show() {
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0); const [playing, setPlaying] = useState(true); const v = useRef<HTMLVideoElement>(null);
  const s = SHOW[i]; const auto = playing && !reduced;
  useEffect(() => { const el = v.current; if (!el) return; el.load(); if (auto) el.play().catch(() => {}); }, [i, auto]);
  const go = (n: number) => setI((n + SHOW.length) % SHOW.length);
  return (
    <section className="rs" aria-label="Watch the show">
      <video ref={v} key={s.k} src={s.src} poster={poster(s.k)} muted playsInline preload="auto" onEnded={() => { if (i < SHOW.length - 1) go(i + 1); else setPlaying(false); }} aria-label={`${s.name}: AI-generated concept film`} />
      <div className="rs-shade" />
      <p className="rs-cap a2-mono">AI-GENERATED CONCEPT FILM · FICTIONAL MODELS · NOT A CLOTH SIMULATION</p>
      <div className="rs-copy">
        <p className="a2-mono">{String(i + 1).padStart(2, '0')} / {String(SHOW.length).padStart(2, '0')}</p>
        <h1>{s.name}</h1><p className="rs-note">{s.note}</p>
        <div className="rs-ctl">
          <button className="a2-btn" onClick={() => go(i - 1)} aria-label="Previous">←</button>
          <button className="a2-btn solid" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>{auto ? 'PAUSE' : 'PLAY'}</button>
          <button className="a2-btn" onClick={() => go(i + 1)} aria-label="Next">→</button>
          {i > 0 && <a className="a2-btn" href={`/genesis/${s.k}`}>MEET {s.name} →</a>}
        </div>
        <ol className="rs-dots" aria-label="Show running order">{SHOW.map((x, n) => <li key={x.k}><button onClick={() => go(n)} aria-current={n === i ? 'step' : undefined} className={n === i ? 'on' : ''} aria-label={x.name} /></li>)}</ol>
      </div>
    </section>
  );
}

export function RunwayExperience() {
  const [mode, setMode] = useState<'show' | 'inspect'>('show');
  useEffect(() => { if (location.hash === '#inspect') setMode('inspect'); }, []);
  const pick = (m: 'show' | 'inspect') => { setMode(m); history.replaceState(null, '', m === 'inspect' ? '#inspect' : location.pathname); };
  return (
    <div className="rw-wrap">
      <div className="rw-tabs" role="tablist" aria-label="Runway mode">
        <button role="tab" aria-selected={mode === 'show'} onClick={() => pick('show')}>WATCH THE SHOW</button>
        <button role="tab" aria-selected={mode === 'inspect'} onClick={() => pick('inspect')}>INSPECT THE CREATION</button>
      </div>
      {mode === 'show' ? <Show /> : <RunwayClient />}
    </div>
  );
}
