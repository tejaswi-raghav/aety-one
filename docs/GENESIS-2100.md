# GENESIS / 2100: cast, pipeline and honest status

## What exists today
- The **Genesis Cast** (8 original fictional adults): written identity, face spec, proportions, movement, wardrobe, personal space, relationships and arc, in `lib/genesis/cast.ts`, shown at `/genesis` and `/genesis/<id>`.
- **LILITH** is the central muse. Each character's wardrobe is existing ANATOMY 2100 looks, none restricted by gender.
- A **vector emblem** (`components/a2/GenesisMark.tsx`): one axis with two paired blades sweeping out from a seed.
- An **asset registry** (`lib/genesis/registry.ts`, `/genesis/registry`). Every entry states EXISTS, SPEC ONLY or NOT GENERATED.

## What does not exist
No portrait, photograph, runway film, lifestyle film, soundscape or animated logo of the cast has been generated. This work was done without image or video generation tools and without spending money. The existing 3D garment stills are screenshots of procedural models on a neutral mannequin. They are not the characters.

The "24 HOURS IN 2100" landing page, the six lifestyle environments and the runway film are not built. The current landing page remains the TRANSMISSION 2100 scroll film.

## Garment-first pipeline (proposed, not run)
1. **Canonical garment**: front, back, technical flat, material reference and construction notes, already held per look in `lib/anatomy/looks.ts`. Nothing is dressed until this exists.
2. **Identity reference**: a fixed face/body reference per character, from the written spec, approved by a person.
3. **Dress**: apply the canonical garment to the identity reference (try-on, reference-conditioned generation, or 3D cloth).
4. **Check**: a reviewer compares the output with the canonical garment (silhouette, closures, seams, colour, hardware) and with the identity reference (face, proportions). Reject if the garment is substantially altered, or if the face drifts.
5. **Register**: log the asset with character, garment, material, collection, tool, model version, prompt id, seed, licence and cost.
6. **Motion**: only from registered stills; label any generated footage as prerecorded and never as a live simulation.

## Reusable prompt template (placeholders, nothing run)
```
CHARACTER: <name>. Face spec: <from cast.ts>. Proportions: <...>. Hair: <...>.
GARMENT: <look id>. Front/back flat attached. Closures: <...>. Material (candidate): <...>.
SCENE: <environment, time of day>. POSE: <pose>. LIGHT: <...>.
CONSTRAINTS: adult, original person, no resemblance to any real person; keep every garment detail from the reference; no text or logos.
```

## Tools to evaluate (not evaluated)
Reference-conditioned image generation, virtual try-on, pose conditioning, image-to-video, Blender and cloth simulation, Unreal Engine. Capabilities, licences and prices change often, so this document makes no claim about any of them. Each needs: current licence terms for commercial use, cost per asset, identity-consistency results on a small test, and approval before spending.

## Gates
- No API or generation cost without written approval.
- Only appropriately licensed tools and assets.
- No likeness of a real person; no minors.
- Prerecorded footage is never presented as live.
- Every generated asset must be registered with its metadata before use.
