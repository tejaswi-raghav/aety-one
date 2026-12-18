# Portrait audit: existing images against the canonical character descriptions

Method: the six existing portraits (`public/flow/portrait-*.webp`) were compared by eye, at contact-sheet size, with the fields in `lib/genesis/cast.ts`. Nothing here is measured. Small details (scars, freckles, a gap in the teeth, tattoos) cannot be judged at that size and are marked "unverified" rather than "absent".

Canon pronouns (from `cast.ts`): ADÆM he, EVÆ she, LILITH she, LUCÆL he, KÆIN he, ÆBEL he, SOPHIÆ she, ÆNOCH he.

| Person | Matches canon | Differs from canon | Decision needed |
|---|---|---|---|
| ADÆM (38) | Deep brown skin, cool undertone; long face with strong jaw; still resting expression | Hair is tied back dark hair, not "cropped close, dyed silver-white at the tips". Build is slim, not "broad, tall, long-limbed". The scar through the left eyebrow is not visible (unverified at this size). The portrait reads as feminine-presenting, canon is "androgynous, leaning masculine by choice on some days". | Regenerate with the canonical hair and build, or rewrite the canon to the portrait. Matters most: ADÆM is a pilot person (room, full figure, master look). |
| EVÆ (29) | Warm light-brown skin; shoulder-length dark hair partly tied up; oval face; wide-set eyes | The metal hair pin, freckles and the gap in the front teeth are not visible (unverified). Eye colour cannot be judged. | Low risk. Add the pin and freckles to the full-figure prompt as explicit details. |
| LILITH (33) | Pale olive skin; jet-black hair; sharp symmetrical bones; direct gaze | Hair is a short, side-swept cut, not "shaved on one side, long on the other". Eyes read lighter than "near-black". The shaved line through the left brow is not clearly visible. | Decide whether the short asymmetric cut is the canon. The Arrival and the benchmark room rely on this face, so settle it before gate 3. |
| LUCÆL (36) | Very fair skin; pale grey-blue eyes; fine cheekbones; narrow face | Hair is a cropped silver-white pixie, not "platinum, smooth, cut to the jaw". | Either change the canon to cropped hair or regenerate. Not a pilot person. |
| KÆIN (34) | Medium brown skin; short dark curls with a fade or undercut; square jaw; weathered look | The broken nose is not evident (unverified). Build under the vest cannot be judged. | Low risk. State "broken nose" in later prompts. |
| ÆBEL (24) | Dark curly hair to the collar; warm dark brown eyes; round open face; gentle expression | Canon is he/his ("tall for his age", "dimples when he smiles"). The portrait reads as feminine-presenting. Dimples are not visible (unverified). | Product decision, not a technical one: keep the canonical pronouns and accept an androgynous reading (canon says "not interested in the question of gender"), or regenerate. Until decided, site copy avoids gendered words for ÆBEL, and the prompts now use "he". |
| SOPHIÆ (41) | No portrait yet | n/a | Generate in the pilot (gate 1). |
| ÆNOCH (45) | No portrait yet | n/a | Generate in the pilot (gate 1). |

## One correction to earlier work

An earlier version of the full-figure prompt for ÆBEL used "she" and "her". That contradicted canon and was fixed in `scripts/world-assets.mts`. `docs/ASSET-PROMPTS.md` has been regenerated.

## What this means for the pilot

ADÆM and LILITH are both pilot people and both have a real mismatch. Resolve those two before generating their rooms and full-figure images, otherwise the identity reference for the whole batch is wrong.
