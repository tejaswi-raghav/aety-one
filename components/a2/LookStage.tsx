'use client';

import dynamic from 'next/dynamic';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { buildLook, DEFAULT_OV, TINTS, type Overrides } from '@/lib/anatomy/builders';
import { MAT_LABEL, type MatKey } from '@/lib/anatomy/materials';
import { LEVELS, familyById, type Look } from '@/lib/anatomy/looks';
import { TechFlat } from './TechFlat';
import { webglOk, type ViewMode } from './three/LookCanvas';

const LookCanvas = dynamic(() => import('./three/LookCanvas'), { ssr: false, loading: () => <div className="a2-canvas-loading">LOADING MODEL…</div> });

export function usePrefersReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => { const m = window.matchMedia('(prefers-reduced-motion: reduce)'); setR(m.matches); const f = () => setR(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return r;
}

const MODES: { id: ViewMode; blurb: string }[] = [
  { id: 'EDITORIAL', blurb: 'Cinematic view in a dark studio.' },
  { id: 'SCULPTURE', blurb: 'The garment alone on its plinth.' },
  { id: 'ANATOMY', blurb: 'Exploded construction layers.' },
  { id: 'MATERIAL', blurb: 'Close inspection of each material.' },
  { id: 'MOTION', blurb: 'Kinematic walk. Not a cloth simulation.' },
  { id: 'PATTERN', blurb: 'Technical flat drawing.' },
  { id: 'ATELIER', blurb: 'Adjust supported parameters.' },
];
const MAT_CHOICES: MatKey[] = ['chrome', 'brushed', 'steel', 'titanium', 'irid', 'paper', 'charcoal', 'beige', 'polymer', 'ice'];

export function LookStage({ look, initialMode = 'SCULPTURE', modes, onSave, height = 'tall', initialOv }: { look: Look; initialMode?: ViewMode; modes?: ViewMode[]; onSave?: (ov: Overrides) => void; height?: 'tall' | 'wide'; initialOv?: Overrides }) {
  const [mode, setMode] = useState<ViewMode>(initialMode);
  const [ov, setOv] = useState<Overrides>(initialOv ?? DEFAULT_OV);
  const [explode, setExplode] = useState(1);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [phase, setPhase] = useState(0);
  const [tick, setTick] = useState('0');
  const reduced = usePrefersReducedMotion();
  const dov = useDeferredValue(ov);
  const [gl, setGl] = useState<boolean | null>(null);
  const parts = useMemo(() => (gl ? buildLook(look.family, look.level, dov) : []), [gl, look.family, look.level, dov]);
  useEffect(() => () => parts.forEach((p) => p.geo.dispose()), [parts]);
  useEffect(() => { setGl(webglOk()); }, []);
  useEffect(() => { setOv(initialOv ?? DEFAULT_OV); setFocusId(null); }, [look.id, initialOv]);
  const fam = familyById(look.family);
  const list = (modes ?? MODES.map((m) => m.id));
  const choose = (m: ViewMode) => { setMode(m); setTick(String(Date.now())); if (m === 'MATERIAL' && !focusId && parts.length) setFocusId(parts.find((p) => p.primary)?.id ?? parts[0].id); };
  const set = (k: keyof Overrides, v: number | string | undefined) => setOv((o) => ({ ...o, [k]: v }));
  const digital = look.level === 3;
  const tints = TINTS[look.family];
  return (
    <section className="a2-stage" aria-label={`${look.name} viewer`}>
      <div className="a2-stage-tabs" role="tablist" aria-label="View mode">
        {MODES.filter((m) => list.includes(m.id)).map((m) => (
          <button key={m.id} role="tab" aria-selected={mode === m.id} className={mode === m.id ? 'on' : ''} onClick={() => choose(m.id)} title={m.blurb}>{m.id}</button>
        ))}
      </div>
      <div className={`a2-stage-view ${height}`}>
        {mode === 'PATTERN' || gl === false ? (
          <div className="a2-stage-flat" tabIndex={0} role="group" aria-label="Garment studies, scrollable">
            {gl === false && <p className="a2-note">WebGL is unavailable on this device, so the 3D view is off. The technical drawing is shown instead.</p>}
            <TechFlat look={look} accent={fam.accent} />
          </div>
        ) : gl === null ? <div className="a2-canvas-loading">CHECKING GRAPHICS…</div> : (
          <LookCanvas parts={parts} mode={mode} explode={explode} focusId={focusId} reduced={reduced} speed={speed} playing={playing} manualPhase={reduced && mode === 'MOTION' ? phase : null} tick={tick + focusId} label={`3D visualisation of ${look.name}. Drag to orbit, scroll to zoom.`} />
        )}
        <div className="a2-badge"><b>{digital ? 'DIGITAL-ONLY CONCEPT' : 'CONCEPT VISUALISATION'}</b> procedural 3D, not a physical product, not a cloth simulation · {LEVELS[look.level].name}</div>
      </div>
      <div className="a2-stage-ctl">
        <p className="a2-cap">{MODES.find((m) => m.id === mode)?.blurb}{mode !== 'PATTERN' && gl !== false ? ' Drag to orbit · scroll to zoom.' : ''}</p>
        {mode === 'ANATOMY' && (
          <div className="a2-ctl-row">
            <label>EXPLODE<input type="range" min={0} max={2} step={0.02} value={explode} onChange={(e) => setExplode(+e.target.value)} aria-label="Explode amount" /></label>
            <ul className="a2-chips">{parts.filter((p, i, a) => a.findIndex((q) => q.label.replace(/ \([LR]\)/, '') === p.label.replace(/ \([LR]\)/, '')) === i).map((p) => <li key={p.id}><span>{p.label.replace(/ \([LR]\)/, '')}</span><em>{p.kind.toUpperCase()}</em></li>)}</ul>
          </div>
        )}
        {mode === 'MATERIAL' && (
          <div className="a2-ctl-row">
            <ul className="a2-chips btn">{parts.filter((p, i, a) => a.findIndex((q) => q.label.replace(/ \([LR]\)/, '') === p.label.replace(/ \([LR]\)/, '')) === i).map((p) => <li key={p.id}><button className={focusId === p.id ? 'on' : ''} onClick={() => { setFocusId(p.id); setTick(String(Date.now())); }}>{p.label.replace(/ \([LR]\)/, '')}</button></li>)}</ul>
            {focusId && <p className="a2-mono">MATERIAL READ: {MAT_LABEL[parts.find((p) => p.id === focusId)!.mat.key].toUpperCase()} — RENDERED SURFACE, NOT A MEASURED SPECIMEN</p>}
          </div>
        )}
        {mode === 'MOTION' && (
          <div className="a2-ctl-row">
            {reduced ? <label>SCRUB<input type="range" min={0} max={6.3} step={0.05} value={phase} onChange={(e) => setPhase(+e.target.value)} aria-label="Pose scrub" /></label> : (
              <>
                <button className="a2-btn" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>{playing ? 'PAUSE' : 'PLAY'}</button>
                <label>SPEED<input type="range" min={0.25} max={2} step={0.05} value={speed} onChange={(e) => setSpeed(+e.target.value)} aria-label="Animation speed" /></label>
              </>
            )}
            <p className="a2-mono">{reduced ? 'REDUCED MOTION ON — SCRUB TO POSE' : 'LIMB-ROTATION WALK WITH A HEM-SWAY APPROXIMATION'}</p>
          </div>
        )}
        {mode === 'ATELIER' && (
          <div className="a2-ctl-grid">
            <label>FOLD / WAVE DEPTH<input type="range" min={0} max={1} step={0.01} value={ov.fold} onChange={(e) => set('fold', +e.target.value)} /></label>
            <label>PANEL / PLEAT / LATTICE DENSITY<input type="range" min={0} max={1} step={0.01} value={ov.density} onChange={(e) => set('density', +e.target.value)} /></label>
            <label>SILHOUETTE EASE<input type="range" min={0} max={1} step={0.01} value={ov.ease} onChange={(e) => set('ease', +e.target.value)} /></label>
            <label>SURFACE ROUGHNESS<input type="range" min={0} max={1} step={0.01} value={ov.rough ?? 0.3} onChange={(e) => set('rough', +e.target.value)} /></label>
            <label>MATERIAL<select value={ov.mat ?? ''} onChange={(e) => set('mat', (e.target.value || undefined) as MatKey | undefined)}><option value="">As designed</option>{MAT_CHOICES.map((m) => <option key={m} value={m}>{MAT_LABEL[m]}</option>)}</select></label>
            <div className="a2-sw" role="group" aria-label="Colourway">{[0, 1, 2].map((i) => <button key={i} className={ov.colorway === i ? 'on' : ''} onClick={() => set('colorway', i)} aria-label={`Colourway ${i + 1}`} style={{ background: tints[i] ?? look.colorways[0].swatches[0] }} />)}</div>
            <div className="a2-ctl-row">
              <button className="a2-btn" onClick={() => setOv(DEFAULT_OV)}>RESET</button>
              {onSave && <button className="a2-btn solid" onClick={() => onSave(ov)}>SAVE CONCEPT</button>}
            </div>
            <p className="a2-mono wide">ARTISTIC GEOMETRY. NOT A VALIDATED PRODUCTION PATTERN. MANUFACTURING CONSTRAINTS ARE NOT YET ENFORCED.</p>
          </div>
        )}
      </div>
    </section>
  );
}
