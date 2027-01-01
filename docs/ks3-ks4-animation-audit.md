# KS3 and KS4 looping animations: audit and placements

Thirteen slow, looping MP4 animations (800 px wide, 15 to 33 seconds each) were added for KS3 and KS4. This note records where they appear, where they replace an older still diagram, and where they do not appear yet. The animation files are in `public/assets/animations/`. Every still diagram file and every diagram-drawing function stays in the repository unchanged.

## How the animations behave

- One element, `<lesson-animation resource="name">`, defined in `public/assets/lesson-animation.js` and `lesson-animation.css`. It follows the pattern of `<lesson-media>`.
- It shows a still image with a play mark until the learner taps or clicks the picture. The silent video then loops until they tap or click it again. Pausing keeps the current frame on screen so a learner can inspect it, and the play mark returns.
- The picture is the only control. There are no separate Play, Pause or Enlarge buttons. Zoom needs no button either: pinch zoom works on every page (no page sets `user-scalable=no` or a maximum scale), and desktop browsers zoom as normal.
- The picture is one real `<button>`, so the keyboard (Enter or Space) and screen readers can use it. Its name changes between "Play animation: title" and "Pause animation: title", and a hidden text description of what the animation shows is attached to it.
- On a touch screen a double tap (iOS zoom) plays then pauses again, so the animation ends where it started.
- The video file is not fetched until the first tap, so a page with several animations loads only the still images.
- The still image (`name-poster.png`) shows before the video loads and if the video cannot load. Then the button is disabled and the caption stays.
- Each animation has a short caption on the page. The video itself is hidden from assistive technology.

## Placements

| Page | Where | Old still diagram | Animation | What changed |
| --- | --- | --- | --- | --- |
| KS3 The Body (`/ks3/lesson/?topic=the-body`) | First explanation paragraph (diffusion at the air sacs) | Air sac and capillary diagram with one oxygen arrow | `gas-exchange-alveolus` | **Replaced.** The still diagram showed the same idea with less. |
| KS3 Electricity (`/ks3/lesson/?topic=electricity`) | First explanation paragraph (a complete circuit) | A second copy of the open and closed circuit pair that the interactive model above already shows | `circuit-single` | **Replaced** the repeated copy. The interactive Circuit A and Circuit B model stays. |
| Year 9 Osmosis (`/science-catch-up/lesson/?topic=osmosis`) | Opening of the lesson notes | Membrane model with sides A and B | `osmosis-utube` | **Added** above the still. The still stays because the first two steps and their questions refer to sides A and B. |
| Year 9 Osmosis | Third teaching step (water leaving cells) | Single plant cell in brine | `osmosis-plant-cells` | **Replaced.** The animation shows the same cell in lower, equal and higher water concentration. |
| Year 9 Gas exchange (`topic=gas-exchange`) | Opening of the lesson notes | Healthy and thicker barrier comparison | `gas-exchange-alveolus` | **Added** above the still. The thickness comparison stays because the animation does not show thickness. |
| Year 9 Active transport (`topic=active-transport`) | First teaching step (diffusion compared with active transport) | Diffusion and active transport comparison | `diffusion-solute` | **Added** above the still. The animation shows the diffusion half of the comparison. |
| Year 10 Current in series and parallel (`topic=parallel-circuits&year=10`) | Opening of the lesson notes | Branch and junction diagrams | `circuit-parallel` | **Added** above the stills, which carry the current and potential difference values. |
| Year 10 Current in series and parallel | Third teaching step (compare potential difference) | Parallel and series potential difference diagrams | `circuit-series` | **Added** above the still. |
| Year 11 Greenhouse gases (`topic=greenhouse&year=11`) | Opening of the lesson notes | Two-row table of energy transfers | `greenhouse-compare` | **Added.** It answers the lesson's opening question: why is Earth warmer than with no greenhouse effect? |
| Year 11 Greenhouse gases | First teaching step (distinguish the radiation) | Radiation and greenhouse gases diagram | `greenhouse-steps` | **Replaced.** The animation follows the same sequence in six steps that use the AQA wording. |
| Year 9 Ionic compounds (`topic=ionic-conduction`) | Second teaching step (why a solid does not conduct) | Solid and molten salt comparison | `ionic-solid` | **Replaced** in this step (16 December 2026). The ions vibrate about fixed positions between two electrodes. The first step and the worked example keep the still comparison, with the negative electrode on the left as in the site's electrolysis figures. |
| Year 9 Ionic compounds | Third teaching step (why a molten salt conducts) | None | `ionic-molten` | **Added.** The ions move freely, with a net flow of each kind to the opposite electrode. |
| Year 9 Melting molecular substances (`topic=molecular-melting`) | Second teaching step (what happens when it melts) | Ice and liquid water figure | `ice-melting` | **Replaced** in this step. Ice is two hexagonal rings that vibrate, are heated, melt and refreeze. Covalent bonds stay in each molecule. The first step and the worked example keep the still figure. |

The GCSE Learn routes for Osmosis, Active transport, lungs and gas exchange, and series and parallel circuits open the Year 9 and Year 10 lessons above, so the animations reach GCSE learners through those lessons.

### GCSE Learn tabs still in development

Every GCSE subtopic has Learn, Revise and Challenge tabs. Where Learn has no lesson yet the tab keeps its "In development" label. For these subtopics the Learn page now shows the animation and its caption above the existing "Site in development" notice. Nothing else was written. The mapping is `GCSE_LEARN_ANIMATIONS` in `public/gcse/index.html`.

| GCSE subtopic | Animation |
| --- | --- |
| Cell biology: Diffusion | `diffusion-gas`, then `diffusion-oxygen-cell` |
| Cell biology: Osmosis (part 2) | `osmosis-red-blood-cells` |
| Bonding, structure and the properties of matter: Metallic bonding, metals and alloys | `current-metal-wire` |

When a real Learn lesson replaces one of these pages, move its animation into the lesson through `lesson-animation-placements.js` and delete its line from `GCSE_LEARN_ANIMATIONS`.

## Not placed in a lesson yet

All thirteen animations now appear somewhere. Four appear only on the GCSE Learn tabs above, because no lesson teaches that content yet:

| Animation | Where it appears now | Where it would fit in a full lesson |
| --- | --- | --- |
| `diffusion-gas` | GCSE Diffusion Learn tab | A Learn lesson for Cell biology: Diffusion. |
| `diffusion-oxygen-cell` | GCSE Diffusion Learn tab | The same lesson, as a second example. |
| `osmosis-red-blood-cells` | GCSE Osmosis (part 2) Learn tab | A lesson on osmosis in animal cells, as a contrast with the plant cell. |
| `current-metal-wire` | GCSE Metallic bonding Learn tab | A lesson on metallic bonding or on charge and current. |

The A-level (KS5) versions of the three osmosis animations ("water potential") are not used on any KS3 or KS4 page.

## A-level and Human Biology placements (9 December 2026)

Layout is stacked: the animation sits directly above the still diagram, and no still diagram was removed. A still is replaced only when it is unclear or could introduce a misconception AND the animation replaces it completely; otherwise both stay until the site owner decides.

| Animation | Page | Sits above |
| --- | --- | --- |
| `membrane-simple-diffusion`, `membrane-channel-protein` | A-level "Simple and facilitated diffusion" (Key ideas, first chunk) | "Two routes down a concentration gradient" |
| `membrane-channel-protein` | Human Biology 1.1.4 "Cell membranes and transport" | the channel diffusion diagram |
| `osmosis-utube-ks5` | Human Biology 1.1.4 | the water-active diagram |
| `osmosis-utube-ks5` | A-level osmosis lesson: Key idea, "Net movement" step, and Learn task "learn-movement" | "Net water movement across a membrane" |
| `osmosis-red-blood-cells-ks5`, `osmosis-plant-cells-ks5` | A-level osmosis Learn task "learn-cells" and the collapsed "Review key knowledge" recap | the cell diagrams |
| `osmosis-plant-cells-ks5` | A-level "Osmosis answers" | "Follow the osmosis chain" |

| `membrane-cotransport-ileum` (added 29 December 2026) | A-level "Active transport and co-transport" (Key idea) | "Glucose absorption in the ileum" |
| `membrane-cotransport-ileum` | A-level "Absorption in the ileum" (Key ideas, first chunk) | "Sodium–glucose co-transport" |
| `membrane-glucose-carrier` (added 30 December 2026) | A-level "Simple and facilitated diffusion" (Key ideas, first chunk, after the two membrane animations) | "Two routes down a concentration gradient" and "A carrier changes shape" |
| `membrane-glucose-carrier` | Human Biology 1.1.4 "Cell membranes and transport" | the carrier diffusion diagram |
| `membrane-active-transport` (added 30 December 2026) | A-level "Active transport and co-transport" (step "How the carrier works") | "Active transport" |
| `membrane-active-transport` | Human Biology 1.1.4 "Cell membranes and transport" | the osmosis and active transport diagram |
| `axon-resting-potential` (added 31 December 2026) | A-level "Neurones and the resting potential" (Key ideas, after the numbered explanation) | "Maintaining the resting potential" |
| `membrane-sodium-potassium-pump` (added 30 December 2026) | A-level "Neurones and the resting potential" (Key ideas, second chunk) | "Maintaining the resting potential" |
| `axon-voltage-gated-channels` (added 30 December 2026) | A-level "Action potentials" (Key ideas, first chunk) | "An action potential over time" |
| `axon-action-potential-propagation` (added 31 December 2026) | A-level "Action potentials" (Key ideas, first chunk, after `axon-voltage-gated-channels`) | "An action potential over time" |
| `axon-conduction-side-by-side` (added 31 December 2026) | A-level "Speed of conduction and the refractory period" (Key ideas, after the numbered explanation) | "Conduction along a myelinated axon" |
| `axon-myelin-insulation` (added 31 December 2026) | A-level "Speed of conduction and the refractory period" (Key ideas, after the numbered explanation) | "Conduction along a myelinated axon" |
| `axon-refractory-period` (added 1 January 2027) | A-level "Speed of conduction and the refractory period" (Key ideas, second chunk) | "The refractory region and impulse direction" |
| `axon-refractory-mechanism` (added 1 January 2027) | A-level "Speed of conduction and the refractory period" (Key ideas, second chunk), after `axon-refractory-period` | "The refractory region and impulse direction" |
| `lipid-structures-in-water` (added 31 December 2026) | A-level "Triglycerides and phospholipids" (Key ideas, second chunk) | "Phospholipids in water" |
| `lipid-digestion-micelle-formation` (added 31 December 2026) | A-level "Digestion" (Key ideas, second chunk) | "Lipid and protein digestion" |
| `micelle-lipid-absorption` (added 31 December 2026) | A-level "Absorption in the ileum" (Key ideas, first chunk, after `membrane-cotransport-ileum`) | "Sodium–glucose co-transport" and "Micelles deliver lipid products" |
| `lipid-absorption-lacteal` (added 31 December 2026) | A-level "Absorption in the ileum" (Key ideas, second chunk) | "Lipid absorption into a lacteal" |
| `synapse-calcium-channels` (added 30 December 2026) | A-level "Synaptic transmission" ("Release acetylcholine") | "Calcium triggers transmitter release" |

The oxygen diffusion diagram in Human Biology 1.1.4 has no animation.

Still to build (each would sit beside its static diagram): simple versus facilitated side by side, micelle and bilayer, bile salts and micelles. Rate against concentration is optional.

## Pages left as they were

- GCSE revision pages open on a question, not on teaching, so retrieval comes before any reveal. No animation was added to them.
- Year 10 Resistance, current and power and the current–potential difference practical: the animations do not show resistance, so they were not added.
- KS3 particle model pages: the existing particle GIFs already cover states of matter.

## Files added or changed

- New: `public/assets/lesson-animation.js`, `lesson-animation.css`, `lesson-animation-placements.js` (Year 9 to 11 placements), `scripts/check-lesson-animations.mjs` and `public/assets/animations/` (13 MP4 files and 13 `-poster.png` stills, about 12 MB in total).
- Changed: `public/assets/ks3-catalogue.js` (the two KS3 placements), `public/assets/school-catchup-lesson.js` (loads the placements), `public/gcse/index.html` (loads the player and holds `GCSE_LEARN_ANIMATIONS`), the heads of `public/ks3/lesson/index.html` and `public/science-catch-up/lesson/index.html`, `scripts/browser-test-site.mjs` (serves `.mp4`) and `.github/workflows/browser-smoke.yml` (runs the new check).

## Adding another animation

The three particle animations (`ionic-solid`, `ionic-molten`, `ice-melting`) are drawn by `scripts/make-particle-animations.py` (needs cairocffi, scipy and ffmpeg). Run it to regenerate them.

1. Put `name.mp4` and `name-poster.png` in `public/assets/animations/`.
2. Add its width, height, title, caption and description to the `animations` object in `lesson-animation.js`.
3. Place `<lesson-animation resource="name">` in the page, or add it to `lesson-animation-placements.js` for a Year 9 to 11 lesson.

## Checks run

`scripts/check-lesson-animations.mjs` (in the browser workflow) loads one page of each kind at 1280 px and at a 390 px touch phone. It confirms that the picture is the only control, each animation starts as a still with no video request, a tap plays it and loops it silently, a second tap pauses it, Enter and Space work, a failed load leaves the still image and caption, and no page blocks pinch zoom. Also run before merging: `check-lesson-media`, `check-catchup-scaffolds` (no sideways scrolling at 320 px), `check-gcse-b1-routes`, `check-gcse-c2-p2-routes`, `check-ks3-learn-practice` and `check-instructional-layout`. `check-gcse-catchup` needs `axe-core`, which is not installed in the build environment, so it runs in the browser workflow.
