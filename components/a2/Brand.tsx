import type { CSSProperties } from 'react';

/** Geometric Æ ligature: A's right leg lands on the E's spine, E's arms extend right. */
export function AeMark({ size = 32, stroke = 5, color = 'currentColor', title }: { size?: number; stroke?: number; color?: string; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="square" strokeLinejoin="miter">
      <path d="M36 6 L4 94" />
      <path d="M36 6 L60 94" />
      <path d="M16 64 H50" />
      <path d="M60 6 V94" />
      <path d="M36 6 H96" />
      <path d="M60 50 H90" />
      <path d="M60 94 H96" />
    </svg>
  );
}

export function Wordmark({ size = 22, style }: { size?: number; style?: CSSProperties }) {
  return (
    <span className="a2-wordmark" style={{ fontSize: size, ...style }} aria-label="ÆTY ONE">
      <AeMark size={size * 1.05} stroke={7} />
      <span aria-hidden>TY&nbsp;ONE</span>
    </span>
  );
}
