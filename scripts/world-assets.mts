// Single source of truth for every image/film the experience wants. Run: node --experimental-strip-types scripts/world-assets.mts [--check]
import fs from 'node:fs';
import path from 'node:path';
import { CAST } from '../lib/genesis/cast.ts';
import { LOOKS, FAMILIES } from '../lib/anatomy/looks.ts';
import { ARCHIVE } from '../lib/anatomy/archive.ts';
import { ENVS, DNA } from '../lib/world/environments.ts';

type Asset = { file: string; kind: 'image' | 'film'; aspect: string; size: string; group: string; composition: string; lighting: string; palette: string; ref: string; place: string; prompt: string };
const A: Asset[] = [];
const ROOT = process.cwd();
const COMMON = 'Photorealistic, restrained editorial photography. No text, no logos, no watermark, no neon, no cyberpunk, no HUD, no lens flare, no costume-party props. Natural materials and skin texture. Original fictional subject; resembles no real person or existing garment.';
const FILM = 'Locked-off or very slow camera, no shake, no cuts, no text, no neon, natural motion only, muted film grade, 8 seconds, 16:9.';
const name = (id: string) => CAST.find((c) => c.id === id)!;
const looksOfCast = (id: string) => name(id).wardrobe.map((w) => LOOKS.find((l) => l.id === w)!);

// A. People still missing
for (const id of ['sophiae', 'aenoch']) {
  const c = name(id);
  A.push({ file: `public/flow/portrait-${id}.webp`, kind: 'image', aspect: '16:9', size: '1600x900', group: 'People', composition: 'Shoulders-up studio portrait, subject slightly right of centre, eyes on the upper third line, neutral expression, grey studio wall.', lighting: 'Soft key from camera left, large source, gentle fill, matches the existing six portraits.', palette: 'Muted grey wall #C9CCCB, natural skin, wardrobe per spec.', ref: `Attach public/flow/portrait-lilith.webp for lighting and grade ONLY (not the face). Identity comes from the written spec below.`, place: `Hall of Inhabitants bay, /genesis/${id}, Ceremony cast list.`,
    prompt: `Studio portrait, shoulders up, of ${c.name}, a fictional adult aged ${c.age}: ${c.skin}; ${c.build}; ${c.face.join('; ')}; hair: ${c.hair}; eyes: ${c.eyes}. Wardrobe: ${id === 'sophiae' ? 'charcoal tailored jacket, round glasses' : 'glacial white translucent mesh collar'}. Plain grey studio backdrop, 85mm, shallow depth of field, calm direct gaze. ${COMMON}` });
}
const ENC: Record<string, string> = {
  adaem: 'Camera low, about knee height, tilted up: he is seen from below, standing at full height, his presence physical and monumental against the structure behind. Weight settled, hands relaxed, eyes level to the horizon, not to the lens.',
  evae: 'She is seen through a translucent membrane that hangs between camera and subject: soft diffusion that thins toward one side so her face resolves there; she is mid-turn, handling a living plant stem, unaware of the camera at first.',
  lilith: 'Face to face. Camera at exact eye height, centred, symmetrical. She looks directly into the lens, unhurried, without smiling. Nothing else competes with her gaze.',
  lucael: 'Backlit by a very bright source behind and above; his face is partly bleached by light but his eyes are sharp and catch it. He is seated on a single chair placed on a line on the floor, looking slightly past the lens.',
  kaein: 'Caught in motion: a wide, slightly low frame as he walks past the camera through the structure, mid-stride, cropped at the edges of the frame, slight natural motion blur in the far hand only.',
  aebel: 'An ordinary quiet moment, not a portrait: he is seated beside a tall window, reading a small bound book held in both hands, his gaze lowered to the page; through the window, out of focus, the unfamiliar towers of the civilisation. Warm natural window light on one side of his face. The camera is across the room and does not interrupt him.',
  sophiae: 'She is absorbed in something: examining a small preserved object under a lamp on a long table in front of layered archive shelves; her face is in three-quarter profile, concentrating. She has not noticed the camera.',
  aenoch: 'A very wide frame of a vast white architectural horizon at cloud level; the figure is small, standing at the far end of a long white platform, seen from a great distance, facing the horizon, back or three-quarter turned, clearly a human being, scale readable.',
};
// B. Rooms, empty and with the person
for (const e of ENVS) {
  const c = name(e.id);
  A.push({ file: `public/world/room-${e.id}.webp`, kind: 'image', aspect: '16:9', size: '2560x1440', group: 'Rooms', composition: `${e.scene} Leave the right third calm and uncluttered so type can sit over it.`, lighting: e.light, palette: e.palette, ref: `No person. Style reference: attach one finished room from this set once approved so the eight share a grade.`, place: `Background of /genesis/${e.id}; Hall bay hover; transition plate.`,
    prompt: `${e.scene} Shared architecture of the whole civilisation: ${DNA} ${e.light} Palette: ${e.palette} Materials: ${e.materials}. ${e.camera}. Architectural photography, deep focus. ${COMMON}` });
  const lk = looksOfCast(e.id)[0];
  A.push({ file: `public/world/full-${e.id}.webp`, kind: 'image', aspect: '3:4', size: '2400x3200', group: 'People in their rooms', composition: `Editorial frame with the room ${e.room} visible behind and around the subject, who is small enough to feel inside the architecture. ${ENC[e.id]} Movement character: ${c.movement}`, lighting: e.light, palette: e.palette, ref: `Attach public/flow/portrait-${e.id}.webp: keep the SAME face, hair and age exactly. Attach public/world/room-${e.id}.webp (once it exists) for the room.`, place: `/genesis/${e.id} hero; Hall bay (full-length crop); Ceremony chapter card.`,
    prompt: `Shared architecture of the whole civilisation: ${DNA} The same person as the attached portrait (${c.name}, ${c.age}, hair: ${c.hair.replace(/\.$/, '')}), standing in ${e.room}: ${e.scene.replace(/ No people\.$/, '')} Wearing a concept look in the spirit of "${lk.name}": ${lk.concept} ${e.light} Palette: ${e.palette} ${ENC[e.id]} Vertical frame, editorial campaign still. ${COMMON}` });
}
// C. Garment photography: 3 per look
for (const l of LOOKS) {
  const f = FAMILIES.find((x) => x.id === l.family)!;
  const still = l.family === 'artifact' || l.id.startsWith('find-');
  const owner = CAST.find((c) => c.wardrobe.includes(l.id));
  const mats = l.materials.join(', ');
  const subj = still ? `the object "${l.name}" (${l.concept}) on a low plinth` : `a torso and legs, face out of frame (crop at the collarbone), wearing "${l.name}": ${l.concept} Silhouette: ${l.silhouette.front.replace(/\.$/, '')}.`;
  const base = { kind: 'image' as const, group: 'Garments', palette: `${f.ground} ground, ${f.ink} shadow, ${f.accent} accent; garment in ${l.colorways[0]?.swatches.join(', ') ?? 'its stated colourway'}.`, ref: owner ? `Body type and styling from ${owner.name} (portrait public/flow/portrait-${owner.id}.webp, face NOT shown).` : 'No person; still life.', place: `Collections chapter ${f.no}, Gallery /gallery/${l.id}, Archives wall, /look/${l.id}.` };
  A.push({ ...base, file: `public/garments/${l.id}/hero.webp`, aspect: '4:5', size: '2000x2500', composition: `Front three-quarter, full garment, centred, generous negative space, seamless ${f.ground} studio sweep. Subject: ${subj}`, lighting: 'Large softbox from the left, subtle floor bounce, gentle shadow to the right; a single clean shadow, no gradient backdrop.', prompt: `Luxury fashion product photograph. ${subj.replace(/\.$/, '')}. Materials: ${mats}. Seamless ${f.ground} studio backdrop, 100mm, single soft key from the left, precise sharp detail, true colour. ${COMMON}` });
  A.push({ ...base, file: `public/garments/${l.id}/back.webp`, aspect: '4:5', size: '2000x2500', composition: `Rear view of the same garment, same framing and scale as hero.webp. ${l.silhouette.back}`, lighting: 'Identical to hero.webp.', prompt: `The same garment as the attached hero image seen from directly behind. ${l.silhouette.back} Same studio, same light, same framing. ${COMMON}` });
  A.push({ ...base, file: `public/garments/${l.id}/detail.webp`, aspect: '4:5', size: '2000x2500', composition: `Macro of the most characteristic construction detail: ${[...l.seams, ...l.structure, ...l.closures][0] ?? 'the main seam'}. Fill the frame, shallow depth.`, lighting: 'Raking side light to reveal surface texture.', prompt: `Extreme close-up of a construction detail of "${l.name}": ${[...l.seams.slice(0, 1), ...l.structure.slice(0, 1), ...l.closures.slice(0, 1)].join('; ')}. Materials: ${mats}. Raking light, 100mm macro, shallow depth. ${COMMON}` });
}
// D. Materials
for (const s of ARCHIVE) A.push({ file: `public/materials/${s.id}.webp`, kind: 'image', aspect: '1:1', size: '1600x1600', group: 'Materials', composition: `Macro still of ${s.name}: ${s.what} Fill the frame with the weave/finish, one fold or edge for scale.`, lighting: 'Raking light at 15 degrees to show surface relief; no colour cast.', palette: 'True material colour on a neutral fossil-ivory surface.', ref: 'No person.', place: 'Laboratory material stage; Gallery detail; /materials.', prompt: `Macro photograph of ${s.name}: ${s.what} ${s.qualities.join('; ')}. Raking light, 100mm macro, neutral surface. ${COMMON}` });
// E. Laboratory
const LAB = [['01-sketch', 'a drawn garment concept on paper: pencil elevation of a structured coat beside a cut paper pattern, on a worktable'], ['02-pattern', 'paper pattern pieces laid flat and chalk-marked on cutting table, a ruler, shears'], ['03-toile', 'a muslin toile pinned on a dress form, marked with pencil corrections'], ['04-material', 'a row of fabric and metal samples laid out with clips and tags (no readable text)'], ['05-construction', 'hands guiding fabric through an industrial sewing machine, close crop, no face'], ['06-fitting', 'the finished garment on a dress form under a single work light, tailor tools beside it']];
for (const [id, d] of LAB) A.push({ file: `public/lab/${id}.webp`, kind: 'image', aspect: '3:2', size: '2400x1600', group: 'Laboratory', composition: `${d}. Documentary, observational, one clear subject.`, lighting: 'Working daylight from a side window, even and honest.', palette: 'Petroleum green #343D35 environment, fossil ivory paper, titanium tools.', ref: 'No face. Hands only where noted.', place: `/laboratory stage ${id.slice(0, 2)}.`, prompt: `${d}. Petroleum-green studio wall, natural side light, 35mm, documentary still. ${COMMON}` });
// F. Archive timeline
for (const [y, d] of [['2026', 'a plain contemporary wardrobe: a grey wool coat and trousers'], ['2045', 'early structured outerwear: heat-set pleats and a raised collar'], ['2065', 'sculptural tailoring: a monumental coat with a cantilevered shoulder'], ['2085', 'fluid and translucent layers over a fitted base'], ['2100', 'a fully realised Genesis look: a sculpted shell collar in matte black with a fine metallic edge']]) A.push({ file: `public/archive/${y}.webp`, kind: 'image', aspect: '4:5', size: '2000x2500', group: 'Archives', composition: 'The same fictional adult in identical framing in all five: full length, front, centred, plain fossil-ivory wall, face included, neutral expression.', lighting: 'Even soft light, identical across the set.', palette: 'Fossil ivory #E8E4DB wall; garments per year.', ref: 'Use one fixed identity across all five: attach the first generated image to every following one.', place: '/archives timeline wall.', prompt: `Full-length fashion record photograph, year ${y}: ${d}. Same person, same pose, same wall and light as the other four. ${COMMON}` });
// G. Films (Google Flow). Start frame is the matching still wherever one exists.
const FLOWS: [string, string, string, string, string][] = [
  ['public/flow/arrival-corridor.mp4', 'Slow forward dolly down a narrow porcelain-white corridor that gradually turns to obsidian stone; at the far end one figure stands in a sculpted black collar, face turned toward camera.', 'Diffuse soft overhead light, porcelain to obsidian, no flare.', 'Porcelain #ECEAE4 to obsidian #0E100F, one trace of mercury.', 'Start frame: public/flow/lp-hero-lilith.webp (final frame). Character: LILITH.'],
  ['public/flow/ceremony-wide.mp4', 'Locked wide shot of an empty concrete hall with a long matte-black runway; one figure begins walking toward camera in a sculptural coat; no audience visible.', 'Single cold overhead source, long soft shadow beneath the walker.', 'Obsidian, charcoal, fossil ivory.', 'Character: LILITH. Start frame: public/world/room-lilith.webp.'],
  ['public/flow/ceremony-close.mp4', 'Close, low, tracking shot of a hem and boots crossing a matte floor, then the fabric settling; no face.', 'Hard but narrow side light, deep falloff.', 'Black, mercury edge light.', 'No face. Garment: AEGIS MANTLE hem.'],
  ['public/flow/ceremony-finale.mp4', 'Eight figures walk slowly in single file through a bare hall and stop, facing camera, in silence; the last to stop is the tallest.', 'Overhead soft light, calm.', 'Obsidian floor, ivory wall, each figure in their own palette.', 'All eight: attach each public/flow/portrait-<id>.webp; ÆNOCH last.'],
  ['public/flow/lab-hands.mp4', 'Hands cutting wool cloth along a chalk line on a table with long shears, then smoothing the cut edge.', 'Side window daylight.', 'Petroleum green, ivory, steel.', 'Hands only.'],
  ['public/flow/lab-seam.mp4', 'Macro of a seam passing under a sewing-machine needle, thread pulling taut.', 'Small work light, shallow depth.', 'Black cloth, white thread, steel.', 'No person.'],
  ['public/flow/lab-fitting.mp4', 'A dress form turns slowly on a stand under a single work light, a coat pinned with chalk marks.', 'Single warm work light.', 'Petroleum green wall, ivory muslin.', 'No person.'],
  ['public/flow/archive-walk.mp4', 'Slow dolly along a hall of plinths, each holding one garment from a different era, lit evenly; the camera never reaches the end.', 'Even gallery light.', 'Fossil ivory, titanium plinths.', 'No person. Garments: use archive stills as reference.'],
];
for (const [f, comp, light, pal, ref] of FLOWS) A.push({ file: f, kind: 'film', aspect: '16:9', size: '1920x1080, 8s, 24fps', group: 'Cinematic', composition: comp, lighting: light, palette: pal, ref, place: f.includes('ceremony') ? '/runway (Ceremony)' : f.includes('arrival') ? '/ (Arrival)' : f.includes('lab') ? '/laboratory' : '/archives', prompt: `${comp} ${light} ${FILM}` });
for (const id of ['aebel', 'sophiae', 'aenoch']) { const c = name(id); A.push({ file: `public/flow/clip-${id}.mp4`, kind: 'film', aspect: '16:9', size: '1920x1080, 8s, 24fps', group: 'Cinematic', composition: `Medium shot of ${c.name} in their room, starting still, then ${c.movement} They end looking toward camera.`, lighting: ENVS.find((e) => e.id === id)!.light, palette: ENVS.find((e) => e.id === id)!.palette, ref: `Start frame: public/world/full-${id}.webp (or portrait-${id}.webp). Keep the same face.`, place: `/genesis/${id}, Ceremony chapter.`, prompt: `${c.name}, ${c.age}, in ${ENVS.find((e) => e.id === id)!.room}: ${c.movement} ${FILM}` }); }
for (const e of ENVS) A.push({ file: `public/world/room-${e.id}.mp4`, kind: 'film', aspect: '16:9', size: '1920x1080, 8s, 24fps', group: 'Cinematic', composition: `${e.scene} Only the light and air move (dust, a curtain, reflected movement); no person. Imperceptibly slow push-in.`, lighting: e.light, palette: e.palette, ref: `Start frame: public/world/room-${e.id}.webp.`, place: `/genesis/${e.id} ambient loop; threshold transition into the room.`, prompt: `${e.scene} ${e.light} ${FILM}` });

// F2. Arrival keyframes (the three stages of the arrival, as stills; the film is built from these in Google Flow)
const ARRIVAL: [string, string, string][] = [
  ['1-departure', 'The familiar world dissolving: a plain porcelain-white contemporary room, shot from the visitor\'s eye height, the edges of the room already smearing and refracting as if seen through thick glass, depth collapsing toward a single vanishing point; a grey wool coat on a hook is the last recognisable object.', 'Flat overcast daylight turning cold and directional toward the vanishing point.'],
  ['2-threshold', 'First-person view walking down a long obsidian hall toward one tall pointed arch of pale light, its reflection doubling it in the polished floor; a single human-scale figure in a tapered coat stands under the arch, scale clear.', 'One narrow overhead cold light, the arch glowing as a structural material.'],
  ['3-contact', 'The arch has opened into a pale studio wall; Lilith stands close and centred, eye height, and has just noticed the visitor, her eyes meeting the lens, a faint change in her expression, nothing else in the frame.', 'Soft pale daylight, slight rim of cold light on the collar.'],
];
for (const [k, d, l] of ARRIVAL) A.push({ file: `public/world/arrival-${k}.webp`, kind: 'image', aspect: '16:9', size: '2560x1440', group: 'Arrival', composition: d, lighting: l, palette: 'Porcelain #ECEAE4 to obsidian #0E100F to pale studio grey; no colour accents.', ref: k.startsWith('3') ? 'Attach public/flow/portrait-lilith.webp: same face, hair and age exactly.' : 'Use public/world/room-lilith.webp (once it exists) as the architectural reference for keyframes 2 and 3.', place: '/ (Arrival). Also the start/end frames for the Google Flow arrival film.', prompt: `${d} ${l} ${k === '2-threshold' ? 'Shared architecture of the whole civilisation: ' + DNA : ''} Photorealistic cinematic still, 28mm, no text, no HUD, no neon, no lens flare. Original fictional subject; resembles no real person.` });


const PILOT_LOOKS = ['aegis-mantle', 'crane-coat', 'plinth-coat']; // one per pilot person: Lilith, Evæ, Adæm
const PILOT_MATS = ['titanium', 'organza', 'heavy-wool'];
const PILOT_FILES = [
  'public/flow/portrait-sophiae.webp', 'public/flow/portrait-aenoch.webp',
  'public/world/room-lilith.webp', 'public/world/room-evae.webp', 'public/world/room-adaem.webp',
  'public/world/full-lilith.webp', 'public/world/full-evae.webp', 'public/world/full-adaem.webp',
  ...PILOT_LOOKS.flatMap((l) => ['hero', 'back', 'detail'].map((v) => `public/garments/${l}/${v}.webp`)),
  'public/world/arrival-1-departure.webp', 'public/world/arrival-2-threshold.webp', 'public/world/arrival-3-contact.webp',
  ...PILOT_MATS.map((m) => `public/materials/${m}.webp`),
];

// reference-image dependencies for the pilot: what to attach before generating each file
const owner = (f: string) => { const m = f.match(/garments\/([^/]+)\//); return m ? CAST.find((c) => c.wardrobe.includes(m[1])) : undefined; };
const depsOf = (f: string): string[] => {
  let m: RegExpMatchArray | null;
  if ((m = f.match(/flow\/portrait-(\w+)\.webp/))) return ['None (text only). Once approved it becomes the identity reference for every later image of this person.'];
  if (f === 'public/world/room-lilith.webp') return ['public/brand/emblem-spire-alpha.webp, as the source of the arch and tapered-curve vocabulary only'];
  if ((m = f.match(/world\/room-(\w+)\.webp/))) return ['The APPROVED public/world/room-lilith.webp, as the style and architecture reference'];
  if ((m = f.match(/world\/full-(\w+)\.webp/))) return [`public/flow/portrait-${m[1]}.webp (identity: same face, hair, age)`, `The APPROVED public/world/room-${m[1]}.webp (the room)`];
  if ((m = f.match(/garments\/([^/]+)\/hero\.webp/))) return [`public/renders/${m[1]}.png as a silhouette guide only (it is a mannequin construction study, not a finished garment)`, owner(f) ? `public/flow/portrait-${owner(f)!.id}.webp for body type and styling only; the face stays out of frame` : 'None'];
  if ((m = f.match(/garments\/([^/]+)\/(back|detail)\.webp/))) return [`The APPROVED public/garments/${m[1]}/hero.webp (same garment, seams, material, colour)`, `public/renders/${m[1]}.png as a silhouette guide only`];
  if (f.endsWith('arrival-1-departure.webp')) return ['None (text only)'];
  if (f.endsWith('arrival-2-threshold.webp')) return ['The APPROVED public/world/room-lilith.webp'];
  if (f.endsWith('arrival-3-contact.webp')) return ['public/flow/portrait-lilith.webp (identity)', 'The APPROVED public/world/full-lilith.webp', 'The APPROVED public/world/arrival-2-threshold.webp (continuity of the architecture)'];
  if (f.includes('materials/')) return ['None (text only)'];
  return [];
};
const PILOT = PILOT_FILES.map((f) => A.find((a) => a.file === f)!);
const missingPilot = PILOT_FILES.filter((f) => !A.some((a) => a.file === f));
if (missingPilot.length) throw new Error('pilot files not in manifest: ' + missingPilot.join(', '));


// approval: a file in the right folder is NOT approved. Statuses live in lib/world/approval.json and gate what production shows.
const APPROVAL = 'lib/world/approval.json';
const STATUSES = ['awaiting-generation', 'generated', 'revision-required', 'approved', 'integrated'];
const prevApproval: Record<string, { status: string; at?: string; note?: string }> = fs.existsSync(APPROVAL) ? JSON.parse(fs.readFileSync(APPROVAL, 'utf8')) : {};
const setAt = process.argv.indexOf('--set');
if (setAt > -1) {
  const st = process.argv[setAt + 1]; const files = process.argv.slice(setAt + 2);
  if (!STATUSES.includes(st) || !files.length) { console.error('usage: --set <' + STATUSES.join('|') + '> <public/path.webp> ...'); process.exit(1); }
  for (const f of files) { if (!A.some((a) => a.file === f)) { console.error('not in manifest: ' + f); process.exit(1); } if ((st === 'generated' || st === 'approved' || st === 'integrated') && !fs.existsSync(path.join(process.cwd(), f))) { console.error('file does not exist yet, cannot be ' + st + ': ' + f); process.exit(1); } prevApproval[f] = { ...prevApproval[f], status: st, at: new Date().toISOString().slice(0, 10) }; }
  fs.writeFileSync(APPROVAL, JSON.stringify(Object.fromEntries(A.map((a) => [a.file, prevApproval[a.file] ?? { status: 'awaiting-generation' }])), null, 1)); console.log('set', files.length, 'to', st); process.exit(0);
}
fs.mkdirSync('lib/world', { recursive: true });
fs.writeFileSync(APPROVAL, JSON.stringify(Object.fromEntries(A.map((a) => [a.file, prevApproval[a.file] ?? { status: 'awaiting-generation' }])), null, 1));

// outputs
const status = (f: string) => fs.existsSync(path.join(ROOT, f)) ? 'EXISTS' : 'MISSING';
if (process.argv.includes('--check')) {
  const miss = A.filter((a) => status(a.file) === 'MISSING'); const by: Record<string, number> = {};
  for (const a of A) by[a.group + ' ' + status(a.file)] = (by[a.group + ' ' + status(a.file)] ?? 0) + 1;
  console.log(`${A.length - miss.length}/${A.length} assets present`); console.log(by);
  const st: Record<string, number> = {}; for (const a of A) { const k = prevApproval[a.file]?.status ?? 'awaiting-generation'; st[k] = (st[k] ?? 0) + 1; } console.log('approval status:', st);
  const stray = A.filter((a) => status(a.file) === 'EXISTS' && !['approved', 'integrated'].includes(prevApproval[a.file]?.status ?? '')); if (stray.length) console.log('present but NOT approved (production will not show these):', stray.map((a) => a.file));
} else {
  fs.mkdirSync('lib/world', { recursive: true });
  fs.writeFileSync('lib/world/manifest.json', JSON.stringify(A.map(({ prompt, composition, lighting, ref, ...r }) => r), null, 1));
  const groups = [...new Set(A.map((a) => a.group))];
  let md = `# ÆTY ONE: production prompts\n\nGenerated by \`scripts/world-assets.mts\` from the cast, the looks and the rooms: edit the data, re-run, never hand-edit. ${A.length} assets (${A.filter((a) => a.kind === 'image').length} ImageGen images, ${A.filter((a) => a.kind === 'film').length} Google Flow films).\n\nHow to use: generate in the group order below (rooms before people-in-rooms, hero before back/detail), save to the exact filename, then run \`node --experimental-strip-types scripts/world-assets.mts --check\`. **A file in the right folder is not approved.** Each asset has a status in \`lib/world/approval.json\` (awaiting-generation, generated, revision-required, approved, integrated). Production shows an asset only when it is approved or integrated; development shows generated files too so they can be reviewed. Change a status with \`node --experimental-strip-types scripts/world-assets.mts --set approved public/world/room-lilith.webp\`.\nImages: WebP at the size given (convert from PNG, quality 82). Films: MP4 H.264. Every asset is AI-generated: keep the on-page disclosure.\nHouse rule in every prompt: ${COMMON}\n`;
  const entry = (a: Asset) => `\n### \`${a.file}\`\n- **Tool:** ${a.kind === 'film' ? 'Google Flow (image-to-video where a start frame is named)' : 'ImageGen'}\n- **Aspect / size:** ${a.aspect}, ${a.size}\n- **Composition:** ${a.composition}\n- **Lighting:** ${a.lighting}\n- **Palette:** ${a.palette}\n- **Character / reference:** ${a.ref}\n- **Placement:** ${a.place}\n- **Prompt:**\n\n> ${a.prompt}\n`;
  md += `\n## PILOT BATCH: ${PILOT.length} assets, generate these first and nothing else\n\nPurpose: prove one visual language before scaling. Do not start the other ${A.length - PILOT.length} assets until gates 1 to 4 are passed.\n\n**Order and gates**\n1. Identities: the two missing portraits (Sophiæ, Ænoch). Gate: faces are distinct from the six existing portraits and from each other.\n2. Rooms: The Void, The Biosphere, The Foundry. Gate: all three share the architectural DNA (pointed arch, bilateral symmetry, one material junction, a human-scale door) yet read as different places. Attach the approved Void to the other two as the style reference.\n3. People in rooms: Lilith, Evæ, Adæm, each from their own portrait and room. Gate: same face as the portrait; the camera is the one written for that person (Lilith face to face, Evæ through the membrane, Adæm from below).\n4. Master looks (3 only, ${PILOT_LOOKS.join(', ')}): generate hero.webp first. **Approve the hero before generating back and detail**, and attach the approved hero to both. Gate: same seams, proportions, material and colour across all three views of each look. Only after all three looks pass may the other 24 looks start.\n5. Arrival keyframes (3), then material macros (3: ${PILOT_MATS.join(', ')}).\n\nNo paid API. These run in ChatGPT ImageGen (images) and Google Flow (the later arrival film, built from keyframes 1 to 3).\n`;
  for (const a of PILOT) md += entry(a).replace('- **Prompt:**', `- **Attach before generating:** ${depsOf(a.file).join('; ')}\n- **Prompt:**`);
  md += `\n---\n\n# Full manifest (all ${A.length}), grouped\n`;
  for (const g of groups) {
    md += `\n## ${g}\n`;
    for (const a of A.filter((x) => x.group === g)) md += entry(a);
  }
  fs.writeFileSync('docs/ASSET-PROMPTS.md', md);
  const q = (v: string) => '"' + v.replace(/"/g, '""') + '"';
  const pilotSet = new Set(PILOT_FILES);
  fs.writeFileSync('docs/ASSET-MANIFEST.csv', ['file,group,tool,aspect,size,pilot,status,attach_before_generating,placement', ...A.map((a) => [a.file, a.group, a.kind === 'film' ? 'Google Flow' : 'ImageGen', a.aspect, a.size, pilotSet.has(a.file) ? 'yes' : 'no', prevApproval[a.file]?.status ?? 'awaiting-generation', depsOf(a.file).join(' | '), a.place].map(q).join(','))].join('\n') + '\n');
  console.log('wrote', A.length, 'assets;', 'docs/ASSET-PROMPTS.md', fs.statSync('docs/ASSET-PROMPTS.md').size, 'bytes');
}
