/**
 * THE GENESIS CAST: eight original, fictional adults living in the year 2100.
 * Loosely inspired by ancient archetypes. Not literal religious figures, and not
 * based on any real person. Faces are described as a design spec: no portrait
 * has been generated, and none is claimed here.
 */
export type Cast = {
  id: string; name: string; epithet: string; archetype: string; hero?: boolean;
  age: string; skin: string; build: string; height: string; expression: string; culture: string;
  face: string[]; proportions: string; hair: string; eyes: string;
  personality: string; movement: string; voice: string;
  signature: string; palette: [string, string][]; wardrobe: string[]; wardrobeNote: string;
  space: { name: string; text: string }; relationships: { with: string; text: string }[];
  arc: string; scene: string;
};

export const CAST: Cast[] = [
  {
    id: 'adaem', name: 'ADÆM', epithet: 'The First Form', archetype: 'Origin and the first body: someone who makes shape from nothing.',
    age: '38', skin: 'Deep brown, cool undertone', build: 'Broad, tall, long-limbed', height: '1.93 m', expression: 'Androgynous, leaning masculine by choice on some days and not on others', culture: 'Roots in the Sahel and the Tamil coast, raised in Lagos-Chennai Corridor City',
    face: ['Long, strong jaw with a soft chin', 'High, wide cheekbones', 'Heavy-lidded eyes set slightly apart', 'Full mouth, a still resting expression', 'A small scar through the left eyebrow'], proportions: 'Long torso, long legs, wide shoulders, big hands', hair: 'Cropped close, dyed silver-white at the tips', eyes: 'Dark brown, ringed in a lighter amber',
    personality: 'Patient, exact, rarely hurried. Builds things slowly and keeps them. Suspicious of speed.', movement: 'Weighted and unhurried. Each step lands before the next begins. Turns with the whole torso.', voice: 'Low, even, with long pauses.',
    signature: 'Structure first: architecture worn as clothing. Always one rigid line against one soft line.', palette: [['Charcoal', '#292B2D'], ['Titanium', '#9299A1'], ['Glacial White', '#F5F6F7']], wardrobe: ['plinth-coat', 'cantilever-suit', 'sentinel-suit'], wardrobeNote: 'Monumental coats and suiting; tailoring with a hard edge.',
    space: { name: 'The Foundry Loft', text: 'A bare concrete workshop above a canal. One long table, a wall of unfinished frames, no mirrors.' }, relationships: [{ with: 'EVÆ', text: 'Sketched her first outfit; she rewrote it. They still argue about the sleeve.' }, { with: 'KÆIN', text: 'Brother in all but name. Their rivalry is a form of respect.' }],
    arc: 'Learning to let something he made be changed by someone else.', scene: '07:00 · He opens the shutters of the workshop to the city.',
  },
  {
    id: 'evae', name: 'EVÆ', epithet: 'The First Creation', archetype: 'Curiosity and the first made thing: the one who reaches before being told.',
    age: '29', skin: 'Warm light-brown with golden undertone', build: 'Athletic, medium height', height: '1.72 m', expression: 'Feminine by preference, with a deliberately mixed wardrobe', culture: 'Andean and Basque-Pyrenean family, raised in the Highland Terraces',
    face: ['Oval face, wide-set eyes', 'Straight eyebrows, slightly uneven', 'Straight nose, a small gap in the front teeth', 'Freckles across the nose and shoulders', 'Quick, readable expressions'], proportions: 'Shorter torso, long legs, narrow shoulders, quick hands', hair: 'Dark brown, shoulder-length, always partly tied up with a metal pin', eyes: 'Hazel',
    personality: 'Curious, funny, a little reckless. Asks the question in the room nobody wants asked.', movement: 'Quick and light; stops mid-stride to look at something. Talks with her hands.', voice: 'Bright, fast, laughs while talking.',
    signature: 'Soft architecture: draped, folded, liquid forms. The first to try anything.', palette: [['Ice Blue', '#A6DDF2'], ['Liquid Mercury', '#C5C9CE'], ['Architectural Beige', '#DDD3C2']], wardrobe: ['meniscus-dress', 'crane-coat'], wardrobeNote: 'Fluid metal dresses and folded coats; experiments with anything new.',
    space: { name: 'The Glasshouse', text: 'A terrace greenhouse crowded with cuttings, loose sketches and half-built models of impossible clothes.' }, relationships: [{ with: 'ADÆM', text: 'He builds the frame; she decides what to hang from it.' }, { with: 'SOPHIÆ', text: 'Close friends. Sophiæ answers what Evæ asks.' }],
    arc: 'Finding out the difference between making something new and making something that lasts.', scene: '10:00 · She tries a coat in the glasshouse and the light changes it.',
  },
  {
    id: 'lilith', name: 'LILITH', epithet: 'The Unbound Form', archetype: 'Refusal of inherited definitions: freedom to be named by no one but herself.', hero: true,
    age: '33', skin: 'Pale olive with cool undertone', build: 'Tall, lean, angular', height: '1.84 m', expression: 'Fluid: shifts between feminine, masculine and neither across the same day', culture: 'Levantine and Scandinavian descent, raised across the Floating Quarter, no single home',
    face: ['Sharp, symmetrical bone structure', 'Hooded dark eyes with a direct gaze', 'Strong straight brows', 'Thin, defined mouth', 'A shaved line through the left brow'], proportions: 'Very long neck, narrow hips, long arms, a straight posture', hair: 'Jet black, cut asymmetrically: shaved on one side, long on the other', eyes: 'Near-black',
    personality: 'Self-possessed, funny, impossible to categorise. Teaches by example. Dislikes labels, including flattering ones.', movement: 'Slow, deliberate, deliberately uneven. Stops and lets the room catch up.', voice: 'Quiet and dry, a slight laugh behind each line.',
    signature: 'Every look is a decision made on the day. Hard shells over soft interiors. The muse and the final look of every show.', palette: [['Absolute Black', '#080808'], ['Liquid Mercury', '#C5C9CE'], ['Ice Blue', '#A6DDF2']], wardrobe: ['aegis-mantle', 'liquid-sovereign', 'vastra-lattice'], wardrobeNote: 'The mantle, the liquid gown and the lattice drape: shell, sovereign and surrender.',
    space: { name: 'The Mirror Hall', text: 'An empty gallery of unlabelled mirrors, each with a different tint. There is no stage: she dresses in the open.' }, relationships: [{ with: 'LUCÆL', text: 'Former collaborator and sometime rival. They share a history neither tells the same way.' }, { with: 'ÆNOCH', text: 'Her closest confidant; the only person who asks what she wants to become.' }],
    arc: 'Choosing to be seen without a definition, then deciding what to do with that freedom.', scene: '00:00 · She closes the show alone, and the mirror shows a different outfit each time she turns.',
  },
  {
    id: 'lucael', name: 'LUCÆL', epithet: 'The Fallen Light', archetype: 'Brilliance that fell from favour: beauty with a cost.',
    age: '36', skin: 'Very fair, warm pink undertone', build: 'Slim, elegant, medium-tall', height: '1.80 m', expression: 'Androgynous, polished, theatrical', culture: 'Slavic and Japanese descent, raised in the Tokyo-Vladivostok Rim',
    face: ['Narrow face with a pointed chin', 'Fine, high cheekbones', 'Light grey eyes, slightly downturned', 'Thin eyebrows, bleached to near-white', 'A faint, practiced half-smile'], proportions: 'Slim, elongated limbs, narrow waist, poised hands', hair: 'Platinum, smooth, cut to the jaw', eyes: 'Pale grey',
    personality: 'Charismatic, exacting, wounded. Never loses control of a room, which is the problem.', movement: 'Elegant and practiced. Always aware of the lens. Pauses at the edge of the light.', voice: 'Clear and measured, with a little too much polish.',
    signature: 'Light as material: frozen, reflective, glassy. Beautiful and slightly cold.', palette: [['Glacial White', '#F5F6F7'], ['Ice Blue', '#A6DDF2'], ['Polished Steel', '#666D75']], wardrobe: ['frozen-light-gown', 'glacier-set', 'zenith-ascendant'], wardrobeNote: 'Ice-light garments; the L03 look is a digital-only image.',
    space: { name: 'The Observatory Suite', text: 'A glass-roofed apartment at the top of a tower: polished floors, no clutter, one chair facing the city.' }, relationships: [{ with: 'LILITH', text: 'Once her equal in the house; now measured against her.' }, { with: 'ÆBEL', text: 'Mentor. Fond of him and afraid of what he can see.' }],
    arc: 'Learning that being admired and being known are different.', scene: '20:00 · He arrives last, to the one party where no one looks up.',
  },
  {
    id: 'kaein', name: 'KÆIN', epithet: 'The Defiant', archetype: 'Rebellion, labour and the hand that breaks the pattern.',
    age: '34', skin: 'Medium brown, warm red undertone', build: 'Stocky, strong, medium height', height: '1.76 m', expression: 'Masculine-leaning, wears whatever is functional', culture: 'Mixed Polynesian and Irish descent, raised in the Harbour Works',
    face: ['Square jaw, broken nose', 'Thick dark brows', 'Deep-set brown eyes', 'Weathered skin, laugh lines', 'A habit of clenching the jaw'], proportions: 'Broad chest, strong forearms, a low centre of gravity', hair: 'Short dark curls, a shaved undercut', eyes: 'Dark brown',
    personality: 'Blunt, loyal, stubborn. Distrusts ceremony and loves craft. Argues to find out what he thinks.', movement: 'Direct and heavy. Walks like someone who expects the floor to hold.', voice: 'Rough, fast, drops into laughter.',
    signature: 'Work-wear turned monumental: harness, cargo, protective shells. Garments that look like they have been used.', palette: [['Charcoal', '#292B2D'], ['Taupe', '#A99E8B'], ['Polished Steel', '#666D75']], wardrobe: ['crevasse-coat', 'colossus-cape-coat', 'costal-architecture'], wardrobeNote: 'Heavy coats and ribbed armour; practical shapes at an impossible scale.',
    space: { name: 'The Dockyard Studio', text: 'A converted cargo shed: sewing machines, a boxing bag, tools labelled in three languages.' }, relationships: [{ with: 'ADÆM', text: 'Best friend and constant opponent. Each makes the other better.' }, { with: 'ÆBEL', text: 'Their conflict is the wound at the centre of the cast: love, jealousy and the thing neither can undo.' }],
    arc: 'Finding out what he is for, when he is not defying something.', scene: '14:00 · He breaks down a coat in front of a class, to show how it was made.',
  },
  {
    id: 'aebel', name: 'ÆBEL', epithet: 'The Innocent', archetype: 'Gentleness and trust: the one who sees clearly because he has not learned to hide.',
    age: '24', skin: 'Light tan with olive undertone', build: 'Slight, narrow-shouldered, tall for his age', height: '1.78 m', expression: 'Gentle, soft, not interested in the question of gender', culture: 'Greek-Ethiopian family, raised in the Aegean Gardens',
    face: ['Round, open face', 'Large, dark, gentle eyes', 'Soft jaw and cheeks', 'Dimples when he smiles', 'Almost never guarded'], proportions: 'Lean, narrow shoulders, long fingers, a slight stoop when listening', hair: 'Dark brown, loose curls to the collar', eyes: 'Warm dark brown',
    personality: 'Trusting, observant, kind. Says honest things without meaning to cut. Takes people at their word.', movement: 'Light, a little off-balance. Often stops to touch fabric.', voice: 'Soft and unhurried; asks before he answers.',
    signature: 'Soft, layered essentials: pleats, light knits and modular carry. Clothes made to be lived in.', palette: [['Architectural Beige', '#DDD3C2'], ['Glacial White', '#F5F6F7'], ['Ice Blue', '#A6DDF2']], wardrobe: ['pleat-study-set', 'rib-line-set', 'find-02-modular-carry'], wardrobeNote: 'The everyday range: the calm centre of the collection.',
    space: { name: 'The Reading Room', text: 'A low-light room of cushions and fabric samples under a skylight. The one place in the cast where it is quiet.' }, relationships: [{ with: 'LUCÆL', text: 'Student and friend; sees what Lucæl keeps hidden.' }, { with: 'KÆIN', text: 'Admires him. Does not see the danger in being admired.' }],
    arc: 'Keeping trust after it has been broken.', scene: '10:00 · He folds a shirt and tells a stranger something true.',
  },
  {
    id: 'sophiae', name: 'SOPHIÆ', epithet: 'The Conscious', archetype: 'Wisdom and awareness: a mind that watches itself think.',
    age: '41', skin: 'Warm medium-brown with olive undertone', build: 'Soft, mid-height, a heavier build', height: '1.68 m', expression: 'Feminine, quietly elegant, prefers tailoring', culture: 'Gujarati and Persian family, raised in the Indus-Gulf Delta',
    face: ['Round-oval face, high forehead', 'Strong, expressive eyebrows', 'Deep-set dark eyes behind glasses', 'A direct, wry mouth', 'Silver at the temples she does not cover'], proportions: 'Full figure, steady posture, short, expressive hands', hair: 'Black with silver, a low knot', eyes: 'Dark brown',
    personality: 'Calm, analytic, ironic. Sees the pattern behind the party. Keeps notes on everything.', movement: 'Steady, economical. Observes first, then moves once.', voice: 'Warm, deliberate, with a dry aside.',
    signature: 'Geometry as clothing: precise, parametric, with beautifully resolved details.', palette: [['Charcoal', '#292B2D'], ['Architectural Beige', '#DDD3C2'], ['Titanium', '#9299A1']], wardrobe: ['parametric-pallu', 'diagrid-set', 'find-01-optics'], wardrobeNote: 'Pattern-led drape and tailoring; the optics are hers.',
    space: { name: 'The Archive Gallery', text: 'A long hall of shelves: fabric swatches, field notes and lab books, all cross-referenced.' }, relationships: [{ with: 'EVÆ', text: 'Evæ asks; Sophiæ answers. Their friendship is built on that exchange.' }, { with: 'ÆNOCH', text: 'Intellectual equals, often in silent disagreement.' }],
    arc: 'Working out what a mind is for when it knows everything about the pattern except what to do.', scene: '14:00 · She leads an exhibition walk through a gallery of her own notes.',
  },
  {
    id: 'aenoch', name: 'ÆNOCH', epithet: 'The Transcendent', archetype: 'The one who walked out of the ordinary world and returned changed.',
    age: '45', skin: 'Warm tan-brown with a red-gold undertone', build: 'Tall, lean, upright', height: '1.88 m', expression: 'Deliberately ambiguous, ceremonial', culture: 'Mongolian and Mexican descent, raised on the High Orbital Ring and the Cloud Coast',
    face: ['Long face, high forehead', 'Deep, calm eyes', 'Strong nose, defined cheekbones', 'Smile lines and a still mouth', 'A shaved scalp with a faint tattoo of a line across the crown'], proportions: 'Very tall, narrow, slightly stooped, long hands held loosely', hair: 'Shaved; a pale braid at the nape', eyes: 'Very dark brown',
    personality: 'Serene, distant, funny in an unexpected way. Slow to speak, then complete. Has seen the edge of what a person can become.', movement: 'Slow, almost floating. Leaves a pause after each step.', voice: 'Low, quiet, with long silences.',
    signature: 'Cells, meshes and crowns: garments that look grown, not made. The last figure in any procession.', palette: [['Glacial White', '#F5F6F7'], ['Liquid Mercury', '#C5C9CE'], ['Ice Blue', '#A6DDF2']], wardrobe: ['cell-division-dress', 'cathedral-mesh', 'find-03-crown'], wardrobeNote: 'Organic structures and the crown: ceremonial rather than sensational.',
    space: { name: 'The Cloud Terrace', text: 'A bare white terrace above the cloud line with one low table and a view that does not change.' }, relationships: [{ with: 'LILITH', text: 'Her confidant. Asks the question she has not asked herself.' }, { with: 'SOPHIÆ', text: 'Respectful opponent in long conversations that end without a conclusion.' }],
    arc: 'Deciding whether to come back to the ordinary world, and what to bring.', scene: '00:00 · He walks last, and the room stops talking.',
  },
];

export const castById = (id: string) => CAST.find((c) => c.id === id);
export const MUSE = CAST.find((c) => c.hero)!;

export const CAMPAIGN = {
  title: 'GENESIS / 2100',
  subtitle: 'THE SECOND BEGINNING OF HUMANITY.',
  lines: ['We were born human.', 'We became something else.'],
  sign: 'AETY ONE.',
};
