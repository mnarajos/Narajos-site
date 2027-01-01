/* Original OCR Biology A Challenge questions. */
window.OcrCellChallenge = {
  "teaching": "<p>Active transport moves substances against their concentration gradient using carrier proteins and energy from ATP. Co-transport can use an ion gradient maintained by active transport. Endocytosis and exocytosis move materials in vesicles across the cell surface membrane.</p>",
  "tasks": {
    "ac-new-gradient": {
      "teaching": "<ul><li>Diffusion is net movement down a concentration gradient and does not require ATP directly.</li><li>Compare the starting concentrations and the direction in which the substance must move.</li></ul>",
      "route": "challenge",
      "title": "Against the gradient",
      "intro": "<p>A root hair cell has a higher concentration of nitrate ions than the soil solution.</p>",
      "prompt": "Which process can move nitrate ions into the cell against this concentration gradient?",
      "hints": [
        "Which process can move a solute against its concentration gradient?"
      ],
      "kind": "choice",
      "choices": [
        [
          "active",
          "Active transport through a carrier"
        ],
        [
          "simple",
          "Simple diffusion through the bilayer"
        ],
        [
          "facilitated",
          "Facilitated diffusion down the gradient"
        ],
        [
          "osmosis",
          "Osmosis through the membrane"
        ]
      ],
      "answer": "active",
      "correct": "Active transport uses carrier proteins and energy from ATP to move ions against their concentration gradient.",
      "retry": "Compare the direction of movement with the concentration gradient.",
      "model": "Active transport uses carrier proteins and energy from ATP to move ions against their concentration gradient.",
      "next": "ac-new-atp"
    },
    "ac-new-atp": {
      "teaching": "<ul><li>Cells can couple energy transfers to processes that would not proceed in the same way on their own.</li><li>When evaluating an inhibitor, use the stated assumptions about other conditions.</li></ul>",
      "route": "challenge",
      "title": "Effect of an inhibitor",
      "intro": "<p>A treatment lowers ATP availability. Assume the membrane remains intact and other conditions stay the same.</p>",
      "prompt": "Explain why active ion uptake may decrease. (2 marks)",
      "hints": [
        "What does an active transport carrier require?"
      ],
      "kind": "written",
      "criteria": "<ul><li>Less ATP is available to provide energy for transport.</li><li>Fewer ions are moved against their concentration gradient per unit time.</li></ul>",
      "model": "With less ATP available, less energy is supplied to active transport, so fewer ions are transported against their gradient per unit time.",
      "next": "ac-new-table"
    },
    "ac-new-table": {
      "teaching": "<ul><li>A decrease is the original value minus the later value.</li><li>For example, a fall from 25 to 9 is a decrease of 16 units.</li></ul>",
      "route": "challenge",
      "title": "Compare uptake",
      "intro": "<p>Simulated uptake is 18 arbitrary units without an inhibitor and 6 with it.</p>",
      "prompt": "Calculate the decrease in uptake in arbitrary units.",
      "hints": [
        "Subtract the uptake with inhibitor from uptake without it."
      ],
      "kind": "number",
      "answer": 12,
      "tolerance": 0,
      "unitLabel": "arbitrary units",
      "correct": "18 − 6 = 12 arbitrary units.",
      "retry": "Subtract the two measurements.",
      "model": "12",
      "next": "ac-new-carrier"
    },
    "ac-new-carrier": {
      "teaching": "<ul><li>Molecular interactions depend on complementary features.</li><li>For example, an enzyme can bind particular substrates but not every molecule it encounters.</li></ul>",
      "route": "challenge",
      "title": "Carrier specificity",
      "intro": "<p>Two ions have different shapes and charges. A particular carrier transports one of them.</p>",
      "prompt": "Why does the carrier not necessarily transport the other ion?",
      "hints": [
        "Think about the carrier’s binding site."
      ],
      "kind": "choice",
      "choices": [
        [
          "binding",
          "Its binding site is complementary to particular ions"
        ],
        [
          "lipid",
          "Every ion passes directly through the bilayer"
        ],
        [
          "energy",
          "Only the other ion contains ATP"
        ],
        [
          "vesicle",
          "The carrier is a vesicle"
        ]
      ],
      "answer": "binding",
      "correct": "A carrier has a binding site with features that allow particular substances to bind.",
      "retry": "Consider how the shape and chemical properties of a binding site affect binding.",
      "model": "A carrier has a binding site with features that allow particular substances to bind.",
      "next": "ac-new-cotransport"
    },
    "ac-new-cotransport": {
      "teaching": "<ul><li>A concentration gradient reflects unequal distribution of a substance across a membrane.</li><li>Coupling links two processes so that a change associated with one can drive the other.</li></ul>",
      "route": "challenge",
      "title": "Coupled transport",
      "intro": "<p>A cell maintains a sodium ion gradient using an ATP-driven pump. Sodium then moves down its gradient through a co-transporter while glucose moves into the cell against its concentration gradient.</p>",
      "prompt": "Explain how the sodium gradient allows glucose uptake. (2 marks)",
      "hints": [
        "Consider the direction of movement of each substance."
      ],
      "kind": "written",
      "criteria": "<ul><li>Sodium moves down its electrochemical gradient through the co-transporter.</li><li>This movement is coupled to glucose movement against its concentration gradient.</li></ul>",
      "model": "Sodium moves down its electrochemical gradient through the co-transporter, coupled to glucose movement against its concentration gradient.",
      "next": "ac-new-endo"
    },
    "ac-new-endo": {
      "teaching": "<ul><li>Vesicles are small membrane-bound compartments that can carry material.</li><li>When comparing vesicle processes, track whether the material starts inside or outside the cell.</li></ul>",
      "route": "challenge",
      "title": "Into a vesicle",
      "intro": "<p>A cell takes in a large particle by engulfing it in a section of cell surface membrane.</p>",
      "prompt": "Which process is described?",
      "hints": [
        "Does the vesicle bring material into or out of the cell?"
      ],
      "kind": "choice",
      "choices": [
        [
          "endo",
          "Endocytosis"
        ],
        [
          "exo",
          "Exocytosis"
        ],
        [
          "osmosis",
          "Osmosis"
        ],
        [
          "diff",
          "Simple diffusion"
        ]
      ],
      "answer": "endo",
      "correct": "During endocytosis the membrane encloses material and a vesicle enters the cell.",
      "retry": "Consider the direction in which the vesicle carries material.",
      "model": "During endocytosis the membrane encloses material and a vesicle enters the cell.",
      "next": "ac-new-explain"
    },
    "ac-new-explain": {
      "teaching": "<ul><li>A vesicle has a membrane around its contents and can move through the cell.</li><li>Trace the contents from the vesicle to their final location and consider the membranes involved.</li></ul>",
      "route": "challenge",
      "title": "Secretion",
      "intro": "<p>A secretory cell releases a protein outside the cell in a vesicle.</p>",
      "prompt": "Describe how exocytosis releases the protein. (2 marks)",
      "hints": [
        "What happens when the vesicle reaches the cell surface membrane?"
      ],
      "kind": "written",
      "criteria": "<ul><li>The vesicle membrane fuses with the cell surface membrane.</li><li>The contents are released outside the cell.</li></ul>",
      "model": "The vesicle membrane fuses with the cell surface membrane and the protein is released outside the cell."
    }
  },
  "first": "ac-new-gradient"
};
