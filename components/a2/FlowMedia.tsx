'use client';

import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './LookStage';
import { AI_LABEL } from '@/lib/genesis/media';

/** Probes for the file first; renders nothing when it has not been added. */
export function useExists(src: string | undefined) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!src) return; let live = true;
    fetch(src, { method: 'HEAD' }).then((r) => { if (live) setOk(r.ok && !(r.headers.get('content-type') || '').includes('text/html')); }).catch(() => {});
    return () => { live = false; };
  }, [src]);
  return ok;
}

export function FlowVideo({ src, label = AI_LABEL, className = '', active = true, poster }: { src: string; label?: string; className?: string; active?: boolean; poster?: string }) {
  const ok = useExists(src); const reduced = usePrefersReducedMotion(); const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { const v = ref.current; if (!v) return; if (active && !reduced) v.play().catch(() => {}); else v.pause(); }, [active, reduced, ok]);
  if (!ok) return null;
  return (
    <figure className={`flowv ${className}`}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" controls={reduced} aria-label={label} />
      <figcaption className="a2-mono">{label}</figcaption>
    </figure>
  );
}

export function FlowImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const ok = useExists(src);
  if (!ok) return null;
  return <figure className={`flowi ${className}`}><img src={src} alt={alt} loading="lazy" /><figcaption className="a2-mono">{AI_LABEL.replace('FILM', 'IMAGE')}</figcaption></figure>;
}
