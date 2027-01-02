/* OCR Biology A Learn: short sections, each with one question card. */
window.OcrLearn = {
 "big": {
  "ask": "A poison stops an ileum epithelial cell making ATP. What happens to glucose absorption, and why?",
  "model": "The sodium–potassium pump needs ATP, so it stops moving Na⁺ out of the cell. Na⁺ builds up in the cell and the concentration gradient from the lumen is lost. Less Na⁺ diffuses in through the co-transporter, so less glucose is carried in with it against its gradient."
 },
 "takeHome": [
  "Facilitated diffusion is passive; active transport uses carriers and ATP to move substances against a concentration gradient.",
  "The sodium–potassium pump uses ATP directly to maintain the sodium gradient.",
  "Sodium moves down its gradient in co-transport, driving glucose against its concentration gradient.",
  "Endocytosis and exocytosis move substances in vesicles and use ATP."
 ],
 "sections": [
  {
   "title": "Before you start",
   "text": [
    "Start with movement that needs no ATP."
   ],
   "question": {
    "ask": "In facilitated diffusion, which way do molecules move?",
    "hint": "Is energy from ATP used?",
    "why": "From high to low concentration, through channel or carrier proteins, without directly using ATP.",
    "options": [
     {
      "text": "Down their concentration gradient",
      "right": true
     },
     {
      "text": "Against their concentration gradient",
      "why": "That needs energy: active transport."
     },
     {
      "text": "Only through the phospholipid bilayer",
      "why": "Facilitated diffusion uses channel or carrier proteins."
     },
     {
      "text": "Up their concentration gradient using ATP",
      "why": "That describes active transport."
     }
    ]
   }
  },
  {
   "title": "Active transport",
   "text": [
    "Active transport moves molecules or ions against their concentration gradient: from low to high concentration. It uses carrier proteins and energy from the hydrolysis of ATP."
   ],
   "ref": "act/0",
   "question": {
    "ask": "Which is needed by an ATP-driven pump but not by facilitated diffusion?",
    "hint": "Which process needs an energy input to move particles against their gradient?",
    "why": "The pump uses energy from ATP hydrolysis; facilitated diffusion does not use ATP directly.",
    "options": [
     {
      "text": "A carrier protein",
      "why": "Facilitated diffusion can also use carrier proteins."
     },
     {
      "text": "ATP",
      "right": true
     },
     {
      "text": "A concentration gradient",
      "why": "Facilitated diffusion relies on a concentration gradient too."
     },
     {
      "text": "A phospholipid bilayer only",
      "why": "Both processes take place across membranes; direct active transport requires an ATP-driven protein."
     }
    ]
   },
   "also": [
    {
     "ask": "Which process moves an ion from a low to a high concentration?",
     "hint": "Is movement from low to high concentration with or against the gradient, and what does that imply about energy?",
     "why": "Active transport moves ions against their concentration gradient.",
     "options": [
      {
       "text": "Active transport",
       "right": true
      },
      {
       "text": "Facilitated diffusion"
      },
      {
       "text": "Osmosis"
      },
      {
       "text": "Diffusion directly through the bilayer"
      }
     ]
    }
   ]
  },
  {
   "title": "How the carrier works",
   "text": [
    "The molecule binds to the carrier protein. ATP is hydrolysed, and the carrier changes shape, releasing the molecule on the other side of the membrane."
   ],
   "question": {
    "ask": "In a directly ATP-driven pump, what supplies the energy for its shape change?",
    "hint": "What reaction transfers energy from the cell’s immediate energy source to the carrier?",
    "why": "Energy from ATP hydrolysis changes the shape of the carrier.",
    "options": [
     {
      "text": "Hydrolysis of ATP",
      "right": true
     },
     {
      "text": "Water moving by osmosis",
      "why": "Osmosis is water movement; it does not drive the carrier."
     },
     {
      "text": "The molecule diffusing through",
      "why": "The molecule moves against its gradient, so it cannot diffuse."
     },
     {
      "text": "A change in the pH of the cytoplasm",
      "why": "In active transport the carrier protein changes shape when ATP is hydrolysed, not because of pH."
     }
    ]
   }
  },
  {
   "title": "Co-transport",
   "text": [
    "In co-transport, one carrier protein moves two substances together. One moves down its concentration gradient, and this pulls the other against its gradient."
   ],
   "ref": "act/1",
   "question": {
    "ask": "In co-transport, what drives glucose against its concentration gradient?",
    "hint": "Which substance moves down its gradient?",
    "why": "Sodium ions moving down their gradient carry glucose with them.",
    "options": [
     {
      "text": "ATP binding to the co-transporter",
      "why": "The co-transporter does not use ATP directly."
     },
     {
      "text": "Sodium ions moving down their concentration gradient",
      "right": true
     },
     {
      "text": "Glucose diffusing into the cell",
      "why": "Glucose is moving against its gradient, so this is not diffusion."
     },
     {
      "text": "Water moving by osmosis",
      "why": "Osmosis moves water, not glucose. The sodium ion gradient drives glucose uptake."
     }
    ]
   }
  },
  {
   "title": "Step 1: the sodium pump",
   "text": [
    "In the ileum, the sodium–potassium pump on the blood side of the epithelial cell uses ATP to pump Na⁺ out of the cell towards the blood. This keeps the Na⁺ concentration inside the cell low."
   ],
   "ref": "act/2",
   "question": {
    "ask": "Where is the Na⁺ concentration lowest?",
    "hint": "Which way does the pump move Na⁺?",
    "why": "The pump keeps Na⁺ low inside the epithelial cell.",
    "options": [
     {
      "text": "In the lumen of the ileum",
      "why": "The lumen has a high Na⁺ concentration."
     },
     {
      "text": "Inside the epithelial cell",
      "right": true
     },
     {
      "text": "In the blood",
      "why": "The pump moves Na⁺ into the blood."
     },
     {
      "text": "In the tissue fluid next to the blood",
      "why": "Tissue fluid has a high Na⁺ concentration. The lowest concentration is inside the epithelial cell."
     }
    ]
   }
  },
  {
   "title": "Step 2: the co-transporter",
   "text": [
    "Na⁺ diffuses from the lumen into the cell through a co-transporter, down its concentration gradient. It brings glucose with it, so glucose builds up in the cell."
   ],
   "question": {
    "ask": "Why does Na⁺ move from the lumen into the cell?",
    "hint": "Compare the Na⁺ concentration in the lumen and in the cell.",
    "why": "Na⁺ is high in the lumen and low in the cell, so it diffuses in through the co-transporter.",
    "options": [
     {
      "text": "It is pumped in using ATP",
      "why": "The pump moves Na⁺ out of the cell, not in."
     },
     {
      "text": "It diffuses down its concentration gradient",
      "right": true
     },
     {
      "text": "It moves by osmosis",
      "why": "Osmosis is the movement of water."
     },
     {
      "text": "It crosses the phospholipid bilayer by simple diffusion",
      "why": "Na⁺ is an ion and cannot cross the phospholipid bilayer. It enters through the co-transporter protein."
     }
    ]
   },
   "also": [
    {
     "ask": "Put the order right. Which happens first in glucose absorption by an ileum cell?",
     "hint": "The gradient must exist before anything can move down it.",
     "why": "The pump first makes the Na⁺ gradient; then co-transport; then glucose diffuses into the blood.",
     "options": [
      {
       "text": "Na⁺ is pumped out of the cell into the blood",
       "right": true
      },
      {
       "text": "Glucose diffuses into the blood"
      },
      {
       "text": "Na⁺ and glucose enter through the co-transporter"
      },
      {
       "text": "Glucose is pumped into the cell directly by ATP"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 3: into the blood",
   "text": [
    "Glucose is now more concentrated in the cell than in the blood. It moves into the blood by facilitated diffusion through a carrier protein."
   ],
   "question": {
    "ask": "How does glucose leave the epithelial cell into the blood?",
    "hint": "Is glucose moving up or down its gradient here?",
    "why": "Glucose moves down its gradient into the blood by facilitated diffusion.",
    "options": [
     {
      "text": "Facilitated diffusion",
      "right": true
     },
     {
      "text": "Co-transport with Na⁺",
      "why": "Co-transport happens on the lumen side."
     },
     {
      "text": "Active transport using ATP",
      "why": "Glucose is moving down its gradient here, so no ATP is needed."
     },
     {
      "text": "Osmosis",
      "why": "Osmosis is the movement of water."
     }
    ]
   },
   "also": [
    {
     "ask": "Explain how glucose is absorbed from the lumen of the ileum into the blood.",
     "hint": "Start with the sodium–potassium pump, then the co-transporter, then the blood side.",
     "points": [
      "Na⁺ is actively transported out of the epithelial cell into the blood by the sodium–potassium pump, using ATP.",
      "This keeps the Na⁺ concentration in the cell lower than in the lumen.",
      "Na⁺ diffuses into the cell down its gradient through a co-transporter, bringing glucose with it against its gradient.",
      "Glucose moves from the cell into the blood by facilitated diffusion."
     ]
    }
   ]
  },
  {
   "title": "ATP is used indirectly",
   "text": [
    "The co-transporter does not use ATP directly. ATP is used by the sodium–potassium pump to make the Na⁺ gradient, so co-transport depends on ATP indirectly."
   ],
   "question": {
    "ask": "A poison stops the sodium–potassium pump. As the sodium gradient weakens, what happens to glucose absorption by co-transport?",
    "hint": "What happens to the Na⁺ gradient if Na⁺ is no longer moved out of the cell?",
    "why": "As the sodium gradient weakens, less sodium moves down it and glucose uptake by co-transport decreases.",
    "options": [
     {
      "text": "It falls",
      "right": true
     },
     {
      "text": "It rises",
      "why": "Without the pump, Na⁺ builds up in the cell and the gradient is lost."
     },
     {
      "text": "It stays the same",
      "why": "Co-transport needs the Na⁺ gradient that the pump makes."
     },
     {
      "text": "It must reverse immediately",
      "why": "The question describes a weakening gradient, not an immediate reversal."
     }
    ]
   },
   "also": [
    {
     "ask": "Ileum epithelial cells have many mitochondria. Why?",
     "hint": "What maintains the sodium gradient needed for absorption, and where does its energy come from?",
     "why": "Respiration in mitochondria makes the ATP used by the sodium–potassium pump.",
     "options": [
      {
       "text": "To provide ATP for the sodium–potassium pump",
       "right": true
      },
      {
       "text": "To make glucose for the blood"
      },
      {
       "text": "To provide energy for facilitated diffusion"
      },
      {
       "text": "To provide ATP for water to move by osmosis"
      }
     ]
    }
   ]
  },
  {
   "title": "Endocytosis",
   "text": [
    "In endocytosis, the cell-surface membrane encloses material and a vesicle forms inside the cell. Phagocytosis, in which a phagocyte engulfs a particle, is one example. This bulk-transport process uses ATP as an immediate source of energy."
   ],
   "question": {
    "ask": "What happens in endocytosis?",
    "hint": "Think about the direction of the bulk movement and the vesicle.",
    "why": "Endocytosis brings material into a cell in a vesicle.",
    "options": [
     {
      "text": "The cell-surface membrane encloses material to form a vesicle inside the cell",
      "right": true
     },
     {
      "text": "A vesicle fuses with the cell-surface membrane and releases its contents outside",
      "why": "That describes exocytosis."
     },
     {
      "text": "Water moves down a water potential gradient",
      "why": "That describes osmosis."
     },
     {
      "text": "Oxygen passes directly through the phospholipid bilayer",
      "why": "That describes simple diffusion."
     }
    ]
   }
  },
  {
   "title": "Exocytosis",
   "text": [
    "In exocytosis, a vesicle inside the cell fuses with the cell-surface membrane and releases its contents outside the cell. This bulk-transport process uses ATP as an immediate source of energy."
   ],
   "question": {
    "ask": "How are materials released from a cell by exocytosis?",
    "hint": "What happens when the vesicle reaches the cell surface?",
    "why": "A vesicle fuses with the cell-surface membrane, releasing its contents outside.",
    "options": [
     {
      "text": "A vesicle fuses with the cell-surface membrane",
      "right": true
     },
     {
      "text": "The cell-surface membrane folds inwards to enclose the material",
      "why": "That describes endocytosis."
     },
     {
      "text": "The material always crosses through a channel protein",
      "why": "Exocytosis uses vesicles rather than a channel for its contents."
     },
     {
      "text": "Water carries it out by osmosis",
      "why": "Osmosis describes water movement."
     }
    ]
   },
   "also": [
    {
     "ask": "Compare endocytosis with exocytosis. Include the direction of movement, what the cell-surface membrane does and the role of ATP.",
     "hint": "Which process forms a vesicle inside the cell? Which uses a vesicle already inside?",
     "points": [
      "Endocytosis brings material into the cell in a vesicle formed from the cell-surface membrane.",
      "Exocytosis releases material as a vesicle fuses with the cell-surface membrane.",
      "Both processes require energy from ATP."
     ]
    }
   ]
  }
 ]
};
