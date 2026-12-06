# KS3 and KS4 looping animations: audit and placements

Thirteen slow, looping MP4 animations (800 px wide, 15 to 33 seconds each) were added for KS3 and KS4. This note records where they appear, where they replace an older still diagram, and where they do not appear yet. The animation files are in `public/assets/animations/`. Every still diagram file and every diagram-drawing function stays in the repository unchanged.

## How the animations behave

- One element, `<lesson-animation resource="name">`, defined in `public/assets/lesson-animation.js` and `lesson-animation.css`. It follows the pattern of `<lesson-media>`.
- It shows a still image with a play mark until the learner presses Play. Then the silent video loops until they press Pause. Pausing keeps the current frame on screen so a learner can inspect it.
- The video file is not fetched until Play is pressed, so a page with several animations loads only the still images.
- Two visible 44 px buttons sit under the picture: **Play animation** / **Pause animation**, and **Enlarge**. The play mark on the still image is a pointer shortcut only. Nothing else on the picture answers a tap, so pinch and double-tap zoom on a phone are not intercepted. No page sets `user-scalable=no` or a maximum scale.
- **Enlarge** opens a full-screen view (a modal `<dialog>`, closed by Close, Escape or a click outside). On a desktop the picture is up to 1.5 times its size. On a phone it is never smaller than the video's own 800 px, so the labels stay readable: the learner slides sideways, pinches to zoom or turns the phone. It continues from the same frame, opens still if the animation was still, and returns focus to the Enlarge button.
- The still image (`name-poster.png`) shows before the video loads and if the video cannot load. Then the buttons are hidden.
- Each animation has a short caption on the page and a longer description for screen readers (`role="img"` with an `aria-label`). The video itself is hidden from assistive technology.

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

## Pages left as they were

- GCSE revision pages open on a question, not on teaching, so retrieval comes before any reveal. No animation was added to them.
- Year 10 Resistance, current and power and the current–potential difference practical: the animations do not show resistance, so they were not added.
- KS3 particle model pages: the existing particle GIFs already cover states of matter.

## Files added or changed

- New: `public/assets/lesson-animation.js`, `lesson-animation.css`, `lesson-animation-placements.js` (Year 9 to 11 placements), `scripts/check-lesson-animations.mjs` and `public/assets/animations/` (13 MP4 files and 13 `-poster.png` stills, about 12 MB in total).
- Changed: `public/assets/ks3-catalogue.js` (the two KS3 placements), `public/assets/school-catchup-lesson.js` (loads the placements), `public/gcse/index.html` (loads the player and holds `GCSE_LEARN_ANIMATIONS`), the heads of `public/ks3/lesson/index.html` and `public/science-catch-up/lesson/index.html`, `scripts/browser-test-site.mjs` (serves `.mp4`) and `.github/workflows/browser-smoke.yml` (runs the new check).

## Adding another animation

1. Put `name.mp4` and `name-poster.png` in `public/assets/animations/`.
2. Add its width, height, title, caption and description to the `animations` object in `lesson-animation.js`.
3. Place `<lesson-animation resource="name">` in the page, or add it to `lesson-animation-placements.js` for a Year 9 to 11 lesson.

## Checks run

`scripts/check-lesson-animations.mjs` (new, in the browser workflow) loads one page of each kind at 1280 px and at a 390 px touch phone. It confirms that each animation starts as a still with no video request, loops silently once Play is pressed, pauses, opens Enlarge at no less than the video's own width, closes with Escape and returns focus, and that no page blocks pinch zoom. Also passed: `check-lesson-media`, `check-gcse-b1-routes`, `check-gcse-b2-routes`, `check-gcse-c2-p2-routes`, `check-gcse-selection`, `check-gcse-resource-navigation`, `check-ks3-routes`, `check-ks3-energy-light-electricity-routes` and `check-ks3-learn-practice`. Earlier, `check-site`, `check-flashcards`, `check-human-biology`, `check-ks3-explanation-visuals`, `check-ks3-help-return`, `check-ks3-particle-animations`, `check-catchup-scaffolds`, `check-catchup-visual-integrity` and `check-instructional-layout` passed on the first version of the player. `check-gcse-catchup` needs `axe-core`, which was not installed where this was built, so it still needs to run in the browser workflow.
