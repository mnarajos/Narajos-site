# Retrieval questions classroom sequences

In Retrieval questions select Year 11, then **Bonding, structure and dot and cross diagrams** or **Chemistry Paper 1 — mixed topics**, then **MWB quiz**. The quiz opens with all purposes selected. Choose 5, 10, 15 or 20 questions. These two banks each have 20 authored questions, with short sets sampled in sequence from first to last; longer sets add intermediate practice. Teachers can untick questions before presenting, copying or printing.

Year 12 covers biological molecules, cells and membranes, exchange and transport, and genetic information. Year 13 covers energy transfers, responses and homeostasis, genetics and ecosystems, and control of gene expression. Each is a starter set of six questions aligned to the site's AQA course; these are not comprehensive specification coverage.

The prepared sequences move from supported recall through linked reasoning and independent application. Their order is an editorial teaching judgement, not a measured difficulty scale. Classroom prior knowledge still matters. For other existing topics the quiz now stays within the selected topic and sorts using existing level/purpose metadata; teachers should review these sequences, which do not have an authored scaffold progression. Purposes can restrict the bank and therefore shorten or remove parts of the progression. The interface reports the available count rather than repeating prompts or borrowing from unrelated topics. Class-level weighting and recent/older knowledge remain Do Now settings, hidden in quiz mode; prepared quiz order is fixed. Swapping is disabled for quizzes to preserve the sequence.

Checks: `node scripts/check-site.mjs` and `node scripts/check-focused-progression.mjs` (Playwright with system Chromium; override CHROMIUM_PATH as needed). Browser checks cover lengths, endpoints, duplicate prevention, topic scope, every Biology set, saved-state restoration, presentation opening and mobile overflow. No classroom trial or comprehensive accessibility audit is implied.


## Adversarial review and improvements

Review method: challenge the tool with classroom counterexamples rather than accepting its labels: extend a short quiz after excluding a question; request more questions than exist; change purposes; reload; load a named set after switching topics; disable browser storage; insert markup into a set name; start with and without timing; use a narrow phone viewport. Existing clipboard and print checks were also exercised.

| Failure or friction | Resolution |
| --- | --- |
| A longer set replaced earlier questions | Fill the largest gaps in a stable sequence; preserve teacher exclusions when changing length. |
| Quiz settings suggested controls that had no effect | Hide Do Now settings and the ineffective shuffle action in quiz mode. |
| Purpose choices dominate the quiz setup | Collapse purposes for quizzes; retain access for deliberate refinement. |
| Level sorting implied an authored scaffold progression | Explain the distinction for legacy banks; remove unsupported “most gradual” length labels. |
| Presentation advances before a discussion is finished | Default quizzes to teacher pacing; optional automatic timing sits in a fold-out. |
| Closing during “show me” left a live interval | Cancel that interval when closing. |
| Only one draft could be reused | Add a named, device-local library, capped at 20 sets, in a fold-out. Loading a set restores its settings and selections. |
| Storage failure silently lost work | Show a draft warning and explicit save failures, with copy/print as alternatives. |
| CSS overrode native hidden behaviour | Add an explicit hidden rule and assert effective visibility in browser checks. |

Validation: focused Playwright checks and the existing Retrieval questions smoke section passed (including clipboard, print/PDF, Do Now and mobile layouts). Site checks and whitespace checks passed. The mobile screenshot was visually inspected. No deployment or classroom trial performed.

Highest-value next work: extend and scientifically review Biology banks (currently six items per topic); add visual answer exemplars for dot and cross questions; then extend the source catalogue and review prerequisite relationships between mixed topics. Avoid presenting an arbitrary concatenation of topic banks as one gradual learning sequence. These are recommendations, not implemented features.


## Choosing question sources

MWB quizzes now have a collapsed **Question sources** picker beside quiz length. The selected lesson is the default. Teachers can search the available catalogue and tick one or more lessons, including earlier learning listed for that year. A source is a bank already present in Retrieval questions, not every lesson on the wider website. Each label reports the number of matching questions available and, for selected sources, the number included in the current quiz. The teacher can deselect the main lesson and use other sources alone. At least one source is required. **Use selected lesson only** resets the choice; changing the year or main lesson also resets it, as the interface explains.

Questions are drawn only from the selected sources and selected purposes. Sources take turns contributing candidates; when the requested count is smaller than the number of sources, some sources can contribute zero, shown in their labels. Normalised duplicate prompts are removed. Increasing length uses a stable selection priority, preserving existing questions and exclusions. Mixed sets are ordered using existing demand metadata; no cross-topic scaffold progression is claimed. Named saved sets and draft recovery retain source choices. Old saved sets without source choices use their selected lesson.

Additional browser checks exercise strict source scope, search, deselecting the main lesson, preventing an empty selection, persistence across refresh and named-set loading, and reset to the main lesson.


## Set-up from 21 December 2026

This replaces the set-up described above where the two differ. Year and Topic stay in view for both activities, and the Course row is removed: the year gives the course. For an MWB quiz the chosen topic is the default source; other topics in the same course sit behind **Add topics**, listed in year order, with **Search topics** and, where a mapping exists, **Add prerequisite questions**. Quiz length is four buttons (5, 10, 15, 20). A message appears only when fewer questions exist than were asked for.

**All purposes** and **Remember only** stay in view. The four separate purposes, Knowledge, Class level and the countdown timer are under **Options**, which shows how many differ from the defaults and offers a reset. Each year group reopens on its own last topic. Printing and "add common errors" share the **More** menu. On the board, Page Down, the right arrow, or Space or Enter away from a button, move one step on; Esc closes; a full-screen button is offered where the browser supports it.

**Lessons added 21 December 2026:** Year 7 Forces (4), Year 8 Separating techniques (6), Year 9 P1 Energy (10) and Year 11 Waves (9), with a reteach card for every question and the independent review's corrections for them. These came from the tool's published copy, which the site had fallen behind.

**Teacher view** (in More, and under Start on a phone) lists each chosen question with its answer, what to watch for and what to say; it is for the teacher's own screen. **Copy link to these settings** carries the year, topic, activity, quiz length, quiz topics and purposes to another device. **Copy link that opens on the board** does the same and opens directly on the board, so the page of answers is not shown to a class. An MWB quiz opens with the same questions; a Do Now link makes a fresh set for that topic.

**Fixes, 22 December 2026:** a first visit asks only for the year group. Year 12 Do Nows draw on biology only (GCSE biology topics, then the A-level topics). In the Year 11 list the taught lessons come first and the whole-topic and revision sets after them. A Do Now link names its ticked questions, so the same set opens on another device (calculations are named by skill and get fresh numbers). Teacher view shows the working for a calculation in place of a general "Watch for" line.

**Board on a second screen (22 December 2026).** For a classroom computer set to extend its display. "Board on a second screen" (in More) opens the board in its own window to drag to the projector. The teacher's window keeps the controls and shows notes for the current question: the answer, accepted alternatives, what to watch for, what to say, and the working for a calculation. The board window never shows those notes or the reteach "Say" line, and has no controls; Page Down, the right arrow, Space or Enter in it step the teacher's window on. The two windows talk through the browser's BroadcastChannel, so nothing leaves the computer.

## Step by step (23 December 2026)

A third activity beside Do Now and MWB quiz, for teaching one hard idea. It runs on the board like an MWB quiz through one authored sequence, in order. The button is disabled for a year with no sets. The first two sets are for Years 10 and 11: **Ions: how they form, their charges and formulae** (17 steps) and **Electrolysis: what forms at each electrode and why** (17 steps; the last three are Higher tier).

Every step carries five things (`addSteps` in `public/teacher/progression.js`): the question and answer; a **first step** for a class that cannot start (a prompt, never the answer; shown by the "First step" button on the board); the **wrong answer to look for**; a line to **say** when reteaching (the Reteach screen shows it); and a **second question** that "Ask again" uses. Teacher view and the second-screen notes show the first step, what to look for and what to say. Each set opens with questions every pupil can answer and changes one thing per step.

Why these two first: the school's Year 11 November trial results (electrolysis 10%, with ion formation weak), and AQA's reports on Combined Science: Trilogy Chemistry Paper 1. Errors written against: "no delocalised electrons" for solid sodium chloride (June 2023 Higher, 05.1); "opposites attract" without charges (June 2023 Foundation, 04.4); OH⁻ called oxide, and hydrogen at the positive electrode (June 2023 Foundation, 04.2 and 04.7); hydrogen ions attracted and discharged omitted (June 2023 Higher, 05.5); "hydrogen is more reactive" (Higher 2025, 01.5); half equations without Cl₂ or e⁻ (June 2023 Higher, 05.4); CuBr₂ written as Cu₂Br (June 2023 Foundation, 04.3); "atoms share electrons to form ionic bonds" and "metal ions lose electrons" (June 2023, 03.2). The reports were read through summaries, not page by page; the answers have not yet been checked line by line against the mark schemes.

**More Step by step sets (23 December 2026).** Four sets added from the Year 11 coverage map (project document `claude/year-11-coverage-map-23-dec-2026.md`), each with the same five parts per step: **The reactivity series: which metal wins** (11 steps; assumed by acids and electrolysis), **Acids, alkalis and making a salt** (14 steps), **Starting a calculation: equation, numbers, units** (12 steps) and **Unit conversions** (11 steps). The last two are offered to Years 9, 10 and 11 under "All sciences". A step answer set out as working is shown one part to a line on the board. Errors written against, from AQA's Trilogy reports: H⁺ not known as the ion in acids, and neutralisation called displacement (Chemistry Paper 1, June 2023, both tiers); the excess solid not filtered off before crystallising (June 2023 Higher, 06.1); cm³ not converted to dm³ and mass multiplied by volume (June 2023, both tiers); mA not converted to A or ÷ 100 used (Physics Paper 1 Higher, June 2023).

**Answers on the board are never a paragraph (23 December 2026).** A mini whiteboard quiz only works if the teacher can assess every board at once and feed back at once. So an answer with several points (written with "; " between them) is shown as a list, one point at a time: the teacher presses "Next point" (or the clicker), pupils tick the point if they have it, and the Secure / Reteach / Ask again buttons appear only after the last point. In Step by step the list is numbered, because each part is a line of working or a stage of a method, and pupils then show how many they ticked out of the total, which is a number the teacher can read across the room. Elsewhere the points are bullet points. Write new long answers as points separated by "; ", each one short enough to tick.

**Eight more Step by step sets, and how pupils give the answer (23 December 2026).** The owner asked for good coverage and for questions that make clear what pupils must do and how to give the answer.

- **Sets added** (Years 10 and 11): Bonding and structure: comparing two substances (15 steps); Group 1: reactions and the trend in reactivity (14); Relative formula mass, concentration and moles (13, the last five Higher tier); Osmosis practical: change in mass of potato (12); Water transport in plants: from soil to air (13); Photosynthesis practical: light intensity and pondweed (13, the last Higher tier); Mains electricity: a.c., d.c. and the three wires (14); Radioactive decay and half-life (15, the last Higher tier). With the six earlier sets this covers every topic in the Year 11 coverage map (project document `claude/year-11-coverage-map-23-dec-2026.md`).
- **How to answer.** Under every Step by step question the board now says how to give the answer: "Write one word.", "Write the number and the unit.", "Write three lines.", "Write four points. Name both substances." A step can carry its own `how`; otherwise `howFor(q)` works it out from the answer. The check fails if any step has none. Multiple-choice questions in an MWB quiz say "Write the letter."
- **Equations.** An equation with a division is shown as a stacked fraction and kept on one line (`mathHTML`), on the question, the first step and the answer. A bare sum ("Work out 60 ÷ 20") stays as written.
- **"Any two" answers** (written "Any two: a; b; c; d") are bullet points under "Any two of these", with no score out of the whole list.
- **Add what was missing.** After the last point of a long answer in an MWB quiz or Step by step, a button changes the board's instruction to "Add each point you missed, in a different colour. Then boards up."
- **Long sentence answers** in the lesson bank (over 90 characters, more than one sentence) are split one sentence to a point.
- **Review of the lesson bank for clear instructions:** all 1,339 lesson-bank questions either ask a question or open with a command word; 10 answers are longer than 90 characters, 3 of which are now shown as points and 7 are a single sentence.
- Wording follows the site rule for osmosis (water moves from a higher water concentration to a lower water concentration through a partially permeable membrane; never called diffusion).

**KS3 and A-level Biology (29 December 2026).** The owner chose two of five options for teacher tools beyond GCSE: a fuller A-level Biology bank with Step by step sets, and KS3 Step by step sets for the foundations GCSE later assumes.

- **KS3 Step by step (Years 7 and 8):** Particles: solids, liquids, gases and changes of state (13 steps); Cells: animal cells and plant cells (12); Forces: balanced, unbalanced and resultant (13); Energy: stores and transfers (12). Each targets a misconception that persists into GCSE: liquid particles drawn apart, particles that "get bigger", the cell wall controlling what enters, a moving car needing unbalanced forces, energy being "made" or "lost".
- **A-level Biology Step by step:** Year 12: Water potential and osmosis (13); Haemoglobin and the oxygen dissociation curve (13). Year 13: The action potential (14); Control of blood glucose concentration (13).
- **A-level Biology retrieval bank:** ten more questions for each of the eight topics (80 in all), so each topic has 16. They include a true-or-false with a correction in most topics and one calculation where the topic has one.
- `addSteps` takes `y` for the year its lesson belongs to. Every year from 7 to 13 now has Step by step sets, so the button is never disabled.
- A-level wording follows AQA's: "complementary" not "same shape"; "binding site" for haemoglobin, never "active site"; ions "diffuse" through channels and only the pump is active transport; energy is "released", not "produced"; "cell-surface membrane"; "partially permeable membrane"; water potential, not concentration, for osmosis.

**Essay preparation for A-level Paper 3 (30 December 2026).** The owner asked for Do Nows and whiteboard work that prepare students for the essay: they find out what they know and correct it before any planning. He also said that retrieval is not always judged against a mark scheme: one- and two-mark answers are, but a sequence is judged on whether it orders the knowledge (the schema) and breaks a hard question into steps.

- **Essay preparation sequence** (Step by step, Year 13): "Essay preparation: the importance of gradients in organisms", 17 steps in four stages. Breadth (list the types of gradient, then one place for each); depth, one area at a time (chemiosmosis, the nerve impulse, water in the xylem, co-transport in the ileum), each ending on why it matters using the three prompts from the Essay section (what would happen if it stopped, what does it allow, what else depends on it); one paragraph in outline (What? How? Why?); then choose four areas from four different topics. The title is one the site already uses and has a model essay for.
- **Essay Do Nows** (Year 13, unit "Essay Do Now"): five titles the site already uses (gradients, proteins, enzymes, membranes in the functioning of cells, movement within cells). Each is three questions: list what could go in, with topic numbers; What? How? Why? for one named example; which four, from four different topics. Chosen as the topic, a Do Now or an MWB quiz uses these three in order (`addEssay`; `generate()` returns them directly). They are never drawn into another set. Their times are set by `secs` on each question (about six minutes in books).
- **Open lists.** An answer written "List: a; b; c" is shown as bullet points, one at a time, with "Show how many you ticked." and no total.
- Four areas from different topics follows AQA's essay guidance, not the six or more in the owner's Paper 3 slides; that difference is still open.

**Answers button, answers as points, course label (30 December 2026).** The owner asked how a teacher knows which course a year's questions belong to, and for less text: a way to switch the mark scheme on and off, with its points on separate lines, and symbols in place of explanation.

- **Course label.** A small outlined label beside "Year" names the course for the chosen year: "KS3", "AQA · Combined" (AQA GCSE Combined Science: Trilogy) or "AQA · Biology" (AQA A-level Biology). Its tooltip gives the full name. Each year has one course in this tool today. If a second course is added for a year (OCR A Biology or Human Biology for Years 12 and 13, or triple-only content for Years 9 to 11), this label becomes the place to switch, and its questions need a marker on their cards as HT has now.
- **Answers button.** An eye button in the action row shows or hides every answer on the set-up cards (`S.showAns`, remembered with the other settings). It does not change what is copied, printed or shown on the board.
- **Answers as points.** An answer with several points is listed one point to a line on the cards (`cardAns`), the same split the board uses.
- **Fewer words (same day).** "Copy questions" and "Copy mark scheme" are icon buttons (a copy icon with a question mark, and with a tick); their names stay as the accessible name and tooltip. A card's tag is its icon and the topic alone ("Energy changes", not "Recent: Year 10 Energy changes"), with the full wording as the tooltip; the Prerequisite tag keeps its words and "aim 100%".
- **Triple.** A question or lesson with `triple:true` shows a "Triple" chip in the colours of the "Triple only" marker on the GCSE pages (`public/assets/gcse-course-choice.css`). No triple-only question is in the tool yet.

**Labels on icons and short tags (30 December 2026).** The owner asked that every icon say what it means on hover, or on a tap on a phone. The Answers and two Copy buttons, the course label and the card tags show a label on mouse hover, keyboard focus and tap. On a touch screen, holding an icon button shows its label without pressing it. The browser's own `title` tooltip is not used for these, because it does not appear on a tap.

## Human Biology (30 December 2026)

The owner chose to add the two examined Human Biology units, F170 and F171, so that teachers have quick starters for both.

- **Course switch.** In Years 12 and 13 the course label beside "Year" is now a pair of buttons, "A-level Biology" and "Human Biology" (Cambridge OCR Advanced National, level 3). Years 7 to 11 are unchanged. The choice is kept with the set, saved sets and copied links (`c=hb`).
- **Lessons.** One for each specification section (46), grouped by unit and topic area, the same in Year 12 and Year 13.
- **Questions** are in `public/teacher/human-biology.js`. They come from the recall cards, key terms and checked questions already on the Human Biology pages, read through for use at the start of a lesson. The file is edited by hand; it is not rebuilt from those pages, so a correction to a lesson question may need making here too.
- **What a set draws on.** Only Human Biology. "Older" and "recent" run within one unit, because a school may teach F170 and F171 side by side. A unit's first topic has nothing before it, so its Do Now asks about that topic.
- **Not built:** Step by step sets and number generators for Human Biology (not asked for; the owner finds step by step overloading for these pupils).

**Target label, top four areas and A-level wording check (30 December 2026).** A question from earlier knowledge now shows a target icon and "100%" instead of "Prerequisite", because the tool cannot know what a teacher's lesson needs; the set-up option reads "Add questions from earlier topics". The essay practice asks students for their top four areas, those they can say most about (AQA: at least four topics; extra ones add no marks). The new A-level questions were reread against AQA's specification and published mark schemes and reports: denaturation, photoionisation, proton diffusion, sodium ions, counter-current flow and calcium ions with tropomyosin (troponin is not required) were reworded. This was a check of wording by topic, not a line-by-line match of every question to a mark scheme.

## Step by step on a phone (31 December 2026)

Walking the Year 11 sets at 390 px found two faults, both fixed: an equation written in words (density, efficiency, percentage change) ran off the right of the board, and the board was headed "MWB quiz" during Step by step. `check-focused-progression.mjs` covers both.

On the board, a question that opens with an equation shows it on its own line with no full stop, then a gap, then the words (owner, 31 December).

## Higher or Foundation (31 December 2026)

Years 9 to 11 have a Higher / Foundation switch beside the year. Higher is the default. Foundation leaves out every question, calculation and challenge labelled HT in Do Now, MWB quiz, Step by step, follow-ups, saved sets and copied links; topics with only Higher questions (free body diagrams, momentum) are not listed; reteach cards drop their Higher sentences.

The HT labels follow AQA Combined Science: Trilogy (8464), version 1.3. A new question on Higher-only content must carry `t:"HT"`, or be added to the list in `index.html` beside the other corrections.

A copied Step by step link now opens as Step by step (`st=1`), and a Foundation link carries `tier=f`.

## Combined or Triple (31 December 2026)

Years 9 to 11 have Combined / Triple buttons beside Year; Combined is the default. Triple adds 76 topics, listed after the Combined topics: 25 Biology, 25 Chemistry and 26 Physics (`triple-biology.js`, `triple-chemistry.js`, `triple-physics.js`, added through `triple-bank.js`). A topic is listed from the year its unit is usually taught, and every topic is listed in Year 11.

- Content and tiers were checked against AQA GCSE Biology (8461), Chemistry (8462) and Physics (8463). For quantitative chemistry, titrations, energy changes, the particle model, atomic structure (Physics), electricity and space physics, only AQA's Higher tier markers or extracts were seen, not every full page; the rest of those topics follows the live GCSE Triple lessons.
- "Watch for" notes use AQA's reports on the examination where a report covers the point (Biology 2018 to 2023, Chemistry and Physics June 2023); the rest are teacher-facing anticipations, not exam evidence.
- `triple-harder.js` adds 37 calculations that need a unit change, a step from mass to weight, or both, before the main equation (asked for by Dr Narajos, 31 December).
- Titration indicators: the specification says only "a suitable indicator", but Paper 1H June 2023 asked pupils to name one with its colour change. The question therefore accepts any one of phenolphthalein, methyl orange or litmus.
- Each Triple question carries the Triple tag. Combined never lists a Triple topic or draws a question from one.
- A Do Now for a Triple topic uses earlier topics in the same science and the Triple topics before it in the same unit, so it does not assume that other Triple units have been taught.
- The choice is kept on reload, in saved sets, and in copied links (`sci=triple`).
- Limit: the Combined homeostasis, inheritance and variation, and magnetism topics are not in this tool, so those Triple units build on the nearest earlier topics only.
- `scripts/check-focused-progression.mjs` checks every Triple topic in both activities and both tiers.
