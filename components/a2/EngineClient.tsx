'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { LOOKS, lookById } from '@/lib/anatomy/looks';
import { DEFAULT_OV, type Overrides } from '@/lib/anatomy/builders';
import { LookStage } from './LookStage';

const KEY = 'aety-engine-concepts';
type Saved = { schema: 'aety.engine.concept/1'; lookId: string; overrides: Overrides; savedAt: string; note: string };
const NOTE = 'Artistic visual geometry from the AETY Engine. Not a production pattern. No manufacturing constraints are enforced.';
const safe = <T,>(f: () => T, d: T) => { try { return f(); } catch { return d; } };

function hash(s: string) { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0)!; h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed: number) { let a = seed; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** Deterministic geometric emblem from the words the user typed. Pure function of the text: nothing about the person is inferred. */
export function Emblem({ words, size = 240, id }: { words: string; size?: number; id?: string }) {
  const r = useMemo(() => rng(hash(words.trim().toLowerCase() || 'aether')), [words]);
  const g = useMemo(() => {
    const n = 3 + Math.floor(r() * 6); const rings = 2 + Math.floor(r() * 3); const rot = r() * 360; const skip = 1 + Math.floor(r() * 2);
    const bars = Array.from({ length: 3 + Math.floor(r() * 4) }, () => ({ a: r() * 360, l: 20 + r() * 50, w: 1 + r() * 3 }));
    const poly = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + (rot * Math.PI) / 180; const rr = 62 + r() * 18; return [100 + Math.cos(a) * rr, 100 + Math.sin(a) * rr] as const; });
    return { n, rings, rot, skip, bars, poly };
  }, [r]);
  return (
    <svg id={id} viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={`Generated emblem for the words: ${words || 'aether'}`} fill="none" stroke="#292B2D" strokeWidth="1.2">
      <circle cx="100" cy="100" r="92" />
      {Array.from({ length: g.rings }, (_, i) => <circle key={i} cx="100" cy="100" r={88 - i * 11} strokeDasharray={i % 2 ? '2 5' : undefined} />)}
      <polygon points={g.poly.map((p) => p.join(',')).join(' ')} stroke="#666D75" />
      {g.poly.map((p, i) => <line key={i} x1={p[0]} y1={p[1]} x2={g.poly[(i + g.skip) % g.n][0]} y2={g.poly[(i + g.skip) % g.n][1]} stroke="#9299A1" />)}
      {g.bars.map((b, i) => <line key={i} x1="100" y1="100" x2={100 + Math.cos((b.a * Math.PI) / 180) * b.l} y2={100 + Math.sin((b.a * Math.PI) / 180) * b.l} strokeWidth={b.w} stroke="#080808" />)}
      <circle cx="100" cy="100" r="3.5" fill="#A6DDF2" stroke="#080808" />
    </svg>
  );
}

export function EngineClient({ initialLook }: { initialLook?: string }) {
  const [lookId, setLookId] = useState(initialLook && lookById(initialLook) ? initialLook : 'meniscus-dress');
  const [saved, setSaved] = useState<Saved[]>([]);
  const [loaded, setLoaded] = useState<Overrides | undefined>(undefined);
  const [rev, setRev] = useState(0);
  const [msg, setMsg] = useState('');
  const [words, setWords] = useState('');
  const [meas, setMeas] = useState({ height: '', chest: '', waist: '', hip: '' });
  const file = useRef<HTMLInputElement>(null);
  useEffect(() => { setSaved(safe(() => JSON.parse(localStorage.getItem(KEY) || '[]') as Saved[], [])); setMeas(safe(() => JSON.parse(localStorage.getItem('aety-measure') || 'null') ?? { height: '', chest: '', waist: '', hip: '' }, { height: '', chest: '', waist: '', hip: '' })); }, []);
  const look = lookById(lookId)!;
  const persist = (list: Saved[]) => { setSaved(list); safe(() => localStorage.setItem(KEY, JSON.stringify(list)), null); };
  const save = (ov: Overrides) => { persist([{ schema: 'aety.engine.concept/1' as const, lookId, overrides: ov, savedAt: new Date().toISOString(), note: NOTE }, ...saved].slice(0, 20)); setMsg('Saved to this browser only.'); };
  const exportOne = (s: Saved) => { const b = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `aety-concept-${s.lookId}.json`; a.click(); URL.revokeObjectURL(a.href); };
  const load = (s: Saved) => { setLookId(s.lookId); setLoaded({ ...DEFAULT_OV, ...s.overrides }); setRev((r) => r + 1); setMsg(`Loaded ${lookById(s.lookId)?.name}.`); };
  const importFile = async (f: File) => {
    try { const j = JSON.parse(await f.text()) as Saved; if (j.schema !== 'aety.engine.concept/1' || !lookById(j.lookId) || typeof j.overrides !== 'object') throw new Error('bad'); const s = { ...j, overrides: { ...DEFAULT_OV, ...j.overrides } }; persist([s, ...saved].slice(0, 20)); load(s); } catch { setMsg('That file is not an AETY Engine concept (schema aety.engine.concept/1).'); }
  };
  const dlEmblem = () => { const el = document.getElementById('emblem-main'); if (!el) return; const b = new Blob([new XMLSerializer().serializeToString(el)], { type: 'image/svg+xml' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'aety-emblem.svg'; a.click(); URL.revokeObjectURL(a.href); };
  const saveMeas = (m: typeof meas) => { setMeas(m); safe(() => localStorage.setItem('aety-measure', JSON.stringify(m)), null); };
  return (
    <div className="a2-eng">
      <header className="a2-page-head">
        <p className="a2-mono">ÆTY ENGINE · EXPERIMENTAL · SOFTWARE THAT RUNS IN THIS BROWSER</p>
        <h1>PARAMETRIC GARMENT EDITOR</h1>
        <p className="a2-lede">Choose a look. Change its fold, density, ease, surface and colour. Save it on this device or export it as a file. The result is a visual concept mesh. It is not a pattern, and the engine does not yet know what can be made.</p>
        <p className="a2-warn">Built so that validated manufacturing constraints (cut width, bend radius, seam allowance, material limits) can be added later. Today it enforces none of them.</p>
      </header>
      <div className="a2-eng-pick">
        <label>LOOK<select value={lookId} onChange={(e) => { setLookId(e.target.value); setLoaded(undefined); setRev((r) => r + 1); }}>{LOOKS.map((l) => <option key={l.id} value={l.id}>{l.code} {l.name} (L0{l.level})</option>)}</select></label>
        <a className="a2-btn" href={`/look/${look.id}`}>DOSSIER →</a>
      </div>
      <LookStage key={`${lookId}-${rev}`} look={look} initialMode="ATELIER" modes={['ATELIER', 'ANATOMY', 'PATTERN', 'SCULPTURE']} onSave={save} initialOv={loaded} />
      <p className="a2-note" role="status">{msg}</p>
      <section className="a2-eng-grid" id="measure">
        <div>
          <h2>SAVED CONCEPTS</h2>
          {saved.length === 0 ? <p className="a2-note">Nothing saved yet. Use SAVE CONCEPT in the editor.</p> : (
            <ul className="a2-saved">{saved.map((s, n) => <li key={s.savedAt + n}><b>{lookById(s.lookId)?.name}</b><span className="a2-mono">{new Date(s.savedAt).toLocaleString()}</span>
              <button className="a2-link" onClick={() => load(s)}>OPEN</button> <button className="a2-link" onClick={() => exportOne(s)}>EXPORT JSON</button> <button className="a2-link" onClick={() => persist(saved.filter((_, k) => k !== n))}>DELETE</button></li>)}</ul>
          )}
          <input ref={file} type="file" accept="application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) importFile(f); e.target.value = ''; }} />
          <button className="a2-btn" onClick={() => file.current?.click()}>IMPORT JSON</button>
          <p className="a2-mono">FORMAT: aety.engine.concept/1 · look id, slider values, colourway, material. Stored only in your browser.</p>
        </div>
        <div>
          <h2>PERSONAL EMBLEM</h2>
          <label>THREE WORDS THAT MEAN SOMETHING TO YOU<input type="text" value={words} maxLength={60} onChange={(e) => setWords(e.target.value)} placeholder="e.g. river, glass, patience" /></label>
          <div className="a2-emblem"><Emblem words={words} id="emblem-main" />
            <div className="a2-emblem-mock" aria-label="Emblem applied to a ring seal, a woven patch and a hardware plate (illustrative mock-ups)">
              <div className="seal"><Emblem words={words} size={64} /></div><div className="patch"><Emblem words={words} size={52} /><i /></div><div className="plate"><Emblem words={words} size={40} /></div>
            </div></div>
          <button className="a2-btn" onClick={dlEmblem}>DOWNLOAD SVG</button>
          <p className="a2-mono">A PURE FUNCTION OF THE WORDS YOU TYPE. NOTHING ABOUT YOU IS MEASURED, SCORED OR INFERRED. IT NEVER LEAVES THIS PAGE.</p>
        </div>
        <div>
          <h2>MEASUREMENT NOTEBOOK</h2>
          <div className="a2-meas">{([['height', 'HEIGHT'], ['chest', 'CHEST'], ['waist', 'WAIST'], ['hip', 'HIP']] as const).map(([k, l]) => <label key={k}>{l} (CM)<input type="number" inputMode="decimal" min={0} value={meas[k]} onChange={(e) => saveMeas({ ...meas, [k]: e.target.value })} /></label>)}</div>
          <button className="a2-btn" onClick={() => saveMeas({ height: '', chest: '', waist: '', hip: '' })}>CLEAR</button>
          <p className="a2-mono">KEPT IN THIS BROWSER ONLY. THERE IS NO FIT SIMULATION. NUMBERS ARE FOR COMPARING WITH A SIZE CHART ONCE A PRODUCT HAS ONE. NO ACCOUNT, NO UPLOAD, NO PHOTO.</p>
        </div>
      </section>
    </div>
  );
}
