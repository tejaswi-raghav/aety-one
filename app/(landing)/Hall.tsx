'use client';

import { useEffect, useRef } from 'react';

export type Bay = { id: string; name: string; epithet: string; kind: 'inset' | 'full' | 'strip' | 'empty'; tone: 'dark' | 'light'; bg: string; fg: string; img?: string; pos?: string; flip?: boolean; alt?: string };

export function Hall({ bays }: { bays: Bay[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth <= 860 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      el.scrollLeft += e.deltaY; e.preventDefault();
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    // Nav and index colours follow whatever is behind them (dark or light), read from the bay or image under three probe points.
    let raf = 0;
    const tone = (x: number, y: number) => {
      for (const n of document.elementsFromPoint(x, y)) {
        if (n.closest('.lp-nav, .hall-index')) continue;
        const t = n.closest('[data-tone]'); if (t) return t.getAttribute('data-tone') as string;
      }
      return 'light';
    };
    const probe = () => {
      raf = 0;
      document.querySelectorAll<HTMLElement>('.lp-nav.adapt .lp-links a, .lp-nav.adapt .lp-menu, .lp-nav.adapt .lp-emblem img, .hall-index button').forEach((n) => {
        const r = n.getBoundingClientRect(); if (!r.width) return;
        n.dataset.t = tone(r.left + r.width / 2, r.top + r.height / 2);
      });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(probe); };
    el.addEventListener('scroll', queue, { passive: true }); window.addEventListener('resize', queue); probe();
    return () => { el.removeEventListener('wheel', onWheel); el.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(raf); };
  }, []);
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ inline: 'start', block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <>
      <div ref={ref} className="hall" tabIndex={0} role="region" aria-label="The inhabitants. Scrolls sideways; use the arrow keys or the list below.">
        <section className="bay bay-intro" id="intro" data-tone="light">
          <h1>Eight people<br />live here.</h1>
          <p>Move sideways. Six have been photographed; two have not yet.</p>
          <p className="fine">Every person shown is fictional. Images and films are AI-generated.</p>
        </section>
        {bays.map((b, i) => (
          <section key={b.id} id={b.id} className={`bay bay-${b.kind}${b.flip ? ' flip' : ''}`} data-tone={b.tone} style={{ background: b.bg, color: b.fg }}>
            {b.kind === 'empty' ? (
              <div className="bay-void"><p className="bay-name">{b.name}</p><p className="fine">Not yet photographed.</p></div>
            ) : (
              <a href={`/genesis/${b.id}`} className="bay-link" aria-label={`${b.name}, ${b.epithet}`}>
                <img data-tone="light" src={b.img} alt={b.alt} style={{ objectPosition: b.pos }} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
                <span className="bay-name" aria-hidden="true" style={{ viewTransitionName: `n-${b.id}` } as React.CSSProperties}>{b.name}</span>
                <span className="bay-epi">{b.epithet}</span>
              </a>
            )}
          </section>
        ))}
        <section className="bay bay-outro" data-tone="light">
          <p className="lede">The rest is in motion.</p>
          <p className="bay-outro-links"><a href="/runway">Watch the ceremony</a><a href="/philosophy">What the house believes</a></p>
        </section>
      </div>
      <nav className="hall-index adapt" aria-label="Jump to a person">
        {bays.map((b) => <button key={b.id} onClick={() => jump(b.id)}>{b.name}</button>)}
      </nav>
    </>
  );
}
