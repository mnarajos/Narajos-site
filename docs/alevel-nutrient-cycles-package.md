# Topic 5: nutrient cycles and eutrophication

**Status:** isolated content and focused checks on the `c16cbd1d` baseline; not yet wired into the course page, reviewed in its final shell, or deployed. The estimated 25–45 minutes for Independent Practice has not been measured with learners.

## Scope and existing provision

[AQA 7402 §3.5.4](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/energy-transfers-in-and-between-organisms-a-level-only) covers microbial recycling, mycorrhizae and fertilisers. The existing `#catchup-a5-nitrogen`, `#catchup-a5-phosphorus` and `#catchup-a5-fertil` explanations, diagrams and `#lesson-a5-*` question banks remain authoritative resources and must retain their direct URLs. The existing nitrate-uptake and light-interpretation tasks in `question-interpretation.js` and the sampling practice in RP12 remain distinct and should not be copied or replaced. This package extends the causal sequence and evidence reasoning; it is not a replacement for the existing banks.

Earlier provision had useful recaps and individual questions, but the audited learning journey did not provide a connected worked-to-independent sequence, a coherent progressively demanding Challenge, or a separately assignable nutrient-cycle activity. The need for all three was classified Priority 1. The audit found no equivalent assignment elsewhere; verify the position again when integrating other work.

## New material

The new module uses the shared learning pilot and the existing nitrogen, phosphorus and fertiliser figures. Its task IDs are stable within the module:

| Route | Tasks and educational purpose |
| --- | --- |
| Learn | `learn-decomposition`, `learn-oxygen`, `learn-phosphorus`, `learn-transfer`, `learn-water`: extracellular digestion and ammonification; conditions for nitrogen pathways; mycorrhizal exchange; a changed-soil application; fertiliser, algal growth and oxygen reasoning. |
| Challenge | `challenge-tracer`, `challenge-tracer-interpret`, `challenge-fungi`, `challenge-water`: percentage points and labelled nitrogen; a limited end-point inference; experimental comparison of phosphate movement; evaluation of stream evidence. |
| Independent Practice | `/alevel/independent-practice/nutrient-cycles/`: nine book-work questions, with an individually revealed self-review for each, covering soil evidence, tracer design, mycorrhizae, harvesting and drainage. The time is an estimate. |

The three existing topic-specific question banks remain Revise. The new data and investigations are original, explicitly **simulated**, and are not published observations. Written answers use self-review; they are not automatically marked. Existing diagrams are reused in context rather than redrawn.

## Numerical and scientific checks

- Labelled nitrogen: 24% versus 8% is **16 percentage points**, not 16% relative change. These are recovery fractions after two hours, not instantaneous rates.
- Plant phosphorus: 2.0 versus 1.2 mg is 0.8 mg more labelled phosphorus. Four pots per treatment are stated, but means alone do not give spread or establish significance; dissolved phosphate and comparable water flow are allowed through both barriers.
- Soil means: B minus A gives +4 ammonium-N and +7 nitrate-N; C minus B gives +9 ammonium-N and −17 nitrate-N, all in mg N kg⁻¹ dry soil. The cores begin with the same mineral nitrogen. The simulated end points cannot alone establish individual process rates or isolate all effects of waterlogging.
- Drainage samples: +0.3 and +1.7 mg L⁻¹ respectively, a 1.4 mg L⁻¹ difference in observed increases. One plot per treatment does not establish a general effect, statistical significance, or total mass loss.
- Stream samples: downstream nitrate is 2.2 mg L⁻¹ higher and dissolved oxygen is 2.8 mg L⁻¹ lower. One sample at each site cannot identify a source or prove a causal chain.

Traceable external science references checked: [University of Nebraska, nitrogen transformations](https://extensionpubs.unl.edu/publication/ec155/2023/pdf/view/ec155-2023.pdf#page=16); [University of Minnesota, soil biology and low-oxygen denitrification](https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/soil-biology); [USDA, mycorrhizae](https://www.nrcs.usda.gov/plantmaterials/flpmcar13137.pdf#page=1); [nitrogen-isotope tracing methods](https://pubmed.ncbi.nlm.nih.gov/32585388/); and [AHDB, nutrient and leaching risk](https://ahdb.org.uk/faqs-for-farming-rules-for-water-frfw-statutory-guidance-update). Soil nitrogen pools reflect inputs, transformations, uptake and losses: a concentration on its own is neither a process rate nor proof of a specific cause.

Assessment skills were checked against the legitimately accessible [June 2023 AQA Paper 2](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74022-QP-JUN23.PDF), its [mark scheme](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74022-MS-JUN23.PDF) and [examiner report](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74022-WRE-JUN23.PDF), and the [June 2019 Paper 2](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-74022-QP-JUN19.PDF), [mark scheme](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-74022-W-MS-JUN19.PDF) and [report](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-74022-WRE-JUN19.PDF). These inform evidence selection, calculations and qualified conclusions; the package does not reproduce their questions, diagrams or datasets.

## Integration and remaining verification

- Wait for the coordinator's #242 baseline and overlapping Topic 5/RP6 work to integrate; then rebase against current main. Do not overwrite the parallel `index.html`, shared pilot or browser workflow changes.
- Load the existing shared pilot, `catchup-energy-neural-figures.js` and `catchup-fertiliser-release.js` before `nutrient-cycles/learning.js`. Wire the new hash contract into the real course shell, connect the relevant topic entrances, preserve old catch-up aliases and all existing Revise questions, and register the focused check in regular browser CI.
- Make route transitions and Revise returns preserve the original response, feedback and context. Confirm direct entry, existing links and Independent Practice returns in the actual shell; the isolated fixture cannot prove those journeys.
- Run the focused test and the applicable full site/browser checks on the integrated final head. Review actual desktop and narrow layouts again, including the full shell and screen-reader navigation where available. Check the calculations and teaching in an independent subject review.

No claim is made here that student learning, the suggested completion time or the full integrated course journey has been empirically validated.
