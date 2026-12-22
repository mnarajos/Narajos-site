# F172 Genetics: Revise questions and their Learn sources

Written to `claude/question-audit-checklist.md` (project doc). Each Revise question records the Learn input it tests, its CRAS demand (Complexity, Resources, Abstractness, Strategy: L, M or H) and its support stage (recognise, complete, produce, transfer).

26 questions first tested content the F172 Learn pages did not teach. They were kept, and the missing teaching was added to the lessons in `public/human-biology/teaching-flow-f172-gaps.js` (an input and a check each, before the final written question). Every question now has a Learn source.

| Question | Area | Format | Support | CRAS | Learn source |
| --- | --- | --- | --- | --- | --- |
| f172-r-a1-allele | 1 | single | recognise | C:L R:M A:L S:L | f172/a1#gene |
| f172-r-a1-homologous | 1 | single | recognise | C:M R:M A:M S:L | f172/a1#gene |
| f172-r-a1-meiosis-order | 1 | order | complete | C:M R:M A:M S:M | f172/a1#meiosis |
| f172-r-a1-mitosis-alleles | 1 | single | recognise | C:M R:M A:M S:L | f172/a1#mitosis |
| f172-r-a1-sort-division | 1 | sort | complete | C:M R:H A:M S:M | f172/a1#meiosis |
| f172-r-a1-dna | 1 | single | recognise | C:L R:H A:M S:L | f172/a1#dna |
| f172-r-a1-transcription | 1 | short | complete | C:L R:H A:M S:L | f172/a1#dna |
| f172-r-a1-expression | 1 | single | produce | C:M R:H A:H S:M | f172/a1#expression |
| f172-r-a1-environment | 1 | single | produce | C:M R:M A:M S:M | f172/a1#expression |
| f172-r-a1-variants-evolution | 1 | single | produce | C:M R:M A:M S:M | f172/1.3.1.evolution#source |
| f172-r-a1-national-limits | 1 | single | produce | C:M R:M A:M S:M | f172/1.3.2.nationaldata#compare |
| f172-r-a1-crossing | 1 | written | transfer | C:H R:M A:H S:H | f172/a1#variation |
| f172-r-a2-genotype | 2 | single | recognise | C:L R:M A:L S:L | f172/a2#genotype |
| f172-r-a2-square | 2 | number | complete | C:M R:M A:L S:L | f172/a2#square |
| f172-r-a2-conditional | 2 | short | produce | C:H R:M A:M S:M | f172/a2#conditional |
| f172-r-a2-codominance | 2 | single | recognise | C:M R:H A:M S:L | f172/a2#patterns |
| f172-r-a2-sexlinked | 2 | single | produce | C:H R:H A:M S:M | f172/a2#patterns |
| f172-r-a2-sort-pattern | 2 | sort | complete | C:H R:H A:M S:M | f172/a2#pedigree |
| f172-r-a2-mutation | 2 | single | recognise | C:M R:H A:M S:L | f172/a2#mutation |
| f172-r-a2-frameshift | 2 | single | produce | C:H R:H A:H S:M | f172/a2#mutation |
| f172-r-a2-chromosome | 2 | single | recognise | C:M R:H A:M S:L | f172/a2#mutation |
| f172-r-a2-polygenic | 2 | written | transfer | C:H R:M A:H S:H | f172/a2#mutation |
| f172-r-a3-scope | 3 | single | recognise | C:L R:L A:M S:L | f172/a3#worked |
| f172-r-a3-counsel | 3 | single | recognise | C:L R:M A:M S:L | f172/a3#consent |
| f172-r-a3-before-after | 3 | sort | complete | C:M R:M A:M S:L | f172/a3#consent |
| f172-r-a3-uncertain | 3 | single | produce | C:M R:M A:H S:M | f172/a3#tests |
| f172-r-a3-family | 3 | single | produce | C:M R:H A:H S:M | f172/a3#privacy |
| f172-r-a3-screen | 3 | single | recognise | C:M R:H A:M S:L | f172/a3#timing |
| f172-r-a3-newborn | 3 | single | produce | C:M R:H A:M S:M | f172/a3#timing |
| f172-r-a3-pgd | 3 | single | produce | C:H R:H A:H S:M | f172/a3#timing |
| f172-r-a3-insurance | 3 | written | transfer | C:H R:M A:H S:H | f172/a3#privacy |
| f172-r-a4-aim | 4 | single | recognise | C:L R:M A:M S:L | f172/a4#methods |
| f172-r-a4-somatic | 4 | single | recognise | C:M R:M A:H S:L | f172/a4#worked |
| f172-r-a4-protein | 4 | order | complete | C:M R:M A:M S:M | f172/a4#worked |
| f172-r-a4-delivery | 4 | single | produce | C:M R:M A:H S:M | f172/a4#methods |
| f172-r-a4-exvivo | 4 | single | produce | C:M R:H A:H S:M | f172/a4#delivery |
| f172-r-a4-engineering | 4 | single | recognise | C:M R:H A:M S:L | f172/a4#engineering |
| f172-r-a4-editing | 4 | single | produce | C:H R:H A:H S:M | f172/a4#engineering |
| f172-r-a4-germline | 4 | written | transfer | C:H R:M A:H S:H | f172/a4#delivery |
| f172-r-a3-chromtest | 3 | single | recognise | C:M R:H A:M S:L | f172/a3#kinds |
| f172-r-a3-predictive | 3 | single | produce | C:M R:H A:H S:M | f172/a3#kinds |
| f172-r-a4-invivo | 4 | single | recognise | C:M R:H A:M S:L | f172/a4#delivery |
| f172-r-a4-match | 4 | match | complete | C:M R:M A:M S:L | f172/a4#methods |
| f172-r-a4-immune | 4 | single | produce | C:H R:H A:H S:M | f172/a4#delivery |
| f172-r-a4-benefit-risk | 4 | sort | complete | C:M R:M A:H S:M | f172/a4#delivery |
| f172-r-a2-chi-expected | 2 | single | produce | C:M R:M A:M S:M | f172/2.1.2.chisquare#expected |
| f172-r-a2-chi-conclude | 2 | single | produce | C:M R:M A:M S:M | f172/2.1.2.chisquare#test |
| f172-r-a2-mutation-type | 2 | single | produce | C:M R:M A:M S:M | f172/2.2.1.genemutations#types |
| f172-r-a2-mutation-frameshift | 2 | single | produce | C:M R:M A:M S:M | f172/2.2.1.genemutations#effects |
| f172-r-a2-acquired-cell | 2 | single | produce | C:M R:M A:M S:M | f172/2.2.2.acquired#kinds |
| f172-r-a2-disorder-class | 2 | single | produce | C:M R:M A:M S:M | f172/2.3.1.pedigrees#classes |
| f172-r-a2-xlinked-dominant | 2 | single | produce | C:M R:M A:M S:M | f172/2.3.1.pedigrees#xlinked |
| f172-r-a2-mutagen | 2 | single | produce | C:M R:M A:M S:M | f172/2.2.2.acquired#causes |
| f172-r-a2-mutation-phenotype | 2 | single | produce | C:M R:M A:M S:M | f172/2.2.2.acquired#causes |
| f172-r-a3-biochemical-test | 3 | single | produce | C:M R:M A:M S:M | f172/a3#kinds |

## Diagrams for the added teaching

Original schematics, checked against the diagram standard (one idea each, labels beside parts, no colour-only meaning, 14 px minimum text) and rendered at 320 and 390 px:

- `f172-base-pairing.svg` (f172/a1, DNA): A–T and C–G pairing and transcription of the template strand into mRNA with U.
- `f172-x-linked-cross.svg` (f172/a2, codominance and sex linkage): carrier mother × unaffected father; half of the sons affected.
- `f172-substitution-insertion.svg` (f172/a2, mutations): one codon changed by a substitution; every later codon changed by an insertion.
- `f172-in-vivo-ex-vivo.svg` (f172/a4, delivery): where cells are treated; ex vivo cells can be checked first; both somatic.

The pedigree, testing, privacy, expression, variation and engineering inputs remain text only.
- `f172-pedigree-patterns.svg` (f172/a2, reading a pedigree): unaffected parents with an affected child (fits recessive) and affected in every generation (fits dominant), with a key.
- `f172-crossing-over.svg` (f172/a1, variation): homologues swap matching sections, giving new combinations; independent assortment of 23 pairs gives over 8 million kinds of gamete.

## Photograph for gene expression

- `hb-himalayan-kits.webp` (f172/a1, expression): two Himalayan rabbit kits, one chilled and one kept warm. "Chilled and Warm Himalayan rabbit kits.JPG" by SableSteel on Wikimedia Commons, CC BY-SA 3.0. Resized and converted to WebP. The added sentence that the pigment enzyme works only in cool skin is supported by general descriptions of acromelanism and the Himalayan rabbit and cat colour points.
