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
      "Compare with mitosis: one division normally produces two genetically identical cells with the same chromosome number as the parent cell.",
      "Before meiosis, DNA replicates in <b>interphase</b>. In <b>prophase I</b>, homologous chromosomes pair and crossing over may occur; in <b>metaphase I</b>, pairs align at the equator. Homologous chromosomes separate in <b>anaphase I</b>, and <b>telophase I</b> produces two haploid nuclei.",
      "In <b>prophase II</b> a spindle forms; in <b>metaphase II</b> chromosomes align at the equator. Sister chromatids separate in <b>anaphase II</b>; <b>telophase II</b> and cytokinesis normally produce four haploid cells."
    ],
    "gate": "Read meiosis diagrams by counting chromosomes and asking: are homologues or chromatids being separated?",
    "st": 2,
    "qs": []
  },
  "takeHome": [
    "Meiosis normally gives four haploid daughter cells from a diploid cell after two nuclear divisions.",
    "In meiosis I, homologous chromosomes pair up and are separated; in meiosis II, sister chromatids are separated.",
    "Crossing over and independent assortment generate genetic variation among the daughter cells; mitosis normally gives two genetically identical cells with the same chromosome number as the parent."
  ],
  "challenge": {
    "teaching": "<p>Meiosis starts with a diploid cell and normally produces four haploid daughter cells in two nuclear divisions. In meiosis I, homologous chromosomes pair and are separated. In meiosis II, sister chromatids are separated. Crossing over and independent assortment produce genetic variation. Mitosis has one division, producing two genetically identical cells with the same chromosome number as the parent.</p>",
    "tasks": {
      "me2-count": {
        "route": "challenge",
        "title": "Count the cells",
        "intro": "<p>One cell in a testis undergoes meiosis.</p>",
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
        "retry": "Mitosis gives two diploid cells.",
        "model": "Four haploid cells.",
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
        "next": "me2-dna"
      },
      "me2-dna": {
        "route": "challenge",
        "title": "DNA content",
        "intro": "<p>A diploid cell in early interphase contains 6.0 pg of DNA. It replicates its DNA and undergoes meiosis.</p>",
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
        "next": "me2-compare"
      },
      "me2-compare": {
        "route": "challenge",
        "title": "Compare with mitosis",
        "intro": "<p>A student is comparing mitosis and meiosis.</p>",
        "prompt": "Give three differences between mitosis and meiosis. (3 marks)",
        "kind": "written",
        "hints": [
          "Number of divisions, number of cells, chromosome number, variation."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Mitosis has one division; meiosis has two.</li><li>Mitosis produces two cells; meiosis four.</li><li>Mitosis cells are diploid / same number as parent; meiosis cells are haploid.</li><li>Mitosis cells are genetically identical; meiosis cells are genetically different (crossing over, independent assortment).</li></ul><p>Any three.</p>",
        "model": "Mitosis has one division producing two diploid, genetically identical cells. Meiosis has two divisions producing four haploid cells that are genetically different because of crossing over and independent assortment.",
        "next": "me2-why"
      },
      "me2-why": {
        "route": "challenge",
        "title": "Why haploid?",
        "intro": "<p>Sexual reproduction involves the fusion of two gametes.</p>",
        "prompt": "Explain why gametes must be haploid. (2 marks)",
        "kind": "written",
        "hints": [
          "What happens to chromosome number at fertilisation?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>At fertilisation, two gametes fuse, adding their chromosomes together.</li><li>Haploid gametes restore the diploid number, so chromosome number stays the same each generation.</li></ul>",
        "model": "At fertilisation the chromosomes of two gametes combine. Because each gamete is haploid, the zygote is diploid, so the chromosome number stays constant from generation to generation.",
        "next": "me2-evaluate"
      },
      "me2-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A student says: “Meiosis is just mitosis twice.”</p>",
        "prompt": "Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "What happens in meiosis I that never happens in mitosis?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: meiosis II is similar to mitosis, separating sister chromatids.</li><li>Against: in meiosis I homologous chromosomes pair and are separated, which does not happen in mitosis.</li><li>Against: DNA is replicated only once / crossing over and independent assortment produce variation; the products are haploid, not identical.</li></ul><p>Any three.</p>",
        "model": "Meiosis II is similar to mitosis because sister chromatids are separated. But in meiosis I homologous chromosomes pair and separate, which never happens in mitosis, and DNA replicates only once before both divisions. Crossing over and independent assortment make the four haploid cells genetically different, so the statement is wrong.",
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
