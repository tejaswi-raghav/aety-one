# ÆTY ONE — ANATOMY 2100 (branch `feat/anatomy-2100`)

Creative redesign of the ÆTY ONE site as a fashion magazine you can enter, with a conceptual debut collection of 9 families and 27 looks, a parametric garment editor, a fictional runway city, and an institute page that states what is real.

## Routes
| Route | What |
|---|---|
| `/` | Moodboard home, cinematic opening (once, skippable), collection index |
| `/journal` | 8 chapters, 8 layouts |
| `/look/[id]` | Dossier for each of 27 looks, with 7-mode 3D viewer |
| `/runway` | Hyaline Concord: 7 scale stops from city to documented properties |
| `/atelier` | ÆTY Engine: parametric editor, save/export JSON, emblem, measurement notebook |
| `/materials` | 14 candidate materials, open questions, candidate test methods |
| `/jewellery` | 8 sculptural objects |
| `/boutique` | DROP 01 (real, existing shop) and concept interest forms. No 3D needed |
| `/institute`, `/institute/dossier` | Technology register, brand architecture, LAB interface summaries, feasibility dossier (print-friendly) |
| `/brand` | Marks, palette, type, mock-up applications |
| `/system` | The previous home page, kept |

Legacy routes (`/drop-01`, `/odin`, `/aetyverse`, `/archive`, `/cart`, `/product/*`) are unchanged apart from an ANATOMY 2100 nav link. They keep their old dark styling.

## How the 3D works
Garments are procedural geometry (`lib/anatomy/geo.ts`, `builders.ts`): lofted superelliptical sections, parametric surfaces and tapered tubes on a neutral mannequin. Materials are `MeshPhysicalMaterial` presets lit by a procedural environment (no network fetch). Walk cycles are limb rotation with a hem-sway approximation.

## Honest limits
- Procedural meshes, not scanned or simulated garments. No cloth simulation. No real photography. "Render stills" are screenshots of the same procedural scenes.
- Nothing is manufactured. Materials are research candidates. No performance data is stated anywhere.
- Feasibility ratings are qualitative judgements, not test results.
- The Engine enforces no manufacturing constraints; exported JSON is a visual concept, not a pattern.
- No LAB integration code existed in this repository; none was invented. `docs/lab-interfaces/` holds specifications only. No other repository was read or changed.
- Checkout remains the pre-existing placeholder. No payments, no deploy, no costs.
- ANANTA draws on Indian drape and pleat traditions as studies only. Real work would be done with artisans.

## Codex files
`.openai/hosting.json`, `vite.config.ts` and the vinext scripts were ignored, not deleted.
