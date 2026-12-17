'use client';

import { useEffect, useRef, useState } from 'react';

export function LandingRunway() {
  const ref = useRef<HTMLVideoElement>(null);
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)'); setMotion(!q.matches);
    const h = () => setMotion(!q.matches); q.addEventListener('change', h); return () => q.removeEventListener('change', h);
  }, []);
  useEffect(() => { const v = ref.current; if (!v) return; if (motion) v.play().catch(() => {}); else v.pause(); }, [motion]);
  return (
    <section className="lp-runway" aria-labelledby="rw">
      <video ref={ref} className="lp-rw-film" src="/flow/clip-lilith.mp4" poster="/flow/poster-lilith.jpg" muted loop playsInline preload="none" aria-hidden="true" />
      <div className="lp-rw-text">
        <h2 id="rw">The runway</h2>
        <a className="lp-arrow light" href="/runway">Watch the show</a>
        <p className="lp-fine light">AI-generated concept film. Not a live simulation.</p>
      </div>
    </section>
  );
}
