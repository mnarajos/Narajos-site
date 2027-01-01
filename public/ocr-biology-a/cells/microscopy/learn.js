/* OCR Biology A Learn: short sections, each with one question card. */
window.OcrLearn = {
 "big": {
  "ask": "A student enlarges a light microscope photograph ten times to see ribosomes. Why does this not work, and what should they use instead?",
  "model": "Enlarging an image increases magnification but not resolution, so no new detail appears. A light microscope cannot resolve ribosomes because of the wavelength of light. An electron microscope uses electrons with a much shorter wavelength, so it has a higher resolution. A transmission electron microscope would show ribosomes in a thin section."
 },
 "takeHome": [
  "Use the same unit for both lengths.\nmagnification = ⟦image size|actual size⟧\nactual size = ⟦image size|magnification⟧\nimage size = actual size × magnification",
  "Resolution is how close two objects can be and still be seen as separate; making an image bigger does not add detail.",
  "Electron microscopes have a higher resolution than light microscopes. A TEM shows internal detail in a thin section, and an SEM shows the surface of a specimen."
 ],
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
      "why": "To find actual size, divide image size by magnification."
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
    "A transmission electron microscope (TEM) gives 2D images of thin sections with the highest resolution. A scanning electron microscope (SEM) gives images of surfaces with a three-dimensional appearance. Both need a vacuum, so the specimens are dead."
   ],
   "ref": "micro/3",
   "photos": [
    "tem-mitochondrion",
    "sem-blood-cells"
   ],
   "question": {
    "ask": "Which microscope gives a surface image with a three-dimensional appearance?",
    "hint": "Compare how the electron microscopes examine a specimen.",
    "why": "SEM scans the surface to give an image with a three-dimensional appearance.",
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
      "why": "A scanning electron microscope shows surface detail with a three-dimensional appearance."
     },
     {
      "text": "Both, because TEM and SEM give the same kind of image",
      "why": "TEM gives 2D images of thin sections; SEM shows surfaces."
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
  },
  {
   "title": "Prepare and examine cells",
   "text": [
    "Place a thin specimen on a slide in a drop of water or suitable mounting medium. Lower a coverslip gently to avoid trapping bubbles. Start with the lowest objective, focus using the microscope instructions and then increase magnification as needed. A stain increases contrast; different stains can highlight different components or cell types. A biological drawing records what you actually see: use clear single lines, a suitable size and labels with ruled lines. Do not invent details or use shading to represent colour. Record the specimen and magnification or scale."
   ],
   "question": {
    "ask": "Why might a stain help when observing a nearly transparent specimen?",
    "hint": "Think about how easily structures can be distinguished from their surroundings.",
    "why": "The stain improves contrast; it does not increase the actual size of a cell.",
    "options": [
     {
      "text": "It increases contrast between structures",
      "right": true
     },
     {
      "text": "It increases the actual size of the cells",
      "why": "Distinguish visibility from magnification and resolution."
     },
     {
      "text": "It changes the microscope's resolving power",
      "why": "Distinguish visibility from magnification and resolution."
     },
     {
      "text": "It brings every depth of the specimen into focus",
      "why": "Distinguish visibility from magnification and resolution."
     }
    ]
   }
  },
  {
   "title": "Calibrate an eyepiece graticule",
   "text": [
    "An eyepiece graticule has arbitrary divisions. A stage micrometer has a known scale on a slide. Align the scales and measure how many graticule divisions span a known distance. Repeat calibration for each objective: a graticule division represents a different actual length when magnification changes. Worked example: 50 graticule divisions align with 100 µm on the stage micrometer. So each division is 2 µm. An object spanning 15 divisions is 30 µm across."
   ],
   "question": {
    "ask": "At a different objective, 40 graticule divisions align with 100 µm. A cell spans 12 divisions. What is its length in µm?",
    "hint": "First find the actual length of one graticule division, then multiply by 12.",
    "why": "100 ÷ 40 × 12 = 30 µm.",
    "number": 30,
    "unit": "µm"
   }
  },
  {
   "title": "Interpret a surface image",
   "text": [
    "The scanning electron micrograph shows blood cells. The colour was added after the image was collected."
   ],
   "photos": [
    "sem-blood-cells"
   ],
   "question": {
    "ask": "Which observation can this image support directly?",
    "hint": "What part of the cells does scanning electron microscopy show?",
    "why": "The surface shapes differ. This surface image alone does not establish whether each cell has a nucleus.",
    "options": [
     {
      "text": "The cells have differently shaped surfaces",
      "right": true
     },
     {
      "text": "Every cell shown has a nucleus",
      "why": "Distinguish what is visible from an internal feature or the state of the specimen during imaging."
     },
     {
      "text": "The cells were alive in the microscope",
      "why": "Distinguish what is visible from an internal feature or the state of the specimen during imaging."
     },
     {
      "text": "The cell colours were observed without later processing",
      "why": "Distinguish what is visible from an internal feature or the state of the specimen during imaging."
     }
    ]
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
  },
  {
   "ask": "Why might a stain help when observing a nearly transparent specimen?",
   "hint": "Think about how easily structures can be distinguished from their surroundings.",
   "why": "A stain increases contrast so structures are easier to see.",
   "options": [
    {
     "text": "It increases contrast between structures",
     "right": true
    },
    {
     "text": "It increases the actual size of the cells"
    },
    {
     "text": "It changes the microscope's resolving power"
    },
    {
     "text": "It brings every depth of the specimen into focus"
    }
   ]
  },
  {
   "ask": "At a different objective, 40 graticule divisions align with 100 µm. A cell spans 12 divisions. What is its length in µm?",
   "hint": "First find the actual length of one graticule division, then multiply by 12.",
   "why": "100 ÷ 40 = 2.5 µm per division; 12 × 2.5 = 30 µm.",
   "number": 30,
   "unit": "µm"
  },
  {
   "ask": "An image is 24 mm long and the actual object is 40 µm long. What is the magnification? Enter the number only.",
   "hint": "Convert 24 mm to µm before dividing image size by actual size.",
   "why": "24 mm is 24,000 µm; 24,000 ÷ 40 = 600.",
   "number": 600
  },
  {
   "ask": "A researcher needs to examine the internal membranes of a cell in a thin section. Which image is most suitable?",
   "hint": "Which method transmits electrons through a thin section?",
   "why": "A TEM image of a thin section shows internal ultrastructure.",
   "options": [
    {
     "text": "A transmission electron micrograph",
     "right": true
    },
    {
     "text": "A scanning electron micrograph of the surface"
    },
    {
     "text": "An ordinary photograph of the intact specimen"
    },
    {
     "text": "An unaided view of the intact specimen"
    }
   ]
  },
  {
   "ask": "Which observation can this image support directly?",
   "hint": "What part of the cells does scanning electron microscopy show?",
   "why": "The image shows differently shaped cell surfaces; it does not show the nucleus inside each cell.",
   "options": [
    {
     "text": "The cells have differently shaped surfaces",
     "right": true
    },
    {
     "text": "Every cell shown has a nucleus"
    },
    {
     "text": "The cells were alive in the microscope"
    },
    {
     "text": "The cell colours were observed without later processing"
    }
   ]
  }
 ]
};
