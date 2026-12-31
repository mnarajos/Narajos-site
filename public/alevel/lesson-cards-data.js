/* Sample question card lessons: a short section, its picture, then one question. */
window.ALevelCardLessons = {
 "a2-micro": {
  "big": {
   "ask": "A student enlarges a light microscope photograph ten times to see ribosomes. Why does this not work, and what should they use instead?",
   "model": "Making the image bigger increases magnification but not resolution, so no new detail appears. Light has too long a wavelength for a light microscope to resolve ribosomes. An electron microscope uses electrons, which have a shorter wavelength, so it has a higher resolution. A transmission electron microscope would show ribosomes in a thin section."
  },
  "sections": [
   {
    "title": "Before you start",
    "text": [
     "Every calculation here depends on units."
    ],
    "question": {
     "ask": "How many micrometres (µm) are in 1 millimetre (mm)?",
     "hint": "Micro- means one millionth of a metre; milli- means one thousandth.",
     "why": "1 mm = 1000 µm.",
     "number": 1000,
     "unit": "µm",
     "wrong": {
      "10": "1 mm = 1000 µm.",
      "100": "1 mm = 1000 µm."
     }
    }
   },
   {
    "title": "Magnification",
    "text": [
     "Magnification compares image size with actual size.\nmagnification = ⟦image size|actual size⟧"
    ],
    "ref": "micro/0",
    "question": {
     "ask": "Which equation gives the actual size?",
     "hint": "Start with magnification = ⟦image size|actual size⟧. How can you rearrange it?",
     "why": "Actual size = ⟦image size|magnification⟧.",
     "options": [
      {
       "text": "image size × magnification",
       "why": "That gives a size bigger than the image."
      },
      {
       "text": "image size ÷ magnification",
       "right": true
      },
      {
       "text": "magnification ÷ image size",
       "why": "Rearrange the equation: actual size is image size divided by magnification."
      },
      {
       "text": "actual size ÷ magnification",
       "why": "Actual size is the quantity you want, so it cannot be on both sides."
      }
     ]
    }
   },
   {
    "title": "Same units first",
    "text": [
     "Both sizes must be in the same unit. To change to a smaller unit, multiply by 1000: mm to µm, or µm to nm."
    ],
    "ref": "micro/1",
    "question": {
     "ask": "Convert 2.5 mm into µm.",
     "hint": "µm is the smaller unit, so multiply by 1000.",
     "why": "2.5 × 1000 = 2500 µm.",
     "number": 2500,
     "unit": "µm",
     "wrong": {
      "250": "Multiply by 1000, not 100.",
      "0.0025": "Going to a smaller unit, multiply by 1000."
     }
    }
   },
   {
    "title": "Resolution",
    "text": [
     "Resolution is the smallest distance apart two objects can be and still be seen as separate. Electron microscopes have a much higher resolution than light microscopes, because electrons have a shorter wavelength than light."
    ],
    "ref": "micro/2",
    "question": {
     "ask": "Why do electron microscopes have a higher resolution?",
     "hint": "Think about wavelength.",
     "why": "A shorter wavelength lets objects closer together be seen as separate.",
     "options": [
      {
       "text": "Electrons have a shorter wavelength than light",
       "right": true
      },
      {
       "text": "They magnify more",
       "why": "Magnification alone does not separate objects; resolution does."
      },
      {
       "text": "They use coloured stains",
       "why": "Stains add contrast, not resolution."
      },
      {
       "text": "Their lenses are made of better glass",
       "why": "Electron microscopes use electromagnets, not glass lenses. Resolution depends on wavelength."
      }
     ]
    }
   },
   {
    "title": "TEM and SEM",
    "text": [
     "A transmission electron microscope (TEM) gives 2D images of thin sections with the highest resolution. A scanning electron microscope (SEM) gives 3D images of surfaces. Both need a vacuum, so the specimens are dead."
    ],
    "ref": "micro/3",
    "photos": [
     "tem-mitochondrion",
     "sem-blood-cells"
    ],
    "question": {
     "ask": "Which microscope gives a 3D image of a cell's surface?",
     "hint": "Compare how the electron microscopes examine a specimen.",
     "why": "SEM scans the surface to give a 3D image.",
     "options": [
      {
       "text": "TEM",
       "why": "TEM gives 2D images of thin sections."
      },
      {
       "text": "SEM",
       "right": true
      },
      {
       "text": "Light microscope",
       "why": "Light microscopes do not give 3D surface images at this detail."
      },
      {
       "text": "Both, because TEM and SEM give the same kind of image",
       "why": "TEM gives 2D images of thin sections; SEM gives 3D images of surfaces."
      }
     ]
    }
   },
   {
    "title": "Put it together",
    "text": [
     "Now put the steps together on an exam-style question. Try it first."
    ],
    "ref": "micro/0",
    "question": {
     "ask": "An image of a mitochondrion is 30 mm long. The magnification is × 15 000. What is its actual length in µm?",
     "hint": "Which relationship links image size, actual size and magnification? Make the size units match.",
     "why": "30 mm = 30 000 µm. ⟦30 000|15 000⟧ = 2 µm.",
     "number": 2,
     "unit": "µm",
     "wrong": {
      "2000": "Convert the image size to µm first, then divide.",
      "450000": "Divide by the magnification; do not multiply.",
      "0.002": "That is in mm. Convert to µm: × 1000."
     }
    }
   },
   {
    "title": "Try another",
    "text": [
     "The same method, with different numbers."
    ],
    "question": {
     "ask": "A cell is 50 µm wide. In a drawing it is 25 mm wide. What is the magnification?",
     "hint": "Which way round should you use image size and actual size to find magnification? Make their units match.",
     "why": "25 mm = 25 000 µm. ⟦25 000|50⟧ = × 500.",
     "number": 500,
     "wrong": {
      "0.5": "Convert 25 mm to µm (25 000 µm) before dividing.",
      "0.002": "Magnification = ⟦image|actual⟧, not actual ÷ image."
     }
    }
   }
  ],
  "more": [
   {
    "ask": "Convert 0.4 µm into nm.",
    "hint": "nm is the smaller unit, so multiply by 1000.",
    "why": "0.4 × 1000 = 400 nm.",
    "number": 400,
    "unit": "nm",
    "wrong": {
     "0.0004": "Going to a smaller unit, multiply by 1000."
    }
   },
   {
    "ask": "A chloroplast is 5 µm long. It is shown at × 4000. How long is the image in mm?",
    "hint": "image size = actual size × magnification. Then convert µm to mm.",
    "why": "5 × 4000 = 20 000 µm = 20 mm.",
    "number": 20,
    "unit": "mm",
    "wrong": {
     "20000": "That is in µm. Divide by 1000 for mm."
    }
   },
   {
    "ask": "Why can a light microscope not show ribosomes?",
    "hint": "Compare a ribosome’s size with the smallest detail the instrument can resolve.",
    "why": "Ribosomes are about 20 nm, far below the light microscope's resolution of about 200 nm.",
    "options": [
     {
      "text": "Ribosomes are smaller than the resolution of a light microscope",
      "right": true
     },
     {
      "text": "Ribosomes are not stained"
     },
     {
      "text": "Light microscopes cannot magnify above × 10"
     },
     {
      "text": "Ribosomes are only found in dead cells",
      "why": "Ribosomes are found in living cells."
     }
    ]
   }
  ]
 },
 "a2-membrane": {
  "big": {
   "ask": "Beetroot pieces in hot water turn the water red. Why does this happen, in terms of the membrane?",
   "model": "The membrane is a phospholipid bilayer with proteins. Heating gives the phospholipids more kinetic energy, so they move more and the bilayer is disrupted. Membrane proteins are denatured. The membrane becomes more permeable, so the red pigment leaks out. More pigment gives a higher absorbance."
  },
  "sections": [
   {
    "title": "Before you start",
    "text": [
     "Start with one phospholipid."
    ],
    "question": {
     "ask": "Which part of a phospholipid is hydrophobic?",
     "hint": "Which part faces inwards in a bilayer?",
     "why": "Fatty acid tails repel water.",
     "options": [
      {
       "text": "The fatty acid tails",
       "right": true
      },
      {
       "text": "The phosphate head",
       "why": "The phosphate head is hydrophilic."
      },
      {
       "text": "Both parts",
       "why": "The head is hydrophilic."
      },
      {
       "text": "The glycerol backbone",
       "why": "The fatty acid tails are the hydrophobic part."
      }
     ]
    }
   },
   {
    "title": "The phospholipid bilayer",
    "text": [
     "Phospholipids form two layers. The hydrophilic heads face the water on each side, and the hydrophobic tails face inwards. Water-soluble substances cannot easily cross the middle."
    ],
    "ref": "ALevelCatchupFigures:membrane/0",
    "question": {
     "ask": "Why can't ions pass easily through the bilayer?",
     "hint": "Ions are charged.",
     "why": "Charged ions cannot cross the hydrophobic tails.",
     "options": [
      {
       "text": "The hydrophobic core repels them",
       "right": true
      },
      {
       "text": "The heads are too tightly packed",
       "why": "The barrier is the hydrophobic core."
      },
      {
       "text": "Ions are too large",
       "why": "Ions are small; their charge is the problem."
      },
      {
       "text": "Ions are used up by the phosphate heads",
       "why": "The heads do not use up ions."
      }
     ]
    }
   },
   {
    "title": "Fluid and mosaic",
    "text": [
     "It is fluid because the phospholipids move around. It is a mosaic because proteins are scattered through it, like tiles."
    ],
    "ref": "ALevelMembraneFluidity:membrane/0",
    "question": {
     "ask": "Why is the model called 'mosaic'?",
     "hint": "Think of a tiled picture.",
     "why": "The scattered proteins make a mosaic pattern.",
     "options": [
      {
       "text": "Proteins are scattered through it like tiles",
       "right": true
      },
      {
       "text": "The phospholipids move",
       "why": "That is why it is fluid."
      },
      {
       "text": "It has two layers",
       "why": "That is the bilayer."
      },
      {
       "text": "Every membrane has the same fixed pattern of tiles",
       "why": "The molecules can move, so the pattern is not fixed."
      }
     ]
    }
   },
   {
    "title": "Other parts",
    "text": [
     "Glycoproteins and glycolipids act as receptors and for cell recognition. Cholesterol restricts the movement of other molecules making up the membrane, making the membrane more stable."
    ],
    "ref": "ALevelExchangeDiseaseFigures:membrane/1",
    "question": {
     "ask": "What does cholesterol do in a membrane?",
     "hint": "How might a molecule between phospholipids affect their movement?",
     "why": "Cholesterol restricts the movement of other molecules making up the membrane.",
     "options": [
      {
       "text": "Restricts the movement of other molecules in the membrane, making it more stable",
       "right": true
      },
      {
       "text": "Acts as a receptor",
       "why": "Glycoproteins act as receptors."
      },
      {
       "text": "Carries ions across",
       "why": "Carrier and channel proteins do that."
      },
      {
       "text": "Releases energy for transport",
       "why": "Respiration releases energy; cholesterol does not."
      }
     ]
    }
   },
   {
    "title": "Measuring permeability (RP4)",
    "text": [
     "Beetroot cells contain a red pigment. If the membranes are damaged, more pigment leaks into the water. A colorimeter measures how much: more absorbance means more leakage."
    ],
    "question": {
     "ask": "Beetroot discs are kept at 70 °C. Why does the water turn redder than at 30 °C?",
     "hint": "What happens to proteins at high temperature?",
     "why": "High temperature denatures proteins and disrupts the bilayer.",
     "options": [
      {
       "text": "Heat damages membrane proteins and makes the bilayer more fluid, so pigment leaks out",
       "right": true
      },
      {
       "text": "Heat makes beetroot produce more pigment",
       "why": "The pigment is already there; it leaks out."
      },
      {
       "text": "Heat makes the water evaporate",
       "why": "The colour comes from leaked pigment."
      },
      {
       "text": "Heat makes the cell wall start to make pigment",
       "why": "The cell wall does not make pigment, and it is freely permeable."
      }
     ]
    }
   },
   {
    "title": "Controlling variables",
    "text": [
     "Control the other variables by keeping them the same: disc size and number, volume of water, time and the source of the beetroot. Rinse the discs first to remove pigment from cut cells."
    ],
    "question": {
     "ask": "Why rinse the beetroot discs before the experiment?",
     "hint": "Where else could pigment come from?",
     "why": "Otherwise pigment from cut cells adds to the reading.",
     "options": [
      {
       "text": "To remove pigment released from cells cut during preparation",
       "right": true
      },
      {
       "text": "To make them warmer",
       "why": "Rinsing does not set temperature."
      },
      {
       "text": "To make the membranes more permeable",
       "why": "Rinsing removes surface pigment only."
      },
      {
       "text": "To stop the cells taking in any water",
       "why": "Rinsing in water does not stop osmosis."
      }
     ]
    }
   },
   {
    "title": "Choosing the colour of light",
    "text": [
     "Beetroot pigment is red: it lets most red light through and absorbs more green light. So use green light (a green filter). The reading then changes more as more pigment leaks out."
    ],
    "photos": [
     "colorimeter-red-green"
    ],
    "question": {
     "ask": "The same sample of beetroot pigment let 97.5% of red light and 74.0% of green light through. Which colour of light is better for comparing how much pigment is in different samples?",
     "hint": "Work out how much of each colour did not pass through.",
     "why": "26.0% of the green light did not pass through, compared with 2.5% of the red. A larger effect makes differences between samples easier to measure.",
     "options": [
      {
       "text": "Green, because the sample absorbs more of it",
       "right": true
      },
      {
       "text": "Red, because more of it passes through the sample",
       "why": "Light that passes straight through tells you little about the pigment."
      },
      {
       "text": "Either, because it is the same sample",
       "why": "The two readings differ, so the colour of light matters."
      },
      {
       "text": "Green, because more of it passes through the sample",
       "why": "Less green light passed through: 74.0% compared with 97.5% of red."
      }
     ]
    }
   }
  ],
  "more": [
   {
    "ask": "Which part of the membrane allows cells to recognise each other?",
    "hint": "How might an outward-facing part of the membrane carry a recognition signal?",
    "why": "Glycoproteins act as recognition sites and receptors.",
    "options": [
     {
      "text": "Glycoproteins",
      "right": true
     },
     {
      "text": "Cholesterol"
     },
     {
      "text": "Phospholipid tails"
     },
     {
      "text": "Channel proteins",
      "why": "Channel proteins let ions cross the membrane."
     }
    ]
   },
   {
    "ask": "In RP4, which reading shows the most damaged membranes?",
    "hint": "How does the amount of pigment in solution affect the light absorbed?",
    "why": "More pigment leaks out, so the solution absorbs more light.",
    "options": [
     {
      "text": "The highest absorbance",
      "right": true
     },
     {
      "text": "The lowest absorbance"
     },
     {
      "text": "An absorbance of zero"
     },
     {
      "text": "The reading that is closest to the control",
      "why": "The control has undamaged membranes."
     }
    ]
   },
   {
    "ask": "Explain why increasing temperature increases the permeability of beetroot cell membranes.",
    "hint": "How might temperature affect phospholipid movement and protein structure, and what could that mean for pigment escape?",
    "points": [
     "Phospholipids gain kinetic energy and move more, so the bilayer becomes more fluid.",
     "Gaps form, so pigment can leak out.",
     "At high temperatures, membrane proteins denature.",
     "This leaves holes in the membrane, so more pigment leaks out."
    ]
   }
  ]
 }
};
