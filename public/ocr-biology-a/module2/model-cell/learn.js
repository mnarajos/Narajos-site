/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Why does a mouse have to eat so much more often than an elephant?",
    "model": "A mouse is small, so it has a large surface area to volume ratio. It loses heat quickly for its size. It needs a high rate of respiration to replace this heat and keep its body temperature constant, so it needs more food for each gram of its body than an elephant does."
  },
  "takeHome": [
    "As an organism gets larger, its surface area to volume ratio gets smaller.",
    "Large organisms need specialised exchange surfaces and transport systems, because diffusion alone is too slow.",
    "Good exchange surfaces have a large surface area, a short diffusion distance and a steep concentration gradient.",
    "Agar cubes are a model of cells. They show the effect of size on diffusion, but they have no membrane."
  ],
  "sections": [
    {
      "title": "Surface area to volume ratio",
      "text": [
        "Substances enter an organism through its <b>surface</b>, but they are used throughout its <b>volume</b>.",
        "When an organism gets larger, its volume increases faster than its surface area. Its <b>surface area to volume ratio</b> gets smaller."
      ],
      "figure": "Size and surface area to volume",
      "question": {
        "ask": "A cube has sides of 3 cm. What is its surface area to volume ratio?",
        "hint": "A cube has six faces. Find the area of one face first.",
        "why": "The surface area is 6 × 3 × 3 = 54 cm². The volume is 3 × 3 × 3 = 27 cm³. 54 : 27 = 2 : 1.",
        "options": [
          {
            "text": "2 : 1",
            "right": true
          },
          {
            "text": "6 : 1",
            "why": "This is the ratio for a cube with sides of 1 cm."
          },
          {
            "text": "1 : 3",
            "why": "One face is 9 cm² and the volume is 27 cm³. Include all six faces."
          },
          {
            "text": "54 : 1",
            "why": "54 cm² is the surface area. Now divide it by the volume."
          }
        ]
      },
      "caption": "When the side doubles, the ratio halves."
    },
    {
      "title": "Why large organisms need exchange surfaces",
      "text": [
        "In a small organism, such as a single cell, diffusion across the outer surface is fast enough.",
        "In a large organism, the ratio is too small and the <b>diffusion distance</b> to the inner cells is too long. Large organisms have <b>exchange surfaces</b>, such as alveoli, gills and root hair cells, and a <b>transport system</b>. A good exchange surface has a large surface area, thin walls, and a concentration gradient that is kept steep by blood flow and ventilation."
      ],
      "question": {
        "ask": "How does blood flow help gas exchange in the alveoli?",
        "hint": "What happens to the oxygen after it enters the blood?",
        "why": "Blood carries oxygen away, so the concentration of oxygen in the blood stays lower than in the alveoli.",
        "options": [
          {
            "text": "It keeps the concentration gradient steep",
            "right": true
          },
          {
            "text": "It makes the walls of the alveoli thinner",
            "why": "The walls are thin because they are made of flat cells."
          },
          {
            "text": "It increases the surface area of the alveoli",
            "why": "The large number of alveoli gives the large surface area."
          },
          {
            "text": "It moves oxygen against its concentration gradient",
            "why": "Oxygen moves by diffusion, down its concentration gradient."
          }
        ]
      }
    },
    {
      "title": "Size and heat",
      "text": [
        "Heat is lost from the surface of the body. Small mammals have a <b>large surface area to volume ratio</b>, so they lose heat faster for their size.",
        "They have a higher <b>rate of respiration</b> per gram, which releases more heat. Body shape, fur and behaviour also affect heat loss."
      ],
      "question": {
        "ask": "Which mammal would you expect to use the most oxygen per gram of its body in one hour?",
        "hint": "The question asks about each gram, not the whole animal.",
        "why": "It has the largest surface area to volume ratio, so it loses heat fastest and respires fastest for its size.",
        "options": [
          {
            "text": "A shrew with a mass of 6 g",
            "right": true
          },
          {
            "text": "A rabbit with a mass of 2 kg",
            "why": "It is larger than the shrew, so it loses less heat per gram."
          },
          {
            "text": "A sheep with a mass of 67 kg",
            "why": "A larger mammal has a smaller surface area to volume ratio."
          },
          {
            "text": "An elephant with a mass of 4,000 kg",
            "why": "It uses the most oxygen in total, but the least per gram."
          }
        ]
      }
    },
    {
      "title": "Modelling cells with agar",
      "text": [
        "Cut agar that contains an indicator into cubes of <b>different sizes</b>. Put them into the same solution, such as dilute acid. The colour changes as the acid diffuses in.",
        "Measure the <b>time</b> for each cube to change colour completely. Or remove the cubes after the same time, cut them open, and measure how far the colour has moved. Keep the temperature, volume and concentration of the solution the same, and repeat."
      ],
      "question": {
        "ask": "Why is a cube of agar only a limited model of a cell?",
        "hint": "What does a cell have on its outside?",
        "why": "A membrane controls what enters a cell. Agar lets the solution diffuse in freely.",
        "options": [
          {
            "text": "It has no cell membrane",
            "right": true
          },
          {
            "text": "Its size can be changed",
            "why": "This is useful, because size is the variable being tested."
          },
          {
            "text": "Substances cannot diffuse into it",
            "why": "Diffusion into the agar is what the investigation measures."
          },
          {
            "text": "It has no surface area to volume ratio",
            "why": "Every solid object has a surface area and a volume."
          }
        ]
      }
    }
  ]
};
