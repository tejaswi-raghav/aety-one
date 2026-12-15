'use client';

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import { buildLook, DEFAULT_OV } from '@/lib/anatomy/builders';
import LookCanvas, { webglOk } from './three/LookCanvas';
import { useIntro } from './Opening';
import { usePrefersReducedMotion } from './LookStage';
import { TechFlat } from './TechFlat';
import { lookById } from '@/lib/anatomy/looks';

const Opening = dynamic(() => import('./Opening').then((m) => m.Opening), { ssr: false });

export function HomeIntro() {
  const [st, done] = useIntro();
  if (st !== 'play') return null;
  return <Opening onDone={done} />;
}

export function HomeHero() {
  const [gl, setGl] = useState<boolean | null>(null);
  const reduced = usePrefersReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => { setGl(webglOk()); }, []);
  useEffect(() => {
    if (reduced) return;
    const el = wrap.current; if (!el) return;
    const mv = (e: PointerEvent) => { el.style.setProperty('--px', String((e.clientX / window.innerWidth - 0.5).toFixed(3))); el.style.setProperty('--py', String((e.clientY / window.innerHeight - 0.5).toFixed(3))); };
    window.addEventListener('pointermove', mv); return () => window.removeEventListener('pointermove', mv);
  }, [reduced]);
  const parts = useMemo(() => (gl ? buildLook('mercury', 2, DEFAULT_OV) : []), [gl]);
  const flat1 = lookById('crane-coat')!; const flat2 = lookById('cantilever-suit')!; const flat3 = lookById('parametric-pallu')!;
  return (
    <section className="a2-hero" ref={wrap} aria-label="ANATOMY 2100 moodboard">
      <h1 className="a2-hero-type" aria-label="ANATOMY 2100"><span>ANATOMY</span><span>2100</span></h1>
      <div className="a2-hero-flat f1" aria-hidden="true"><TechFlat look={flat1} accent="#666D75" /></div>
      <div className="a2-hero-flat f2" aria-hidden="true"><TechFlat look={flat2} accent="#666D75" /></div>
      <div className="a2-hero-flat f3" aria-hidden="true"><TechFlat look={flat3} accent="#666D75" /></div>
      <figure className="a2-hero-3d">
        {gl && <LookCanvas parts={parts} mode="SCULPTURE" explode={0} focusId={null} reduced={reduced} speed={1} playing manualPhase={null} tick="home" env="ice" label="Rotating procedural 3D concept: Meniscus Dress" />}
        {gl === false && <img src="/renders/meniscus-dress.png" alt="Render still of the Meniscus Dress concept" />}
        <figcaption className="a2-mono">AE-08 MENISCUS DRESS · L02 CONCEPT VISUALISATION · PROCEDURAL 3D</figcaption>
      </figure>
      <aside className="a2-hero-note a2-mono">
        <b>THE ARCHITECTURE OF BEING</b>
        <p>Eight families. Twenty-four looks. A body described as structure, surface and light.</p>
        <p>Concepts only. Nothing here has been manufactured, and nothing is for sale except DROP 01.</p>
        <a className="a2-btn solid" href="/journal">ENTER THE JOURNAL</a>
      </aside>
      <div className="a2-hero-scale a2-mono" aria-hidden="true">00 ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ 100 CM</div>
    </section>
  );
}
