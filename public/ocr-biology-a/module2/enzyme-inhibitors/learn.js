/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How can one small tablet lower the cholesterol in someone’s blood?",
    "model": "Statins are enzyme inhibitors. They bind to an enzyme that liver cells use to make cholesterol. Fewer enzyme–substrate complexes form, so less cholesterol is made. Each inhibitor molecule can stop one enzyme molecule from catalysing many reactions, so only a small amount is needed."
  },
  "takeHome": [
    "Competitive inhibitors bind to the active site. A higher substrate concentration reduces their effect.",
    "Non-competitive inhibitors bind somewhere else and change the shape of the active site. More substrate does not reduce their effect.",
    "In end-product inhibition, the final product of a pathway inhibits an enzyme near the start.",
    "Some enzymes need a cofactor, such as an inorganic ion. A coenzyme is an organic cofactor. A prosthetic group is permanently bound."
  ],
  "sections": [
    {
      "title": "Two types of inhibitor",
      "text": [
        "A <b>competitive inhibitor</b> has a similar shape to the substrate. It fits into the <b>active site</b> and blocks it.",
        "A <b>non-competitive inhibitor</b> binds to another part of the enzyme, the <b>allosteric site</b>. This changes the shape of the active site, so the substrate is no longer complementary."
      ],
      "figure": "Two ways inhibitors reduce activity",
      "question": {
        "ask": "An inhibitor slows a reaction. When much more substrate is added, the rate returns to normal. What type of inhibitor is it?",
        "hint": "Which type fits into the same place as the substrate?",
        "why": "With more substrate, an active site is more likely to meet a substrate molecule than an inhibitor.",
        "options": [
          {
            "text": "Competitive, because the substrate can outcompete it",
            "right": true
          },
          {
            "text": "Non-competitive, because it does not bind to the enzyme",
            "why": "Every inhibitor binds to the enzyme. A non-competitive inhibitor binds away from the active site."
          },
          {
            "text": "Non-competitive, because extra substrate removes it",
            "why": "Extra substrate does not reduce the effect of a non-competitive inhibitor."
          },
          {
            "text": "Competitive, because it changes the active site’s shape",
            "why": "The type is right, but the reason describes a non-competitive inhibitor."
          }
        ]
      },
      "caption": "One inhibitor blocks the active site. The other changes its shape."
    },
    {
      "title": "Reversible, irreversible and end-product",
      "text": [
        "A <b>reversible</b> inhibitor can leave the enzyme, which then works again. An <b>irreversible</b> inhibitor binds permanently, often with covalent bonds.",
        "Cells also control their own enzymes. In <b>end-product inhibition</b>, the final product of a pathway inhibits an enzyme near the start. When there is plenty of product, less is made."
      ],
      "question": {
        "ask": "In a pathway, the final product inhibits the first enzyme. The cell then uses up most of the product. What happens next?",
        "hint": "What happens to the inhibition when there is less of the product?",
        "why": "There is less product to inhibit the enzyme, so more is made.",
        "options": [
          {
            "text": "The pathway speeds up again",
            "right": true
          },
          {
            "text": "The pathway stops completely",
            "why": "The pathway slows when there is a lot of product, not when there is little."
          },
          {
            "text": "The first enzyme is denatured",
            "why": "This inhibition is reversible. The enzyme is not destroyed."
          },
          {
            "text": "The product blocks more enzyme",
            "why": "There is less product now, so less of the enzyme is inhibited."
          }
        ]
      }
    },
    {
      "title": "Medicines and poisons",
      "text": [
        "Many medicines are enzyme inhibitors. <b>Statins</b> inhibit an enzyme that is used to make cholesterol.",
        "Some poisons are inhibitors too. <b>Cyanide</b> inhibits an enzyme in the mitochondria that is needed for aerobic respiration, so cells make much less ATP."
      ],
      "question": {
        "ask": "Cyanide does not bind to the active site of its enzyme. What happens if more substrate is added?",
        "hint": "Is the inhibitor competing with the substrate for the same place?",
        "why": "Cyanide is a non-competitive inhibitor. It does not compete with the substrate, so more substrate does not reduce its effect.",
        "options": [
          {
            "text": "The enzyme stays inhibited",
            "right": true
          },
          {
            "text": "The rate returns to normal",
            "why": "This happens with a competitive inhibitor, because the substrate can outcompete it for the active site."
          },
          {
            "text": "The substrate replaces the cyanide",
            "why": "Cyanide is not in the active site, so the substrate cannot take its place."
          },
          {
            "text": "The enzyme is used up faster",
            "why": "An enzyme is not used up in a reaction."
          }
        ]
      }
    },
    {
      "title": "Cofactors",
      "text": [
        "Some enzymes work only with a non-protein <b>cofactor</b>. Many cofactors are <b>inorganic ions</b>. Amylase needs chloride ions, Cl<sup>−</sup>.",
        "A <b>coenzyme</b> is an organic cofactor. Many are made from vitamins. A <b>prosthetic group</b> is a cofactor that is permanently bound to its enzyme. Carbonic anhydrase has a zinc ion, Zn<sup>2+</sup>, as its prosthetic group."
      ],
      "question": {
        "ask": "What makes the zinc ion in carbonic anhydrase a prosthetic group?",
        "hint": "How is a prosthetic group different from other cofactors?",
        "why": "A prosthetic group is part of the enzyme all the time. Other cofactors bind for a short time.",
        "options": [
          {
            "text": "It is permanently bound to the enzyme",
            "right": true
          },
          {
            "text": "It is an organic molecule made from a vitamin",
            "why": "This describes many coenzymes. Zinc is an inorganic ion."
          },
          {
            "text": "It binds to the active site and blocks it",
            "why": "This describes a competitive inhibitor. The zinc ion helps the enzyme to work."
          },
          {
            "text": "It is made of a chain of amino acids",
            "why": "A prosthetic group is not made of amino acids."
          }
        ]
      }
    },
    {
      "title": "Inactive precursors",
      "text": [
        "Some enzymes are made in an <b>inactive</b> form, called a precursor. They are activated only when and where they are needed.",
        "The pancreas makes <b>trypsinogen</b>. In the small intestine it is changed into <b>trypsin</b>, which digests proteins."
      ],
      "question": {
        "ask": "Why does the pancreas make inactive trypsinogen instead of trypsin?",
        "hint": "What does trypsin break down?",
        "why": "Trypsin breaks down proteins, and the cells that make it are full of proteins.",
        "options": [
          {
            "text": "Active trypsin would digest the pancreas’s own proteins",
            "right": true
          },
          {
            "text": "Trypsinogen digests proteins faster than trypsin",
            "why": "Trypsinogen is inactive, so it does not digest proteins."
          },
          {
            "text": "Trypsin is denatured by the temperature of the body",
            "why": "Trypsin works at body temperature, in the small intestine."
          },
          {
            "text": "The pancreas has no amino acids to make trypsin",
            "why": "Trypsinogen is made of amino acids too."
          }
        ]
      }
    }
  ]
};
