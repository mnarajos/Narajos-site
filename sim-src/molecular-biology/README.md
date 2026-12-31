# Molecular simulations: shared source

`page.html` is the single source for two published pages:

| Page | Address | Holds |
|---|---|---|
| Molecular biology | `/teaching/simulations/molecular-biology/` | DNA replication, Meselson–Stahl, transcription, splicing, translation (Topics 1 and 4) |
| Gene expression and mutation | `/teaching/simulations/gene-expression-mutation/` | Two tabs (Topic 8). **Gene mutations**: a text-based model of the first 24 triplets of the human beta-globin gene, with tasks. **Control of gene expression**: overview, epigenetic control, transcription factors, oestrogen, RNA interference. |

Edit `page.html`, then run `node scripts/build-molecular-sims.mjs`. Never edit the built pages: the site check runs
`node scripts/build-molecular-sims.mjs --check` and fails if they differ from a fresh build.

Lines for one page only sit between `//@@ mol` or `//@@ gx` and `//@@ end` (`<!--@@ mol -->` in HTML). Everything else,
including the engine, the drawing code and every section's code, is in both pages, so a fix is made once.

Links: Molecular biology opens a section with `?tab=replication|meselson|transcription|splicing|translation`. The Topic 8
page opens on Gene mutations; `?tab=mutation&year=12` opens it with the Year 12 mutations only (substitution and deletion),
`?tab=genex` opens the gene expression overview and `?view=over|epi|tf|oest|si` opens one gene expression view. An old
link to `molecular-biology/?tab=genex&view=…` is sent on to the same view on the Topic 8 page.

## Gene mutations section (`MU` in the source, `//@@ gx` only)

- **Gene:** first 24 triplets of the human beta-globin gene (HBB). The DNA row is the template strand, so the mRNA row is
  complementary to it; AQA's June 2024 Paper 1 question 06.3 expected the DNA change in DNA bases, not mRNA bases.
- **Task mutations are recorded in people** (Globin Gene Server / HbVar lists, OMIM entry for HBB): codon 2 CAC to CAT
  (same amino acid); codon 6 GAG to GTG (sickle cell haemoglobin); codon 15 TGG to TAG or TGA (stop); codon 6 minus A
  (frame shift, stop at triplet 19); codons 8/9 plus G (frame shift, stop at triplet 23); loss of GAG at codon 6 or 7
  (haemoglobin Leiden, one amino acid fewer). Research codon numbers leave out the first Met, so codon 6 is triplet 7 in
  the model. Inversion, duplication and translocation are changes made in the model, not recorded mutations.
- **Wording follows AQA mark schemes and reports:** a frame shift is always followed through to the triplets and the
  sequence of amino acids (June 2024 Paper 3 report: stating that a frame shift occurs was not enough); the model never
  says an amino acid is "formed" (June 2019 Paper 2 report); tertiary structure is tied to hydrogen, ionic and disulfide
  bonds; a base count shows that inversion and substitution do not change the number of bases (June 2018 Paper 2, 02.1).
  Terms outside the specification (missense, nonsense, silent) are not used.
- **Cognitive load:** only one line of the gene is on screen (3 to 6 triplets, as many as fit), original above mutated,
  each line starting with its row labels (Template DNA, mRNA, Amino acid). Each task brings its own triplet into view with
  one unchanged triplet before it. Arrow buttons and the arrow keys move along the gene; the whole gene opens on request.
- **Tasks:** Core (10; 9 at Year 12), Investigate further (7; 3 at Year 12), Apply (2 written questions with marking
  points and a full-mark answer for self-review; 1 at Year 12). Written answers are never marked automatically. Nothing is
  saved on the device.
- **Check:** `scripts/check-gene-mutations.mjs`.

### Polypeptide bar (Gene mutations)

Under the two genes, "The polypeptide: one bead for each amino acid" shows the original polypeptide above the one made
after the mutation, with no bases. A round bead is the same amino acid, a square outlined bead is a different one, and a
dashed outline is an amino acid that is not made (after a stop codon, or deleted). Each bead sits under the amino acid
it replaces; an untouched triplet keeps its own column, so one missing or extra amino acid does not make everything
after it look changed (`ppColumns` in the page script).

### Cancer tab (AQA 3.8.2.3)

The third tab of the Topic 8 page (`?tab=cancer`) is a text panel like Gene mutations (`CA` in the page script). One cell
has a tumour suppressor gene above a proto-oncogene. Beside each gene's name is a "Mutate" button, styled differently
from the "Methylation" buttons (Less, Normal, More) on the line below. A mutation, or decreased methylation, renames the proto-oncogene "Oncogene".
"Oestrogen reaching a breast cell" has the concentration in the blood (Normal, High) and a drug that blocks the
oestrogen receptor: the cell responds to oestrogen, it does not make it. Four lines for each gene (methylation, base
sequence, transcription, protein) and one read-out (cell division controlled or not) show the effect. Step 3 compares a
benign and a malignant tumour.

Naming (Marco, 23 December 2026): every normal cell has tumour suppressor genes and proto-oncogenes. In a cancer cell
the proto-oncogene has already become an oncogene, which is why AQA writes "oncogene" and tells examiners to ignore
"proto-oncogene". So the model names the gene "Proto-oncogene" until it is mutated or its methylation is decreased, and
"Oncogene" from then on. A high oestrogen concentration does not rename it. AQA evidence: Paper 2, June 2023, question
08 ("an alteration in the gene produces an oncogene"; changed or more protein credited, non-functional protein
rejected); Paper 2, June 2022, question 10.5 ("drugs could increase methylation of an oncogene"; "Ignore
proto-oncogenes"; the report says students confused the two and that proto-oncogenes are not on the specification);
Paper 1, June 2020 (accepts "mutation in an oncogene").

Other wording basis: the specification; AQA's specimen Paper 2 (set 2), question 05 (methyl groups added to both copies
of a tumour suppressor gene; transcription inhibited; uncontrolled cell division; benign tumour cells cannot spread);
Paper 2, June 2022, question 10.3 (the drug binds to the oestrogen receptor; prevents oestrogen binding; fewer
transcription factors bind to the promoter, or RNA polymerase is not activated; "active site" rejected).
Simplifications: a change is treated as affecting both copies of a gene; one change is enough for a tumour; oestrogen is
shown raising transcription of the proto-oncogene. Its browser check is `scripts/check-cancer-tab.mjs`.

## Sister page: Gene technologies

`public/teaching/simulations/gene-technologies/index.html` is a separate, hand-written page (it is not built from this
source). Its first model is the polymerase chain reaction (AQA 3.8.4.1). The fragment is twelve base pairs of the same
beta-globin gene used in the Gene mutations section (triplets 5 to 8). Wording follows AQA's mark scheme for Paper 2,
June 2021 question paper (autumn 2021 series), question 08. Its browser check is `scripts/check-gene-technologies.mjs`.

Its second model, on the tab "Gel electrophoresis and genetic fingerprinting" (`?tab=gel`, AQA 3.8.4.3), runs a gel
for four sets of samples: one VNTR in three people, a family, a crime scene, and two populations. The people and
fragment lengths are invented. The fragments are VNTRs copied by PCR, as the specification describes, so no restriction
enzymes are shown. Wording basis: the specification, and AQA's mark scheme for Paper 2, June 2024, question 07
(fragments or a ladder of known lengths; compare the position of the bands). All models share one task panel
(`TaskPanel` in the page script).

Its third model, on the tab "Recombinant DNA" (`?tab=rec`, AQA 3.8.4.1), takes the human insulin gene into a plasmid and
then into bacteria in four steps: make the fragment (reverse transcriptase, restriction endonuclease, or gene machine);
add a promoter and a terminator; cut the plasmid and add ligase; mix with bacteria and grow with an antibiotic. The
recognition sequences GAATTC and GGATCC are real, but the enzymes are left unnamed because their names are beyond the
specification: the student chooses "Recognition site 1" or "Recognition site 2". The first Core task poses a problem
("make a DNA fragment that has no introns") instead of naming the method, so the three buttons are a real choice. Step 3 uses two pictures to keep each simple: a left-to-right map of the fragment with no bases, and a close-up of
one join with bases. Simplifications: the fragment is shown with sticky ends whichever way
it was made; twelve bacteria, three transformed. Wording basis: the specification, and AQA's mark scheme for Paper 2,
June 2024, question 07.4 (restriction endonucleases cut the plasmid or produce sticky ends; ligase joins the gene and
the plasmid, or joins sticky ends, or forms phosphodiester bonds; references to hydrogen bonds ignored).

Its fourth model, on the tab "DNA probes" (`?tab=probe`, AQA 3.8.4.2), screens three people for the sickle cell allele
of the beta-globin gene (coding strand CCT GTG GAG; normal CCT GAG GAG). The student chooses one of four probes
(complementary to the sickle cell allele, complementary to the normal allele, identical to the allele, or only three
bases long), may add a label, heats the DNA, adds the probe and washes. Simplifications: a nine-base probe is treated as
binding only where every base is complementary; real probes are longer; the label is described as a fluorescent dye.
Wording basis: the specification; AQA mark schemes credit a probe as a (short) single strand of DNA with complementary
bases, DNA treated to form single strands or expose bases, and the probe binding or hybridising; the June 2017 Paper 2
report notes that a short base sequence can occur in several places and that probes are confused with primers.

Design rules used on this page since Marco's review of 22 December 2026: DNA reads left to right; one idea per picture,
with space and a thin rule between pictures; sequences to be compared sit one above the other, lined up base for base,
each named on its left, with any difference marked in white (`seqGrid` and `seqRow` in the page script); before sits
directly above after, in the same columns; short buttons; a task that involves a choice poses the problem instead of
naming the answer; the result does not repeat the caption.

## Order of answer options (both Topic 8 simulation pages)

In the source, every multiple-choice task lists the correct option first. The pages must not show them in that order. `optOrder(id, n)` gives each task a fixed, mixed order worked out from the task's identifier, so the order is the same on every visit and does not jump when the panel is redrawn. The radio button's `value` is still the option's place in the source, so a browser check picks the correct option with `input[value="0"]` or by its text, never by where it is shown. `scripts/check-cancer-tab.mjs` fails if the correct option is shown in fewer than three different places across the Core tasks. The same function is in `public/teaching/simulations/gene-technologies/index.html`.

## Cancer tab: methylation is not a mutation

Core task 6 asks what happens to the base sequence when methylation changes. AQA's mark schemes reject an answer that calls methylation a mutation (Paper 2, November 2021, question 06.2; Paper 3, June 2025, question 05.2). The line under the gene panel names the yellow dots as methyl groups, because AQA's question stems write "methyl groups" as well as "methylation".

## Reteach (both Topic 8 simulation pages)

Every task has Reteach beside Hint, under Check, available from the start (site rule U4; Marco, 24 December 2026). It opens a short explanation under the question instead of leaving for a lesson, because these pages save nothing: leaving would lose the model and the answers.

- An explanation belongs to an idea, not a task. `TEACH` (and `TEACHING` on the Gene technologies page) holds the explanations; `IDEA` (and `IDEAS`) says which one each task uses. A new task needs an entry, or `scripts/check-simulation-reteach.mjs` fails.
- Form: a heading, up to four short steps linked by arrows, and one closing line. A fourth item, `true`, makes the steps a plain list, for things that do not follow one from another.
- Hint and Reteach open in place. Do not redraw the panel to open them: that would clear a chosen option that has not been checked, or a written answer.

## Show answer (both Topic 8 simulation pages and the antibiotic simulations)

Follows site rule U3 (Marco, 24 December 2026): it appears 10 seconds after Hint is opened, with no countdown, on its own line under Hint and Reteach. It opens the answer in place and does not mark the task: the student still answers and presses Check. Written tasks have marking points instead, so they have no Show answer. In the antibiotic simulations a question with no hint offers it after a wrong answer.

- For a choice question the answer comes from the correct option and its feedback. For a task done in the model, `HOW` (and `HOWTO` on the Gene technologies page) says what to press, using the words on the buttons. A new model task needs an entry there and in `PRESS` in `scripts/check-simulation-show-answer.mjs`, which follows each answer press by press and fails if the task is not then correct.
