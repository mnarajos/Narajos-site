# Narajos editing guide

**Start here for content, diagrams and learner-facing UI.** This is the operational
index and decision record, prepared 15 December 2026. It does not commission a
site-wide rewrite. Existing standards retain their agreed requirements; proposals,
pilots and unresolved items below do not become approved by being listed here.

## 1. What to read and what takes precedence

**Quick start:** use the [task checklist](editing-checklist.md), then read sections 1–3 before editing; use sections 4–6 as the decision/evidence reference. Read the relevant sections of the [learning and UI standard](learning-and-ui-standards.md).
Then read only the specialist sources needed for the change:

| Your change | Source of the detailed requirement |
| --- | --- |
| Learning routes, navigation, support, checking, feedback, return and progress | [Learning and UI standard](learning-and-ui-standards.md) |
| Teaching quality, sufficient quantity by route/resource type, question-bank expansion and external-resource selection | [Teaching content](teaching-content-standards.md); the linked course specification and course plan |
| Wording and response instructions | [Instructional language](instructional-language-standard.md) and [language checklist](language-regression-checklist.md) |
| Colours, typography, controls and spacing | [Visual conventions](visual-conventions.md); [course skins](course-skin-standard.md) for their explicitly covered resources |
| Flashcards, spaced review, the Secure pile and their end screens in every course | [Flashcard standard](flashcard-standard.md) |
| Definition practice in any course: core and specialised checks | [Definition check standard](definition-check-standard.md) |
| Building GCSE definition cards or checks | [GCSE definition wording](gcse-definition-wording.md) |
| Accepted answers, definite rejects, spelling rules and automatic hints for flashcards | [Flashcard wording instructions](flashcard-wording-instructions.md) |
| Who owns flashcard, dictionary and glossary files; where definitions are written; how wording is checked | [Flashcard, dictionary and glossary programme](flashcard-programme.md) |
| Diagrams, photographs, graphs and accessible alternatives | [Diagram standard](diagram-standard.md) and [diagram checklist](diagram-audit-checklist.md) |
| Material beyond the course specification: what stays at specification level, and the closed **Beyond Spec** button | [Learning and UI standard, Beyond Spec](learning-and-ui-standards.md#beyond-spec-owner-decision-1-january-2027) |
| Animations and simulations, and why a moving picture can be hard to follow | [Visual learning guidance](visual-learning-guidance.md) (guidance, not checks) |
| Opening enquiry and return to it | [Big Picture Questions](big-picture-question-standard.md), including the practice/consolidation exception |
| Proposed sequence/demand refinements | [Sequence and progression draft](learning-sequence-and-progression-standard.md); its draft status matters |
| Overcrowding audit or a layout sample | [Cognitive-load brief](cognitive-load-and-overcrowding-brief.md), including its pilot boundaries |
| Curriculum coverage, practical mappings, original question calibration | Relevant course plan, commission register and assessment-writing standard; do not replace these with a new parallel audit |

An explicit current user instruction governs its authorised scope. Otherwise, use
the canonical owner above, including its status and course exceptions. A newer
summary, merged PR, live component or detailed implementation is not by itself
proof of a new approved policy. Specification documents govern scientific scope, not button design; a course plan's explicitly proposed layouts remain examples. A dated, attributable owner decision may supersede
an older rule: update that rule and the affected summaries together. Do not choose
whichever document happens to suit an implementation.

When two approved sources genuinely conflict, record the exact clauses and their
provenance. Resolve ordinary implementation choices from the agreed purpose;
isolate a material unresolved decision and continue unaffected work. Do not invent
an approval or stop the entire programme for a local uncertainty.

## 2. Decision status

Use these labels in briefs and registers. Record date, source, scope and any
superseded rule beside a new decision, rather than duplicating all the standards.

- **Agreed requirement:** an attributable owner decision or an applicable canonical
  requirement. Implement within its scope; it need not be rediscovered each chat.
- **Guidance:** an evidence-informed default requiring judgement about the objective,
  prior knowledge, representation and accessibility. Record a consequential departure.
- **Pilot/proposal:** a named sample or unapproved recommendation. Keep its flags,
  course/lesson boundary and review condition; do not roll it out site-wide.
- **Legacy:** preserved behaviour or a historical record. It does not overrule an
  agreed replacement or establish that the replacement has been implemented.
- **Unresolved:** a material conflict or missing decision provenance. State the
  issue and recommendation; do not silently convert it into a new requirement.

Merging a document does not approve every proposal quoted in it. Similarly, a
working link does not prove adequate teaching, and passing tests does not establish
scientific accuracy, educational effectiveness or improved student learning.

## 3. Common expectations for learning work

1. **Start with the learning objective.** Check the current specification, required
   depth and existing resources. Teach the relevant mechanism or reasoning, including
   assumptions and limitations. Calibrate original assessment against legitimate
   evidence; do not publish copied or superficially paraphrased examination material.
2. **Develop understanding and independence.** Learn must work for a first encounter
   or a missed lesson. Use concise causal explanation, a useful representation,
   modelling where reasoning is unfamiliar, purposeful checks and fresh application.
   A short concept need not carry every stage. A practical, simulation or Exam Skills
   activity can retain a structure suited to its purpose.
3. **Vary representation for a reason.** Use text, images, diagrams, data and questions
   when each contributes to the objective. Use the diagram standard to choose a representation for the learning job and review its science, evidence and accessible equivalent. Do not impose an image quota, decorative
   variety or a question after every paragraph. Keep related information together;
   do not conceal data necessary for the current question in an optional disclosure.
4. **Keep productive demand.** Learn, Revise and Challenge are purposes, not attainment
   groups or compulsory gates. Unfamiliar application belongs in all three where
   appropriate. Support remains available. Independent Practice is a separate coherent
   assignment, not a fourth route or a requirement for every small fact.
5. **Make questions informative.** Each question has a stated purpose: diagnose,
   retrieve, model a step, apply, compare, interpret or evaluate. Preserve worthwhile
   retrieval and fresh transfer; repeated wording without a new purpose is not useful
   progression. Use plausible distractors and accept scientifically valid alternatives.
   Written self-review has criteria/models, not unreliable automatic keyword marks.
6. **Reduce avoidable load.** Remove redundant instructions, competing actions and
   repeated summaries, while retaining causal steps, units, response formats, essential
   vocabulary, accessible information and useful support. Visual simplicity alone is
   not the educational goal. Keep prior responses and feedback recoverable.
7. **Preserve continuity and truthful claims.** Reuse maintained banks, figures and
   models; preserve useful addresses and current-session work. Report storage failure.
   Historical progress migration is governed by the current development policy, not
   an absolute promise to preserve every past browser record. Do not describe online
   practical completion as hands-on competence or one success as mastery.
8. **Verify the actual journey.** Review science and answers, then test relevant
   incorrect/correct responses, support, retry, return, resume and direct entry.
   Inspect rendered desktop and narrow layouts, keyboard operation, reflow and
   answer cues in alternatives. State which checks were actually performed; viewport
   emulation, accessibility-tree inspection and automated scans are not physical-device
   or screen-reader user tests.

## 4. Reconciled decisions and boundaries

This table is a change/provenance record, not another full control specification.

| Area | Current direction and source | Status/boundary |
| --- | --- | --- |
| Worked examples | 15 December owner decision recorded in [#711](https://github.com/mnarajos/Narajos-site/pull/711) and the shared standard: an analogous worked example is open in Learn when needed; optional in Revise/Challenge. A question's own answer/working remains a separate reveal. | Agreed. Do not expose the assessed answer under the name of an analogous example or add an example to every recall check. Earlier closed-Learn wording is superseded. |
| Support and wrong answers | The shared control table governs timing and response-type differences. Hint after 10 seconds; Show answer after Hint plus its wait, with two wrong attempts for applicable Revise/Challenge MCQs. Other Revise formats have their documented review behaviour. | Agreed site settings, not research-derived timings. The brief's one-attempt and never-reveal summaries were inaccurate. Reteach remains immediately available. |
| Topic boxes and shortcuts | The shared lesson-hub section owns course differences, icons and the More line. | Agreed. “Title and Revise only” must not remove the icons and course-specific shortcuts that section expressly requires. |
| Scrolling step lessons | #711 records the opt-in `scroll: true` design; named sample lessons establish its reviewed scope. | Pilot/opt-in. Do not convert all lessons, required practicals or simulations automatically. Preserve all earlier responses and meaningful skip/back behaviour when adapting a sample. |
| Reading-card density | About 90 words/one figure and equal-weight cards were recorded as a proposal with age/phase exceptions. | Proposal. No universal word count, image position, card style or control-count limit follows from this. KS3's lighter-layout boundary remains. |
| Glossary | #711 retains visibly discoverable first-use terms per section and relevant question terms. Shared vocabulary safeguards still prevent definitions disclosing assessed answers. | Agreed recorded direction; do not turn every repeated word into another control or make invisible interactive targets. |
| Question progression | Input/check/feedback/application with appropriate support; CRAS can describe intended demand. | Guidance. The sequence document is a draft, not authority for blanket bans on later recall, GCSE-accessible bridging or sustained support at Level 3. |
| Big Picture Questions | Use the agreed standard, align teaching with the opening and return to it. | Agreed design convention with its practice/consolidation exception; no claim that one opener formula is empirically proven. |
| New photo sources | Creative Commons and other open-licence sources, including Wikimedia Commons, may be used when the diagram standard and existing source records are met: scientific suitability, a compatible licence, credit and provenance. Commons may rate-limit automated requests, so expect to retrieve few images from it in one session and use another open source where needed. | Agreed (owner clarification, 16 December 2026). This replaces an earlier reading of #711 as “Do not use Wikimedia Commons”, which was not intended. Already reviewed images and their credits stay. |
| Layout review and release | Named learner-visible design pilots remain for owner preview where commissioned that way. Explicit authorisation in the current task governs routine review, fixes, merge and deployment. | Do not turn a sample's review condition into an approval loop for every authorised correction, or merge an explicitly held pilot because CI is green. |
| Numbers and units | 19 December 2026 owner decision, written into [visual conventions](visual-conventions.md#numbers-and-units): a number and its unit never split across two lines; one shared script does it on every page. | Agreed. Applies site-wide; new units go on the script's list. |
| Photosynthesis and respiration equations | 2 January 2027 owner decision: a word or symbol equation for photosynthesis or respiration contains reactants and products only. Light, chlorophyll, energy, ATP and heat are never written in it, whether above the arrow, beside it or as a term, and no text says they belong there, because they are not reactants or products and the habit confuses pupils. Say in a separate sentence that light supplies the energy or that respiration transfers energy. | Agreed. Applies to every course and page, including questions, feedback, mark schemes and drawings; `scripts/check-equation-extras.mjs` checks the text. |

## 5. What the existing research supports—and does not settle

The [public teaching-and-learning article](https://narajos.com/teaching-for-lasting-learning/)
contains the site's research review and full references. The map below reuses that
review; it is not a new systematic literature review. Inspect the underlying source
before making a new empirical claim or turning a recommendation into a rule.

| Evidence already cited by Narajos | Responsible design implication | Limit |
| --- | --- | --- |
| [Sweller, van Merriënboer & Paas (2019)](https://doi.org/10.1007/s10648-019-09465-5); [Pollock, Chandler & Sweller (2002)](https://doi.org/10.1016/S0959-4752(01)00016-0) | Reduce unnecessary split attention and introduce interacting ideas manageably, then reconnect them. | Visible items, word counts and buttons are not direct measures of cognitive load. A complex scientific relationship may need several elements together. |
| [Kalyuga et al. (2003)](https://doi.org/10.1207/S15326985EP3801_4); [Rosenshine (2012)](https://www.aft.org/ae/spring2012/rosenshine); [Belland et al. (2017)](https://doi.org/10.3102/0034654316670999) | Model unfamiliar reasoning, guide practice and fade unnecessary scaffolding as relevant knowledge develops. | Age alone does not determine expertise. Accessibility support is not scaffolding to withdraw. Supervised-study findings do not establish effectiveness for every independent website learner. |
| [Roediger & Karpicke (2006)](https://doi.org/10.1111/j.1467-9280.2006.01693.x); [Dunlosky et al. (2013)](https://doi.org/10.1177/1529100612453266) | Retain purposeful retrieval and practice across time and contexts. | Do not remove every repeated objective in the name of novelty. Immediate success is not evidence of lasting retention or transfer. |
| [EEF feedback guidance (2021)](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback); [Van der Kleij et al. (2015)](https://doi.org/10.3102/0034654314564881) | Give specific information and a useful opportunity to act on it. | A reveal or praise alone does not establish learning; exact labels, delays and attempt counts are site decisions. |
| [Johnson & Mehta (2011), CRAS](https://www.cambridgeassessment.org.uk/Images/470116-evaluating-the-cras-framework-development-and-recommendations.pdf) | Review complexity, resources, abstractness and strategy when designing progression. | Intended demand is not measured item difficulty. Do not claim statistical calibration without learner-response evidence. |

## 6. Efficient editing and handover

### How the owner reviews work (owner decision, 18 December 2026)

The owner does not check every item. Each session makes review quick:

- **Offer a small sample**, about three to five items, chosen to cover the different kinds of change and to include anything the session is unsure about. Do not send the whole list.
- **For how something looks, send a screenshot** of the real page at phone width, with one line saying what to look for.
- **For anything that involves clicking or interaction, always give an exact direct link** to the item itself (owner decision, 19 December 2026), with one line saying what to do and what should happen. A Human Biology question opens on its own at the preview or live address followed by `#challenge/<unit>/<question id>`, for example `/human-biology/#challenge/f171/xp-f171-compare-range`. Do not describe a route through the menus instead of giving the link.
- **If the sample is fine, the session may treat the rest as approved** and say so. Bring more to the owner only where the sample shows a problem or the session is unsure.
- **Say what the owner has not seen.** A sample is not a line-by-line review; record it as "sampled by owner", not "reviewed".
- This does not replace the automated checks or the pull request evidence. It replaces asking the owner to read everything.

- Inspect current main, recent merges, active PRs and ownership before editing.
  A summary from another chat may be stale. Keep concurrent shared-file work small.
- Resolve a confirmed local problem with the smallest coherent change. A task to
  improve a lesson does not commission a site-wide audit or a parallel design system.
- Record objective/specification, retained material, material decision and source,
  IDs/routes, PR/commit, actual QA and remaining limits in the existing course register.
  Do not produce another coverage document just because a chat is new.
- A new shared decision belongs in its canonical owner, with date/scope/provenance.
  Update conflicting summaries in the same change. Research recommendations are
  labelled guidance; unapproved layouts and numeric thresholds remain proposals.
- Run applicable repository checks and inspect relevant rendered states. Diagnose
  failures before rerunning. Review the final head and overlap with main; release
  only under existing authorisation and applicable protections, then verify production.
  The **Live site** check on `main` passes once narajos.com serves the merge (README,
  "Publishing").
- Browser runs on main take turns (owner decision, 22 December 2026; README, "Runs of
  the browser workflow on `main` take turns"). A browser run on main shown as
  cancelled, with no job started, was replaced by a newer merge's run and needs no
  action. Judge main by its latest finished browser run, not by your own commit's.
- Guidance from the browser-checks work (22 December 2026; evidence in the pull
  requests named). When a browser check fails for a reason outside your change,
  update the branch from main and let the checks run afresh. Re-running the failed
  job repeats the old merge with main and does not pick up fixes made on main since.
  When writing or editing a browser check: wait for the result of an action before
  asserting it (a `count()` or text read on the line after a click or key press is a
  race, #1308); measure where to click, tap or drag only once the page has stopped
  moving (#1308); leave a moment between a touch tap and a key press on the same
  control (#1308); and do not pin the checks below Playwright 1.57.0, because 1.56.1
  loses fake-clock jumps (#1286). A check that fails now and then on unchanged code
  is diagnosed with a repeat run on a scratch branch, on unchanged code first and then
  with the fix, and the temporary workflow is left out of the pull request.
- Guidance from measured check use (22 December 2026). Push to a pull request once
  per finished change, not after each edit. Every push that touches `public/` or
  `scripts/` starts about 20 browser jobs (about 2.3 machine-hours), and the account
  runs 40 jobs at a time, shared by every chat. On 22 December 2026, 83 of 260 browser
  runs were cancelled by a newer push to the same pull request, and they used 81 of
  the day's 502 machine-hours. Run the relevant check scripts locally first, collect
  follow-up edits into one push, and change a pull request's description by editing
  it, not by pushing.
- The [assessable rules](assessable-rules.md) page is the one permitted short list of rules (owner decision, 17 December 2026). It indexes the standards and adds no rule; where it differs from a standard, the standard governs and the list is corrected in the same change. Do not create another.
- A handover should link this guide and the specific task/register/PR, not paste a
  new condensed set of rules that can drift from the sources.

## 7. Agent entry points and the PR gate

Codex uses root `AGENTS.md`; Claude Code has root `CLAUDE.md` importing the same
instructions. This covers clients that load repository instructions; an ordinary
web chat without repository access cannot discover them automatically. Link this
guide explicitly there. Existing sessions/branches must refresh current main and
reread relevant guidance; a documentation merge does not refresh every chat.

The PR template requests applicable rule IDs, decisions and verification evidence.
The **Guidance contract** workflow checks the entry points, known IDs and a
non-empty evidence structure. It does not certify that a model read or understood
the standards or that its claims are true. Making that status a required merge
check needs repository rules/branch protection; no such setting is asserted here.
Do not replace scientific/editorial review and functional tests with this check.

Activation order: merge the reviewed guidance/entry points/workflow first; then a
repository administrator can make **Guidance contract** required under the actual
PR rules. Verify that protection rather than assuming it. Give already running
chats one instruction to refresh main and reread the guide/checklist; new supported
repository sessions should discover their entry point. A passed evidence-structure
check is never a substitute for inspecting the change itself.
