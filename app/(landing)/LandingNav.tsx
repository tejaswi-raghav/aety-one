'use client';

import { useEffect, useState } from 'react';

const LINKS: [string, string][] = [['/genesis', 'Inhabitants'], ['/archives', 'Archives'], ['/runway', 'Ceremony'], ['/gallery', 'Gallery'], ['/laboratory', 'Laboratory'], ['/philosophy', 'Philosophy'], ['/boutique', 'Boutique']];

export function LandingNav({ blend = false, adaptive = false }: { blend?: boolean; adaptive?: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  return (
    <header className={`lp-nav${blend && !open ? ' blend' : ''}${adaptive && !open ? ' adapt' : ''}`}>
      <a href="/" className="lp-emblem" aria-label="ÆTY ONE, home"><img src="/brand/emblem-spire-alpha.webp" alt="" width={994} height={618} /></a>
      <nav aria-label="Primary" className="lp-links">{LINKS.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</nav>
      <button className="lp-menu" aria-expanded={open} aria-controls="lp-sheet" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      {open && (
        <div id="lp-sheet" className="lp-sheet">
          {LINKS.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <a href="/institute" onClick={() => setOpen(false)} className="minor">Institute</a>
        </div>
      )}
    </header>
  );
}
