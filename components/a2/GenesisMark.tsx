/**
 * GENESIS emblem. A lens (two arcs that meet) pierced by one axis, with a seed at the centre: a form that opens and is
 * crossed by a single line. Duality and transformation. No wings, no gender symbols, no monogram.
 * Strokes only, so it survives small sizes and embroidery.
 */
export function GenesisMark({ size = 96, color = 'currentColor', stroke, title = 'ÆTY ONE emblem' }: { size?: number; color?: string; stroke?: number; title?: string }) {
  const w = stroke ?? Math.max(3, 8 - Math.log2(size / 16) * 1.2);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <title>{title}</title>
      {/* a lens (two arcs meeting at a seed point), pierced by one axis that starts above it and ends below it */}
      <path d="M50 20 C 18 38, 18 62, 50 80 C 82 62, 82 38, 50 20 Z" />
      <path d="M50 4 V96" />
      <circle cx="50" cy="50" r={Math.max(3.5, w * 0.9)} fill={color} stroke="none" />
    </svg>
  );
}
