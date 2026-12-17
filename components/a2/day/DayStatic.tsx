'use client';

import { useEffect, useRef } from 'react';
import { CAST } from '@/lib/genesis/cast';
import { poster, STATIC_BG, FLOW } from '@/lib/genesis/media';
import { CHAPTERS, NAMES } from './dayData';

/** Full-bleed footage that shows its still immediately, and plays only while on screen (never under reduced motion). */
function Bg({ k, src, label, pos, play, eager }: { k: string; src: string; label: string; pos?: string; play: boolean; eager?: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current; if (!el || !play) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, [play]);
  return (
    <div className="ds-bg" style={{ backgroundImage: `url(${poster(k)})`, backgroundPosition: pos || '50% 50%' }}>
      {play && <video ref={v} src={src} poster={poster(k)} muted loop playsInline preload={eager ? 'auto' : 'none'} aria-label={label} style={{ objectPosition: pos || '50% 50%' }} onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
      <span className="ds-cap a2-mono">{label}</span>
    </div>
  );
}

export function DayStatic({ reduced }: { reduced: boolean }) {
  const play = !reduced;
  return (
    <div className="ds">
      <section className="ds-hero">
        <Bg k="transition" src={FLOW.plate('transition')} label="AI-GENERATED CONCEPT FILM · THE JUMP TO 2100" play={play} eager />
        <div className="ds-copy">
          <p className="a2-mono">ÆTY ONE · GENESIS / 2100</p>
          <h1>The second beginning<br />of humanity.</h1>
          <p className="ds-line">We were born human. We became something else.</p>
          <a className="a2-btn solid" href="/runway">WATCH THE SHOW →</a>
          <a className="a2-btn ds-ghost" href="/genesis">MEET THE CAST</a>
        </div>
      </section>
      {CHAPTERS.map((c, i) => {
        const m = STATIC_BG[i];
        return (
          <section key={c.t} className="ds-ch" aria-label={`${c.t}, ${c.name}`}>
            <Bg {...m} play={play} />
            <div className="ds-copy">
              <p className="a2-mono">{c.t} · {String(i + 1).padStart(2, '0')} / 06</p>
              <h2>{c.name}</h2>
              <p className="ds-line">{c.line}</p>
              <p className="ds-cast a2-mono">{c.cast.map((id) => NAMES[id]).join(' · ')}</p>
              <a className="a2-btn solid" href={c.href}>{c.cta} →</a>
            </div>
          </section>
        );
      })}
      <p className="ds-note a2-note">The people and places in these films are fictional and AI-generated. Cast: {CAST.map((c) => c.name).join(', ')}.</p>
    </div>
  );
}
