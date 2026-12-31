/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Why do brothers and sisters look different if they have the same parents?",
    "model": "Each egg cell and each sperm cell is genetically different. In meiosis I, homologous pairs line up at random, so each gamete gets a different mixture of chromosomes. Crossing over makes new combinations of alleles on the chromosomes. Then any sperm can fertilise any egg. So each child gets a different combination of alleles."
  },
  "takeHome": [
    "Independent assortment: homologous pairs line up at random in metaphase I, so gametes get different combinations of chromosomes.",
    "Crossing over: non-sister chromatids swap sections in prophase I, which makes new combinations of alleles.",
    "With n homologous pairs, independent assortment gives 2<sup>n</sup> different combinations of chromosomes.",
    "Random fertilisation increases genetic variation further."
  ],
  "sections": [
    {
      "title": "Independent assortment",
      "text": [
        "In metaphase I, each homologous pair lines up at the equator. Either chromosome of the pair can face either pole, and it is <b>random</b>.",
        "Each pair lines up <b>independently</b> of the others. So each gamete can get a different combination of maternal and paternal chromosomes."
      ],
      "figure": "Independent segregation",
      "name": "Independent assortment",
      "question": {
        "ask": "What is independent assortment?",
        "hint": "What lines up at the equator in meiosis I?",
        "why": "This decides which chromosome of each pair goes to each pole.",
        "options": [
          {
            "text": "The random lining up of homologous pairs in metaphase I",
            "right": true
          },
          {
            "text": "The random swapping of sections between chromatids in prophase I",
            "why": "This is crossing over."
          },
          {
            "text": "The random joining of a sperm cell and an egg cell",
            "why": "This is random fertilisation."
          },
          {
            "text": "The random lining up of single chromosomes in mitosis",
            "why": "Homologous chromosomes do not pair in mitosis."
          }
        ]
      },
      "caption": "The two colours show which parent each chromosome came from. Each arrangement gives different gametes. The ends of the long pair have crossed over."
    },
    {
      "title": "Crossing over",
      "text": [
        "In prophase I, homologous chromosomes lie side by side. Their chromatids can break and rejoin at points called <b>chiasmata</b>.",
        "Matching sections are swapped between <b>non-sister chromatids</b>. This makes <b>new combinations of alleles</b> on a chromatid."
      ],
      "figure": "Crossing over",
      "question": {
        "ask": "Why does swapping sections between two sister chromatids not produce variation?",
        "hint": "How are sister chromatids made?",
        "why": "They are identical copies, so swapping matching sections changes nothing.",
        "options": [
          {
            "text": "Sister chromatids have the same alleles",
            "right": true
          },
          {
            "text": "Sister chromatids are on different chromosomes",
            "why": "Sister chromatids are part of the same chromosome."
          },
          {
            "text": "Sister chromatids have different genes",
            "why": "They are copies, so their genes are the same."
          },
          {
            "text": "Sister chromatids separate in meiosis I",
            "why": "They separate in meiosis II. When they separate does not explain it."
          }
        ]
      },
      "caption": "Matching sections are swapped. Only two of the four chromatids are drawn."
    },
    {
      "title": "Counting combinations",
      "text": [
        "If there are <b>n</b> homologous pairs, independent assortment can produce <b>2<sup>n</sup></b> different combinations of chromosomes in the gametes.",
        "Crossing over makes the real number much larger."
      ],
      "example": [
        "A fruit fly has 3 large homologous pairs.",
        "Number of combinations = 2<sup>n</sup>",
        "Number of combinations = 2<sup>3</sup> = 8"
      ],
      "question": {
        "ask": "An organism has 4 homologous pairs. How many different combinations of chromosomes can independent assortment give?",
        "hint": "n is the number of pairs. Work out 2<sup>n</sup>.",
        "why": "2<sup>4</sup> = 2 × 2 × 2 × 2 = 16",
        "options": [
          {
            "text": "16",
            "right": true
          },
          {
            "text": "8",
            "why": "This is 2 × 4. The formula is 2<sup>n</sup>, which means 2 multiplied by itself 4 times."
          },
          {
            "text": "4",
            "why": "This is the number of pairs. Each pair can line up in two ways."
          },
          {
            "text": "256",
            "why": "This uses 8 chromosomes. Use the number of pairs."
          }
        ]
      }
    },
    {
      "title": "Random fertilisation",
      "text": [
        "Any sperm can fertilise any egg. If each parent can make 2<sup>n</sup> combinations, the number of possible combinations in the offspring is <b>(2<sup>n</sup>)<sup>2</sup></b>."
      ],
      "figure": "Possible combinations",
      "question": {
        "ask": "Each parent has 2 homologous pairs. How many combinations of chromosomes are possible in the offspring, ignoring crossing over?",
        "hint": "Count the boxes in the grid.",
        "why": "Each parent makes 2<sup>2</sup> = 4 combinations, and 4 × 4 = 16.",
        "options": [
          {
            "text": "16",
            "right": true
          },
          {
            "text": "4",
            "why": "This is the number of combinations in the gametes of one parent."
          },
          {
            "text": "8",
            "why": "This adds the two parents together. Each sperm can meet any egg, so multiply."
          },
          {
            "text": "32",
            "why": "4 × 4 = 16. Check the multiplication."
          }
        ]
      },
      "caption": "Each parent can make four types of gamete."
    }
  ]
};
