'use client';

import dynamic from 'next/dynamic';
import { Canvas } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../LookStage';
import { webglOk } from '../three/LookCanvas';
import { FILM } from '../film/state';
import { CAST } from '@/lib/genesis/cast';
import { GenesisMark } from '../GenesisMark';
import { CH_P, CHAPTERS, NAMES } from './dayData';
import { FlowVideo } from '../FlowMedia';
import { CHAPTER_MEDIA, FLOW } from '@/lib/genesis/media';

const DayScene = dynamic(() => import('./DayScene').then((m) => m.DayScene), { ssr: false });
const HOURS = [7, 10, 14, 17, 20, 24];
function clockAt(p: number) {
  if (p <= CH_P[0]) return 7; if (p >= CH_P[5]) return 24;
  let i = 0; while (p > CH_P[i + 1]) i++;
  return HOURS[i] + (HOURS[i + 1] - HOURS[i]) * ((p - CH_P[i]) / (CH_P[i + 1] - CH_P[i]));
}
const fmt = (h: number) => { const m = Math.floor((h % 1) * 60); const hh = Math.floor(h) % 24; return `${String(hh).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };

export function DayFilm() {
  const reduced = usePrefersReducedMotion();
  const [gl, setGl] = useState<boolean | null>(null); const [lite, setLite] = useState(false); const [inspect, setInspect] = useState(false);
  const root = useRef<HTMLDivElement>(null); const film = useRef<HTMLDivElement>(null);
  useEffect(() => { setGl(webglOk()); const q = new URLSearchParams(location.search); const mobile = matchMedia('(max-width: 700px)').matches; FILM.lite = q.get('q') === 'lite' || (mobile && q.get('q') !== 'high'); setLite(FILM.lite); }, []);
  const onScroll = useCallback(() => { const el = film.current; if (!el) return; const r = el.getBoundingClientRect(); FILM.p = Math.min(1, Math.max(0, -r.top / Math.max(1, el.offsetHeight - innerHeight))); }, []);
  useEffect(() => { onScroll(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); }; }, [onScroll, gl]);
  useEffect(() => { FILM.paused = inspect; }, [inspect]);
  useEffect(() => {
    if (!gl || reduced) return; let raf = 0; let frames = 0; let t0 = performance.now();
    const tick = () => {
      const r = root.current; if (r) {
        const p = FILM.p;
        r.querySelectorAll<HTMLElement>('[data-r]').forEach((el) => { const [a, b, c, d] = el.dataset.r!.split(',').map(Number); const o = p < a || p > d ? 0 : p < b ? (p - a) / (b - a) : p > c ? 1 - (p - c) / (d - c) : 1; el.style.opacity = String(o); el.style.visibility = o < 0.01 ? 'hidden' : 'visible'; });
        const yr = r.querySelector<HTMLElement>('[data-year]'); if (yr) yr.textContent = String(Math.round(2026 + 74 * Math.min(1, Math.max(0, p / 0.09))));
        const ck = r.querySelector<HTMLElement>('[data-clock]'); if (ck) ck.textContent = p < 0.09 ? '' : fmt(clockAt(p));
        const bar = r.querySelector<HTMLElement>('[data-bar]'); if (bar) bar.style.transform = `scaleX(${p})`;
        const fl = r.querySelector<HTMLElement>('[data-flash]'); if (fl) fl.style.opacity = String(Math.max(0, 1 - Math.abs(p - 0.09) / 0.015) * 0.9);
        r.querySelectorAll<HTMLElement>('[data-ch]').forEach((e) => { const i = Number(e.dataset.ch); const lo = i === 0 ? 0 : (CH_P[i - 1] + CH_P[i]) / 2, hi = i === 5 ? 2 : (CH_P[i] + CH_P[i + 1]) / 2; e.ariaCurrent = p >= lo && p < hi ? 'true' : 'false'; });
      }
      frames++; const now = performance.now(); if (now - t0 > 1500) { FILM.fps = Math.round((frames * 1000) / (now - t0)); (window as unknown as { __film?: unknown }).__film = { fps: FILM.fps, p: FILM.p }; frames = 0; t0 = now; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [gl, reduced]);
  useEffect(() => { if (!gl || lite || new URLSearchParams(location.search).get('q') === 'high') return; const id = setTimeout(() => { if (FILM.fps > 0 && FILM.fps < 24) { FILM.lite = true; setLite(true); } }, 6000); return () => clearTimeout(id); }, [gl, lite]);
  const goto = (p: number) => { const el = film.current!; scrollTo({ top: el.offsetTop + p * (el.offsetHeight - innerHeight), behavior: reduced ? 'auto' : 'smooth' }); };

  if (gl === null) return <div className="film-boot a2-mono">TRAVELLING…</div>;
  if (reduced || !gl) return <DayStatic why={reduced ? 'reduced' : 'nogl'} />;
  return (
    <div className="film day" ref={film}>
      <div className="film-stick" ref={root}>
        <Canvas key={lite ? 'l' : 'h'} className="film-canvas" dpr={lite ? 1 : [1, 1.5]} camera={{ position: [0, 60, 4], fov: 40, near: 0.05, far: 300 }} gl={{ antialias: !lite, powerPreference: 'high-performance', preserveDrawingBuffer: true }} role="img" aria-label="A real-time 3D city in the year 2100, driven by scroll">
          <Suspense fallback={null}><DayScene lite={lite} inspect={inspect} /></Suspense>
        </Canvas>
        <div className="day-plate-intro" data-r="0,0.005,0.05,0.095" aria-hidden="true"><FlowVideo src={FLOW.plate('transition')} label="AI-GENERATED CONCEPT FILM · THE JUMP TO 2100" /></div>
        <div className="film-flash" data-flash aria-hidden="true" style={{ background: '#f5f6f7' }} />
        <div className="film-ui">
          <div className="film-bar" aria-hidden="true"><i data-bar /></div>
          <div className="day-clock a2-mono" aria-hidden="true"><span data-clock /> <em>2100 AD</em></div>
          <nav className="film-ch" aria-label="Chapters">{CHAPTERS.map((c, i) => <button key={c.t} data-ch={i} onClick={() => goto(CH_P[i])} aria-label={`${c.t}, ${c.name}`}><span>{c.t}</span><em>{c.name}</em></button>)}</nav>
          <button className="film-skip a2-btn" onClick={() => goto(1)}>SKIP FILM ⏭</button>
          <p className="day-note a2-mono">REAL-TIME 3D CONCEPT. BODIES ARE PLACEHOLDERS: NO DIGITAL-HUMAN LIKENESSES EXIST YET.</p>
        </div>
        <section className="fc day-open" data-r="0,0.01,0.06,0.1" aria-label="Opening: from 2026 to 2100">
          <p className="a2-mono">ÆTY ONE · GENESIS / 2100</p><div className="day-year" data-year>2026</div><p className="film-line">THE SECOND BEGINNING OF HUMANITY.</p><p className="a2-mono film-hint">SCROLL ↓ TO TRAVEL FORWARD</p>
        </section>
        {CHAPTERS.map((c, i) => (
          <section key={c.t} className={`fc day-ch${i >= 4 ? " night" : ""}`} data-r={`${CH_P[i] - 0.06},${CH_P[i] - 0.03},${CH_P[i] + 0.03},${CH_P[i] + 0.06}`} aria-label={`${c.t}, ${c.name}`}>
            {CHAPTER_MEDIA[i]?.clip && <div className="day-clip"><FlowVideo src={CHAPTER_MEDIA[i]!.clip!} label={`AI-GENERATED CONCEPT FILM · ${CHAPTER_MEDIA[i]!.who}`} /></div>}
            <p className="a2-mono">{c.t} · {String(i + 1).padStart(2, '0')} / 06</p><h2 className="film-h sm">{c.name}</h2><p className="day-line">{c.line}</p>
            <p className="a2-mono day-cast">{c.cast.map((id) => NAMES[id]).join(' · ')}</p>
            <a className="a2-btn solid" href={c.href}>{c.cta} →</a>
            {i === 5 && <button className="a2-btn" onClick={() => setInspect((v) => !v)} aria-pressed={inspect}>{inspect ? 'RESUME THE SHOW' : 'PAUSE THE WALK'}</button>}
          </section>))}
        <section className="fc fc7 day-end" data-r="0.96,0.985,1.1,1.2" aria-label="Enter the institution">
          <GenesisMark size={56} color="#f5f6f7" /><p className="film-line" style={{ color: '#f5f6f7' }}>WE WERE BORN HUMAN. WE BECAME SOMETHING ELSE.</p>
          <ul className="portals"><li><a href="/genesis"><b>THE GENESIS CAST</b><small>Eight people, written down</small></a></li><li><a href="/runway"><b>THE RUNWAY</b><small>Walk it in 3D</small></a></li><li><a href="/boutique"><b>THE BOUTIQUE</b><small>DROP 01 is on sale</small></a></li><li><a href="/institute"><b>THE INSTITUTE</b><small>What is real and what is not</small></a></li></ul>
        </section>
      </div>
    </div>
  );
}

function DayStatic({ why }: { why: 'reduced' | 'nogl' }) {
  return (
    <div className="film-static">
      <header><p className="a2-mono">ÆTY ONE · GENESIS / 2100</p><h1 className="film-h">24 HOURS<br />IN 2100.</h1>
        <p className="a2-note">{why === 'reduced' ? 'Reduced motion is on, so the scroll film is replaced by this still version.' : 'WebGL is unavailable here, so the 3D film is replaced by this still version.'}</p></header>
      <ol className="day-static">{CHAPTERS.map((c) => <li key={c.t}><span className="a2-mono">{c.t}</span><h2>{c.name}</h2><p>{c.line}</p><p className="a2-mono">{c.cast.map((id) => NAMES[id]).join(' · ')}</p><a className="a2-btn" href={c.href}>{c.cta} →</a></li>)}</ol>
      <p className="a2-note">The cast: {CAST.map((c) => c.name).join(', ')}. No portraits or films of them exist yet.</p>
    </div>
  );
}
