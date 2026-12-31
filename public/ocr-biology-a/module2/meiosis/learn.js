/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Why don’t you have twice as many chromosomes as each of your parents?",
    "model": "Gametes are made by meiosis, which halves the number of chromosomes. A human body cell has 46 chromosomes, but an egg cell and a sperm cell have 23 each. When they join at fertilisation, the number returns to 46. Without meiosis, the number would double in every generation."
  },
  "takeHome": [
    "Meiosis produces four haploid cells from one diploid cell. The cells are genetically different.",
    "In meiosis I, homologous chromosomes pair up and then separate.",
    "In meiosis II, sister chromatids separate, as they do in mitosis."
  ],
  "sections": [
    {
      "title": "Halving the number",
      "text": [
        "A <b>diploid</b> cell has two sets of chromosomes, one from each parent. The matching chromosomes are <b>homologous pairs</b>. They have the same genes, but they may have different alleles.",
        "<b>Gametes</b> are <b>haploid</b>. They have one set. At fertilisation, two haploid gametes join and form a diploid cell."
      ],
      "photo": {
        "src": "/assets/catchup-photos/human-male-chromosomes-in-pairs.webp",
        "width": 960,
        "height": 835,
        "alt": "Human chromosomes arranged in 23 numbered pairs. The last pair is X and Y.",
        "caption": "The 46 chromosomes from one human cell, arranged in homologous pairs.",
        "credit": "Photograph: <a href=\"https://wellcomecollection.org/works/zd7rdetc\">Wessex Regional Genetics Centre</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>"
      },
      "question": {
        "ask": "A cat has 38 chromosomes in each body cell. How many are in one of its sperm cells?",
        "hint": "Is a sperm cell haploid or diploid?",
        "why": "A sperm cell is haploid, so it has one chromosome from each pair.",
        "options": [
          {
            "text": "19",
            "right": true
          },
          {
            "text": "38",
            "why": "This is the diploid number. A sperm cell is haploid."
          },
          {
            "text": "76",
            "why": "Meiosis halves the number. It does not double it."
          },
          {
            "text": "23",
            "why": "This is the haploid number in humans, not in cats."
          }
        ]
      }
    },
    {
      "title": "Meiosis I",
      "text": [
        "The DNA replicates in interphase, before meiosis begins.",
        "In <b>prophase I</b>, homologous chromosomes pair up, and <b>crossing over</b> can happen. In <b>metaphase I</b>, the pairs line up at the equator. In <b>anaphase I</b>, the <b>homologous chromosomes separate</b>. Two haploid cells form."
      ],
      "figure": "What separates?",
      "question": {
        "ask": "What separates in anaphase I?",
        "hint": "What pairs up in prophase I?",
        "why": "One chromosome from each pair goes to each pole. Its two chromatids stay joined.",
        "options": [
          {
            "text": "Homologous chromosomes",
            "right": true
          },
          {
            "text": "Sister chromatids",
            "why": "These separate in anaphase II."
          },
          {
            "text": "Complementary DNA strands",
            "why": "These separate in DNA replication."
          },
          {
            "text": "Daughter cells",
            "why": "These separate in cytokinesis."
          }
        ]
      },
      "caption": "The two colours show which parent each chromosome came from."
    },
    {
      "title": "Meiosis II",
      "text": [
        "The DNA does not replicate again.",
        "In <b>metaphase II</b>, the chromosomes line up at the equator. In <b>anaphase II</b>, the <b>sister chromatids separate</b>. The final result is <b>four haploid cells</b>."
      ],
      "figure": "Two meiotic divisions",
      "question": {
        "ask": "A cell has 8 chromosomes at the start of meiosis. How many chromosomes are in each of the four cells at the end?",
        "hint": "In which division is the chromosome number halved?",
        "why": "Meiosis I halves the number from 8 to 4. In meiosis II the chromatids separate, so the number stays at 4.",
        "options": [
          {
            "text": "4",
            "right": true
          },
          {
            "text": "2",
            "why": "The number is halved once, in meiosis I. It is not halved again."
          },
          {
            "text": "8",
            "why": "This would be the result of mitosis."
          },
          {
            "text": "16",
            "why": "This counts all the chromatids after DNA replication."
          }
        ]
      },
      "caption": "One homologous pair is shown. Crossing over is not drawn."
    },
    {
      "title": "Meiosis or mitosis?",
      "text": [
        "Compare the two types of division."
      ],
      "table": "<table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Mitosis</th><th scope=\"col\">Meiosis</th></tr></thead><tbody><tr><th scope=\"row\">divisions</th><td>one</td><td>two</td></tr><tr><th scope=\"row\">cells formed</th><td>two</td><td>four</td></tr><tr><th scope=\"row\">chromosome number</th><td>stays the same</td><td>halved</td></tr><tr><th scope=\"row\">genetically</th><td>identical</td><td>different</td></tr></tbody></table>",
      "question": {
        "ask": "A plant cell divides and forms two genetically identical diploid cells. How did it divide?",
        "hint": "Count the cells, and check whether they are identical.",
        "why": "Mitosis gives two identical cells with the same number of chromosomes as the original.",
        "options": [
          {
            "text": "By mitosis",
            "right": true
          },
          {
            "text": "By meiosis I only",
            "why": "The two cells formed in meiosis I are haploid, and they are not identical."
          },
          {
            "text": "By meiosis I and meiosis II",
            "why": "This gives four haploid cells."
          },
          {
            "text": "By fertilisation",
            "why": "In fertilisation, two cells join. They do not divide."
          }
        ]
      }
    }
  ]
};
