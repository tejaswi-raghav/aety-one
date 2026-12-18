'use client';
import { useEffect, useRef, useState } from 'react';
/**
 * LUCÆL is first met through glare, and the eyes adjust: the picture sharpens as the light drops.
 * The control is a native range input (keyboard, touch, screen reader). The glare eases down once by itself so he is visible; nothing else waits on a timer.
 * Under reduced motion or more-contrast the light starts low, so nobody has to operate anything to see him.
 */
export function Lamp({ children }: { children: React.ReactNode }) {
  const [lux, setLux] = useState(100); const prev = useRef(100); const [dir, setDir] = useState<'down' | 'up'>('down');
  const set = (v: number) => { setDir(v < prev.current ? 'down' : 'up'); prev.current = v; setLux(v); };
  useEffect(() => {
    // The eyes adjust on their own: the glare eases down once, and the visitor can raise it again.
    if (window.matchMedia('(prefers-reduced-motion: reduce), (prefers-contrast: more)').matches) { prev.current = 12; setLux(12); return; }
    const t = window.setTimeout(() => set(28), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`rm-lamp ${dir}`} style={{ '--lux': lux / 100 } as React.CSSProperties}>
      {children}
      <div className="rm-glare" aria-hidden="true" />
      <label className="rm-dim"><span>Light</span>
        <input type="range" min={0} max={100} step={5} value={lux} onChange={(e) => set(+e.target.value)} aria-valuetext={lux > 66 ? 'very bright' : lux > 33 ? 'bright' : lux > 10 ? 'dimmed' : 'low'} />
      </label>
    </div>
  );
}
