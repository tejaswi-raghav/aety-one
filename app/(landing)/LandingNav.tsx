'use client';

import { useEffect, useState } from 'react';
import { RingMap } from '@/components/world/RingMap';
import { MotionToggle } from '@/components/world/MotionToggle';

const LINKS: [string, string][] = [['/genesis', 'Inhabitants'], ['/archives', 'Archives'], ['/runway', 'Ceremony'], ['/gallery', 'Gallery'], ['/laboratory', 'Laboratory'], ['/philosophy', 'Philosophy'], ['/boutique', 'Boutique']];

export function LandingNav({ blend = false, adaptive = false, motion = false, film = false }: { blend?: boolean; adaptive?: boolean; motion?: boolean; film?: boolean }) {
  const [open, setOpen] = useState(false); const [map, setMap] = useState(false);
  useEffect(() => { document.body.style.overflow = open || map ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open, map]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMap(false); } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  return (
    <header className={`lp-nav${film && !open && !map ? ' film' : ''}${blend && !film && !open && !map ? ' blend' : ''}${adaptive && !open && !map ? ' adapt' : ''}`}>
      <a href="/" className="lp-emblem" aria-label="ÆTY ONE, home"><img src="/brand/emblem-spire-alpha.webp" alt="" width={994} height={618} /></a>
      <nav aria-label="Primary" className="lp-links">{LINKS.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</nav>
       <button type="button" className="lp-map-btn" aria-haspopup="dialog" aria-expanded={map} onClick={() => setMap(!map)}>Map</button>
      <button className="lp-menu" aria-expanded={open} aria-controls="lp-sheet" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <RingMap open={map} onClose={() => setMap(false)} />
      {motion && <MotionToggle />}
      {open && (
        <div id="lp-sheet" className="lp-sheet">
          {LINKS.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <a href="/institute" onClick={() => setOpen(false)} className="minor">Institute</a>
        </div>
      )}
    </header>
  );
}
