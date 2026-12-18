'use client';
import { useEffect, useRef, useState } from 'react';
/**
 * LUCÆL is first met through glare, and the eyes adjust: the picture sharpens as the light drops.
 * The control is a native range input (keyboard, touch, screen reader). Nothing waits on a timer.
 * Under reduced motion or more-contrast the light starts low, so nobody has to operate anything to see her.
 */
export function Lamp({ children }: { children: React.ReactNode }) {
  const [lux, setLux] = useState(100); const prev = useRef(100); const [dir, setDir] = useState<'down' | 'up'>('down');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (prefers-contrast: more)').matches) setLux(12);
  }, []);
  const set = (v: number) => { setDir(v < prev.current ? 'down' : 'up'); prev.current = v; setLux(v); };
  return (
    <div className={`rm-lamp ${dir}`} style={{ '--lux': lux / 100 } as React.CSSProperties}>
      {children}
      <div className="rm-glare" aria-hidden="true" />
      <label className="rm-dim"><span>Light</span>
        <input type="range" min={0} max={100} step={1} value={lux} onChange={(e) => set(+e.target.value)} aria-valuetext={lux > 66 ? 'very bright' : lux > 33 ? 'bright' : lux > 10 ? 'dimmed' : 'low'} />
      </label>
    </div>
  );
}
