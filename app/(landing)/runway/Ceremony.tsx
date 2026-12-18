'use client';

import { useEffect, useRef, useState } from 'react';

export type Walker = { id: string; name: string; role: string; room: string; src: string; poster: string; bg: string };

/**
 * The ceremony is a screening room: one wide film, a running order, and the person who is walking. 
 * Footage is AI-generated concept film of fictional people. It is not a recording of a live event and not a cloth simulation.
 */
export function Ceremony({ walkers, hall }: { walkers: Walker[]; hall: { src: string; poster: string } | null }) {
  const [i, setI] = useState(hall ? -1 : 0); // -1 is the empty hall before the first walker, when a film of it exists
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => { setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  const w = i >= 0 ? walkers[i] : null;
  const src = w ? w.src : hall?.src; const poster = w ? w.poster : hall?.poster;
  const auto = playing && !reduced;
  useEffect(() => { const el = v.current; if (!el) return; el.load(); if (auto) el.play().catch(() => {}); }, [src, auto]);
  const go = (n: number) => setI(Math.max(hall ? -1 : 0, Math.min(walkers.length - 1, n)));
  const end = () => { if (i < walkers.length - 1) go(i + 1); else setPlaying(false); };
  return (
    <main id="main" className="cer">
      <div className="cer-room" aria-hidden="true" />
      <figure className="cer-screen">
        <video ref={v} key={src} src={src} poster={poster} muted playsInline preload="auto" onEnded={end}
          aria-label={w ? `${w.name} walking, AI-generated concept film` : 'The empty hall before the show, AI-generated concept film'} />
        <figcaption>AI-generated concept film of fictional people. Not a live event.</figcaption>
      </figure>
      <div className="cer-now">
        <p className="cer-role">{w ? w.role : 'Before the first walker'}</p>
        <h1 className="cer-name">{w ? w.name : 'The ceremony'}</h1>
        {w && <p className="cer-room">{w.room}</p>}
      </div>
      <ol className="cer-order" aria-label="Running order">
        {hall && <li><button className={i === -1 ? 'on' : ''} aria-current={i === -1 ? 'step' : undefined} onClick={() => go(-1)}>The hall</button></li>}
        {walkers.map((x, n) => <li key={x.id}><button className={i === n ? 'on' : ''} aria-current={i === n ? 'step' : undefined} onClick={() => go(n)}>{x.name}</button></li>)}
      </ol>
      <div className="cer-ctl">
        <button onClick={() => setPlaying(!playing)} aria-pressed={auto}>{auto ? 'Pause' : 'Play'}</button>
        {w && <a href={`/genesis/${w.id}`}>Meet {w.name.charAt(0) + w.name.slice(1).toLowerCase()}</a>}
        <a href="/runway/inspect">Inspect the construction studies</a>
      </div>
    </main>
  );
}
