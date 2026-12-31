# Human Biology — question-writing and diagram standard

**Status:** working authoring standard · Batch 12 · 22 November 2026 · Cambridge OCR Advanced National Human Biology (H049/H149).

Based on the Oracle pedagogy project, the AQA A-level Biology question-development work, OCR specification v8 (October 2026), and the limitations of a free, browser-only revision application. This is a standard for **independent learning**, not official OCR assessment material.

## 1. Questions must teach as well as assess

The default path is **achievable recall → precise core terminology → explaining a mechanism → discriminating between plausible explanations → application using a diagram or data → wider transfer**. Allow early success, especially when students have not been taught every biological term. A correct answer after a hint is different from an independently retrieved answer; only the latter supports a claim about independent recall.

Within a concept lesson, keep linked questions together. In Quick Mix, begin with two genuinely easy questions and two core questions before application; retain topic and format variety within those stages. Offer a manageable task after early difficulty, not an abrupt challenge. A mistake needs a specific explanation and, when an appropriate question exists, another independent check **of the same idea**.

## 2. Student-facing language

- **Default to a single short question** rather than a long paragraph with multiple demands. Aim for around 8–20 words for recall and 15–35 for typical applications; use longer passages only when interpreting that passage *is itself* the assessed skill.
- Use **everyday wording at first**, then introduce OCR's scientific term in the answer or a subsequent question. Do not dilute the actual biology or invent a technically inaccurate shortcut.
- Avoid nested clauses, implied background knowledge, hidden negatives and double-barrelled commands. Use "Which …?", "What …?", "Select TWO", "Put in order", "Explain why", "Calculate" and "Use the graph".
- Put numbers in a table or graph when reading them there is important. Use **consistent real units**, sensible precision and worked steps on feedback.
- Do not load the same question with unfamiliar vocabulary *and* unfamiliar methods *and* unfamiliar clinical data. For an unfamiliar context, supply the new facts needed.
- Avoid excessive feedback. In most questions: the correct answer, one or two sentences explaining why, and the misconception it distinguishes.

## 3. Options, alternatives and distractors

- Aim for four plausible answers in ordinary choice questions. Write each as a distinct scientific claim. Use a different response format when further options would add weak distractors. The app shuffles unordered choice options and persists that order for the attempt. Meaningful numerical order takes precedence for new attempts; retain saved permutations and original answer indices (owner instruction, 19 December 2026; see the shared learning and UI standard).
- Each wrong option must represent a plausible **alternative conception**, often a genuine student or exam mistake (e.g., FSH versus LH, sign versus symptom, scanning versus transmission electron microscopy, treatment versus prevention, assisted reproduction versus tubal repair).
- Avoid nonsense distractors, identical alternatives, two defensible answers, clues from answer length, awkwardly distinct grammatical structures, or making the correct answer consistently the most detailed.
- Preserve correct science and exact terminology in the *answer*. Correct a flawed option by rewriting a distractor, not by weakening a technically necessary definition.
- Question banks should tag the **concept and misconception**. A good "choose and justify" question asks for the right conclusion *and* the biological mechanism, not simply two unrelated guesses.
- For two-step questions, four options must be genuinely distinguishable at both stages. The reasons should test why the chosen explanation is biologically justified, not whether its wording is shorter.

## 4. Useful diversity, not feature proliferation

Use the answer format that reveals the targeted understanding:

| Student's task | Format that often works |
|---|---|
| Identify a structure or recognise a concept | Four-option choice or clickable diagram labels |
| Distinguish two related biological categories | Sort or Venn-type classification |
| Link terms to roles | Matching (ideally 3–5 pairs) |
| Understand the order of a mechanism | Sequencing or build-the-chain |
| Apply a rule to numerical data | Calculation with units and worked feedback |
| Interpret a graph or laboratory readout | A graph/image with a focused question |
| Diagnose a misconception | Spot-the-error or choose-and-justify |
| Explain a mechanism in scientific language | Short response with an explicit self-assessment model |
| Evaluate an unfamiliar claim | Brief provided evidence plus a constrained conclusion |

Keep a short lesson to around 6–12 purposeful questions. For extended responses, allow working on paper as well as any existing written-response interface. Provide a model and self-review without automatic marking of unrestricted prose or invented OCR marks.

## 5. Hints that genuinely help

1. **Prompt:** a strategy that does not give scientific content away.
2. **Clue:** one authored, question-specific cue pointing to the key discriminating principle, not the complete answer.
3. **Narrow:** remove **one** wrong option from a four-choice question, give a first step of a long sequence or another small portion of support. Never reveal every missing word, the correct choice or a full model answer.

**Written answers (added 19 December 2026):** a written question can show up to three hints one at a time (the Prompt, the Clue, then the Narrow step; the first button is **Hint**, then **Another hint**) and finally **Sentence starters**: two or three half-sentences with gaps (…) that give the structure of the answer, not its biology. A frame never repeats a mark point. Hints and frames for F170 and F171 written apply and stretch questions are in `public/human-biology/scaffolds-f170-f171.js`, keyed by question id, and `scripts/check-human-challenges.mjs` fails if one is missing. Support steps are still supported attempts, not independent ones.

Use the A-level least-help-first structure as the exemplar, with authored first-principles cues. Show **Hint** only after ten seconds without an answer interaction, and **More help** after another inactive ten seconds. Typing, selecting and ordering reset the delay. Keep the control hidden during the wait: no filling bar, countdown or attention animation. The independent "I don't know — show me" action remains available immediately. Choice questions follow **Select → Check → Feedback**. Mouse, touch and keyboard selection update the draft. Check answer submits it. Feedback follows the submitted option’s authored index, regardless of its displayed order.

## 6. Diagrams as questions and feedback

- Prefer **original, accurate, legible SVGs** for human tissues, cell components, endocrine loops, nerve pathways, inheritance, growth curves, reproductive anatomy, blood films and trial structures.
- **Question mode:** clean, minimally labelled image; prominent A/B marker; four plausible choices. The accessible image description should explain the layout *without announcing the answer*.
- **Feedback mode:** show the same figure, reveal the relevant name or causal relationship, and add no more than 1–2 explanatory sentences.
- Use figures in other formats when they help: e.g., a simple graph to interpret before calculating, or a sequence of arrows for process ordering.
- Check that labels, lines and visual symbols remain distinguishable at phone size and for students with limited colour perception.
- Do not substitute a diagram for a question that is better answered with a single simple sentence.

## 7. Maths and practical reasoning

- Add a **calculator cue** on calculations, and where needed a concise "Write down the equation" prompt before applying it.
- Prefer sensible accessible values first, then decimals, units and linked reasoning. For example: 20 ÷ 5 before a complex magnification conversion.
- Visual feedback can mark the relevant axes or calculation relationship, then show units and each conversion.
- Use examples of experimental validity, repeatability, dilution, controls, chromatography, microscopy or clinical measurements as **generic disciplinary knowledge**. No template or step-by-step support for a live NEA task.
- Distinguish "correct answer in the expected unit" from "correct number with wrong units"; test the input parser rather than silently crediting malformed strings.

## 8. Coursework-unit boundary: general knowledge, not assignment support

OCR F170/F171 are examined. Units F172–F177 are NEA-assessed, with restrictions on set assignments and on feedback during/after work. The app **may** support learning underlying genetics, laboratory methods, nutrition, reproduction, neuroscience and pharmacology. It **must not**:
- reproduce the OCR-set assignments, invent lookalike substitute assignments or create practice tasks mimicking an assessed assignment;
- use a real assignment scenario or case details to suggest evidence, analysis, wording, layout, method, improvements, grade or a planned response;
- accept, annotate, mark or grade student NEA work, or help revise an assessed submission;
- create personalised plans, patient reports, clinical recommendations, research proposals or investigation outputs in the form students are required to submit for their coursework.

The app's **Other units** pathway is therefore labelled "Knowledge practice only". Students can use it for subject fluency *before* assessment and for general learning alongside teaching; schools must still enforce current supervised-session rules and their own assessment policies.

The app's practical support should look like **"What does chromatography separate?"**, **"Why use a control?"**, **"Which part of a uterus is labelled A?"**, or **"What does random allocation reduce?"**, not a clinical investigation template or guidance on how to earn M/D criteria.

## 9. Review gates

For every question:
1. Confirm the OCR unit and broad teaching-content reference, and **mark incomplete mapping honestly**.
2. Check exactly one intended answer (or a clear, constrained self-check rubric) and review distractors for misconceptions.
3. Check language load, student accessibility, unusual vocabulary, maths difficulty and any diagram's scientific accuracy.
4. Verify that hint steps never contain the answer and can be used without artificially inflating independent scores.
5. Test units and tolerances, explicit submission, graduated hints, correction, saved drafts and restoration, and the distinctions among independent, supported, corrected, revealed and self-reviewed outcomes.
6. Verify visually on desktop and mobile; automated syntax and assertion tests are **not a substitute for teacher scientific review or visual testing**.
7. Check that no question or feedback in F172–F177 is tied to assessed assignment evidence or model coursework.

This document is the standard for future additions. Existing content remains a **starter bank** pending statement-by-statement mapping and teacher close-reading.

## 10. Diagnose and support improvement

Write the intended knowledge or reasoning first. A foundation item activates a prerequisite. A diagnostic item separates two or more realistic explanations. The core item tests the target independently. The challenge changes the evidence or context while retaining the principle. In Quick Mix, interleave already taught ideas. In a worked sequence, keep the guided tasks together.

For a revised choice item, each wrong option should have a distinct reason why it fails under the stated conditions. Test that feedback remains valid after shuffling. In a sorting or matching activity, identify the rows needing attention and preserve correct rows. In sequencing, identify positions for reconsideration and cue which event depends on another. In numeric work, identify the likely wrong denominator, unit or operation when the submitted number supports that inference. A related check should use fresh evidence or a different representation of the same idea.

- **Ovulation.** Unrelated ADH and insulin distractors can be discarded from general knowledge. Alternatives involving FSH, oestrogen and progesterone instead test follicle growth, feedback and post-ovulatory support.
- **Screening.** A standalone count can leave the denominator obvious. A full screen-by-diagnosis table requires the learner to select the relevant group. Use fictional counts and explain what a different denominator would measure.
- **Data.** Asking which inhibition zone is largest chiefly checks reading. Asking what the observed difference can establish checks the distinction between a measurement and a clinical inference.

Check the scientific mechanism and qualifiers, exact question demand, plausibility, independent solution path, accessible description and feedback in the rendered interface. A figure should add evidence. Alt text should make the same visible features available without naming the inferred answer. Reserve emphasis on the relevant evidence for feedback. Review keyboard focus, narrow widths, enlarged text and the feedback reading order.

For extended writing, use **Write → Compare → Identify missing reasoning → Revise → Finish review**. A model analysis explains relationships in the supplied information. A model discussion weighs applicable evidence and reaches a qualified judgement. Show why a plausible alternative is weaker. Use question-specific criteria to support self-review of the whole response. The original, review choices and revision stay available during the activity. The app records self-review separately from objective accuracy and assigns no automatic OCR marks.

A response following a hint is supported. A reveal alone is a study action. An F171 flashcard learner can type an answer or indicate that they retrieved it mentally before seeing the model. Revealing with a blank response offers another attempt. Saved card identifiers retain their scheduled review history.


## 11. Exam demand and route allocation

Use the current OCR specification, its breadth, depth and exclusions to decide eligibility. Official sample assessments and guides establish assessment expectations; the supplied live papers and reports are internal calibration evidence, not public source material. Do not copy or closely paraphrase their questions, scenarios, diagrams, datasets, candidate responses or marking wording. A few series do not support predictions of topic frequency. F170 needs concise, precise knowledge and linked application; F171 places greater emphasis on contextual analysis and justified extended reasoning.

**Learn** supplies the knowledge, models and guided practice needed before independent application. **Revise** samples independent written retrieval and ordinary exam-standard application alongside diagnostic choice, visual, mathematical and practical tasks. **Challenge** targets the upper end of exam demand and a little beyond, within the specification. A legacy `stretch` label alone does not establish demand; examine the actual task and support. Keep useful exceptional Stretch activities optional without adding controls.

Use [Cambridge Assessment's CRAS overview](https://www.cambridgeassessment.org.uk/insights/using-the-cras-framework/) and its [evaluation and recommendations](https://www.cambridgeassessment.org.uk/Images/470116-evaluating-the-cras-framework-development-and-recommendations.pdf) to describe individual questions qualitatively and comparatively:

| Dimension | Question for the reviewer |
| --- | --- |
| Complexity | How many biological ideas or operations must be linked, and how demanding are those links? |
| Resources | Which relevant knowledge, data or evidence must the learner retrieve, generate or select? |
| Abstractness | How far must the learner reason with abstract concepts rather than directly observable phenomena? |
| Strategy | How independently must the learner choose and organise a method and construct a response? |

For each substantially new Challenge question record its specification objective, an examination-standard comparator, the intended increase in one or two substantive dimensions, the supplied context, accepted alternatives and feedback. For example, compare a supported explanation of organelle function with a fresh, short prediction linking ATP supply to secretion: the intended increases are linked biological reasoning and independent response construction. The example does not establish a student's actual difficulty. The dimensions interact and judgements depend on the learner; CRAS is not a numerical calibration or a measure of whole-paper difficulty. Student response evidence is needed before claiming measured difficulty.

Keep the biological reasoning demanding and the language clear. Supply unfamiliar facts, avoid excessive reading, ambiguous diagrams, trick wording, hidden assumptions and extraneous clinical detail. Make distractors meaningful. Where mathematical method selection is assessed, do not provide the complete method in the stem; show accurate intermediate working and units in feedback. Visual questions should progress from supported teaching to unfamiliar representation and evidence-based identification, with answer-safe alternative text and technically valid scales.

For F171 extended work, model the connection between biological knowledge, case evidence and reasoning, then withdraw support. A six- or nine-mark practice prompt may be completed on paper; use existing self-review and model-answer functionality. Levels-based indicative content illustrates valid routes and is not an exhaustive list of compulsory points. Do not award automatic marks to unrestricted prose or equate self-assessment with independently verified accuracy. Students may place their own answer at one of three levels, described in our own words, to choose a next step; the choice is never stored as a score.
