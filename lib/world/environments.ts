/**
 * The eight rooms of one civilisation. They share an architectural DNA (see DNA) and differ in material, light and scale.
 * Times of day are for cinematography prompts only and are never shown on the site.
 * Until a room's photograph exists the site shows an architectural section drawing of it, labelled as a drawing.
 */
export const DNA = 'One shared architecture: continuous seamless surfaces, tall pointed arches and tapered curves echoing the house emblem, strict bilateral symmetry, deep sculptural negative space, light used as a structural material, one clearly visible junction where two materials meet, and a human-scale doorway that makes the monumental volume legible.';
export type Env = {
  id: string; room: string; time: string;
  bg: string; ink: string; accent: string; hush: string;
  why: string; scene: string; light: string; palette: string; materials: string; camera: string;
};

export const ENVS: Env[] = [
  { id: 'adaem', room: 'The Foundry', time: '07:00', bg: '#2b2e31', ink: '#e8e4db', accent: '#9299a1', hush: '#969da4',
    why: 'Monumental, slow, exact: titanium columns that taper into arches, one long steel bench on the axis, the unfinished frames standing like ribs.',
    scene: 'A vast foundry hall: cast titanium columns taper upward into pointed arches, a board-marked concrete floor, one long raw-steel workbench running down the central axis, unfinished garment frames standing along the walls like ribs, a human-scale door at the left that shows how large the room is. No people.',
    light: 'Low early-morning light from one tall east window, raking across the table and board-marked concrete; cool, soft shadows, no sun disc, no haze.',
    palette: 'Charcoal #292B2D, titanium #9299A1, glacial white #F5F6F7 highlights.', materials: 'board-marked concrete, brushed titanium, raw steel, unfinished pale timber frames', camera: '35mm, eye height, one-point perspective, locked off' },
  { id: 'evae', room: 'The Biosphere', time: '10:00', bg: '#d6dcdd', ink: '#191b19', accent: '#a6ddf2', hush: '#515b5d',
    why: 'Curious and reaching: botanical life hung at every height inside translucent membranes, nothing fixed to the ground.',
    scene: 'A tall chamber hung with translucent membrane sheets in pale ice blue and ivory, suspended planters and trailing plants at different heights on fine cables, cuttings in glass vessels, curved tapering ribs overhead meeting in a pointed arch, soft light passing through the membranes, a human-scale doorway at the side. No people.',
    light: 'Even overcast daylight through glass; soft, shadowless, a little cool, with faint reflected green from leaves.',
    palette: 'Ice blue #A6DDF2, liquid mercury #C5C9CE, architectural beige #DDD3C2, muted leaf green.', materials: 'glass, galvanised steel frame, terracotta, paper, linen', camera: '35mm, slightly raised, gentle diagonal, locked off' },
  { id: 'lilith', room: 'The Void', time: '00:00', bg: '#0e100f', ink: '#e8e4db', accent: '#c5c9ce', hush: '#8a8f93',
    why: 'Defined by no one: reflective obsidian that gives no edge and no stage, so there is nowhere to be placed.',
    scene: 'Floor and walls of polished obsidian continuing without a visible edge, one tall pointed arch of pale light at the far end, its reflection doubling it in the floor so depth is ambiguous, no furniture, a human-scale threshold at one side. No people.',
    light: 'One narrow overhead cold light and a thin vertical slit of white light at the far right; deep shadows, restrained reflections.',
    palette: 'Absolute black #080808, obsidian #0E100F, liquid mercury #C5C9CE, a trace of ice blue.', materials: 'tinted mirror glass, polished basalt, blackened steel', camera: '28mm, centred symmetrical, slow push-in if filmed' },
  { id: 'lucael', room: 'The Meridian', time: '20:00', bg: '#eceeee', ink: '#191b19', accent: '#a6ddf2', hush: '#5f666a',
    why: 'Brilliant, observed, alone: silver surfaces that refract everything and one chair set on a line.',
    scene: 'A circular silver-walled observation hall under a faceted skylight that throws pale refracted bands of light across a polished silver floor, a single long meridian line inlaid down the centre, one dark chair at its end facing a tall pointed window, a human-scale doorway at the side. No people.',
    light: 'Last blue daylight through the glass roof, a cool even wash, soft reflections in the floor; city lights small and warm in the distance.',
    palette: 'Glacial white #F5F6F7, ice blue #A6DDF2, polished steel #666D75.', materials: 'glass, polished pale stone, brushed steel, one black leather chair', camera: '40mm, low and centred, locked off' },
  { id: 'kaein', room: 'The Undercroft', time: '17:00', bg: '#343d35', ink: '#e8e4db', accent: '#a99e8b', hush: '#b6ac9b',
    why: 'Blunt and practical: the machinery of the house left in plain view, workers\' tools in three languages.',
    scene: 'A low vaulted undercroft of pointed arches in worn concrete, exposed pipes, valves and cable trays overhead, a long workbench with industrial sewing machines under hanging work lights, petroleum-green painted steel, a heavy boxing bag on a chain, a human-scale iron door. No people.',
    light: 'Late afternoon sun through high windows and the half-open door, low amber shafts crossing dusty air; otherwise flat and working.',
    palette: 'Petroleum green #343D35, taupe #A99E8B, polished steel #666D75, charcoal #292B2D.', materials: 'painted steel, worn timber, canvas, hemp rope, oil-stained concrete', camera: '28mm, eye height, slightly off-centre, locked off' },
  { id: 'aebel', room: 'The Sanctuary', time: '16:00', bg: '#702e38', ink: '#e8e4db', accent: '#d9c7c0', hush: '#d9c7c0',
    why: 'Quiet and listening: warm stone and fabric you can touch, light that is simply there.',
    scene: 'A small warm limestone chamber with a single tall pointed-arch window pouring soft natural light, rough plaster walls, a stone bench with folded fabrics, wool throws and cushions, swatches draped over a low table, a human-scale wooden door ajar. No people.',
    light: 'Soft skylight falling in one pale rectangle on the floor; the rest of the room dim and warm.',
    palette: 'Oxblood #702E38, fossil ivory #E8E4DB, taupe #A99E8B, deep brown shadows.', materials: 'wool, felt, raw silk, linen, oak floor', camera: '35mm, low, calm, locked off' },
  { id: 'sophiae', room: 'The Memory Chamber', time: '11:00', bg: '#e8e4db', ink: '#191b19', accent: '#343d35', hush: '#605e58',
    why: 'Cross-referenced and patient: the civilisation kept in layers, each shelf a different decade.',
    scene: 'Concentric arched shelving receding in layers toward a central reading table, each tier holding glass-fronted cases of preserved garment fragments, swatches and bound notebooks (labels unreadable), warm even light, a human-scale doorway at the near left. No people.',
    light: 'Even, neutral overhead daylight; no dramatic shadows; slight warmth on the paper.',
    palette: 'Fossil ivory #E8E4DB, taupe #A99E8B, petroleum green #343D35 accents, surgical silver #A8A9A4.', materials: 'oak shelving, paper, cloth swatches, brass lamp, grey linoleum', camera: '35mm, one-point perspective down the hall, locked off' },
  { id: 'aenoch', room: 'The Horizon', time: '00:00', bg: '#f5f6f7', ink: '#191b19', accent: '#c5c9ce', hush: '#63686c',
    why: 'Serene and far: architecture at cloud level that dissolves into white.',
    scene: 'A floorless-looking white terrace at cloud level with a single tall pointed arch frame standing at its edge opening onto a sea of cloud, one low pale table, endless white in every direction, a tiny human-scale step down to the terrace. No people.',
    light: 'Soft white diffuse light from all sides, no cast shadows beyond a faint contact shadow; calm and bright.',
    palette: 'Glacial white #F5F6F7, liquid mercury #C5C9CE, ice blue #A6DDF2 trace.', materials: 'pale stone, cloud, one low table of pale wood', camera: '50mm, centred, horizon at one third, locked off' },
];
export const envById = (id: string) => ENVS.find((e) => e.id === id);

/** The civilisation as a place: eight rooms around one ring, clockwise from the top. Neighbours on the ring are neighbours in space. */
export const RING = ['aenoch', 'sophiae', 'lucael', 'lilith', 'kaein', 'aebel', 'adaem', 'evae'] as const;
export const ringStep = (id: string, d: 1 | -1) => { const i = RING.indexOf(id as (typeof RING)[number]); return RING[(i + d + RING.length) % RING.length]; };
