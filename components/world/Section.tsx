import type { Env } from '@/lib/world/environments';

/**
 * An architectural section drawing of a room, used until its photograph exists.
 * It is a drawing, labelled as one: never presented as a finished environment.
 * Every room shares the same grammar: ground line, pointed arch, one material junction, a human figure for scale.
 */
type P = { w: number; h: number; cx: number; n?: number; kind: string };
const PARAM: Record<string, P> = {
  adaem: { w: 56, h: 68, cx: 80, n: 2, kind: 'columns' },
  evae: { w: 44, h: 60, cx: 84, kind: 'hanging' },
  lilith: { w: 26, h: 70, cx: 80, kind: 'mirror' },
  lucael: { w: 30, h: 56, cx: 80, kind: 'meridian' },
  kaein: { w: 34, h: 36, cx: 80, n: 3, kind: 'vault' },
  aebel: { w: 22, h: 40, cx: 92, kind: 'window' },
  sophiae: { w: 60, h: 62, cx: 80, n: 5, kind: 'nested' },
  aenoch: { w: 34, h: 58, cx: 118, kind: 'edge' },
};
const G = 70; // ground line
const arch = (cx: number, w: number, h: number, g = G) => {
  const x0 = cx - w / 2, x1 = cx + w / 2, hs = h - w * 0.866;
  return `M${x0} ${g}V${g - hs}A${w} ${w} 0 0 1 ${cx} ${g - h}A${w} ${w} 0 0 1 ${x1} ${g - hs}V${g}`;
};

export function Section({ env, className = '' }: { env: Env; className?: string }) {
  const p = PARAM[env.id]; const ink = env.ink; const ac = env.accent;
  const s = { stroke: ink, strokeWidth: 0.28, fill: 'none' } as const;
  const thin = { stroke: ink, strokeWidth: 0.14, fill: 'none', opacity: 0.55 } as const;
  const fig = (x: number, y = G) => <g {...s}><circle cx={x} cy={y - 8.9} r="0.85" /><path d={`M${x - 1.7} ${y}L${x - 1.1} ${y - 6.9}Q${x} ${y - 7.7} ${x + 1.1} ${y - 6.9}L${x + 1.7} ${y}Z`} /></g>;
  const body = (() => {
    switch (p.kind) {
      case 'columns': return <>
        {[0, 1, 2, 3].map((i) => { const x = 14 + i * 14; return <path key={i} {...thin} d={`M${x} ${G}L${x + 1.2} 6L${x + 2.4} ${G}`} />; })}
        <path {...s} d={arch(p.cx, p.w, p.h)} /><path {...thin} d={arch(p.cx, p.w - 6, p.h - 5)} />
        <rect x={40} y={G - 6} width={80} height={1.2} fill={ac} opacity=".5" /><path {...s} d={`M40 ${G - 6}H120`} />
        {[128, 138, 146].map((x) => <path key={x} {...thin} d={`M${x} ${G}V${G - 22}`} />)}
      </>;
      case 'hanging': return <>
        <path {...s} d={arch(p.cx, p.w, p.h)} />
        {[26, 40, 56, 72, 100, 114, 128].map((x, i) => <g key={x}><path {...thin} d={`M${x} 4V${14 + (i * 9) % 30}`} /><circle {...s} cx={x} cy={16 + (i * 9) % 30} r={1.6 + (i % 3) * .5} /></g>)}
        {[34, 48, 112, 122].map((x) => <rect key={x} x={x} y={8} width={6} height={50} fill={ac} opacity=".18" stroke={ink} strokeWidth=".12" />)}
        <path {...s} d={`M20 ${G - 3}H150`} />
      </>;
      case 'mirror': return <>
        <path {...s} d={arch(p.cx, p.w, p.h)} />
        <path {...thin} d={`M${p.cx - p.w / 2} ${G}V${G + 20}M${p.cx + p.w / 2} ${G}V${G + 20}`} />
        <g transform={`translate(0 ${2 * G}) scale(1 -1)`} opacity=".5"><path {...thin} strokeDasharray="1 1.2" d={arch(p.cx, p.w, p.h)} /></g>
        <rect x={0} y={G} width={160} height={20} fill={ac} opacity=".08" />
      </>;
      case 'meridian': return <>
        {[...Array(9)].map((_, i) => <path key={i} {...thin} d={`M80 ${G - 62}L${20 + i * 15} ${G}`} />)}
        <path {...s} d={`M20 ${G}A60 60 0 0 1 140 ${G}`} />
        <path {...s} d={`M80 ${G}V${G - 60}`} strokeDasharray="1.5 1" />
        <path {...s} d={arch(p.cx, p.w, p.h)} />
        <rect x={77.5} y={G - 5} width={5} height={5} {...s} />
      </>;
      case 'vault': return <>
        {[0, 1, 2].map((i) => <path key={i} {...(i ? thin : s)} d={arch(p.cx, p.w + (2 - i) * 22, p.h + (2 - i) * 10)} />)}
        {[22, 28, 34].map((y) => <path key={y} {...thin} d={`M10 ${y}H150`} />)}
        <rect x={34} y={G - 6} width={92} height={1.4} {...s} /><circle {...s} cx={140} cy={G - 6} r="4.5" />
      </>;
      case 'window': return <>
        <path {...s} d={`M30 ${G}V12H150V${G}`} /><path {...s} d={arch(p.cx, p.w, p.h, G - 10)} fill={ac} fillOpacity=".25" />
        <rect x={40} y={G - 7} width={34} height={7} {...s} /><path {...thin} d={`M44 ${G - 8}H70`} />
      </>;
      case 'nested': return <>
        {[...Array(p.n)].map((_, i) => <path key={i} {...(i ? thin : s)} d={arch(p.cx, p.w - i * 10, p.h - i * 9)} />)}
        <rect x={64} y={G - 4} width={32} height={2} {...s} />
        {[...Array(5)].map((_, i) => <path key={i} {...thin} d={`M14 ${G - 12 - i * 11}H44M116 ${G - 12 - i * 11}H146`} />)}
      </>;
      default: return <>
        <path {...s} d={arch(p.cx, p.w, p.h)} />
        <path {...thin} d={`M0 ${G - 18}H160`} /><rect x={0} y={G - 18} width={160} height={19} fill={ac} opacity=".1" />
        <path {...thin} d={`M60 ${G + 1}H150M72 ${G + 3}H150`} />
      </>;
    }
  })();
  return (
    <svg viewBox="0 0 160 90" role="img" className={`sect ${className}`} preserveAspectRatio="xMidYMid slice"
      aria-label={`Architectural section drawing of ${env.room}. A drawing, not a photograph.`}>
      <rect width="160" height="90" fill={env.bg} />
      <path d={`M0 ${G}H160`} stroke={ink} strokeWidth=".28" />
      {body}
      {fig(p.kind === 'edge' ? 128 : p.cx - p.w / 2 - 9)}
    </svg>
  );
}
