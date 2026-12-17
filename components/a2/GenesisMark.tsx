/**
 * GENESIS emblem. A single axis with two paired blades sweeping from a seed: one form that divides.
 * Duality, transformation, a split that is also one form. No wings, no gender symbols, no monogram.
 * Strokes only, so it survives small sizes and embroidery.
 */
export function GenesisMark({ size = 96, color = 'currentColor', stroke, title = 'ÆTY ONE emblem' }: { size?: number; color?: string; stroke?: number; title?: string }) {
  const w = stroke ?? Math.max(3, 8 - Math.log2(size / 16) * 1.2);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <title>{title}</title>
      <path d="M50 5 V95" />
      <path d="M50 58 C 28 54, 12 66, 10 92" />
      <path d="M50 58 C 72 54, 88 66, 90 92" />
      <path d="M50 74 C 38 72, 30 78, 28 92" />
      <path d="M50 74 C 62 72, 70 78, 72 92" />
      <circle cx="50" cy="58" r={Math.max(3, w * 0.8)} fill={color} stroke="none" />
    </svg>
  );
}
