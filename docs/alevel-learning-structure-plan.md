# AQA A-level Biology: learning structure and required-practicals audit

**Status:** course audit and design proposal for review; this documentation work does not itself implement, migrate or deploy the website.<br>
**Original full audit:** 28 November 2026, repository [main at b71bc142e25a02fb417eae3fd61b5363a6c14d7b](https://github.com/mnarajos/Narajos-site/tree/b71bc142e25a02fb417eae3fd61b5363a6c14d7b).<br>
**PR reconciliation:** 28 November 2026, course and pilot files reviewed at [1465e3f03161c1968a4ba0c9b1ef053a8f9c517e](https://github.com/mnarajos/Narajos-site/commit/1465e3f03161c1968a4ba0c9b1ef053a8f9c517e), including RP7 #117; main subsequently advanced to [9f2116645ed0c390122522ae25e3ba9650bcb4aa](https://github.com/mnarajos/Narajos-site/commit/9f2116645ed0c390122522ae25e3ba9650bcb4aa) with article revision #118. The original audit and matrix remain the broad baseline; the current findings below and pilot-item update in section 6.1 supersede any contrary statements about implementation status.<br>
**Agreed pilot:** osmosis and water potential, RP2, RP3 and RP7. **Audience:** AQA A-level Biology students studying independently alongside classroom and practical teaching; teachers need links to assign a precise activity.

**Shared standard and scope:** [PR #114](https://github.com/mnarajos/Narajos-site/pull/114) merged the canonical [learning and UI standard](learning-and-ui-standards.md), which the updated [AGENTS.md](../AGENTS.md) says to apply. The earlier coordination hold is resolved; shared decisions belong to that standard, while this course plan supplies A-level content and evidence. Its sketches are examples for content review, not a competing shared specification: use the canonical controls and behaviour where they differ. The standard gives immediate Hint and targeted teaching; optional answer-explaining Help follows ten seconds after Hint, and written prose uses **Review answer** rather than a separate answer-reveal control. Website implementation, migration and deployment remain outside this documentation task.

### Reconciliation of recent merged work

- [Course navigation PR #168](https://github.com/mnarajos/Narajos-site/pull/168) gives Topics and Required practicals the primary entrances, lists topics directly from Papers 1–3, and links Paper 3 and Exam Skills to the same essay resource. All eight topics use the existing concept lists. The practical matrix below continues to own learning-content coverage.

- [PR #115](https://github.com/mnarajos/Narajos-site/pull/115) added an osmosis/RP3 pilot; [#116](https://github.com/mnarajos/Narajos-site/pull/116) added RP2; [#117](https://github.com/mnarajos/Narajos-site/pull/117) added RP7. All three use the existing [A-level learning-pilot component](../public/alevel/learning-pilot.js), with directly linkable Learn, Revise and Challenge tasks. The earlier practical activities remain reachable. Do not build another competing shell. On 28 November the public A-level HTML and all four shared/pilot JavaScript files matched the reviewed main revision byte for byte. This confirms those files were deployed at that check, not complete educational coverage.
- **Osmosis/RP3:** the pilot includes worked water-potential teaching, two Learn tasks, two percentage-change Revise tasks and three Challenge tasks using simulated means. The wider proposed theory guide and coherent practical sequence—including method decisions, dilution, graph reading and a fresh independent transfer check—are not all established by those two Learn tasks. Some material exists in the retained original activity or another route; it still needs to be mapped and reviewed as a coherent student journey.
- **RP2:** the pilot includes root-tip preparation and a worked Field A count in Learn, fresh index calculations in Revise, and sampling/evaluation in Challenge. The older practical includes Field B; a fresh, suitably accessible field or equivalent independent transfer task and the connection to actual-size calculation still need review. The worked preparation and counting checks support learning; they are not proof of independent practical competence.
- **RP7:** the pilot teaches a setup decision and Rf, provides two Revise calculations and two Challenge interpretation/evaluation tasks, and keeps the full paper simulation and existing real TLC-photo activity accessible. Its setup question has its answer in the preceding worked teaching and diagram: treat it as a supported recognition check, not an independent measure. The pilot links the full simulation; it does not embed the reduced-control novice view sketched in section 5. First evaluate whether the current linked simulation and prompt meet the learning need before deciding whether any additional view is justified. Keep paper chromatography, the TLC diagram and the authentic TLC photograph distinct.
- **Navigation and persistence:** the component opens the first task of the selected mode within the same practical; source review does not show a general mapped equivalent or an explicit return to the originating page for ordinary mode switches. Targeted Reteach does provide a return to the question. Pilot response state uses `sessionStorage` for the current browser tab, with an in-memory fallback; do not claim cross-session resumption or migrated existing course progress. The older router retains prerequisite-checking code, but course startup sets `guided` to false even if an older saved setting says true. A Chromium check with stored `guided: true` opened the osmosis lesson, the RP3 Challenge link and the full RP7 simulation directly; this does not prove every legacy link. These are follow-up acceptance points, not a mandate to redesign shared controls in this task.
- **Checks and limitations:** on 28 November the focused RP2, RP3 and RP7 Playwright suites passed locally on main 1465e3f using system Chromium, including direct pilot links, keyboard interactions, feedback, viewport checks and relevant saved-state continuity. Selected RP2/RP7 narrow-phone openings, RP3 phone feedback and RP7 desktop glossary captures were visually inspected. The merged RP7 PR also reports passing site and browser CI on its reviewed head. These checks do not constitute a classroom, full assistive-technology or comprehensive scientific review. The current official handbook has since been obtained and checked as described below.

**Proposed follow-up:** [PR #122](https://github.com/mnarajos/Narajos-site/pull/122) adds a separate osmosis theory guide; RP3 method, graph and changed-tissue tasks; RP2 counting and actual-size tasks; RP7 matched-reference application; contents navigation and page position; and context-preserving pilot mode switches. It was open when recorded and is not included in the deployed-main findings above. Its browser-tab storage does not yet provide durable cross-session resumption; that remains dependent on coordinated course-wide progress and reset behaviour.

## 1. What is established, required and recommended

### Findings verified in the original audit

- The [course homepage](../public/alevel/index.html) starts with papers, a topic finder and separate Catch up, Required practicals, Exam Skills and flashcard links. Required practicals are already linked from home, paper and catch-up routes. [The current practical index](required-practicals/README.md) identifies an activity for each RP. Topic and practical routes have different immediate purposes and several competing entry points.
- The course is a static app with hash routes, including example links [RP3](https://narajos.com/alevel/#practical-3), [osmosis catch-up](https://narajos.com/alevel/#catchup-a2-osmosis) and [osmosis questions](https://narajos.com/alevel/#lesson-a2-osmosis). The router contains a legacy prerequisite check, but startup disables guided mode even for a saved `guided: true` setting; do not describe that dormant branch as an active gate without additional evidence. The current direct-link check is recorded above.
- RP7's [full paper chromatography simulation](https://narajos.com/alevel/chromatography/) is integrated and linked from RP7 and catch-up; the [shorter RP7 activity](https://narajos.com/alevel/#practical-7) uses an authentic **TLC** photograph. RP9's [respiration simulation](https://narajos.com/alevel/respiration/) and RP11's [glucose-calibration simulation](https://narajos.com/alevel/glucose-calibration/) are also integrated. The older “build later” position is obsolete. Relevant merges include RP9 #100, RP7 #105 and RP11 #110. Each simulation has its own saved state.
- [Catch-up visual phase 1](catchup-visual-coverage-alevel-steps.md) contains passage-level inventories, and [phase 2](catchup-visual-quality-phase2.md), merged as #111, reviewed selected high-risk visuals. Those documents explicitly do **not** claim a complete scientific or accessibility review. In the pilot, existing assets include an osmosis mechanism, potato setup and graph, root-tip preparation and credited onion fields, and paper/TLC chromatography representations.
- The existing osmosis guided family's first independent numeric prompt [states the zero crossing as −500 kPa and asks for the tissue estimate](../public/alevel/teaching-data.js#L41). It can check the connection between an intercept and the estimate, but the number can be copied directly; it does not test reading a graph or transfer. Separately, the [water-potential graph's accessible description](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L6231) states its approximate zero crossing before a [question asking for that value](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L3692). The redesign needs an equivalent accessible assessment that does not disclose the answer before the attempt.
- For RP11, the inspected [methods panel](../public/alevel/glucose-calibration/index.html#L290) explicitly distinguishes the qualitative suspension's modelled rising reading from quantitative Benedict's remaining-blue reading, which falls; the [generic teaching figure](../public/alevel/catchup-biomolecule-extra-figures.js#L59) also says the direction depends on the assay. We did not find a universal trend claim in these inspected locations, but this is not an exhaustive search of every course asset. The qualitative panel attributes its levelling solely to Cu²⁺ running short, while the [model notes](required-practicals-glucose.md) say the empirical curve does not establish that as the sole cause in a real assay. That wording needs scientific review.
- The RP1 [practical activity](../public/alevel/practical-methods.js#L150) presents reciprocal time as a comparative endpoint measure, but the [generic enzyme-rate generator](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L5194) labels 1/time “rate” without stating the fixed-endpoint comparison. Clarify its method and limitations when mapping it to learning.
- The [current privacy notice](../public/privacy/index.html) says revision answers and progress are not uploaded to Narajos; hosting can process connection information and some existing pages request Google Fonts. The [Oracle standard](ORACLE_KEYSTONE_PEDAGOGY.md), November 2026, specifies local progress, no student accounts or AI marking and self-review for extended biological prose. It is an internal synthesis, not the original Pedagogical Project document.
- Existing objective-answer interactions have hints, retries and feedback. The practical interaction framework distinguishes independent, supported and revised answers. RP7's written-answer review explicitly labels “related words found” as a keyword match and asks students to judge their answer; it is not an automatic correctness verdict. Even so, remove that keyword cue from proposed new written reviews unless it proves useful and unambiguous in testing.
- Static checks run for this audit passed: site links and scripts, A-level catch-up figure integrity, and catch-up visual integrity. On the exact reviewed revision, GitHub's [site checks](https://github.com/mnarajos/Narajos-site/actions/runs/46009494444) and [browser smoke tests](https://github.com/mnarajos/Narajos-site/actions/runs/46009494584) succeeded. During the preceding planning review, local browser tests first hit a sandbox local-server restriction and then lacked the Playwright-matched Chromium executable. CI success and prior screenshots do not establish that every student journey, scientific claim or assistive-technology interaction has been reviewed.

### Requirements from the brief

Learn, Revise and Challenge describe immediate purpose, not fixed ability groups. Learn is the ordinary entry when available; otherwise start with available Revise content. Learn is never a prerequisite for the other routes. All 12 practicals need an identifiable, practical-specific Learn experience; ordinary independent consolidation belongs in Revise and deeper optional reasoning in Challenge. Theory and practical material must cross-link without becoming duplicate maintained collections. Preserve useful direct activity and simulation links, paper routes, free access and accessibility. During development, migration of older saved progress is not a release prerequisite; current-session behaviour and progress descriptions must remain truthful, as specified in the [shared standard](learning-and-ui-standards.md).

### Recommendations in this document

Keep topics and practicals easy to find, with the shared three-mode navigation wherever the routes exist. Check the now-merged RP3, RP2 and RP7 pilots and their shared component for science, interaction and accessibility before wider rollout; learner review is optional; complete the missing theory and practical learning objectives only where evidence warrants it. Reuse the assets and questions identified below after checking purpose, wording and feedback. The authored examples below remain **proposals**, not claims that every illustrated screen exists.

### Source and review limits

The current [AQA 7402 practical assessment](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/practical-assessment) is the authority used for the 12 activities, apparatus references and written practical skills. The current official [Biology required practical handbook, version 2.3, January 2026](https://cdn.sanity.io/files/p28bar15/green/2563b719d41442e27a14abbb2ae5360b85ca38c9.pdf), was located through AQA's teaching-resource catalogue and checked on 28 November. The older [file-store URL](https://filestore.aqa.org.uk/resources/biology/AQA-7401-7402-PHBK.PDF) still returned v2.2. The RP2, RP3 and RP7 example methods and student sheets were rechecked directly in v2.3; their relevant learning demands remain as mapped. A text comparison with v2.2 also checked the practical sections and highlighted the changed statistics guidance, without implying that every diagram and alternative method was re-reviewed.

The v2.3 handbook's statistics guidance (pp. 56, 59–61) removes the older blanket exclusion of statistical-test calculations and emphasises selecting and justifying tests, interpreting results and the additional A-level demand of using a given test result and degrees of freedom with an abridged table. The current [specification's mathematical requirements](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/mathematical-requirements-and-exemplifications) remain the assessment authority. The handbook's p. 56 says a standard deviation calculation is not asked in a written exam, while p. 60 and specification MS 1.10 list calculating standard deviation as an exemplified skill. Do not turn either statement into a universal exam promise in site content; check current assessment materials and seek AQA clarification before making that claim.

The owner confirmed on 28 November that **practical booklets will not be used on the website**. No booklet questions are claimed as reviewed, and locating them is no longer a dependency for site work. The AQA handbook contains student sheets for all 12; their actual tasks are mapped separately in section 6.3 and are not a request to republish booklet content. Compare future questions against existing site items and suitable AQA assessment materials instead. The original teaching-and-learning/Pedagogical Project document and its version were not found; the Oracle is the available project-derived document. The missing original project could change the rationale or constraints attributed to it, but does not prevent the rest of this audit.

The matrix reviews learning objectives and identifiable question families across all 12 RPs. Section 6 reviews representative pilot items individually; it is not an assertion that every question, visual state or alternate generated item has received a full teacher review. External links and access descriptions were checked on the review date and require rechecking.

## 2. Information architecture and navigation

### Structure and content ownership

~~~text
AQA A-level Biology
├─ Topics: 1 Biological molecules … 8 Gene expression
│  └─ Topic 2 Cells → Transport across membranes → Osmosis and water potential
│     ├─ Learn: a short, ordered guide [default]
│     ├─ Revise: targeted retrieval, questions, flashcards and exam application
│     └─ Challenge: deeper explanation, evaluation and connections
├─ Required practicals: RP1 … RP12
│  └─ RP3 Water potential → Learn | Revise | Challenge
│     └─ links to/from Osmosis and water potential
└─ Shortcuts: Flashcards · Quick/mixed questions · Exam Skills · Papers
~~~

A topic contains related subtopics; each subtopic contains a small number of substantial teaching pages. Keep related reasoning and its question on the same page. The pilot theory guide is: **1. Comparing water potentials; 2. Predicting movement across membranes; 3. Plant tissue and changing mass; 4. Apply the idea.** Link RP3 from pages 3–4 and the subtopic overview. RP3 has its own single maintained practical destination and connects back to the theory guide. The practical is not a second copy of the theory lesson.

Home gives topics and required practicals similar prominence, then a small shortcut group. Retain paper 1–3, paper practicals and paper-based practice as secondary navigation. A practical overview shows its number, title, purpose and link to the practical's selected mode, not separate catch-up, revision and simulations collections. Offer a separate **Open simulation** action where a practical has a simulation, and keep direct access from the existing tools catalogue. Phase out Catch up as a separate route during rollout, moving useful teaching into Learn while retaining useful direct URLs.

### Mode-switching and direct-link contract

| Student action | Proposed destination and context |
| --- | --- |
| Choose a topic | Open its Learn overview when available, otherwise available Revise; choose a subtopic or resume a saved page where supported. No diagnostic gate. |
| Switch mode on a theory page | Keep the selected topic and subtopic, and open the most specific explicitly mapped activity in the **selected** mode. |
| No exact equivalent exists | Open that subtopic's overview in the **selected** mode. State, for example, “No revision activity matches this page exactly. Choose a question below.” Show **Return to Comparing water potentials** linking to the originating Learn page; do not silently reset mode or topic. |
| Switch mode on RP3 | Remain in RP3; open the matched activity, or the RP3 overview within the selected mode with an explanation and return link. A practical linked from several topics is still the same maintained destination. |
| Enter an assigned page, question or simulation | Its URL opens that destination directly, including on a fresh device and with the existing guided setting on. Recommendations for prior knowledge are optional help, never pass gates. An unavailable or retired identifier shows a meaningful mapped destination and notice, not a silent home redirect. |
| Return or resume | A link back from help returns to the prior activity and its unsent input. Browser Back follows actual visits. Resume offers the last locally saved page without forcing it; a fresh session or unavailable storage remains usable. |

Use explicit mappings rather than trying to infer equivalence between every question and teaching paragraph. The mode, current object, page/activity and a safe return target should be represented in the shareable navigation state. Illustrative future routes may use existing hash routing; final syntax is an implementation decision subject to legacy-link tests, not a new public API in this documentation task.

### Seven journeys

1. **Novice:** home → Cells → osmosis Learn → first page → embedded question → next page or optional RP3 link.
2. **Returning student:** home offers “Continue: Osmosis, page 2”; contents and Back remain available. Local data cleared means the guide starts normally.
3. **Direct revision:** a teacher shares a targeted Revise link. The student attempts a question, opens a short hint or relevant Learn explanation, then returns to the same revision item.
4. **Direct Challenge:** the student opens the task without passing Learn. An optional short orientation explains any apparatus and vocabulary needed; it does not reveal the answer or gate entry.
5. **Missed practical:** Required practicals → RP3 → Learn provides the whole method, evidence and application sequence in section 4, with theory links as support.
6. **Attended practical:** RP3 → Revise opens fresh independent consolidation, with Hint and targeted teaching available immediately; it does not require repeating the Learn sequence.
7. **Full simulation:** RP7 → “Open full simulation” or the tools catalogue opens the full RP7 interface directly. An optional orientation explains operation without requiring a previous lesson.

### Consistent interface

Show course → topic or Required practicals → subtopic/practical → page; show Learn, Revise and Challenge together with selected state conveyed by text and semantics. On desktop, put contents beside the reading column; on mobile, make contents a labelled disclosure. Show previous/next around meaningful pages, one dominant action at the current decision, and a quiet contextual help link. Avoid nested cards for every paragraph.

Use semantic headings, labelled controls and feedback associated with its question; visible focus, keyboard and touch operation, readable contrast, no colour-only or hover-only instruction, and text/data alternatives for visual tasks. Where an image is the object of assessment, its accessible alternative must support an equivalent skill without disclosing the answer before an attempt. Test on a 320–390 px phone, at zoom, and with keyboard and a screen reader. Contextual vocabulary help is optional and must not reveal assessed answers.

## 3. Fully authored theory Learn page

**Proposed location:** AQA A-level Biology › Cells › Osmosis and water potential › Learn › **1 of 4: Comparing water potentials**.<br>
**Goal shown to student:** “Use water potential values to predict the net direction of water movement.”<br>
**Contents:** 1 Comparing water potentials · 2 Across membranes · 3 Plant tissue and mass · 4 Apply.<br>
**Previous:** subtopic overview. **Next:** Across membranes.

### Student-facing content

**Water potential tells us which way water tends to move**

Water potential, written ψ, is measured in kilopascals (kPa). At atmospheric pressure, pure water has a water potential of 0 kPa. Adding a solute lowers the water potential of a solution, making it more negative. **When both values are negative**, the value nearer zero is higher: −200 kPa is higher than −500 kPa.

Across a partially permeable membrane, water molecules move in both directions. When the water potentials differ, there is a **net** movement from the higher water potential to the lower water potential. This net movement is osmosis. No ATP is required.

**Visual specification:** adapt the existing “Comparing water potentials / net water movement” figure in the [A-level visual ledger](catchup-visual-coverage-alevel-steps.md). Its [source](../public/alevel/catchup-guided-figures.js) already shows a number line and a cell with bidirectional arrows; the labels distinguish the net direction. For this page, show two adjacent compartments separated by a labelled partially permeable membrane. Left: solution A, ψ = −200 kPa; right: solution B, ψ = −500 kPa. Small arrows point both ways; a clearly labelled larger arrow points A → B and says “net water movement”. Caption: “The arrows show direction, not measured flow rates.” A text alternative states the values and directions. It is a schematic, not measured data. Recheck the adapted figure alongside this question and at phone size before implementation.

**Worked example:** A is −200 kPa and B is −500 kPa. A is higher because it is less negative. Therefore water moves **net from A to B** across the membrane.

**Your turn.** Two compartments are separated by a partially permeable membrane. C is −700 kPa and D is −300 kPa. What is the net direction of water movement?

- A. C → D, because −700 is the larger number.
- B. D → C, because −300 kPa is the higher water potential.
- C. No net movement, because both values are negative.
- D. D → C, because water moves towards the higher water potential.

**Check** · **Hint**: “Which value is nearer zero? Water moves net from higher to lower water potential.”

**Feedback after an initial answer:**

- **A:** “Compare the signed values: −300 is higher than −700. The net movement is D → C.”
- **B:** “Yes. D has the higher water potential, so water moves net from D to C.”
- **C:** “A negative value does not stop osmosis. The values differ, so there is net movement from D to C.”
- **D:** “The direction is right, but the reason is reversed: water moves net from higher to lower water potential.”

Follow with one optional fresh check using −250 and −600 kPa; do not use the answer to that check as a claim of mastery. **Next: Across membranes**. “Review how to compare negative numbers” is optional contextual help.

### Desktop and mobile wireframes

These are layout sketches using the actual example text above. Brackets mark controls; they do not imply additional cards. Apply the shared standard to controls, route availability and help states; the sketches are not an alternative interface specification.

~~~text
DESKTOP, 1280 px
AQA A-level Biology > Cells > Osmosis and water potential
LEARN (selected)   REVISE   CHALLENGE

Comparing water potentials                              Contents
Page 1 of 4                                           1 Comparing water potentials
Use water potential values to predict net movement.    2 Across membranes
                                                      3 Plant tissue and mass
Water potential, ψ, is measured in kPa. …             4 Apply
At atmospheric pressure pure water is 0 kPa. …

[ A: −200 kPa  ⇄  membrane  ⇄  B: −500 kPa ]
           net water movement A → B

Worked example: A is higher … net A → B.

Your turn: C = −700 kPa, D = −300 kPa …
( ) C → D …   ( ) D → C because −300 is higher …
( ) no net movement …   ( ) D → C because higher …
[Check]  Hint
< Subtopic overview                         [Next: Across membranes]
~~~

~~~text
MOBILE, 360–390 px, feedback expanded
AQA Biology > Cells > Osmosis
LEARN (selected) | REVISE | CHALLENGE
Contents ▾     Page 1 of 4

Comparing water potentials
Use values to predict net movement.

Water potential, ψ, is measured in kPa.
At atmospheric pressure pure water is
0 kPa. Of two negative values, the one
nearer zero is higher.

[ A −200 | membrane | B −500 ]
 net water movement A → B

Your turn: C −700; D −300 kPa
( ) C → D, because −700 is larger
( ) D → C, because −300 is higher
( ) No net movement
(•) D → C, towards higher potential

[Check]  Hint ▾
Feedback
The direction is right, but the reason
is reversed: water moves net from higher
to lower water potential.
[Try a related question]
[Next: Across membranes]
~~~

The feedback and action follow the selected answer in reading and focus order. The contents disclosure and mode navigation remain operable without covering the question or requiring a horizontal scroll.

## 4. Complete short practical Learn sequence: RP3

**Proposed location:** AQA A-level Biology › Required practicals › **RP3: Finding the water potential of plant tissue** › Learn.<br>
**Purpose shown:** “Understand how a sucrose dilution series and changes in potato mass estimate tissue water potential.” A short note says: “This activity prepares you to interpret practical work. It does not replace doing practical work or award the Practical Endorsement.”<br>
**Theory link:** Cells › Osmosis and water potential.<br>
**Contents:** 1 Set up the investigation · 2 Interpret the measurements · 3 Apply to a different tissue. The phases are authoring purposes, not extra navigation tabs.

All numbers below are **invented teaching data**, not observed results. The short example contains five substantial questions; the number is not a template quota. Hint and targeted teaching are immediately available. Use the shared standard's optional Help for answer explanations and **Review answer** for written self-review. Do not display a duration until piloted.

### Page 1 of 3 — Set up the investigation

**What are we finding out?** A potato cylinder gains or loses water in sucrose solution. We can compare changes in mass across known sucrose concentrations to estimate a solution with the same water potential as the tissue.

At atmospheric pressure, pure water has ψ = 0 kPa. Sucrose lowers the solution's water potential. Water moves net from a higher water potential to a lower one across partially permeable membranes.

**Visual:** reuse the original [RP3 apparatus schematic](../public/assets/required-practicals/rp3-apparatus.svg), subject to a passage-by-passage review. Caption: “Illustrative setup: make known sucrose solutions, measure potato mass before and after soaking, then compare percentage changes.” Provide a text description and the actual stock and volumes below.

**Question 1 — Predict.** A potato sample initially has ψ = −600 kPa. The surrounding solution has ψ = −200 kPa. What is the initial net movement of water?

A. Into the potato.<br>
B. Out of the potato.<br>
C. No net movement.<br>
D. Sucrose moves into the potato by osmosis.

**Feedback:** A: “Yes. The solution has the higher water potential, so water enters the tissue by osmosis.” B: “−200 kPa is higher than −600 kPa; net water moves into the tissue.” C: “The potentials differ, so there is initially a net movement.” D: “Osmosis refers to water moving across a partially permeable membrane.” **Hint:** “Which value is closer to zero?”

**How the example is set up.** Make 10.0 cm³ of each solution using a 0.50 mol dm⁻³ sucrose stock and water. For 0.20 mol dm⁻³, use 4.0 cm³ stock and 6.0 cm³ water. Use comparable peeled potato cylinders, measure their initial masses, leave each in its solution for the same time and at the same temperature, gently blot the surface, then measure final mass. Use several cylinders at each concentration to estimate a mean.

**Question 2 — A method decision.** Why gently blot a cylinder before its final weighing?

A. To remove surface solution that would otherwise be included in the final mass.<br>
B. To remove the water inside the cells so the tissue stops changing.<br>
C. To make every cylinder begin with the same mass.<br>
D. To increase the sucrose concentration inside the cells.

**Feedback:** A: “Yes. Surface liquid is not the change in tissue mass we intend to measure; extra liquid could make the apparent mass too high.” B: “Gentle blotting removes surface liquid, not all intracellular water.” C: “Initial mass was measured before soaking; blotting does not make starting masses equal.” D: “Blotting removes liquid from the surface; it does not deliberately concentrate cell contents.” **Hint:** “What might the balance measure as well as the tissue?”

**Next:** Interpret the measurements.

### Page 2 of 3 — Interpret the measurements

**A worked comparison.** One cylinder in 0.20 mol dm⁻³ sucrose starts at 2.50 g and ends at 2.60 g.

Percentage change = (final mass − initial mass) ÷ initial mass × 100<br>
= (2.60 − 2.50) ÷ 2.50 × 100 = **+4.0%**.

Dividing by initial mass makes changes from different starting masses more comparable. The positive sign means an increase.

**Question 3 — Calculate.** Another cylinder starts at 2.40 g and ends at 2.26 g. Calculate the percentage change to one decimal place.

- **Correct:** −5.8%. “(2.26 − 2.40) ÷ 2.40 × 100 ≈ −5.8%. The negative sign records a decrease.”
- **If +5.8%:** “The size is close, but the final mass is lower. Keep the negative sign.”
- **If a different value:** “Subtract initial from final, divide by the **initial** mass and multiply by 100.” Allow a retry; the hint offers that method without filling in the numbers.

**Read the evidence.** The graph below is a set of invented means from separate cylinders. Its horizontal axis is sucrose concentration (mol dm⁻³), and its vertical axis is mean percentage change in mass. Show the points and a line between neighbouring points; include the table as a non-visual alternative.

| Sucrose / mol dm⁻³ | 0.00 | 0.10 | 0.20 | 0.30 | 0.40 | 0.50 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mean mass change / % | +13 | +9 | +4 | −1 | −6 | −10 |

**Question 4 — Interpret.** Estimate the sucrose concentration where mean mass change is zero. Assume a straight line between the neighbouring points.

**Correct:** approximately **0.28 mol dm⁻³**. “Zero is four-fifths of the way from +4% to −1%; move four-fifths of the way from 0.20 to 0.30.”<br>
**If 0.30:** “0.30 mol dm⁻³ is close, but its mean change is −1%, not zero. Interpolate between the two points around zero.”<br>
**Other answer:** “Find the neighbouring positive and negative changes. How far between them is zero?” Provide a fresh retry.

A zero mean mass change describes the **average change over the soaking period**. It is consistent with approximately balanced net water movement under the stated conditions; it does not show that every cylinder had zero change, that water molecules stopped, or that there was no net movement at every instant. The matching solution's water potential estimates the tissue's initial water potential, provided the tissue and solution have approached equilibrium and the procedure has not materially changed the solution concentration. Biological variation, incomplete equilibration and measurement uncertainty limit the estimate.

The existing guided catch-up [worked graph](student-facing-clarity/osmosis-model-1280.webp) rises when its horizontal axis moves from a more negative to a less negative **water potential**. The RP3 graph above falls when its horizontal axis moves toward a higher **sucrose concentration**. These are compatible: increasing sucrose lowers solution water potential under the stated conditions. Label the axes prominently and explain the relationship before asking students to move between representations; the screenshot is evidence of a previous review, not a current live-browser check.

**Concentration is not itself water potential.** Use a reference table for the same solute and temperature. For this teaching example, at 20 °C, 0.20 mol dm⁻³ sucrose has ψ ≈ −490 kPa and 0.30 mol dm⁻³ has ψ ≈ −735 kPa. Linear interpolation at 0.28 gives approximately **−686 kPa**, or about **−690 kPa** to suitable precision. The values are illustrative rounded estimates; real work should use an appropriate reference or calibration.

**Next:** Apply to a different tissue.

### Page 3 of 3 — Independent application

Show this page without the preceding worked answer or hint expanded. The student may return to the explanation, use Hint or open targeted teaching at any time; answer-explaining Help follows the shared standard. If an attempt status is shown, it must accurately distinguish support from an unaided initial response.

**Question 5 — New tissue, new evidence.** A student uses **sweet potato** rather than potato. The table gives invented mean percentage mass changes after the same soaking time.

| Sucrose / mol dm⁻³ | 0.10 | 0.30 |
| --- | ---: | ---: |
| Mean mass change / % | +6 | −2 |

Assume a straight line between the points. At 20 °C, use the following reference values: 0.20 mol dm⁻³ → −490 kPa; 0.30 mol dm⁻³ → −735 kPa.

1. Estimate the concentration at zero mean mass change.
2. Estimate the tissue water potential in kPa and explain what “zero change” indicates.

Provide a numeric field for each estimate and an optional short explanation. Let students attempt the question before opening support. Use the shared standard's **Check**, Hint and optional Help for the numeric responses, and **Review answer** for the written explanation.

**Model and feedback:** zero lies 6/8 of the way from +6 to −2, so concentration ≈ 0.10 + 0.75 × 0.20 = **0.25 mol dm⁻³**. This is halfway between the supplied reference concentrations, so ψ ≈ (−490 + −735) ÷ 2 = **−612.5 kPa**, about **−610 kPa**. A zero **mean** indicates no average change in tissue mass over the soaking period; it is consistent with approximately balanced net water movement under these conditions, while water molecules still move both ways. It does not establish that every individual sample was unchanged. This estimates tissue water potential subject to the assumptions above.

**Self-review criteria for the explanation:** identified the zero-change solution; linked the average result to approximately matching water potentials and balanced net water movement under the stated assumptions; did not say all water movement stops. “Not yet / partly / all three” is self-assessment, not an automated mark. If either number is wrong, offer a cue to locate zero or interpolate the supplied table; do not treat a single result as proof of a misconception.

**Next action:** “Try RP3 revision questions.” Secondary links: “Return to RP3 contents” and “Review osmosis.”

### RP3 desktop and mobile layouts

These layouts show the same authored activity at two stages; the contents and mode links lead to the one maintained RP3 destination.

~~~text
DESKTOP: PAGE 2, MEASUREMENT
AQA Biology > Required practicals > RP3 Water potential
LEARN (selected)    REVISE    CHALLENGE
RP3: Interpret the measurements                     Contents
Page 2 of 3                                         1 Setup
                                                    2 Interpret
Worked: 2.50 g to 2.60 g = +4.0%                  3 Apply
Divide by the starting mass.

Another cylinder starts at 2.40 g and ends at 2.26 g.
Percentage change: [         ] %    [Check]   Hint

Mean percentage change vs sucrose concentration
[Graph: +13, +9, +4, −1, −6, −10]
[Show data table]  Estimate the zero crossing: [     ] mol dm⁻³
< Set up the investigation                         [Apply to a different tissue]
~~~

~~~text
MOBILE: PAGE 1, FEEDBACK EXPANDED
AQA Biology > Required practicals > RP3
LEARN (selected) | REVISE | CHALLENGE
Contents ▾      Page 1 of 3

Set up the investigation
[Potato, solutions and balance diagram]
Gently blot before the final weighing.

Why blot the cylinder?
(•) Remove surface solution
( ) Remove water inside cells
( ) Make starting masses equal
( ) Increase sucrose in cells
[Check]   Hint ▾

Feedback
Yes. Surface liquid would add to the
final mass; it is not the change in
tissue mass we intend to measure.

[Next: Interpret the measurements]
~~~

### Corresponding Revise and Challenge examples

**Revise — independent consolidation, help on request.** A cylinder starts at 3.20 g and ends at 3.04 g. Calculate percentage change, then explain what the change suggests about the initial water potentials.<br>
**Answer:** (3.04 − 3.20) ÷ 3.20 × 100 = **−5.0%**. The tissue lost water overall, consistent with its initial water potential being higher than the solution's. **Hint after or before submission:** “Use the initial mass as denominator; relate the sign to net water movement.” A short linked Learn excerpt can be opened and closed without losing the attempt. If an attempt status is shown, it must not present a supported or corrected response as an unaided first success.

**Challenge — evaluate a comparison.** In an invented study, tissue A has mean changes +4% at 0.20 and −1% at 0.30 mol dm⁻³; tissue B has +1% and −4% at the same concentrations. Both were prepared and measured alike. Estimate each zero crossing. A student concludes, “Tissue A definitely has a lower water potential than tissue B, and the difference is statistically significant.” Evaluate the conclusion and identify one additional piece of evidence needed.

**Review points:** assuming straight lines, A crosses near **0.28** and B near **0.22 mol dm⁻³**. Under the same solute and temperature, the more concentrated matching solution has the more negative water potential, so A is *estimated* to be lower. Means alone do not establish statistical significance or reliability; ask for individual replicate results and variation and, if appropriate, a justified statistical comparison. Other limitations include equilibration and the number/independence of samples. This task supplies the method and the relevant relationship; choosing Challenge does not imply prior completion. The learner can use **Review answer** to compare the written response with criteria and a model, with support available under the shared standard.

## 5. RP7 simulation integration: an optional novice-view design

The current [full RP7 simulation](../public/alevel/chromatography/index.html) has leaf, solvent, pencil/ink, solvent level, spot loading, bung, paper position and speed controls, plus run, pause, remove, marking and measuring operations. It includes Core, Explore and Apply-type tasks, run evidence and locally saved state. Its apparatus depicts **paper chromatography**; the separately maintained photo activity depicts **TLC**. Both are valid methods but should be named and compared, not visually conflated.

The merged [RP7 pilot](../public/alevel/chromatography-pilot.js) currently offers route-specific teaching and questions with access to the existing full simulation; it does not supply a smaller guided simulation interface. Student and teacher feedback on this path is optional and does not gate further work. The detailed design below is a testable alternative if its extra interaction solves an observed learning problem, not a required next build or a claim about the current interface. Apply the shared standard if it is ever developed.

### Guided Learn view, using the same scientific model

| Moment | Initially visible / newly introduced | Decision and purpose |
| --- | --- | --- |
| Orientation | Labelled paper, pencil origin and pigment spot, shallow solvent and bung; one static representation, a short description and **Continue**. Default: one leaf, reference solvent, pencil, small spot, bung on, paper clear of the side. No leaf/solvent/ink/spot/lid/speed control panel. | “What must stay above the solvent?” Introduces the apparatus without making interface operation the task. |
| Predict and compare | Before revealing the result, ask: “If the solvent covers the origin, what happens to the pigment?” Choices include dissolving into the solvent pool, travelling further up the paper, and no change. Then expose **solvent level: below / above** and **Run comparison**. All other settings remain fixed and visible in a short setup summary. | A meaningful variable demonstrates why the origin must be above the solvent; a side-by-side textual result describes the simulated pool and paper. Specific feedback explains why the pigment washes into the solvent. |
| Observe separation | Return to the standard below-origin setup. Show **Start**, **Pause** and **Remove paper** only when relevant, with a clear status and accessible text description. Ask which pigments travelled different distances and what the model is evidence for. | Connects mobile solvent and differing retention/solubility to separation; colour alone is not the mechanism. Do not assert pigment identity from colour alone. |
| Measure and transfer | After a recorded run, introduce “mark the solvent front” and then a ruler with the origin, spot centre and front. Give a worked Rf, followed by a fresh independent diagram/data question with no measurement guide shown by default. | Explains why the front must be recorded and why both distances use the same origin. Give help after or on request and distinguish a guide-assisted answer. |
| Further exploration | Offer **Open full simulation** and a separate optional task comparing solvent or spot loading. Explain the newly available controls before asking for an investigation. | More controls are available because the question needs them; Challenge can remain demanding with only a few controls. |

The proposed guided view is a genuinely reduced task-specific interface, not just a preset applied to the whole panel. Use a text/table alternative for each visual observation; do not put the answer to an assessed identification in pre-answer alt text. Label modelled movement and numerical readings as simulated, and avoid implying model Rf values are universal.

### Direct full entry and saved state

Direct entry to the existing full simulation remains available without prior completion. The merged pilot's question responses are saved in the current tab, separately from the full simulation's saved runs; it does not transfer a guided run into the simulation. If a focused view is later justified, do not overwrite a full simulation's current-session settings or runs. One possible design would let a student explicitly copy a compatible completed guided run as a new labelled snapshot; an unfinished run would resume paused or restart without inventing results. Validate any such action against the shared standard and actual storage model before making it a requirement. If storage is unavailable, both paths must remain usable and report limits honestly. Opening a simulation does not count as an independent answer or completion of the practical.

For any future integration, review return to the RP7 context, preserve the existing full URL and current-session behaviour, and test first-time and current-session paths. Migration of older saved data is optional during development; if undertaken, test the migrated state. The optional focused-view and snapshot-transfer ideas remain unimplemented.

## 6. All-12 practical planning matrix

**How to read this matrix.** Each entry records the AQA required activity and its published apparatus and technique (AT) letters from [specification §7.2](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/practical-assessment). The listed written practical skills (PS) are a **selection relevant to the proposed tasks**, not an assertion that AQA assigns those PS codes exclusively to that practical: PS 1.1–1.2 problem solving/application; PS 2.1–2.4 design, presentation, uncertainty and variables; PS 3.1–3.3 graphs, processing and precision; PS 4.1 apparatus and techniques. The owner has confirmed that no practical booklet is to be used on the website. AQA v2.3 handbook student-sheet tasks are listed in section 6.3 for reference. Existing evidence links are in the [practical inventory](required-practicals/README.md); matching activities to objectives is our judgement, not a completeness certification.

### RP1 — Effect of a named variable on enzyme rate

- **AQA:** AT a, b, c, f, l; relevant written PS 1.2, 2.1, 2.4, 3.1–3.3, 4.1. **Prerequisites:** enzymes, variables, rate and reading time/graphs.
- **Objectives:** recognise reaction setup and endpoint; explain equilibration, controls and effect of changing temperature; transfer the endpoint logic to a different enzyme or variable.
- **Method and variants:** teach temperature with trypsin digesting cloudy casein in milk until a cross is visible. A fixed visual endpoint makes 1/time a comparative rate with units of inverse time; it is not automatically the true instantaneous rate. An amylase–starch/iodine endpoint or continuous product trace needs its own endpoint or gradient explanation.
- **Existing:** [RP1 activity](https://narajos.com/alevel/#practical-1) has a simulated clearing sequence and reciprocal-time calculation; topic items in [enzyme factors](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L767) include amylase equilibration, iodine interval, pH control and initial gradient. They vary in method and must not be grouped as identical.
- **Proposal:** Learn recognises apparatus → predicts effect of mixing before equilibration → reads endpoint → explains 1/time. Revise uses new endpoint readings and controls. Challenge compares a continuous initial-rate graph with endpoint timing. **Independent check:** supplied new pH/endpoint dataset with equal starting conditions. **Format/work:** reuse apparatus and graph; adapt feedback to name endpoint assumptions and uncertainty; write only missing transfer item.

### RP2 — Stained root-tip squash and mitotic index

- **AQA:** AT d, e, f; relevant PS 1.2, 2.1–2.3, 3.2, 4.1. **Prerequisites:** cell cycle, chromosome appearance, microscope focusing and proportions.
- **Objectives:** recognise specimen, preparation and stages in a real field; explain stain, squash and sampling; calculate mitotic index and actual cell size from valid magnification; transfer the index and boundary rule to a different field or organism. AQA [§3.2.2](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/cells) explicitly includes apparent size and actual size.
- **Method and variants:** onion root meristem, acid softening, rinse, toluidine blue stain and squash; other stains or garlic roots are valid when their preparation is stated. Real magnification or size measurements require a verified scale or calibrated graticule.
- **Existing:** [RP2 observation activity](../public/alevel/practical-observations.js#L129) has two credited onion micrographs, a preparation schematic, a worked field, stage selection, an index and sampling feedback. The merged [RP2 pilot](../public/alevel/mitosis-pilot.js) reuses Field A and adds preparation, counting, index and sampling questions across the three routes. [Topic questions](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1036) address stain, sample choice, preparation and index; the existing [microscopy questions](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L983) and [magnification generator](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L5158) provide related size calculations. The RP2 images are not calibrated. See detailed pilot map below.
- **Proposal:** Learn: purpose and preparation → recognise condensed chromosomes in the worked field → supported count → independent second-field or fresh-field count. Revise: index from a new table and bias in chosen fields. Challenge: compare sampling plans and, with explicit assumptions, infer fraction of a stable asynchronous cell cycle. **Independent check:** different field or a non-visual equivalent containing classifiable and unclear cells. **Format/work:** reuse photographs and attribution; review whether crops and descriptions support each task without answer leakage; adapt causal preparation and accessible alternative.

### RP3 — Dilution series and plant-tissue water potential

- **AQA:** AT c, h, j, l; relevant PS 1.2, 2.1–2.4, 3.1–3.3, 4.1. **Prerequisites:** osmosis and signed water potentials, concentrations and percentage change.
- **Objectives:** recognise dilution, soaking, blotting, balance and graph; explain comparable conditions and zero change; transfer the interpretation to a different tissue or graph.
- **Method and variants:** equal potato cylinders in known sucrose solutions, initial/final mass and mean percentage change; a different tissue or solute is possible with a matching reference table. A zero-change concentration is **not** itself a value in kPa.
- **Existing:** [RP3 activity](../public/alevel/practical-methods.js#L178) includes 0.50 mol dm⁻³ stock, simulated mass data, graph, an independent zero-crossing question and optional approximate conversion. The merged [osmosis/RP3 pilot](../public/alevel/osmosis-pilot.js) adds signed-potential teaching, percentage-change practice and interpretation of simulated means. [Osmosis topic items](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1096) include signs, graph and blotting. See sections 4 and 6.1.
- **Proposal:** use the authored Learn sequence above; Revise a fresh mass calculation and method explanation; Challenge compare tissue datasets and uncertainty. **Independent check:** sweet-potato dataset in section 4. **Format/work:** reuse and adapt apparatus, graph and feedback; add explicit reference-table conversion and assumptions, plus a genuinely new changed-context check.

### RP4 — Effect of a named variable on membrane permeability

- **AQA:** AT a, b, c, j, l; relevant PS 1.2, 2.1–2.4, 3.1–3.3, 4.1. **Prerequisites:** membranes, vacuoles, pigment and absorbance.
- **Objectives:** recognise beetroot pigment release and colorimetry; explain rinsing, equal dimensions, time and calibration; transfer the reasoning to a different independent variable or method.
- **Method and variants:** teach **temperature** with rinsed beetroot pieces and a water-based colorimeter method first. **Ethanol concentration** is a different investigation: keep temperature controlled, name the solvent and review blanks and exposure conditions for that method. The available AQA v2.2 handbook exemplar uses alcohol concentration and visual colour standards, not the site's temperature/colorimeter example. Pigment crosses both tonoplast and cell-surface membrane.
- **Existing:** [RP4 activity](../public/alevel/practical-methods.js#L219) depicts the pigment path, water-bath choices and volume comparisons; [membrane questions](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1059) include temperature and a separate ethanol explanation.
- **Proposal:** Learn traces intact vs damaged membranes → predicts what poor rinsing adds → interprets absorbance. Revise uses a new temperature dataset and controlled variables. Challenge compares temperature and alcohol designs without changing both simultaneously. **Independent check:** explain why unwashed cut cells make later leakage harder to attribute to treatment. **Format/work:** reuse schematic; adapt causal feedback and name each method; review optical assumptions.
- **RP4 Revise implementation:** Four bounded tasks retrieve the pigment path, controlled temperature comparison and absorbance interpretation, then transfer the method to ethanol. The existing practical remains available; targeted Reteach returns to the response. Responses use tab-local session storage.


### RP5 — Dissection of a gas-exchange or mass-transport system

- **AQA:** AT e, h, j; relevant PS 1.2, 2.1, 4.1. **Prerequisites:** heart or lung structure and structure–function reasoning; safe teacher-supervised practice.
- **Objectives:** recognise an actual specimen and orientation; explain a visible feature in relation to function; transfer recognition to another view or organ.
- **Method and variants:** teach an opened lamb left ventricle first; other valid organs or plant transport structures should be clearly named. Online observation is not dissection competence.
- **Existing:** [RP5 activity](../public/alevel/practical-observations.js#L174) uses a credited heart photograph and wall/chordae comparison; [dissection questions](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1429) cover safety, drawings and heart/lung structures. Biological Drawing is linked. The photograph has no measurement scale.
- **Proposal:** Learn orient the specimen → compare wall and chordae → relate muscle thickness to pumping pressure. Revise identification and biological drawing conventions. Challenge evaluate what a photograph cannot show about direction of blood flow. **Independent check:** labelled or described unfamiliar heart view with orientation supplied. **Format/work:** reuse photo; add a second clear view or vetted short demonstration only if the existing image cannot support orientation; no new simulation assumed.

### RP6 — Antimicrobial substances and microbial growth

- **AQA:** AT c, i; relevant PS 1.2, 2.1–2.4, 3.2–3.3, 4.1. **Prerequisites:** microbial growth, aseptic technique, controls and circle diameter.
- **Objectives:** recognise lawn, disc and inhibition zone; explain sterile handling and a solvent control; transfer zone interpretation while considering diffusion and concentration.
- **Method and variants:** an aseptic agar lawn with antimicrobial-soaked discs; alternatives include broth methods but their endpoints differ. Follow current centre risk assessments and guidance for culture conditions.
- **Existing:** [RP6 activity](../public/alevel/practical-observations.js#L273) combines an authentic uncalibrated plate photograph with a separately scaled zone schematic; [aseptic questions](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1948) cover controls, technique and area.
- **Proposal:** Learn recognise the photo → explain contamination control → measure total diameter on the scaled schematic. Revise uses a different plate/table and area. Challenge assesses whether a larger zone establishes clinical effectiveness when diffusion differs. **Independent check:** choose and justify a solvent-only control. **Format/work:** reuse photo and scaled graphic; keep observed photo distinct from schematic data and make limitations explicit.

### RP7 — Chromatography of leaf pigments

- **AQA:** AT b, c, g; relevant PS 1.2, 2.1–2.4, 3.2–3.3, 4.1. **Prerequisites:** mixtures, solvents, ratios and reading distances.
- **Objectives:** recognise origin, solvent front and spots; explain setup and separation; transfer Rf and identification limits to new samples or a TLC plate.
- **Method and variants:** teach paper chromatography with leaf pigment and a pencil origin above solvent; the site's real TLC photograph uses a different stationary phase. Matching standards under the same conditions supports but does not prove identity.
- **Existing:** [full paper simulation](../public/alevel/chromatography/index.html), [TLC photo activity](../public/alevel/practical-chromatography.js), merged [RP7 pilot](../public/alevel/chromatography-pilot.js) and [topic questions](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L2230). The photo's image-unit ratios cancel and do not constitute a physical scale. See pilot map and section 5.
- **Proposal:** Learn orient apparatus → predict and observe solvent-level consequence → calculate a worked Rf → independently interpret a changed chromatogram. Revise new Rf and matched-reference questions. Challenge assess overlap and different solvent or stationary phase. **Independent check:** new spot/front distances and a conditional identification. **Format/work:** review the merged task-and-full-simulation link before deciding whether the optional reduced model view is necessary; reuse the TLC image separately with its licence and evidence limits.

### RP8 — A named factor and dehydrogenase activity in chloroplast extracts

- **AQA:** AT a, b, c; relevant PS 1.2, 2.1–2.4, 3.1–3.3, 4.1. **Prerequisites:** light-dependent electron transfer, DCPIP and absorbance.
- **Objectives:** recognise extract, dye and light/dark controls; explain what dye reduction indicates; transfer a rate calculation to a different light or temperature comparison.
- **Method and variants:** named example varies **light intensity** in chloroplast extract with DCPIP. Blue oxidised dye becomes colourless when reduced; remaining chlorophyll can appear green. Record the blank/matrix and the relevant absorbance range. The accessible AQA v2.2 handbook exemplar instead compares ammonium hydroxide treatments using a timed colour endpoint. A different factor or endpoint changes the control and interpretation plan.
- **Existing:** [RP8 model](../public/alevel/practical-mechanisms.js) shows deterministic illustrative absorbance and controls; [topic items](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L2250) ask about light, dark and cold isotonic buffer. [Source notes](required-practicals-mechanisms.md) describe assumptions.
- **Proposal:** Learn compare light/dark and extract-free tubes → read changing absorbance → calculate change per minute. Revise interpret a fresh graph and controlled variable. Challenge assess whether the evidence establishes carbon fixation (it does not). **Independent check:** explain a new control pattern. **Format/work:** reuse model and apparatus; retain simulated label and adapt feedback about blank, endpoint and electron transfer.

### RP9 — A named variable and respiration of single-celled organisms

- **AQA:** AT a, b, c, i; relevant PS 1.2, 2.1–2.4, 3.1–3.3, 4.1. **Prerequisites:** respiration, redox indicators, gas volumes and controlled temperature.
- **Objectives:** recognise yeast/dye and gas apparatus; explain what each observation indicates and its limitations; transfer to a new control or measurement.
- **Method and variants:** teach yeast plus methylene blue across temperature as a common-dye-endpoint comparison. A respirometer with an appropriate CO₂ absorber can estimate oxygen uptake under stated conditions; gas-production setups and indicator endpoints are not interchangeable direct measurements of total respiration.
- **Existing:** [RP9 short activity](../public/alevel/practical-mechanisms.js), [full respiration simulation](../public/alevel/respiration/index.html) and [topic questions](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L2347) include dye endpoint, gas calculations and controls. The full model is already integrated and locally saves runs. [Model notes](required-practicals-mechanisms.md) name its assumptions.
- **Proposal:** Learn predict dye observation → explain live/heat-killed control → interpret endpoint; show respirometer as a named alternative. Revise uses different yeast data or a control. Challenge compares what dye, oxygen uptake and CO₂ output can support. **Independent check:** interpret a new endpoint with unequal observation intervals. **Format/work:** reuse models; adapt labels and method-specific limitations, avoiding a third simulation.

### RP10 — Environmental variable and animal movement

- **AQA:** AT h; relevant PS 1.2, 2.1–2.4, 3.2, 4.1. **Prerequisites:** response to stimuli, taxis versus kinesis, ethical animal handling.
- **Objectives:** recognise a choice chamber and movement evidence; explain controls for humidity or light; transfer from counts alone to movement paths.
- **Method and variants:** compare humidity in a choice chamber while holding light and temperature comparable; a light comparison or maze is a different named setup.
- **Existing:** [RP10 activity](../public/alevel/practical-simulations.js) models tracks and equal conditions; [response questions](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L2551) cover counts, confounding heat and movement types. [Model notes](required-practicals-simulations.md) disclose the rules.
- **Proposal:** Learn observe position and tracks → explain why equal conditions matter → distinguish speed change from directional movement. Revise analyse fresh count data. Challenge evaluate whether counts alone distinguish taxis and kinesis. **Independent check:** interpret a supplied changed-light track description. **Format/work:** reuse model with text-equivalent paths; retain ethical and illustrative labels.

### RP11 — Glucose dilution, colorimetry and calibration

- **AQA:** AT b, c, f; relevant PS 1.2, 2.1–2.4, 3.1–3.3, 4.1. **Prerequisites:** dilution, reducing sugars, blanking, axes and interpolation.
- **Objectives:** recognise standards, treated unknown and colorimeter; explain consistent heating, blank and optical measurement; transfer calibration to a diluted unknown or a different named assay.
- **Method and variants:** first teach the site's **quantitative Benedict's clear-supernatant, 680 nm** example: glucose reduces blue copper(II), so under its stated conditions more glucose leaves less blue copper(II) and lower absorbance. The site's qualitative Benedict's suspension example has the opposite modelled trend. A different assay, wavelength or measured material can behave differently: there is **no universal direction for glucose versus absorbance**.
- **Existing:** [RP11 activity](../public/alevel/practical-methods.js#L262), [full simulation](../public/alevel/glucose-calibration/index.html), [topic items](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L2850) and [assay/model notes](required-practicals-glucose.md). The full simulation is integrated and has separate local state. Its documented handbook worked-example discrepancy needs a fresh source/version check.
- **Proposal:** Learn connect chemical reaction → what is measured → named trend → interpolate. Revise use a new in-range reading and undo dilution. Challenge compare two explicitly described assays and range/blank limitations. **Independent check:** explain trend given the colour of the measured species, not an assumed universal rule. **Format/work:** reuse full model and calibration graph; adapt careful assay labels, blank consistency and variant explanation. Review the methods panel's single-cause explanation of qualitative-curve levelling against the model notes before reuse.

### RP12 — Environmental factor and species distribution

- **AQA:** AT a, b, h, k, l; relevant PS 1.1–1.2, 2.1–2.4, 3.1–3.3, 4.1. **Prerequisites:** population, distribution, sampling, correlation and ethical fieldwork.
- **Objectives:** recognise quadrat, transect and environmental measure; explain sampling and bias; transfer between a random population estimate and a systematic gradient investigation.
- **Method and variants:** named example uses quadrats and soil moisture for a plant species; random quadrats estimate a population across a defined area, while a systematic transect addresses a gradient. Choice depends on the question.
- **Existing:** [RP12 field model](../public/alevel/practical-simulations.js) uses a fixed illustrative population and random, transect or chosen sampling; fieldwork questions are in the course's [fieldwork concept](../public/alevel/index.html). The model has a known census, unlike a normal field investigation.
- **Proposal:** Learn choose a question and sampling plan → compare a sample with the model census → interpret association. Revise analyse a new count/abiotic dataset. Challenge evaluate bias, uncertainty and why correlation alone does not establish causation. **Independent check:** choose random quadrats or a transect for a newly stated objective and justify it. **Format/work:** reuse illustrative model, add accessible tabular data and keep the model's known census explicit.

### 6.1 Detailed pilot item map

**Audit method.** The course item locations below refer to the authored objects in [A-level course data](../public/alevel/index.html); line numbers identify the reviewed revision, not permanent question IDs. The practical activity objects are in their linked modules. We inspected the listed stems, formats, intended answers and available feedback/hints at source level, with the named micrograph and TLC assets visually inspected. The groups below are convenient *audit families* only: where scaffolding or demand differs it is stated separately. Generated question templates, every randomised variant and every UI state have not all been individually exercised; they require review during implementation. A shared question map should eventually store objective, prerequisite, practical/topic, source and stable item identifier, format, current support/feedback, destination, and reuse/adapt/replace/new decision.

| Inspected pilot item(s) | Objective, present support and recommended destination |
| --- | --- |
| **Theory osmosis**, [lines 1098–1101](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1098): moving substance, simple direction, formal definition, pure water at atmospheric pressure | Four distinct MCQs move from retrieval to terminology. Reuse the water/definition items for Learn and one fresh retrieval in Revise; adapt “free water” wording to avoid treating it as a substitute for a water-potential comparison in pressurised cells. |
| [Line 1102](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1102), paired X/Y direction and reason; [1114–1115](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1114), separate direction/reason | These test essentially the same −300/−500 comparison, but the first is two-stage and the latter two are separate MCQs. Use one supported Learn example and retain a different-value item for later retrieval; do not repeat the same numeric pair in every mode. |
| [1103](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1103), red blood cell in pure water; [1112](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1112), equal potentials; [1116](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1116), plant cell in a different solution | Related membrane ideas but different biological consequences: retain as separate Revise applications, with explicit initial conditions and no-net versus no-movement distinction. Plant-cell response depends on its wall and turgor. |
| [1108](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1108) cloze; [1109](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1109) compare two potato explanations; [1111](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1111) select an erroneous word | All rehearse direction and causal language, but provide different levels of answer recognition. Adapt one as a worked/guided explanation and keep another for Revise; do not count selecting a word as an independent written explanation. |
| **RP3 topic**, [1104–1105](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1104): graph crossing and carrot interpolation; [1110](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1110): read a plotted kPa value; [1113](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1113): select a graph | These share graph reading, but concentration and kPa are different quantities. Keep a concentration crossing, a separately labelled water-potential axis and a graph-shape question distinct. The existing carrot item has +4/−4 at 0.20/0.30; do not present the proposed sweet-potato item as a wholly new *principle*, only a changed dataset and application. |
| **Guided osmosis family**, [teaching data](../public/alevel/teaching-data.js#L11): worked −400 kPa intercept; supported −700/−300 direction; independent prompt giving the −500 kPa intercept; equal-potential choice; written mass-gain explanation | Preserve the worked model and separate guided, choice and self-reviewed writing purposes. Replace or repurpose the copyable −500 kPa prompt if the goal is independent graph reading: give fresh evidence and do not supply the requested intercept in its accessible description. The answer-revealing description of the separate question at course line 3692 also needs correction or an equivalent non-visual task. |
| [1107](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1107) percentage-change reason; [1117](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1117) failure to blot; [1118](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1118) extra concentrations near zero; [1119](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1119) repeats | Distinct method decisions. Reuse/adapt percentage and blotting for Learn causal feedback; retain increased resolution and repeats for independent Revise/evaluation. These are not interchangeable versions of one item. |
| **RP3 practical**, [mass and graph activity](../public/alevel/practical-methods.js#L178): 2.40 g → 2.26 g, mean curve with +4/−1 and zero ≈0.28, optional Ψ ≈ −CRT conversion | Worked +4%, supported numeric −5.8%, then independent zero reading; graph data are explicitly simulated. Reuse the mass/curve and their feedback. Adapt the graph lesson to make the separate concentration-to-kPa lookup and equilibrium assumptions prominent. A different tissue and table in section 4 gives the later check. |
| **RP2 topic**, [1038–1042](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1038): meristem warm-up, index generator, 30/150, method-reason match and method ordering; [1051](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1051): 50/200 | Same practical, but retrieval, calculation, causal matching and ordering differ. Use one index number variant as worked practice; use reasons for acid, stain and squashing in Learn. Move or omit step ordering unless sequence changes interpretation; it should not dominate. Generator internals require separate variant review. |
| [1043](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1043), invalid single area; [1047](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1047), compare explanations of multiple fields; [1054–1056](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1054), no stain, whole-root sampling and choosing the clearest field | These are causal or sampling items, not duplicate calculations. Reuse stain and sampling feedback; adapt wording that assumes the direction of bias to say it *may* bias the estimate where the selected field is not known to contain more dividing cells. Use new field selection for transfer. |
| [1044](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1044) temperature variables; [1045, 1052](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1045) estimate mitosis time; [1049, 1053](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1049) estimate interphase time; [1050](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1050) denominator; [1048](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L1048) written method | Group by underlying index only, but keep variables, denominator, time inference and written explanation separate. Time calculations need the stated stable, asynchronously dividing, representative-population assumptions; reserve deeper inference for Challenge or suitable Revise. The written item uses a model/mark-point list, not automated prose marking. |
| **RP2 practical**, [Field A and Field B](../public/alevel/practical-observations.js#L138): worked 1/3; Field B stage choice and 2/7 ≈ 0.29, plus field-selection stretch | The first is explicitly worked; Field B's stage and index are marked independent by the activity. Reuse with field rules and existing feedback, but check image clarity, uncertain cells, boundary choices and the equivalent non-visual task. Crops are practice examples, not representative population estimates. |
| **RP7 topic**, [2232–2239](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L2232): purpose MCQ, ordered method, spot C/B/A/D Rf calculations, Rf generator and step/reason match | The four spot questions use the same diagram but two alternate families; preserve one worked and a differently evidenced independent measurement rather than repeating four near-identical clicks. The method-reason match is more useful in Learn than order alone. Review generated variants separately. |
| [2240–2244](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L2240): separation reason, identify wrong material, variables, compare identification explanations, separation MCQ; [2245–2247](https://github.com/mnarajos/Narajos-site/blob/b71bc142e25a02fb417eae3fd61b5363a6c14d7b/public/alevel/index.html#L2245): submerged origin twice and pencil | Use separation and method consequences in Learn, variables/identification in Revise. The two submerged-origin MCQs test almost the same effect with similar feedback: keep one, or deliberately reuse later with a changed context and reduced support. Matched references support identification; they do not prove it. |
| **RP7 practical**, [TLC photo task](../public/alevel/practical-chromatography.js#L101): worked 24/40 = 0.60; supported high spot 560/760 ≈0.74; independent low spot ≈0.57; comparison and reference-condition stretch | Keep worked, supported and independent distinctions. The photograph is authentic, image units are used as a ratio, and the task describes visible separation rather than measuring absolute amounts. Reuse as Revise after checking image legibility and alt-text assessment equivalence; do not describe it as the paper-model run. |
| **RP7 full simulation**, [l1–l7](../public/alevel/chromatography/index.html#L734): worked method, prediction, close-up mechanism, prompt marking, distance, supported Rf, Rf without guides | l1 is information; l2 is prediction plus reason; l3–l4 are MCQs; l5–l7 are numeric with different run/guide dependencies. Adapt l1–l4 and a focused l5–l7 sequence to Learn; keep no-guide status honest and retain original run evidence. |
| [l8–l11](../public/alevel/chromatography/index.html#L771): shorter run, overlap, candidate identity and written explanation | l8 is a model-specific prediction, l9–l10 are interpretation MCQs and l11 is written self-review. Use shorter-run and overlap for Revise; use matched-reference limits and an explanation in Revise/Challenge. Preserve the stated model assumptions. |
| [e1–e6](../public/alevel/chromatography/index.html#L795): submerged origin, ink, no bung, spot loading, reliable Rf and written method explanation | e1–e3 predict and observe specific mistakes; e4 is an MCQ, e5 multi-select, e6 written self-review. Use e1 in the focused Learn view; use others selectively in Revise, avoiding repeated identical pencil/origin tasks across the topic bank and simulator. |
| [k1–k6](../public/alevel/chromatography/index.html#L831): run length, solvent, shade leaves, beet pigment, spot centre and Rf differences | Paired-comparison items; k5 is numeric and k6 is written, so they are not equivalent. Use selected comparisons in Revise or Challenge; label assumptions and avoid treating simulated spot intensity as measured quantity. |
| [a1–a7](../public/alevel/chromatography/index.html#L864): TLC Rf, changed order, flawed setup, unfamiliar chromatogram, stationary spot, autumn leaf and conclusion evaluation | These are the existing independent Apply family. Retain useful unfamiliar contexts across Revise and Challenge according to demand, not automatically in Challenge. a1/a4 are no-guide numerical items; a7 is written evaluation. Confirm each standalone entry includes enough operating orientation. |

**Newly merged pilot items, inspected individually at 1465e3f.** Identifiers below are the actual task IDs in each linked module. Each row groups an immediate instructional purpose, not a claim that the prompts, support or feedback are interchangeable. Objective answers get a specific correct response and a retry cue; written answers provide criteria and an authored model for self-review. All use the shared Hint/Help controls.

| Items inspected | What they assess, and next action |
| --- | --- |
| [RP3 `learn-water` and `learn-results`](../public/alevel/osmosis-pilot.js) | A worked −300/−600 comparison precedes a different −900/−600 direction MCQ; the mass-loss explanation is written and self-reviewed against water-potential, membrane and mass criteria. Reuse as guided teaching, and review a fresh explanation before judging transfer. |
| RP3 `revise-mass` and `revise-apply` | Two numeric percentage-change questions use 2.50→2.60 g and 2.40→2.26 g, with feedback on the initial denominator and sign. Grouped because both retrieve the same calculation, though gain and loss exercise different signs; avoid repeating these exact values in new work. |
| RP3 `challenge-loss`, `challenge-interpret` and `challenge-explain` | A choice identifies a negative change, a numeric task estimates the zero-mean concentration, and a written task evaluates water-potential inference and a limitation. These form an interpretation progression, not three equivalent questions. Review whether reading a graph and ordinary zero-crossing application also need an appropriate Learn/Revise opportunity. |
| [RP2 `learn-squash` and `learn-count`](../public/alevel/mitosis-pilot.js) | Preparation MCQ follows a worked explanation; the written denominator explanation follows a stated Field A count. Both are supported checks. Retain the causal explanation and self-review criteria; add or map a new image/equivalent task if an independent observation objective remains unmet. |
| RP2 `revise-index` and `revise-apply` | Numeric calculations use 12/80 and 14/70; feedback states the decimal proportion. They practise the same index calculation with different counts, rather than sampling or image recognition. Add a distinct method/observation application only if mapping shows a gap. |
| RP2 `challenge-sample` and `challenge-evaluate` | A field-selection MCQ and written comparison address sampling and inference with different response formats. Keep their hints and self-review criteria; check that the chosen assumptions and uncertainty are understood without implying statistical certainty from two results. |
| [RP7 `learn-setup` and `learn-rf`](../public/alevel/chromatography-pilot.js) | A supported setup MCQ repeats the explicit worked teaching and TLC diagram; the numeric 15/50 Rf follows a 20/80 worked example. Reuse for learning, not as independent evidence; compare the numerical item with the retained photo activity to avoid unnecessary repetition. |
| RP7 `revise-rf` and `revise-apply` | Numeric 36/60 and 28/70 Rf tasks test the same ratio in two illustrative chromatograms. Feedback identifies numerator, origin and unitless ratio; reuse selectively and complement with a different interpretation or method decision. |
| RP7 `challenge-compare` and `challenge-evaluate` | The first compares 24/80 with 56/80 and infers relative retention; the second reviews similar green spots and matched conditions without claiming proof of identity. They have different reasoning demands and formats. Retain the written model and scientific qualification; review the link to authentic evidence and full-simulation orientation. |

**Items proposed in #122:** the osmosis theory `learn-compare`, `learn-movement`, `learn-cells` and `learn-apply` tasks teach signed values, net movement, cell consequences and an equal-potential transfer; its two Revise tasks retrieve direction and explain mass gain, while Challenge combines solute and pressure potentials. RP3 `learn-method` explains and checks blotting, `learn-graph` reads a new simulated graph and `learn-transfer` uses a different tissue and calibration; RP2 `learn-apply` uses a described field and `learn-size` / `revise-size` use explicitly sized printed images; RP7 `learn-apply` tests the limits of matched Rf evidence. These are distinct by objective and support, not substitute evidence of hands-on skills. The RP2 described field still needs a separate fresh-micrograph recognition check. Compare future items with these proposed tasks as well as the merged items above.

The existing question data also contains generated items and other linked skills, flashcards, paper questions and simulations. Before authoring a substantial bank, enumerate their actual generated variants and compare them with relevant AQA assessment materials. Shared concepts should recur with a different purpose—retrieval, reduced scaffolding or changed context—not as the same item in four places.

### 6.2 Mapping existing routes to the proposed structure

| Current material | Proposed role |
| --- | --- |
| Catch-up concepts, passage-adjacent diagrams, guided knowledge and worked stages | Adapt into sequenced Learn pages where they actually teach the objective. Keep theory and practical purpose distinct. |
| Topic questions, hints, feedback, retries, flashcards and spaced review | Map to Learn when teaching a new idea with support; Revise for independent retrieval and ordinary exam application; Challenge only where the reasoning demand warrants it. |
| Required-practical activities and standalone independent practice | Organise under the relevant practical and immediate purpose. Independence is an activity property in every mode, not a synonym for Challenge. |
| Core / Explore / Apply / Stretch inside simulations | Preserve useful method instruction, exploration and independent evidence; map tasks into the three main purposes without requiring users to learn two competing navigation systems. Keep full simulation direct entry. |
| Exam Skills, quick/mixed questions and paper routes | Retain as course shortcuts and paper-based routes; contextual links may lead to the same underlying maintained questions. |

### 6.3 Available AQA handbook student-sheet tasks

The [official Biology handbook v2.3](https://cdn.sanity.io/files/p28bar15/green/2563b719d41442e27a14abbb2ae5360b85ca38c9.pdf) includes the following student-sheet activities; page numbers below are the handbook's printed pages. These are available prompts and practical instructions, **not** a reviewed bank of exam questions. They were inspected at task-family level; the pilot pages were also checked against the item map above. Respect AQA's terms before reproducing any text or images.

| RP and handbook pages | Available student task and proposed use |
| --- | --- |
| 1, p. 71 | Time trypsin–milk clearing at temperatures, repeat, tabulate and graph processed results. Adapt its endpoint and equilibration purpose into Learn; use a different dataset for Revise. |
| 2, pp. 76–77 | Prepare a stained squash, observe several fields and calculate an index. Adapt the purpose and sampling into Learn; the handbook task does not itself supply the Narajos Field B question. |
| 3, pp. 82–83 | Complete dilution volumes, weigh before and after, calculate percentage change and use a graph to find a matching sucrose concentration. Reuse the learning demand, but teach the separate concentration-to-water-potential conversion explicitly. |
| 4, pp. 89–90 | Prepare colour standards and investigate **alcohol concentration**, comparing pigment colour visually. Keep this as a named alternative to the site's temperature/colorimeter example; do not merge their independent variables. |
| 5, pp. 96–97 | Identify heart structures and explain why ventricular or atrial wall thickness differs. Adapt the causal structure–function questions for an annotated specimen photograph. |
| 6, pp. 103–108 | Compare antimicrobial discs and zones; the separate broth/serial-dilution extension asks for colony counts and population density. Keep plate-zone interpretation and dilution arithmetic as distinct families. |
| 7, pp. 117–118 | Run two leaf samples on paper and calculate each pigment's Rf from origin-to-centre and origin-to-front distances. Use a new changed-context task after a worked example; distinguish it from the site's TLC photograph. |
| 8, pp. 123–124 | Compare DCPIP colour-endpoint times with and without ammonium hydroxide and record controls. Treat as an alternative factor and endpoint to the site's light-intensity absorbance model. |
| 9, p. 130 | Time loss of methylene-blue colour in yeast/glucose at named temperatures, with repeats. Adapt endpoint and controlled-condition reasoning; keep the respirometer alternative distinct. |
| 10, pp. 135–139 | Compare choice-chamber light/humidity counts and an optional maze turn-alternation activity. Retain the different purposes; apply the v2.3 statistics guidance and current specification when reviewing the sheet's test instructions. |
| 11, pp. 145–146 | Complete a glucose dilution table, use a treated zero standard as blank, plot a calibration and read unknowns. Contrast that named blank with the site's water-reference example; do not assume an assay's trend without the chemistry and measured material. |
| 12, p. 151 | Use random coordinates and point quadrats to estimate dandelion cover in treated and untreated lawns. Use as a comparison of sampling objectives and limitations, not as proof that herbicide alone caused a difference. |

### 6.4 Content-only pilot drafts for teacher review

These are proposed question, explanation and feedback content—not new controls, help/reveal rules or progress behaviour. Placement and interaction must follow the merged shared standard. All data below are illustrative, not experimental observations. Before reuse, compare the drafts with the merged pilot items above, relevant assessment materials and existing generated variants to avoid duplication.

**RP2: actual size from a stated image magnification.** [AQA §3.2.2](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/cells) explicitly asks students to determine actual root-tip cell size as well as identify stages and calculate a mitotic index. The site already has general microscopy and graticule calculations; adapt those where possible rather than create a parallel question bank.

> On a printed micrograph, an onion root-tip cell measures 24.0 mm from end to end. The magnification of the image **at this print size** is ×400. Calculate the cell's actual length in micrometres (µm).

**Model:** actual size = image size ÷ magnification = 24.0 ÷ 400 = 0.060 mm = **60 µm**. **Feedback:** “0.060 mm is correct if the unit is millimetres; multiply by 1,000 to give micrometres. Multiplying by 400 would enlarge the image size rather than recover the actual size.” The magnification applies only at the stated physical print size. Do not attach ×400 to the existing responsive onion images: their available crops have no verified physical scale. A future onscreen measurement needs a calibrated scale bar or other verified calibration.

**RP2: counting with uncertainty.** In a hypothetical set of preselected fields from the same meristem region, a student classifies **8 cells in mitosis** and **52 in interphase**. Six further cells cannot be classified clearly and are recorded separately.

> Calculate the mitotic index of the classifiable cells to two decimal places. Why should the six unclear cells be reported?

**Model:** 8 ÷ (8 + 52) = 0.133… ≈ **0.13**. Report the six omissions because they show that not every observed cell could be classified and may affect the estimate, especially if unclear cells are not a random subset. **Feedback:** “The denominator includes interphase as well as mitosis. Including the six unclassified cells as if their stage were known gives 8/66 ≈ 0.12, but the stated rule excludes them.” This complements the existing Field B activity's counting rule; it does not show that the sampled region represents an entire root.

**RP3: interpret variable measurements.** A student places three separate, comparable tissue pieces in each sucrose solution, under the same conditions. Their individual percentage mass changes are shown below. Assume the fitted relationship between the two mean points is straight, and use the supplied illustrative solution water potentials at the same temperature.

| Sucrose / mol dm⁻³ | Individual changes / % | Solution water potential / kPa |
| --- | --- | ---: |
| 0.20 | +5, +6, +7 | −490 |
| 0.40 | −2, 0, −1 | −980 |

> Estimate the concentration at zero **mean** mass change, then estimate the corresponding water potential. Does a zero mean prove that every piece had no net mass change? Explain.

**Model:** the means are +6% and −1%. Zero is 6/7 of the way from +6 to −1, so concentration ≈ 0.20 + (6/7 × 0.20) = **0.371 mol dm⁻³**, or about **0.37 mol dm⁻³**. Interpolating the supplied water-potential values gives **−910 kPa**. A zero mean does not prove every piece has zero change; gains and losses can offset one another. The estimate of tissue water potential also depends on the equilibrium and method assumptions stated in section 4. **Feedback:** “Do not read concentration as a value in kPa. First find the zero crossing, then use the water-potential reference; retain the negative sign.”

**RP7: ratio and identification in a changed paper chromatogram.** A pencil origin is 10 mm above the bottom of the paper. A spot's centre is 35 mm above the origin and the solvent front is 80 mm above the same origin. A reference pigment run on the same paper in the same solvent has Rf = 0.44.

> Calculate the spot's Rf to two decimal places. Does the matching value prove that the spot is the reference pigment?

**Model:** Rf = 35 ÷ 80 = 0.4375 ≈ **0.44**, without units. The match supports a possible identity under the matched conditions but does not prove it: different substances can co-migrate, so further evidence may be needed. **Feedback:** “Both distances start at the origin, not the bottom of the paper. If you calculated 80 ÷ 35, the ratio was inverted. Similar Rf values alone do not establish identity or equal amounts.” This is a paper-chromatography example; the site's actual TLC photograph remains separate evidence with a different stationary phase.

## 7. The four pilot designs and staged order

### Pilot designs beyond the authored examples

**Theory: osmosis and water potential.** Four Learn pages use signed values, net movement across a membrane, plant tissue and mass, then an application. The fully authored first page is in section 3. Revise samples the existing direction, equal-potential and new-context questions without requiring Learn; Challenge combines solute, pressure or tissue evidence with supplied context. Reuse reviewed visual components, but check that arrows distinguish net direction from individual molecular motion. Link to RP3 at the point where mass evidence becomes useful.

**RP3: measurements and graph interpretation.** Use the complete three-page design in section 4. It brings together dilution, a causal method decision, percentage change, zero crossing, a reference-table conversion and a changed-tissue application. Keep the existing optional ideal-solution calculation as an explicitly approximate extension, not an unexplained prerequisite. A teacher can assign the practical Learn page, a specific question or the Revise task directly.

**RP2: photo-led observation.** Proposed Learn contents: **1 Prepare and focus; 2 Recognise and count; 3 Apply a counting rule.** Page 1 uses the existing preparation schematic: ask why staining and a thin squash help distinguish chromosomes and neighbouring cells. Page 2 shows Field A with the existing worked count of one dividing cell out of three classifiable cells. Page 3 presents Field B with a stated boundary rule and asks first which stage the top-right cell shows, then for the mitotic index. The existing feedback identifies two separated chromosome groups for anaphase and gives 2/7 ≈ 0.29, with two unclear patches and an outside-centred nucleus excluded. A **fresh** changed field or equivalent narrated classification with supplied observations is needed for a later independent transfer check; reusing the already revealed Field B answer would not demonstrate transfer. Revise uses a new count and a biased-sampling scenario. Challenge asks how a different sampling plan affects inference and states assumptions if estimating cell-cycle duration. Do not infer specimen size from the uncalibrated images.

**RP7: existing full simulation.** Proposed learning purposes: **1 Set up paper chromatography; 2 Observe separation; 3 Measure and apply.** The merged pilot supplies setup and measurement teaching and links the full simulation; review whether its observation task needs additional support before adopting the optional reduced interface in section 5. Offer the existing TLC photograph as separately named real evidence. A sample independent check can show an unfamiliar paper chromatogram with a spot centre 33 mm and solvent front 60 mm above the same origin: Rf = **0.55**. Ask whether an unknown is certainly a reference with Rf 0.55: matching supports a possible identity only under comparable conditions; co-migration and other evidence matter. Feedback distinguishes an inverted ratio from a failure to use the origin. Revise can use the existing photo and matched-reference questions; Challenge can evaluate overlap or a changed solvent. Full simulation access remains independent of the guided sequence.

### Implementation position and recommended next sequence

1. **Audit and design:** update this document, source register and question map; record outstanding scientific review and the current handbook version. The owner has confirmed that website content will not use practical booklets.
2. **First implementation slices already merged:** #115 introduced the osmosis/RP3 tasks and shared component, and #116 and #117 applied it to RP2 and RP7. These small slices are the starting point for review, not evidence that all four proposed pilot designs have been completed.
3. **Review point before wider extension:** review the actual merged work for scientific accuracy, question quality, phone/keyboard access, direct links, return and progress behaviour. Learner review is optional and is not a prerequisite for wider rollout. Include the RP2 photographs and accessible equivalents, and RP7 paper/TLC distinctions and full-simulation entry. Test the existing shared component; do not create a parallel one.
4. **Refine the selected pilots where the review identifies a gap:** prioritise the osmosis theory guide and RP3 method/graph/independent application journey; then address RP2 fresh observation/size links and RP7 observation or transfer needs. Choose any simulation view for a demonstrated learning purpose and preserve current-session runs. Reuse suitable current material before writing more.
5. **A-level extension:** extend across remaining A-level material after the science, interaction and accessibility checks; revise the shared implementation in coordination with its owner as necessary. The teacher-led learner evaluation below is optional and does not gate rollout. RP4 and RP11 remain later validation cases for method variants and assay-specific optical readings.
6. **Other courses later:** adapt the agreed interaction patterns without assuming AQA content structures fit GCSE subjects/tiers, KS3, or OCR AAQ, including its coursework boundaries.

The original proposal put osmosis/RP3 first, followed by RP2 and RP7. That implementation has advanced faster than the planned review point; check all three merged slices for scientific accuracy, interaction and accessibility before extending the structure. Learner evaluation is optional. This is not a request to build four large question banks at once.

For planning only, a focused practical catch-up might take **10–15 minutes** and an independent assignment **15–25 minutes**. These are unvalidated estimates: observe actual student timings, split or consolidate coherent material as needed, and do not display a duration until reviewed.

## 8. Evidence and selective external resources

### Research and design judgement

- Narajos's [Teaching for lasting learning](https://github.com/mnarajos/Narajos-site/blob/9f2116645ed0c390122522ae25e3ba9650bcb4aa/public/teaching-for-lasting-learning/index.html), revised in #118 after the audit snapshot, distinguishes observable performance from learning and treats challenge and instructional support as separate dimensions. It supports reviewing these content drafts with teachers and using more than a single answer as evidence; it is distinct from the shared UI standard and the unavailable original Pedagogical Project document.
- The [EEF digital technology guidance](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/Digital) asks schools to use technology in service of learning. **Design judgement:** a simulation is justified when it reveals a process, lets a student test a meaningful decision or produces interpretable evidence; a photograph or static graph may be better for recognition and measurement.
- The [IES/What Works Clearinghouse practice guide](https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published) reports moderate evidence for spacing, interleaving worked examples with problems, and linking graphics to verbal descriptions. Its recommendations are broader than this specific website. **Design judgement:** begin with a worked example, use guided practice where needed, then offer a fresh independent attempt and later retrieval; do not infer that the particular pilot is effective without testing it.
- A [cognitive-load review](https://journals.sagepub.com/doi/full/10.1177/0963721420922183) discusses integrating related information, worked examples for novices and fading guidance as knowledge develops. **Design judgement:** place the diagram, explanation and question together and remove unnecessary controls; retain optional help because students' prior knowledge differs.
- A [systematic review of classroom retrieval practice](https://doi.org/10.1007/s10648-021-09595-9) reports benefits across varied classroom studies, while noting limits in the populations studied. Retrieval and spacing are not a guarantee of transfer. **Design judgement:** include later retrieval and separately test changed-context application, as in section 9.
- [EEF feedback guidance](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback) concerns teacher feedback. **Design judgement:** short, specific automated feedback can indicate a useful next step for objectively checked answers, but it must not impersonate a teacher's judgement or reliably diagnose a misconception from one response.
- The [PhET small-group guidance](https://phet.colorado.edu/en/teaching-resources/teaching-with-phet/small-group) explicitly couples simulations with focused activity design. **Design judgement:** the RP7 novice view should expose only controls needed for its current question while retaining access to the full model.
- [AQA June 2022 Paper 1 mark scheme, question 06.3](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-74021-MS-JUN22.PDF) credits a changed plant-tissue context, measurement before/after, removing surface water and an osmosis interpretation. [AQA June 2023 Paper 2 mark scheme, questions 01.1–01.2](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74022-MS-JUN23.PDF) illustrates chromatography setup and reasoning about different solvents. These examples support demand and method variation, not a claim that those questions are frequent or that one mark scheme is a complete teaching sequence.

### Design comparisons and access

| Source and what could help Narajos | Access or limitation checked |
| --- | --- |
| BBC Bitesize topic-guide sequencing is the requested design reference: short related pages, contents and next/previous are a **hypothesis to verify**, not a claim of direct inspection here. | The research tool was blocked by the BBC's robots policy. Recheck through an authorised accessible view; do not infer current page structure or pricing from an old memory. |
| [PhET activity guidance](https://phet.colorado.edu/en/teaching-resources/teaching-with-phet/small-group): pair an interactive with an explicit learning question and separate facilitation. | Public guidance page inspected; no claim that its exact activity design transfers unchanged. |
| [Physics & Maths Tutor AQA biology](https://www.physicsandmathstutor.com/biology-revision/a-level-aqa/): a course index separates topic resources and practical skills, useful for finding a familiar route. | The public index and RP2/RP3/RP7 index pages were accessible during review; individual linked resources and licensing still need checking. |
| [Cognito's subject overview](https://cognitoedu.org/about-us.html): video, notes and questions are grouped by topic; the useful pattern is a clear relationship between explanation and practice. | The public page advertises free resources; it does not establish that every feature is free. |
| [Seneca's access explanation](https://help.senecalearning.com/en/articles/2483295-do-i-need-to-pay-how-does-seneca-make-money): course-based study and retrieval suggest compact topic entry points. | It describes a free tier and paid Premium packages. Do not adopt its data collection or product claims as evidence of effectiveness. |

### Optional external resources for the pilot

These are contextual links, not embedded dependencies or a substitute for Narajos teaching. Student-facing placement should name the source and purpose; open an external site only on request.

| Resource and exact segment | Purpose, qualification fit and accompanying task |
| --- | --- |
| [SAPS root-tip microscopy](https://www.saps.org.uk/teaching-resources/resources/1358/a-level-set-practicals-microscopy-of-root-tip-mitosis/), the page's **two micrographs and opening description** | RP2: compare an authentic stained meristem with the Narajos field; the page explicitly names AQA among supported A-level specifications. Ask: “Which visible features would help you decide whether a cell is classifiable?” The downloadable pack was not item-audited. |
| [SAPS osmosis in bell pepper](https://www.saps.org.uk/teaching-resources/resources/1424/a-level-set-practicals-osmosis-in-bell-pepper-pericarp-tissue/), the **introductory paragraph on tissue and calibration curves** | RP3: show that a different plant tissue can test the same principle. Ask: “Which measurements and controlled conditions would you retain when changing tissue?” It is an A-level practical resource; its downloadable pack was not reviewed. |
| [SAPS TLC of photosynthetic pigments](https://www.saps.org.uk/teaching-resources/resources/1347/a-level-set-practicals-tlc-of-plant-photosynthetic-pigments/), the **opening description of the TLC method** | RP7: compare TLC's coated plate with the paper model; AQA is named among supported specifications. Ask: “What is the stationary phase in each method, and why must a reference use comparable conditions?” The downloadable pack was not item-audited. |

No external video is required for the pilot on the evidence inspected. If a teacher later recommends one, record the exact timestamps, qualification fit, teaching task, accessibility, licence and source before linking. At least once per term and before a major release, check links, segment availability, accuracy, age/qualification fit and access terms; record an owner and date. Remove or replace a stale link without breaking the core page. New hosting or licensing costs are not assumed; optional external links can change or disappear and create ongoing review work.

## 9. Adversarial educational and usability review

For each pilot, test the initial answer before feedback is exposed, a wrong answer, a hint-assisted answer, correction, return from help, resume and an independent changed-context item. Repeated clicking must not be labelled independent success. One response is evidence about an attempt, not a diagnosis or proof of mastery.

| Pilot | Specific adversarial checks and design response |
| --- | --- |
| **Osmosis theory** | Can a learner choose the correct direction while giving the wrong reason? The example includes that distractor. Are signed values or the large arrow revealing the answer? The question uses different values; visual text describes the worked example only. Can the learner transfer to equal potentials or an animal/plant cell? Use a fresh item with required information. Does progress report reading as mastery? No: record visited separately from independent response. |
| **RP3** | Can the zero be copied from a neighbouring graph or feedback? The final page uses a new tissue and data and begins with earlier support collapsed; the student may still request help. Does choosing the correct number alone teach why blotting matters? The method question links surface liquid to measured mass. Are concentration and kPa confused? The sequence explicitly supplies a same-temperature reference table. Does a zero **mean** hide variation? Explain it is an estimate, not proof every cylinder has zero change. Are units, signs and the initial denominator checked? Test each independently. |
| **RP2** | Can labels, alt text or a previous worked image disclose the stage/count? Review pre-answer text and provide a fresh equivalent assessment. Can repeated clicking on the four stage choices appear conclusive? Any reported result should reflect support and retries honestly; use another field for transfer. Does the activity explain stain, squash and field selection as causal choices? Test those separately. Are image crops, uncertain cells and uncalibrated scales presented honestly? A teacher reviews the photo and boundary rule before release. |
| **RP7** | Can students read the result before predicting or copy the Rf from guides? Lock only the relevant result/guide until the initial attempt, while allowing explicit help. Does a setting change show why the solvent level matters rather than reward clicking? Compare labelled standard and submerged-origin outcomes. Does the representation imply the paper model is the real TLC image or that Rf proves identity? Name the techniques and evidence. Can Challenge be entered without knowing the controls? Provide optional orientation. Does changing or importing a run overwrite evidence? Pin and test current-session runs. |

Across all four, inspect whether the interaction requires more attention than the science, whether the task supplies any unfamiliar apparatus or data conventions, and whether colour, hover, precision or image size hides essential information. Test phone, keyboard-only, visible-focus and non-colour-dependent journeys. Screen-reader alternatives must assess an equivalent objective without accidentally providing its answer.

### Optional teacher-led learner evaluation

If undertaking learner evaluation, use three short, different but reasonably comparable sets for each relevant pilot objective: **before**, **immediately after**, and **about two weeks later where feasible**. Each set should contain one knowledge/recognition item, one causal method or interpretation item and one changed-context application; balance difficulty and format and provide marking criteria before reviewing results. Avoid simply reusing the same numbers and wording. A teacher can administer and mark these during normal teaching, note time and common errors, and record whether help was used.

The [teacher evaluation materials](alevel-learning-pilot-evaluation.md) provide three authored sets, distinct graph-reading tasks with non-visual alternatives, and marking criteria. No teacher or student group is currently available, so the materials have not been administered or validated for timing. A fresh, appropriately licensed micrograph is still needed to assess independent visual stage recognition.

Keep this outside the site: no accounts, analytics, uploads or remote answer storage. The teacher can use ordinary school procedures or anonymous locally held codes if a paired comparison is useful; report only small-group aggregates or qualitative themes, avoiding identifiable responses. Compare patterns as well as scores, and note absent follow-up, prior teaching, small sample and differences between items. This is a practical design evaluation, not a controlled estimate or proof of effectiveness.

## 10. Later migration, checks and unresolved decisions

### Compatibility and privacy plan

- Inventory existing hashes, standalone simulation URLs, paper routes and direct question links before making changes. Retain client-side aliases for legacy fragments and preserve query/return context; server redirects alone cannot see URL fragments. Keep old destinations reachable until their mapped replacement is tested.
- The course currently uses the browser-local key **keystone-aqa-alevel-biology-v1**; RP7 uses **kst-rp7-v2**, RP9 **kst-rp9-v3** and RP11 **kst-rp11-v3**. These simulations keep separate local settings and run evidence. The three merged pilot modules use separate versioned **sessionStorage** keys for responses within the current tab. Do not represent current tab storage as durable resume. Migrating older saved progress is not a release prerequisite during development; if migration is undertaken, document schemas and lifetimes, copy only compatible state and retain a rollback path. Do not translate an old completion into independent mastery without evidence.
- Restore last page and input where supported, handle malformed or unavailable storage without blocking learning, and keep reset controls clear. Maintain a teacher-shareable URL for each page/activity without embedding answers or student identifiers.
- No new accounts, analytics, remote syncing or AI marking. Prefer local/system fonts for new components and link external resources only on demand. Record any additional hosting, asset licence, content review or model-maintenance cost.

### Acceptance checks for the implementation phases

**Relevant existing checks:** run the repository's required [site checks workflow](../.github/workflows/site-checks.yml) and [browser smoke workflow](../.github/workflows/browser-smoke.yml) for changed paths, including A-level practicals, RP7, RP9 and RP11 where their routes or shared code are touched. Run the relevant catch-up visual-integrity and figure checks when reusing or moving figures. Record CI results and any tests that cannot run locally.

**Additional tests justified by changed behaviour:** exercise topic → each mode, mode switch at matching and unmatched context, return to original page, previous/next, browser Back, resume and direct links. Repeat direct entry with existing **guided mode enabled** and with old local data: no prerequisite-pass gate may block Revise, Challenge, assigned activities or direct simulation URLs. Test missing mappings, malformed/disabled storage, hint and correction outcomes, and current-session state. For RP7, test fresh entry and current-session full-state and pinned-run behaviour; test snapshot transfer only if such a feature is later introduced. Test mobile at 320 and 390 px, keyboard focus, visible feedback, zoom and text alternatives; conduct manual assistive-technology and teacher/science reviews in addition to automated checks.

**Audit limitation:** the original reviewed revision passed the CI runs cited above; #117 reports passing its PR-head checks. The focused RP2, RP3 and RP7 suites were subsequently run successfully on 1465e3f using the available system Chromium, with local loopback access enabled for the test server. Selected captures were visually inspected as described above. This does not establish screen-reader, classroom or full cross-browser coverage.

### Decisions needing the owner's input

1. **Optional pilot evaluation:** if learner review is feasible, use the prepared materials with a teacher and learners, with follow-up where practical. It is not a prerequisite for rollout.
2. **Final topic-page granularity and labels:** review the authored examples for clarity; learner and teacher feedback may inform this review. Recommendation: use the four-page osmosis guide and three-page RP3 guide as starting points; merge or split only where comprehension or timing evidence supports it.
3. **Statistics wording:** resolve the handbook/specification wording noted above before making a categorical statement about standard-deviation calculations in exams. Recommendation: follow the published specification and check relevant current assessment materials; seek AQA clarification if an explicit exam-policy claim is needed.
4. **Original Pedagogical Project:** identify the original document and version if it is still intended to inform the site. The merged shared standard and available Oracle guidance govern current work in the meantime.

The selected pilots, three student-facing labels and staged direction are already agreed. No decision above blocks this documentation phase.

### Topic 7 teaching follow-up

The Topic 7 review used main `b153b874` and [AQA 7402 sections 3.7.1–3.7.4](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/genetics-populations-evolution-and-ecosystems-a-level-only). The 16 core areas have teaching and question sets. The additional pedigree set belongs with inheritance. Both passages and the mixed sets provide unfamiliar application. The following work would extend what students can produce independently.

1. **Construct and interpret a labelled genetic diagram.** Build from the worked monohybrid, dihybrid and X-linked grids. Give a parental phenotype and offspring evidence, then ask for the allele key, parental genotypes, gametes, offspring genotypes and phenotype probabilities. Use the existing pedigree to compare “an affected son” with “affected, given that the child is a son”. Fade the grid and use model criteria for the final drawing. For transfer, ask for the probability that an unaffected child of two carriers is a carrier: exclude aa and count the two Aa outcomes among the three remaining outcomes.
2. **Choose a population model and justify it.** Contrast genotype counts with recessive phenotype counts from a random-mating cohort and a sample of survivors after selection. Ask when counting alleles works directly, when a square root is justified and when more data are needed. Extend the existing selection and drift examples with replicate small populations. Ask what evidence would distinguish chance from differential reproduction and what loss of gene flow adds to an explanation of speciation.
3. **Evaluate field evidence.** Use the existing RP12 environmental gradient and mark–release–recapture examples. Ask students to choose random quadrats or a transect for a stated aim, diagnose unequal capture probability, and explain the likely direction of bias when marks are lost. Finish with replicated managed and comparison sites: require an effect size, a limit on causal inference and a justified conservation decision. Reuse the current practical destination.
