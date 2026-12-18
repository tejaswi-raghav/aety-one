'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ENVS, RING } from '@/lib/world/environments';
import { CAST } from '@/lib/genesis/cast';

/** Where you are in the civilisation: eight rooms around one ring. The ordinary navigation stays in the bar. */
export function RingMap({ open, onClose }: { open: boolean; onClose: () => void }) {
  const here = usePathname()?.split('/')[2] ?? '';
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open) (box.current?.querySelector<HTMLElement>('a[aria-current]') ?? box.current?.querySelector<HTMLElement>('a'))?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return;
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>('a[href], button')]; if (!f.length) return;
      const a = document.activeElement as HTMLElement;
      if (e.shiftKey && (a === f[0] || !box.current.contains(a))) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (a === f[f.length - 1] || !box.current.contains(a))) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener('keydown', trap); return () => document.removeEventListener('keydown', trap);
  }, [open]);
  if (!open) return null;
  const R = 150, C = 200;
  const pts = RING.map((id, i) => { const a = (i * 45 - 90) * Math.PI / 180; return { id, x: C + R * 1.18 * Math.cos(a), y: C + R * Math.sin(a), e: ENVS.find((e) => e.id === id)!, c: CAST.find((c) => c.id === id)! }; });
  return (
    <div className="rmap" ref={box} role="dialog" aria-modal="true" aria-label="Map of the eight rooms">
      <button type="button" className="rmap-x" onClick={onClose}>Close map</button>
      <svg viewBox="-20 0 440 400" role="group" aria-label="The eight rooms, clockwise from the top">
        <ellipse cx={C} cy={C} rx={R * 1.18} ry={R} fill="none" stroke="currentColor" strokeOpacity=".35" strokeDasharray="2 5" />
        <ellipse cx={C} cy={C} rx={R * .58} ry={R * .48} fill="none" stroke="currentColor" strokeOpacity=".5" />
        {pts.map((p) => <line key={p.id} x1={C} y1={C} x2={p.x} y2={p.y} stroke="currentColor" strokeOpacity=".16" />)}
        <path d={`M${C} ${C - 54} Q${C + 6} ${C - 6} ${C + 54} ${C} Q${C + 6} ${C + 6} ${C} ${C + 54} Q${C - 6} ${C + 6} ${C - 54} ${C} Q${C - 6} ${C - 6} ${C} ${C - 54}Z`} fill="currentColor" />
        {pts.map((p) => (
          <a key={p.id} href={`/genesis/${p.id}`} aria-current={here === p.id ? 'page' : undefined} onClick={onClose}>
            <circle cx={p.x} cy={p.y} r={here === p.id ? 9 : 6} fill={p.e.bg} stroke="currentColor" strokeWidth={here === p.id ? 2.5 : 1.2} />
            <text x={p.x} y={p.y + (p.y < C - 10 ? -17 : p.y > C + 10 ? 24 : 24)} textAnchor="middle" fontSize="11" fill="currentColor">{p.e.room.replace('The ', '').toUpperCase()}</text>
            <text x={p.x} y={p.y + (p.y < C - 10 ? -30 : p.y > C + 10 ? 36 : 36)} textAnchor="middle" fontSize="9" fill="currentColor" opacity=".6">{p.c.name}</text>
          </a>
        ))}
      </svg>
      <p className="rmap-note">Schematic of how the rooms are arranged. Each room links to its inhabitant.</p>
    </div>
  );
}
