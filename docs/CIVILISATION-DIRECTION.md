# ÆTY ONE: Civilisation direction (branch `feat/civilisation`)

Status: art direction, storyboard, asset gaps and prompts. Nothing here has been generated, and nothing is deployed.
Rule for every page: show only what exists. Anything not yet generated is marked MISSING and is never faked with a placeholder.

## 1. Mix (the brief's ratio, used as a budget)

| Share | What it means in practice |
|---|---|
| 30% experimental cinema | Film is the unit of composition. Cuts, held frames, silence, scale jumps between close-up and wide. One continuous journey, not a sitemap. |
| 25% avant-garde fashion | Faces and garments carry every page. Editorial crops, oversized subjects bleeding off the viewport, restrained type. |
| 20% architectural exploration | Each place is a room with its own geometry: a corridor, a long wall, a mirror hall, a loft. Transitions are walks through thresholds. |
| 15% interactive storytelling | Choosing whom to meet, which door to open, which garment to turn. Interaction reveals story, never decorates it. |
| 10% conventional function | A plain, always-visible "Index" with real links to every place, keyboard order, reduced-motion paths, readable text. |

## 2. Audit

Routes today (`app/`): `/` (editorial landing, new), `genesis`, `genesis/[id]` (5 exist as films), `genesis/registry`, `runway`, `transmission`, `journal`, `look/[id]`, `atelier`, `boutique`, `jewellery`, `materials`, `institute`, `institute/dossier`, `brand`, `product/[slug]`, `cart`, `drop-01`, `archive`, `aetyverse`, `changing-room`, `odin`, `system`.

Reusable assets:
- Portraits (1600x900 webp): ADÆM, EVÆ, LILITH, LUCÆL, KÆIN, ÆBEL. Missing: SOPHIÆ, ÆNOCH.
- Character films (8 s, 960x540): ADÆM, EVÆ, KÆIN, LILITH, LUCÆL. Missing: ÆBEL, SOPHIÆ, ÆNOCH.
- Plates (8 s, 960x540): dawn, dusk, glasshouse, runway, transition. Their colour is neon blue; they are used desaturated or not at all.
- Emblem: clean white master plus alpha versions. A flat vector and a 16 px favicon are still not made.
- 30 procedural 3D renders (`/renders`): mannequin stills. They are treated as construction studies for the Laboratory, never as finished garments.
- Cast lore (`lib/genesis/cast.ts`), 8 spaces already written: Foundry Loft, Glasshouse, Mirror Hall, Observatory Suite, Dockyard Studio and three more.

Verdict: the people and the lore are strong. Garment photography, environments and the arrival film do not exist yet. That is the real constraint on how "obsolete" the old site can be made today.

## 3. Art direction

Principle: each place is a material, and the colour belongs to that material.

| Place | Material and palette | Composition | Interaction language |
|---|---|---|---|
| Arrival | Porcelain #ECEAE4 turning to obsidian #0E100F | Single held frame, then a corridor walk | One gesture: move forward. No loader. |
| Inhabitants | Per person: ADÆM titanium #9299A1 on charcoal, EVÆ ice #A6DDF2 on porcelain, LILITH obsidian with mercury, LUCÆL glacial white, KÆIN petroleum #343D35, ÆBEL oxblood #702E38 | A long horizontal hall. Each person is a bay with its own scale and framing. | Walk sideways (drag, arrow keys, or the Index) |
| Archives | Fossil ivory #E8E4DB | Garment evolution as a timeline wall | Scrub through time |
| Ceremony | Obsidian | Letterboxed film, no UI over picture | Play/pause only |
| Gallery | Titanium #A8A9A4 | Single object, extreme crops, turn and inspect | Rotate, zoom into material |
| Laboratory | Petroleum green #343D35 | Diagrams of how a garment is imagined and built | Step through stages |
| Philosophy | Porcelain, type only | Large Bodoni statements, long silences | Scroll, nothing else |

Type: Bodoni Moda (display), Inter Tight (text). Max two sizes per screen. No uppercase micro-labels.
Banned: gradients as backgrounds, glass, glows, HUD labels, statistics, scroll hijacking, cursor effects, loading sequences.
Disclosure, always present and quiet: concept garments, AI-generated images and films, fictional people.

## 4. Visitor journey (storyboard)

1. Arrival (`/`): a still, porcelain frame, a single date: 2026. The visitor moves forward; the frame darkens into a corridor film, the date reaches 2100, LILITH stands at the far end. Skip link and Index visible throughout.
2. The Hall of Inhabitants (`/genesis`): the horizontal hall. Eight bays; six occupied by film and portrait, two marked as not yet photographed, honestly. Entering a bay opens that person's room (`/genesis/[id]`).
3. The Philosophy (`/philosophy`): five statements, one per screen, type only.
4. The Ceremony (`/runway`): LILITH's film, letterboxed, from silence to the final look.
5. Archives, Gallery, Laboratory: structure and copy ready; they wait on garment photography (see section 5). Until then the existing pages remain and are linked from the Index.

## 5. Missing assets and prompts

None of these has been generated. Flow credits reset on 17 Jan 17:24. ImageGen (OpenAI) needs your go-ahead, since it costs money.
Every subject below is an original fictional adult. No real person, celebrity or existing garment is referenced.

**A. People**
1. SOPHIÆ portrait, 16:9. "Studio portrait of a fictional woman in her forties, calm, direct gaze, grey-streaked dark hair tied low, plain charcoal knit, soft overcast window light, 85mm, shallow depth, muted porcelain background, natural skin texture, no text."
2. ÆNOCH portrait, 16:9. "Studio portrait of a fictional man in his sixties, close-cropped white hair, deep-set patient eyes, high-collared dark linen coat, soft side light, muted petroleum-green wall, 85mm, natural skin, no text."
3. ÆBEL, SOPHIÆ, ÆNOCH 8 s films: the same face as the portrait, slow head turn, then stillness, tripod, no camera shake, neutral grade.

**B. Garments (needed for Archives, Gallery, Laboratory)**
4. Hero garment stills, 4:5. "Sculptural black structured shoulder coat on a neutral dress form, seamed in brushed titanium piping, museum plinth, single softbox from the left, fossil-ivory backdrop, product photography, 100mm, no logo, no person." Repeat per signature piece: aegis mantle, plinth coat, crevasse coat, meniscus dress, frozen-light gown, a net gown.
5. Material macros, 1:1. "Extreme close-up of woven titanium thread and black technical wool, raking light, 5:1 macro, no text." Also: poured resin-glass edge, pleated metallic organza, hand-stitched seam.

**C. Environments (one per inhabitant)**
6. "Empty concrete workshop above a canal, long table, unfinished garment frames on the wall, overcast light, 35mm, muted titanium palette, architectural photography, no people." Repeat for: terrace glasshouse, mirror hall with unlabelled tinted mirrors, glass-roofed tower suite, dockyard cargo-shed studio.

**D. Cinema**
7. Arrival, 10 s. "Slow forward dolly down a narrow porcelain-white corridor that gradually becomes obsidian stone, single figure standing at the far end in a black sculptural coat, soft diffuse light, no neon, no text, no lens flare."
8. Ceremony wide, 10 s. "Locked wide shot of an empty concrete hall, a long matte-black runway, one figure walking toward camera in a sculptural coat, silence, desaturated, no audience visible."
9. Archive time-lapse stills: the same figure in garments from 2026 to 2100, 5 frames, identical framing, plain wall.

## 6. Implementation order and what each step tests

1. Index and passage navigation (accessible alternative first).
2. Arrival (uses the LILITH hero image and existing clip, desaturated).
3. Hall of Inhabitants (existing portraits and films).
4. Philosophy (type only, no assets).
5. Ceremony restyle (existing clip).
6. Test: desktop, mobile, reduced motion, keyboard, build. Then a ruthless visual review.
Archives, Gallery and Laboratory ship after the garment photography exists.
