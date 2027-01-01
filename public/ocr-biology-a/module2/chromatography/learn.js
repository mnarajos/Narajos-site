/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Why does black ink spread into different colours when the paper gets wet?",
    "model": "Black ink is a mixture of pigments. The water is the mobile phase and the paper is the stationary phase. Pigments that are more soluble in water, and held less strongly by the paper, are carried further. The pigments separate, so different colours can be seen."
  },
  "takeHome": [
    "Chromatography separates substances because they differ in their solubility in the mobile phase and in how strongly the stationary phase holds them.",
    "Draw the origin in pencil and keep it above the solvent. Mark the solvent front as soon as you take the paper out.",
    "Rf = ⟦distance moved by the substance|distance moved by the solvent⟧ Measure from the origin to the centre of the spot. Rf has no units.",
    "Rf values help to identify a substance only when they are compared with the values for known substances under the same conditions."
  ],
  "sections": [
    {
      "title": "Why substances separate",
      "text": [
        "<b>Chromatography</b> separates the substances in a mixture, such as amino acids, sugars, vitamins, nucleic acids or pigments.",
        "The solvent is the <b>mobile phase</b>. It moves, carrying dissolved substances with it. The <b>stationary phase</b> does not move. It is the paper in paper chromatography, or a thin layer of silica on a plate in thin-layer chromatography (TLC).",
        "A substance moves further if it is more soluble in the mobile phase and is held less strongly by the stationary phase."
      ],
      "photo": {
        "src": "/assets/contributed-photos/bank/meade-b1-105.webp",
        "width": 1000,
        "height": 750,
        "alt": "A strip of paper with four spots of ink on a pencil line. Each ink has spread away from the line into bands of different colours.",
        "caption": "Four inks after chromatography. The origin is on the right. Each ink was a mixture of pigments, which moved different distances.",
        "credit": "Photograph: Mr R. Meade"
      },
      "question": {
        "ask": "Amino acid X moves further up a TLC plate than amino acid Y. Which statement could explain this?",
        "hint": "What carries a substance up the plate, and what holds it back?",
        "why": "The mobile phase carries X further because the stationary phase holds it back less.",
        "options": [
          {
            "text": "X is held less strongly by the stationary phase than Y",
            "right": true
          },
          {
            "text": "X is held more strongly by the stationary phase than Y",
            "why": "A substance that is held more strongly moves a shorter distance."
          },
          {
            "text": "X is less soluble in the mobile phase than Y",
            "why": "A less soluble substance is carried a shorter distance by the solvent."
          },
          {
            "text": "X was in contact with the solvent for longer than Y",
            "why": "Both amino acids are on the same plate, so they were in the solvent for the same time."
          }
        ]
      }
    },
    {
      "title": "Setting up",
      "text": [
        "Draw the <b>origin line</b> in pencil, because pencil does not dissolve in the solvent.",
        "Put a small spot of the mixture on the origin. Let it dry, then add more to the same place. This gives a small, concentrated spot.",
        "Stand the paper in the solvent with the origin <b>above</b> the solvent. Take it out before the solvent reaches the top, and mark the <b>solvent front</b> straight away, before the solvent evaporates.",
        "Amino acids are colourless. Spray the dry paper with <b>ninhydrin</b> to make the spots visible."
      ],
      "photo": {
        "src": "/assets/contributed-photos/bank/meade-b1-005.webp",
        "width": 594,
        "height": 931,
        "alt": "A strip of paper hangs in a beaker. Four ink spots sit on a pencil line, and the bottom edge of the paper dips into clear liquid below the line.",
        "caption": "Four inks at the start. The pencil line and the spots are above the solvent.",
        "credit": "Photograph: Mr R. Meade"
      },
      "question": {
        "ask": "A student stands the paper so that the origin line is below the surface of the solvent. What will happen?",
        "hint": "The spots contain substances that are soluble in this solvent.",
        "why": "The spots must start above the solvent, so that the substances travel up the paper instead of dissolving into the beaker.",
        "options": [
          {
            "text": "The substances dissolve into the solvent in the beaker",
            "right": true
          },
          {
            "text": "The substances travel up the paper more quickly",
            "why": "The spots are under the liquid, so the substances leave the paper."
          },
          {
            "text": "The pencil line dissolves and moves up the paper",
            "why": "Pencil does not dissolve in the solvent. That is why it is used."
          },
          {
            "text": "The solvent is unable to move up the paper",
            "why": "The solvent still soaks up the paper. The problem is what happens to the spots."
          }
        ]
      }
    },
    {
      "title": "Calculating Rf",
      "text": [
        "The <b>Rf value</b> compares how far a substance moved with how far the solvent moved.",
        "Rf = ⟦distance moved by the substance|distance moved by the solvent⟧",
        "Measure both distances from the origin. Measure to the <b>centre</b> of the spot. Rf is a ratio, so it has no units."
      ],
      "example": [
        "A spot moved 3.1 cm. The solvent moved 6.7 cm.",
        "Rf = ⟦distance moved by the substance|distance moved by the solvent⟧",
        "Rf = ⟦3.1|6.7⟧ = 0.46 (2 significant figures)"
      ],
      "question": {
        "ask": "On another plate, the centre of a spot is 5.2 cm from the origin. The solvent front is 8.0 cm from the origin. What is the Rf value?",
        "hint": "A spot cannot move further than the solvent, so Rf cannot be more than 1.",
        "why": "Rf = ⟦5.2|8.0⟧ = 0.65. The centimetres cancel, so Rf has no units.",
        "options": [
          {
            "text": "0.65",
            "right": true
          },
          {
            "text": "0.65 cm",
            "why": "The number is right, but Rf is one distance divided by another, so it has no units."
          },
          {
            "text": "1.54",
            "why": "The distances are the wrong way round. Divide the distance moved by the spot by the distance moved by the solvent."
          },
          {
            "text": "2.8",
            "why": "That is the distance between the spot and the solvent front. Rf is a ratio, not a difference."
          }
        ]
      },
      "drawing": {
        "svg": "<svg viewBox=\"0 0 390 330\" role=\"img\" aria-label=\"A chromatography strip. One arrow runs from the origin to the centre of the spot. A longer arrow runs from the origin to the solvent front.\"><g fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"><rect x=\"120\" y=\"20\" width=\"130\" height=\"285\" fill=\"#fbfaf5\"/><path d=\"M120 60H250M120 262H250\"/></g><path d=\"M120 284H250\" stroke=\"#2b7bba\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/><ellipse cx=\"185\" cy=\"155\" rx=\"17\" ry=\"11\" fill=\"#6fae62\"/><g fill=\"none\" stroke-width=\"2.4\"><path d=\"M145 262V163\" stroke=\"#8a4b00\"/><path d=\"M227 262V68\" stroke=\"#5b3a9b\"/></g><path d=\"M139 165L145 154L151 165Z\" fill=\"#8a4b00\"/><path d=\"M221 71L227 60L233 71Z\" fill=\"#5b3a9b\"/><g font-family=\"inherit\" font-size=\"17\" fill=\"#24323e\"><text x=\"262\" y=\"66\">solvent front</text><text x=\"262\" y=\"268\">origin</text><text x=\"262\" y=\"292\">solvent level</text><g fill=\"#8a4b00\"><text x=\"6\" y=\"195\">distance</text><text x=\"6\" y=\"216\">moved by the</text><text x=\"6\" y=\"237\">substance</text></g><g fill=\"#5b3a9b\"><text x=\"262\" y=\"150\">distance</text><text x=\"262\" y=\"171\">moved by the</text><text x=\"262\" y=\"192\">solvent</text></g></g></svg>",
        "caption": "Both distances start at the origin. The first ends at the centre of the spot."
      }
    },
    {
      "title": "Identifying a substance",
      "text": [
        "Compare an Rf value with the values for known substances. The comparison is fair only if the conditions are the same: the same solvent, the same stationary phase and the same temperature.",
        "Two substances can have similar Rf values, so a match is evidence of identity, not proof."
      ],
      "photo": {
        "src": "/assets/required-practicals/rp7-leaf-chromatogram.webp",
        "width": 423,
        "height": 865,
        "alt": "A pale plate with an origin line near the bottom. Above the left-hand sample are separate green and yellow spots at different heights.",
        "caption": "Leaf pigments separated by TLC. Each coloured spot above the origin has its own Rf value.",
        "credit": "Photograph: <a href=\"https://doi.org/10.32388/I14RGE.2\">Vishwajit Adiga and colleagues</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>, cropped"
      },
      "question": {
        "ask": "An unknown amino acid has an Rf value of 0.60. A data table gives 0.60 for valine, but in a different solvent. What can the student conclude?",
        "hint": "Which conditions must be the same before two Rf values can be compared?",
        "why": "Rf depends on the solvent. The student should run valine beside the unknown amino acid, on the same plate and in the same solvent.",
        "options": [
          {
            "text": "It cannot be identified, because Rf depends on the solvent",
            "right": true
          },
          {
            "text": "It is valine, because the two Rf values are the same",
            "why": "The same amino acid can have a different Rf value in a different solvent, so this match means little."
          },
          {
            "text": "It is not valine, because the two solvents are different",
            "why": "A different solvent does not rule valine out. It means that the values cannot be compared."
          },
          {
            "text": "It is a mixture, because its Rf value is less than 1",
            "why": "Every Rf value is between 0 and 1. It does not show whether a spot is a mixture."
          }
        ]
      }
    }
  ]
};
