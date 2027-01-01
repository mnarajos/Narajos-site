/* OCR Biology A: hidden working copy; scientific review is in progress. */
window.OcrCellCopy = {
  "family": {
    "id": "a2mitindex",
    "title": "Root-tip squash and mitotic index",
    "topics": [
      "a2"
    ],
    "papers": [
      "p1",
      "p3"
    ],
    "principle": "Prepare a thin, stained layer of root-tip cells, count the cells in mitosis, and divide by the total counted to find the mitotic index.",
    "keyFigure": "ALevelCatchupFigures:mitindex/2",
    "stepFigures": [
      null,
      "ALevelCatchupFigures:mitindex/0",
      "ALevelCatchupFigures:mitindex/1",
      "ALevelCatchupFigures:mitindex/2",
      "ALevelCatchupFigures:mitindex/2",
      "ALevelCatchupFigures:mitindex/2",
      null
    ],
    "stepHeadings": [
      "",
      "Why root tips",
      "Preparing the squash",
      "Mitotic index",
      "Using the index",
      "Put it together",
      "Try another"
    ],
    "model": [
      "",
      "The tip of a root (the meristem) has many cells dividing, so you can see cells in each stage of mitosis.",
      "Put the tip in hydrochloric acid to separate the cells. Rinse, stain (for example with toluidine blue) so chromosomes show, then press the coverslip straight down to make one layer of cells. When observing a stained root-tip preparation, draw and label cells showing the stages you can identify. Use clear single lines, draw only structures visible in the observation, and record the specimen and magnification or scale.",
      "Mitotic index = ⟦number of cells in mitosis|total number of cells counted⟧.",
      "For a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions in the cycle, the fraction in mitosis can estimate the fraction of the cycle spent in mitosis.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers. Use the same assumptions."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "In which stage are chromosomes lined up at the equator?",
        "options": [
          [
            "Metaphase",
            ""
          ],
          [
            "Anaphase",
            "In anaphase chromatids move apart."
          ],
          [
            "Interphase",
            "In interphase individual chromosomes are not usually distinguishable with a light microscope."
          ],
          [
            "Telophase",
            "Nuclear envelopes reform during telophase."
          ]
        ],
        "answer": 0,
        "why": "Metaphase: M for middle.",
        "hints": [
          "Compare chromosome alignment with what happens when chromatids separate."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why use the tip of a root?",
        "options": [
          [
            "Many of its cells are dividing",
            ""
          ],
          [
            "Its cells are largest",
            "Size is not the reason."
          ],
          [
            "It has chloroplasts",
            "Root tips are used because many cells divide there."
          ],
          [
            "All its cells are in interphase",
            "Root tips contain many dividing cells."
          ]
        ],
        "answer": 0,
        "why": "The meristem has many dividing cells.",
        "hints": [
          "Where does growth happen?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why is the root tip squashed?",
        "options": [
          [
            "To make a single layer of cells",
            ""
          ],
          [
            "To stain the chromosomes",
            "The stain does that."
          ],
          [
            "To kill the cells",
            "Squashing spreads the cells out."
          ],
          [
            "To increase the magnification",
            "The microscope lenses control magnification."
          ]
        ],
        "answer": 0,
        "why": "One layer lets light through and stops cells overlapping.",
        "hints": [
          "What would overlapping cells do?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "In a field of view, 12 out of 80 cells are in mitosis. What is the mitotic index?",
        "answer": 0.15,
        "why": "⟦12|80⟧ = 0.15.",
        "hints": [
          "Divide cells in mitosis by the total."
        ],
        "numberFeedback": {
          "6.67": "That is ⟦80|12⟧. Divide the other way.",
          "0.17": "Divide by the total (80), not by the cells not in mitosis."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why count cells in several fields of view?",
        "options": [
          [
            "To get a representative sample",
            ""
          ],
          [
            "To make the index larger",
            "Counting more does not aim to change the value."
          ],
          [
            "Because cells move",
            "The cells are fixed and stained."
          ],
          [
            "To make chromosomes replicate",
            "The tissue is already prepared and stained."
          ]
        ],
        "answer": 0,
        "why": "More fields give a more representative count.",
        "hints": [
          "One field might be unusual."
        ]
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "A cell cycle lasts 20 hours. A student counts 200 cells, of which 30 are in mitosis. Estimate the time spent in mitosis, in hours. Assume a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions in the cycle.",
        "answer": 3,
        "why": "Index = ⟦30|200⟧ = 0.15; 0.15 × 20 = 3 hours.",
        "hints": [
          "How can the fraction of cells in mitosis estimate the fraction of the cycle spent there?"
        ],
        "unit": "hours",
        "numberFeedback": {
          "0.15": "That is the mitotic index. Multiply it by the cycle length.",
          "6.67": "Use ⟦30|200⟧, then × 20."
        },
        "worked": [
          "Mitotic index = ⟦30|200⟧ = 0.15.",
          "The fraction of cells in mitosis estimates the fraction of the cycle in mitosis.",
          "Time in mitosis = 0.15 × 20 hours = 3 hours."
        ]
      },
      {
        "label": "Try another",
        "kind": "number",
        "prompt": "A cell cycle lasts 24 hours. 18 out of 150 cells are in mitosis. Estimate the time spent in mitosis, in hours. Assume a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions in the cycle.",
        "answer": 2.88,
        "why": "⟦18|150⟧ = 0.12; 0.12 × 24 = 2.88 hours.",
        "hints": [
          "Mitotic index × cycle length."
        ],
        "unit": "hours",
        "numberFeedback": {
          "0.12": "That is the index. Multiply by 24."
        }
      }
    ],
    "tasks": [
      {
        "kind": "choice",
        "guided": true,
        "prompt": "What is the purpose of the hydrochloric acid in a root-tip squash?",
        "options": [
          "To separate the cells",
          "To stain the chromosomes",
          "To stop the cells dividing",
          "To increase microscope magnification"
        ],
        "answer": 0,
        "hints": [
          "Think about the material between neighbouring root-tip cells."
        ],
        "why": "Acid breaks down the material holding cells together."
      },
      {
        "kind": "choice",
        "prompt": "40 out of 250 cells are in mitosis. What is the mitotic index?",
        "options": [
          "0.16",
          "0.625",
          "6.25",
          "0.064"
        ],
        "answer": 0,
        "hints": [
          "Cells in mitosis ÷ total."
        ],
        "why": "⟦40|250⟧ = 0.16."
      },
      {
        "kind": "writing",
        "prompt": "Describe how to prepare a root-tip squash to observe mitosis.",
        "hints": [
          "How are the cells separated, made visible and spread for viewing?"
        ],
        "points": [
          "Cut the tip of a root (the meristem).",
          "Put it in hydrochloric acid to separate the cells, then rinse.",
          "Stain it (for example with toluidine blue) to make chromosomes visible.",
          "Squash it under a coverslip, pressing straight down, to make a single layer of cells.",
          "Observe with an optical microscope at high power."
        ]
      }
    ],
    "catchup": "a2-mitindex",
    "misconception": "Dividing by the number of cells not in mitosis, or forgetting to multiply by the cycle length.",
    "specification": "OCR H420 2.1.6(d)",
    "schemaVersion": 1
  },
  "catchup": {
    "id": "mitindex",
    "title": "Root-tip squash and mitotic index",
    "spec": "OCR H420 2.1.6(d)",
    "needs": [
      "mitosis"
    ],
    "key": [
      "Prepare a stained squash of root-tip cells and use an optical microscope to identify stages of mitosis and calculate a mitotic index.",
      "Root tips are used because the tip (meristem) contains many dividing cells.",
      "The tip is put in hydrochloric acid to separate the cells, then stained (for example with toluidine blue) so the chromosomes can be seen. It is squashed to give a single layer of cells.",
      "Mitotic index = ⟦number of cells in mitosis|total number of cells counted⟧.",
      "For a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions in the cycle, the fraction in mitosis can estimate the fraction of the cycle spent in mitosis. This estimate depends on those assumptions.",
      "When observing a stained root-tip preparation, draw and label cells showing the stages you can identify. Use clear single lines, draw only structures visible in the observation, and record the specimen and magnification or scale."
    ],
    "gate": "This links practical skills such as staining and sampling to calculating proportions and interpreting estimates.",
    "st": 4,
    "qs": [],
    "misconception": "Dividing by the number of cells not in mitosis, or forgetting to multiply by the cycle length."
  },
  "takeHome": [
    "Root-tip investigation: prepare a thin, stained layer of root-tip cells and count the cells in mitosis.",
    "Mitotic index = ⟦number of cells in mitosis|total number of cells counted⟧.",
    "A real estimate also depends on representative sampling.",
    "Draw and label observed cells and mitotic stages with clear lines; include the specimen and magnification or scale."
  ]
};
