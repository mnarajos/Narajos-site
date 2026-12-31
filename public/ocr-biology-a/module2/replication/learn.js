/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How does a cell copy its DNA without mixing up the order?",
    "model": "The two strands of DNA separate, and each one acts as a template. The bases can pair in only one way: A with T, and C with G. So the bases on the template decide the order of the new nucleotides. Each new molecule has one original strand and one new strand, with the same base sequence as before."
  },
  "takeHome": [
    "DNA helicase unwinds DNA and breaks the hydrogen bonds between the bases.",
    "Free nucleotides pair with the exposed bases. DNA polymerase joins them with phosphodiester bonds.",
    "Replication is semi-conservative: each new molecule has one original strand and one new strand.",
    "Mistakes in copying are rare. They are random, and they can cause mutations."
  ],
  "sections": [
    {
      "title": "Separating the strands",
      "text": [
        "A cell copies its DNA before it divides, so that each new cell receives all the genetic information.",
        "The enzyme <b>DNA helicase</b> unwinds the double helix. It breaks the <b>hydrogen bonds</b> between the complementary bases. The two strands separate, and their bases are exposed."
      ],
      "question": {
        "ask": "Which bonds does DNA helicase break?",
        "hint": "Which bonds hold one strand to the other?",
        "why": "These bonds hold the two strands together. The backbone of each strand stays complete.",
        "options": [
          {
            "text": "Hydrogen bonds between complementary bases",
            "right": true
          },
          {
            "text": "Phosphodiester bonds between nucleotides",
            "why": "These bonds join each strand along its length. Breaking them would cut the strands into pieces."
          },
          {
            "text": "Hydrogen bonds between a sugar and a phosphate",
            "why": "The sugar and the phosphate are joined by covalent bonds."
          },
          {
            "text": "Peptide bonds between complementary bases",
            "why": "Peptide bonds are found in proteins."
          }
        ]
      }
    },
    {
      "title": "Building the new strands",
      "text": [
        "Each original strand is a <b>template</b>. Free DNA nucleotides line up beside it. They form hydrogen bonds with their complementary bases: A with T, and C with G.",
        "<b>DNA polymerase</b> then joins the new nucleotides together. It catalyses condensation reactions that form phosphodiester bonds."
      ],
      "figure": "Base pairing and DNA polymerase",
      "question": {
        "ask": "Part of a template strand reads 3′ TAC GGA 5′. What is the sequence of the new DNA strand?",
        "hint": "Work through one base at a time. Remember that this is DNA.",
        "why": "Each base pairs with its complementary base, and the new strand runs in the opposite direction.",
        "options": [
          {
            "text": "5′ ATG CCT 3′",
            "right": true
          },
          {
            "text": "5′ AUG CCU 3′",
            "why": "Uracil is found in RNA. In DNA, adenine pairs with thymine."
          },
          {
            "text": "5′ TAC GGA 3′",
            "why": "This copies the template. The new strand is complementary to it."
          },
          {
            "text": "5′ GCA TTC 3′",
            "why": "A pairs with T, and C pairs with G."
          }
        ]
      },
      "caption": "Each new nucleotide pairs with a base on the template."
    },
    {
      "title": "One old strand and one new",
      "text": [
        "Each new DNA molecule has <b>one original strand</b> and <b>one new strand</b>. This is why replication is called <b>semi-conservative</b>."
      ],
      "figure": "Semi-conservative replication",
      "question": {
        "ask": "A DNA molecule replicates once. How are the original strands shared between the two new molecules?",
        "hint": "Follow the solid lines in the drawing.",
        "why": "Each original strand is the template for one new strand, and stays with it.",
        "options": [
          {
            "text": "Each new molecule has one original strand",
            "right": true
          },
          {
            "text": "One new molecule has both original strands",
            "why": "This would be conservative replication."
          },
          {
            "text": "Neither new molecule has an original strand",
            "why": "The original strands are the templates. They are not broken down."
          },
          {
            "text": "Each new molecule has two original strands",
            "why": "There are only two original strands, so there is one for each molecule."
          }
        ]
      },
      "caption": "Solid lines are original strands. Dashed lines are new strands."
    },
    {
      "title": "The evidence",
      "text": [
        "Meselson and Stahl grew bacteria with heavy nitrogen, <sup>15</sup>N, so all the DNA was heavy. They then moved the bacteria to light nitrogen, <sup>14</sup>N.",
        "They separated the DNA by density. After one replication there was <b>one intermediate band</b>. After two replications there was an intermediate band and a light band."
      ],
      "figure": "Meselson and Stahl",
      "question": {
        "ask": "After one replication in light nitrogen, there was no heavy band. Which idea does this rule out?",
        "hint": "A heavy band needs DNA with two heavy strands.",
        "why": "If the original molecule had stayed complete, its two heavy strands would still have made a heavy band.",
        "options": [
          {
            "text": "That the original molecule stays complete",
            "right": true
          },
          {
            "text": "That each new molecule has one original strand",
            "why": "This idea predicts one intermediate band, which is what they saw."
          },
          {
            "text": "That bacteria use nitrogen to make their DNA",
            "why": "The bands moved, which shows that the nitrogen was used in the DNA."
          },
          {
            "text": "That DNA has two strands held together by bonds",
            "why": "The results fit well with a molecule that has two strands."
          }
        ]
      },
      "caption": "The position of the DNA in each tube shows how dense it is."
    },
    {
      "title": "Mistakes in copying",
      "text": [
        "DNA replication is very accurate, but sometimes the wrong nucleotide is added. A change in the base sequence is a <b>mutation</b>. These mistakes are <b>random</b> and <b>spontaneous</b>."
      ],
      "question": {
        "ask": "What does it mean to say that these mutations are random?",
        "hint": "Think about what “random” means in everyday life.",
        "why": "A mutation does not happen because the organism needs it.",
        "options": [
          {
            "text": "Nobody can predict where or when one will happen",
            "right": true
          },
          {
            "text": "They happen when an organism needs to adapt",
            "why": "Mutations are not caused by need. Useful ones happen by chance."
          },
          {
            "text": "They happen every time that DNA replicates",
            "why": "Most copying is accurate, and many mistakes are corrected."
          },
          {
            "text": "They always change the organism’s appearance",
            "why": "Many mutations have no effect that can be seen."
          }
        ]
      }
    }
  ]
};
