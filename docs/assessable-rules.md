# Assessable rules: the short list

Status: **agreed by the owner after a sample review, 18 December 2026** (five rules sampled, three corrected; not read line by line). Commissioned by the owner to make work quicker to assess. It is an index of rules that already exist; it creates none. Each rule is one sentence, says how it is checked, and links to the standard that owns it. **Where this page and its source differ, the source governs**, and this page is corrected. Rules marked "A-level only", "Years 9 to 11" and so on keep that scope.

How to use it: pick the rule codes that apply to the change (the [editing checklist](editing-checklist.md) says which), then answer each row yes or no. A "no" needs either a fix or a line under "Exceptions and limits" in the pull request.

**How each rule is checked**

- **Script** means an automated check exists and is named. A pass is evidence for that rule only.
- **Look** means a person or agent opens the page and looks, at a phone width and a desktop width.
- **Owner** means it is a judgement only the teacher can settle; record it as not reviewed until they have.

## Every change (DOC-01, QA-01)

| # | Rule | Checked by | Source |
| --- | --- | --- | --- |
| D1 | The work starts from the current published branch and does not overwrite another session's open work. | Look (branch and open pull requests) | [Editing guide §6](editing-guide.md#6-efficient-editing-and-handover) |
| D2 | A pilot, draft or proposal is not rolled out wider than its stated scope. | Look | [Editing guide §2](editing-guide.md#2-decision-status) |
| D3 | A new shared decision is written into the standard that owns it, with date, scope and who decided. | Look | [Editing guide §6](editing-guide.md#6-efficient-editing-and-handover) |
| D4 | The pull request has Standards applied, Verification (naming QA-01) and Exceptions and limits, each with real content. | Script: `check-guidance-contract.mjs` | [Editing checklist](editing-checklist.md#pr-evidence-format) |
| D5 | Verification names the checks actually run, the widths actually viewed and what was not tested. | Look | [Editing checklist](editing-checklist.md) |
| D6 | Nothing merges with a failed or unfinished check. | Look (check results) | Owner instruction; [Editing guide §6](editing-guide.md#6-efficient-editing-and-handover) |
| D6a | The owner is shown a small sample to review (screenshots for looks, an exact direct link to the item itself for anything clickable), not the whole list. | Look | [Editing guide §6](editing-guide.md#how-the-owner-reviews-work-owner-decision-18-december-2026) |
| D7 | The whole site still passes its page and link check. | Script: `check-site.mjs` | [Editing guide §6](editing-guide.md#6-efficient-editing-and-handover) |

## Science (SCI-01)

| # | Rule | Checked by | Source |
| --- | --- | --- | --- |
| S1 | Every scientific statement, calculation and answer is correct for the course's specification. | Owner | [Teaching content: scientific explanations](teaching-content-standards.md#scientific-explanations) |
| S2 | Wording follows the exam board's specification, mark schemes and examiners' reports, not informal phrases a student might repeat in an exam. | Owner (a script cannot judge exam wording) | [Learning and UI: Years 9 to 11 Learn page](learning-and-ui-standards.md#the-learn-lesson-page-for-years-9-to-11-standard-from-15-december-2026) |
| S3 | No causal step is removed to make text shorter. | Owner | [Instructional language §6](instructional-language-standard.md#6-what-not-to-do) |
| S4 | A Challenge uses only that lesson, earlier lessons and the course's stated prior knowledge. | Owner | [Learning and UI: learning purposes](learning-and-ui-standards.md#learning-purposes-and-progression) |
| S5 | Simulated or invented data is labelled as simulated. | Look | [Teaching content: sufficient provision](teaching-content-standards.md#sufficient-provision-decide-by-objective-not-resource-count) |
| S6 | Online practical work is not described as hands-on competence, and one correct answer is not described as mastery. | Look | [Learning and UI: progress](learning-and-ui-standards.md#progress-simulations-and-accessibility) |
| S7 | New invented data has realistic variation (uneven repeats, points off a perfect line), while the intended trend and answers stay clear and correct. | Owner | [Teaching content: invented data](teaching-content-standards.md#invented-data) |

## Lesson design (LRN-01)

| # | Rule | Checked by | Source |
| --- | --- | --- | --- |
| L1 | A teaching Learn lesson opens with a Big Picture Question and returns to it at the end (practice and consolidation activities are exempt). | Look | [Big Picture Question standard](big-picture-question-standard.md) |
| L2 | The Big Picture Question is one question, uses no term the lesson is about to teach, and is resolved by what the lesson teaches. | Owner | [Big Picture Question standard](big-picture-question-standard.md#the-seven-tests) |
| L3 | Teaching and questions alternate: an explanation, then its question. | Script (Key Stage 3 and Years 9 to 11, teaching and labelled questions alternate): `check-ks3-language.mjs`, `check-senior-language.mjs`; Look elsewhere | [Instructional language §3](instructional-language-standard.md#lesson-structure) |
| L4 | A question, hint or diagram exercise does not test a term or idea the lesson has not taught. | Owner | [Instructional language §3](instructional-language-standard.md#lesson-structure) |
| L5 | A worked example uses a different case or values from the question it prepares for, so the answer is not on the page. | Look | [Learning and UI: teaching and questions](learning-and-ui-standards.md#teaching-and-questions) |
| L6 | In Learn, nothing a learner needs is hidden in a closed fold-out; only Hint, the answer or working, and term definitions start closed. | Look | [Learning and UI: Years 9 to 11 Learn page](learning-and-ui-standards.md#the-learn-lesson-page-for-years-9-to-11-standard-from-15-december-2026) |
| L7 | The lesson ends with a fresh task the learner does alone. | Look | [Teaching content: design the journey](teaching-content-standards.md#design-the-journey-before-writing-the-page) |
| L8 | The Take home messages come once, after the practice and before the return to the big question. | Script (Key Stage 3, that 2 to 3 messages are shown; not their position): `check-ks3-take-home.mjs`; Look for position and other courses | [Learning and UI: Years 9 to 11 Learn page](learning-and-ui-standards.md#the-learn-lesson-page-for-years-9-to-11-standard-from-15-december-2026) |
| L9 | Learners are not asked to copy notes; the notes are supplied and their writing time goes on answers. | Look | [Teaching content: independent lesson design](teaching-content-standards.md#independent-lesson-page-and-task-design) |
| L10 | There is no fixed number of questions, pictures or resources per lesson; an item is added only for a named gap. | Owner | [Teaching content: how much is enough](teaching-content-standards.md#how-much-material-is-enough) |
| L11 | Independent Practice keeps that exact name and is never shown as a fourth route beside Learn, Revise and Challenge. | Look | [Learning and UI: learning purposes](learning-and-ui-standards.md#learning-purposes-and-progression) |

## Questions, answers and feedback (ASM-01)

| # | Rule | Checked by | Source |
| --- | --- | --- | --- |
| A1 | The site marks only answers it can judge reliably; written answers are compared by the learner and never called marked. | Look | [Learning and UI: control table](learning-and-ui-standards.md#teaching-and-questions) |
| A2 | Every model answer sits in the light purple panel labelled "Model answer", and that purple is used for nothing else. | Look | [Learning and UI: marking points and model answers](learning-and-ui-standards.md#marking-points-and-model-answers-for-written-self-review-decided-17-december-2026) |
| A3 | A-level Independent Practice shows tick-box marking points in mark-scheme shorthand first, grouped by part, then the model answer in bullets with marking points in bold and calculations set out as working. | Look; Script per page (for example `check-alevel-glucose-evidence.mjs`) | Same section |
| A4 | A count of ticked points is the learner's own review and is never called a mark or grade. | Look | Same section |
| A5 | Each question states the expected response, units and precision where they matter. | Look | [Learning and UI: teaching and questions](learning-and-ui-standards.md#teaching-and-questions) |
| A6 | Wrong options are plausible, and the right one does not stand out by length, precision or grammar. | Owner; Script for option counts: `check-option-counts.mjs` | [Teaching content: how much is enough](teaching-content-standards.md#how-much-material-is-enough) |
| A7 | Every hint is written for its own question and points to the first step without giving the answer. | Owner | [Instructional language §4](instructional-language-standard.md#4-hints-clues-and-feedback) |
| A8 | Feedback on a wrong answer corrects the idea behind it in one or two sentences and offers a next step. | Owner | [Instructional language §4](instructional-language-standard.md#4-hints-clues-and-feedback) |
| A9 | Feedback does not claim a misconception from one answer. | Look | [Learning and UI: teaching and questions](learning-and-ui-standards.md#teaching-and-questions) |
| A10 | A definition, alternative text or open example never gives away the answer being assessed. | Look | [Learning and UI: teaching and questions](learning-and-ui-standards.md#teaching-and-questions) |
| A11 | Each marking point states what the student's own page would show (for example "0.0250"), not the name of a skill (for example "3 significant figures"). | Look | [Learning and UI: marking points and model answers](learning-and-ui-standards.md#marking-points-and-model-answers-for-written-self-review-decided-17-december-2026) |
| A12 | A word or number is underlined only if it must be present for the point to earn its mark; a rounded result is not underlined when the unrounded value also earns the mark, and the required precision is its own point. | Look | [Learning and UI: marking points and model answers](learning-and-ui-standards.md#marking-points-and-model-answers-for-written-self-review-decided-17-december-2026) |
| A13 | Division is written as a stacked fraction, as a student writes it by hand, in marking points and in working; alternatives are written with the word "or", never "/". | Look; Script (`check-alevel-fractions.mjs`: practice pages, and well-formed fraction markers in the apps) | [Learning and UI: marking points and model answers](learning-and-ui-standards.md#marking-points-and-model-answers-for-written-self-review-decided-17-december-2026) |

## Controls and layout (UI-01)

| # | Rule | Checked by | Source |
| --- | --- | --- | --- |
| U1 | Controls use the shared names with their shared meanings in every course: Check, Hint, Show answer (never "Help"), Show an example, Review answer, Reteach, Try again, Back, Continue. | Script (Key Stage 3 control names; Years 9 to 11 questions each have Check, Hint, Show answer and Reteach): `check-ks3-language.mjs`, `check-senior-language.mjs`; Look elsewhere | [Learning and UI: control table](learning-and-ui-standards.md#teaching-and-questions) |
| U2 | In Revise, Hint becomes available 10 seconds after the question appears, greyed out until then, with no countdown shown; on a Learn lesson page Hint is available straight away. | Script (A-level Revise, real 10-second wait and no visible timer): `check-alevel-revise-controls.mjs`; Look in other courses | Same table |
| U3 | Show answer becomes available 10 seconds after Hint is opened; in Revise and Challenge a multiple-choice question also needs two wrong attempts. | Script (A-level Revise): `check-alevel-revise-controls.mjs`; Look in other courses | Same table |
| U4 | Reteach is available from the start, without a wrong answer first, and returns to the same question with the response kept. | Script (GCSE Revise, Reteach on the question and return to the same question): `check-gcse-lesson-reteach.mjs`; Look in other courses | Same table |
| U5 | There is one filled button on the screen, for the next thing to do; other actions are outlined or links. | Look | [Course skin standard: skeleton](course-skin-standard.md#the-skeleton-identical-in-every-course) |
| U6 | Correct is green and wrong is red in every course, used for nothing else, and always paired with words. | Look | [Course skin standard: skeleton](course-skin-standard.md#the-skeleton-identical-in-every-course) |
| U7 | Praise after a checked correct answer comes from the shared feedback component, with no "correct with support" wording. | Look | [Learning and UI: teaching and questions](learning-and-ui-standards.md#teaching-and-questions) |
| U8 | "Question n of N" appears only where questions are shown one at a time, never on questions spread down a page. | Look | [Course skin standard: skeleton](course-skin-standard.md#the-skeleton-identical-in-every-course) |
| U9 | Each course uses its own skin (colours, corners, heading font) and no page restyles it locally. | Look; Script confirms only that no text is lost in light or dark: `check-course-skins.mjs`, `check-human-biology-skin.mjs` | [Course skin standard](course-skin-standard.md) |
| U10 | Text and buttons reach 4.5:1 contrast in light and dark. | Script (automated contrast test on a sample of pages in light and dark, before and after Check, Hint, Reteach and Show answer, and on 91 pages in device dark mode): `check-course-skins.mjs`, `check-human-biology-skin.mjs`, `check-dark-mode.mjs` | [Course skin standard: dark skins](course-skin-standard.md#dark-skins) |
| U11 | After a Learn stylesheet colour changes, the generated dark stylesheet is rebuilt. | Script (regenerates the stylesheet and compares): `check-course-skins.mjs` | [Course skin standard](course-skin-standard.md) |
| U12 | The page does not scroll sideways at 320 px; a wide table scrolls inside its own area. A diagram, graph, photograph or simulation drawing never scrolls sideways and has no enlarge button (see V11). | Script: most page checks; Look | [Learning and UI: progress, simulations and accessibility](learning-and-ui-standards.md#progress-simulations-and-accessibility) |
| U13 | Every control works by keyboard, shows a visible focus outline and is at least 44 px to touch. | Script (representative pages and touch journeys): `check-visual.mjs`; Look | [Visual conventions](visual-conventions.md) |
| U14 | Key Stage 3 sentences in instructions are usually under 20 words, and the instruction uses the exact words on the control. | Look (the Key Stage 3 script checks labels and layout, not sentence length) | [Instructional language §2 and §3](instructional-language-standard.md#2-expectations-by-course) |
| U15 | The key idea is one line beginning "Key idea:", and bold underlined key points are used only a few times a lesson. | Look | [Learning and UI: key idea and key points](learning-and-ui-standards.md#key-idea-and-key-points-decided-16-december-2026) |
| U16 | After a right answer the next task (Continue, Next question) is the one filled button and the first button after the result. "Try again" never appears after a right answer. Same in every course and question type. | Script (one question in GCSE Revise, A-level Revise, KS3 Revise, Human Biology Revise and the shared A-level and OCR Challenge): `check-after-correct.mjs`; Look elsewhere | [Learning and UI: Try again](learning-and-ui-standards.md) (owner decision, 31 December 2026) |
| U17 | Hint and Reteach sit side by side by the question and do different jobs. Hint: one clue that starts the student's own thinking and does not explain. Reteach: explains the idea again, for this question, in two to four short points in a box under the buttons, without giving the answer. | Look | [Course skin standard: skeleton](course-skin-standard.md#the-skeleton-identical-in-every-course) |
| U16 | A number and its unit never split across two lines. The shared script does this on every page, so write an ordinary space and add any new unit to its lists (compound, exponent and spelled-out units are covered). | Script: `check-site.mjs` (script on every page); `check-units-together.mjs` (values joined incl. compound and spelled-out units, content added later, narrow widths, two real questions) | [Visual conventions: numbers and units](visual-conventions.md#numbers-and-units) |
| U17 | A division between two things or expressions (density = mass ÷ volume, 1200 ÷ 80, m/V, 1/time) is a stacked fraction in hints, feedback and lesson text as well as in marking points; a bare instruction ("divide by 1000", "then ÷ 8") and a unit (m/s, g/dm³) stay text. A slash is never used for division. | Script: `check-fractions.mjs` (conversion rules, and layout at 320, 390 and 1024 px); Look | [Learning and UI: division in hints](learning-and-ui-standards.md#division-in-hints-feedback-and-prose-and-gap-fill-hints-decided-20-december-2026) |
| U18 | In a gap-fill hint each blanked word stays whole and neighbouring blanks are separated by space, so two blanked words never read as one word and a word never splits across a line. | Script (every GCSE key-idea hint, and the longest at 320 px): `check-gcse-hint-spacing.mjs`; Look in other courses | Same section |
| U19 | A rule that rewrites learner-facing text (spacing, fractions, symbols) is tested on the real content, not a made-up sample, and at 320 px with text enlarged. Generated pages change in their generator. | Look | Same section |
| U20 | An equation (with "=" and a fraction, or a word, symbol or nuclear reaction with → or ⇌) is read in one piece: it is never split across two lines and, unless it is only a few characters long, sits on its own line instead of inside a paragraph. | Script: `check-fractions.mjs` (same row at 320, 390 and 1024 px) and `check-reaction-equations.mjs`; Look | [Learning and UI: division in hints](learning-and-ui-standards.md#division-in-hints-feedback-and-prose-and-gap-fill-hints-decided-20-december-2026) |
| U21 | A calculation that gives a percentage says "× 100%", not "× 100" (soft preference). | Script: `check-percent-times-100.mjs` | Same section |
| U22 | A simulation under `/teaching/simulations/` that has questions has the shared Explore / Guided / Practice switch. A plain address opens Explore, where nothing asks for an answer; a lesson link opens Guided; one line says what to do in each mode; no guided question stops a run of the model; every guided check can be skipped and is not repeated in Practice. | Script: `check-simulation-modes.mjs` (the switch, each mode's line, the address, keyboard and 320 px on every page that has it) and each simulation's own check; Owner for whether the guided checks suit the model | [Learning and UI: the three modes of a simulation](learning-and-ui-standards.md#the-three-modes-of-a-simulation-owner-decision-31-december-2026) |

## Navigation and saved work (NAV-01)

| # | Rule | Checked by | Source |
| --- | --- | --- | --- |
| N1 | Existing addresses and anchors still open the right thing. | Script: `check-site.mjs` (local links); `check-alevel-lesson-hub.mjs` (earlier A-level Topic 2 addresses) | [Learning and UI: orientation](learning-and-ui-standards.md#orientation-navigation-and-adoption) |
| N2 | A page opened directly shows its course, topic and title and has a visible way back to the topic. | Look | Same section |
| N3 | Going to Reteach, Back or another tab and returning restores the same question, response and feedback. | Script (GCSE Revise): `check-gcse-lesson-reteach.mjs`; Look in other courses | Same section |
| N4 | The page says truthfully what is saved on the device and reports when saving fails. | Script: several page checks (blocked storage); Look | [Learning and UI: progress](learning-and-ui-standards.md#progress-simulations-and-accessibility) |
| N5 | No student account is needed and no personal data is collected. | Look | [Learning and UI: orientation](learning-and-ui-standards.md#orientation-navigation-and-adoption) |
| N6 | A route that is not ready stays visible, is marked as in development and offers a way back; it is never a dead link. | Look | Same section |
| N7 | On a topic page each lesson is one box of equal height, with its icons in the fixed order and one Revise button. | Script (order, icons, Revise button, no tabs): `check-gcse-lesson-hub.mjs`, `check-alevel-lesson-hub.mjs` (A-level Topic 2); Look for equal height | [Learning and UI: lesson hub](learning-and-ui-standards.md#orientation-navigation-and-adoption) |
| N8 | A lesson's Independent Practice, practical and simulation are linked once, on its "More:" line. | Script: `check-gcse-lesson-hub.mjs`; Look | Same section |

## Diagrams, photographs and graphs (VIS-01)

| # | Rule | Checked by | Source |
| --- | --- | --- | --- |
| V1 | Each figure has one job, and its title or caption states that point. | Owner | [Diagram standard §1](diagram-standard.md#1-one-diagram-one-job) |
| V2 | The drawing, the process being shown (arrows for motion, forces, transfers) and the labels with their label lines can each be told apart; how is decided case by case, with black labels and thin straight label lines as the default; a neurone's name may take that neurone's colour with no label line. | Owner; Look | [Diagram standard §3](diagram-standard.md#3-labels-and-label-lines) |
| V3 | No text sits on a line, edge, shading or another label, and labels are readable on a phone (at least 14 px as shown). | Look | [Diagram standard §3](diagram-standard.md#3-labels-and-label-lines) |
| V4 | Axes carry the quantity and unit, and arrows say what they mean. | Look | [Diagram standard §3](diagram-standard.md#3-labels-and-label-lines) |
| V5 | The figure uses the words the lesson uses and introduces no new term. | Look | [Diagram standard §3](diagram-standard.md#3-labels-and-label-lines) |
| V6 | Figures follow the settled conventions: cathode left and anode right; oxygenated blood red and deoxygenated blue; conventional current; oxygen red, carbon dioxide black, water blue. | Look | [Visual conventions: science figure conventions](visual-conventions.md#science-figure-conventions) |
| V7 | Information is not carried by colour alone, and a text or data equivalent is provided without giving away an answer. | Look | [Diagram standard](diagram-standard.md#choose-the-representation-for-its-learning-job) |
| V8 | Every diagram sits on a white panel with dark labels in light and dark mode. | Look | [Course skin standard: skeleton](course-skin-standard.md#the-skeleton-identical-in-every-course) |
| V9 | Motion can be paused or stepped, and the page works with reduced motion. | Look | [Teaching content: visuals](teaching-content-standards.md#visuals) |
| V10 | A reused image has a licence that permits it and a credit giving title, creator, source, licence and changes. | Look | [Teaching content: visuals](teaching-content-standards.md#visuals) |
| V11 | A figure fits the width of the screen at 320 px. It never scrolls sideways, and it has no enlarge, magnify, zoom or view-full-size button. | Script: `check-figures-fit-phone.mjs`; Look | [Diagram standard §10](diagram-standard.md#10-phones-and-accessibility) |
| V12 | A figure of a tube, vessel or passage shows one continuous lumen, open where the structure is open, with a faded change of colour between regions that matter. Applies to figures as they are revised. | Look | [Diagram standard: tubes, vessels and passages](diagram-standard.md#tubes-vessels-and-passages) |

## External videos and simulations (EXT-01)

| # | Rule | Checked by | Source |
| --- | --- | --- | --- |
| E1 | The actual video segment or simulation was reviewed for accuracy and course fit, not just its title or creator. | Owner | [Teaching content: external resources](teaching-content-standards.md#selecting-and-maintaining-external-resources) |
| E2 | The lesson's teaching and questions still work if the external site is blocked. | Look | Same section |
| E3 | Videos use the privacy-enhanced player with autoplay off, and captions were checked. | Look | [Learning and UI: sequenced activities and video](learning-and-ui-standards.md#sequenced-activities-and-video) |
| E4 | The record gives the address, creator, objective, useful time window, date reviewed and reception evidence. | Look | [Teaching content: external resources](teaching-content-standards.md#selecting-and-maintaining-external-resources) |

## Known gaps in this list

- It covers the nine core standards. Course plans, the Human Biology question-writing standard and the Keystone privacy guidance are not summarised here and still apply.
- The "Script" entries were confirmed on 18 December 2026 by opening each named script. Each entry now says what the script covers; anything it does not cover is marked Look.
- `check-senior-language.mjs`, `check-ks3-language.mjs` and `check-dark-mode.mjs` have run on every pull request since 18 December 2026 (owner decision); before that they existed but were not run.
- No script checks label colour, label lines or overlapping text on diagrams in general; `check-diagram-clarity.mjs` tests particular diagram activities for keyboard use and accessibility.
- Some standards were read more closely than others when this list was written. The visual conventions, diagram standard, course skin standard and Big Picture Question standard were skimmed, so a rule may be missing or slightly off there.

## Places where the standards disagreed

All four were settled by the owner on 17 December 2026 and the standards were corrected in the same change.

1. **Body font: settled.** Source Sans 3 at 17 px (owner, 17 December 2026). The visual conventions now say so.
2. **Label size on figures: settled.** One minimum, at least 14 px as displayed on a phone; 18 SVG units is the working number for the GCSE step figures only (owner, 17 December 2026).
3. **Name of the answer control: settled.** "Show answer" in every course; the control table now says so (owner, 17 December 2026).
4. **A condensed list like this one: settled.** The editing guide now names this page as the one permitted short list, with the standards still governing (owner, 17 December 2026).
