import type { FamilyId } from './builders';
import type { MatKey } from './materials';

export type Level = 1 | 2 | 3;
export const LEVELS: Record<Level, { code: string; name: string; status: string; blurb: string }> = {
  1: { code: 'L01', name: 'READY-TO-WEAR', status: 'DEVELOPABLE', blurb: 'Established textile and garment-construction methods. Not yet produced.' },
  2: { code: 'L02', name: 'EXPERIMENTAL ATELIER', status: 'PROTOTYPE REQUIRED', blurb: 'Limited production with structural textiles, custom hardware and advanced fabrication. Not yet produced.' },
  3: { code: 'L03', name: 'SPECULATIVE COUTURE', status: 'DIGITAL ONLY', blurb: 'Impossible silhouettes and future materials. Exists only as a digital visualisation.' },
};

export type Family = {
  id: FamilyId; no: string; name: string; tagline: string; brief: string; accent: string; ground: string; ink: string;
  keywords: string[]; layout: 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h'; hero: MatKey;
};

export const FAMILIES: Family[] = [
  { id: 'exoskeleton', no: '01', name: 'EXOSKELETON', tagline: 'The frame worn on the outside.', brief: 'Rib-like frameworks, vertebral backpieces and pelvic arcs laid over soft sheaths. Structure is the ornament; cloth is what it hangs from.', accent: '#9299A1', ground: '#E9EBED', ink: '#292B2D', keywords: ['COSTAL', 'VERTEBRAL', 'PELVIC', 'SCAPULAR'], layout: 'a', hero: 'brushed' },
  { id: 'origami', no: '02', name: 'ORIGAMI', tagline: 'Flat until it is not.', brief: 'Tessellated folds, asymmetric hems and net-to-form construction. Every silhouette begins as a drawing that can be laid on a table.', accent: '#DDD3C2', ground: '#F5F6F7', ink: '#292B2D', keywords: ['TESSELLATION', 'CREASE', 'NET', 'PANEL'], layout: 'b', hero: 'paper' },
  { id: 'mercury', no: '03', name: 'MERCURY', tagline: 'Surface in flow.', brief: 'Metal-coated and chrome-finished forms that read as liquid. Comfort is solved first: the metal is the finish, not the load.', accent: '#C5C9CE', ground: '#DDE1E5', ink: '#080808', keywords: ['MENISCUS', 'DRIP', 'COATING', 'POUR'], layout: 'c', hero: 'chrome' },
  { id: 'cryogen', no: '04', name: 'CRYOGEN', tagline: 'Frozen light you can fold.', brief: 'Translucent layers, crystalline geometry and ice-blue transmission. The coat is a window; the body behind it is part of the composition.', accent: '#A6DDF2', ground: '#EDF5F9', ink: '#292B2D', keywords: ['TRANSMISSION', 'FACET', 'IRIDESCENCE', 'ICICLE'], layout: 'd', hero: 'ice' },
  { id: 'monolith', no: '05', name: 'MONOLITH', tagline: 'Tailoring at the scale of buildings.', brief: 'Monumental coats, cantilevered shoulders and modular trousers in charcoal, titanium, steel and architectural beige. Gender-inclusive by cut.', accent: '#666D75', ground: '#DDD3C2', ink: '#080808', keywords: ['PLINTH', 'CANTILEVER', 'SLAB', 'LOAD'], layout: 'e', hero: 'charcoal' },
  { id: 'ananta', no: '06', name: 'ANANTA', tagline: 'Drape, computed.', brief: 'A study of Indian draping — the sari, the pleat, the pallu — through computational geometry. Studies only: the craft traditions it looks at are to be developed with artisans, not replaced by them.', accent: '#A99E8B', ground: '#F1EBE0', ink: '#292B2D', keywords: ['PLEAT', 'PALLU', 'BORDER', 'DRAPE'], layout: 'f', hero: 'irid' },
  { id: 'lattice', no: '07', name: 'LATTICE', tagline: 'Structure without surface.', brief: 'Diagrids, cellular cages and parametric networks. Cloth is reduced to the minimum the structure needs.', accent: '#A6DDF2', ground: '#F5F6F7', ink: '#080808', keywords: ['DIAGRID', 'CELL', 'NODE', 'PARAMETER'], layout: 'g', hero: 'steel' },
  { id: 'artifact', no: '08', name: 'ARTIFACT', tagline: 'Recovered from a future.', brief: 'Eyewear, cuffs, collars, rings, belts and carry objects that look excavated rather than designed.', accent: '#C5C9CE', ground: '#E3E6E9', ink: '#080808', keywords: ['OPTIC', 'CUFF', 'RELIC', 'MODULE'], layout: 'h', hero: 'chrome' },
  { id: 'vanguard', no: '09', name: 'VANGUARD', tagline: 'Dressed to be seen from a rooftop.', brief: 'Androgynous hero-wear for a future that expects to be looked at: shoulder fins, tether harnesses, gauntlets and mantles on cuts that ignore gender. Silhouette first, then hardware. Concept designs: no cape has ever flown.', accent: '#C5C9CE', ground: '#E4E7EA', ink: '#080808', keywords: ['MANTLE', 'GAUNTLET', 'TETHER', 'EMBLEM'], layout: 'c', hero: 'titanium' },
];
export const familyById = (id: FamilyId) => FAMILIES.find((f) => f.id === id)!;

export type BomLine = { item: string; spec: string };
export type Look = {
  id: string; n: number; code: string; name: string; family: FamilyId; level: Level; hero: boolean;
  concept: string;
  silhouette: { front: string; back: string; side: string };
  flat: 'sheath' | 'coat' | 'jacket-trouser' | 'dress' | 'saree' | 'bodywear' | 'gown';
  materials: string[]; colorways: { name: string; swatches: string[] }[];
  seams: string[]; closures: string[]; structure: string[]; accessories: string[]; styling: string; motion: string;
  extraBom: BomLine[]; prototype: string[]; note?: string;
};

const cw = (...a: [string, string[]][]) => a.map(([name, swatches]) => ({ name, swatches }));

export const LOOKS: Look[] = [
  {
    id: 'rib-line-set', n: 1, code: 'AE-01', name: 'RIB LINE SET', family: 'exoskeleton', level: 1, hero: false,
    concept: 'The everyday translation of the exoskeleton: rib geometry as raised piping on a bonded knit, with no rigid structure at all.',
    silhouette: { front: 'Slim column; rib arcs travel from sternum to side seam.', back: 'Plain back with a single spinal piping line.', side: 'Straight line, long sleeve, narrow trouser.' },
    flat: 'jacket-trouser', materials: ['Double-faced stretch knit', 'Bonded TPU piping', 'Technical twill trouser'], colorways: cw(['Charcoal / Ice', ['#292B2D', '#A6DDF2']], ['Titanium / White', ['#9299A1', '#F5F6F7']], ['Black / Steel', ['#080808', '#666D75']]),
    seams: ['Bonded flatlock seams', 'Heat-welded piping channels'], closures: ['Concealed back-neck zip', 'Elastic waist with drawcord'], structure: ['Piping only (soft)'], accessories: ['Steel platform boot'], styling: 'Worn tight and monochrome, with a single metallic accessory.', motion: 'Piping stretches with the knit; no hinge points.',
    extraBom: [{ item: 'TPU piping, 4 mm profile', spec: 'Supplier TBD' }], prototype: ['Wear test of piping adhesion after repeated stretch', 'Wash-care validation of bonded seams'],
  },
  {
    id: 'costal-architecture', n: 2, code: 'AE-02', name: 'COSTAL ARCHITECTURE', family: 'exoskeleton', level: 2, hero: true,
    concept: 'A satin column dress under a floating rib frame, vertebral backpiece and pelvic crest arcs. The frame is the garment; the dress is its support.',
    silhouette: { front: 'Open rib arcs framing the chest, sternum plate on centre front.', back: 'Spine of articulated vertebrae from neck to waist.', side: 'Frame stands off the body; column skirt tapers to a narrow hem.' },
    flat: 'sheath', materials: ['Silk-feel satin (recycled polyester candidate)', 'Flexible TPU rib elements', 'Aluminium-clad or titanium-finish trim', 'Cast-metal vertebrae (small-batch)'], colorways: cw(['Titanium on Black', ['#9299A1', '#080808']], ['Steel on Black', ['#8d949b', '#080808']], ['Ice frame on Black', ['#A6DDF2', '#080808']]),
    seams: ['Princess seams with boned channels', 'Frame attached through reinforced bar-tacked tabs'], closures: ['Hidden back zip under spine', 'Magnetic frame clasps (research)'], structure: ['Eleven rib arcs on flexible spine strap', 'Sternum plate', 'Fourteen-segment spine', 'Pelvic crest arcs'], accessories: ['Stainless platform boot'], styling: 'Hair off the neck so the spine reads. Nothing else on the torso.', motion: 'Frame is fixed to a harness at the shoulders and waist; ribs flex slightly with breathing.',
    extraBom: [{ item: 'Rib frame (TPU core)', spec: 'Profile and cladding TBD' }, { item: 'Spine segments', spec: 'Cast or CNC, material TBD' }, { item: 'Harness webbing + magnets', spec: 'Supplier TBD' }], prototype: ['Frame mock-up in lightweight polymer to test weight and movement', 'Reach, sitting and breathing test', 'Edge, pinch and magnet-safety review'],
  },
  {
    id: 'ossuary-gown', n: 3, code: 'AE-03', name: 'OSSUARY GOWN', family: 'exoskeleton', level: 3, hero: false,
    concept: 'A sheer gown whose skeletal frames detach and orbit the wearer. A study of structure as weather.',
    silhouette: { front: 'Full organza skirt; three rib cages at different radii.', back: 'Spine unseen: it has left the body.', side: 'Concentric frames tilt out of phase.' },
    flat: 'gown', materials: ['Digital organza', 'Impossible: floating metal'], colorways: cw(['Brushed', ['#C5C9CE', '#9299A1']], ['Ice', ['#A6DDF2', '#F5F6F7']], ['Black', ['#080808', '#666D75']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['Detached frames (no physical analogue)'], accessories: ['Chrome platform boot'], styling: 'Presented only as film and 3D.', motion: 'Frames rotate at different rates.',
    extraBom: [], prototype: ['Not a physical project. Used as a research image for L02 frame design.'], note: 'Digital-only: the detached frames do not exist as wearable structures.',
  },
  {
    id: 'tessera-set', n: 4, code: 'AE-04', name: 'TESSERA SET', family: 'origami', level: 1, hero: false,
    concept: 'A cropped box jacket and an asymmetric tessellated skirt, heat-set into permanent folds.',
    silhouette: { front: 'Boxy cropped jacket over a skirt that drops on one side.', back: 'Skirt hem is longest at the back left.', side: 'Skirt stands off the leg in faceted planes.' },
    flat: 'jacket-trouser', materials: ['Heat-set pleatable technical polyester', 'Recycled polyester twill', 'Stretch knit base layer'], colorways: cw(['Glacial / Taupe', ['#F5F6F7', '#A99E8B']], ['Beige / Glacial', ['#DDD3C2', '#F5F6F7']], ['Ice / Taupe', ['#A6DDF2', '#A99E8B']]),
    seams: ['Pressed-open seams', 'Pleat lines heat-set before assembly'], closures: ['Concealed side zip', 'Snap-front jacket'], structure: ['Heat-set fold pattern'], accessories: ['Charcoal platform boot'], styling: 'Keep the base layer tonal so the folds do the work.', motion: 'The skirt springs back to its fold lines.',
    extraBom: [{ item: 'Heat-set pleated yardage', spec: 'Outsourced pleating partner TBD' }], prototype: ['Pleat retention after washing', 'Fold-pattern toile in paper then fabric'],
  },
  {
    id: 'crane-coat', n: 5, code: 'AE-05', name: 'CRANE COAT', family: 'origami', level: 2, hero: true,
    concept: 'A long coat built from folded planes, with a laser-cut mesh yoke and panel trousers. Every crease is a seam.',
    silhouette: { front: 'Long A-line coat; diamond tessellation on the bodice.', back: 'Unbroken fold field from the yoke to the hem.', side: 'Faceted flare; stand collar like a folded beak.' },
    flat: 'coat', materials: ['Bonded technical laminate (paper-like hand)', 'Laser-cut metallic-coated mesh', 'Heat-set polyester', 'Taupe crepe'], colorways: cw(['Glacial', ['#F5F6F7', '#DDD3C2']], ['Beige', ['#DDD3C2', '#A99E8B']], ['Ice trim', ['#F5F6F7', '#A6DDF2']]),
    seams: ['Welded or taped crease seams', 'Mitred corners at the collar'], closures: ['Magnetic front placket', 'Hidden snaps at yoke'], structure: ['Laminate with a fold memory', 'Mesh yoke as a hinge zone'], accessories: ['Charcoal platform boot'], styling: 'Worn closed to the throat. Trousers carry the same fold at the knee.', motion: 'Coat opens like a screen when the arms rise.',
    extraBom: [{ item: 'Bonded laminate yardage', spec: 'Fold retention to be tested' }, { item: 'Laser-cut mesh yoke panel', spec: 'Edge sealing TBD' }, { item: 'Magnetic placket tape', spec: 'Supplier TBD' }], prototype: ['Paper pattern, then muslin, then laminate', 'Fold fatigue test at creases', 'Magnet strength and skin-contact review'],
  },
  {
    id: 'net-gown', n: 6, code: 'AE-06', name: 'NET GOWN', family: 'origami', level: 3, hero: false,
    concept: 'A gown shown beside its own flat pattern. The dress is a fold of the net.',
    silhouette: { front: 'Layered fans from the waist.', back: 'Train follows one fold line to the floor.', side: 'Pattern net hovering in profile.' },
    flat: 'gown', materials: ['Digital paper', 'Impossible: self-folding fabric'], colorways: cw(['Paper', ['#F5F6F7', '#DDD3C2']], ['Taupe', ['#A99E8B', '#DDD3C2']], ['Ice', ['#A6DDF2', '#F5F6F7']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['Self-folding (speculative)'], accessories: ['Chrome platform boot'], styling: 'Film and 3D only.', motion: 'The net folds into the gown as the camera orbits.',
    extraBom: [], prototype: ['Digital only. Informs the pattern logic of AE-05.'], note: 'Self-folding fabric is a speculative idea, not a working technology.',
  },
  {
    id: 'quicksilver-set', n: 7, code: 'AE-07', name: 'QUICKSILVER SET', family: 'mercury', level: 1, hero: false,
    concept: 'A metal-coated stretch top with fluid wide trousers. The chrome look without the weight.',
    silhouette: { front: 'Skin-close top, trousers widening from the knee.', back: 'Smooth back, hem pooling at the floor.', side: 'Narrow torso, wave in the leg.' },
    flat: 'bodywear', materials: ['Metal-coated stretch knit (candidate)', 'Foil-laminated crepe (candidate)', 'Recycled metallic-look woven'], colorways: cw(['Mercury', ['#C5C9CE', '#F5F6F7']], ['Titanium', ['#9299A1', '#C5C9CE']], ['Ice', ['#A6DDF2', '#C5C9CE']]),
    seams: ['Taped seams to protect the coating', 'Overlocked trouser hem'], closures: ['Back zip', 'Elastic waist'], structure: ['None'], accessories: ['Chrome platform boot'], styling: 'No jewellery on the body: the fabric is the object.', motion: 'Wide leg sweeps in waves.',
    extraBom: [{ item: 'Metal-coated stretch knit', spec: 'Rub-off and crocking tests required' }], prototype: ['Coating abrasion and flex-cracking test', 'Care-label testing for coated yardage'],
  },
  {
    id: 'meniscus-dress', n: 8, code: 'AE-08', name: 'MENISCUS DRESS', family: 'mercury', level: 2, hero: true,
    concept: 'A fluid dress with thermoformed shoulder lobes and a hem that appears to pool and drip.',
    silhouette: { front: 'Fitted bodice; wave-folded skirt widens to the hem.', back: 'Wave field continues; shoulder lobes read from behind.', side: 'Waves at hem, rounded lobes at the shoulder.' },
    flat: 'dress', materials: ['Metal-coated stretch satin (candidate)', 'Thermoformed polymer shoulder shells with metallised finish', 'Cast resin drips with metallic finish', 'Organza under-structure'], colorways: cw(['Chrome', ['#F4F6F8', '#C5C9CE']], ['Mercury', ['#C5C9CE', '#9299A1']], ['Ice chrome', ['#A6DDF2', '#C5C9CE']]),
    seams: ['Bias-cut panels with taped seams', 'Shell edges bound in matching tape'], closures: ['Invisible side zip', 'Shoulder shells attached with hooks and loops'], structure: ['Boned bodice', 'Horsehair-style hem support (candidate)'], accessories: ['Chrome boot'], styling: 'A single chrome ring on the left hand is enough.', motion: 'The hem follows the body a half-beat later.',
    extraBom: [{ item: 'Thermoformed shells', spec: 'Tooling needed; finish durability TBD' }, { item: 'Hem drips (resin)', spec: 'Weight and edge safety TBD' }, { item: 'Metal-coated satin', spec: 'Abrasion test required' }], prototype: ['Shell mould and coating trials', 'Hem-weight test during walking', 'Coating transfer onto skin and other garments'],
  },
  {
    id: 'liquid-sovereign', n: 9, code: 'AE-09', name: 'LIQUID SOVEREIGN', family: 'mercury', level: 3, hero: false,
    concept: 'A single poured form from hood to floor, ringed by suspended droplets.',
    silhouette: { front: 'Hooded column with surface waves.', back: 'Mirror of the front.', side: 'Droplets hang in a ring.' },
    flat: 'gown', materials: ['Digital liquid metal'], colorways: cw(['Chrome', ['#F4F6F8', '#C5C9CE']], ['Mercury', ['#C5C9CE', '#9299A1']], ['Ice', ['#A6DDF2', '#C5C9CE']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['None (liquid)'], accessories: ['Chrome boot'], styling: 'Digital only.', motion: 'Surface waves travel upward.',
    extraBom: [], prototype: ['Digital only.'], note: 'Suspended droplets and liquid-metal cloth do not exist as materials.',
  },
  {
    id: 'glacier-set', n: 10, code: 'AE-10', name: 'GLACIER OVERSHIRT SET', family: 'cryogen', level: 1, hero: false,
    concept: 'A floor-grazing organza overshirt over an ice-grey iridescent base layer.',
    silhouette: { front: 'Open translucent overshirt, close base.', back: 'Overshirt falls straight.', side: 'Layers read as two separate planes.' },
    flat: 'jacket-trouser', materials: ['Polyester organza', 'Iridescent technical weave (candidate)', 'Recycled polyester trouser'], colorways: cw(['Glacial', ['#F5F6F7', '#C5C9CE']], ['Ice', ['#A6DDF2', '#F5F6F7']], ['Mercury', ['#C5C9CE', '#9299A1']]),
    seams: ['French seams on organza', 'Narrow-rolled hems'], closures: ['Open front, hook at neck', 'Elastic-waist trouser'], structure: ['None'], accessories: ['Iridescent platform boot'], styling: 'The base layer should be opaque and quiet.', motion: 'Organza lifts at the hem when walking.',
    extraBom: [{ item: 'Organza yardage', spec: 'Fray and snag resistance to test' }], prototype: ['Fray test and French seam trial', 'Opacity and layering test'],
  },
  {
    id: 'crevasse-coat', n: 11, code: 'AE-11', name: 'CREVASSE COAT', family: 'cryogen', level: 2, hero: true,
    concept: 'A layered coat of translucent polymer over an iridescent column, with a crystalline shoulder and an icicle hem.',
    silhouette: { front: 'Open translucent coat; ice-blue overlays; shoulder shards.', back: 'Layers fall straight; shoulder cluster reads in profile.', side: 'Hem fringe steps outward.' },
    flat: 'coat', materials: ['Translucent TPU-coated textile (candidate)', 'Iridescent technical weave (candidate)', 'Cast acrylic or resin shards', 'Polyester organza'], colorways: cw(['Ice', ['#A6DDF2', '#F5F6F7']], ['Glacial', ['#F5F6F7', '#C5C9CE']], ['Mercury', ['#C5C9CE', '#9299A1']]),
    seams: ['Welded transparent seams', 'Shard bases stitched to reinforced patches'], closures: ['Hidden magnetic front', 'Hook closure at collar'], structure: ['Layered translucent panels', 'Rigid shard cluster on a shoulder pad'], accessories: ['Cryo visor', 'Iridescent boot'], styling: 'Wear over a bare-coloured column so the layers read.', motion: 'Hem fringe taps lightly as it moves.',
    extraBom: [{ item: 'TPU-coated textile', spec: 'Breathability and welding tests required' }, { item: 'Shards (cast)', spec: 'Weight and edge radius TBD' }, { item: 'Hem fringe', spec: 'Soft polymer alternative to be tested' }], prototype: ['Weld-seam trial on transparent laminate', 'Shoulder weight and balance mock-up', 'Replace hard shard hem with soft fringe and compare'],
  },
  {
    id: 'frozen-light-gown', n: 12, code: 'AE-12', name: 'FROZEN LIGHT GOWN', family: 'cryogen', level: 3, hero: false,
    concept: 'A faceted gown that looks like light caught in ice, with a field of crystal drifting around it.',
    silhouette: { front: 'Seven-sided facets widening to the hem.', back: 'Irid slip visible through the facets.', side: 'Facets flare outward like a bell.' },
    flat: 'gown', materials: ['Digital crystal', 'Impossible: frozen light'], colorways: cw(['Ice', ['#A6DDF2', '#F5F6F7']], ['Glacial', ['#F5F6F7', '#C5C9CE']], ['Mercury', ['#C5C9CE', '#9299A1']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['None (digital)'], accessories: ['Ice boot'], styling: 'Digital only.', motion: 'Crystals orbit slowly.',
    extraBom: [], prototype: ['Digital only.'], note: 'Frozen-light fabric is fiction.',
  },
  {
    id: 'plinth-coat', n: 13, code: 'AE-13', name: 'PLINTH COAT', family: 'monolith', level: 1, hero: false,
    concept: 'A box-section charcoal coat with wide trousers: a monument you can walk in.',
    silhouette: { front: 'Rectangular coat to the knee.', back: 'Straight, unvented.', side: 'Parallel front and back planes.' },
    flat: 'coat', materials: ['Wool-blend or technical twill, heavy', 'Recycled lining', 'Wide-leg trouser fabric'], colorways: cw(['Charcoal', ['#292B2D', '#666D75']], ['Titanium', ['#9299A1', '#292B2D']], ['Beige', ['#DDD3C2', '#A99E8B']]),
    seams: ['Flat-felled seams', 'Interlined shoulders'], closures: ['Concealed button front', 'Hook-and-bar trouser'], structure: ['Interlining throughout'], accessories: ['Charcoal platform boot'], styling: 'One colour from collar to boot.', motion: 'The coat swings as one piece.',
    extraBom: [{ item: 'Heavy twill yardage', spec: 'Supplier TBD' }], prototype: ['Standard toile and fit session', 'Weight check of full set'],
  },
  {
    id: 'cantilever-suit', n: 14, code: 'AE-14', name: 'CANTILEVER SUIT', family: 'monolith', level: 2, hero: true,
    concept: 'A column jacket with cantilevered shoulder slabs, modular thigh and knee plates, and an architectural belt plate.',
    silhouette: { front: 'Horizontal slabs extend beyond the shoulder; vertical column below.', back: 'Slabs read as a single bar.', side: 'Slabs tilt slightly forward.' },
    flat: 'jacket-trouser', materials: ['Heavy charcoal twill', 'Beige wool shirting', 'Titanium-finish plate inserts (lightweight core candidate)', 'Brushed aluminium belt plate'], colorways: cw(['Charcoal', ['#292B2D', '#9299A1']], ['Steel', ['#666D75', '#DDD3C2']], ['Beige', ['#DDD3C2', '#292B2D']]),
    seams: ['Boxed shoulder seams to carry slabs', 'Panels attached through tracks'], closures: ['Concealed front', 'Plate snap-fits'], structure: ['Shoulder slabs on a rigid insert', 'Removable plates'], accessories: ['Charcoal platform boot'], styling: 'No scarf. The neck is a design element.', motion: 'The slabs turn with the shoulders.',
    extraBom: [{ item: 'Shoulder slab inserts', spec: 'Core and covering TBD' }, { item: 'Plate attachment tracks', spec: 'Snap or magnet TBD' }, { item: 'Belt plate', spec: 'Aluminium; finish TBD' }], prototype: ['Slab mock-up in foam to test balance', 'Doorway and seatbelt test', 'Plate-removal usability test'],
  },
  {
    id: 'colossus-cape-coat', n: 15, code: 'AE-15', name: 'COLOSSUS CAPE-COAT', family: 'monolith', level: 3, hero: false,
    concept: 'A concrete-grey monument: slab shoulders, a back plane to the floor.',
    silhouette: { front: 'Monumental shoulders over a box coat.', back: 'Plane from shoulders to hem.', side: 'Shoulders tilt outward.' },
    flat: 'coat', materials: ['Digital concrete', 'Digital titanium'], colorways: cw(['Concrete', ['#B9B4AA', '#9299A1']], ['Charcoal', ['#292B2D', '#666D75']], ['Beige', ['#DDD3C2', '#A99E8B']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['None (digital)'], accessories: ['Concrete boot'], styling: 'Digital only.', motion: 'Cape plane drifts behind.',
    extraBom: [], prototype: ['Digital only.'], note: 'Concrete-weight garments are not wearable; this is a scale study.',
  },
  {
    id: 'pleat-study-set', n: 16, code: 'AE-16', name: 'PLEAT STUDY SET', family: 'ananta', level: 1, hero: false,
    concept: 'A pre-stitched drape set that studies the sari’s pleat logic: pleated skirt, drape panel and metallic cropped blouse. A starting point to develop with artisans.',
    silhouette: { front: 'Pre-pleated skirt, diagonal drape panel.', back: 'Panel falls straight from the shoulder.', side: 'Pleats open at the hem.' },
    flat: 'saree', materials: ['Metallic-look woven (candidate)', 'Recycled polyester pleated yardage', 'Brushed-metal-look blouse fabric'], colorways: cw(['Champagne', ['#D9CEB8', '#A99E8B']], ['Mercury', ['#C5C9CE', '#9299A1']], ['Taupe', ['#A99E8B', '#DDD3C2']]),
    seams: ['Machine pleat set', 'Hand-finished border (artisan path)'], closures: ['Side zip skirt', 'Back-hook blouse'], structure: ['Pre-stitched pleats'], accessories: ['Brushed platform boot'], styling: 'Keep jewellery architectural and minimal.', motion: 'Pleats open when walking.',
    extraBom: [{ item: 'Metallic-look woven', spec: 'Handloom collaboration to be explored' }], prototype: ['Discuss technique and sourcing with traditional weavers and tailors before any prototype', 'Pre-stitched drape fit test across sizes'],
    note: 'A study, not a reproduction of any specific regional style.',
  },
  {
    id: 'parametric-pallu', n: 17, code: 'AE-17', name: 'PARAMETRIC PALLU', family: 'ananta', level: 2, hero: true,
    concept: 'A computationally pleated drape: a pleated bundle, a wrapped skirt body and a long pallu with a geometric border, over a faceted blouse and architectural collar.',
    silhouette: { front: 'Fan pleat bundle at centre; pallu crosses the chest.', back: 'Pallu falls down the back.', side: 'Pleats stand off the hip.' },
    flat: 'saree', materials: ['Metallic-look woven or handloom base (candidate)', 'Heat-set pleated finish', 'Geometric metallic embroidery (artisan collaboration)', 'Brushed-metal-look blouse fabric'], colorways: cw(['Champagne', ['#D9CEB8', '#C5C9CE']], ['Mercury', ['#C5C9CE', '#9299A1']], ['Taupe', ['#A99E8B', '#DDD3C2']]),
    seams: ['Machine-set pleats with hand-finishing', 'Border edge turned by hand'], closures: ['Pre-drape hidden hooks', 'Blouse back hooks'], structure: ['Pleat bundle with a stiffer interlining', 'Rigid collar'], accessories: ['Collar and armlets', 'Brushed boot'], styling: 'The border is the one line of metal. Nothing else on the hands.', motion: 'The pallu carries a half-beat behind the walk.',
    extraBom: [{ item: 'Border embroidery', spec: 'Craftsperson collaboration, specification TBD' }, { item: 'Collar and armlets', spec: 'Cast or fabricated; material TBD' }, { item: 'Pleat interlining', spec: 'Supplier TBD' }], prototype: ['Work with weavers and embroiderers from the start — not as a late step', 'Drape tests on several body shapes', 'Pre-drape alteration study'],
    note: 'Computed pleat geometry is a design study and has not been validated as a sari or garment pattern.',
  },
  {
    id: 'vastra-lattice', n: 18, code: 'AE-18', name: 'VASTRA LATTICE', family: 'ananta', level: 3, hero: false,
    concept: 'A crystalline skirt with a pallu that has left the body and orbits it as a spiral.',
    silhouette: { front: 'Faceted skirt, chrome blouse.', back: 'Pallu spirals up and away.', side: 'Spiral follows the body in an orbit.' },
    flat: 'saree', materials: ['Digital crystal', 'Digital irid textile'], colorways: cw(['Champagne', ['#E5DCC8', '#C5C9CE']], ['Mercury', ['#C5C9CE', '#9299A1']], ['Taupe', ['#A99E8B', '#DDD3C2']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['None (digital)'], accessories: ['Brushed boot'], styling: 'Digital only.', motion: 'The spiral turns around the body.',
    extraBom: [], prototype: ['Digital only.'], note: 'Digital research on drape; not a cultural reproduction.',
  },
  {
    id: 'diagrid-set', n: 19, code: 'AE-19', name: 'DIAGRID KNIT SET', family: 'lattice', level: 1, hero: false,
    concept: 'A black knit top with a diagrid of brushed metal-look yarn and fine nodes. Easy trousers.',
    silhouette: { front: 'Slim top with diagonal grid.', back: 'Grid continues.', side: 'Straight trouser.' },
    flat: 'jacket-trouser', materials: ['Jacquard knit with a metallic-look yarn', 'Technical twill trouser'], colorways: cw(['Black / Steel', ['#080808', '#9299A1']], ['Black / Ice', ['#080808', '#A6DDF2']], ['Beige / Black', ['#DDD3C2', '#080808']]),
    seams: ['Linked seams', 'Flat-knit grid'], closures: ['Pullover', 'Elastic waist'], structure: ['Knit jacquard'], accessories: ['Steel platform boot'], styling: 'Worn simple so the knit reads.', motion: 'The grid skews with the body.',
    extraBom: [{ item: 'Metallic-look yarn', spec: 'Itch and snag testing' }], prototype: ['Knit swatch trials for grid contrast', 'Skin-contact comfort test'],
  },
  {
    id: 'cell-division-dress', n: 20, code: 'AE-20', name: 'CELL DIVISION DRESS', family: 'lattice', level: 2, hero: true,
    concept: 'A cellular cage of steel-finish tubes over a translucent under-dress.',
    silhouette: { front: 'Cage tightens at the waist and widens to the hem.', back: 'Cage continues with the same density.', side: 'Hem stands off in a bell.' },
    flat: 'dress', materials: ['Translucent polymer under-dress', 'Lightweight tubular cage (aluminium, spring-steel or polymer candidates)', 'Cast nodes (small-batch)'], colorways: cw(['Steel', ['#8A9198', '#A6DDF2']], ['Ice', ['#A6DDF2', '#F5F6F7']], ['Beige', ['#DDD3C2', '#9299A1']]),
    seams: ['Welded under-dress seams', 'Cage attached through nodes'], closures: ['Hidden side opening', 'Hook closure on the cage'], structure: ['Tubular diagrid cage', 'Cage hangs from shoulder straps'], accessories: ['Lattice collar', 'Steel boot'], styling: 'Hair up; no necklace.', motion: 'The cage flexes at the nodes, not the tubes.',
    extraBom: [{ item: 'Tubular cage', spec: 'Material and joint method TBD' }, { item: 'Nodes', spec: 'Cast or printed; finish TBD' }, { item: 'Translucent under-dress', spec: 'Supplier TBD' }], prototype: ['Cage mock-up in polymer tube to test weight and sitting', 'Hem collision test during walking', 'Edge and pinch safety review at the nodes'],
  },
  {
    id: 'cathedral-mesh', n: 21, code: 'AE-21', name: 'CATHEDRAL MESH', family: 'lattice', level: 3, hero: false,
    concept: 'A pointed-arch gown made of a gothic diagrid over a frosted membrane.',
    silhouette: { front: 'Narrow shoulders rising into a wide base.', back: 'Mirror of the front.', side: 'Pointed profile.' },
    flat: 'gown', materials: ['Digital steel', 'Digital frosted membrane'], colorways: cw(['Steel', ['#8A9198', '#F5F6F7']], ['Ice', ['#A6DDF2', '#F5F6F7']], ['Beige', ['#DDD3C2', '#9299A1']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['None (digital)'], accessories: ['Chrome boot'], styling: 'Digital only.', motion: 'The arch sways slowly.',
    extraBom: [], prototype: ['Digital only.'], note: 'A scale study; its width makes it unwearable.',
  },
  {
    id: 'find-01-optics', n: 22, code: 'AE-22', name: 'FIND 01 — RELIC OPTICS', family: 'artifact', level: 1, hero: false,
    concept: 'Monochrome tailoring with a wrap visor, orbital ear cuffs, a helix bracelet and meniscus rings.',
    silhouette: { front: 'Plain charcoal column; visor and cuffs are the face.', back: 'Plain; cuffs seen in profile.', side: 'Visor wings project from the temple.' },
    flat: 'jacket-trouser', materials: ['Charcoal twill', 'Cast zinc or stainless small-batch jewellery (nickel-safe candidates)', 'Tinted polymer lens'], colorways: cw(['Chrome', ['#F4F6F8', '#292B2D']], ['Steel', ['#9299A1', '#292B2D']], ['Beige', ['#DDD3C2', '#292B2D']]),
    seams: ['Standard tailoring'], closures: ['Concealed front', 'Elastic waist'], structure: ['None'], accessories: ['Wrap visor', 'Orbital ear cuffs', 'Helix bracelet', 'Meniscus rings'], styling: 'No other jewellery.', motion: 'Visor and cuffs are fixed; bracelet and rings move with the hand.',
    extraBom: [{ item: 'Visor frame', spec: 'Cast or printed; finish and nickel release TBD' }, { item: 'Lens', spec: 'Impact and UV rating to be verified' }], prototype: ['Fit test of visor on several face shapes', 'Skin-contact and nickel-release testing'],
  },
  {
    id: 'find-02-modular-carry', n: 23, code: 'AE-23', name: 'FIND 02 — MODULAR CARRY', family: 'artifact', level: 2, hero: true,
    concept: 'A modular bag, an architectural link belt, a vertebra collar and geometric boots, over monochrome tailoring.',
    silhouette: { front: 'Link belt and collar frame the torso; bag at the hip.', back: 'Collar spikes at the nape.', side: 'Bag hangs below the hand.' },
    flat: 'jacket-trouser', materials: ['Titanium-finish shell (lightweight core candidate)', 'Beige wool modules', 'Brushed aluminium belt plates', 'Stainless collar'], colorways: cw(['Titanium', ['#9299A1', '#DDD3C2']], ['Steel', ['#666D75', '#DDD3C2']], ['Beige', ['#DDD3C2', '#292B2D']]),
    seams: ['Bag modules clipped to the shell by rods', 'Belt plates riveted on a webbing base'], closures: ['Belt buckle plate', 'Collar hinge clasp'], structure: ['Rigid collar', 'Modular bag shell'], accessories: ['Modular carry', 'Link belt', 'Vertebra collar', 'Helix bracelet', 'Rings', 'Spiked platform boots'], styling: 'Carry the bag in the right hand.', motion: 'The bag swings with the arm; belt plates ripple.',
    extraBom: [{ item: 'Bag shell + modules', spec: 'Material and tooling TBD' }, { item: 'Belt plates + webbing', spec: 'Fastening method TBD' }, { item: 'Collar', spec: 'Stainless; hinge design TBD' }], prototype: ['Bag mock-up to test module logic', 'Collar comfort and breakaway review', 'Belt plate snag test'],
  },
  {
    id: 'find-03-crown', n: 24, code: 'AE-24', name: 'FIND 03 — CROWN OF THE UNKNOWN', family: 'artifact', level: 3, hero: false,
    concept: 'A thirteen-spike crown, a visor and a floating torus-knot sculpture.',
    silhouette: { front: 'Crown reads as a radiating halo.', back: 'Tallest spikes at the nape.', side: 'Spikes sweep back.' },
    flat: 'jacket-trouser', materials: ['Digital chrome'], colorways: cw(['Chrome', ['#F4F6F8', '#292B2D']], ['Steel', ['#9299A1', '#292B2D']], ['Beige', ['#DDD3C2', '#292B2D']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['None (digital)'], accessories: ['Crown', 'Visor', 'Cuffs', 'Collar', 'Floating object'], styling: 'Digital only.', motion: 'The knot sculpture turns slowly above the shoulders.',
    extraBom: [], prototype: ['Digital only. The crown informs the physical jewellery study.'], note: 'The floating sculpture is digital-only.',
  },
  {
    id: 'sentinel-suit', n: 25, code: 'AE-25', name: 'SENTINEL SUIT', family: 'vanguard', level: 1, hero: false,
    concept: 'Tailoring with a hero silhouette: a titanium-finish jacket with shoulder fins, a black stand-collar underlayer, a tether harness and a wide trouser with a steel rail seam. Cut to read the same on any body.',
    silhouette: { front: 'Wide shoulder line, nipped jacket, long column trouser; harness straps cross the chest.', back: 'Clean back with two crossing tether straps.', side: 'Fins project past the shoulder; the trouser falls straight.' },
    flat: 'jacket-trouser', materials: ['Metallic-finish technical twill (candidate)', 'Black satin-feel underlayer', 'Webbing harness (candidate)', 'Black wool-blend wide trouser', 'Stainless rail trim'], colorways: cw(['Titanium on Black', ['#9299A1', '#080808']], ['Mercury on Black', ['#C5C9CE', '#080808']], ['Ice on Charcoal', ['#A6DDF2', '#292B2D']]),
    seams: ['Tailored canvas construction', 'Rail seam piped and stitched'], closures: ['Concealed front button', 'Buckle plates on harness'], structure: ['Shoulder pads with fin inserts', 'Harness stitched to jacket at shoulder and waist'], accessories: ['Wrap visor', 'Platform boot'], styling: 'Worn buttoned, harness over the jacket. Visor optional.', motion: 'Harness moves with the jacket; fins stay fixed.',
    extraBom: [{ item: 'Shoulder fin inserts', spec: 'Rigid but light; material TBD' }, { item: 'Tether harness webbing + buckle plates', spec: 'Supplier TBD' }, { item: 'Rail seam trim', spec: 'Finish and nickel release TBD' }], prototype: ['Fit test across a range of body shapes', 'Harness chafe and sit-down test', 'Fin snag test in doorways and transport'],
  },
  {
    id: 'aegis-mantle', n: 26, code: 'AE-26', name: 'AEGIS MANTLE', family: 'vanguard', level: 2, hero: true,
    concept: 'A black bodysuit under a titanium cuirass, pauldron shells, steel gauntlets with blade fins, a chrome Æ chest emblem and a reflective mantle that hangs from the shoulders.',
    silhouette: { front: 'Chest emblem on a sculpted cuirass; domed shoulders; gauntlets to the elbow.', back: 'The mantle falls in a narrow wedge to the knee.', side: 'Mantle trails behind; pauldrons sit above the arm line.' },
    flat: 'jacket-trouser', materials: ['Stretch bodysuit (candidate)', 'Moulded shell cuirass, titanium-finish (research)', 'Thermoformed pauldron shells', 'Steel-finish gauntlets', 'Reflective woven mantle'], colorways: cw(['Titanium on Black', ['#9299A1', '#080808']], ['Steel on Black', ['#666D75', '#080808']], ['Ice on Black', ['#A6DDF2', '#080808']]),
    seams: ['Bodysuit with flatlock seams', 'Shells riveted to a harness base'], closures: ['Back zip on bodysuit', 'Magnetic mantle clasps (research)'], structure: ['Cuirass shell', 'Pauldron shells', 'Gauntlets with hinged forearm plates'], accessories: ['Wrap visor', 'Utility belt', 'Thigh plates', 'Platform boot'], styling: 'Visor on, hair back. Mantle can be unclipped.', motion: 'Mantle sways and settles; shells are fixed.',
    extraBom: [{ item: 'Cuirass + pauldron shells', spec: 'Thermoformed or cast; material TBD' }, { item: 'Gauntlets with blade fins', spec: 'Edge safety review required' }, { item: 'Reflective mantle yardage', spec: 'Supplier and weight TBD' }, { item: 'Mantle clasps', spec: 'Magnet safety review TBD' }], prototype: ['Shell mock-ups in lightweight polymer', 'Range-of-motion test: arm lift, sitting and driving', 'Mantle snag and breakaway review', 'Blade-fin edge and pinch review'],
  },
  {
    id: 'zenith-ascendant', n: 27, code: 'AE-27', name: 'ZENITH ASCENDANT', family: 'vanguard', level: 3, hero: false,
    concept: 'A figure with a floating halo, seven detached blade-wings and a mantle of frozen light. Pure image: nothing here can be worn.',
    silhouette: { front: 'Halo above the head; emblem on the chest; gauntlets.', back: 'Seven blades fan from behind the shoulders.', side: 'Mantle streams like ice.' },
    flat: 'gown', materials: ['Digital chrome', 'Digital frozen-light textile'], colorways: cw(['Chrome', ['#C5C9CE', '#080808']], ['Ice', ['#A6DDF2', '#F5F6F7']], ['Steel', ['#666D75', '#080808']]),
    seams: ['n/a (digital)'], closures: ['n/a (digital)'], structure: ['None (digital)'], accessories: ['Halo', 'Blade-wings', 'Visor'], styling: 'Digital only.', motion: 'Blades and halo drift; the mantle moves like water.',
    extraBom: [], prototype: ['Digital only. A research image for the L02 mantle and shell work.'], note: 'The halo and blade-wings float and cannot be built.',
  },
];
export const lookById = (id: string) => LOOKS.find((l) => l.id === id);
export const looksOf = (f: FamilyId) => LOOKS.filter((l) => l.family === f);

/* ----- feasibility ----- */
export type Rating = 'OK' | 'WATCH' | 'RISK' | 'N/A';
const KEYS = ['WEIGHT', 'FLEXIBILITY', 'VENTILATION', 'SKIN CONTACT', 'MOVEMENT', 'DURABILITY', 'SHARP EDGES', 'THERMAL COMFORT', 'MANUFACTURING'] as const;
type Row = [Rating, Rating, string];
const A = (rows: Row[]) => Object.fromEntries(KEYS.map((k, i) => [k, rows[i]])) as Record<(typeof KEYS)[number], Row>;
const ASSESS: Record<FamilyId, Record<(typeof KEYS)[number], Row>> = {
  exoskeleton: A([['OK', 'WATCH', 'Frame mass must be measured on a worn prototype; prefer flexible polymer ribs.'], ['OK', 'WATCH', 'Ribs need flex zones for breathing and bending.'], ['OK', 'WATCH', 'Satin under a dense frame is not breathable.'], ['OK', 'WATCH', 'Hard parts need lining; metals nickel-safe.'], ['OK', 'RISK', 'Rib cage can limit reach and sitting; test early.'], ['OK', 'WATCH', 'Flex-joint fatigue unknown.'], ['OK', 'WATCH', 'Spine tips and rib ends must be capped.'], ['OK', 'WATCH', 'Layers trap heat.'], ['OK', 'WATCH', 'Custom tooling; small runs only.']]),
  origami: A([['OK', 'OK', 'Laminate weight acceptable if layers are limited.'], ['OK', 'WATCH', 'Crease zones stiffen; hinge zones needed at elbow and knee.'], ['OK', 'WATCH', 'Laminates are not breathable; vent via mesh yoke.'], ['OK', 'OK', 'Standard fabrics against skin.'], ['OK', 'WATCH', 'Wide coat limits seated posture.'], ['OK', 'WATCH', 'Fold fatigue at creases unknown.'], ['OK', 'WATCH', 'Laser-cut edges to be sealed.'], ['OK', 'WATCH', 'Closed collar and laminate run warm.'], ['OK', 'WATCH', 'Pleating and laminating need specialist partners.']]),
  mercury: A([['OK', 'WATCH', 'Resin drips and shells add hem weight.'], ['OK', 'WATCH', 'Coated fabrics can crack along flex lines.'], ['WATCH', 'WATCH', 'Metal coatings reduce breathability.'], ['WATCH', 'WATCH', 'Coating transfer and nickel content must be verified.'], ['OK', 'WATCH', 'Heavy hem slows movement.'], ['WATCH', 'RISK', 'Coating abrasion is a known risk until tested.'], ['OK', 'WATCH', 'Shell edges must be bound.'], ['WATCH', 'WATCH', 'Non-breathable layers run warm.'], ['OK', 'WATCH', 'Thermoforming tooling required.']]),
  cryogen: A([['OK', 'WATCH', 'Shards and several layers add mass.'], ['OK', 'WATCH', 'Welded TPU layers are stiffer than woven.'], ['OK', 'RISK', 'Sealed polymer layers are not breathable.'], ['OK', 'WATCH', 'Polymer against skin needs testing.'], ['OK', 'WATCH', 'Hem fringe may tangle; use soft fringe.'], ['OK', 'WATCH', 'Weld and shard bonds unproven.'], ['OK', 'RISK', 'Cast shards and rigid fringe are an injury risk.'], ['OK', 'RISK', 'Layered polymer retains heat.'], ['OK', 'WATCH', 'Weld, cast and coat steps need separate partners.']]),
  monolith: A([['WATCH', 'RISK', 'Slab inserts at the shoulders can be heavy and unbalanced.'], ['OK', 'WATCH', 'Rigid shoulders limit arm lift.'], ['OK', 'WATCH', 'Heavy fabrics hold heat.'], ['OK', 'OK', 'Standard materials.'], ['OK', 'WATCH', 'Wide slabs catch doorways and seatbelts.'], ['OK', 'OK', 'Robust tailoring materials.'], ['OK', 'WATCH', 'Plate edges to be radiused.'], ['WATCH', 'WATCH', 'Heavy layers run warm.'], ['OK', 'WATCH', 'Insert tooling and plate fixing need design.']]),
  ananta: A([['OK', 'OK', 'Lightweight if woven base is light.'], ['OK', 'OK', 'Pleats allow movement.'], ['OK', 'OK', 'Woven base breathes.'], ['OK', 'WATCH', 'Metal collar and armlets need nickel-safe finishes.'], ['OK', 'WATCH', 'Pleat bundle can restrict stride without testing.'], ['OK', 'WATCH', 'Heat-set pleats must survive washing.'], ['OK', 'WATCH', 'Faceted jewellery edges to be rounded.'], ['OK', 'OK', 'Natural and woven options breathe.'], ['OK', 'WATCH', 'Border work requires craft partners and time.']]),
  lattice: A([['OK', 'WATCH', 'Cage mass depends on tube material.'], ['OK', 'WATCH', 'Nodes must flex; tubes should not.'], ['OK', 'OK', 'Open cage breathes.'], ['OK', 'WATCH', 'Node edges against skin.'], ['OK', 'RISK', 'Cage can collide with limbs and furniture.'], ['OK', 'WATCH', 'Joint fatigue unknown.'], ['OK', 'RISK', 'Open tubes and nodes can pinch or snag.'], ['OK', 'OK', 'Open structure is cool.'], ['OK', 'WATCH', 'Cage tooling is custom.']]),
  artifact: A([['OK', 'WATCH', 'Collar and bag weight must be tested.'], ['OK', 'WATCH', 'Rigid collar limits neck movement.'], ['OK', 'OK', 'Open jewellery does not affect ventilation.'], ['WATCH', 'WATCH', 'Nickel release and allergens must be verified.'], ['OK', 'WATCH', 'Visor affects peripheral vision.'], ['OK', 'WATCH', 'Cast metal finish durability unknown.'], ['WATCH', 'RISK', 'Spikes and points must be blunted.'], ['OK', 'OK', 'Minimal.'], ['OK', 'WATCH', 'Small-batch casting needed.']]),
  vanguard: A([['WATCH', 'WATCH', 'Shells, fins and gauntlets add mass; weigh a worn prototype.'], ['OK', 'RISK', 'Rigid shoulders and gauntlets limit arm lift and driving posture.'], ['OK', 'WATCH', 'Bodysuit under a shell traps heat.'], ['OK', 'WATCH', 'Hard parts need lining; metals nickel-safe.'], ['OK', 'WATCH', 'Pauldrons catch on doorways, seatbelts and crowds.'], ['OK', 'WATCH', 'Shell attachment points fatigue; unknown.'], ['OK', 'RISK', 'Blade fins and fin tips need rounding and a snag review.'], ['OK', 'WATCH', 'Layers and shells hold heat.'], ['OK', 'RISK', 'Shells, gauntlets and mantle are small-batch, multi-supplier work.']]),
};
export function assess(look: Look) {
  return KEYS.map((k) => {
    const [r1, r2, note] = ASSESS[look.family][k];
    if (look.level === 3) return { k, rating: 'N/A' as Rating, note: 'Digital-only. Would need a full assessment before any physical attempt.' };
    return { k, rating: (look.level === 1 ? r1 : r2) as Rating, note };
  });
}

/* ----- BOM ----- */
const BOM: Record<FamilyId, BomLine[]> = {
  exoskeleton: [{ item: 'Primary textile', spec: 'Stretch knit or satin; spec TBD' }, { item: 'Structure', spec: 'Flexible polymer ribs, L02 only' }, { item: 'Fastenings', spec: 'Zips, magnets, bar-tacked tabs' }, { item: 'Trims', spec: 'Interlining, elastic, labels' }],
  origami: [{ item: 'Primary textile', spec: 'Heat-set polyester or bonded laminate' }, { item: 'Interlining', spec: 'Fold-retention support, TBD' }, { item: 'Fastenings', spec: 'Concealed zip, snaps, magnets' }, { item: 'Trims', spec: 'Labels, seam tape' }],
  mercury: [{ item: 'Primary textile', spec: 'Metal-coated stretch fabric, TBD' }, { item: 'Under-structure', spec: 'Organza and hem support' }, { item: 'Fastenings', spec: 'Invisible zip, hooks' }, { item: 'Trims', spec: 'Seam tape, labels' }],
  cryogen: [{ item: 'Primary textile', spec: 'Organza or TPU-coated textile' }, { item: 'Base layer', spec: 'Iridescent technical weave' }, { item: 'Fastenings', spec: 'Hidden magnets, hooks' }, { item: 'Trims', spec: 'Welding tape, labels' }],
  monolith: [{ item: 'Primary textile', spec: 'Heavy twill or wool blend' }, { item: 'Interlining', spec: 'Canvas, shoulder pads' }, { item: 'Fastenings', spec: 'Concealed buttons, hooks' }, { item: 'Trims', spec: 'Lining, labels' }],
  ananta: [{ item: 'Primary textile', spec: 'Woven base; handloom option' }, { item: 'Pleat finishing', spec: 'Heat-set or hand-set' }, { item: 'Fastenings', spec: 'Hooks, zips' }, { item: 'Border', spec: 'Metallic embroidery with artisans' }],
  lattice: [{ item: 'Primary textile', spec: 'Knit or translucent polymer' }, { item: 'Structure', spec: 'Cage or knit grid, L02 only' }, { item: 'Fastenings', spec: 'Hidden zips, hooks' }, { item: 'Trims', spec: 'Elastic, labels' }],
  artifact: [{ item: 'Primary textile', spec: 'Charcoal twill' }, { item: 'Jewellery', spec: 'Cast or fabricated metal, nickel-safe' }, { item: 'Hardware', spec: 'Clasps, hinges, rods' }, { item: 'Trims', spec: 'Lining, labels' }],
  vanguard: [{ item: 'Primary textile', spec: 'Metallic-finish twill and stretch knit, TBD' }, { item: 'Structure', spec: 'Shells, pads and fins; L02 only' }, { item: 'Fastenings', spec: 'Buckles, zips, magnets' }, { item: 'Trims', spec: 'Webbing, lining, labels' }],
};
export const bomOf = (look: Look): BomLine[] => look.level === 3 ? [] : [...BOM[look.family], ...look.extraBom];

/* ----- technology register ----- */
export type TechClass = 'ESTABLISHED' | 'EXPERIMENTAL' | 'SPECULATIVE';
export const TECH: { id: string; name: string; cls: TechClass; what: string; status: string; used: string }[] = [
  { id: 'T01', name: 'Parametric garment geometry', cls: 'ESTABLISHED', what: 'Generating surfaces from parameters (the ÆTY Engine).', status: 'Working in this site, as visual meshes. Not production patterns.', used: 'Engine, Atelier' },
  { id: 'T02', name: 'Heat-set pleating and tessellation', cls: 'ESTABLISHED', what: 'Permanent folds set in thermoplastic fabrics.', status: 'Industrial process; our fold geometry is untested in it.', used: 'ORIGAMI L01–L02' },
  { id: 'T03', name: 'Metal-coated and foil-laminated textiles', cls: 'ESTABLISHED', what: 'Metallic look through coating or lamination.', status: 'Available; abrasion and care need testing.', used: 'MERCURY, ANANTA' },
  { id: 'T04', name: 'Welded translucent polymer layers', cls: 'EXPERIMENTAL', what: 'TPU-coated textiles joined by heat or RF welding.', status: 'Used in technical wear; our layered coat is unproven.', used: 'CRYOGEN L02' },
  { id: 'T05', name: 'Modular clothing architecture', cls: 'EXPERIMENTAL', what: 'Removable plates, slabs and bag modules on tracks and magnets.', status: 'Requires a safety and usability study.', used: 'MONOLITH, ARTIFACT' },
  { id: 'T06', name: 'Flexible wearable rib frames', cls: 'EXPERIMENTAL', what: 'External frames in flexible polymer on a harness.', status: 'Mock-up needed to test weight and movement.', used: 'EXOSKELETON L02' },
  { id: 'T07', name: 'Tubular lattice cages', cls: 'EXPERIMENTAL', what: 'Diagrid cages with flexing nodes.', status: 'Material and joint choices open.', used: 'LATTICE L02' },
  { id: 'T08', name: 'Privacy-conscious virtual fitting', cls: 'EXPERIMENTAL', what: 'Measurements typed by the wearer and kept on their own device.', status: 'Implemented as local size guidance only. No photos, no scans, no fit simulation.', used: 'Boutique' },
  { id: 'T09', name: 'Personal emblem generation', cls: 'EXPERIMENTAL', what: 'Geometric emblems made from words the user chooses.', status: 'Implemented locally; no inference about the person.', used: 'Atelier' },
  { id: 'T10', name: 'Accurate cloth fit simulation', cls: 'SPECULATIVE', what: 'Predicting how a real pattern fits a real body.', status: 'Long-term research question. Not attempted here.', used: '—' },
  { id: 'T11', name: 'Self-folding fabric', cls: 'SPECULATIVE', what: 'Fabric that folds itself into a garment.', status: 'Fiction in AE-06.', used: 'ORIGAMI L03' },
  { id: 'T12', name: 'Liquid-metal cloth', cls: 'SPECULATIVE', what: 'Fabric that flows like mercury.', status: 'Fiction in AE-09.', used: 'MERCURY L03' },
  { id: 'T13', name: 'Frozen-light textile', cls: 'SPECULATIVE', what: 'Textile of solid light.', status: 'Fiction in AE-12.', used: 'CRYOGEN L03' },
  { id: 'T14', name: 'Floating structures and detached garments', cls: 'SPECULATIVE', what: 'Frames, ribbons and droplets that orbit the wearer.', status: 'Fiction in AE-03, AE-18, AE-24.', used: 'L03 looks' },
];
