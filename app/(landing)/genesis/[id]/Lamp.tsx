'use client';
import { useState } from 'react';
/** LUCÆL is first met through glare. The button lowers the light; nothing waits on a timer. */
export function Lamp({ children }: { children: React.ReactNode }) {
  const [low, setLow] = useState(false);
  return (
    <div className={`rm-lamp${low ? ' low' : ''}`}>
      {children}
      <div className="rm-glare" aria-hidden="true" />
      <button type="button" className="rm-dim" onClick={() => setLow(!low)} aria-pressed={low}>{low ? 'Raise the light' : 'Lower the light'}</button>
    </div>
  );
}
