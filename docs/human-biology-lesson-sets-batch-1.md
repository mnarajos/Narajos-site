# Lesson Revise and Challenge sets: batch 1 (F170)

Fills every F170 lesson that had no Revise or no Challenge (9 "In context" lessons).

- New file `public/human-biology/lesson-sets-f170.js`: 24 original questions (ids `ls-f170-…`).
  - Revise added for Rod cells (1.1.1.signals) and Muscle cells (1.1.1.muscle): 3 each, core/apply.
  - Challenge (stretch, 2 each) for Rod cells, Muscle cells, Cell surfaces, Counting cells, Organelle evidence, Membrane components, Chromosomes in meiosis, Cirrhosis, Kidney transplant. Unfamiliar contexts supply the information needed (owl retina, vitamin A, endurance vs sprint muscle, dilution factor, albumin, creatinine after transplant).
- New lesson Revise scope `lesson-<id>-revise`: non-stretch questions whose `catchup` is the lesson. Used only by lessons marked `practice:false` that now have their own questions; all other lessons keep their existing mapping.
- After this batch no F170 lesson lacks Revise or Challenge.

Remaining (next batches): F171 — Challenge for 23 lessons and Revise for 3 (Lyme/MRSA/TB, malaria/toxoplasmosis, fasciolosis/hydatid); coursework F172–F175 — Challenge for 16 lessons.

## Batches 2 and 3 (9 December)

- `lesson-sets-f171.js`: 34 questions. Challenge for every F171 lesson that lacked one (topic overviews a1–a5, all 1.2.1 and 1.3.1 In context lessons); Revise (3 each) for Lyme/MRSA/TB, malaria/toxoplasmosis and fasciolosis/hydatid, which now use their own lesson set because their earlier mapped scopes did not open a Revise set.
- `lesson-sets-nea.js`: 18 Challenge questions for F172 (5), F173 (4), F174 (4) and F175 (5) lessons, marked `knowledgeOnly`, general fictional contexts, no assignment-writing tasks. The fixed NEA bank counts in `check-human-challenges` are updated accordingly.
- Result: every lesson in F170, F171, F172, F173, F174 and F175 now has both Revise and Challenge. F176 and F177 were not in scope.
