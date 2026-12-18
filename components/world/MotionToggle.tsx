'use client';

import { useEffect, useState } from 'react';
import { MOTION_EVENT, motionPaused } from './Film';

/** The one control for all moving footage on the site. Starts paused for reduced-motion and save-data visitors; the choice lasts for the session. */
export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    let stored: string | null = null;
    try { stored = sessionStorage.getItem('aety-motion'); } catch {}
    if (stored) document.documentElement.dataset.motion = stored;
    const p = motionPaused();
    document.documentElement.dataset.motion = p ? 'paused' : 'playing';
    setPaused(p);
    window.dispatchEvent(new Event(MOTION_EVENT));
  }, []);
  function toggle() {
    const next = !paused;
    document.documentElement.dataset.motion = next ? 'paused' : 'playing';
    try { sessionStorage.setItem('aety-motion', next ? 'paused' : 'playing'); } catch {}
    setPaused(next);
    window.dispatchEvent(new Event(MOTION_EVENT));
  }
  return <button type="button" className="mo-btn" aria-pressed={paused} onClick={toggle}>{paused ? 'Play footage' : 'Pause footage'}</button>;
}
