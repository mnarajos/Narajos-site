# DNA probes and screening evidence: package record

Status: locally integrated on the coordinated Topic 5/RP6 stack. The new pilot
is connected to course routes; production, a hosted preview and learner outcomes
are not claimed by this record.

## Purpose and existing provision

AQA 7402 §3.8.4.2 includes labelled DNA probes, genetic screening, counselling
and personalised medicine. Existing `#catchup-a8-probes` supplies a useful
probe figure and concise notes; `#lesson-a8-probes` has a question bank;
`#lesson-a8-ctx8` includes genetic-risk evaluation. The existing gene-expression
investigation and broader fingerprinting material cover different objectives.
Retain and link these rather than copying them.

The prior source and rendered audit found no coherent worked → guided →
independent probe-interpretation sequence, sustained Challenge or separately
assignable substantial practice on this objective. The pilot supplies those
missing steps; it does not replace the question bank or claim that a screen is
clinical advice.

## Evidence and original content

- [AQA 7402, §3.8.4.2](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/the-control-of-gene-expression-a-level-only)
  sets the specification scope.
- [AQA 7402/2 June 2019 question paper](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-74022-QP-JUN19.PDF),
  [mark scheme](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-74022-W-MS-JUN19.PDF)
  and [examiner report](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-74022-WRE-JUN19.PDF),
  Q8.1–8.5, informed the demands: describe a single-stranded complementary probe,
  explain making target DNA single-stranded, and interpret a reference. These
  materials were not copied; the new scenarios, sequences and data are original.
- The four-base examples represent short fragments; a usable probe needs sufficient specificity.
- A probe detects a complementary sequence under specified assay conditions;
  a retained signal supports binding rather than infallibly proving an allele.
  Controls, interpretation and uncertainty are explicitly separated. A negative
  screen for one variant does not rule out other variants or zero all risk.

## Learning sequence

`public/alevel/probe-screening-pilot.js` reuses the existing probe schematic
and `NarajosLearningPilot` controls. It defines these stable task identifiers:

| Route | Task | Reasoning |
|---|---|---|
| Learn | `learn-binding` | Oppositely directed complementary strands; worked then new base-pair example. |
| Learn | `learn-signal` | Binding, wash and detection; distinguish probe signal from diagnosis. |
| Learn | `learn-control` | Interpret a sample-specific common-DNA control. |
| Learn | `learn-interpret` | Write and self-review what a negative result does and does not establish. |
| Challenge | `challenge-controls` | Compare references and sample-specific controls. |
| Challenge | `challenge-method` | Diagnose an invalid run before concluding the target is absent. |
| Challenge | `challenge-rate` | Select the appropriate denominator for detection among known target samples. |
| Challenge | `challenge-evidence` | Evaluate simulated positive results and the limits of transfer to another population. |

The Challenge values are simulated: 36/40 = 90% detection in one set;
18/(18+9) ≈ 66.7% of positive signals correspond to target-containing samples
in a separate set. The second fraction can change with prevalence or assay
performance. Each written question has criteria and a model; no prose is
machine-marked. A task-specific Reteach, immediate Hint and timed Help use the
existing pilot; answers and feedback are restored by its session storage.

## Independent Practice

`/alevel/independent-practice/probe-screening/` provides four fresh sections and
four book-work questions in single-demand parts (24 marks, three problem sets), each with its own marking
points and model answer. The suggested 35 to 45 minutes
is an estimate, not a measured completion time. This assignment uses a distinct
sequence and numerical dataset. In problem set A, the complementary probe fragment opposite target
5′–GACT–3′ is 3′–CTGA–5′, equivalently 5′–AGTC–3′. Its simulated validation
matrix has 12 true positive, 3 false negative, 4 false positive and 56 true
negative results: 3/15 = 20% missed among known target-containing samples;
12/16 = 75% true among all positive signals. The page no longer asks about
transferring that fraction to a different population, which suits Challenge better.

## Course integration and Revise corrections

The topic's Learn and Challenge enter `#theory-a8-probes` with `route=learn`
or `route=challenge`; tasks also have individual URLs. The earlier
`#challenge-a8-probes` alias opens the new Challenge, while the existing
`#catchup-a8-probes` and numbered recap links continue to open their original
teaching. `#lesson-a8-probes` remains the Revise bank. Links connect the
separately assignable practice and existing key ideas, while a suspended
question retains its answer and feedback during the teaching detour.

The existing probe/primer/marker-gene matching question and labels remain,
with its unsupported “47%” claim replaced by a comparison of their roles.
Its cloze, key idea and ordering explanation now say that a retained signal
supports binding under stated conditions and that controls help interpretation.
The question set and task slots remain in place. The ordering item's final
step now says the signal checks for an allele instead of proving its presence.

## Verification so far

`node scripts/check-alevel-probe-screening.mjs` passed against the actual shared
pilot, site styles and new Independent Practice at 320 and 1280 CSS pixels.
It checked all eight tasks, the single Reteach access, wrong/correct answer,
Back and route-switch restoration, Hint followed by delayed Help, neutral Help,
numeric checking, written self-review, control tables, keyboard disclosure,
distinct accessible review labels and per-question answer isolation. At 320 px,
the check uses the repository's Poppins 600/700 fixture and a font fallback
with Playwright's CI Chromium; it inspects table-cell text and label clipping,
font size and equal, unwrapped route controls, as well as page overflow. Desktop
and narrow screenshots were inspected; route controls and table headings were
adjusted so their text remains readable. The real-shell
`check-alevel-probe-integration.mjs` checked direct and legacy routes, checked
and unchecked question returns through multiple pilot tasks and the original
recap, Hint/Help, distinct accessible reviews, scoped axe checks and unavailable
session storage at desktop and 320 px. Real-shell Poppins and fallback checks
also caught and fixed a split control label. These are local emulated-width
checks, not physical-phone, manual screen-reader or live-site tests. No hosted
preview, production deployment, or measured student learning is claimed.
