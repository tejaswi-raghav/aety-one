'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

/**
 * Looping concept footage, behaved. One site-wide pause control (MotionToggle) governs every film: footage plays only while it is on
 * screen, never plays at all for visitors who ask for reduced motion or save data, and shows its still frame instead.
 * The clips carry no audio track, so there is no sound control to offer.
 */
export const MOTION_EVENT = 'aety-motion';

export function motionPaused(): boolean {
  const d = document.documentElement.dataset.motion;
  if (d) return d === 'paused';
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!nav.connection?.saveData;
}

export function Film({ src, poster, className, style, play, hold }: { src: string; poster: string; className?: string; style?: CSSProperties; play?: boolean; hold?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const want = useRef<boolean | undefined>(play);
  want.current = play;
  const sync = useRef<() => void>(() => {});
  useEffect(() => {
    const v = ref.current; if (!v) return;
    let seen = false;
    sync.current = () => {
      const on = (want.current ?? seen) && !hold && !motionPaused();
      if (on) v.play().catch(() => {}); else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync.current(); }, { threshold: 0.08 });
    io.observe(v);
    const f = () => sync.current();
    window.addEventListener(MOTION_EVENT, f);
    return () => { io.disconnect(); window.removeEventListener(MOTION_EVENT, f); v.pause(); };
  }, [hold]);
  useEffect(() => { sync.current(); }, [play]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className={className} style={style} />;
}
