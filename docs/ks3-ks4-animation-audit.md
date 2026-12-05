# KS3 and KS4 looping animations: audit and placements

Thirteen slow, looping MP4 animations (800 px wide, 15 to 33 seconds each) were added for KS3 and KS4. This note records where they appear, where they replace an older still diagram, and where they do not appear yet. The animation files are in `public/assets/animations/`. Every still diagram file and every diagram-drawing function stays in the repository unchanged.

## How the animations behave

- One element, `<lesson-animation resource="name">`, defined in `public/assets/lesson-animation.js` and `lesson-animation.css`. It follows the pattern of `<lesson-media>`.
- The video is silent and loops. It plays only while it is on screen and pauses when it scrolls away or the tab is hidden.
- A visible **Pause animation** / **Play animation** button (44 px target) controls it. Pausing keeps the current frame on screen so a learner can inspect it.
- For learners who prefer reduced motion, the animation does not play until they press Play. Their still image stays in place and the video file is not fetched.
- The still image (`name-poster.png`) shows before the video loads and if the video cannot load.
- Each animation has a short caption on the page and a longer description for screen readers (`role="img"` with an `aria-label`). The video itself is hidden from assistive technology.
- The file is fetched about 200 px before it scrolls into view, not when the page loads.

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

The GCSE Learn routes for osmosis, lungs and gas exchange, and series and parallel circuits open the Year 9 and Year 10 lessons above, so the animations reach GCSE learners through those lessons.

## Not placed yet

| Animation | Why it is not placed | Where it would fit |
| --- | --- | --- |
| `diffusion-gas` | No KS3 or GCSE lesson teaches diffusion by itself. The Year 7 lesson teaches it through the lungs, so the alveolus animation is used. | A Learn lesson for GCSE Cell biology: Diffusion. |
| `diffusion-oxygen-cell` | The photosynthesis lessons do not discuss gas exchange across a cell membrane. | The same Diffusion lesson, as a second example. |
| `osmosis-red-blood-cells` | No lesson covers osmosis in animal cells. | The same Diffusion or an Osmosis part 2 lesson, as a contrast with the plant cell. |
| `current-metal-wire` | No lesson covers metallic bonding or the movement of charge in a metal. GCSE Metallic bonding and Circuits, charge and current have no Learn page. | A Learn lesson for metallic bonding or for charge and current. |

The A-level (KS5) versions of the three osmosis animations ("water potential") are not used on any KS3 or KS4 page.

## Pages left as they were

- GCSE revision pages open on a question, not on teaching, so retrieval comes before any reveal. No animation was added to them.
- Year 10 Resistance, current and power and the current–potential difference practical: the animations do not show resistance, so they were not added.
- KS3 particle model pages: the existing particle GIFs already cover states of matter.

## Files added or changed

- New: `public/assets/lesson-animation.js`, `lesson-animation.css`, `lesson-animation-placements.js` (Year 9 to 11 placements) and `public/assets/animations/` (13 MP4 files and 13 `-poster.png` stills, about 12 MB in total).
- Changed: `public/assets/ks3-catalogue.js` (the two KS3 placements), `public/assets/school-catchup-lesson.js` (loads the placements) and the heads of `public/ks3/lesson/index.html` and `public/science-catch-up/lesson/index.html`.

## Adding another animation

1. Put `name.mp4` and `name-poster.png` in `public/assets/animations/`.
2. Add its width, height, title, caption and description to the `animations` object in `lesson-animation.js`.
3. Place `<lesson-animation resource="name">` in the page, or add it to `lesson-animation-placements.js` for a Year 9 to 11 lesson.

## Checks run

`check-site`, `check-flashcards`, `check-human-biology`, `check-ks3-routes`, `check-ks3-energy-light-electricity-routes`, `check-ks3-explanation-visuals`, `check-ks3-help-return`, `check-ks3-learn-practice`, `check-ks3-particle-animations`, `check-catchup-scaffolds`, `check-catchup-visual-integrity`, `check-gcse-b2-routes` and `check-instructional-layout` passed. `check-gcse-catchup` needs `axe-core`, which was not installed where this was built, so it still needs to run in the browser workflow. In a real browser the videos played, paused, stopped when scrolled away, started as stills with reduced motion, and caused no sideways scrolling at 390 px wide.
