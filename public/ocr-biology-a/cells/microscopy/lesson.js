/* OCR Biology A copy of a2micro; source and changes: docs/ocr-biology-a/cell-trial.md. */
window.OcrCellCopy = {
  "family": {
    "id": "a2micro",
    "title": "Microscopes and magnification",
    "topics": [
      "a2"
    ],
    "papers": [],
    "principle": "Use the same unit for image size and actual size.\nmagnification = ⟦image size|actual size⟧\nResolution is how close two objects can be and still be seen as separate.",
    "figureFamily": "micro",
    "keyFigure": 0,
    "stepFigures": [
      null,
      0,
      1,
      2,
      3,
      0,
      null,
      null,
      null,
      null
    ],
    "stepPhotos": {
      "4": [
        "tem-mitochondrion",
        "sem-blood-cells"
      ],
      "9": "sem-blood-cells"
    },
    "stepHeadings": [
      "",
      "Magnification",
      "Same units first",
      "Resolution",
      "TEM and SEM",
      "Put it together",
      "Try another",
      "Prepare and examine cells",
      "Calibrate an eyepiece graticule",
      "Interpret a surface image"
    ],
    "model": [
      "",
      "Magnification compares image size with actual size.\nmagnification = ⟦image size|actual size⟧",
      "Both sizes must be in the same unit. To change to a smaller unit, multiply by 1000: mm to µm, or µm to nm.",
      "Resolution is the smallest distance apart two objects can be and still be seen as separate. Electron microscopes have a much higher resolution than light microscopes, because electrons have a shorter wavelength than light.",
      "A transmission electron microscope (TEM) gives 2D images of thin sections with the highest resolution. A scanning electron microscope (SEM) gives images of surfaces with a three-dimensional appearance. Both need a vacuum, so the specimens are dead.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
      "Place a thin specimen on a slide in a drop of water or suitable mounting medium. Lower a coverslip gently to avoid trapping bubbles. Start with the lowest objective, focus using the microscope instructions and then increase magnification as needed. A stain increases contrast; different stains can highlight different components or cell types. A biological drawing records what you actually see: use clear single lines, a suitable size and labels with ruled lines. Do not invent details or use shading to represent colour. Record the specimen and magnification or scale.",
      "An eyepiece graticule has arbitrary divisions. A stage micrometer has a known scale on a slide. Align the scales and measure how many graticule divisions span a known distance. Repeat calibration for each objective: a graticule division represents a different actual length when magnification changes. Worked example: if 50 graticule divisions align with 100 µm on the stage micrometer, one division represents 100 ÷ 50 = 2 µm. An object spanning 15 divisions is 30 µm across.",
      "The scanning electron micrograph shows blood cells. The colour was added after the image was collected."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "number",
        "prompt": "How many micrometres (µm) are in 1 millimetre (mm)?",
        "answer": 1000,
        "why": "1 mm = 1000 µm.",
        "hints": [
          "Micro- means one millionth of a metre; milli- means one thousandth."
        ],
        "numberFeedback": {
          "10": "1 mm = 1000 µm.",
          "100": "1 mm = 1000 µm."
        },
        "unit": "µm"
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which equation gives the actual size?",
        "options": [
          [
            "image size × magnification",
            "To find actual size, divide image size by magnification."
          ],
          [
            "image size ÷ magnification",
            ""
          ],
          [
            "magnification ÷ image size",
            "Rearrange the equation: actual size is image size divided by magnification."
          ]
        ],
        "answer": 1,
        "why": "Actual size = ⟦image size|magnification⟧.",
        "hints": [
          "Start with magnification = ⟦image size|actual size⟧. How can you rearrange it?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "Convert 2.5 mm into µm.",
        "answer": 2500,
        "why": "2.5 × 1000 = 2500 µm.",
        "hints": [
          "µm is the smaller unit, so multiply by 1000."
        ],
        "unit": "µm",
        "numberFeedback": {
          "250": "Multiply by 1000, not 100.",
          "0.0025": "Going to a smaller unit, multiply by 1000."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why do electron microscopes have a higher resolution?",
        "options": [
          [
            "Electrons have a shorter wavelength than light",
            ""
          ],
          [
            "They magnify more",
            "Magnification alone does not separate objects; resolution does."
          ],
          [
            "They use coloured stains",
            "Stains add contrast, not resolution."
          ],
          [
            "Their lenses are made of better glass",
            "Electron microscopes use electromagnets, not glass lenses. Resolution depends on wavelength."
          ]
        ],
        "answer": 0,
        "why": "A shorter wavelength lets objects closer together be seen as separate.",
        "hints": [
          "Think about wavelength."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which microscope gives a surface image with a three-dimensional appearance?",
        "options": [
          [
            "TEM",
            "TEM gives 2D images of thin sections."
          ],
          [
            "SEM",
            ""
          ],
          [
            "Light microscope",
            "A scanning electron microscope shows surface detail with a three-dimensional appearance."
          ]
        ],
        "answer": 1,
        "why": "SEM scans the surface to give an image with a three-dimensional appearance.",
        "hints": [
          "Compare how the electron microscopes examine a specimen."
        ]
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "An image of a mitochondrion is 30 mm long. The magnification is × 15 000. What is its actual length in µm?",
        "answer": 2,
        "why": "30 mm = 30 000 µm. ⟦30 000|15 000⟧ = 2 µm.",
        "hints": [
          "Which relationship links image size, actual size and magnification? Make the size units match."
        ],
        "unit": "µm",
        "numberFeedback": {
          "2000": "Convert the image size to µm first, then divide.",
          "450000": "Divide by the magnification; do not multiply.",
          "0.002": "That is in mm. Convert to µm: × 1000."
        },
        "worked": [
          "Write the equation: actual size = ⟦image size|magnification⟧.",
          "Put the image size in µm: 30 mm × 1000 = 30 000 µm.",
          "Divide: ⟦30 000|15 000⟧ = 2.",
          "The mitochondrion is 2 µm long."
        ]
      },
      {
        "label": "Try another",
        "kind": "number",
        "prompt": "A cell is 50 µm wide. In a drawing it is 25 mm wide. What is the magnification?",
        "answer": 500,
        "why": "25 mm = 25 000 µm. ⟦25 000|50⟧ = × 500.",
        "hints": [
          "Which way round should you use image size and actual size to find magnification? Make their units match."
        ],
        "numberFeedback": {
          "0.5": "Convert 25 mm to µm (25 000 µm) before dividing.",
          "0.002": "Magnification = ⟦image|actual⟧, not actual ÷ image."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why might a stain help when observing a nearly transparent specimen?",
        "options": [
          [
            "It increases contrast between structures",
            ""
          ],
          [
            "It increases the actual size of the cells",
            "Distinguish visibility from magnification and resolution."
          ],
          [
            "It changes the microscope's resolving power",
            "Distinguish visibility from magnification and resolution."
          ],
          [
            "It brings every depth of the specimen into focus",
            "Distinguish visibility from magnification and resolution."
          ]
        ],
        "answer": 0,
        "hints": [
          "Think about how easily structures can be distinguished from their surroundings."
        ],
        "why": "The stain improves contrast; it does not increase the actual size of a cell."
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "At a different objective, 40 graticule divisions align with 100 µm. A cell spans 12 divisions. What is its length in µm?",
        "answer": 30,
        "unit": "µm",
        "hints": [
          "First find the actual length of one graticule division, then multiply by 12."
        ],
        "why": "100 ÷ 40 × 12 = 30 µm."
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which observation can this image support directly?",
        "options": [
          [
            "The cells have differently shaped surfaces",
            ""
          ],
          [
            "Every cell shown has a nucleus",
            "Distinguish what is visible from an internal feature or the state of the specimen during imaging."
          ],
          [
            "The cells were alive in the microscope",
            "Distinguish what is visible from an internal feature or the state of the specimen during imaging."
          ],
          [
            "The cell colours were observed without later processing",
            "Distinguish what is visible from an internal feature or the state of the specimen during imaging."
          ]
        ],
        "answer": 0,
        "hints": [
          "What part of the cells does scanning electron microscopy show?"
        ],
        "why": "The surface shapes differ. This surface image alone does not establish whether each cell has a nucleus."
      }
    ],
    "tasks": [
      {
        "kind": "number",
        "guided": true,
        "prompt": "Convert 0.4 µm into nm.",
        "answer": 400,
        "unit": "nm",
        "hints": [
          "nm is the smaller unit, so multiply by 1000."
        ],
        "why": "0.4 × 1000 = 400 nm.",
        "numberFeedback": {
          "0.0004": "Going to a smaller unit, multiply by 1000."
        }
      },
      {
        "kind": "number",
        "prompt": "A chloroplast is 5 µm long. It is shown at × 4000. How long is the image in mm?",
        "answer": 20,
        "unit": "mm",
        "hints": [
          "image size = actual size × magnification. Then convert µm to mm."
        ],
        "why": "5 × 4000 = 20 000 µm = 20 mm.",
        "numberFeedback": {
          "20000": "That is in µm. Divide by 1000 for mm."
        }
      },
      {
        "kind": "choice",
        "prompt": "Why can a light microscope not show ribosomes?",
        "options": [
          "Ribosomes are smaller than the resolution of a light microscope",
          "Ribosomes are not stained",
          "Light microscopes cannot magnify above × 10"
        ],
        "answer": 0,
        "hints": [
          "Compare a ribosome’s size with the smallest detail the instrument can resolve."
        ],
        "why": "Ribosomes are about 20 nm, far below the light microscope's resolution of about 200 nm."
      },
      {
        "prompt": "Why might a stain help when observing a nearly transparent specimen?",
        "hints": [
          "Think about how easily structures can be distinguished from their surroundings."
        ],
        "why": "A stain increases contrast so structures are easier to see.",
        "kind": "choice",
        "options": [
          "It increases contrast between structures",
          "It increases the actual size of the cells",
          "It changes the microscope's resolving power",
          "It brings every depth of the specimen into focus"
        ],
        "answer": 0
      },
      {
        "prompt": "At a different objective, 40 graticule divisions align with 100 µm. A cell spans 12 divisions. What is its length in µm?",
        "hints": [
          "First find the actual length of one graticule division, then multiply by 12."
        ],
        "why": "100 ÷ 40 = 2.5 µm per division; 12 × 2.5 = 30 µm.",
        "kind": "number",
        "answer": 30,
        "unit": "µm"
      },
      {
        "prompt": "An image is 24 mm long and the actual object is 40 µm long. What is the magnification? Enter the number only.",
        "hints": [
          "Convert 24 mm to µm before dividing image size by actual size."
        ],
        "why": "24 mm is 24,000 µm; 24,000 ÷ 40 = 600.",
        "kind": "number",
        "answer": 600
      },
      {
        "prompt": "A researcher needs to examine the internal membranes of a cell in a thin section. Which image is most suitable?",
        "hints": [
          "Which method transmits electrons through a thin section?"
        ],
        "why": "A TEM image of a thin section shows internal ultrastructure.",
        "kind": "choice",
        "options": [
          "A transmission electron micrograph",
          "A scanning electron micrograph of the surface",
          "An ordinary photograph of the intact specimen",
          "An unaided view of the intact specimen"
        ],
        "answer": 0
      },
      {
        "prompt": "Which observation can this image support directly?",
        "hints": [
          "What part of the cells does scanning electron microscopy show?"
        ],
        "why": "The image shows differently shaped cell surfaces; it does not show the nucleus inside each cell.",
        "kind": "choice",
        "options": [
          "The cells have differently shaped surfaces",
          "Every cell shown has a nucleus",
          "The cells were alive in the microscope",
          "The cell colours were observed without later processing"
        ],
        "answer": 0,
        "photo": {
          "src": "/assets/micrographs/hb-blood-cells-sem.webp",
          "width": 500,
          "height": 326,
          "alt": "Three coloured blood cells against a dark background: one flattened with a central dip, one roughly spherical and textured, and a smaller irregular cell.",
          "credit": "Scanning electron micrograph, Electron Microscopy Facility, NCI-Frederick. Public domain; colour added and converted to WebP."
        }
      }
    ],
    "catchup": null,
    "misconception": "Forgetting to convert units before dividing, or confusing magnification with resolution.",
    "specification": "2.1.1",
    "schemaVersion": 1
  },
  "catchup": {
    "key": [
      "<b>Magnification</b> = ⟦size of image|size of real object⟧.",
      "<b>Resolution</b> is the minimum distance apart two objects can be for them to be seen as separate.",
      "Optical microscopes use light. Light has a long wavelength, so resolution is low: you cannot resolve ribosomes or fine internal details of mitochondria.",
      "Electron microscopes use a beam of electrons, which has a much shorter wavelength, so resolution is much higher.",
      "A <b>transmission electron microscope</b> passes electrons through a thin specimen: very high resolution, 2-D image. A <b>scanning electron microscope</b> scans electrons across the surface: an image with a three-dimensional appearance, generally at lower resolution than a transmission electron microscope.",
      "Electron microscopes need a vacuum, so specimens must be dead. Preparation can create <b>artefacts</b>.",
      "An <b>eyepiece graticule</b> is calibrated with a <b>stage micrometer</b> so that cells can be measured."
    ],
    "gate": "Use consistent units when calculating magnification.",
    "misconception": "Forgetting to convert units before dividing, or confusing magnification with resolution."
  },
  "takeHome": [
    "Use the same unit for both lengths.\nmagnification = ⟦image size|actual size⟧\nactual size = ⟦image size|magnification⟧\nimage size = actual size × magnification",
    "Resolution is how close two objects can be and still be seen as separate; making an image bigger does not add detail.",
    "Electron microscopes have a higher resolution than light microscopes. A TEM shows internal detail in a thin section, and an SEM shows the surface of a specimen."
  ]
};
