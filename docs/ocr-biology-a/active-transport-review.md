# OCR active transport: source review in progress

The whole original AQA source is preserved in
`data/ocr-biology-a/module2/active-source.json`: Learn, 14 topic questions,
the additional photograph question, figures, take-home material, exam support
and all 11 questions in the linked cholera passage. It is an unchecked copy,
not an OCR lesson. OCR Biology A H420 v4.1 2.1.5(d) requires active transport,
endocytosis and exocytosis as processes requiring ATP; this source does not
teach both forms of bulk transport in full, so they must be added.

The existing ileum example distinguishes the ATP-driven sodium pump from the
co-transporter. OCR H420/03 June 2025 Q1(c), on sucrose loading, credits a
proton pump and co-transport but rejects calling sucrose movement itself
“active transport” in that question. This is a question-specific marking
point, not a prohibition on teaching secondary active transport. Make the
direct and indirect energy steps explicit in the glucose example, and supply
any unfamiliar context in the question instead of presenting it as OCR-required
recall.

Initial review of the copied topic-question positions:

1. Keep the comparison, with ATP explicitly linked to the directly driven pump.
2. Keep the comparisons; check that co-transport is not confused with a pump.
3. Retain the absorption sequence, with the mechanism supplied as context.
4. Retain mitochondria and ATP explanation.
5. Keep gradual weakening of the sodium gradient, not instantaneous loss;
   complete the first-part option set.
6. Reword as an original comparison of the pump and co-transporter; avoid
   teaching the OCR-rejected shorthand as a model exam answer. Identify the
   given points rather than implying an official OCR mark scheme.
7. Keep the core ATP and gradient cloze, checked against 2.1.5(d).
8. Specify the listed processes and direct ATP use for the comparison.
9. Keep the ATP explanation for a directly driven transporter.
10. Remove AQA-specific question and marking references; retain the brush-border
    context only as an explicitly supplied example.
11. Check the correction against the supplied direction of the ion gradient.
12. Keep ouabain as a provided inhibitor context and the gradual effect on the
    sodium gradient.
13. Distinguish direct ATP use from indirect dependence; preserve both kinds of
    movement in the categorisation.
14. Specify a directly ATP-driven pump; complete its first-part option set.
15. Retain the original ileum photograph, credits and supplied coeliac context;
    check the analysis and alternative answers before use.

The linked passage and each of its 11 questions still need individual checking.
Cholera and oral rehydration must be supplied as application context, not
assumed to be named OCR recall; qualify the pump and gradient timing. Retain
original figures, questions, hints and feedback where appropriate. Inspect the
original topic word help, adapt the original AQA exam trap to OCR evidence,
and check all learner routes, accessibility, state isolation and twin coverage
before considering the lesson complete.

The overlapping AQA phagocytosis lesson is also copied in full to
`data/ocr-biology-a/module2/phago-source.json` before using it as a possible
endocytosis example. The already copied eukaryotic-cell lesson includes vesicle
fusion and secretion, an exocytosis example. These are source copies, not a
finished bulk-transport lesson. In particular, the phagocytosis photograph
feedback uses “lysozymes” where the broader term “hydrolytic enzymes” is
needed; correct that if the source photograph question is adapted.

## Hidden working route

The copied Learn lesson, topic Revise bank and linked passage Challenge now run
at the hidden `/ocr-biology-a/module2/active/` route. Every route is marked
**In development**: the individual question scope records, bulk-transport
additions and supplied contexts still need final scientific review. Two new
Learn steps and two original topic questions cover endocytosis and exocytosis.
The copied ileum photograph remains with its source credit, and the original
AQA exam trap remains in the source snapshot; the working route instead has an
original practice tip tied to OCR H420/03 June 2025 Q1(c). The copied passage
keeps all 11 question positions, with its context supplied to learners.

The OCR copy makes the passage's scrollable text keyboard-focusable. This is a
change to the generated OCR page; the AQA page is unchanged. The overlapping
source files, copied data, question engine, passage and supporting materials are
included in the twin gate. Neither OCR pull request has been merged.

The source lesson also links to a separate co-transport independent-practice
activity. Its complete HTML, marking and refresher scripts, and all seven
original diagrams have now been copied under `source-code/co-transport/` and
are checked against the pinned source. Its hidden OCR working route now keeps
all seven practice questions and separates its return link and progress from
AQA. The pump and co-transporter explanations distinguish direct ATP use from
the gradient's indirect ATP dependence. All seven questions have had an initial
scientific review and browser checks; the broader lesson review remains open.
The three working Learn diagrams and seven independent-practice SVGs have also
been visually checked against their labels, gradients and arrow directions at
phone-sized widths. They are simplified teaching models, not micrographs.
