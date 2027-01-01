/* OCR Biology A Learn: short sections, each with one question card. */
window.OcrLearn = {
 "big": {
  "ask": "A student wants to compare how fast two root tips are growing. What should they do, and what should they calculate?",
  "model": "Take the tip of each root, treat with hydrochloric acid, rinse, stain and press into a single layer. In several fields of view count all cells and those in mitosis. Mitotic index = cells in mitosis ÷ total cells counted. A higher index suggests a larger fraction of cells are dividing."
 },
 "takeHome": [
  "Root-tip investigation: prepare a thin, stained layer of root-tip cells and count the cells in mitosis.",
  "Mitotic index = ⟦number of cells in mitosis|total number of cells counted⟧.",
  "A real estimate also depends on representative sampling.",
  "Draw and label observed cells and mitotic stages with clear lines; include the specimen and magnification or scale."
 ],
 "sections": [
  {
   "title": "Before you start",
   "text": [
    "Start with the stages you have already met."
   ],
   "question": {
    "ask": "In which stage are chromosomes lined up at the equator?",
    "hint": "Compare chromosome alignment with what happens when chromatids separate.",
    "why": "Metaphase: M for middle.",
    "options": [
     {
      "text": "Metaphase",
      "right": true
     },
     {
      "text": "Anaphase",
      "why": "In anaphase chromatids move apart."
     },
     {
      "text": "Interphase",
      "why": "In interphase individual chromosomes are not usually distinguishable with a light microscope."
     },
     {
      "text": "Telophase",
      "why": "Nuclear envelopes reform during telophase."
     }
    ]
   }
  },
  {
   "title": "Why root tips",
   "text": [
    "The tip of a root (the meristem) has many cells dividing, so you can see cells in each stage of mitosis."
   ],
   "ref": "ALevelCatchupFigures:mitindex/0",
   "question": {
    "ask": "Why use the tip of a root?",
    "hint": "Where does growth happen?",
    "why": "The meristem has many dividing cells.",
    "options": [
     {
      "text": "Many of its cells are dividing",
      "right": true
     },
     {
      "text": "Its cells are largest",
      "why": "Size is not the reason."
     },
     {
      "text": "It has chloroplasts",
      "why": "Root tips are used because many cells divide there."
     },
     {
      "text": "All its cells are in interphase",
      "why": "Root tips contain many dividing cells."
     }
    ]
   }
  },
  {
   "title": "Preparing the squash",
   "text": [
    "Put the tip in hydrochloric acid to separate the cells. Rinse, stain (for example with toluidine blue) so chromosomes show, then press the coverslip straight down to make one layer of cells. When observing a stained root-tip preparation, draw and label cells showing the stages you can identify. Use clear single lines, draw only structures visible in the observation, and record the specimen and magnification or scale."
   ],
   "ref": "ALevelCatchupFigures:mitindex/1",
   "question": {
    "ask": "Why is the root tip squashed?",
    "hint": "What would overlapping cells do?",
    "why": "One layer lets light through and stops cells overlapping.",
    "options": [
     {
      "text": "To make a single layer of cells",
      "right": true
     },
     {
      "text": "To stain the chromosomes",
      "why": "The stain does that."
     },
     {
      "text": "To kill the cells",
      "why": "Squashing spreads the cells out."
     },
     {
      "text": "To increase the magnification",
      "why": "The microscope lenses control magnification."
     }
    ]
   },
   "also": [
    {
     "ask": "What is the purpose of the hydrochloric acid in a root-tip squash?",
     "hint": "Think about the material between neighbouring root-tip cells.",
     "why": "Acid breaks down the material holding cells together.",
     "options": [
      {
       "text": "To separate the cells",
       "right": true
      },
      {
       "text": "To stain the chromosomes"
      },
      {
       "text": "To stop the cells dividing"
      },
      {
       "text": "To increase microscope magnification"
      }
     ]
    },
    {
     "ask": "Describe how to prepare a root-tip squash to observe mitosis.",
     "hint": "How are the cells separated, made visible and spread for viewing?",
     "points": [
      "Cut the tip of a root (the meristem).",
      "Put it in hydrochloric acid to separate the cells, then rinse.",
      "Stain it (for example with toluidine blue) to make chromosomes visible.",
      "Squash it under a coverslip, pressing straight down, to make a single layer of cells.",
      "Observe with an optical microscope at high power."
     ]
    }
   ]
  },
  {
   "title": "Mitotic index",
   "text": [
    "Mitotic index = ⟦number of cells in mitosis|total number of cells counted⟧."
   ],
   "ref": "ALevelCatchupFigures:mitindex/2",
   "question": {
    "ask": "In a field of view, 12 out of 80 cells are in mitosis. What is the mitotic index?",
    "hint": "Divide cells in mitosis by the total.",
    "why": "⟦12|80⟧ = 0.15.",
    "number": 0.15,
    "wrong": {
     "6.67": "That is ⟦80|12⟧. Divide the other way.",
     "0.17": "Divide by the total (80), not by the cells not in mitosis."
    }
   },
   "also": [
    {
     "ask": "40 out of 250 cells are in mitosis. What is the mitotic index?",
     "hint": "Cells in mitosis ÷ total.",
     "why": "⟦40|250⟧ = 0.16.",
     "options": [
      {
       "text": "0.16",
       "right": true
      },
      {
       "text": "0.625"
      },
      {
       "text": "6.25"
      },
      {
       "text": "0.064"
      }
     ]
    }
   ]
  },
  {
   "title": "Using the index",
   "text": [
    "For a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions in the cycle, the fraction in mitosis can estimate the fraction of the cycle spent in mitosis."
   ],
   "question": {
    "ask": "Why count cells in several fields of view?",
    "hint": "One field might be unusual.",
    "why": "More fields give a more representative count.",
    "options": [
     {
      "text": "To get a representative sample",
      "right": true
     },
     {
      "text": "To make the index larger",
      "why": "Counting more does not aim to change the value."
     },
     {
      "text": "Because cells move",
      "why": "The cells are fixed and stained."
     },
     {
      "text": "To make chromosomes replicate",
      "why": "The tissue is already prepared and stained."
     }
    ]
   }
  },
  {
   "title": "Put it together",
   "text": [
    "Now put the steps together on an exam-style question. Try it first."
   ],
   "question": {
    "ask": "A cell cycle lasts 20 hours. A student counts 200 cells, of which 30 are in mitosis. Estimate the time spent in mitosis, in hours. Assume a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions in the cycle.",
    "hint": "How can the fraction of cells in mitosis estimate the fraction of the cycle spent there?",
    "why": "Index = ⟦30|200⟧ = 0.15; 0.15 × 20 = 3 hours.",
    "number": 3,
    "unit": "hours",
    "wrong": {
     "0.15": "That is the mitotic index. Multiply it by the cycle length.",
     "6.67": "Use ⟦30|200⟧, then × 20."
    }
   }
  },
  {
   "title": "Try another",
   "text": [
    "The same method, with different numbers. Use the same assumptions."
   ],
   "question": {
    "ask": "A cell cycle lasts 24 hours. 18 out of 150 cells are in mitosis. Estimate the time spent in mitosis, in hours. Assume a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions in the cycle.",
    "hint": "Mitotic index × cycle length.",
    "why": "⟦18|150⟧ = 0.12; 0.12 × 24 = 2.88 hours.",
    "number": 2.88,
    "unit": "hours",
    "wrong": {
     "0.12": "That is the index. Multiply by 24."
    }
   }
  }
 ]
};
