/* OCR Biology A: hidden working copy; scientific review is in progress. */
window.OcrMeiosisCopy = {
  "concept": {
    "id": "meiosis",
    "title": "Meiosis",
    "spec": "OCR H420 2.1.6(f,g)",
    "needs": [
      "chromut"
    ],
    "key": [
      "Crossing over and independent assortment during meiosis generate <b>genetic variation</b> among daughter cells.",
      "From a diploid starting cell, <b>two nuclear divisions</b> normally produce <b>four haploid</b> daughter cells.",
      "In <b>meiosis I</b>, homologous chromosomes pair up and are separated. In <b>meiosis II</b>, sister chromatids are separated.",
      "Mitosis is one nuclear division; cytokinesis normally produces two genetically identical cells with the parent’s chromosome number.",
      "Before meiosis, DNA replicates in <b>interphase</b>. In <b>prophase I</b>, homologous chromosomes pair and crossing over may occur; in <b>metaphase I</b>, pairs align at the equator. Homologous chromosomes separate in <b>anaphase I</b>, and <b>telophase I</b> produces two haploid nuclei.",
      "In <b>prophase II</b> a spindle forms; in <b>metaphase II</b> chromosomes align at the equator. Sister chromatids separate in <b>anaphase II</b>; <b>telophase II</b> and cytokinesis normally produce four haploid cells."
    ],
    "gate": "Read meiosis diagrams by counting chromosomes and asking: are homologues or chromatids being separated?",
    "st": 2,
    "qs": []
  },
  "takeHome": [
    "Meiosis normally produces four haploid cells from a diploid cell after two nuclear divisions.",
    "In meiosis I, homologous chromosomes separate; in meiosis II, sister chromatids separate.",
    "Crossing over and independent assortment create genetically varied daughter cells."
  ],
  "challenge": {
    "teaching": "<p>Meiosis starts with a diploid cell and normally produces four haploid daughter cells after two nuclear divisions and cytokinesis. In meiosis I, homologous chromosomes pair and are separated. In meiosis II, sister chromatids are separated. Crossing over and independent assortment can produce genetic variation. Mitosis has one nuclear division; cytokinesis normally produces two genetically identical daughter cells with the parent’s chromosome number.</p>",
    "tasks": {
      "me2-count": {
        "route": "challenge",
        "title": "Count the cells",
        "intro": "<p>A diploid cell in a testis undergoes meiosis without errors.</p>",
        "prompt": "How many cells are produced?",
        "kind": "choice",
        "choices": [
          [
            "4",
            "Four haploid cells"
          ],
          [
            "2d",
            "Two diploid cells"
          ],
          [
            "2h",
            "Two haploid cells"
          ],
          [
            "4d",
            "Four diploid cells"
          ]
        ],
        "answer": "4",
        "hints": [
          "Meiosis has two divisions."
        ],
        "correct": "Two nuclear divisions give four haploid cells.",
        "retry": "Think about both nuclear divisions and the chromosome number in the starting cell.",
        "model": "Four haploid cells.",
        "teaching": "<ul><li>Cell division produces daughter cells. If each cell divides again, count the daughter cells produced from every starting cell.</li><li>For example, three cells each dividing once produce six cells.</li></ul>",
        "next": "me2-dog"
      },
      "me2-dog": {
        "route": "challenge",
        "title": "Chromosome number",
        "intro": "<p>A dog’s body cells have 78 chromosomes.</p>",
        "prompt": "How many chromosomes are in a dog’s sperm cell?",
        "kind": "number",
        "answer": 39,
        "tolerance": 0,
        "unitLabel": "chromosomes",
        "hints": [
          "Gametes are haploid."
        ],
        "correct": "⟦78|2⟧ = 39.",
        "retry": "Halve the diploid number.",
        "model": "39.",
        "teaching": "<ul><li>A diploid cell has two sets of chromosomes; a haploid cell has one set.</li><li>For example, in a species with 16 chromosomes in a diploid body cell, a haploid gamete has eight.</li></ul>",
        "next": "me2-which"
      },
      "me2-which": {
        "route": "challenge",
        "title": "Which division?",
        "intro": "<p>In one division, homologous chromosomes are pulled to opposite poles.</p>",
        "prompt": "Which division is this?",
        "kind": "choice",
        "choices": [
          [
            "m1",
            "Meiosis I"
          ],
          [
            "m2",
            "Meiosis II"
          ],
          [
            "mit",
            "Mitosis"
          ],
          [
            "both",
            "Both meiosis I and II"
          ]
        ],
        "answer": "m1",
        "hints": [
          "In meiosis II, chromatids separate."
        ],
        "correct": "Homologous chromosomes separate in meiosis I.",
        "retry": "Sister chromatids separate in meiosis II.",
        "model": "Meiosis I.",
        "teaching": "<ul><li>Homologous chromosomes carry the same genes and form a pair in a diploid cell.</li><li>Sister chromatids are copies within a replicated chromosome. Distinguish separation of homologues from separation of chromatids.</li></ul>",
        "next": "me2-dna"
      },
      "me2-dna": {
        "route": "challenge",
        "title": "DNA content",
        "intro": "<p>A diploid cell in G1 of interphase contains 6.0 pg of DNA. It replicates its DNA and undergoes meiosis. Assume DNA is divided equally at each division.</p>",
        "prompt": "How much DNA is in each cell at the end of meiosis?",
        "kind": "number",
        "answer": 3,
        "tolerance": 0.001,
        "unitLabel": "pg",
        "hints": [
          "12 pg after replication, then halved twice."
        ],
        "correct": "6.0 → 12.0 after replication → 6.0 after meiosis I → 3.0 after meiosis II.",
        "retry": "DNA doubles once and halves twice.",
        "model": "3.0 pg.",
        "teaching": "<ul><li>DNA replication doubles the DNA present before division. Equal division shares that DNA between the cells formed.</li><li>For example, 4 pg doubles to 8 pg; after one equal division each cell has 4 pg.</li></ul>",
        "next": "me2-compare"
      },
      "me2-compare": {
        "route": "challenge",
        "title": "Compare with mitosis",
        "intro": "<p>A student compares normal mitosis and meiosis starting with diploid cells.</p>",
        "prompt": "Give three differences between mitosis and meiosis. (3 marks)",
        "kind": "written",
        "hints": [
          "Number of divisions, number of cells, chromosome number, variation."
        ],
        "criteria": "<p>Review points:</p><ul><li>Mitosis has one nuclear division; meiosis has two.</li><li>Mitosis and cytokinesis normally produce two cells; meiosis and cytokinesis normally produce four.</li><li>From a diploid starting cell, the cells after mitosis and cytokinesis are normally diploid; those after meiosis and cytokinesis are haploid.</li><li>Cells after mitosis and cytokinesis are normally genetically identical; crossing over and independent assortment during meiosis can produce variation.</li></ul><p>Any three differences.</p>",
        "model": "From a diploid starting cell, mitosis and cytokinesis normally produce two genetically identical diploid cells. Meiosis and cytokinesis normally produce four haploid cells; crossing over and independent assortment can generate variation.",
        "teaching": "<ul><li>A replicated chromosome contains two sister chromatids, but chromosome sets and chromatids are not the same count.</li><li>When comparing cell divisions, consider the number of divisions and the chromosome sets in the resulting cells.</li></ul>",
        "next": "me2-why"
      },
      "me2-why": {
        "route": "challenge",
        "title": "Why haploid?",
        "intro": "<p>In a diploid animal, sexual reproduction involves fusion of two gametes.</p>",
        "prompt": "Explain why the gametes are haploid in this animal. (2 marks)",
        "kind": "written",
        "hints": [
          "What happens to chromosome number at fertilisation?"
        ],
        "criteria": "<p>Review points:</p><ul><li>At fertilisation, two gametes fuse, adding their chromosomes together.</li><li>Fusion of haploid gametes restores the diploid number, maintaining the chromosome number in this life cycle.</li></ul>",
        "model": "At fertilisation the chromosomes of two haploid gametes combine. This restores the diploid chromosome number in the zygote.",
        "teaching": "<ul><li>Fertilisation joins genetic material from two gametes.</li><li>Track the number of chromosome sets through fertilisation and across generations.</li></ul>",
        "next": "me2-evaluate"
      },
      "me2-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A student says: “Meiosis is just mitosis twice.”</p>",
        "prompt": "Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "How are chromosomes separated in meiosis I?"
        ],
        "criteria": "<p>Review points:</p><ul><li>For: meiosis II is similar to mitosis, separating sister chromatids.</li><li>Against: in meiosis I homologous chromosomes pair and are separated, unlike mitosis.</li><li>Against: DNA replicates once before both divisions; crossing over and independent assortment can produce variation, and the normal products from a diploid cell are haploid.</li></ul><p>Any three relevant points.</p>",
        "model": "Meiosis II is similar to mitosis because sister chromatids are separated. But in meiosis I homologous chromosomes pair and separate, unlike mitosis, and DNA replicates once before both divisions. Crossing over and independent assortment can generate variation among the haploid cells, so the statement is misleading.",
        "teaching": "<ul><li>Homologous chromosomes carry the same genes; sister chromatids are copies within one replicated chromosome.</li><li>Evaluate a comparison by identifying both a genuine similarity and a difference in what happens.</li></ul>",
        "next": null
      }
    },
    "ids": [
      "me2-count",
      "me2-dog",
      "me2-which",
      "me2-dna",
      "me2-compare",
      "me2-why",
      "me2-evaluate"
    ],
    "previousTask": {
      "me2-dog": "me2-count",
      "me2-which": "me2-dog",
      "me2-dna": "me2-which",
      "me2-compare": "me2-dna",
      "me2-why": "me2-compare",
      "me2-evaluate": "me2-why"
    }
  }
};
