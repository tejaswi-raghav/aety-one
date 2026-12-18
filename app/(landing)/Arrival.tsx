'use client';

import { useEffect, useRef, useState } from 'react';
import { Film } from '@/components/world/Film';

/**
 * The Arrival is five moments of concept footage, crossfaded by ordinary scrolling (nothing is hijacked; the page scrolls normally and
 * the stage simply stays put). Only the clips next to the current moment play. Every clip is AI-generated and depicts fictional places and people.
 * Without script the first moment and the links remain.
 */
type Beat = { k: string; src: string; poster: string; pos: string; scale?: number; kicker?: string; lines?: string[]; name?: string };
const BEATS: Beat[] = [
  { k: 'dusk', src: '/flow/plate-dusk.mp4', poster: '/flow/poster-dusk.jpg', pos: '50% 62%', kicker: 'ÆTY ONE · 2100', lines: ['Before this, clothing was something you bought.'] },
  { k: 'transition', src: '/flow/plate-transition.mp4', poster: '/flow/poster-transition.jpg', pos: '50% 60%', lines: ['Then the street changed.'] },
  { k: 'dawn', src: '/flow/plate-dawn.mp4', poster: '/flow/poster-dawn.jpg', pos: '50% 50%', lines: ['You have arrived.', 'Welcome to ÆTY ONE.'] },
  { k: 'lilith', src: '/flow/clip-lilith.mp4', poster: '/flow/poster-lilith.jpg', pos: '50% 38%', scale: 1.5, kicker: 'Someone is already here.', name: 'Lilith' },
  { k: 'glasshouse', src: '/flow/plate-glasshouse.mp4', poster: '/flow/poster-glasshouse.jpg', pos: '50% 50%', lines: ['Seven more live here.'] },
];
const N = BEATS.length;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t); };

export function Arrival() {
  const track = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [tall, setTall] = useState(false);
  const act = useRef(0);

  useEffect(() => {
    setTall(true);
    const el = track.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const max = Math.max(1, r.height - window.innerHeight);
      const x = clamp(-r.top / max) * (N - 1);
      layers.current.forEach((l, i) => {
        if (!l) return;
        l.style.opacity = String(i === 0 ? 1 : smooth((x - (i - 0.8)) / 0.55));
        l.style.setProperty('--d', String(clamp(Math.abs(x - i))));
      });
      const a = Math.round(x);
      if (a !== act.current) { act.current = a; setActive(a); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <main id="main" className="arr2">
      <div ref={track} className="arr2-track" style={{ height: tall ? `${N * 115}svh` : '100svh' }}>
        <div className="arr2-stage">
          {BEATS.map((b, i) => (
            <div key={b.k} ref={(n) => { layers.current[i] = n; }} className={`arr2-layer b-${b.k}`} style={{ opacity: i === 0 ? 1 : 0, '--s': b.scale ?? 1 } as React.CSSProperties}>
              <Film src={b.src} poster={b.poster} play={Math.abs(active - i) <= 1} style={{ objectPosition: b.pos }} />
            </div>
          ))}
          <div className="arr2-scrim" aria-hidden="true" />
          {BEATS.map((b, i) => (
            <div key={b.k} className={`arr2-cap${active === i ? ' on' : ''}`} inert={active !== i} aria-hidden={active !== i}>
              {b.kicker && <p className="arr2-kick">{b.kicker}</p>}
              {b.lines?.map((l) => <p key={l} className="arr2-line">{l}</p>)}
              {b.name && <p className="arr2-name">{b.name}</p>}
              {i === 3 && <p className="arr2-act"><a href="/genesis/lilith">Meet her</a></p>}
              {i === N - 1 && <p className="arr2-act"><a href="/genesis">Come in</a><a href="/philosophy">What the house believes</a><a href="/runway">The ceremony</a></p>}
            </div>
          ))}
          <p className="arr2-cue" aria-hidden="true" data-hide={active > 0}>Scroll</p>
          <ol className="arr2-ticks" aria-hidden="true">{BEATS.map((b, i) => <li key={b.k} className={i === active ? 'on' : ''} />)}</ol>
          <p className="arr2-label">AI-generated concept footage. The places and people are fictional.</p>
          <a className="arr2-skip" href="/genesis">Enter the house</a>
        </div>
      </div>
      <div className="sr">
        <h1>ÆTY ONE</h1>
        <p>Before this, clothing was something you bought. Then the street changed. You have arrived. Welcome to ÆTY ONE. Someone is already here: Lilith. Seven more live here.</p>
        <p><a href="/genesis">Enter the house</a></p>
      </div>
    </main>
  );
}
