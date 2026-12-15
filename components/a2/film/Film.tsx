'use client';

import dynamic from 'next/dynamic';
import { Canvas } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { LOOKS, lookById } from '@/lib/anatomy/looks';
import { TechFlat } from '../TechFlat';
import { usePrefersReducedMotion } from '../LookStage';
import { webglOk } from '../three/LookCanvas';
import { FILM } from './state';

const FilmScene = dynamic(() => import('./FilmScene').then((m) => m.FilmScene), { ssr: false });

const CHAPTERS: { n: string; name: string; p: number }[] = [
  { n: '01', name: 'THE TRANSMISSION', p: 0.0 }, { n: '02', name: 'THE BIRTH OF A GARMENT', p: 0.2 }, { n: '03', name: 'THE RUNWAY OF 2100', p: 0.4 },
  { n: '04', name: 'ANATOMY 2100', p: 0.6 }, { n: '05', name: 'BEYOND THE SURFACE', p: 0.74 }, { n: '06', name: 'ARTIFACTS FROM THE FUTURE', p: 0.86 }, { n: '07', name: 'ENTER THE INSTITUTION', p: 0.96 },
];
const PORTALS: [string, string, string | null, string][] = [
  ['THE WORLDS', 'Hyaline Concord, the first fictional civilisation', '/runway', '01'], ['THE RUNWAY', 'Walk it. Pause on a look', '/runway', '02'], ['THE ATELIER', 'Commission enquiries for L02 pieces', '/boutique#commission', '03'],
  ['THE OBJECTS', 'Eight sculptural objects', '/jewellery', '04'], ['THE MATERIAL ARCHIVE', 'Candidates, open questions, tests', '/materials', '05'], ['THE ÆTY ENGINE', 'Edit, save and export a garment concept', '/atelier', '06'],
  ['THE CINEMA', 'Not open yet. No films exist, so there is no page', null, '07'], ['THE BOUTIQUE', 'DROP 01 is on sale. Concepts are not', '/boutique', '08'],
];
const STILLS = ['costal-architecture', 'meniscus-dress', 'crane-coat', 'crevasse-coat', 'parametric-pallu', 'cantilever-suit'];

/** Opacity window and parallax for every [data-r] element, written straight to the DOM each frame. */
function useOverlayLoop(root: React.RefObject<HTMLDivElement | null>, ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    let raf = 0; let frames = 0; let t0 = performance.now();
    const els = () => Array.from(root.current?.querySelectorAll<HTMLElement>('[data-r]') ?? []);
    const list = els();
    const tick = () => {
      const p = FILM.p;
      list.forEach((el) => {
        const [a, b, c, d] = el.dataset.r!.split(',').map(Number); const par = Number(el.dataset.par || 0);
        const o = p < a || p > d ? 0 : p < b ? (p - a) / (b - a) : p > c ? 1 - (p - c) / (d - c) : 1;
        el.style.opacity = String(o); el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
        if (par) el.style.transform = `translate3d(0, ${(-(p - (b + c) / 2) * par * 100).toFixed(2)}vh, 0) rotate(${el.dataset.rot || 0}deg)`;
      });
      const flash = root.current?.querySelector<HTMLElement>('[data-flash]'); if (flash) { const f = Math.max(0, 1 - Math.abs(p - 0.157) / 0.012) * 0.95; const g = Math.max(0, 1 - Math.abs(p - 0.322) / 0.012) * 0.95; flash.style.opacity = String(Math.max(f, g)); flash.style.background = g > f ? '#080808' : '#f5f6f7'; }
      const bar = root.current?.querySelector<HTMLElement>('[data-bar]'); if (bar) bar.style.transform = `scaleX(${p})`;
      root.current?.querySelectorAll<HTMLElement>('[data-ch]').forEach((e) => { const cp = Number(e.dataset.ch); const nxt = Number(e.dataset.next); e.ariaCurrent = p >= cp - 0.001 && p < nxt ? 'true' : 'false'; });
      frames++; const now = performance.now(); if (now - t0 > 1500) { FILM.fps = Math.round((frames * 1000) / (now - t0)); (window as unknown as { __film?: unknown }).__film = { fps: FILM.fps, p: FILM.p }; frames = 0; t0 = now; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [root, ready]);
}

export function Film() {
  const reduced = usePrefersReducedMotion();
  const [gl, setGl] = useState<boolean | null>(null);
  const [lite, setLite] = useState(false);
  const [hero, setHero] = useState('costal-architecture');
  const [inspect, setInspect] = useState(false);
  const root = useRef<HTMLDivElement>(null); const film = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setGl(webglOk());
    const q = new URLSearchParams(window.location.search); const mobile = window.matchMedia('(max-width: 700px)').matches;
    FILM.lite = q.get('q') === 'lite' || (mobile && q.get('q') !== 'high'); setLite(FILM.lite);
  }, []);
  const onScroll = useCallback(() => {
    const el = film.current; if (!el) return; const r = el.getBoundingClientRect(); const max = el.offsetHeight - window.innerHeight;
    FILM.p = Math.min(1, Math.max(0, -r.top / Math.max(1, max)));
  }, []);
  useEffect(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); }; }, [onScroll, gl]);
  useEffect(() => { FILM.paused = inspect; }, [inspect]);
  // adaptive quality: if the first seconds run slow on a real device, drop to the lite scene once
  useEffect(() => {
    if (!gl || lite || new URLSearchParams(window.location.search).get('q') === 'high') return;
    const id = window.setTimeout(() => { if (FILM.fps > 0 && FILM.fps < 24) { FILM.lite = true; setLite(true); } }, 6000); return () => clearTimeout(id);
  }, [gl, lite]);
  useOverlayLoop(root, gl === true && !reduced);
  const goto = (p: number) => { const el = film.current!; const y = el.offsetTop + p * (el.offsetHeight - window.innerHeight); window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' }); };

  if (gl === null) return <div className="film-boot a2-mono">LOADING TRANSMISSION…</div>;
  if (reduced || !gl) return <FilmStatic why={reduced ? 'reduced' : 'nogl'} />;
  return (
    <div className="film" ref={film}>
      <div className="film-stick" ref={root}>
        <Canvas key={lite ? 'l' : 'h'} className="film-canvas" dpr={lite ? 1 : [1, 1.5]} camera={{ position: [0, 1.7, 9.5], fov: 34, near: 0.05, far: 200 }} gl={{ antialias: !lite, powerPreference: 'high-performance', preserveDrawingBuffer: true }} aria-label="Cinematic 3D scene driven by scroll" role="img">
          <Suspense fallback={null}><FilmScene heroId={hero} inspect={inspect} /></Suspense>
        </Canvas>
        <div className="film-flash" data-flash aria-hidden="true" />
        <div className="film-ui">
          <div className="film-bar" aria-hidden="true"><i data-bar /></div>
          <nav className="film-ch" aria-label="Chapters">{CHAPTERS.map((c, i) => <button key={c.n} data-ch={c.p} data-next={CHAPTERS[i + 1]?.p ?? 2} onClick={() => goto(c.p + 0.005)} aria-label={`Chapter ${c.n}: ${c.name}`}><span>{c.n}</span><em>{c.name}</em></button>)}</nav>
          <button className="film-skip a2-btn" onClick={() => goto(0.965)}>SKIP FILM ⏭</button>
        </div>

        {/* 01 THE TRANSMISSION */}
        <section className="fc fc1" data-r="0,0.01,0.07,0.1" aria-label="Chapter one: the transmission">
          <p className="a2-mono">ÆTY ONE</p><h1 className="film-h">TRANSMISSION<br /><span>/ 2100</span></h1><p className="film-line">THE FUTURE IS A MATERIAL.</p>
          <p className="a2-mono film-hint">SCROLL ↓ · OR PRESS SKIP</p>
        </section>
        <section className="fc fc1b" data-r="0.085,0.1,0.135,0.155" aria-hidden="true"><p className="a2-mono">EMBLEM RESOLVED FROM A RENDERED LIQUID. A SCULPTURE, NOT A SUBSTANCE.</p></section>

        {/* 02 THE BIRTH OF A GARMENT */}
        <section className="fc fc2" data-r="0.175,0.2,0.285,0.31" aria-label="Chapter two: the birth of a garment">
          <p className="a2-mono">02 / THE BIRTH OF A GARMENT</p><h2 className="film-h sm">THE FRAME<br />COMES FIRST.</h2>
          <ol className="film-steps a2-mono"><li>STRUCTURE</li><li>PANELS</li><li>FRAMEWORK</li><li>LAYERS</li><li>OBJECTS</li></ol>
          <p className="a2-mono">AE-02 COSTAL ARCHITECTURE · L02 CONCEPT · PROCEDURAL MESH, NOT A SIMULATED GARMENT</p>
        </section>

        {/* 03 THE RUNWAY */}
        <section className="fc fc3" data-r="0.345,0.37,0.545,0.57" aria-label="Chapter three: the runway of 2100">
          <p className="a2-mono">03 / THE RUNWAY OF 2100 · HYALINE CONCORD · A FICTIONAL CITY</p><h2 className="film-h sm">THREE LOOKS<br />WALK.</h2>
          <div className="film-ctl"><button className="a2-btn solid" onClick={() => setInspect((v) => !v)} aria-pressed={inspect}>{inspect ? 'RESUME THE SHOW' : 'PAUSE AND INSPECT'}</button>
            {inspect && <label>LOOK<select value={hero} onChange={(e) => setHero(e.target.value)}>{LOOKS.filter((l) => l.hero).map((l) => <option key={l.id} value={l.id}>{l.code} {l.name}</option>)}</select></label>}
            {inspect && <a className="a2-btn" href={`/look/${hero}`}>FULL DOSSIER →</a>}
          </div>
          <p className="a2-mono">WALK = LIMB ROTATION + HEM-SWAY APPROXIMATION. NO CLOTH SIMULATION.</p>
        </section>

        {/* 04 ANATOMY 2100: living moodboard */}
        <section className="fc fc4" data-r="0.575,0.6,0.67,0.695" aria-label="Chapter four: Anatomy 2100">
          <div className="mb-type" data-r="0.575,0.6,0.67,0.695" data-par="0.6" aria-hidden="true"><span>ANATOMY</span><span>2100</span></div>
          {STILLS.map((id, i) => { const l = lookById(id)!; const pos = [['50vw', '9vh', '16vw', -3], ['66vw', '27vh', '19vw', 2], ['82vw', '6vh', '13vw', 4], ['53vw', '52vh', '14vw', -2], ['72vw', '56vh', '17vw', 3], ['40vw', '30vh', '11vw', -5]][i]; return (
            <a key={id} href={`/look/${id}`} className="mb-tile" style={{ left: pos[0] as string, top: pos[1] as string, width: pos[2] as string }} data-r="0.575,0.6,0.67,0.695" data-par={0.35 + i * 0.22} data-rot={pos[3]}>
              <img src={`/renders/${id}${i % 2 ? '-n' : ''}.png`} alt={`Render still: ${l.name}`} loading="lazy" /><span className="a2-mono">{l.code} · {l.name}</span></a>); })}
          <div className="mb-flat f1" data-r="0.58,0.6,0.67,0.69" data-par="0.9" aria-hidden="true"><TechFlat look={lookById('crane-coat')!} accent="#666D75" /></div>
          <div className="mb-flat f2" data-r="0.58,0.6,0.67,0.69" data-par="0.5" aria-hidden="true"><TechFlat look={lookById('parametric-pallu')!} accent="#666D75" /></div>
          <p className="mb-note a2-mono">04 / TAP A LOOK TO OPEN ITS DOSSIER. STILLS ARE SCREENSHOTS OF THE PROCEDURAL MODELS, NOT PHOTOGRAPHY.</p>
          <a className="a2-btn solid mb-cta" href="/journal">OPEN THE JOURNAL</a>
        </section>

        {/* 05 BEYOND THE SURFACE */}
        <section className="fc fc5" data-r="0.7,0.72,0.8,0.82" aria-label="Chapter five: beyond the surface">
          <p className="a2-mono">05 / BEYOND THE SURFACE</p>
          <ol className="film-scale a2-mono">
            <li data-r="0.7,0.71,0.73,0.74"><b>1.7 M</b> SILHOUETTE · CONCEPT RENDER</li>
            <li data-r="0.73,0.74,0.76,0.77"><b>40 CM</b> GARMENT · CONCEPT GEOMETRY</li>
            <li data-r="0.76,0.77,0.795,0.805"><b>4 MM</b> TEXTILE · ARTISTIC INTERPRETATION</li>
          </ol>
        </section>
        <section className="fc fc5b" data-r="0.775,0.795,0.805,0.825" aria-label="Textile macro, artistic interpretation">
          <svg viewBox="0 0 200 200" className="weave" role="img" aria-label="Artistic interpretation of a woven textile. Not a microscope image."><defs><pattern id="wv" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><rect width="16" height="16" fill="#1d2023" /><rect x="0" y="1" width="16" height="6" rx="3" fill="#9299a1" /><rect x="1" y="9" width="6" height="7" rx="3" fill="#c5c9ce" /><rect x="9" y="9" width="6" height="7" rx="3" fill="#666d75" /></pattern><clipPath id="cc"><circle cx="100" cy="100" r="96" /></clipPath></defs><g clipPath="url(#cc)"><rect width="200" height="200" fill="url(#wv)" /></g><circle cx="100" cy="100" r="96" fill="none" stroke="#a6ddf2" strokeWidth="1" /></svg>
          <p className="a2-mono"><b>0.2 MM</b> FIBRE · ARTISTIC INTERPRETATION. NOT MICROSCOPY. NO MEASURED IMAGE OR MATERIAL CLAIM IS MADE HERE. <a href="/materials"><u>MATERIAL ARCHIVE</u></a></p>
        </section>

        {/* 06 ARTIFACTS */}
        <section className="fc fc6" data-r="0.825,0.85,0.9,0.925" aria-label="Chapter six: artifacts from the future">
          <p className="a2-mono">06 / ARTIFACTS FROM THE FUTURE</p><h2 className="film-h sm">OBJECTS<br />FROM LIQUID.</h2><a className="a2-btn solid" href="/jewellery">INSPECT THE EIGHT OBJECTS →</a>
        </section>

        {/* 07 INSTITUTION */}
        <section className="fc fc7" data-r="0.93,0.955,1.1,1.2" aria-label="Chapter seven: enter the institution">
          <p className="a2-mono">07 / ENTER THE INSTITUTION</p>
          <ul className="portals">{PORTALS.map(([n, d, h, k]) => <li key={n}>{h ? <a href={h}><span className="a2-mono">{k}</span><b>{n}</b><small>{d}</small></a> : <div aria-disabled="true"><span className="a2-mono">{k}</span><b>{n}</b><small>{d}</small></div>}</li>)}</ul>
        </section>
      </div>
      <div className="film-spacer" aria-hidden="true" />
    </div>
  );
}

/** Reduced-motion and no-WebGL version: the same seven chapters as a plain, readable page with stills. */
function FilmStatic({ why }: { why: 'reduced' | 'nogl' }) {
  return (
    <div className="film-static">
      <header><p className="a2-mono">ÆTY ONE · TRANSMISSION / 2100</p><h1 className="film-h">THE FUTURE<br />IS A MATERIAL.</h1>
        <p className="a2-note">{why === 'reduced' ? 'Reduced motion is on, so the scroll film is replaced by this still version.' : 'WebGL is unavailable on this device, so the 3D film is replaced by still images.'}</p></header>
      <ol className="fs-ch">{CHAPTERS.slice(1, 6).map((c) => <li key={c.n}><span className="a2-mono">{c.n}</span><h2>{c.name}</h2></li>)}</ol>
      <ul className="fs-stills">{STILLS.map((id) => <li key={id}><a href={`/look/${id}`}><img src={`/renders/${id}.png`} alt={`Render still: ${lookById(id)!.name}`} loading="lazy" /><span className="a2-mono">{lookById(id)!.code} · {lookById(id)!.name}</span></a></li>)}</ul>
      <section aria-label="Enter the institution"><h2>ENTER THE INSTITUTION</h2><ul className="portals static">{PORTALS.map(([n, d, h, k]) => <li key={n}>{h ? <a href={h}><span className="a2-mono">{k}</span><b>{n}</b><small>{d}</small></a> : <div aria-disabled="true"><span className="a2-mono">{k}</span><b>{n}</b><small>{d}</small></div>}</li>)}</ul></section>
    </div>
  );
}
