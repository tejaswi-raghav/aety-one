import type { Look } from '@/lib/anatomy/looks';

type Pt = [number, number];
const mirror = (half: Pt[]) => [...half, ...[...half].reverse().map(([x, y]) => [-x, y] as Pt)];
const d = (pts: Pt[], close = true) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L') + (close ? ' Z' : '');

type Garment = { outline: Pt[]; extra: string[]; marks: Pt[] };
const sleeveL = (top: Pt, len: number, w: number): Pt[] => [top, [top[0] - 34, top[1] + 18], [top[0] - 34 - len * 0.12, top[1] + len], [top[0] - 34 - len * 0.12 + w, top[1] + len + 4], [top[0] - 10, top[1] + 60]];

function build(flat: Look['flat']): Garment {
  switch (flat) {
    case 'sheath': return { outline: mirror([[-16, 0], [-60, 14], [-62, 60], [-50, 150], [-44, 205], [-52, 262], [-40, 430]]), extra: ['M-44 205 L44 205', 'M0 0 L0 430'], marks: [[-52, 150], [-30, 205], [0, 60], [-40, 430]] };
    case 'dress': return { outline: mirror([[-16, 0], [-58, 14], [-60, 60], [-46, 150], [-40, 200], [-70, 300], [-135, 430]]), extra: ['M-40 200 L40 200', 'M0 0 L0 430', 'M-30 200 L-70 430', 'M30 200 L70 430'], marks: [[-58, 40], [-40, 200], [-100, 430], [0, 120]] };
    case 'gown': return { outline: mirror([[-16, 0], [-56, 14], [-58, 60], [-44, 150], [-40, 205], [-90, 330], [-190, 450]]), extra: ['M-40 205 L40 205', 'M0 0 L0 450', 'M-20 205 L-80 450', 'M20 205 L80 450'], marks: [[-52, 70], [-40, 205], [-140, 440], [0, 130]] };
    case 'coat': return { outline: mirror([[-20, 0], [-82, 16], [-88, 70], [-92, 240], [-116, 440]]), extra: ['M0 0 L0 440', 'M-20 0 L-34 58 L0 90 L34 58 L20 0', 'M-82 16 L-150 44 L-166 300 L-136 306 L-90 90', 'M82 16 L150 44 L166 300 L136 306 L90 90'], marks: [[-60, 36], [0, 120], [-150, 200], [-100, 440]] };
    case 'saree': return { outline: mirror([[-16, 0], [-50, 10], [-52, 60], [-44, 90], [-40, 110], [-60, 230], [-100, 430]]), extra: ['M-40 110 L40 110', 'M-44 110 L40 330 L60 430', 'M-50 10 L50 60', 'M0 110 L0 430', 'M-10 130 L-18 430', 'M10 130 L18 430', 'M-24 130 L-40 430', 'M24 130 L40 430'], marks: [[-50, 10], [0, 110], [20, 330], [-90, 430]] };
    case 'bodywear': return { outline: mirror([[-16, 0], [-56, 12], [-52, 60], [-42, 150], [-44, 190], [-60, 260], [-96, 430]]), extra: ['M-44 190 L44 190', 'M0 190 L0 430', 'M0 0 L0 190'], marks: [[-50, 60], [-40, 190], [-80, 430], [0, 90]] };
    case 'jacket-trouser':
    default: return { outline: mirror([[-16, 0], [-74, 14], [-76, 70], [-72, 180], [-48, 184], [-50, 260], [-60, 430]]), extra: ['M0 0 L0 184', 'M-48 184 L48 184', 'M0 184 L0 262', 'M-74 14 L-140 40 L-152 290 L-124 296 L-80 90', 'M74 14 L140 40 L152 290 L124 296 L80 90'], marks: [[-60, 14], [0, 90], [-146, 190], [-56, 340]] };
  }
}

export function TechFlat({ look, accent = '#9299A1' }: { look: Look; accent?: string }) {
  const g = build(look.flat);
  const callouts = [...look.seams.map((t) => ['SEAM', t]), ...look.closures.map((t) => ['CLOSURE', t]), ...look.structure.map((t) => ['STRUCTURE', t])].slice(0, 6);
  const front = (
    <g>
      <path d={d(g.outline)} fill="rgba(245,246,247,0.7)" stroke="#292B2D" strokeWidth="1.4" strokeLinejoin="round" />
      {g.extra.map((p, i) => <path key={i} d={p} fill="none" stroke="#666D75" strokeWidth="0.8" strokeDasharray={i % 2 ? '3 3' : undefined} />)}
      {g.marks.map((m, i) => <g key={i}><circle cx={m[0]} cy={m[1]} r="9" fill="#F5F6F7" stroke={accent} strokeWidth="1" /><text x={m[0]} y={m[1] + 3} textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#292B2D">{i + 1}</text></g>)}
    </g>
  );
  return (
    <figure className="a2-flat">
      <svg viewBox="0 0 900 560" role="img" aria-label={`Technical flat drawing of ${look.name}, front and back. Conceptual construction diagram.`}>
        <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#C5C9CE" strokeWidth="0.4" /></pattern></defs>
        <rect width="900" height="560" fill="url(#grid)" />
        <g transform="translate(215 60)">{front}<text y="478" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#666D75">FRONT / {look.code}</text></g>
        <g transform="translate(530 60)">
          <g transform="scale(1 1)">
            <path d={d(g.outline)} fill="rgba(245,246,247,0.7)" stroke="#292B2D" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M0 0 L0 300" stroke="#666D75" strokeWidth="0.8" strokeDasharray="3 3" />
            <path d="M-34 0 Q0 30 34 0" fill="none" stroke="#666D75" strokeWidth="0.8" />
            {g.extra.slice(1, 3).map((p, i) => <path key={i} d={p} fill="none" stroke="#666D75" strokeWidth="0.8" />)}
          </g>
          <text y="478" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#666D75">BACK</text>
        </g>
        <g transform="translate(700 70)" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#292B2D">
          <text fontSize="9" fill="#666D75" letterSpacing="1">CONSTRUCTION NOTES</text>
          {callouts.map(([k, t], i) => <g key={i} transform={`translate(0 ${24 + i * 46})`}><circle cx="6" cy="-3" r="7" fill="none" stroke={accent} /><text x="3" y="0" fontSize="8.5">{i + 1}</text><text x="20" y="-4" fill="#666D75">{k}</text><foreignObject x="20" y="0" width="170" height="40"><div style={{ fontSize: 9.5, lineHeight: 1.25 }}>{t}</div></foreignObject></g>)}
        </g>
        <text x="20" y="544" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#666D75">CONCEPT DIAGRAM — NOT A PRODUCTION PATTERN — DIMENSIONS TO BE DEVELOPED AT PATTERN STAGE</text>
      </svg>
    </figure>
  );
}
