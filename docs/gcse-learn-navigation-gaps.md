# GCSE lesson Learn navigation gaps

This inventory records lesson cards without a linked Learn route after connecting existing teaching. It is a navigation inventory, not a claim that all linked lessons cover every revision question. B2 food tests has inline teaching. (B2 digestion had inline teaching until 23 December 2026, when it was given its own Learn page.) Practical routes and exam-technique sets are outside this inventory.

129 lesson cards remain without linked Learn teaching. Each needs a scope review: some may reuse other existing teaching; others need new explanations, visuals and checks.

## B1

- `pro` — Eukaryotes, prokaryotes, and cell size
- `micro` — Microscopy and magnification (part 1)
- `micro2` — Microscopy and magnification (part 2)
- `spec` — Cell specialisation
- `diff` — Cell differentiation
- `chrom` — Chromosomes
- `stem` — Stem cells
- `diffusion` — Diffusion
- `sav` — Surface area to volume ratio
- `osmosis2` — Osmosis (part 2)

## C1

- `atoms` — Atoms, elements, and compounds
- `mixtures` — Mixtures and separation
- `model` — Developing the model of the atom
- `shells` — Electronic structure
- `metals` — Metals and non-metals
- `g0` — Group 0: the noble gases
- `g1` — Group 1: the alkali metals
- `g7` — Group 7: the halogens

## P1

- `ke` — Kinetic energy
- `gpe` — Gravitational potential energy
- `epe` — Elastic potential energy
- `shc` — Specific heat capacity
- `resources` — Energy resources
- `kegpe` — Falling and rising: swapping stores

## C2

- `bonds` — Three types of strong bond
- `states` — States of matter and state symbols
- `ionic` — Ionic bonding (part 1)
- `covalent2` — Covalent bonding and small molecules (part 2)
- `metallic` — Metallic bonding, metals, and alloys
- `giantcov` — Giant covalent structures and carbon
- `polymers` — Polymers

## C3

- `measure` — Measurements and uncertainty
- `conc` — Concentration of solutions
- `moles` — Moles
- `eqmoles` — Moles in equations
- `limiting` — Limiting reactants

## C4

- `oxides` — Metal oxides: oxidation and reduction
- `extraction` — Extracting metals
- `redoxe` — Oxidation and reduction in terms of electrons
- `acidmetal` — Acids and metals
- `ph` — pH and neutralisation
- `strong` — Strong and weak acids
- `alu` — Extracting aluminium by electrolysis
- `halfeq` — Half equations at electrodes

## B2

- `levels` — Levels of organisation
- `heart` — The heart and circulation
- `vessels` — Blood vessels
- `blood` — Blood
- `chd` — Coronary heart disease and treatments
- `health` — Health, disease, and lifestyle
- `cancer` — Cancer
- `ptissues` — Plant tissues

## B3

- `defence` — Human defence systems

## B4

- `glucose` — Uses of glucose
- `metab` — Metabolism

## B5

- `feedback` — Negative feedback: adrenaline and thyroxine

## B6

- `repro` — Sexual and asexual reproduction
- `meiosis` — Meiosis
- `dna` — DNA and the genome
- `variation` — Variation and mutation
- `geneng` — Genetic engineering
- `fossils` — Evidence for evolution: fossils and extinction
- `classify` — Classification

## B7

- `communities` — Communities and interdependence
- `factors` — Abiotic and biotic factors
- `adapt` — Adaptations
- `chains` — Food chains and sampling (part 1)
- `chains2` — Food chains and sampling (part 2)
- `cycles` — The carbon and water cycles
- `biodiv` — Biodiversity and waste
- `land` — Land use and deforestation
- `warming` — Global warming
- `maintain` — Maintaining biodiversity

## C5

- `exoendo2` — Exothermic and endothermic reactions (part 2)
- `bonds` — Bond energies

## C6

- `rate` — Calculating rates of reaction
- `factors` — Factors affecting rate
- `collision` — Collision theory
- `catalysts` — Catalysts
- `reversible` — Reversible reactions and equilibrium
- `lechat` — Changing conditions at equilibrium

## C7

- `crude` — Crude oil, hydrocarbons, and alkanes
- `fractional` — Fractional distillation
- `props` — Properties and combustion of hydrocarbons
- `cracking` — Cracking and alkenes

## C8

- `pure` — Pure substances and formulations
- `chroma` — Chromatography and Rf values
- `gases` — Tests for gases

## C9

- `today` — The atmosphere today
- `early` — How the atmosphere changed
- `greenhouse` — Greenhouse gases and climate change
- `footprint` — Carbon footprint
- `pollute` — Atmospheric pollutants from fuels

## C10

- `resources` — Earth’s resources and sustainable development
- `potable` — Potable water
- `waste` — Waste water treatment
- `metals` — Alternative methods of extracting metals
- `lca` — Life cycle assessments
- `recycle` — Reducing the use of resources

## P4

- `atom` — The structure of the atom
- `model` — Development of the model of the atom

## P5

- `vectors` — Scalars, vectors, and types of force
- `weight` — Gravity and weight
- `resultant` — Resultant forces
- `freebody` — Free body diagrams and resolving forces
- `work` — Work done
- `springs` — Forces and elasticity
- `speed` — Speed, velocity, and displacement
- `accel` — Acceleration
- `terminal` — Falling objects and terminal velocity
- `newton1` — Newton’s first law
- `newton` — Newton’s second law
- `accelrp` — Acceleration practical
- `newton3` — Newton’s third law
- `stopping` — Stopping distance and reaction time
- `braking` — Braking distance and forces
- `momentum` — Momentum

## P6

- `types` — Transverse and longitudinal waves
- `props` — Describing waves
- `wavespeed` — The wave equation and period
- `waverp` — Measuring waves
- `em` — The electromagnetic spectrum
- `infrared` — Infrared radiation and surfaces
- `emprops` — How electromagnetic waves behave
- `uses` — Uses of electromagnetic waves
- `hazards` — Hazards of electromagnetic waves

## P7

- `poles` — Poles of a magnet
- `fields` — Magnetic fields
- `electro` — Electromagnetism

## Written text (14 Dec 2026)

All 129 generic GCSE Learn pages now show written text in place of the unfinished-draft checklist (status "Learn · text only"). The text lives in `public/assets/gcse-learn-text-*.js`, keyed by the `topic` parameter, and was checked against the AQA Combined Science: Trilogy (8464) specification. Higher tier content is labelled in the text. Diagrams, worked-example questions and checks are still to be added.

## Glossary links (14 Dec 2026)

Every written GCSE Learn page now has at least one glossary-linked key word (603 links across 129 pages, up from 288, with 21 pages at zero). 152 terms were added to `public/assets/vocabulary-school-data.js` from `public/dictionary/data.json`, reworded where the dictionary wording was too hard for about age 14. 23 existing entries were extended to the new lessons' topics, and ten terms that are not in the dictionary, or that have a different meaning in physics (limewater, litmus paper, noble gas, water vapour, fossil fuel, non-renewable, biofuel, geothermal energy, vector in physics, period of a wave) were written by hand. The hand-written and reworded definitions have not been through the dictionary's `approved.json` review. `check-gcse-learn-text.mjs` now fails if a written page has no glossary link.

## Second pass (14 Dec 2026)

A fossil ammonite photo was added to the B6 Fossils lesson, so six written lessons now carry a photo. A second glossary pass added 35 hand-written entries and extended 14 existing entries, taking glossary links across the 129 written pages from 607 to 727. Nine pages still have fewer than three links (b1-micro2, b5-feedback, c3-measure, c3-eqmoles, c8-gases, c9-today, c10-waste, c10-lca, p5-resultant), mostly because their key words are generic or not yet in the glossary. The new definitions have not been through dictionary approval.
## Reteach on every Revise lesson question (14 Dec 2026)

Every GCSE Revise lesson question now has a Reteach button. A question with its own reviewed teaching link keeps `#question-learn` and opens that link. Every other lesson question gets `#lesson-learn`, which opens the lesson's Learn page in the question dialog: its existing teaching, its in-page teaching (food tests), or the written generic page. Return to question closes the dialog and keeps the question and any answer. The lesson-level button has its own id so the route checks that assert "no misleading question-level link" still hold. The "Reteach: lesson key ideas" fold-out no longer appears where this button does. Skills practice, mixed practice and exam-technique lessons are unchanged. `scripts/check-gcse-lesson-reteach.mjs` covers 14 lessons at 320px.

## Third glossary pass (14 Dec 2026)

Thirty-three more hand-written glossary entries and one extension (respiration to topic C9) cover the nine written pages that had fewer than three links. Links across the 129 pages rise from 727 to 777. Eleven pages still have three links (b7-warming, c3-eqmoles, c4-oxides, c4-strong, c4-halfeq, c6-collision, c10-metals, c10-lca, p1-kegpe, p5-momentum, p6-infrared); none has fewer. The new definitions have not been through dictionary approval.

## Questions on written Learn pages (14 Dec 2026)

A written Learn page that has an entry in `public/assets/gcse-learn-questions*.js` now uses the standard inline Learn layout: a "Prior learning check" question first, one question straight after each teaching section, and a final "Try it yourself" question, each with Check, Hint, Show answer and Reteach. Pages with no entry stay text only. Each entry is `{prior, parts, apply}`; `parts` has one question per text part, and a question is `[prompt, answer, explanation, [wrong, why] x3]`. `scripts/check-gcse-learn-questions.mjs` enforces the question-writing rules (four options, feedback on every wrong option, no negative stems, correct answer not the longest) and checks every page in the browser at 320 and 1100 px.

All 129 written Learn pages now have questions: B1 to B7, C1 to C10, P1, P4, P5, P6 and P7.

The last teaching question and the Try it yourself question have no teaching between them, so they share one frame that shows one question at a time ("Question 1 of 2", then "Try it yourself 2 of 2"), with Continue after a correct answer and Back. Any inline step with `frame: true` joins the question before it in this way.

The GCSE app lists these lessons in `GCSE_WRITTEN_LEARN` (public/gcse/index.html), so their Learn tab is available and opens the written page instead of showing "In development". Challenge stays "In development". `scripts/check-gcse-learn-questions.mjs` checks that the list matches the written text.
