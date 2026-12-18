'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Wordmark } from './Brand';

const NAV: [string, string][] = [
  ['/genesis', 'INHABITANTS'], ['/archives', 'ARCHIVES'], ['/runway', 'CEREMONY'], ['/gallery', 'GALLERY'], ['/laboratory', 'LABORATORY'], ['/boutique', 'BOUTIQUE'],
];
const MORE: [string, string][] = [['/jewellery', 'JEWELLERY'], ['/materials', 'MATERIALS'], ['/institute', 'INSTITUTE'], ['/brand', 'BRAND']];

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [path, setPath] = useState('');
  useEffect(() => {
    setPath(window.location.pathname);
    const read = () => { try { const c = JSON.parse(localStorage.getItem('aety-cart') || '[]') as { quantity: number }[]; setCount(c.reduce((s, i) => s + i.quantity, 0)); } catch { setCount(0); } };
    read(); window.addEventListener('storage', read); return () => window.removeEventListener('storage', read);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  return (
    <div className="a2">
      <a className="a2-skip" href="#main">Skip to content</a>
      <header className="a2-head">
        <a href="/" className="a2-home" aria-label="ÆTY ONE home"><Wordmark size={20} /></a>
        <nav className="a2-nav" aria-label="Primary">
          {NAV.map(([h, l]) => <a key={h} href={h} aria-current={path.startsWith(h) ? 'page' : undefined}>{l}</a>)}
        </nav>
        <a className="a2-bag" href="/cart">BAG <b>{count}</b></a>
        <button className="a2-burger" aria-expanded={open} aria-controls="a2-menu" onClick={() => setOpen(!open)}>{open ? 'CLOSE' : 'MENU'}</button>
      </header>
      {open && (
        <div id="a2-menu" className="a2-menu">
          {NAV.map(([h, l], i) => <a key={h} href={h} onClick={() => setOpen(false)}><small>{String(i + 1).padStart(2, '0')}</small>{l}</a>)}
          {MORE.map(([h, l], i) => <a key={h} href={h} onClick={() => setOpen(false)}><small>{String(NAV.length + i + 1).padStart(2, '0')}</small>{l}</a>)}
          <a href="/cart" onClick={() => setOpen(false)}><small>{String(NAV.length + MORE.length + 1).padStart(2, '0')}</small>BAG ({count})</a>
        </div>
      )}
      <main id="main">{children}</main>
      <footer className="a2-foot">
        <div className="a2-foot-mark"><Wordmark size={64} /></div>
        <div className="a2-foot-grid">
          <nav aria-label="Collection"><b>ANATOMY 2100</b><a href="/journal">Journal</a><a href="/runway">Runway of 2100</a><a href="/atelier">ÆTY Engine</a><a href="/materials">Material archive</a><a href="/jewellery">Jewellery cabinet</a></nav>
          <nav aria-label="Shop"><b>BOUTIQUE</b><a href="/boutique">Concepts and commissions</a><a href="/drop-01">DROP 01</a><a href="/cart">Bag</a><a href="/archive">Drop archive</a></nav>
          <nav aria-label="Institute"><b>INSTITUTE</b><a href="/institute">Technology register</a><a href="/institute/dossier">Feasibility dossier</a><a href="/brand">Brand system</a><a href="/odin">Odin</a></nav>
          <div><b>STATUS</b><p>Every ANATOMY 2100 garment is a concept. None is manufactured or for sale. Digital-only looks are marked as such.</p><button className="a2-link" onClick={() => { try { localStorage.removeItem('aety-intro-v2'); } catch {} window.location.href = '/'; }}>REPLAY OPENING</button></div>
        </div>
        <div className="a2-foot-base"><span>ÆTY ONE® / ANATOMY 2100</span><span>THE ARCHITECTURE OF BEING</span><span>DUBAI / 25.2048° N</span></div>
      </footer>
    </div>
  );
}
