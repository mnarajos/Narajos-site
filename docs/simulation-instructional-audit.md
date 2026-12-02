# Simulation instructional audit

Started 2026-12-02 at checkout e8ad2cb. Inventory covers the checkout and known open-PR activities, including embedded selectable diagrams and diagram-practice activities. Statuses below describe audit progress, not scientific approval. Recheck open PRs and recent integration dates before reviewing or changing an item.

The requested exclusion covers integrations during the four days preceding 2026-12-02 and pending PRs. At the final check, open PRs were #196 (RP3), #192 (muscle contraction, not yet in this checkout), and #191 (RP12 species distribution, not yet in this checkout and dependent on #192). RP3 #195 merged on 2026-12-02. Recent first-parent merges include #194 RP3, #188 RP7, #184 RP4, #186 RP11, #187 PhET neuron and #181 PhET isotope exploration. #189/#190/#193 affect embedded A-level topic 5 activities in `public/alevel/index.html`, not the standalone bioenergetics simulation file. Exclude the affected activities for now; verify scope at activity level rather than assuming all content in shared files is excluded.

## Inventory

| Activity | Location | Status | Note |
| --- | --- | --- | --- |
| Enzyme kinetics | `public/teaching/simulations/enzyme-kinetics/` | Updated and verified | See review below |
| Enzyme inhibition | `public/teaching/simulations/enzyme-inhibition/` | Updated and verified | See review below |
| Cardiac cycle | `public/teaching/simulations/cardiac-cycle/` | Updated and verified | See review below |
| Neuron action potential | Catalogue links to external PhET | Not reviewed | Recent #187; excluded |
| Water potential (RP3) | `public/alevel/water-potential/` | Not reviewed | Recent #194/#195 and open #196; excluded |
| Beetroot (RP4) | `public/alevel/beetroot/` | Not reviewed | Recent #184; excluded |
| Chromatography (RP7) | `public/alevel/chromatography/` | Not reviewed | Recent #188; excluded |
| Chloroplast extracts (RP8) | `public/alevel/#practical-8-simulation` | Reviewed — no change | See review below |
| Respiration (RP9) | `public/alevel/respiration/` | Reviewed — no change | See review below |
| Animal responses (RP10) | `public/alevel/#practical-10-simulation` | Reviewed — no change | See review below |
| Glucose calibration (RP11) | `public/alevel/glucose-calibration/` | Not reviewed | Recent #186; excluded |
| Quadrat fieldwork (RP12) | `public/alevel/#practical-12-simulation` | Reviewed — no change | #191 adds a separate activity; see review below |
| Ovulation and fertilisation | `public/human-biology/reproduction-simulation.js` | Reviewed — no change | See review below |
| Gas pressure | `public/ks3/particles/`, `public/assets/ks3-gas-pressure.js` | Reviewed — no change | See review below |
| Changes of state | `public/assets/ks3-states.js` | Updated and verified | See review below |
| Toy ramp | `public/assets/toy-ramp.js` | Reviewed — no change | See review below |
| Earth rotation (day and night) | `public/assets/ks3-catalogue.js` (`earth`) | Reviewed — no change | Existing model predates route changes |
| Circuit switch | `public/assets/ks3-catalogue.js` (`circuits`) | Reviewed — no change | Existing model predates route changes |
| Moments balance | `public/assets/ks3-catalogue.js` (`moments`) | Reviewed — no change | Existing model predates route changes |
| Lightning and thunder stages | `public/assets/ks3-catchup-models.js` (`light-and-sound`) | Reviewed — no change | #164 added routes; this model predates them |
| Pollen tube stages | `public/assets/ks3-catchup-models.js` (`reproduction`) | Reviewed — no change | |
| Cell division stages | `public/assets/school-catchup-visuals.js` | Reviewed — no change | |
| Isotope and ion comparisons | `public/assets/school-catchup-visuals.js` | Reviewed — no change | Existing staged diagram; #181 added a separate external exploration |
| Muscle contraction | PR #192, `public/alevel/muscle-contraction/` | Not reviewed | Pending PR; not in checkout; excluded |
| Species distribution (RP12) | PR #191, `public/alevel/species-distribution/` | Not reviewed | Pending PR; not in checkout; excluded |
| PhET isotope exploration | `public/assets/lesson-media.js` (`atom-symbol`) | Not reviewed | Recent #181; excluded |
| Power timeline | `public/assets/school-catchup-visuals.js` | Reviewed — no change | |
| Lung gas exchange stages | `public/assets/school-catchup-visuals.js` | Reviewed — no change | |
| Temperature and enzyme activity stages | `public/assets/school-catchup-visuals.js` | Reviewed — no change | |
| Parallel circuit branch | `public/assets/gcse-catchup-visuals.js` | Reviewed — no change | |
| Transverse wave point | `public/assets/gcse-catchup-visuals.js` | Reviewed — no change | |
| Electromagnet switch | `public/assets/gcse-catchup-visuals.js` | Reviewed — no change | |
| KS3 enzyme specificity investigation | `public/teaching/enzyme-investigations/ks3/`, `public/assets/enzyme-investigation.js` | Reviewed — no change | GCSE/A-level investigations link to the already inventoried full model |

## Individual process and comparison inventory

These entries are separate models or interactive visual comparisons; shared source files do not imply a shared review. The standalone bioenergetics file predates #189, #190 and #193. Ordinary question reveals and separately hosted third-party models are outside the editable repository; recently integrated external links are listed as excluded. Existing optional external PhET links in `ks3-catalogue.js` also point to third-party States of Matter, Forces and Motion, pH Scale and Circuit Construction Kit; their hosted code is not part of this checkout.

| Activity | Location | Status |
| --- | --- | --- |
| DNA replication | `public/teaching/simulations/molecular-biology/` (`replication`) | Deferred |
| Meselson–Stahl | Same (`meselson`) | Updated and verified |
| Transcription | Same (`transcription`) | Deferred |
| Splicing | Same (`splicing`) | Updated and verified |
| Translation | Same (`translation`) | Updated and verified |
| Gene expression | Same (`genex`) | Updated and verified |
| Glycolysis | `public/teaching/simulations/bioenergetics/` (`glycolysis`) | Reviewed — no change |
| Link reaction | Same (`link`) | Reviewed — no change |
| Krebs cycle | Same (`krebs`) | Updated and verified |
| Oxidative phosphorylation | Same (`oxphos`) | Updated and verified |
| Light-dependent reaction | Same (`ldr`) | Updated and verified |
| Calvin cycle | Same (`calvin`) | Reviewed — no change |
| Anaerobic respiration in animals | Same (`anaer-animal`) | Updated and verified |
| Anaerobic respiration in plants and fungi | Same (`anaer-plant`) | Updated and verified |
| RP1 enzyme method | `public/alevel/practical-methods.js` | Reviewed — no change |
| RP3 method | `public/alevel/practical-methods.js` | Not reviewed | Related RP3 integration and open #196; conservatively excluded |
| RP4 method | `public/alevel/practical-methods.js` | Not reviewed | Related RP4 integration #184; conservatively excluded |
| RP11 method | `public/alevel/practical-methods.js` | Not reviewed | Related RP11 integration #186; conservatively excluded |
| RP9 yeast comparison | `public/alevel/practical-mechanisms.js` | Reviewed — no change |
| KS3 atoms and compounds comparison | `public/assets/ks3-explorations.js` | Reviewed — no change |
| KS3 forces comparison | Same | Reviewed — no change |
| KS3 oxygen route comparison | Same | Reviewed — no change |
| KS3 energy transfers comparison | Same | Reviewed — no change |
| KS3 pollination comparison | Same | Reviewed — no change |
| KS3 acids and alkalis comparison | Same | Reviewed — no change |
| KS3 reactions comparison | Same | Reviewed — no change |
| KS3 light and sound comparison | Same | Reviewed — no change |
| KS3 nutrients comparison | Same | Reviewed — no change |
| KS3 periodic table comparison | Same | Reviewed — no change |
| KS3 separation comparison | Same | Reviewed — no change |
| KS3 work done comparison | Same | Reviewed — no change |
| KS3 respiration comparison | Same | Reviewed — no change |
| KS3 rock formation comparison | Same | Reviewed — no change |
| KS3 photosynthesis comparison | Same | Reviewed — no change |
| KS3 metals comparison | Same | Reviewed — no change |
| KS3 journey speed comparison | Same | Reviewed — no change |

## Diagram-practice activities

Interactive labelling and application activities are included even where the model has a single state. Shared renderer: `public/assets/diagram-practice.js`; diagrams: `public/assets/practice-diagrams/`. Verify recent integration overlap for each before review.

| Activity | Location | Status | Note |
| --- | --- | --- | --- |
| Trace the connections to a transplanted kidney | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`kidney-graft`) | Reviewed — no change | Human Biology F170; 1 diagram state(s) |
| Breathing in and out | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`breathing`) | Reviewed — no change | Human Biology F170; 2 diagram state(s) |
| The lining of an airway | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`airway`) | Reviewed — no change | Human Biology F170; 1 diagram state(s) |
| Measuring blood pressure | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`cuff`) | Reviewed — no change | Human Biology F171; 1 diagram state(s) |
| How a cast supports healing | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`cast`) | Reviewed — no change | Human Biology F171; 1 diagram state(s) |
| Antibody structure and binding | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`antibody`) | Reviewed — no change | Human Biology F171; 1 diagram state(s) |
| Separating sand from water | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`filtration`) | Reviewed — no change | KS3; 1 diagram state(s) |
| Follow a complete circuit | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`circuits`) | Reviewed — no change | KS3; 2 diagram state(s) |
| Squeezing a gas | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`syringe`) | Reviewed — no change | KS3; 1 diagram state(s) |
| Measuring current and potential difference | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`iv-circuit`) | Reviewed — no change | GCSE Combined Science; 1 diagram state(s) |
| Electrolysis of copper chloride solution | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`electrolysis`) | Reviewed — no change | GCSE Combined Science; 1 diagram state(s) |
| Leaf structure and gas exchange | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`leaf`) | Reviewed — no change | GCSE Combined Science; 1 diagram state(s) |
| The mass flow hypothesis | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`phloem`) | Reviewed — no change | A-level Biology; 1 diagram state(s) |
| The nephron and selective reabsorption | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`nephron`) | Reviewed — no change | A-level Biology; 1 diagram state(s) |
| Sliding filaments in a sarcomere | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`sarcomere`) | Reviewed — no change | A-level Biology; 2 diagram state(s) |
| Explain a difference in cooling | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`insulation`) | Reviewed — no change | Focused Writing; 1 diagram state(s) |
| Evaluate a claim about mowing | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`quadrats`) | Reviewed — no change | Focused Writing; 1 diagram state(s) |
| Heat loss through the skin | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`thermoregulation`) | Reviewed — no change | Human Biology F170; 2 diagram state(s) |
| Hormone patterns across the menstrual cycle | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`cycle`) | Reviewed — no change | Human Biology F170; 1 diagram state(s) |
| Interpreting screening results | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`screening`) | Reviewed — no change | Human Biology F171; 1 diagram state(s) |
| Simple distillation of salt solution | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`distillation`) | Reviewed — no change | GCSE Combined Science; 1 diagram state(s) |
| Trace light through a glass block | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`refraction`) | Reviewed — no change | KS3; 1 diagram state(s) |
| Transmission across a cholinergic synapse | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`synapse`) | Reviewed — no change | A-level Biology; 2 diagram state(s) |
| A fair test of force and acceleration | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`trolley`) | Reviewed — no change | Focused Writing; 1 diagram state(s) |
| An inheritance grid for two carriers | `public/assets/diagram-practice-data.js`, `diagram-depth-data.js` (`inheritance`) | Reviewed — no change | GCSE Combined Science; 1 diagram state(s) |

## Individual reviews

### Gas pressure — Reviewed — no change

- Objective: explain pressure through particle collisions and predict effects of temperature, volume and particle count.
- Findings: staged predictions, pause, free exploration, textual readings and same-wall comparison connect the representations; the explanation includes both collision frequency and force. No high-confidence P0–P2 change identified in this review. The pressure reading is a simplified idealised relative model, not a measured collision count.
- Verification: source and associated explanation inspected; `node scripts/check-site.mjs` passed. Focused Playwright checks using system Chromium passed at 1280 px and 320 px for guided warming and compression, pause, free particle-count control, displayed ratios and horizontal overflow. Screenshots captured but not visually inspected. No implementation change.
- Deferrals: none identified.

### Changes of state — Updated and verified

- Objective: compare particle arrangement and motion as a substance is heated or cooled, including phase changes.
- P1: the tracker is reconstructed when phase composition changes; the former label could suggest continuous tracking between snapshots. Changed the label and added a brief reset note in `public/assets/ks3-states.js`; existing heating, cooling and motion remain unchanged.
- Verification: source and diff inspected; `node scripts/check-site.mjs` passed. Focused Playwright checks with system Chromium at 1280 px and 320 px exercised tracking, heat, melting, cooling and overflow. The 320 px model screenshot was visually inspected; desktop screenshot was captured but not visually inspected.
- P2 deferred: continuous particle trajectories through phase changes would require a different model and reliable scientific/behavioural verification.

### Toy ramp — Reviewed — no change

- Objective: compare runs while controlling variables and reading distance from the ramp.
- Findings: settings, labelled comparison history and reduced-motion result support controlled comparison; the page labels distances as model outcomes. No high-confidence P0–P2 change identified. The model assumes a load increases distance; whether that holds for a particular real toy depends on its losses, so the model note remains important.
- Verification: source reviewed; focused Playwright checks with system Chromium at 1280 px and 320 px exercised two rolls, angle selection, run history and horizontal overflow with reduced motion. The 320 px model screenshot was visually inspected. No implementation change.
- P2 deferred: a physically predictive load/friction model would require additional scientific modelling and verification beyond this task.

### Choice chamber (RP10) — Reviewed — no change

- Objective: distinguish speed-dependent accumulation from directional movement using tracks and observations.
- Findings: tracks, sided movement summaries, reset, independent groups and prediction/application feedback link observations to kinesis and taxis; model assumptions and controlled conditions are explicit. No high-confidence P0–P2 change identified.
- Verification: source and model rules reviewed against `docs/required-practicals-simulations.md`; `checkPracticalSimulations` passed using system Chromium at 390 px, including step, reset, track selection and comparison. No visual inspection or implementation change.
- Deferred: none identified.

### Quadrat sampling (RP12) — Reviewed — no change

- Objective: compare sampling methods, estimate abundance and interpret association with moisture cautiously.
- Findings: field, observation table, sampling rule, model population and questions distinguish sample estimates from field counts and association from causation. No high-confidence P0–P2 change identified. Open #191 adds a separate sun/shade activity and does not modify this model's source.
- Verification: source and model rules reviewed against `docs/required-practicals-simulations.md`; `checkPracticalSimulations` passed using system Chromium at 390 px, including sampling and method controls. No visual inspection or implementation change.
- Deferred: none identified.

### Chloroplast extracts (RP8) — Reviewed — no change

- Objective: use DCPIP and control treatments to infer light-driven electron transfer and interpret a rate.
- Findings: predictions, matched controls, appearance and numerical readings are connected; the text distinguishes dye reduction from carbon fixation. The model states its limited light-intensity range. No high-confidence P0–P2 change identified.
- Verification: source reviewed; focused Playwright checks with system Chromium at 1280 px and 320 px exercised prediction, all four time steps, displayed final absorbance, reset and horizontal overflow. No visual inspection or implementation change.
- Deferred: none identified.

### Yeast colour endpoint comparison (RP9) — Reviewed — no change

- Objective: compare indicator endpoints and interpret reciprocal time as an indirect rate measure.
- Findings: staged observations pair text and colour, retain the first endpoint, distinguish respiration evidence from direct gas measurement and explain measurement intervals. No high-confidence P0–P2 change identified.
- Verification: source reviewed; focused Playwright checks using system Chromium at 1280 px and 320 px exercised the seven intervals, endpoint, reset and horizontal overflow. No visual inspection or implementation change. This is separate from the full respiration simulation, which remains unreviewed.
- Deferred: none identified.

### Transcription — Deferred

- Objective: follow template exposure, complementary RNA assembly and transcript release.
- P1: at 320 px the full-width canvas scales down strand labels and bases until they are difficult to read. A legible alternative requires a considered responsive treatment or equivalent detailed representation; changing the drawing speculatively could compromise its spatial relationships. No implementation change.
- Verification: source and 320 px screenshot inspected; focused Playwright checks using system Chromium at 1280 px and 320 px exercised tab selection, step, timeline, explanation and horizontal overflow. An initial assertion expected Step to advance immediately; it failed because Step plays the current stage, and the corrected check waited for the next cue. Desktop screenshot captured but not visually inspected.
- Deferred improvement: investigate responsive enlargement or an equivalent accessible representation, testing all molecular stages and the intended level of detail.

### Splicing — Updated and verified

- Objective: follow intron removal and exon joining, with optional alternative splicing beyond the specification.
- P0: the optional explanation implied every alternative transcript necessarily produces a different polypeptide. Qualified it to say different versions can produce different mRNAs and polypeptides in `public/teaching/simulations/molecular-biology/index.html`; this avoids a universal claim while retaining the teaching point.
- P1 deferred: detailed diagram labels become very small at 320 px, as in transcription. A responsive treatment requires coordinated design and verification across molecular stages.
- Verification: diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks using system Chromium at 1280 px and 320 px selected the alternative-splicing view, sought its final stage, confirmed the changed explanation and checked horizontal overflow. The 320 px screenshot was visually inspected; desktop screenshot captured only.

### Translation — Updated and verified

- Objective: follow codon recognition, peptide-bond formation and termination.
- P0: the stop-codon explanation said nothing binds, which excludes the release factor. Changed the wording to state that no tRNA binds and the stop codon signals polypeptide release, without adding assessed content.
- P1 deferred: detailed canvas labels are very small on a 320 px screen; see the shared molecular-diagram finding under transcription.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks with system Chromium at 1280 px and 320 px selected translation, sought termination, checked the revised explanation and horizontal overflow. The 320 px screenshot was visually inspected; desktop screenshot captured only.

### DNA replication — Deferred

- Objective: follow strand separation, complementary nucleotide incorporation and semi-conservative outcomes.
- P1: the staged narrative says helicase first unwinds and then breaks hydrogen bonds, and that polymerase only acts after nucleotides have already paired. These stages risk suggesting a separation of mechanisms that occur together at the fork. The drawing shares that staging; a coherent correction needs coordinated scientific and visual revision rather than an isolated wording change.
- P1: detailed labels are difficult to read at 320 px; see the shared molecular-diagram finding under transcription.
- Verification: source and 320 px screenshot inspected; focused Playwright checks with system Chromium at 1280 px and 320 px exercised timeline and explanation and checked horizontal overflow. Desktop screenshot captured but not visually inspected. No implementation change.

### Meselson–Stahl — Updated and verified

- Objective: relate labelled DNA strands and density bands to semi-conservative replication.
- P0: the text described original strands as never destroyed and implied only two original-containing molecules exist generally. Qualified both statements as the outcome of tracing one starting molecule in the model, preserving the intended evidence pattern.
- P1 deferred: the band and strand labels are very small on a 320 px screen; see the shared molecular-diagram finding under transcription.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks using system Chromium at 1280 px and 320 px selected the model, sought its final stage, checked both revised statements and horizontal overflow. The 320 px screenshot was visually inspected; desktop screenshot captured only.

### Enzyme kinetics — Updated and verified

- Objective: investigate specificity and effects of enzyme/substrate concentration, temperature and pH on activity.
- P0: the pH control implied any departure from optimum prevents binding, and the notes claimed all temperatures above the optimum permanently denature enzymes. Qualified both descriptions to reflect reduced activity and denaturation at sufficiently high temperatures; model settings and intended questions are unchanged.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks with system Chromium at 1280 px and 320 px exercised detail levels, pH, explanatory notes, start/pause and horizontal overflow. A 320 px screenshot was visually inspected; desktop screenshot captured only.
- Deferred: none identified.

### Enzyme inhibition — Updated and verified

- Objective: distinguish competitive and non-competitive inhibition using binding and rate curves.
- P2: the particle canvas lacked an accessible name. Added a concise image label directing users to the existing key and mechanism notes; the graph already has a data table. The label identifies the model but is not a live description of each collision.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks with system Chromium at 1280 px and 320 px checked the accessible name, competitive toggle, analysis table, start/pause and horizontal overflow. A 320 px screenshot of the controls was inspected. An initial test used the wrong accessible name for Start; another checked table rows before rendering. The corrected checks used the button ID and waited for rows.
- Deferred: none identified.

### Cardiac cycle and conduction — Updated and verified

- Objective: connect pressure, valve movement, flow and electrical timing through a cardiac cycle.
- P1: the hint said every graph crossing marks a valve event, even though the graph also contains a ventricular-volume curve on a different axis. Clarified both the initial and dynamically restored hint and the notes: the relevant crossing compares pressures on either side of a valve.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks using system Chromium at 1280 px and 320 px exercised the cycle slider, optional ECG, both views, restored hint, notes and horizontal overflow. A 320 px screenshot of controls was inspected; desktop screenshot captured only.
- Deferred: none identified.

### Gene expression — Updated and verified

- Objective: explore epigenetic, transcriptional and post-transcriptional control.
- P0: the overview defined every gene as coding for one polypeptide, excluding functional RNA genes and implying a single product. Updated the definition to include functional RNA.
- P1 deferred: the transcription-factor animation describes a specific sequence of recruitment as universal; the illustrated mechanism and explanation need coordinated subject review. Mobile canvas labels are also very small; see transcription.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks with system Chromium at 1280 px and 320 px exercised overview part selection, the revised definition, epigenetic view selection and horizontal overflow. The 320 px epigenetic screenshot was visually inspected; desktop screenshot captured only. Other views were reviewed in source, not exercised in this check.

### Krebs cycle — Updated and verified

- Objective: connect acetyl CoA oxidation, carrier reduction, ATP formation and regeneration of oxaloacetate.
- P0: the model omitted reduced FAD from its stated products. Added one reduced FAD per turn to the summary and key points, explicitly saying it is not drawn, so the text accurately describes both the cycle and the simplified animation. Also corrected the final stage: products move away from the cycle, not necessarily out of the mitochondrial matrix.
- P1 deferred: animating and tallying FAD would require coordinated changes to the cycle and its visual timing. This is a larger modelling change than the verified textual correction.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks using system Chromium at 1280 px and 320 px selected the cycle, confirmed the updated summary and facts, exercised step/reset and checked horizontal overflow. A separate check sought the final stage and confirmed its revised text at both widths; an immediate assertion initially failed because rendering occurs on the next frame, then passed after waiting. A 320 px screenshot of the controls was inspected; desktop screenshot captured only.

### Oxidative phosphorylation — Updated and verified

- Objective: relate oxidation of reduced carriers, proton pumping, chemiosmosis and oxygen reduction.
- P1: the text could be read as saying oxidised FAD donates electrons. Explicitly named reduced FAD in the equation, summary and feedback. Also removed the earlier three-oxidation count from the Krebs summary, consistent with the separately acknowledged FAD-producing oxidation. Replaced an unsupported claim about AQA accepting a particular ATP total with a note that yield varies with the cell and transport processes. The [AQA specification](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/energy-transfers-in-and-between-organisms-a-level-only) describes the mechanisms without specifying that total; [OpenStax](https://openstax.org/books/concepts-biology/pages/4-3-citric-acid-cycle-and-oxidative-phosphorylation) describes reasons yields vary.
- P0 resolved in follow-up: the animation formerly selected reduced NAD at both complexes I and II. It now shows reduced NAD donating at I and bound reduced FAD at II; both electron paths join at ubiquinone (Q) before III and IV. Electron-linked pumping occurs at I only for the NAD path, and at III and IV for both; II does not pump. The oxidation tally covers both coenzymes, and the explanation identifies the particle counts as schematic. Oxygen removal and cyanide stop further donor oxidation and electron flow. This preserves the existing ATP-synthase and terminal-acceptor interactions.
- Evidence: [AQA 7402 §3.5.2](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/energy-transfers-in-and-between-organisms-a-level-only) specifies electron transfer, proton gradients and ATP synthase; [Kluckova et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC7767752/) describe complex II's bound FAD, electron transfer to ubiquinone and lack of proton pumping; [Molecular Biology of the Cell](https://www.ncbi.nlm.nih.gov/sites/books/NBK26904/) describes proton-gradient-driven ATP synthesis. The animation illustrates the mechanism, not quantitative proton stoichiometry.
- Follow-up files: `public/teaching/simulations/bioenergetics/index.html`, `scripts/check-oxphos-simulation.mjs`, `.github/workflows/browser-smoke.yml`. Verification: `node scripts/check-site.mjs` and `scripts/check-alevel-topic5-routes.mjs` passed; the focused Playwright check passed at 1280 px and 320 px using system Chromium, testing both donor origins and pumping sites, ATP and water formation, oxygen/cyanide blocking, keyboard controls, overflow and the shared light-dependent reaction. Canvas screenshots were visually inspected at both widths. At 320 px the existing scaled canvas labels are very small; the adjacent text supplies the mechanism, and a responsive canvas redesign remains outside this small correction.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks with system Chromium at 1280 px and 320 px exercised stage selection, the revised summaries and equation, the no-oxygen control and horizontal overflow. Screenshots captured but not visually inspected.

### Glycolysis — Reviewed — no change

- Objective: follow phosphorylation, splitting, oxidation and net ATP production per glucose.
- Findings: staged explanations and running totals distinguish ATP used and made. No high-confidence P0–P2 change identified from the source review.
- Verification: source reviewed; focused Playwright checks using system Chromium at 1280 px and 320 px selected the stage, sought the final event and checked horizontal overflow. A 320 px screenshot of the controls and totals was inspected; the full animation was not visually reviewed. No change; no deferral identified.

### Link reaction — Reviewed — no change

- Objective: relate pyruvate oxidation and decarboxylation to acetyl CoA formation per pyruvate and per glucose.
- Findings: the stages link the carbon loss and reduced carrier to the acetyl product; the summary distinguishes the two counting bases. No high-confidence P0–P2 change identified from the source review.
- Verification: source reviewed; focused Playwright checks using system Chromium at 1280 px and 320 px selected the stage, sought the final event and checked horizontal overflow. Screenshots captured but not visually inspected. The first test looked for the full name at the final stage, where the interface uses “Acetyl CoA”; the corrected check passed. No change; no deferral identified.

### Light-dependent reaction — Updated and verified

- Objective: connect photolysis, electron transport, proton gradients and formation of ATP and reduced NADP.
- P0: NADP reduction was configured to require one electron. Changed its threshold to two, using the existing shared engine's threshold and product accounting. The oxygen-reduction threshold remains four. This replaces the earlier deferral after inspecting the engine and establishing a focused verification.
- P1 deferred: detailed canvas labels are very small at 320 px; improving their readability requires a coordinated responsive treatment.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks with system Chromium at 1280 px and 320 px verified the bound substrate does not react with one electron, reacts with two and produces one reduced NADP; the oxidative-phosphorylation threshold remained four. Added the same focused regression check to `scripts/check-browser.mjs`. Guided observation, full-model transition and horizontal overflow also passed. A 320 px full-model screenshot was inspected; desktop screenshot captured only.

### Calvin cycle — Reviewed — no change

- Objective: relate carbon fixation, reduction and RuBP regeneration to ATP and reduced NADP use.
- Findings: stated per-turn and per-glucose totals align with the model's documented carbon balance. No high-confidence P0–P2 change identified from the source review. Recent #190/#193 change separate embedded lesson questions, not this standalone model.
- Verification: source reviewed; focused Playwright checks using system Chromium at 1280 px and 320 px selected the model, checked the summary, toggled CO₂ and light controls and checked horizontal overflow. Screenshots captured but not visually inspected; the complete animated transition was not verified. No implementation change; no deferral identified.

### Anaerobic respiration in animals — Updated and verified

- Objective: connect lactate formation to NAD regeneration and continued glycolysis.
- P1: a shared stage said pyruvate moves *into* the cytosol, although glycolysis already takes place there. Changed it to “through the cytosol” in the shared anaerobic explanation.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks using system Chromium at 1280 px and 320 px selected the animal model, sought the affected stage and checked the displayed text and horizontal overflow. No visual inspection. No deferral identified.

### Anaerobic respiration in plants and fungi — Updated and verified

- Objective: connect pyruvate decarboxylation and ethanol formation to NAD regeneration.
- P1: applied the same shared pyruvate-location correction described above. The text and visual model otherwise retain the existing curriculum simplifications.
- Verification: source and diff reviewed; `node scripts/check-site.mjs` passed. Focused Playwright checks using system Chromium at 1280 px and 320 px selected the plant/fungal model, sought the affected stage and checked the displayed text and horizontal overflow. No visual inspection. No deferral identified.

### Five KS3 comparisons — Reviewed — no change

Each is in `public/assets/ks3-explorations.js` with its original context in `public/assets/ks3-lessons.js`. Source and both representations were reviewed individually. Each offers prediction, an explicit changed state and feedback. For each, no high-confidence P0–P2 finding or deferred change was identified.

- **Atoms and compounds:** distinguish a mixture from a single substance by adding a different bonded pair; labels identify both atom types.
- **Acids and alkalis:** interpret a rise from pH 3 to 5 while the solution remains acidic; numeric labels supplement colour.
- **Nutrients:** compare the combinations provided by foods rather than assigning each food a single nutrient.
- **Separation:** trace dissolved salt through filtration and into crystals after evaporation.
- **Journey speed:** compare equal distances and differing times to reason about average speed.

Verification for each: focused Playwright checks using system Chromium at 1280 px and 320 px switched to the changed state and back, checked pressed-state feedback and horizontal overflow. The diagrams were reviewed in source, not visually inspected in the browser. No implementation changes.

### Twelve KS3 comparisons — Reviewed — no change

Each is in `public/assets/ks3-explorations.js`, with related diagrams in `public/assets/ks3-catchup-models.js` and original lesson context in `public/assets/ks3-lessons.js`. Each source and changed state was reviewed individually. No high-confidence P0–P2 finding or deferred change was identified for these comparisons.

- **Forces:** compare balanced forces with a backward resultant acting on a forward-moving cyclist.
- **Oxygen route:** trace diffusion at the air sac within the wider blood-to-muscle route.
- **Energy transfers:** compare two lamps with the same input and different light/heating outputs.
- **Pollination:** distinguish pollen leaving an anther from reaching a stigma.
- **Reactions:** compare gas retained by a sealed flask with gas escaping an open flask.
- **Light and sound:** contrast transmission through air and a vacuum.
- **Periodic table:** use same-group examples to predict similar chemical properties.
- **Work done:** compare distances under the same force in its direction of motion.
- **Respiration:** apply the same aerobic inputs to muscle and root cells.
- **Rock formation:** distinguish solid-state metamorphism from cooling molten rock.
- **Photosynthesis:** compare the same leaf in light and darkness while respiration continues.
- **Metals:** compare iron in copper sulfate with the reverse pairing.

Verification for each: focused Playwright checks using system Chromium at 1280 px and 320 px switched to the changed state and back, checked pressed-state feedback and horizontal overflow. Diagrams were reviewed in source, not visually inspected in the browser. No implementation changes.

### Eight staged visual activities — Reviewed — no change

Source diagrams and lesson context were reviewed individually. All use labelled stage controls and equivalent figure descriptions. No high-confidence P0–P2 finding or deferred change was identified in these reviews.

- **Cell division** (`school-catchup-visuals.js`, `mitosis`): sequence DNA copying, separation and cell division.
- **Isotope and ion comparisons** (same, `atomic-number`): distinguish a neutron change from electron loss while retaining proton count. The separate PhET exploration from #181 remains excluded.
- **Power timeline** (same, `energy-transfer`): distinguish joules per second from total energy using two durations.
- **Lung gas exchange** (same, `gas-exchange`): compare diffusion distance at normal and thicker barriers.
- **Enzyme temperature** (same, `enzymes`): compare collision frequency with changes to the active site after strong heating.
- **Parallel circuit** (`gcse-catchup-visuals.js`, `parallel-circuits`): compare intact branches with one branch open.
- **Transverse wave** (same, `wave-motion`): distinguish the direction of the travelling pattern from the marked point's oscillation.
- **Electromagnet** (same, `electromagnet-switch`): compare the coil's field with and without current.

Verification for each: focused Playwright checks using system Chromium at 1280 px and 320 px activated the last and first stages, checked pressed-state feedback and horizontal overflow. Diagrams were reviewed in source, not visually inspected in the browser. No implementation changes.

### Lightning and thunder stages — Reviewed — no change

- Objective: relate the arrival times of light and sound from the same strike to their different speeds in air. The illustrative timeline is labelled and can be revisited; no high-confidence P0–P2 change or deferred improvement identified.
- Verification: source reviewed; focused Playwright checks using system Chromium at 1280 px and 320 px exercised first/last states, pressed feedback and horizontal overflow. No visual inspection or implementation change.

### Pollen tube stages — Reviewed — no change

- Objective: distinguish pollination from later pollen-tube growth and possible fertilisation. The named parts and staged captions support that distinction; no high-confidence P0–P2 change or deferred improvement identified.
- Verification: source reviewed; focused Playwright checks using system Chromium at 1280 px and 320 px exercised both states, pressed feedback and horizontal overflow. The initial locator found two copies and was narrowed to the first. No visual inspection or implementation change.

### Three KS3 interactive diagrams — Reviewed — no change

Source in `public/assets/ks3-catalogue.js` and the lesson context in `public/assets/ks3-lessons.js` were reviewed individually. No high-confidence P0–P2 finding or deferred improvement identified.

- **Earth rotation:** moving a location across the lit and unlit sides connects rotation to day and night, with text reporting the position.
- **Circuit switch:** switching circuit A changes the path and lamp feedback while circuit B remains a comparison.
- **Moments balance:** moving one of two equal forces changes its turning moment; numeric feedback reports both moments and the resulting tilt.

Verification for each: focused Playwright checks using system Chromium at 1280 px and 320 px exercised one state change, checked its text feedback and horizontal overflow. The diagrams were reviewed in source, not visually inspected in the browser. No implementation changes.

### KS3 enzyme specificity — Reviewed — no change

- Objective: test matching and non-matching enzyme/substrate pairs and explain specificity.
- Findings: prediction precedes testing; labelled shape, text feedback and retained results connect the four combinations. The explanation invites application to the second enzyme. No high-confidence P0–P2 change or deferred improvement identified.
- Verification: source reviewed; focused Playwright checks with system Chromium at 1280 px and 320 px exercised all four pairings, result text, retained results and horizontal overflow. The 320 px result screenshot was visually inspected. No implementation change.

### Yeast respiration simulation (RP9) — Reviewed — no change

- Objective: interpret methylene-blue endpoints and respirometer readings, control variables and apply observations to unfamiliar setups.
- Findings: the two models distinguish indirect indicator evidence from gas-volume readings; assumptions, no-endpoint outcomes, controls, predictions and linked results are explicit. No high-confidence P0–P2 change identified in the source review.
- Verification: source and `docs/required-practicals-mechanisms.md` reviewed; `scripts/check-rp9-simulation.mjs` passed with system Chromium through a temporary Playwright executable link. The repository check covers prediction, dye controls, shaking, no-endpoint results, saved evidence, retry units and responsive checks. No visual inspection or implementation change; no deferral identified.

### Ovulation and fertilisation — Reviewed — no change

- Objective: relate hormone signals, gamete transport, possible fertilisation and later implantation.
- Findings: optional prediction, controllable and repeatable motion, text status and written pathway make stages inspectable; separate branches distinguish fertilisation from implantation and no fertilisation. The schematic timing and uncertainties are disclosed. No high-confidence P0–P2 change identified.
- Verification: source reviewed; focused Playwright checks with reduced motion and system Chromium at 1280 px and 320 px exercised follicle development, ovulation, sperm, fertilisation, implantation, reset, the no-fertilisation branch and horizontal overflow. A 320 px screenshot of the activity was inspected. No implementation change; no deferral identified.

### Five two-state diagram-practice models — Reviewed — no change

The source data and paired diagrams were reviewed individually. Each presents labelled selectable states and text descriptions, followed by application questions. No high-confidence P0–P2 finding or deferred change identified.

- **Breathing:** compare diaphragm and rib positions, then reason from chest volume to pressure and airflow.
- **Complete circuit:** compare an open and closed switch and apply the single-loop rule.
- **Sarcomere:** compare Z-line spacing and filament overlap; source SVG coordinates preserve filament and A-band lengths. Pending #192 adds a separate muscle model.
- **Thermoregulation:** compare skin blood flow and sweating in warm and cold conditions.
- **Cholinergic synapse:** connect the arriving impulse and calcium entry to vesicle release and receptor binding.

Verification for each: mounted the real shared component in a local browser harness, switched both states and checked pressed-state feedback, descriptions and horizontal overflow using system Chromium at 1280 px and 320 px. The 320 px second-state screenshots were visually inspected. Course-specific mounting and question completion were not exercised in this focused check. No implementation changes.

### Twenty single-state diagram activities — Reviewed — no change

Each activity's diagram description, labelled roles, question prompts and feedback were reviewed individually in `diagram-practice-data.js` or `diagram-depth-data.js`, with rendered diagrams checked in a 320 px contact sheet. These activities use the shared `diagram-practice.js` component. No high-confidence P0–P2 finding or deferred improvement was identified in these reviews.

- **Kidney graft:** distinguish incoming and outgoing blood from urine leaving the donor kidney.
- **Airway lining:** connect mucus trapping to ciliary clearance.
- **Blood pressure cuff:** identify cuff and artery and compare readings under matched conditions.
- **Cast:** relate immobilisation and alignment to living tissue repair.
- **Antibody:** distinguish antigen-binding tips from the constant region and consider binding specificity.
- **Filtration:** trace residue and filtrate and apply the distinction to dissolved salt.
- **Sealed syringe:** relate reduced volume to more frequent particle-wall collisions at constant temperature.
- **I–V circuit:** distinguish series ammeter from parallel voltmeter and apply resistance calculations.
- **Copper chloride electrolysis:** trace ion movement and electron transfer at the electrodes.
- **Leaf cross-section:** relate a stoma and internal air spaces to gas diffusion.
- **Phloem:** connect source loading and osmosis to a pressure difference and flow.
- **Nephron:** distinguish filtration, proximal reabsorption and ADH effects on the collecting duct.
- **Insulation:** compare two temperature drops while distinguishing temperature change from energy.
- **Quadrat comparison:** evaluate a mowing claim and the need for independently sampled patches.
- **Menstrual hormones:** compare illustrative LH, FSH, oestrogen and progesterone patterns and timing.
- **Screening:** distinguish true/false positive and negative results and calculate proportions.
- **Distillation:** distinguish the vapour route from cooling-water flow and the collected liquid.
- **Refraction:** compare ray angles to the normal across air and glass.
- **Trolley:** relate mass transfer to driving force while retaining the total moving mass.
- **Inheritance:** interpret allele combinations and probabilities in a carrier cross.

Verification for each: the shared component was mounted in a local browser harness using system Chromium at 1280 px and 320 px; image loading, alternative text, description and horizontal overflow passed. At 320 px the first question was answered and checked successfully for each. An earlier attempt used an incorrect “Check” selector; the actual control is “Check answer”. The remaining questions and course-specific mounting were not exercised in this focused check. No implementation changes.

### RP1 enzyme endpoint activity — Reviewed — no change

- Objective: interpret timed clearing as an endpoint and use reciprocal time to compare rates.
- Findings: the simulated views have text as well as colour, the worked reading separates observation interval from exact endpoint, and application requires controlling temperature. No high-confidence P0–P2 change or deferred improvement identified.
- Verification: source reviewed; focused Playwright checks with system Chromium at 1280 px and 320 px exercised the table, a correct reciprocal-time response and horizontal overflow. Initial test assumptions about the button's accessible name and success message were corrected. No visual inspection or implementation change.

## Resume instructions

Recheck open pull requests and the four-day integration window before resuming excluded items. Connected GitHub changed-file lists on 2026-12-02 confirm #191 adds a separate RP12 species-distribution activity and #192 adds muscle contraction; #195 merged and #196 continues RP3 work. A Deferred status records a reviewed activity with an unresolved proposed improvement. The local `node_modules/` directory was already untracked and is not part of this audit.

## Change references

Coordinated delivery: PR #197. Implementation commits: `ae3a7c1` (state snapshots), `54c00fe` (splicing), `a328009` (translation), `6beb04d` (Meselson–Stahl), `35f0ec6` (gene definition), `9b8a9ae` (enzyme kinetics), `43aeed1` (inhibition canvas), `4018a63` (cardiac graph), `24308ae` / `890dc1c` / `4b68750` (Krebs and oxidative phosphorylation), `3260809` (fermentation), `717f9b5` / `52b5ebf` (NADP threshold and regression).

## Final quality checks

- `node scripts/check-site.mjs` passed; `scripts/check-alevel-practicals.mjs` passed using system Chromium at 320 and 1200 px.
- The full `scripts/check-browser.mjs` was attempted twice with system Chromium. The first attempt lacked Playwright's full Chromium executable; after linking it, the zoom-extension check timed out waiting for its service worker before the new NADP regression check ran. The focused NADP check was run separately and passed. Full CI remains necessary on the PR's configured Chromium installation.
- The complete source diff was reviewed with `git diff --check`. The untracked `node_modules/` directory predated the audit and was not committed.

The gene-expression overview also distinguishes chromatin from a nucleosome: a nucleosome is DNA wrapped around a histone core.
The enzyme-kinetics notes also qualify pH-related denaturation and recovery, which depend on the enzyme and conditions.
