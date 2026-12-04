# Scientific diagram audit: follow-up

This is the continuation of the inventory and review in [draft PR #198](https://github.com/mnarajos/Narajos-site/pull/198). That PR contains the cumulative `docs/scientific-diagram-audit.md` and its verified changes. This follow-up starts from main independently, so it does not assume that PR #198 has merged. Reconcile the records when both changes land; do not repeat completed reviews or overwrite either PR's work.

New review outcomes and changes belong here until the original inventory is available on main. Before editing a shared file, check open PRs and preserve their changes. Maintain assessment demand, verify rendered diagrams in context, and record deferred scientific or design decisions as specified in the original audit brief.

| Diagram or discovery | Location and purpose | Status and next action |
| --- | --- | --- |
| GCSE particle states assessment | `public/gcse/index.html`, `FIGS.statesFig`; liquid identification in C2, density and internal-energy questions in P3. | Deferred — P0: the equal-mass internal-energy question accompanies equal-sized boxes containing 25, 13 and 6 same-sized particle symbols. The diagram does not faithfully represent equal amounts of the same substance. The energy comparison also needs explicit conditions checked rather than inferred from a static arrangement. Inspected all three actual question contexts at 320, 768 and 1280 px on main; the liquid and density uses have different assessment purposes. A coordinated scientific and assessment repair is needed; avoid changing this shared source independently of PR #198. Colour-vision, contrast, zoom, keyboard and screen-reader verification remain. See follow-up commit in PR #230. |
| Remaining generated and dynamic diagram families | GCSE and A-level question banks and other learning routes. | Not reviewed. PR #198's inventory records discovery still needed for generated choices, graph sketches, and references outside the extracted `DATA` banks. Group reused sources and distinguish instructional figures from simulation behaviour. |

KS3 flow discovery on main: in the body, reproduction, light and sound, separating techniques, respiration, photosynthesis and metals lessons, checked the initial and changed comparison states at 320 px in both standard and `guided=1` routes. None mounted a `ks3-flow` figure; the comparison controls mounted other models. Source inspection shows generic flow definitions remain in the lesson and comparison data. This checks those states only: later question and fallback paths still need tracing before declaring the definitions unreachable. No diagram was changed or counted as reviewed. See follow-up commit in PR #230.

## GCSE generated graph-choice sets

Discovery on main: `gSvg` in `public/gcse/index.html` draws four static graph options for each question from its `graphs` data. Each row is one distinct assessment set, grouped by question; the SVGs are hidden from assistive technology and each option exposes a text description. The source-level inventory is not a visual or scientific review. Check each displayed choice, the accessible descriptions and question feedback without adding cues that disclose the answer. Other generated families and banks outside `DATA` remain to discover.

| Assessment set | Course location and purpose | Status |
| --- | --- | --- |
| Enzyme temperature graph choices | GCSE B2 `enzymes`; interpret the effect of temperature on reaction rate. | Deferred — P1: the repeated axis labels are very small at 320 px; the shared graph-choice layout needs a responsive treatment tested across all sets. Inspected the actual question at 320, 768 and 1280 px: the four curves represent the stated alternatives, including a rise to an optimum then a steep fall. The accessible radio names describe each curve; keyboard selection and correct explanatory feedback pass at 320 and 1280 px. Contrast, colour-vision, zoom, screen-reader use and the other graph sets remain to check. No source change; shared GCSE file is also in PR #198. See follow-up commit in PR #230. |
| Photosynthesis light-intensity graph choices | GCSE B4 `rate`; identify a limiting-factor curve. | Deferred — P1: repeated axis labels are very small at 320 px; review the shared graph-choice layout across all sets. Inspected the actual question at 320, 768 and 1280 px: the four curves represent the stated alternatives, including a rise to a plateau when another factor limits the rate. Accessible radio names describe the curves; keyboard selection and correct explanatory feedback pass at 320 and 1280 px. Contrast, colour-vision, zoom and screen-reader use remain to check. No source change; shared GCSE file is also in PR #198. See follow-up commit in PR #230. |
| Magnesium and acid gas-volume graph choices | GCSE C6 `rate`; interpret gas production over time. | Not reviewed. |
| Filament-lamp I–V graph choices | GCSE P2 `components`; recognise a filament-lamp characteristic. | Not reviewed. |
| Melting ice temperature graph choices | GCSE P3 `states`; interpret heating through a change of state. | Not reviewed. |
| Radioactive count-rate graph choices | GCSE P4 `halflife`; recognise radioactive decay over time. | Not reviewed. |
| Spring force–extension graph choices | GCSE P5 `springs`; identify proportional behaviour. | Not reviewed. |
| Distance–time graph choices | GCSE P5 `dtgraph`; identify constant speed. | Not reviewed. |
| Velocity–time graph choices | GCSE P5 `vtgraph`; identify constant acceleration from rest. | Not reviewed. |
