# Static scientific diagram audit

Status: discovery and review in progress. The confirmed entries below are diagram-level records; the candidate queues are not yet fully triaged. This is a candidate file index, not a confirmed inventory of original scientific diagrams. Matches include icons, external assets, interactive graphics and non-scientific material; classify each before review. A file may contain multiple diagrams or reused components.

Resume: identify individual diagrams, authorship, contexts and teaching or assessment purpose; add one entry per diagram with findings, priority, change, verification, commit and deferred work. Check CSS and programmatically generated graphics, editable raster sources and references as well as these candidates. Inspect rendered desktop, tablet and mobile states before marking reviewed. Preserve assessment demand and simulation behaviour. Existing visual coverage documents may help locate contexts but do not substitute for this audit.

Statuses: Not reviewed; Reviewed — no change; Updated and verified; Deferred. Priority: P0 critical, P1 high, P2 medium, P3 low. No priority has been assigned to these untriaged candidates.

## Confirmed diagrams: A-level co-transport Independent Practice

All seven sources below are site-authored (introduced in commit `979c209`), each used once in `/alevel/independent-practice/co-transport/`. Source and surrounding questions were read together. The question figures intentionally omit gradient answers; answer figures appear inside the corresponding Check and improve disclosure. Their intersections between carrier and membrane are intentional. No diagram was changed. No priority finding or deferred redesign was identified for this group. Reference: this audit commit (see Git history for this document).

Verification for the group: Chromium renders in the page at 320, 768 and 1280 CSS px with answer disclosures open were visually inspected, plus a 200% page zoom of the ileum answer; no label or arrow collisions or page overflow were observed in those views. A grayscale render was inspected: labelled substances and solid/dashed arrows remain distinguishable. On white, text colours #126746 and #87410b measure 6.88:1 and 7.52:1; #1f2937 measures 14.68:1. White-backed figures retain their appearance in dark mode. The stated values are illustrative; page text explicitly qualifies the effect of electrical gradients. Formal colour-vision simulation and assistive-technology testing remain outstanding; do not infer those were performed.

| Diagram and source | Purpose and finding | Status |
| --- | --- | --- |
| Ileum question (`public/alevel/independent-practice/co-transport/diagrams/ileum.svg`) | Worked sodium comparison and glucose gradient question; directions and supplied concentrations are consistent. | Reviewed — no change |
| Ileum answer (`public/alevel/independent-practice/co-transport/diagrams/ileum-answer.svg`) | Revealed comparison of both gradients; consistent with the supplied values. | Reviewed — no change |
| Kidney question (`public/alevel/independent-practice/co-transport/diagrams/kidney.svg`) | Apply co-transport to a kidney lining cell; arrows and concentrations support the question without revealing the explanation. | Reviewed — no change |
| Kidney answer (`public/alevel/independent-practice/co-transport/diagrams/kidney-answer.svg`) | Revealed sodium and glucose gradient comparison; consistent with the supplied values. | Reviewed — no change |
| Sodium–potassium pump (`public/alevel/independent-practice/co-transport/diagrams/pump.svg`) | Context for a subsequent question about direct ATP use and maintaining the sodium gradient; out/in directions agree with adjacent text. | Reviewed — no change |
| Leaf cell question (`public/alevel/independent-practice/co-transport/diagrams/plant.svg`) | Apply proton–sucrose co-transport in an unfamiliar context; mechanism is left for the student to identify. | Reviewed — no change |
| Leaf cell answer (`public/alevel/independent-practice/co-transport/diagrams/plant-answer.svg`) | Revealed gradient comparison; directions match the supplied concentrations. | Reviewed — no change |

## Confirmed diagrams: A-level plant transport

Both illustrations were introduced in `158b8fd`. Their shared templates are in `public/alevel/plant-transport/plant-transport.js`; each is used in one task. No high-confidence diagram change was identified. Reviewed without changes; see Git history for the audit commit.

| Diagram and source | Context and purpose | Status / progress |
| --- | --- | --- |
| Plant transport tissues (`public/alevel/plant-transport/transport-tissues.svg`) | `/alevel/#plant-transport?route=learn&task=learn-tissues`; supported comparison of xylem and phloem before a question about lignin. | Reviewed — no change; no priority finding. |
| Root pathways (`public/alevel/plant-transport/root-pathways.svg`) | `/alevel/#plant-transport?route=challenge&task=challenge-casparian-a`; unfamiliar-context assessment, deliberately identifies the barrier by number. Preserve its assessment demand. | Reviewed — no change; no priority finding. |

Verification: grayscale inspection preserves the route line styles and labels. Diagram text colours #1c3b45, #357a63, #42616a, #176e9a and #a44623 have at least 4.81:1 contrast against both white and #f5f9f7. At 200% page zoom both figures remain locally scrollable and the page did not overflow; scrolling can move the figure below the sticky header that obscured the initial automated screenshot. Approximate protanopia, deuteranopia and tritanopia colour transformations were inspected; direct labels and line styles remain visible. Each image uses an accessible description; the challenge description retains the numbered barrier without naming it.

## Confirmed diagrams: KS3 and Year 9 standalone assets

These sources were introduced by site commits in the history of `public/assets/ks3-diagrams/`. Each is listed once even when reused. KS3 catalogue contexts use `/ks3/lesson/?topic=<topic>`; Year 9 contexts use `/science-catch-up/lesson/?topic=<topic>`. Discovery is based on source references, including the dynamic filename mapping in `public/assets/ks3-catalogue.js` and `public/assets/school-catchup-visuals.js`; additional uses may still need identification. No changes made or priorities assigned.

| Source and diagram | Known contexts and purpose | Status |
| --- | --- | --- |
| `cheek-cell.svg` — Human cheek cell | KS3 cells lesson and Year 9 cell-structures catch-up comparison; teaching | Updated and verified — P1: completed the Year 9 text alternative; small mobile labels remain deferred. |
| `palisade-cell.svg` — Palisade leaf cell | KS3 cells lesson and its scaffold; Year 9 cell-structures catch-up comparison and specialised-cell teaching | Updated and verified — P1: completed the Year 9 and scaffold text alternatives; small mobile labels remain deferred. |
| `ramps.svg` — Ramp comparison | KS3 fair-tests lesson `/ks3/lesson/?topic=fair-tests` in Compare the two ramp shapes; also decorative link thumbnail in focused writing | Updated and verified — P2: show the same toy in both setups, matching the fair-test instruction. |
| `oxygen-route.svg` — Oxygen route | KS3 the-body lesson and explanation `/ks3/lesson/?topic=the-body`; teaching | Updated and verified — P2: text alternative now explains what the arrows mean. |
| `flower.svg` — Flower section | KS3 reproduction supported question `/ks3/lesson/?topic=reproduction`; the lesson teaching uses a separate sequence component | Updated and verified — P1: the scaffold alternative now describes pollen movement; small mobile labels remain deferred. |
| `reaction-flask.svg` — Closed reaction flask | KS3 catalogue fallback mapping; current chemical-reactions lesson renders a separate model | Not reviewed — student-facing use not established; see discovery note. |
| `filtration.svg` — Filtration apparatus | KS3 separating-techniques lesson `/ks3/lesson/?topic=separating-techniques` and guided worked example (`&guided=1`); teaching | Reviewed — no change; no priority finding. |
| `rock-samples.svg` — Rock sample comparison | KS3 earth-structure fallback mapping; current lesson uses another model | Not reviewed — student-facing use not established. |
| `photosynthesis.svg` — Photosynthesis inputs and outputs | KS3 photosynthesis fallback mapping; current lesson uses another model | Not reviewed — student-facing use not established. |
| `displacement.svg` — Displacement reaction | KS3 metals fallback mapping; current lesson uses another model | Not reviewed — student-facing use not established. |
| `root-cell-check.svg` — Unfamiliar root cell | Year 9 cell-structures catch-up step 4 `/science-catch-up/lesson/?topic=cell-structures`; assessment, preserve A/B/C labels | Reviewed — no change; no priority finding. |
| `gut-transport-check.svg` — Gut transport | Year 9 active-transport catch-up step 3 `/science-catch-up/lesson/?topic=active-transport`; assessment, preserve demand | Updated and verified — P1: separated overlapping concentration labels into two lines. |

Year 9 gut-transport assessment review: the question asks students to infer the transport process from a nutrient moving from lower to higher concentration. The two concentration labels collided at the centre even on desktop. Split each label into two lines and extended the viewBox vertically, preserving text size, arrow, particle arrangement and assessed demand. Compared before/after question images at 320, 768 and 1280 px; labels are now separated and no page overflow was observed. Keyboard selection, correct feedback and continuation passed at 320 px. The image alternative already states the concentration relationship. `node scripts/check-catchup-scaffolds.mjs`, `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

Year 9 unfamiliar-cell assessment review: after three checks, students identify which letter is evidence of a plant cell. Inspected the question image in context at 320, 768 and 1280 px: A points to the thick outer boundary, B to an oval with folds and C to the dark oval. The existing alternative describes these visible features without naming the answer, preserving assessment demand. The monochrome rendering does not depend on colour. No source change; zoom and manual screen-reader checks remain outstanding. See Git history for this review.

KS3 standalone filtration review: this is a separate SVG from the diagram-practice filtration asset. Two lesson uses and a guided worked example show sand retained in filter paper and salt solution collected; the nearby prose explains the sequence. Inspected all three rendered uses at 320, 768 and 1280 px and checked their text alternatives. The arrows indicate stages and labels remain separated; no page overflow was observed. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

Discovery — other catalogue fallbacks: the earth-structure, photosynthesis and metals routes at 320 px render separate `ks3CatchupModel` content rather than the mapped `rock-samples.svg`, `photosynthesis.svg` and `displacement.svg`. A repository reference search found those names only in the catalogue mapping. Confirm whether any other route reaches the fallback before excluding these sources; inventory and review the replacement static model states independently. No asset changes. See Git history for this discovery record.

Discovery — reaction flask: `/ks3/lesson/?topic=chemical-reactions` at 320, 768 and 1280 px renders the separate `ks3CatchupModel`/sequence, not `reaction-flask.svg`. Repository search found the SVG only in the catalogue’s fallback mapping; confirm whether any other route can reach that fallback before treating the asset as student-facing or excluding it. The separate model and sequence static states remain in discovery. No change to the asset. See Git history for this discovery record.

Flower scaffold review: the supported question already states that pollen lands on the stigma and asks whether pollination or fertilisation has occurred. The image alternative named the structures but omitted the arrow showing the pollen route; added that relationship without changing the supplied question cue or answer. Inspected the rendered question image at 320, 768 and 1280 px and verified the live alternative. At 320 px the image is about 145 px wide and labels are approximately 8 px; P1 enlargement or a compact arrangement is deferred. The main lesson renders a separate interactive sequence, not this SVG; inventory and review its static states separately. `node scripts/check-catchup-scaffolds.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

Oxygen-route review: two teaching uses show oxygen moving from lungs via the blood to muscle, supported by adjacent explanation. The previous image alternative described arrows but not their meaning; updated it to state the oxygen relationship, without changing the figure or any assessment. Inspected both rendered uses at 320, 768 and 1280 px; labels and arrows remain separated. Verified both live alternatives and ran `node scripts/check-site.mjs` and `git diff --check`. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

Ramp comparison review: the teaching text asks students to change only ramp angle using the same toy; the image showed otherwise identical cars in different colours and needed an explanation of that visual difference. Made both cars the same colour, simplified the adjacent explanation and updated the alternative text. A/B and low/higher labels still distinguish the setups; no simulation or assessment behaviour changed. Compared rendered disclosure at 320, 768 and 1280 px, with no page overflow, and verified keyboard disclosure open/close and the decorative thumbnail use. `node scripts/check-ks3-routes.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

All paths in this table are under `public/assets/ks3-diagrams/`. Cell review: the two labelled models compare animal and plant structures; the palisade image also appears in the KS3 question scaffold and Year 9 specialised-cell step. Expanded the Year 9 comparison alternatives and the two palisade scaffold alternatives to name the structures already visibly labelled, including vacuole and ribosomes; no visual or assessed content changed. Visually inspected comparison contexts and both scaffold uses at 320, 768 and 1280 px; at 320 px scaffold images render at 235–236 px wide and their labels are roughly 11 px, so P1 enlargement or a compact alternative remains deferred. The existing inspect controls select a figure but do not enlarge it at that width. Verified the live alternatives in all three changed contexts, comparison selection and return, and progression to the Year 9 step. `node scripts/check-catchup-scaffolds.mjs`, `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Colour-vision, contrast, zoom and manual screen-reader checks remain outstanding. See Git history for this audit commit.

## Confirmed diagram: Focused Writing ramp comparison

| Source | Context and purpose | Status |
| --- | --- | --- |
| `public/assets/writing-prompts/same-car-ramps.svg` | `/teaching/focused-writing/order/`; a worked explanation asks why the same car is used at two ramp heights. | Reviewed — no change; no priority finding. |

The figure is a separate source, now visually identical to the reviewed KS3 ramp illustration. Inspected the worked-example figure at 320, 768 and 1280 px; the two labelled heights and same car are clear, with an equivalent text alternative. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. No source change. See Git history for this review.

## Confirmed diagrams: A-level required practicals

These site-authored schematics were added in `942b2c9`; the TLC provenance is also documented in `docs/required-practicals-chromatography.md`. Each asset is listed once with known uses; further references should still be checked. The static diagrams are distinct from simulation behaviour.

| Diagram and source | Context and purpose | Status / findings |
| --- | --- | --- |
| Milk clearing apparatus (`public/assets/required-practicals/rp1-apparatus.svg`) | RP1 Independent Practice `/alevel/#practical-1-practice`; teaching enzyme endpoint setup. | Updated and verified — P1: moved trypsin and water-bath labels clear of the apparatus outline and each other. Small mobile text remains deferred. |
| Potato osmosis apparatus (`public/assets/required-practicals/rp3-apparatus.svg`) | RP3 Independent Practice `/alevel/#practical-3-practice`; teaching preparation and mass measurement. | Updated and verified — P1: moved and enlarged tube letters clear of tube rims. Small mobile text remains deferred. |
| Beetroot apparatus (`public/assets/required-practicals/rp4-apparatus.svg`) | RP4 Independent Practice `/alevel/#practical-4-practice`; teaching temperature treatments and pigment measurement. | Deferred — P1: small mobile labels need a more accessible enlargement or layout. |
| Glucose calibration apparatus (`public/assets/required-practicals/rp11-apparatus.svg`) | RP11 Independent Practice `/alevel/#practical-11-practice`; teaching standards and colorimetry. | Updated and verified — P2: separated the settling caption from the bath outline. Small mobile text remains deferred. |
| Thin-layer chromatography (`public/assets/required-practicals/rp7-tlc.svg`) | `/alevel/#practical-7?route=learn&task=learn-setup` teaching and `/alevel/#practical-7-practice` optional apparatus disclosure; diagram shows setup and pencil baseline. | Deferred — P1: labels are approximately 10 CSS px at 320 px (254–262 px rendered image width); assessment demand unchanged. Source and two contexts checked; desktop/tablet/mobile before renders inspected. A prototype local horizontal scroll enlarged labels but separated them from the apparatus on mobile; reverted because it increases split attention. A compact alternative arrangement or accessible enlargement needs careful design and verification in both uses. No source change. |
| Hill reaction (`public/assets/required-practicals/rp8-hill.svg`) | RP8 Independent Practice (`/alevel/#practical-8-practice`), generated by `public/alevel/practical-mechanisms.js`; teaching setup for DCPIP readings. | Updated and verified — P1: moved tube letters clear of the light rays and thermometer. Small mobile text remains deferred. |
| Yeast tubes (`public/assets/required-practicals/rp9-yeast.svg`) | RP9 Independent Practice (`/alevel/#practical-9-practice`), generated by `public/alevel/practical-mechanisms.js`; teaching setup and controls. | Deferred — P1: the warm control is not distinguished from the live tube; small mobile text. |
| Respirometer (`public/assets/required-practicals/rp9-respirometer.svg`) | RP9 Independent Practice (`/alevel/#practical-9-practice`), generated by `public/alevel/practical-mechanisms.js`; related apparatus and control. | Updated and verified — P1: moved the direction label inside the viewBox; it had been clipped. The arrow still points towards the chamber. Deferred P1: small labels on narrow screens and the soda-lime label crosses the stopper outline; a more considered layout is needed. |

RP11 glucose calibration review: the teaching figure shows preparation, heating, precipitate settling and measurement of the clear liquid. Moved the settling caption slightly down from the bath outline without shrinking it; the explanatory content and 680 nm reading are unchanged. Compared before/after at 320, 768 and 1280 px; no page overflow or caption clipping observed. At 320 px the diagram is 262 px wide and some labels remain about 10 px; defer a more accessible in-page enlargement or layout. `RP11_CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/check-rp11-catchup-return.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

RP4 beetroot review: the teaching schematic compares temperature treatments, pigment leaving the vacuole and colorimetry. Inspected the image at 320, 768 and 1280 px, with no page overflow; the darker warm sample remains distinguishable in a grayscale desktop render. At 320 px the image is 262 px wide and several labels are around 9–10 px. A full-size link and descriptive alternative exist, but defer a more accessible in-page enlargement or alternate arrangement. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

RP1 and RP3 apparatus review: both are teaching schematics with descriptions and full-size diagram links. In RP1 the trypsin label crossed the bath outline; moved it and the water-bath label to give both clear space. In RP3 A/B/C crossed the tube rims; moved and enlarged them above the tubes. No scientific content changed. Compared before/after at 320, 768 and 1280 px; no page overflow observed. Mobile labels remain small and an improved enlargement or layout is deferred. The shared practical route, feedback and viewport checks passed with system Chromium, as did `node scripts/check-site.mjs` and `git diff --check`; contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

Hill and yeast review: inspected both apparatus figures in their practical context at 320, 768 and 1280 px, with no page overflow. In the Hill figure, B crossed a light ray and C overlapped the thermometer; repositioned A, B and C beside their tubes and compared before/after renders at all three widths. Tube contents and the described light/dark comparison are unchanged. In the yeast figure, the adjacent text describes a heat-killed control but the two warm tubes are visually identical and not individually identified; defer a subject-aware clarification rather than assign a tube arbitrarily. Both figures render at 262 px on mobile, making some text roughly 10 px; defer an accessible enlargement or alternate arrangement. Image alternatives describe the apparatus. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node scripts/check-alevel-practicals.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

Respirometer verification: compared before and after renders at 320, 768 and 1280 px; inspected grayscale and 200% zoom in dark mode. No page overflow in these checks. Text #233e4c contrasts at least 9.55:1 against its light backgrounds. The SVG has one source use, with an equivalent image description. `node scripts/check-site.mjs`, `node scripts/check-alevel-practicals.mjs` (system Chromium) and `git diff --check` passed. Approximate colour-vision simulation and screen-reader testing remain outstanding; the small text and overlapping label are recorded for follow-up. See this audit commit in Git history.

TLC follow-up: check contrast, grayscale, colour-vision, zoom, the disclosure and neighbouring layouts when a viable arrangement is prepared. Preserve distinction between the TLC plate and the linked paper simulation. Review reference: Git history of this document.

## Confirmed diagrams: shared diagram practice

These original assets are drawn by `public/assets/diagram-practice.js` from state definitions in `diagram-practice-data.js` and `diagram-depth-data.js`. Each state is listed once by source; the route identifies its known course activity via `diagram-practice-redirect.js`, or the Human Biology catch-up mapping for kidney graft. Their models support teaching and related label, choice, matching or explanation checks; inspect each question separately before making changes so answers are not revealed. The listed route is a starting point, not proof that all reuse contexts have been found. Entries without a finding remain **Not reviewed**, with no assigned priority, changes or verification in this audit. Additional static overlays and programmatic diagrams still require discovery.

| Source (under `public/assets/practice-diagrams/`) | Diagram / activity | Known route | Status |
| --- | --- | --- | --- |
| `kidney-graft.svg` | Human Biology F170: Trace the connections to a transplanted kidney — A donor kidney in the lower abdomen | `/human-biology/#catchup/f170/2.1.4.graft` | Deferred — P1: very small diagram labels at 320 px; see below. |
| `breath-in.svg` | Human Biology F170: Breathing in and out — Breathing in | `/human-biology/#catchup/f170/2.2.2`, `/human-biology/#catchup/f170/2.1.3` and F170 Challenge `visual-f170-volume-pressure` | Deferred — P1: mobile C marker obscures the diaphragm movement arrow in the teaching and label views; see below. |
| `breath-out.svg` | Human Biology F170: Breathing in and out — Breathing out | `/human-biology/#catchup/f170/2.2.2` and `/human-biology/#catchup/f170/2.1.3` | Deferred — P1: dome overlaps the lung silhouettes; anatomical interpretation requires subject review. |
| `airway.svg` | Human Biology F170: The lining of an airway — Airway lining | `/human-biology/#catchup/f170/1.2.2`; F170 Challenge `visual-f170-airway-goblet` and `visual-f170-airway-block` | Deferred — P2: the B marker crosses the movement arrow in teaching; see below. |
| `cuff.svg` | Human Biology F171: Measuring blood pressure — Upper-arm measurement | `/human-biology/#catchup/f171/4.2.2`, `/human-biology/#catchup/f171/a4`; Challenge `visual-f171-cuff-systolic`, `case-visual-rested-pressure` | Updated and verified — P1: moved the C leader endpoint off the reading; remaining mobile marker overlap is deferred. |
| `cast.svg` | Human Biology F171: How a cast supports healing — Forearm cast cutaway | `/human-biology/#catchup/f171/2.1`, `/human-biology/#catchup/f171/a2`; Challenge `visual-f171-cast-mechanism` and `case-visual-cast-comparison` | Reviewed — no change; no priority finding. |
| `antibody.svg` | Human Biology F171: Antibody structure and binding — One antibody molecule | `/human-biology/#catchup/f171/a3`; Challenge `visual-f171-antibody-region` and `visual-f171-antibody-change` | Updated and verified — P1: moved the C leader endpoint from the empty gap onto the antibody stem. |
| `filtration.svg` | KS3: Separating sand from water — Filtration apparatus | `/ks3/lesson/?topic=separating-techniques#activity-filtration` | Updated and verified — P1: corrected an inverted receiving-beaker fill that made the filtrate region ambiguous. |
| `circuit-open.svg` | KS3: Follow a complete circuit — Switch open | `/ks3/lesson/?topic=electricity#activity-circuits` | Updated and verified — P1: moved the A and C overlay markers to expose the switch gap and cell symbol at narrow widths. |
| `circuit-closed.svg` | KS3: Follow a complete circuit — Switch closed | `/ks3/lesson/?topic=electricity#activity-circuits` | Reviewed — no change; no priority finding. |
| `gas-syringe.svg` | KS3: Squeezing a gas — A sealed syringe | `/ks3/particles/#activity-syringe` | Reviewed — no change; no priority finding. |
| `iv-circuit.svg` | GCSE Combined Science: Measuring current and potential difference — An I–V circuit | `/gcse/?activity=iv-circuit#topic-p2` | Deferred — P1: markers obscure circuit features at 320 px; see below. |
| `electrolysis.svg` | GCSE Combined Science: Electrolysis of copper chloride solution — Copper chloride solution | `/gcse/?activity=electrolysis#topic-c4` | Updated and verified — P1: enlarged polarity signs and moved gas bubbles from above the surface into the solution. |
| `leaf.svg` | GCSE Combined Science: Leaf structure and gas exchange — Leaf cross-section | `/gcse/?activity=leaf#topic-b2` | Updated and verified — P1: moved the air-space endpoint into a gap; mobile stoma marker overlap remains deferred. |
| `phloem.svg` | A-level Biology: The mass flow hypothesis — One source-to-sink route | `/alevel/#catchup-a3-phloem` | Deferred — P1: mobile question marker obscures the sink and unloading arrow. |
| `nephron.svg` | A-level Biology: The nephron and selective reabsorption — Blood and filtrate routes | `/alevel/#catchup-a6-kidney` | Deferred — P1: mobile targets crowd the glomerulus and collecting duct; vascular relationships need subject review. |
| `sarcomere-long.svg` | A-level Biology: Sliding filaments in a sarcomere — Longer sarcomere | `/alevel/#catchup-a6-sliding` | Reviewed — no change; no priority finding. |
| `sarcomere-short.svg` | A-level Biology: Sliding filaments in a sarcomere — Shorter sarcomere | `/alevel/#catchup-a6-sliding` | Reviewed — no change; no priority finding. |
| `insulation.svg` | Focused Writing: Explain a difference in cooling — Two cooling setups | `/teaching/focused-writing/gcse/compare-insulation/#activity-insulation` | Updated and verified — P1: moved three callouts to clear clipping, the heat arrow and the wrapped-can label on mobile. |
| `quadrats.svg` | Focused Writing: Evaluate a claim about mowing — Sampling two meadow patches | `/teaching/focused-writing/gcse/meadow-biodiversity/#activity-quadrats` | Updated and verified — P1: moved the Patch A endpoint out of a quadrat; mobile marker crowding remains deferred. |
| `skin-warm.svg` | Human Biology F170: Heat loss through the skin — Too warm | `/human-biology/#catchup/f170/3.1.1` | Deferred — P1: the mobile B target partly covers the sweat-gland illustration. |
| `skin-cool.svg` | Human Biology F170: Heat loss through the skin — Too cold | `/human-biology/#catchup/f170/3.1.1` | Reviewed — no change; no priority finding. |
| `cycle-curves.svg` | Human Biology F170: Hormone patterns across the menstrual cycle — Illustrative cycle | `/human-biology/#catchup/f170/3.3.2` | Updated and verified — P1: removed a line through day labels, moved A away from the LH peak, and distinguished FSH by dots. |
| `screening-grid.svg` | Human Biology F171: Interpreting screening results — Fictional results | `/human-biology/#catchup/f171/4.2.1`, `/human-biology/#catchup/f171/a4` | Deferred — P1: mobile question markers cover table values and headings. |
| `simple-distillation.svg` | GCSE Combined Science: Simple distillation of salt solution — Distillation apparatus | `/gcse/?activity=distillation#topic-c1` | Updated and verified — P1: corrected the receiving-liquid fill and placed the thermometer tip by the sidearm as the teaching description states. |
| `glass-ray.svg` | KS3: Trace light through a glass block — Air, glass, air | `/ks3/lesson/?topic=light-and-sound#activity-refraction` | Updated and verified — P1: moved three leader endpoints off the direction arrowheads and moved A away from the incoming ray. |
| `synapse-rest.svg` | A-level Biology: Transmission across a cholinergic synapse — Impulse arrives | `/alevel/#catchup-a6-synapse` | Updated and verified — P1: moved mobile A marker off the vesicle and pointed its leader to the sac boundary. |
| `synapse-release.svg` | A-level Biology: Transmission across a cholinergic synapse — Transmitter crosses | `/alevel/#catchup-a6-synapse` | Deferred — P2: clarify the downward postsynaptic arrow and depiction of release in a subject-reviewed redesign. |
| `trolley-force.svg` | Focused Writing: A fair test of force and acceleration — Trolley, pulley and hanging mass | `/teaching/focused-writing/gcse/trolley-acceleration/#activity-trolley` | Deferred — P1: mobile B and C question markers obscure the removable and hanging masses. |
| `inheritance-grid.svg` | GCSE Combined Science: An inheritance grid for two carriers — Ff × Ff | `/gcse/?activity=inheritance#topic-b6` | Updated and verified — P1: enlarged the uppercase and lowercase allele headings for narrow screens. |

Additional confirmed assessment diagrams (both original site assets, each used by the Challenge figure mapping; see `content-knowledge.js` and `challenge-extension.js`). Preserve assessment demand; inspect question and feedback states before changing.

| Source | Context and purpose | Status |
| --- | --- | --- |
| `public/assets/practice-diagrams/septal-openings.svg` | Human Biology F170 Challenge `f170-septal-openings`; interpret upper and lower septal gaps. | Reviewed — no change; no priority finding. |
| `public/assets/practice-diagrams/chromatogram.svg` | Human Biology F173 Challenge `f173-chromatogram-transfer`; calculate Rf and interpret a match. | Deferred — P1: numerical labels are very small at mobile width. |


Focused Writing quadrats review: the model shows six equal sampling grids per patch, and the question asks which item defines one sample area. B describes the area around the grids in Patch A but its endpoint lay inside a grid; moved it into the patch outside the grids. The supplied counts, A target and assessed answer are unchanged. Compared model and question views before/after at 320, 768 and 1280 px; no page overflow observed. Keyboard selection of A, correct feedback, enlargement and focus return passed at 320 px. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. P1 deferred: at 320 px large question targets overlap several grids and B/C approach or cross figure edges; a more spacious mobile arrangement needs contextual verification. Colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

Focused Writing insulation review: the model compares two cooling setups and the question asks students to identify the independent variable. On the 320 px question A was clipped at the top, B covered the wrapped-can heat arrow and C obscured the can label. Moved the three markers into available outer space while retaining their targets; the values and question demand are unchanged. Compared model and question views before/after at 320, 768 and 1280 px; no page overflow observed. Keyboard selection of B, correct feedback, enlargement and focus return passed at 320 px. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

A-level sarcomere review: the paired teaching states compare Z-line separation, overlap and A-band width; the question tests the labelled longer state. Compared both states and the question at 320, 768 and 1280 px; the Z lines move closer while the thick filament/A-band width and individual thin filament lengths remain the same. No obstructing target collision or page overflow observed. In a grayscale desktop render the filaments remain distinguishable by thickness and myosin heads, with labels available in the teaching model. Colour-vision simulation, numerical contrast, zoom and keyboard/screen-reader checks remain outstanding. No source change. See Git history for this review.

A-level nephron review: the model describes filtration and selected reabsorption movements, and questions assess the glomerulus, capsule, proximal tubule and collecting duct. Inspected teaching and question views at 320, 768 and 1280 px; no page overflow observed. On mobile, targets crowd the glomerular region and the right-hand marker approaches the figure edge. The schematic intentionally shows selected capillaries, but their incomplete connections and the filtration arrow merit subject review before altering the vascular drawing. A larger or rearranged mobile question layout is deferred; preserve assessed labels and mechanism. Grayscale, contrast, colour-vision, zoom and keyboard/screen-reader checks remain outstanding. No source change. See Git history for this review.

A-level phloem review: the model represents one source-to-sink route, loading and unloading, and net water movement between xylem and sieve tube; the label question includes a sieve plate and sink. Inspected teaching and label views at 320, 768 and 1280 px, with no page overflow. At 320 px the D question marker obscures much of the sink and unloading arrow, and the source/sink text is small. The SVG itself also names the sink while a question asks students to identify it; changing that cue would change assessment demand and is deferred for an assessment review. A mobile arrangement needs more room without covering another process; no source change. Grayscale, contrast, colour-vision, zoom and keyboard/screen-reader checks remain outstanding. See Git history for this review.

GCSE leaf review: the model and question distinguish palisade tissue, air space, stoma and cuticle. The B endpoint lay on the boundary of a spongy-mesophyll cell; moved it into a visible gap below the cells. The described structure and assessed answer remain unchanged. Compared model and label views before/after at 320, 768 and 1280 px; no page overflow observed. Keyboard label placement and correct feedback passed at 320 px. P1 deferred: the 320 px C question marker covers the stoma and part of its gas arrow and is clipped at the figure edge. A trial relocation drew a long leader through other tissues, so it was reverted; a larger or rearranged mobile view needs design and testing. Grayscale, colour-vision, contrast, zoom, enlargement and screen-reader checks remain outstanding. See Git history for this audit commit.

GCSE electrolysis review: the teaching image shows inert electrodes, copper coating, bubbles and ion movement; questions ask students to identify the electrodes and electrolyte. Two bubbles were drawn in the air above the liquid. Moved them into the solution beside the positive electrode and enlarged the polarity signs from 23 to 32 viewBox units. The electrodes, coating, directions and assessed answers remain unchanged. Compared model and label views before/after at 320, 768 and 1280 px; no page overflow or sign collisions observed. Keyboard labelling, correct feedback, enlargement and focus return passed at 320 px. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F173 chromatogram assessment review: inspected the Challenge question at 320, 768 and 1280 px in an isolated local session. The upper unknown and K both lie at 8 cm; subtracting the 2 cm baseline from that position and the 10 cm front gives Rf 0.75, consistent with the feedback rather than proving identity. At 320 px the figure is about 240 px wide and numerical labels are roughly 8 px; the existing alternative supplies the positions, but a larger or alternate question layout is needed without changing the assessment. Keyboard selection and correct feedback passed at 320 px. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 septal-opening assessment review: in the Challenge question, P has a gap between the upper chambers and Q between the lower chambers; students identify which are atrial and ventricular. Inspected the question at 320, 768 and 1280 px using an isolated local session. Dashed circles and positions distinguish the gaps without relying on colour; the alternative describes positions without naming the assessed answer. Keyboard selection of the correct answer and feedback passed at 320 px. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

GCSE inheritance-grid review: students use F and f row and column headings to derive the genotypes, including in matching and selection questions; the empty outcome cells intentionally preserve that demand. Increased the four SVG headings from 27 to 36 viewBox units and adjusted their positions so uppercase and lowercase alleles are easier to distinguish on narrow screens. The headings, grid, answers and alternatives remain unchanged. Compared teaching and matching before/after at 320, 768 and 1280 px and inspected the four-option selection view at 320 px; headings remain clear of the targets. No page overflow observed. Keyboard matching, correct feedback, enlargement and focus return passed at 320 px. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

Focused Writing trolley review: the model supports a fair-test explanation and the question asks learners to match equipment roles. Compared teaching and question views at 320, 768 and 1280 px; the trolley, pulley and string are visible at wider sizes, but at 320 px the B and C question markers obscure much of the small removable mass and hanging mass. No page overflow was observed. The available space is too constrained to move both markers safely without obscuring other equipment or separating them from their targets; defer a mobile-specific arrangement or enlargement for contextual verification, preserving the assessed matching demand. The existing enlarge control supplies a larger view. Grayscale, contrast, colour-vision, zoom and keyboard/screen-reader checks remain outstanding. No source change. See Git history for this review.

A-level synapse review: the teaching states describe an arriving impulse and release across the cleft; the first state also supports matching and identification questions. At 320 px the first state’s A question marker covered part of the vesicle and terminal. Moved the marker to clear space and its endpoint from the vesicle contents to the sac boundary, retaining the same structure and assessed answer. Compared before/after label views and both original states at 320, 768 and 1280 px; the leader now clears the impulse arrow and the sac remains visible. No page overflow observed. Keyboard matching, correct feedback, enlargement and focus return passed at 320 px. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. The release state’s downward arrow through the postsynaptic membrane is not explicitly explained and fusion is described in text rather than clearly depicted: defer a subject-reviewed clarification rather than alter the mechanism here. Grayscale, colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for the audit commit.

KS3 glass-ray review: the model and label question show an incident ray bending towards the normal in glass and an emergent ray bending away and remaining parallel to the incident ray. The A, B and C leader endpoints covered the direction arrowheads; moved them to points on the same ray segments and moved the A marker clear of the incident ray. The source and answers are unchanged. Compared model and question before/after at 320, 768 and 1280 px; no page overflow. Inspected grayscale and an approximate protanopia transformation at 320 px; ray, block and dashed normals remain distinct. Keyboard placement of all four labels, correct feedback, enlargement and focus return passed at 320 px. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Further colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

GCSE simple-distillation review: the teaching model and label question illustrate a flask, condenser and receiver; cooling water direction is explained beside the model. Oppositely wound receiver paths coloured the space above the liquid line while leaving the collected liquid below it unfilled. Separated the liquid fill from the outline. The thermometer stroke previously continued below the sidearm despite the description and A cue locating its bulb by the sidearm; shortened it to end at the sidearm. The intended vapour and cooling-water routes, labels and assessed answers remain unchanged. Compared before/after teaching and label views at 320, 768 and 1280 px; inspected grayscale, approximate protanopia, deuteranopia and tritanopia transformations and a 200% CSS-zoom capture (partly covered by the sticky header). Keyboard label placement, correct feedback, enlargement and focus return passed at all three widths, with no page overflow observed. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Full contrast and manual screen-reader review remain outstanding. See Git history for the audit commit.

Human Biology menstrual-cycle review: the teaching graph shows illustrative relative hormone patterns and its label/point questions ask learners to identify the peaks. The original had an extra horizontal stroke through the day numbers and the A target sat on the LH peak at 320 px. Removed the redundant stroke and moved A away from the peak, leaving the axes, curve positions and assessed relationships unchanged. FSH and progesterone were both dashed; changed FSH to dotted and updated the adjacent description, so these curves can be distinguished without colour. Expanded the image alternative with the named hormone patterns. Compared before/after teaching and label views at 320, 768 and 1280 px; inspected grayscale, approximate protanopia, deuteranopia and tritanopia transformations and a 200% CSS-zoom dark-theme capture, which was partly covered by the sticky header. Graph strokes contrast at least 4.7:1 against #fafcfb. Keyboard label placement, correct feedback, enlargement and focus return passed at all widths, with no page overflow observed. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Deferred subject review: the graph is labelled relative and illustrative but does not state whether the different hormones share a numerical scale; do not infer absolute cross-hormone concentration comparisons. Manual screen-reader review remains outstanding. See Git history for the audit commit.

Human Biology screening-grid review: the teaching model presents a fictional 2×2 table and the questions ask learners to label outcomes and interpret the numbers. Inspected both teaching uses and their label views at 320, 768 and 1280 px. At 320 px the 44 px question markers cover parts of the 16, 4 and 168 cells and column labels; at larger widths the same markers separate from the values. The image alternative supplies the cell values and the enlarged view exists, but the default view should remain legible. Defer a layout change until it can expose values without moving targets onto another heading or altering the assessment; a wider or differently arranged question view needs contextual and keyboard/drag verification. No page overflow was observed. Grayscale, contrast, zoom and assistive-technology checks remain outstanding. No change made. See Git history for the review record.

Human Biology thermoregulation review: the paired teaching states show altered superficial blood flow and the presence or absence of sweat, with surrounding explanations; the warm-state matching question asks learners to identify the surface, gland and vessel. In the 320 px matching view, the B target partly covers the sweat gland. Defer a placement change until it can expose the gland without colliding with the other markers or changing their accessible target behaviour. The cold state has no question overlay; its thinner superficial vessel and absence of sweat are consistent with the accompanying simplified explanation. Inspected both states and the warm matching view at 320, 768 and 1280 px. The cold view was also inspected in grayscale, approximate protanopia, deuteranopia and tritanopia transformations and a 200% CSS-zoom dark-theme capture (partly covered by the sticky header). Cold-state vessel and duct strokes #aa4554, #3a789b and #26786e contrast 4.39:1, 3.74:1 and 4.06:1 respectively against #f6dec9. The state switch worked by keyboard and no page overflow was observed. The two states have distinct descriptions; manual screen-reader review remains outstanding. Complete the warm state's zoom, contrast and colour-vision checks when resolving the marker issue. No change made. See Git history for the review record.

Human Biology cast review: the teaching figure presents a deliberately simplified cutaway, identifies the cast, fracture and bone, and distinguishes mechanical stability from biological repair. The same unmarked asset supports two Challenge questions; its illustration does not add answers to the questions. Inspected teaching and label views and loaded both Challenge uses at 320, 768 and 1280 px. Grayscale and approximate protanopia, deuteranopia and tritanopia transformations were inspected; outlines and positional labels distinguish the structures. A 200% CSS-zoom capture was inspected but the sticky header covered part of it. Bone outline #876531 on #efd59b is 3.72:1, cast outline #26786e on #cbe0dd is 3.82:1 and outer outline #637580 on #fafcfb is 4.65:1. Keyboard label placement and correct feedback passed in both teaching uses at all three widths, with no page overflow observed. No change made; manual screen-reader review remains outstanding. See Git history for the audit commit.

Human Biology antibody review: the teaching model identifies antigen, antigen-binding site and constant region; its label and point questions use the same state. The unmarked image is reused in two Challenge items about complementarity and altered antigens. The C leader previously ended in the gap between the two stem strokes, making the constant region ambiguous. Its endpoint now lands on a stem stroke; the underlying diagram and assessment text are unchanged. Compared teaching and label renders before/after at 320, 768 and 1280 px, and loaded both Challenge contexts at each width. Inspected grayscale, approximate protanopia, deuteranopia and tritanopia transformations and a 200% CSS-zoom dark-theme capture; the sticky header partially covered that zoom capture. The antigen has a distinct shape, and the C endpoint remains visible without colour. Core strokes #387b88, #aa4554 and #916229 contrast at least 4.68:1 against #fafcfb. Keyboard label placement and correct feedback passed at all three widths, with no page overflow. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Full screen-reader review remains outstanding. See Git history for the audit commit.

Human Biology blood-pressure cuff review: the teaching diagram illustrates an upper-arm cuff and a 124/78 reading, and its label and calculation questions use the same figure. The unmarked image also appears in two Challenge items; their question stems contain the relevant numbers, and no answer cue was added. The C leader endpoint covered the digits in the teaching and question views. Moved its endpoint to the display edge and changed the associated cue to identify the display; clarified the teaching text to say systolic is first and diastolic second, matching the displayed side-by-side notation. The image and assessment data remain unchanged. Compared teaching and label renders before/after at 320, 768 and 1280 px; checked both teaching uses and both Challenge figures at those widths. Keyboard placement and feedback passed for both teaching uses, with no page overflow. Grayscale and approximate protanopia, deuteranopia and tritanopia transformations were inspected; a 200% CSS zoom dark-theme capture was inspected, although the sticky header partially covered that capture. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Deferred P1: at 320 px, the larger interactive C target still partly overlaps the displayed value in the label question, and the digits are very small. Moving the marker without obscuring another feature or extending outside the image needs a more considered layout; the written number is also provided in the numerical question. Full screen-reader and contrast review remain outstanding. See Git history for the audit commit.

Human Biology kidney-graft review: the previous inventory route omitted `.graft`; corrected above. This teaching model and its three route-tracing questions show blood entering through the donor renal artery, leaving through the renal vein, and urine passing through the donor ureter to the bladder. The figures repeat alongside questions, whose written choices also contain the routes; do not remove this deliberate support or alter the task demand. Inspected the model and first question at 320, 768 and 1280 px, and the enlarged model at 320 px. Diagram labels are very small at 320 px; the existing enlarge control makes them larger but requires panning, separating routes from one another. Defer a compact alternative arrangement pending a layout that improves readability without breaking connections or assessment context. The SVG has a description and artery/vein use solid and dashed lines in addition to colour. Grayscale, colour-vision, contrast, remaining questions and assistive-technology checks remain outstanding. No change made. See Git history for the review record.

Human Biology airway review: the teaching model depicts mucus above ciliated cells, a goblet cell and an arrow described as movement towards the throat; its label and identification questions use the same asset. Two Challenge questions reuse the unlabelled image to assess mucus secretion and impaired ciliary clearance. Their intended answers are not added to the illustration. Inspected teaching and label views, and both Challenge contexts, at 320, 768 and 1280 px. No page overflow was found in teaching. The B overlay sits on the shaft of the movement arrow at all widths; both arrow ends remain visible, but a better placement needs care to avoid obscuring cilia, mucus or other targets. Defer this P2 placement issue rather than changing assessment cues. Graphical colours #3a789b and #26786e have 4.7:1 and 5.1:1 contrast against #fafcfb; #916229 on #efd59b is 3.68:1 and #aa4554 on #f1bcc2 is 3.45:1. Grayscale, colour-vision, zoom, other uses and assistive-technology review remain outstanding. No change made. See Git history for the review record.

Human Biology breathing review: the two teaching states explain inward and outward rib movement and quiet expiration. The breathing-in asset is also used without the teaching markers in the F170 Challenge item `visual-f170-volume-pressure`; its question asks for the pressure relationship, so do not add answer cues. Inspected both teaching states and the breathing-in assessment image at 320, 768 and 1280 px, the mobile label question, and the shared `/human-biology/#catchup/f170/2.1.3` teaching use at 320 px. The C marker in the mobile breathing-in teaching and label views obscures the downward diaphragm arrow. Two alternative marker placements were tested and reverted: one collided with B and the other ran a leader along the diaphragm. Defer a placement change until both relationships can be shown without collisions and the existing keyboard/drag targets and assessment demand preserved. The exhalation diaphragm arc visibly crosses the lower lung silhouettes, potentially implying lung tissue lies below the diaphragm; whether the projection conveys the intended anatomy needs independent subject review and a more substantial illustration change. No scientific model was changed. No page overflow was observed at the inspected widths. Contrast, colour-vision, zoom and assistive-technology checks remain outstanding before either entry can be closed. See Git history for the review record.

KS3 syringe review: the teaching diagram and associated point/choice questions show a capped syringe, fixed number of particles and a labelled inward push at constant temperature. The direction and assumptions agree with the adjacent explanation; the question still asks the learner to identify the moving piston. Model and question were inspected in context at 320, 768 and 1280 px; a 200% CSS-zoom dark-theme render, grayscale and approximate protanopia, deuteranopia and tritanopia transformations were inspected. Labels and arrow direction remained clear, with no page overflow in these views. Main ink #263d4e, arrow #aa4554 and particle colour #26786e contrast at least 5.1:1 against #fafcfb. Keyboard selection, correct feedback, enlargement and focus return passed at all three widths. The image has an equivalent description. No change made; manual screen-reader testing remains outstanding. See Git history for the review commit.

KS3 filtration review: the model and label question use `public/assets/practice-diagrams/filtration.svg` through the shared diagram-practice state; the similarly named `public/assets/ks3-diagrams/filtration.svg` is a different asset and remains unreviewed. The two combined beaker paths had opposing winding directions, leaving the region below the liquid line unfilled while colouring the space above. Separating the liquid fill from the beaker outline puts the filtrate below its surface, consistent with marker C and the adjacent description. Residue, paper, targets and assessed answers are unchanged. Compared before/after teaching and question renders at 320, 768 and 1280 px; inspected 200% CSS zoom, grayscale and approximate protanopia, deuteranopia and tritanopia transformations. The labelled shapes and liquid surface remain identifiable without colour. Core outlines #3a789b, #8b7143 and #916229 have at least 4.49:1 contrast against #fafcfb. No page overflow was observed at those widths; keyboard label placement and correct feedback passed. `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Manual screen-reader testing remains outstanding. See the Git history of this log for the audit commit.

KS3 open/closed circuit review: the teaching model compares a broken single loop and a completed loop, with the lamp lit in the latter; the associated question asks learners to identify components and reason about a break elsewhere. The states include textual descriptions and the closed lamp has rays as well as colour. On the open state, the A and C teaching and assessment callouts were repositioned in `public/assets/diagram-practice.js`; the underlying SVG, target endpoints, labels and answers were not changed. Compared before/after rendered teaching and label states at 320, 768 and 1280 px, and inspected grayscale and 200% CSS zoom. No page overflow appeared at those widths. Keyboard placement, correct feedback, enlargement and focus return passed at all three widths; `node scripts/check-diagram-clarity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Core circuit ink #263d4e has 10.96:1 contrast and the lamp rays #a2691d have 4.46:1 against #fafcfb. Approximate colour-vision simulation and manual screen-reader checks remain outstanding. See the Git history of this log for the audit commit.

Circuit follow-up: the base circuit is used with interactive markers in `/gcse/?activity=iv-circuit#topic-p2`. A 320 px render shows the B and C markers obscuring the voltmeter and resistor; 768 and 1280 px renders separate them. The enlarged diagram pans locally at narrow widths and provides an alternative, but requires horizontal navigation. The target controls and instructions are part of the assessment; repositioning them must retain target sizes, connections, keyboard and drag behaviour, and not give away the answer. Defer a layout change until these constraints can be met without creating new collisions. Inspected all three rendered sizes and the mobile enlarged view; no code changed. Complete scientific, contrast, colour-vision and other reuse checks before closing this entry. See the Git history of this log for the audit reference.

## Confirmed diagrams: Human Biology standalone figures

| Source | Context and purpose | Status |
| --- | --- | --- |
| `public/human-biology/division-fields.svg` | F170 meiosis independent practice `/human-biology/#catchup/f170/1.1.5.meiosis`; compare moving structures in two fields. | Reviewed — no change; no priority finding. |
| `public/human-biology/f171-aorta-measurements.svg` | F171 aorta teaching, worked model and daily-life example `/human-biology/#catchup/f171/1.2.1.aorta`; compare diameter and pressure measurement. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f171-asthma-airway.svg` | F171 airways teaching and worked model `/human-biology/#catchup/f171/1.2.1.airways`, and disease recap `/human-biology/#catchup/f171/a1/2`; compare airway openings. Assessment-sensitive. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f171-blood-pressure-reading.svg` | F171 assessment teaching `/human-biology/#catchup/f171/4.1`; interpret a fictional cuff reading. | Reviewed — no change; no priority finding. |
| `public/human-biology/f171-bmi-example.svg` | Same lesson; calculate an illustrative BMI. | Reviewed — no change; no priority finding. |
| `public/human-biology/f171-activity-breathlessness.svg` | F171 airways and oxygen teaching/recap `/human-biology/#catchup/f171/1.2.1.airways/3`, `/human-biology/#catchup/f171/1.2.1.oxygen/4`; illustrate a possible activity pause. | Reviewed — no change; no priority finding. |
| `public/human-biology/f171-air-blood-prevention.svg` | F171 viral prevention comparison and worked model `/human-biology/#catchup/f171/1.3.1.viruses`; distinguish exposure routes. | Updated and verified — P1: shortened the ventilation arrow away from its label; narrow model text needs responsive review. |
| `public/human-biology/f171-antigen-presentation.svg` | F171 immunity teaching and worked model `/human-biology/#catchup/f171/a3`; compare helper T and B-cell recognition. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f171-aorta-local-widening.svg` | F171 aorta teaching and worked model `/human-biology/#catchup/f171/1.2.1.aorta`; compare schematic aortic outlines. Assessment-sensitive. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-mitochondrial-donation.svg` | F170 cell-division recap `/human-biology/#catchup/f170/1.1.5/2`; compare mitochondrial sources in one donation approach. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-stem-cell-states.svg` | F170 cells recap `/human-biology/#catchup/f170/1.1.1/2`; compare adult stem-cell activity and pluripotent potential. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-vesicle-traffic.svg` | F170 membrane teaching `/human-biology/#catchup/f170/1.1.4.surface` and optional revision explanation `/human-biology/membrane-components-revise.html#q4`; contrast endocytosis and exocytosis. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-water-active.svg` | F170 membrane transport teaching `/human-biology/#catchup/f170/1.1.4`; compare osmosis and active transport. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-transplant-risk.svg` | F170 treatment recap `/human-biology/#catchup/f170/2.1.4/0`; show matching and immunosuppression as risk reduction. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-vad-risks.svg` | Same recap, step 2; illustrate possible device complications. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-ventilation-example.svg` | F170 respiratory measurement teaching and worked model `/human-biology/#catchup/f170/2.2.3`; calculate illustrative ventilation. | Reviewed — no change in teaching use; worked-model states remain to inspect. |
| `public/human-biology/f170-ventricle-damage.svg` | F170 organisation teaching and worked model `/human-biology/#catchup/f170/1.2.1`; relate damaged muscle to possible output changes. | Reviewed — no change in teaching use; worked-model states remain to inspect. |
| `public/human-biology/f170-surface-comparison.svg` | F170 specialised-surface teaching `/human-biology/#catchup/f170/1.1.1.surfaces`; compare microvilli, cilia and a thin barrier. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-tubule-atp.svg` | Same lesson, comparison and worked model; show the indirect ATP link to sodium-glucose uptake. | Reviewed — no change in comparison use; worked-model state remains to inspect. |
| `public/human-biology/f170-tubule-limits.svg` | Same lesson, later worked model; compare reduced brush border and impaired pumping. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-tubule-transport.svg` | Same lesson, comparison and worked model; follow sodium and glucose across a cell. | Updated and verified — P1: separated outgoing arrows from the uptake label; narrow model text still needs responsive review. |
| `public/human-biology/f170-rod-cone-structure.svg` | F170 signalling teaching `/human-biology/#catchup/f170/1.1.1.signals`; compare idealised photoreceptor structures. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-sister-chromatids.svg` | F170 mitosis teaching and worked model `/human-biology/#catchup/f170/1.1.5`; trace each sister chromatid. | Reviewed — no change in teaching use; worked-model states remain to inspect. |
| `public/human-biology/f170-smooth-filaments.svg` | F170 muscle worked model `/human-biology/#catchup/f170/1.1.1.muscle`; compare actin and myosin in a smooth muscle cell. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-smooth-muscle-lumen.svg` | Same worked model; compare simplified relaxed and shortened muscle around a lumen. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-print-magnification.svg` | F170 microscopy worked model `/human-biology/#catchup/f170/1.1.2` and F173 recap `/human-biology/#catchup/f173/a2/2`; calculate hypothetical print magnification. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-sampling-contamination.svg` | F170 microbiology recap `/human-biology/#catchup/f170/4.1.3/1`; explain possible sample contamination. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-scale-bar-ratio.svg` | F170 microscopy teaching and worked model `/human-biology/#catchup/f170/1.1.2`; estimate cell width using a scale bar. | Reviewed — no change in teaching use; model states remain to inspect. |
| `public/human-biology/f170-section-stain.svg` | Same microscopy lesson; illustrate sectioning and improved contrast. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-wet-mount.svg` | Same lesson; identify components of a temporary wet mount. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-sperm-route.svg` | F170 reproduction recap `/human-biology/#catchup/f170/3.3.1/1` and F175 gamete teaching `/human-biology/#catchup/f175/a1`; follow a simplified route and gland secretions. | Updated and verified — P1: connected both gland arrows to the pathway. |
| `public/human-biology/f170-sperm-structure.svg` | F170 reproduction teaching `/human-biology/#catchup/f170/3.3.1`; identify sperm structures. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-testicular-hormones.svg` | F170 reproductive hormone teaching `/human-biology/#catchup/f170/3.3.2`; compare FSH and LH targets. | Reviewed — no change; no priority finding in teaching use. |
| `public/human-biology/f170-testosterone-puberty.svg` | F170 reproduction recap `/human-biology/#catchup/f170/3.3.2/1`; illustrate variable examples of testosterone-supported changes. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-respiration-atp.svg` | F170 organelle recap `/human-biology/#catchup/f170/1.1.1/1`; trace a simplified aerobic pathway and ATP formation. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-retinal-convergence.svg` | F170 signalling teaching and worked model `/human-biology/#catchup/f170/1.1.1.signals`; compare idealised rod and foveal cone pathways. | Reviewed — no change in teaching use; later worked-model state remains to inspect. |
| `public/human-biology/f170-ribosome-assembly.svg` | F170 organelle evidence teaching `/human-biology/#catchup/f170/1.1.3.evidence`; locate subunit assembly and translation. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-ribosome-types.svg` | Same lesson; compare ribosome type and location. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-receptor-signalling.svg` | F170 membrane teaching `/human-biology/#catchup/f170/1.1.4.surface` and optional revision explanation `/human-biology/membrane-components-revise.html#q1`; show surface signalling. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-red-cell-division.svg` | F170 cell-division teaching `/human-biology/#catchup/f170/1.1.5`; contrast an early dividing precursor and mature erythrocyte. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-red-cell-flexibility.svg` | F170 cell worked model `/human-biology/#catchup/f170/1.1.1`, later step; show a flexible erythrocyte passing a narrow capillary. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-reproductive-tissue-patterns.svg` | F170 reproductive teaching `/human-biology/#catchup/f170/3.3.1`; compare simplified tissue patterns. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-phagocyte-granules.svg` | F170 cell comparison `/human-biology/#catchup/f170/1.1.1`; show granule fusion and enclosed particle fragments. Assessment-sensitive. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-prostate-enlargement.svg` | F170 ageing recap `/human-biology/#catchup/f170/3.3.3/2`; compare a urethral channel through the prostate. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-pulmonary-valve.svg` | F170 circulation worked model `/human-biology/#catchup/f170/2.1.2`; show valve opening when ventricular pressure is higher. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-pulses-viability.svg` | F170 cell counting teaching `/human-biology/#catchup/f170/1.1.2.counting`; distinguish particle pulses from viability. Assessment-sensitive. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-nephron-overview.svg` | F170 systems recaps `/human-biology/#catchup/f170/2.1.2/2` and `/human-biology/#catchup/f170/2.2.1/1`; follow filtration and reabsorption. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-pancreas-two-functions.svg` | F170 systems recap `/human-biology/#catchup/f170/2.1.2/2`; compare exocrine and endocrine destinations. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-oxygen-diffusion.svg` | F170 membrane transport teaching and worked model `/human-biology/#catchup/f170/1.1.4`; distinguish two-way movement from net diffusion. | Reviewed — no change in teaching use; later model states remain to inspect. |
| `public/human-biology/f170-oxygen-delivery.svg` | F170 circulation, gas exchange, exercise and measurement lessons `/human-biology/#catchup/f170/2.1.2`, `/human-biology/#catchup/f170/2.1.3`, `/human-biology/#catchup/f170/2.2.2`, `/human-biology/#catchup/f170/2.2.3`; F171 oxygen teaching `/human-biology/#catchup/f171/1.2.1.oxygen`. Trace oxygen delivery. | Reviewed — no change in inspected teaching uses; later worked-model states remain to inspect. |
| `public/human-biology/f170-oocyte-structure.svg` | F170 reproduction teaching `/human-biology/#catchup/f170/3.3.1`; identify oocyte structures and cortical granules. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-oocyte-unequal-division.svg` | F170 meiosis teaching `/human-biology/#catchup/f170/1.1.5.meiosis`; compare products of unequal cytokinesis. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-ovarian-hormones.svg` | F170 hormonal control teaching and worked model `/human-biology/#catchup/f170/3.3.2`; follow selected events in ovulation. | Reviewed — no change in teaching use; worked-model states remain to inspect. |
| `public/human-biology/f170-ovarian-lining.svg` | F170 reproduction recap `/human-biology/#catchup/f170/3.3.2/1`; compare selected ovarian hormone roles. | Updated and verified — P1: moved Progesterone clear of the corpus luteum outline. |
| `public/human-biology/f170-muscle-cell-comparison.svg` | F170 muscle teaching `/human-biology/#catchup/f170/1.1.1.muscle`; compare skeletal, cardiac and smooth muscle cells. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-muscle-oxygen-demand.svg` | F170 exercise worked model `/human-biology/#catchup/f170/2.2.2`; relate contraction, ATP and possible oxygen demand. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-population-balance.svg` | F170 bacterial growth teaching and worked model `/human-biology/#catchup/f170/4.1.4`; illustrate one possible stable viable count. | Deferred — P2: later worked-model state shrinks labels on narrow screens. |
| `public/human-biology/f170-mitosis-count.svg` | F170 mitosis teaching and worked model `/human-biology/#catchup/f170/1.1.5`; compare chromosome and DNA counts. | Deferred — P2: the later worked-model state shrinks labels on narrow screens. |
| `public/human-biology/f170-mitosis-stages.svg` | Same lesson, teaching; follow selected stages through nuclear division. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-microbial-environments.svg` | F170 microbiology recap `/human-biology/#catchup/f170/4.1.3/0`; identify possible bacterial locations. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-microbial-metabolites.svg` | F170 microbiota recap `/human-biology/#catchup/f170/4.2/0`; trace one example of fermentation and potential effects. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-microbiota-benefits.svg` | F170 microbiota recaps `/human-biology/#catchup/f170/4.2/0` and `/human-biology/#catchup/f170/4.2/1`; show competition and vitamin synthesis. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-microbiota-interventions.svg` | F170 microbiota recap `/human-biology/#catchup/f170/4.2/2`; compare intervention examples and evidence. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-microbiota-sites.svg` | F170 microbiology and microbiota recaps `/human-biology/#catchup/f170/4.1.3/0` and `/human-biology/#catchup/f170/4.2/0`; identify example microbiota sites. | Updated and verified — P1: moved the clipped Mouth label and its leader inward. |
| `public/human-biology/f170-magnification-resolution.svg` | F170 microscopy teaching `/human-biology/#catchup/f170/1.1.2` and F173 worked example `/human-biology/#catchup/f173/a2`; distinguish enlargement from resolution. | Deferred — P2: labels shrink in the narrow F173 worked-model container. |
| `public/human-biology/f170-membrane-labelled.svg` | F170 membrane teaching and worked model `/human-biology/#catchup/f170/1.1.4.surface`; optional reteach `/human-biology/membrane-components-revise.html#q3`. | Updated and verified — P1: moved the oxygen arrow between lipid heads and its arrowhead below the bilayer. |
| `public/human-biology/f170-medulla-control.svg` | F170 brain recap `/human-biology/#catchup/f170/3.2.2/1`; locate the medulla and illustrate selected functions. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-menopause-change.svg` | F170 ageing recap `/human-biology/#catchup/f170/3.3.3/0`; summarise variable menopause-related changes. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-menopause-therapy.svg` | Same recap, step 2; compare example systemic and local therapies. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-mesosome-artefact.svg` | F170 bacterial classification recap `/human-biology/#catchup/f170/4.1.1/2`; illustrate a possible preparation artefact. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-meiosis-copying.svg` | F170 meiosis worked model `/human-biology/#catchup/f170/1.1.5.meiosis`; compare chromosome and DNA counts across S phase. | Deferred — P2: narrow worked-model layout reduces label size. |
| `public/human-biology/f170-meiosis-first-division.svg` | Same lesson, teaching and worked model; follow homologues through meiosis I. | Reviewed — no change; no priority finding in teaching use. |
| `public/human-biology/f170-meiosis-orientation.svg` | Same lesson, teaching and worked model; compare homologous-pair orientations. | Reviewed — no change; no priority finding in teaching use. |
| `public/human-biology/f170-meiosis-second-division.svg` | Same lesson, teaching and worked model; follow sister chromatids through meiosis II. | Reviewed — no change; no priority finding in teaching use. |
| `public/human-biology/f170-insulin-targets.svg` | F170 homeostasis worked model `/human-biology/#catchup/f170/3.1.1`, later step; show insulin effects on uptake, glycogen and liver output. | Deferred — P2: narrow worked-model layout reduces text size. |
| `public/human-biology/f170-levels-organisation.svg` | F170 organisation teaching `/human-biology/#catchup/f170/1.2.1`; relate cell, tissue, organ and system. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-liver-bruising.svg` | F170 cirrhosis worked model `/human-biology/#catchup/f170/2.1.3.cirrhosis`; follow one possible cause of bruising. | Deferred — P2: small labels in the narrow worked-model layout. |
| `public/human-biology/f170-liver-cirrhosis.svg` | Same lesson, teaching; compare illustrative liver outlines and scar tissue. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-lysosome-digestion.svg` | F170 organelle teaching `/human-biology/#catchup/f170/1.1.3` and `/human-biology/#catchup/f170/1.1.3.evidence`; follow simplified lysosomal digestion. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-gamete-patterns.svg` | F170 reproduction recap `/human-biology/#catchup/f170/3.3.2/2`; compare conceptual patterns of gamete production. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-gastric-mucus.svg` | F170 specialised surfaces comparison `/human-biology/#catchup/f170/1.1.1.surfaces`; show secretion and protective mucus. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-hepatocyte-features.svg` | Same specialised surfaces comparison; relate hepatocyte organelles to functions. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-growth-graph.svg` | F170 bacterial growth worked model `/human-biology/#catchup/f170/4.1.4`; interpret illustrative log viable counts. | Deferred — P2: mobile rendering reduces graph labels; assess a larger responsive worked-model layout. |
| `public/human-biology/f170-growth-media.svg` | F170 growth recap `/human-biology/#catchup/f170/4.1.4/2`; compare ideal doubling and physical culture media. | Deferred — P2: mobile rendering makes the formula and captions small; assess a larger responsive recap layout. |
| `public/human-biology/f170-gram-envelope.svg` | F170 bacterial classification teaching and worked model `/human-biology/#catchup/f170/4.1.1`; compare typical envelopes. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-gram-stain-sequence.svg` | Same lesson, teaching and worked model; compare typical staining outcomes. | Updated and verified — P1: labelled the purple cells in the first two stages so their appearance does not depend on colour alone. |
| `public/human-biology/f170-glucose-response.svg` | F170 homeostasis teaching and worked model `/human-biology/#catchup/f170/3.1.1`; interpret an illustrative post-meal response. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-glucose-tolerance-graph.svg` | F170 diabetes teaching and worked model `/human-biology/#catchup/f170/3.1.2`; read fictional blood-glucose values. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-glucose-testing-context.svg` | F170 diabetes recap `/human-biology/#catchup/f170/3.1.2/2`; compare a fasting sample with a sensor trend. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-fungal-hyphae.svg` | F170 fungi recap `/human-biology/#catchup/f170/4.1.2/0`; identify a mycelium and an enlarged hypha. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-fungal-digestion.svg` | Same recap, step 2; trace extracellular digestion and absorption. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-fungal-disease-examples.svg` | Same recap, step 3; associate selected fungal diseases with example body sites. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-fractionation-prep.svg` | F170 microscopy teaching `/human-biology/#catchup/f170/1.1.2`; prepare and filter a homogenate. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-fractionation-spins.svg` | Same lesson, two teaching uses; follow the supernatant through sequential spins. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-feno-measurement.svg` | F170 respiratory measurement recap `/human-biology/#catchup/f170/2.2.3/1`; explain the FeNO test. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-extrinsic-receptor.svg` | F170 membrane-surface teaching `/human-biology/#catchup/f170/1.1.4.surface`; illustrate one surface receptor and spanning partner arrangement. | Updated and verified — P1: moved Partner clear of the protein outline. |
| `public/human-biology/f170-enzyme-misrouting.svg` | F170 organelle-evidence worked model `/human-biology/#catchup/f170/1.1.3.evidence`; interpret a fictional destination pattern. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-diabetes-comparison.svg` | F170 diabetes teaching `/human-biology/#catchup/f170/3.1.2`; compare impaired insulin production and response. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-cytokinesis.svg` | F170 cell-division teaching `/human-biology/#catchup/f170/1.1.5`; compare animal and plant cytokinesis. | Updated and verified — P2: connected the cleavage-furrow label to the furrow. |
| `public/human-biology/f170-crossing-over.svg` | F170 meiosis teaching `/human-biology/#catchup/f170/1.1.5.meiosis`; illustrate exchange between non-sister chromatids. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-count-dilution.svg` | F170 counting teaching `/human-biology/#catchup/f170/1.1.2.counting`; explain a twofold dilution. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-cone-sensitivity.svg` | F170 cell-signalling teaching `/human-biology/#catchup/f170/1.1.1.signals`; compare conceptual cone sensitivities. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-colon-water.svg` | F170 exchange recap `/human-biology/#catchup/f170/2.1.2/1`; trace net water absorption into blood. | Updated and verified — P1: moved the lining label clear of a cell boundary. |
| `public/human-biology/f170-cns-myelin-damage.svg` | F170 nervous-system teaching `/human-biology/#catchup/f170/3.2.1`; compare intact and damaged CNS myelin. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-circulation-path.svg` | F170 circulation teaching and worked model `/human-biology/#catchup/f170/2.1.2`; trace blood through heart, lungs and body. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-cilia-movement.svg` | F170 surface comparison `/human-biology/#catchup/f170/1.1.1.surfaces`; compare ciliary movement in trachea and oviduct. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-cholesterol-membrane.svg` | F170 membrane worked model `/human-biology/#catchup/f170/1.1.4.surface` and optional reteach `/human-biology/membrane-components-revise.html#q2`; compare illustrative membrane effects. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-chamber-sampling.svg` | F170 counting teaching `/human-biology/#catchup/f170/1.1.2.counting`; sampling and one boundary convention. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-carrier-diffusion.svg` | F170 membrane transport teaching `/human-biology/#catchup/f170/1.1.4`; carrier binding, shape change and release. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-channel-diffusion.svg` | Same lesson; distinguish bidirectional transfer from net movement through a channel. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-binary-fission.svg` | F170 bacterial growth teaching `/human-biology/#catchup/f170/4.1.4`; follow chromosome copying and division. | Updated and verified — P1: made the copying label an action between the one- and two-chromosome stages. |
| `public/human-biology/f170-bilirubin-albumin.svg` | F170 cirrhosis teaching `/human-biology/#catchup/f170/2.1.3.cirrhosis`; compare two liver functions. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-beta-insulin.svg` | F170 homeostasis worked model `/human-biology/#catchup/f170/3.1.1`; rising glucose and insulin release. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-autonomic-cns-pns.svg` | F170 nervous-system recap `/human-biology/#catchup/f170/3.2.1/2`; trace a simplified autonomic pathway. | Updated and verified — P1: separated the peripheral-system boundary from the effector branch. |
| `public/human-biology/f170-asepsis-limit.svg` | F170 asepsis recap `/human-biology/#catchup/f170/4.1.3/2`; distinguish reduced transfer from guaranteed safety. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-antigen-recognition.svg` | F170 membrane-surface teaching `/human-biology/#catchup/f170/1.1.4.surface`; relate donor antigens to immune recognition. | Deferred — P1: surface antigen and receptor are visibly detached from both cell outlines. |
| `public/human-biology/f170-alveolar-gradient.svg` | F170 gas-exchange worked model `/human-biology/#catchup/f170/2.1.3`; relate ventilation and the oxygen partial-pressure gradient. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-alveolar-barrier.svg` | F170 anatomy recap `/human-biology/#catchup/f170/2.1.1`, surface recap `2.1.2/1`, surface comparison `1.1.1.surfaces`, worked models `2.1.2`, `2.1.3`, `2.2.2`, and F171 airways teaching `1.2.1.airways`. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-alveolar-area.svg` | F170 surface-area recap `/human-biology/#catchup/f170/2.1.2/1` and F171 airways teaching `/human-biology/#catchup/f171/1.2.1.airways`; compare mathematical models of equal volume. | Reviewed — no change; no priority finding. |
| `public/human-biology/f170-age-fertility.svg` | F170 reproduction recap `/human-biology/#catchup/f170/3.3.3/2`; qualitative age-related trends. | Reviewed — no change; no priority finding. |
| `public/human-biology/er-profiles.svg` | F170 organelle evidence independent practice `/human-biology/#catchup/f170/1.1.3.evidence`; compare membrane profiles P and Q. | Reviewed — no change; no priority finding. |
| `public/human-biology/epithelia-comparison.svg` | F170 tissue recap `/human-biology/#catchup/f170/1.2.2`; compare squamous, ciliated and cuboidal layers. | Reviewed — no change; no priority finding. |
| `public/human-biology/digestion.svg` | F174 digestion teaching, worked model and key-ideas recap `/human-biology/#catchup/f174/a3`; trace starch digestion, absorption and use. | Reviewed — no change; no priority finding. |
| `public/human-biology/dexa-scan.svg` | F170 imaging recap `/human-biology/#catchup/f170/2.1.3/2`; follow a simplified DXA beam and estimate. | Reviewed — no change; no priority finding. |
| `public/human-biology/connective-tissue-comparison.svg` | F170 tissue recap `/human-biology/#catchup/f170/1.2.2/2`; compare bone and cartilage cells and matrix. | Updated and verified — P1: identify cells by dot shape rather than colour alone. |
| `public/human-biology/chromatography.svg` | F173 teaching, recap and worked stages `/human-biology/#catchup/f173/a3`; compare migration and interpret Rf. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-nucleus-traffic.svg` | F170 organelles `/human-biology/#catchup/f170/1.1.3`; nuclear contents and export. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-mito-protein-import.svg` | Same lesson; nuclear instructions and mitochondrial protein import. | Updated and verified — P1: cleared the ribosome label and arrowhead. |
| `public/human-biology/cell-er-comparison.svg` | F170 organelles `/human-biology/#catchup/f170/1.1.3` and organelle-evidence `/human-biology/#catchup/f170/1.1.3.evidence`; compare rough and smooth ER. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-protein-routing.svg` | F170 organelles `/human-biology/#catchup/f170/1.1.3` and organelle-evidence `/human-biology/#catchup/f170/1.1.3.evidence`, teaching and worked model; trace secretory and lysosomal routes. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-nucleus-rer.svg` | Same lesson, worked model; follow mRNA and protein into rough ER. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-secretion-failure.svg` | Same lesson, worked model; compare surface fusion with blocked fusion. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-culture-vessel.svg` | F170 cell-culture recap `/human-biology/#catchup/f170/1.2.3`; identify cells, medium and controlled conditions. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-counting-chamber.svg` | F170 counting lesson `/human-biology/#catchup/f170/1.1.2.counting`, teaching and worked model; area and chamber depth. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-counting-impedance.svg` | Same counting lesson, teaching; aperture and illustrative impedance pulses. | Reviewed — no change; no priority finding. |
| `public/human-biology/cell-counting-clumps.svg` | Same counting lesson, worked model; compare separated cells and a clump. | Reviewed — no change; no priority finding. |
| `public/human-biology/brain-regions.svg` | F176 teaching and key-ideas recap `/human-biology/#catchup/f176/a1`; locate cerebrum, cerebellum and medulla. | Updated and verified — P1: moved the Front orientation label clear of the brain outline. |
| `public/human-biology/bone-functions.svg` | F170 musculoskeletal recap `/human-biology/#catchup/f170/2.2.2/1`; show movement support, marrow and calcium exchange. | Reviewed — no change; no priority finding. |
| `public/human-biology/body-composition.svg` | F174 nutrition recap `/human-biology/#catchup/f174/a2/2`; compare equal totals with different body compositions. | Updated and verified — P1: directly labelled both bar segments so the distinction does not rely on colour. |
| `public/human-biology/blood-components.svg` | F170 tissue recap `/human-biology/#catchup/f170/1.2.2/2`; identify blood components suspended in plasma. | Reviewed — no change; no priority finding. |
| `public/human-biology/benedicts-controls.svg` | F173 teaching and key-ideas recap `/human-biology/#catchup/f173/a3`; compare expected Benedict’s positive and negative controls. | Reviewed — no change; no priority finding. |
| `public/human-biology/bacteriophage.svg` | F170 microbiology recap `/human-biology/#catchup/f170/4.1.5/2`; show a tailed bacteriophage attaching and its genome entering a bacterium. | Reviewed — no change; no priority finding. |
| `public/human-biology/artery-plaque-comparison.svg` | F170 circulation recap `/human-biology/#catchup/f170/2.1.3/1`; compare open lumens. | Updated and verified — P1: moved the narrowed-lumen label clear of the vessel boundary. |
| `public/human-biology/aorta-comparison.svg` | F171 aneurysm and hypertension independent practice `/human-biology/#catchup/f171/1.2.1.aorta`; interpret two fictional scans without inferring blood pressure. | Deferred — P1: diameter labels crowd the vessel outlines. |
| `public/human-biology/alveolar-wall-loss.svg` | F171 COPD and airways teaching `/human-biology/#catchup/f171/1.2.1` and `/human-biology/#catchup/f171/1.2.1.airways`, including worked-model uses. | Updated and verified — P2: shortened a line that nearly touched both SVG edges. |
| `public/human-biology/airway-narrowing.svg` | F171 COPD and oxygen-delivery teaching `/human-biology/#catchup/f171/1.2.1` and `/human-biology/#catchup/f171/1.2.1.oxygen`; also model diagrams. | Deferred — P2: the drawing does not distinguish mucus from the airway wall; subject review of the simplification and remaining model contexts needed. |
| `public/human-biology/adh-epo-kidney.svg` | F170 hormones recap `/human-biology/#catchup/f170/3.1.1/2`; compare ADH and erythropoietin pathways. | Updated and verified — P1: the collecting-duct label crossed its box boundaries. |
| `public/human-biology/action-potential-ions.svg` | F176 teaching `/human-biology/#catchup/f176/a2`; compare sodium entry in depolarisation and potassium exit in repolarisation. | Reviewed — no change; no priority finding. |

F171 measurements and airways: inspected these four teaching figures at 320 and 1280 px. The pulse peak and trough match the stated reading, BMI arithmetic and units agree, and the airway structures have direct labels. The captions qualify measurement limitations and schematic anatomy. No source changes. Also inspected the aorta daily-life and airway recap uses and both model states at 320 px; the models shrink labels and are deferred for responsive review. Tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F171 symptoms, prevention, immunity and aorta: inspected the four teaching, comparison or recap figures at 320 and 1280 px. The symptoms illustration does not assert a diagnosis; the immune and aortic examples are schematic. Shortened the ventilation arrow away from its label, compared before/after at 320 and 1280 px, inspected the corrected 768 px comparison and stepped to the narrow worked-model state. The model shrinks text and needs responsive review. `check-catchup-visual-integrity.mjs` and `check-site.mjs` passed. Also inspected the oxygen-use activity figure and the initial aorta and antigen-presentation models at 320 px; those models shrink labels and are deferred for responsive review. Complete tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 inheritance, stem-cell and membrane figures: inspected the four teaching or recap figures at 320 and 1280 px and the optional vesicle revision explanation at 320 px. Captions qualify the example lineages, donation approach and water-potential symbol. No source changes. Tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 treatment and circulation figures: inspected teaching or recap uses at 320 and 1280 px. The risks are conditional, the ventricular output statement holds heart rate constant, and the ventilation multiplication and units agree. No source changes. Worked-model states, tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 surface and tubule figures: inspected the four comparison or model figures at 320 and 1280 px. Shortened only the starts of the two outgoing transport arrows to separate them from the uptake label; compared before and after at 320 and 1280 px, inspected the corrected 768 px view and the initial model at 320 px. The model still shrinks text at narrow widths, as does the limits figure. Captions distinguish direct ATP use from the sodium gradient and qualify omitted steps. `check-catchup-visual-integrity.mjs` and `check-site.mjs` passed. Later model states, complete tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 receptor, chromatid and muscle models: inspected the rod/cone and sister-chromatid teaching figures and both smooth-muscle worked states at 320 and 1280 px. The teaching captions qualify the simplified structures; the muscle model uses line thickness and labels for the filament types. Both muscle figures shrink text in the narrow model container, deferred for responsive review. No source changes. Sister-chromatid worked states, tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170/F173 microscopy and sampling: inspected the five teaching or recap figures at 320 and 1280 px and stepped to the F170 print example at 320 px. The scale bars preserve the stated 48:122 ratio and both calculations are consistent; the diagrams qualify schematic dimensions and preparation limits. Print-model text shrinks on mobile, deferred for responsive review. No source changes. Other scale-bar model states, tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170/F175 sperm and hormone figures: inspected the four F170 teaching or recap figures at 320 and 1280 px. Extended the two gland arrows to the route; compared before and after in F170 at 320 and 1280 px, inspected the corrected 768 px render and the F175 use at 320 px. The route remains explicitly schematic, and the puberty examples are qualified as variable and non-diagnostic. `check-catchup-visual-integrity.mjs` and `check-site.mjs` passed. Other worked-model uses, complete tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 respiration, retinal and ribosome figures: inspected their recap or teaching views at 320 and 1280 px. The captions qualify the simplified pathway and circuits, and explain sedimentation units and ribosome location. No source changes. The later retinal worked-model state, tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 receptor, red-cell and reproductive figures: inspected teaching or worked-model figures at 320 and 1280 px and the optional receptor revision explanation at 320 px. The cell drawings qualify their omissions and scale; receptor and tissue labels identify their targets. The flexibility model shrinks text at 320 px, deferred for responsive review. No source changes. Tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 phagocyte, ageing, valve and counting figures: inspected their teaching, recap or initial worked-model states at 320 and 1280 px. Their descriptions qualify the phagocyte mechanism, possible urinary effect and simplified two-cusp section; the pulse example explicitly does not establish viability. The valve figure shrinks on mobile, deferred for responsive review. No assessment cues or source changes added. Other model states, tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 systems and oxygen: inspected nephron, pancreas, oxygen diffusion and F170 gas-exchange delivery figures at 320 and 1280 px; also inspected the second nephron recap and circulation, exercise and F171 delivery teaching uses at 320 px. Captions distinguish the simplified pathways. F170 respiratory measurement and later worked-model uses, tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. No source changes. See Git history for this review.

F170 reproductive figures: inspected the four teaching or recap figures at 320 and 1280 px. The captions qualify the model scale, later stages and selected hormone roles. Moved Progesterone above the corpus luteum outline; compared before/after at mobile and desktop and inspected the corrected 768 px render. `check-catchup-visual-integrity.mjs` and `check-site.mjs` passed. Other ovarian worked-model states, complete tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 muscle and population: inspected the muscle comparison, initial demand model and population teaching figure at 320 and 1280 px. The demand diagram qualifies the relationship with aerobic respiration, and population balance is described as one possible example. Demand labels shrink in the narrow worked-model container, deferred for responsive review. Stepped to the later population worked-model state at 320 px; its reduced text is deferred for responsive review. Tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. No source changes. See Git history for this review.

F170 mitosis: inspected both teaching figures at 320 and 1280 px; 768 px captures have not been visually assessed. The stated counts agree with the model and the stages show the sister chromatids separating. Stepped to the later count worked-model state at 320 px; its smaller text is deferred for responsive layout review. No source changes. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 microbiota recaps: inspected all five figures in context at 320 and 1280 px; also inspected the second benefits use at 320 px. Moved the Mouth label into the viewBox with its leader; compared the first use before and after at 320 and 1280 px and inspected the corrected figure at 768 px and its second use at 320 px. The remaining examples are qualified in their captions and the intervention figure distinguishes established and investigational contexts. `check-catchup-visual-integrity.mjs` and `check-site.mjs` passed. Other tablet views, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 membrane and magnification: compared membrane teaching renders before and after at 320, 768 and 1280 px and inspected its optional revision explanation at 320 px. The oxygen path now crosses the lipid region without obscuring head outlines; the revision image remains inside its optional explanation. `check-catchup-visual-integrity.mjs` and `check-site.mjs` passed. Inspected the magnification teaching figure at 320 and 1280 px and stepped to its F173 worked example at 320 px; the latter shrinks text, deferred for responsive layout review. The F173 figure is assessment-sensitive and no content was added. Other model states, complete contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for these reviews.

F170 recap figures: inspected medulla, menopause change and therapy, and mesosome artefact at 320 and 1280 px. Accompanying text qualifies the medulla arrows as functional, notes variation and individual treatment suitability, and identifies the mesosome image as a conceptual possibility rather than an observation. No source changes. Tablet, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 meiosis sequence: inspected the initial copying worked-model state and the teaching figures for division I, orientation and division II at 320 and 1280 px; 768 px captures have not been visually assessed. The chromosome and DNA counts are consistent in this model, and maternal/paternal origins are lettered in the orientation comparison. Copying labels shrink on mobile; deferred for responsive layout review. Other worked-model states, contrast, colour-vision, zoom and screen-reader checks remain outstanding. No source changes. See Git history for this review.

F170 insulin targets: stepped through the worked example and inspected the target figure at 320 and 1280 px; the 768 px capture has not been visually assessed. The caption clarifies insulin effects in liver, muscle and fat. The figure remains identifiable but shrinks in the narrow model container, deferred for responsive layout review. No source changes. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 liver, organisation and lysosome figures: inspected the first teaching or worked-model state at 320 and 1280 px and the second lysosome context at 320 px; 768 px captures have not been visually assessed. The cirrhosis and bruising claims are qualified, the lysosome sequence indicates fusion and possible reuse, and the organisation example specifies that several tissues form an organ. Bruising text shrinks in the narrow worked-model container, deferred for responsive layout review. No source changes. Remaining worked-model states, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 gamete and cell figures: inspected the gamete recap and gastric and hepatocyte comparisons at 320 and 1280 px; 768 px captures have not been visually assessed. The gamete timeline is explicitly conceptual, the mucus figure identifies bicarbonate retention, and the hepatocyte caption qualifies the simplified secretion route. No source changes. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 growth figures: inspected the graph and media recap at 320, 768 and 1280 px. The graph matches the stated log values, and the recap identifies idealised cell doubling and solid versus liquid media. At 320 px the images shrink and some labels are small; resolving their containing layouts needs broader responsive review. No source changes. Other model states, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 Gram figures: inspected teaching figures at 320, 768 and 1280 px. The envelope labels identify the typical layer order and exaggerated spacing; the stain figure labels later outcomes and states that shape does not determine Gram class. Added direct white “Purple” labels within both cells in the first two stages; compared before and after at 320, 768 and 1280 px. White on purple contrast is 7.68:1. `check-catchup-visual-integrity.mjs` and `check-site.mjs` passed. Other worked-model states, complete contrast and colour-vision checks, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 glucose figures: inspected the teaching/recap uses at 320 and 1280 px; 768 px captures have not been visually assessed. The response is explicitly conceptual, the plotted fictional points match the supplied values, and the testing figure distinguishes a blood sample from an interstitial sensor trend and notes lag. No source changes. Other worked-model states, contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 fungal recap: inspected the three figures in their lesson context at 320 and 1280 px; 768 px captures are available but have not been visually assessed. The diagrams qualify the presence of septa, show extracellular digestion and absorption, and present disease sites as examples rather than diagnoses. Labels and arrows remain distinguishable in the inspected renders. No source changes. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 fractionation review: inspected preparation and sequential-spin teaching figures at 320, 768 and 1280 px, including the second use of the spin figure on mobile. The preparation uses a cold buffered isotonic solution and filters larger debris. The spin sequence transfers only supernatant and qualifies that fractions are not necessarily pure; the alternative describes pellets as enriched rather than pure. Labels and arrows are separated. No source changes. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 FeNO recap review: inspected the teaching figure at 320, 768 and 1280 px. The arrow indicates exhaled breath towards the analyser, labels identify nitric oxide, and text and alternative qualify inflammation as an indication in context rather than a diagnosis; no patient reading is implied. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 surface-receptor review: the teaching figure presents one possible signal, outer receptor and spanning-partner arrangement. The Partner label crossed the partner outline; shifted it beside the structure. The caption and alternative retain the simplified and non-exclusive nature of the arrangement. Compared before/after at 320, 768 and 1280 px. `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F170 enzyme-misrouting review: inspected the revealed worked-model figure at 320, 768 and 1280 px. The fictional finding distinguishes protein present in ER/Golgi, little in lysosomes and more outside than usual; the caption says the arrow widths describe that finding and do not identify a specific failed molecule. Also inspected the reused ER and protein-routing teaching figures in this second lesson at all three widths; the earlier organelle review covers their source. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 diabetes comparison review: inspected the teaching figure at 320, 768 and 1280 px. The labelled examples distinguish immune-mediated beta-cell damage from reduced target-tissue response and qualify that insulin secretion may also become insufficient. The caption cautions that a glucose curve alone cannot identify the type. Labels and arrows remain separated. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 cytokinesis review: the teaching diagram compares an animal-cell cleavage furrow with a plant-cell plate. A short line extended from the upper furrow into empty space while its label was below the cell. Moved that line to connect the lower furrow towards the label; the cell shapes and scientific meaning are unchanged. Compared before/after at 320, 768 and 1280 px. `node scripts/check-human-f170-tissue-links.mjs`, `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F170 crossing-over review: inspected the teaching figure at 320, 768 and 1280 px. Matching gene positions are shown on homologues; the inner non-sister chromatids exchange segments, producing the labelled AB, Ab, aB and ab combinations. Allele letters distinguish the result without requiring colour alone, and the caption and alternative describe the schematic. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 counting dilution review: inspected the teaching figure at 320, 768 and 1280 px. Equal-width containers show the same four symbols in one and two parts of volume; the text and caption correctly state that the diluted concentration is half and the original estimate is twice it. The alternative describes the illustrative model. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 cone-sensitivity review: inspected the teaching figure at 320, 768 and 1280 px and in grayscale. The key and curves use solid, dashed and dotted lines as well as colour; axes and caption identify qualitative overlapping sensitivity rather than measured values or exclusive colours. The alternative carries the same limitation. No source change. Formal colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 colon-water review: the diagram shows net water movement across the colon lining, through tissue fluid and towards a blood capillary. A vertical cell boundary crossed the Colon lining label; moved the label just below the layer with a short leader. The water arrows, cell boundaries and accessible description remain unchanged. Compared before/after at 320, 768 and 1280 px. `node scripts/check-human-f170-system-links.mjs`, `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F170 CNS myelin review: inspected the teaching figure at 320, 768 and 1280 px. Intact and damaged sections are identified by shape, text and solid/dashed arrows; the caption and alternative qualify that affected conduction may slow or be interrupted and the arrows are not measured speeds. The image is assessment-sensitive, so no cues were added. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 circulation-path review: inspected the teaching view at 320, 768 and 1280 px and the revealed worked-model use at 320 and 1280 px. Arrows follow body → right heart → pulmonary artery → lung capillaries → pulmonary veins → left heart → body; the caption identifies it as a pathway rather than an anatomical drawing. Labels and the text alternative preserve the route without relying on colour. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 cilia comparison review: inspected the teaching figure at 320, 768 and 1280 px. Arrows and labels distinguish mucus movement towards the throat from oocyte movement towards the uterus; the alternative notes that oviduct muscle contractions also contribute. The simplified layers and labels are separated. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 cholesterol membrane review: inspected the worked-model state at 320, 768 and 1280 px and the optional revision reteach disclosure at 320 and 1280 px. Labels distinguish horizontal lipid motion from downward tracer leakage, the arrow weights are explicitly illustrative, and low-temperature packing is qualified as a possible effect. The revision image appears only after opening the optional explanation; no assessment cue or source was changed. No page overflow observed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 chamber-sampling review: inspected the teaching figure at 320, 768 and 1280 px. The example distinguishes a settled and mixed suspension and uses solid top/left versus dashed bottom/right boundaries, with matching text. The caption explains that mixing is not a guarantee and other consistent rules are possible. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 facilitated-diffusion review: inspected both teaching figures at 320, 768 and 1280 px. The carrier stages show binding, change of shape and release; the caption and alternative qualify that individual transfers are reversible and ATP is not directly used. The channel view shows movement both ways and a stronger net direction down the gradient. The different labels and shapes support interpretation without relying on colour. No source changes. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 binary-fission review: the first bacterium contains one chromosome symbol and the following stage contains two. Its first label said “Chromosome copied,” implying copying was already complete in the one-symbol picture. Changed it to “Copy the chromosome,” an action leading through the arrow to the next stage. The structures, sequence, caption and alternative are unchanged. Compared before/after at 320, 768 and 1280 px. `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F170 bilirubin and albumin review: inspected the teaching figure at 320, 768 and 1280 px. The upper route follows bilirubin processing for bile; the lower section states that albumin contributes to oncotic pull and other forces also act. The adjacent caption clarifies that its arrow represents oncotic pull rather than guaranteed net flow, and the alternative identifies the liver’s role. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 beta-cell review: inspected the revealed worked-model state at 320, 768 and 1280 px. The sequence distinguishes a rise in blood glucose, pancreatic beta-cell response and insulin entering blood as a signal; the caption and alternative do not conflate insulin with glucose. Labels and arrows remain separated. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 autonomic-pathway review: the recap shows a simplified route from CNS through a peripheral ganglion to effectors. The dashed PNS boundary ran along the horizontal effector branch, obscuring both. Extended the boundary around the branch and its three short output arrows so they cross it deliberately towards the labelled effectors; the pathway and directions are unchanged. Compared before/after at 320, 768 and 1280 px. `node scripts/check-human-f170-area3-links.mjs`, `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F170 asepsis-limit review: inspected the recap at 320, 768 and 1280 px. Entry and escape directions are labelled, and the text and alternative explicitly say the bars represent reduced risk rather than zero risk or a safe unknown sample. Labels and graphic elements remain separate. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 antigen-recognition review: inspected the teaching figure at 320, 768 and 1280 px. The drawing and caption describe surface antigen and receptor, but both illustrated structures float visibly away from their respective cell outlines. This can obscure the surface relationship; defer a subject-aware correction that represents attachment without inventing a particular membrane mechanism. The accessible description states the intended relationship. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 alveolar-gradient review: inspected the worked-model figure at 320, 768 and 1280 px. Arrows distinguish air renewal from net oxygen diffusion into incoming blood, and the text identifies higher and lower oxygen partial pressure without inventing numerical values. The description states that the barrier is enlarged. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

Alveolar-barrier review: inspected all seven listed F170/F171 teaching and worked-model contexts at 320 and 1280 px, plus a 768 px recap view. Oxygen points from air to blood and carbon dioxide in the opposite direction; solid and dashed outlines identify the enlarged alveolar and capillary layers without relying on colour. A grayscale render remains interpretable and alternatives describe the simplified barrier. No page overflow or source change. Formal colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for this review.

Alveolar-area model review: inspected both teaching contexts at 320, 768 and 1280 px. Eight spheres at half the radius have the same total volume as one original sphere and twice its combined surface area; the figure and alternative explicitly distinguish the model from real alveoli. Labels are separated and no page overflow was observed. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 age and fertility review: inspected the recap figure at 320, 768 and 1280 px. It distinguishes qualitative follicle decline from average pregnancy risks and states that dots are not counts and individual outcomes vary. Labels and arrows are separated, and the alternative preserves these qualifications. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 ER-profiles assessment review: inspected the independent-practice image at 320, 768 and 1280 px. P shows flattened sacs with surface dots and Q shows branching tubules without them; labels and positions are clear. The existing alternative describes these visible features without identifying the assessed ER types or products. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 epithelial-shapes review: inspected the recap figure at 320, 768 and 1280 px. Labels and diagrams distinguish a thin squamous layer, cilia moving surface material and cuboidal cells; arrows do not obscure the relationships. The caption and alternative describe the selected examples. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 division-fields assessment review: inspected the independent-practice figure at 320, 768 and 1280 px. Field A shows long and short doubled structures moving to each pole, while B shows long and short single structures moving apart; this supports the question’s comparison without naming the divisions. The alternative describes the same visible evidence without supplying the classification. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F174 digestion review: inspected the teaching figure at 320, 768 and 1280 px and the revealed worked model at 320 and 1280 px; the same source also appears in the key-ideas recap. The arrows and concise labels distinguish digestion in the lumen, absorption through the lining, and transport to tissues; the alternative explains that glucose may be used or stored. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 DXA recap review: inspected the image at 320, 768 and 1280 px. The source, detector and beam direction are labelled; the text describes two energy peaks and an estimate rather than a direct diagnosis. The alternative gives the same simplified relationship. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 connective-tissue recap review: the bone and cartilage schematics show cells in extracellular matrix. Changed “Purple marks cells” to “Dots mark cells” so the cue also works without colour; the illustrated structures and text alternative are unchanged. Compared before/after at 320, 768 and 1280 px and inspected grayscale at 320 px, where the cell dots remain distinct from the matrix lines. No page overflow observed. `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Further colour-vision, contrast, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F173 chromatography teaching review: inspected the source in the lesson and three revealed worked stages at 320, 768 and 1280 px. The baseline-to-front distance is 149 viewBox units; X and the lower unknown travel 30, Y 60 and the upper unknown 75, consistent with the worked example’s relative distances and Rf values. Same-height spots remain identifiable by position, and captions state that a match is consistent with identity rather than proof. The descriptions are restricted to teaching/revealed states. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 organelle and protein-routing review: inspected the four teaching figures and three worked-model figures at 320, 768 and 1280 px, including both contexts for the shared routing image. Captions and alternatives qualify the simplified models and describe the intended routes. In the mitochondrial import figure the protein arrow crossed the cytoplasmic-ribosome label and its tip met the mitochondrial outline; moved the label beside it and stopped the arrow just before the organelle. Compared before/after at all three widths; direction and scientific content are unchanged. No page overflow observed in the checked contexts. `node scripts/check-human-f170-tissue-links.mjs`, `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F170 cell-culture review: inspected the recap image at 320, 768 and 1280 px. Labels identify the cover, medium and cells, while the accompanying text names suitable conditions and aseptic handling; the diagram does not claim that a cover guarantees sterility. The alternative describes the simplified setup. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 cell-counting review: inspected the chamber and impedance teaching figures and clumps worked-model state at 320, 768 and 1280 px. The chamber distinguishes area and depth, the impedance figure relates count and pulse height to particle events and volume, and the clumps figure cautions that a pulse does not prove viability. The descriptions and captions preserve the simplified context; labels and relationships remain legible in the checked views. No source changes. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F176 brain-regions review: the side-view teaching figure labels major regions and indicates the front. Front crossed the cerebrum outline; moved it down into clear space on the same side. Compared before/after teaching views at 320, 768 and 1280 px and inspected the expanded key-ideas recap at 320 and 1280 px; no page overflow observed. Region labels, relationships and text alternative are unchanged. `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F170 bone-functions recap review: inspected the teaching image at 320, 768 and 1280 px. The labels identify the muscle, tendon, bone and marrow; the two-way calcium notation and adjacent explanation present a simplified exchange. The alternative and caption state the relevant functions and that the schematic is not to scale. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F174 body-composition review: the two illustrative equal-height bars compare proportions of fat and other mass; the caption cautions that they are not measured data and do not establish health status. Added short Fat and Other labels within each segment because the key previously depended on colour. Bar dimensions, category meanings and text alternative are unchanged. Compared before/after at 320, 768 and 1280 px, and inspected grayscale plus approximate protanopia, deuteranopia and tritanopia transformations. The labels contrast 8.4:1 or better against both fills; no page overflow observed. `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F170 blood-components recap review: inspected the teaching image at 320, 768 and 1280 px. Red cells, a white cell and platelets have distinct shapes and a nearby key; the caption and alternative identify plasma and say the symbols are schematic and not to scale. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F173 Benedict’s controls review: inspected the teaching figure at 320, 768 and 1280 px and the expanded key-ideas recap at 320 and 1280 px. Positive and negative controls, colours and expected outcomes are labelled; the caption explains why a failed positive control makes an unknown inconclusive. The visual example is consistent with the adjacent explanation and the alternative includes the outcomes. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 bacteriophage recap review: inspected the teaching image at 320, 768 and 1280 px. The tail reaches the bacterial boundary and the arrow ends inside the cell; the caption specifies that this is one type of bacteriophage and structures vary. Labels remain separated, and the alternative describes the genome entering the bacterium. No page overflow or source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F170 artery-plaque recap review: the teaching diagram compares equal outer artery diameters and a plaque narrowing one lumen. The right-hand Lumen label crossed the inner vessel outline; moved it into the open lumen without changing the plaque, labels or relationship. Compared before/after at 320, 768 and 1280 px; no page overflow observed. The alt describes the same relationship. `node scripts/check-human-f170-system-links.mjs`, `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F171 aorta assessment review: inspected the independent-practice figure at 320, 768 and 1280 px. The measurements and alt match the question’s 3.4 cm and 4.1 cm, and the schematic explicitly is not to scale; neither image nor alt supplies the requested judgement. The diameter labels sit against the curved vessel outlines, particularly for the first visit. More space or a different label placement is needed without obscuring the measurement lines or altering the task, so defer a layout change. The question text and alternative also provide the measurements. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

F171 alveolar-wall review: the teaching and worked models compare four intact alveoli with an air space after partitions are lost. One explanatory line almost touched both SVG edges; shortened it to “gas-exchange surface area” without changing the scientific claim. Compared both teaching uses before/after at 320, 768 and 1280 px and the model uses at 320 and 1280 px; no page overflow observed. Keyboard progression through the worked model passed. `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

F171 airway narrowing review: inspected the visible teaching uses in both lessons at 320, 768 and 1280 px. The narrower white opening is clear and the accompanying text attributes narrowing to mucus. The ring is a single undifferentiated area, so it does not visually distinguish mucus from airway wall; defer subject review of whether an additional boundary is needed, rather than inventing an anatomical model. Inspected the reused model states in both lessons at 320 and 1280 px; the same anatomical uncertainty applies. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

ADH/EPO recap review: the teaching diagram contrasts water reabsorption from the collecting duct with kidney signalling to bone marrow. The collecting-duct text crossed the narrow box boundaries. Widened the box around the existing label and shortened the adjacent arrow while retaining its direction to blood. Compared before/after at 320, 768 and 1280 px; no page overflow observed. The labelled pathways and accessible description remain unchanged. Area 3 route, visual-integrity and site checks and `git diff --check` passed. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this audit commit.

Action-potential ion review: visually inspected the teaching figure at 320, 768 and 1280 px. The two stages label outside and inside, identify the ions and use arrows in the correct directions; channels intersect the membrane intentionally. The caption and alternative describe the simplified mechanism. No source change. Contrast, colour-vision, zoom and screen-reader checks remain outstanding. See Git history for this review.

## Confirmed diagrams: KS3 pollen models

Original generated diagrams in `public/assets/ks3-catchup-models.js` and `public/assets/science-sequences.js`, encountered in `/ks3/lesson/?topic=reproduction`. They are static states within interactive teaching controls; inspect each state in context without changing behaviour. Reuse and additional model states elsewhere remain to be discovered.

| State | Purpose | Status |
| --- | --- | --- |
| Flower: pollen reaches stigma (`flower(false)`) | Show pollination. | Reviewed — no change |
| Flower: pollen misses stigma (`flower(true)`) | Contrast an unsuccessful transfer. | Updated and verified — P1: moved the arrow clear of the Anther label. |
| Flower: pollen tube grows (`flower(false, true)`) | Show the route towards the ovule. | Reviewed — no change |
| Sequence: pollination (`science-sequence`, stage 1) | Show a pollen grain reaching the stigma. | Reviewed — no change |
| Sequence: tube starts (`science-sequence`, stage 2) | Show growth down the style. | Reviewed — no change |
| Sequence: tube reaches ovule (`science-sequence`, stage 3) | Show the male nucleus travelling towards an ovule. | Reviewed — no change |
| Sequence: fertilisation (`science-sequence`, stage 4) | Show the nuclei joining. | Reviewed — no change |

Pollen model review: inspected the three model states and four sequence stages in the lesson at 320, 768 and 1280 px. In the missed-pollen state the arrow crossed the Anther label; changed only its endpoint to point left into clear space while still starting at the anther. Compared before/after at all three widths; the other states and stage descriptions retain the pollination, tube-growth and fertilisation distinctions. No page overflow observed. Keyboard state selection and sequence next/back passed at 320 px. `node scripts/check-catchup-visual-integrity.mjs`, `node scripts/check-site.mjs` and `git diff --check` passed. Contrast, colour-vision, zoom and manual screen-reader checks remain outstanding. See Git history for this audit commit.

## Discovery still required

The candidate lists below retain untriaged matches, including possible duplicate uses, external assets, icons and simulation graphics. Promote only verified original student-facing static diagrams to individual records, group repeated uses by source, and record all affected contexts. The animated co-transport refresher is not one of the seven static figures; assess its static parts separately without changing animation. Search source references, generated markup, CSS drawings and editable raster sources, including files not matched by the original scan. Assess assessment and answer states separately. The absence of a candidate from the confirmed table is not evidence it is out of scope.

## Standalone SVG candidates

- [ ] `public/assets/stretch.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/challenge-support-desktop.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/challenge-support-mobile.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/framework-desktop.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/framework-mobile.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/integrated-learning-desktop.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/integrated-learning-mobile.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/performance-desktop.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/performance-mobile.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/responsive-teaching-desktop.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/responsive-teaching-mobile.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/success-motivation-desktop.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/assets/teaching-for-lasting-learning/success-motivation-mobile.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/favicon.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-bone-mineral.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-bronchiole-alveoli.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-candida-overgrowth.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-care-activity-timeline.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-conjugate-vaccine.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-copd-clearance.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-copd-spirometry.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-cyst-evidence.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-disease-cause-examples.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-ecg-electrical.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-examination-methods.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-expired-volume-time.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-fluke-ingestion.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-fracture-alignment.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-fracture-treatment.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-functional-outcome.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-glomerular-barrier.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-graft-immune-tradeoff.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-grip-fasteners.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-helper-b-cells.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-hiatus-evidence.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-hiatus-position.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-histoplasma-exposure.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-hiv-stage.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-hodgkin-node-cells.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-hydatid-ingestion.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-image-tissue-evidence.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-immune-effectors.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-immune-memory.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-immune-targets.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-immunodeficiency-origins.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-inflamed-joint.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-intestinal-absorption.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-kidney-cysts.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-kidney-volume-filtration.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-levodopa-signalling.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-local-systemic.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-lymph-node-airway.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-malaria-blood-cells.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-malaria-vector.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-melanocytes.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-movement-pathways.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-mrsa-contact.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-myelin-change.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-node-biopsy-evidence.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-pressure-readings.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-pulse-oximetry.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-reflux-daily-life.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-risk-prevention.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-risk-probability.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-screen-diagnose-monitor.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-screen-mismatches.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-sickle-vessel.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-sign-symptom.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-sleep-study-bars.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-sleep-study-confounding.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-starting-movement.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-susceptibility-test.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-tb-ventilation.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-tick-bacterium.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-tissues-normal-functions.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-toxoplasma-routes.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-travel-urgency.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-treatment-aims.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-vaccine-delivery.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-vaccine-organisms.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-vitamin-d-calcium.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f171-walking-mechanisms.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-conditional-carrier.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-editing-risk.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-gene-allele-locus.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-gene-expression-comparison.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-gene-therapy-methods.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-genetic-consent.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-genotype-environment.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-genotype-phenotype.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-independent-pregnancies.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-meiosis-alleles.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-mitosis-alleles.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-somatic-target.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f172-variant-significance.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f173-biomolecule-tests.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f173-chromatography-partition.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f173-contained-sample.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f173-control-comparison.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f174-bmi-calculation.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f174-bmi-composition.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f174-glucose-absorption.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f174-glucose-feedback.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f174-intake-biomarker.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f174-iron-haemoglobin-oxygen.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f174-nutrient-roles.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f174-starch-digestion.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-baseline-pressure.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-blocked-gamete-routes.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-fertilisation-development.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-fertility-factors.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-fsh-lh.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-gamete-meeting.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-history-ultrasound.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-ivf-bypass.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-many-villi.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-oocyte-route.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-placenta-many-villi.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-placenta-orientation.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-placenta-villus.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f175-ultrasound-echo.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f176-analgesic-pathways.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f176-coordination-injury.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f176-eeg-trace.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f176-mri-ct.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f176-synapse-stages.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f177-antagonist-response.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f177-antibiotic-targets.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f177-preclinical-evidence.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f177-random-blind.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f177-safety-signal.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f177-study-duration.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/f177-uncontrolled-outcomes.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/gene-delivery.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/genetic-test.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/gut-wall-tissues.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/hypothalamus-pituitary.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/iron-blood-oxygen.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/ivf-icsi.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/lab-sample-workflow.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/meals-energy-iron.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/meiosis.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/membrane-section.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/meninges-csf.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/mrsa-evidence.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/muscle-tissue-comparison.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/myelinated-axon.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/nociception-pathway.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/organoid-context.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/organoid-structure.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/oviduct-obstruction.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/peak-flow-method.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/placental-exchange.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/protozoan-evidence.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/pulse-measurement-context.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/punnett-cross.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/receptor.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/red-cell-capacity.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/red-cell-section.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/reflex-pathway.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/sensory-motor-route.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/threshold-comparison.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/trial-comparison.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/valve-repair.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/ventricular-assist.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/virus-host.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/virus-particle.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/water-balance.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/white-cell-defence.svg` — Not reviewed; purpose, contexts and provenance to establish.
- [ ] `public/human-biology/white-cell-nuclei.svg` — Not reviewed; purpose, contexts and provenance to establish.

## Possible embedded, referenced or generated graphics

These source matches require triage; they are not a count of diagrams.

- [ ] `public/404.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/about/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/beetroot/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-abo-dominance.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-adh-receptor.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-antagonistic-muscles.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-antibiotic-targets.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-antibody-drug.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-antigen-bonds.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-aseptic-actions.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-biomolecule-extra-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-calvin-supply.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-cardiac-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-cell-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-cell-organisation.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-cell-reuse-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-cellulose-structure.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-chisq-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-chloroplast-preparation.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-colorimeter-preparation.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-compact-cells.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-conservation-details.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-context-molecules.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-diabetes-treatment.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-ecology-recap.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-energy-mechanism-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-energy-neural-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-energy-recap-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-enzyme-denaturation.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-exchange-disease-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-exchange-extra-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-exchange-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-farming-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-fertiliser-release.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-fibre-oxygen.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-forced-expiration.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-foundation-gene-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-gene-control-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-gene-recap-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-gene-regulation-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-gene-synthesis.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-gene-techniques.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-genetics-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-genome-context.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-glucose-standards.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-guided-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-herd-immunity.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-homeostasis-purpose.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-ileum-adaptations.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-immunity-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-inheritance-details.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-light-electron-flow.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-linked-crossover.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-lipid-storage.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-magnification-example.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-meiosis-ii-nondisjunction.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-membrane-fluidity.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-metabolism-practicals.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-microscope-comparison.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-molecules-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-muscle-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-named-vessels.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-niche-example.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-nucleic-comparison.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-osmosis-chain.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-osmosis-practical.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-pedigree-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-phloem-loading.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-phloem-tracer.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-phosphorus-decomposition.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-plant-fungus.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-plasmid-amplification.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-population-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-population-processes.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-population-recap.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-practical-extra-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-practicals-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-predator-prey-cause.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-promoter-terminator.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-protein-detail.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-proton-leak.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-quadrat-estimate.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-regulation-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-respirometer-control.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-response-core-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-response-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-response-recap-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-risk-surface-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-running-mean.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-sampling-choice.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-segment-changes.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-selection-frequency.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-single-cell-exchange.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-smooth-lysosome.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-solute-water-potential.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-sticky-ends.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-succession-competition.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-synapse-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-synaptic-delay.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-transcription-access.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-transpiration-air.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-transport-details.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-transport-figures.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-ultrafiltration.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-variation-pool.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-vein-valves.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-viral-assembly.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-water-solvent.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-xerophyte-roll.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/catchup-xylem-water-potential.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/chromatography-pilot.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/chromatography/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/drawing-bank.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/drawing-worked.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/evidence/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/exam-skills.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/glucose-calibration/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/independent-practice/co-transport/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/inheritance-carrier/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/mitosis-pilot.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/osmosis-pilot.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/plant-transport/plant-transport.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/practical-chromatography.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/practical-methods.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/practical-observations.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/practical-simulations.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/respiration/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/alevel/water-potential/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/catchup-models.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/catchup-visuals.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/diagram-practice.css` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/diagram-practice.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/enzyme-investigation.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/graph-series.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/ks3-catalogue.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/ks3-states.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/learning-feedback.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/science-practice.css` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/science-sequences.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/simulation-shell.css` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/site.css` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/stretch.css` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/assets/toy-ramp.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/diagram-practice/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/gcse/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/gcse/practicals/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/human-biology/challenge.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/human-biology/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/human-biology/membrane-components-revise.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/human-biology/membrane-components-revise.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/human-biology/reproduction-simulation.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/human-biology/skills.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/human-biology/teaching.js` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/ks3/adaptation/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/ks3/cells/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/ks3/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/ks3/lesson/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/ks3/particles/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/privacy/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/science-catch-up/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/science-catch-up/lesson/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/science-practice/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/support/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teacher/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching-for-lasting-learning/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/enzyme-investigations/alevel/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/enzyme-investigations/gcse/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/enzyme-investigations/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/enzyme-investigations/ks3/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/alevel/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/gcse/compare-bags/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/gcse/compare-insulation/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/gcse/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/gcse/light-and-photosynthesis/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/gcse/meadow-biodiversity/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/gcse/temperature-change-method/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/gcse/trolley-acceleration/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/ks3/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/focused-writing/order/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/simulations/bioenergetics/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/simulations/cardiac-cycle/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/simulations/enzyme-inhibition/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/simulations/enzyme-kinetics/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/simulations/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/teaching/simulations/molecular-biology/index.html` — Not reviewed; identify relevant diagrams and contexts.
- [ ] `public/terms/index.html` — Not reviewed; identify relevant diagrams and contexts.
