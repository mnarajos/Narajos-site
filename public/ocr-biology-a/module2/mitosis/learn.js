/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Where do the new cells come from when a cut heals?",
    "model": "Cells near the cut go through the cell cycle. In interphase, each cell grows and copies its DNA. In mitosis, the sister chromatids separate, so each new nucleus gets one copy of every chromosome. Then the cytoplasm divides. The new cells are genetically identical to the originals, so they can replace the damaged tissue."
  },
  "takeHome": [
    "In interphase, a cell grows (G<sub>1</sub>), copies its DNA (S) and prepares to divide (G<sub>2</sub>). Checkpoints control the cycle.",
    "The stages of mitosis are prophase, metaphase, anaphase and telophase. Sister chromatids separate in anaphase.",
    "Cytokinesis divides the cytoplasm. Animal cells pinch in, and plant cells build a cell plate.",
    "Mitosis produces two genetically identical cells, for growth, tissue repair and asexual reproduction."
  ],
  "sections": [
    {
      "title": "The cell cycle",
      "text": [
        "Before a cell divides, it goes through <b>interphase</b>. In <b>G<sub>1</sub></b> the cell grows. In <b>S</b> it copies its DNA. In <b>G<sub>2</sub></b> it grows again and prepares to divide. Then come mitosis and cytokinesis.",
        "<b>Checkpoints</b> control the cycle. At the G<sub>1</sub> and G<sub>2</sub> checkpoints, the cell checks for damaged DNA. At the spindle checkpoint, it checks that every chromosome is attached to the spindle."
      ],
      "question": {
        "ask": "A cell’s DNA is damaged by radiation during G<sub>1</sub>. What should happen at the next checkpoint?",
        "hint": "Which stage comes after G<sub>1</sub>?",
        "why": "This stops the damage from being copied and passed on to the new cells.",
        "options": [
          {
            "text": "The cycle stops so that the DNA can be repaired",
            "right": true
          },
          {
            "text": "The cell copies its DNA more quickly than normal",
            "why": "This would copy the damage."
          },
          {
            "text": "The cell goes straight into mitosis without S phase",
            "why": "The new cells would not have enough DNA."
          },
          {
            "text": "The sister chromatids are pulled to opposite poles",
            "why": "This happens in anaphase, much later in the cycle."
          }
        ]
      }
    },
    {
      "title": "Chromosomes before and after copying",
      "text": [
        "Before S phase, each chromosome is a single DNA molecule. After S phase, it is two identical copies, called <b>sister chromatids</b>, joined at the <b>centromere</b>."
      ],
      "figure": "A chromosome before and after DNA replication",
      "question": {
        "ask": "A human body cell has 46 chromosomes. How many chromatids does it have in G<sub>2</sub>, after its DNA has been copied?",
        "hint": "Count the chromatids in the X shape.",
        "why": "Each of the 46 chromosomes is now made of two sister chromatids.",
        "options": [
          {
            "text": "92",
            "right": true
          },
          {
            "text": "46",
            "why": "This is the number of chromosomes. Each one now has two chromatids."
          },
          {
            "text": "23",
            "why": "This is the number of chromosomes in a gamete."
          },
          {
            "text": "184",
            "why": "Each chromosome has two chromatids, not four."
          }
        ]
      },
      "caption": "The two sister chromatids are identical."
    },
    {
      "title": "The four stages",
      "text": [
        "<b>Prophase:</b> chromosomes condense, the nuclear envelope breaks down and the spindle forms.",
        "<b>Metaphase:</b> chromosomes line up at the equator, attached to spindle fibres by their centromeres.",
        "<b>Anaphase:</b> the centromeres divide, and the chromatids are pulled to opposite poles.",
        "<b>Telophase:</b> the chromatids reach the poles, and a new nuclear envelope forms around each set."
      ],
      "figure": "Chromosome movement in mitosis",
      "photo": {
        "src": "/assets/own-photos/root-tip-cells-mitosis-stages.webp",
        "width": 960,
        "height": 1280,
        "alt": "Rows of stained cells in a root tip. Most have a round, dark nucleus. In some, separate chromosomes can be seen.",
        "caption": "A stained root tip. In some cells you can see separate chromosomes.",
        "credit": "<a href=\"/terms/\">Author’s own work</a>"
      },
      "question": {
        "ask": "In a stained cell, two groups of V-shaped chromatids are moving apart. Which stage is this?",
        "hint": "Have the sister chromatids separated yet?",
        "why": "The spindle fibres pull the centromeres first, so the arms trail behind in a V shape.",
        "options": [
          {
            "text": "Anaphase",
            "right": true
          },
          {
            "text": "Prophase",
            "why": "In prophase, the chromosomes condense but have not separated."
          },
          {
            "text": "Metaphase",
            "why": "In metaphase, the chromosomes are in a line at the equator."
          },
          {
            "text": "Telophase",
            "why": "In telophase, the movement has finished and nuclear envelopes form."
          }
        ]
      },
      "caption": "This cell has two chromosomes. Each new nucleus also gets two."
    },
    {
      "title": "Two new cells",
      "text": [
        "In <b>cytokinesis</b>, the cytoplasm divides. In animal cells, the cell surface membrane is pulled inwards until the cell splits. In plant cells, a <b>cell plate</b> forms across the middle and becomes a new cell wall.",
        "In animal cells, <b>centrioles</b> help to organise the spindle. Most plant cells do not have them.",
        "The two new cells are <b>genetically identical</b>. Organisms use mitosis for growth, tissue repair and asexual reproduction."
      ],
      "question": {
        "ask": "Why can’t a plant cell divide by pinching inwards, as an animal cell does?",
        "hint": "What surrounds the membrane of a plant cell?",
        "why": "The wall cannot be pulled in, so a new wall is built across the middle.",
        "options": [
          {
            "text": "It has a rigid cell wall",
            "right": true
          },
          {
            "text": "It has no cell surface membrane",
            "why": "Plant cells have a membrane inside the cell wall."
          },
          {
            "text": "It does not divide its cytoplasm",
            "why": "Plant cells do divide their cytoplasm. They do it with a cell plate."
          },
          {
            "text": "It has no spindle to separate chromosomes",
            "why": "Plant cells form a spindle, usually without centrioles."
          }
        ]
      }
    },
    {
      "title": "When control is lost",
      "text": [
        "If the genes that control the cell cycle mutate, a cell may divide again and again. This forms a <b>tumour</b>. A malignant tumour, or cancer, invades other tissues and can spread. Many cancer treatments work by disrupting the cell cycle.",
        "Bacteria do not divide by mitosis. They divide by <b>binary fission</b>. Viruses are not cells and do not divide. The host cell makes copies of them."
      ],
      "figure": "Localised and invasive growth",
      "question": {
        "ask": "A cancer drug stops spindle fibres from forming. Which cells does it affect most?",
        "hint": "When does a cell need a spindle?",
        "why": "Without a spindle, the chromatids cannot be separated, so the cell cannot divide.",
        "options": [
          {
            "text": "Cells that are dividing",
            "right": true
          },
          {
            "text": "Cells that never divide",
            "why": "These cells do not form a spindle, so the drug has little effect on them."
          },
          {
            "text": "Bacterial cells only",
            "why": "Bacteria divide by binary fission, without a spindle."
          },
          {
            "text": "Cancer cells only",
            "why": "Healthy cells that divide often, such as hair cells, are affected too."
          }
        ]
      },
      "caption": "A benign tumour stays in one place. A malignant tumour invades other tissues."
    }
  ]
};
