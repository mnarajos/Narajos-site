# DNA probes and screening evidence: package record

Status: staged in an isolated branch on coordinating commit `c16cbd1d`. The
new pilot is **not yet connected** to the course router, and the current Revise
bank has not yet been edited. Do not count the fixture as a production journey.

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

`/alevel/independent-practice/probe-screening/` provides five fresh sections,
ten book-work questions, each with its own criteria and model answer. The suggested 25–45 minutes
is an estimate, not a measured completion time. This assignment uses a distinct
sequence and numerical dataset. The complementary probe fragment opposite target
5′–GACT–3′ is 3′–CTGA–5′, equivalently 5′–AGTC–3′. Its simulated validation
matrix has 12 true positive, 3 false negative, 4 false positive and 56 true
negative results: 3/15 = 20% missed among known target-containing samples;
12/16 = 75% true among all positive signals. The fraction among positives
should not be transferred to a differently composed population without support.

## Pending integration and precise Revise fixes

After the prerequisite PRs have been integrated:

1. Rebase the branch on current main; load the new CSS and JS without changing
   existing direct links, saved lesson state or shared pilot behaviour. Wire
   `#catchup-a8-probes` and the existing `#challenge-a8-probes` entrance to the
   corresponding pilot routes, retaining Revise at `#lesson-a8-probes` and
   linking the separately assignable activity. Preserve targeted Reteach and the
   exact originating question, response and feedback when returning. Agree final
   route aliases against the current router rather than assuming fixture hashes
   are already recognised.
2. In the existing probe/primer/marker-gene matching item, replace the unsourced
   “47%” performance claim with: “A probe detects a complementary target
   sequence; a primer gives DNA polymerase a starting point; a marker gene
   helps identify cells carrying a vector.” Keep the matching item and labels.
3. In the existing probe cloze, replace “any remaining label shows the target is
   present” with: “Washing removes unbound probe. A retained label supports
   probe binding under the stated assay conditions; controls help interpret the
   result.” Also qualify the core key-idea and ordering feedback where they
   currently equate any signal with proof. Keep question identifiers and the
   existing question set.
4. Run the full app journeys: direct Learn/Revise/Challenge, switch routes,
   checked and unchecked Revise → targeted teaching → same question and
   feedback, deep links, Independent Practice, storage-failure behaviour,
   desktop, 320 px, keyboard and appropriate repository checks. Add the focused
   browser check to the normal CI workflow only when it tests real integration.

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
adjusted so their text remains readable. `node scripts/check-site.mjs` passed (60 pages,
21 inline scripts and 396 local links). This is a local fixture and not a physical
phone, integrated-app, screen-reader or live-site test. No hosted preview,
PR, production deployment, or measured student learning is claimed.
