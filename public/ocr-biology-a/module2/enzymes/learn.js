/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Why does food break down in hours inside you but last for days on a plate?",
    "model": "Your digestive system releases enzymes, such as amylase. An enzyme lowers the activation energy of a reaction, so the reaction is much faster at body temperature. The substrate binds to the active site, an enzyme–substrate complex forms, and the bonds break more easily. On a plate, these enzymes are missing, so the reactions are very slow."
  },
  "takeHome": [
    "Enzymes are biological catalysts. They lower the activation energy, and they are not used up.",
    "The substrate is complementary to the active site. They form an enzyme–substrate complex, then products are released.",
    "In the induced-fit model, the active site changes shape slightly as the substrate binds. This puts strain on the bonds in the substrate.",
    "Catalase is an intracellular enzyme. Amylase and trypsin are extracellular enzymes."
  ],
  "sections": [
    {
      "title": "Lowering the activation energy",
      "text": [
        "The <b>activation energy</b> is the energy needed for a reaction to start.",
        "An enzyme gives the reaction a different pathway with a <b>lower activation energy</b>. More molecules then have enough energy to react, so the reaction is faster. The enzyme is not used up."
      ],
      "figure": "A lower activation energy",
      "question": {
        "ask": "How does an enzyme increase the rate of a reaction?",
        "hint": "Compare the heights of the two curves.",
        "why": "More molecules now have enough energy to react.",
        "options": [
          {
            "text": "It lowers the activation energy",
            "right": true
          },
          {
            "text": "It gives the substrate more kinetic energy",
            "why": "A higher temperature does this. An enzyme does not."
          },
          {
            "text": "It raises the energy of the products",
            "why": "The reactants and the products have the same energy with or without the enzyme."
          },
          {
            "text": "It increases the activation energy",
            "why": "A higher activation energy would make the reaction slower."
          }
        ]
      },
      "caption": "The peak is lower with the enzyme. The reactants and products are the same."
    },
    {
      "title": "The active site",
      "text": [
        "An enzyme is a globular protein. Its tertiary structure gives it an <b>active site</b> with a specific shape.",
        "Only a substrate with a <b>complementary</b> shape fits. This is why enzymes are <b>specific</b>. When the substrate binds, an <b>enzyme–substrate complex</b> forms."
      ],
      "figure": "An enzyme–substrate complex",
      "question": {
        "ask": "Amylase breaks down starch but not protein. Which statement explains this?",
        "hint": "What must happen before a reaction can be catalysed?",
        "why": "Protein cannot bind, so no enzyme–substrate complex forms.",
        "options": [
          {
            "text": "Protein is not complementary to the active site",
            "right": true
          },
          {
            "text": "Protein has the same shape as the active site",
            "why": "The substrate has a complementary shape, not the same shape."
          },
          {
            "text": "Protein changes the active site of the enzyme",
            "why": "Protein does not bind to the active site of amylase."
          },
          {
            "text": "Protein needs a lower temperature to react",
            "why": "The temperature does not decide which substrate fits."
          }
        ]
      },
      "caption": "The substrate has a shape complementary to the active site."
    },
    {
      "title": "Two models",
      "text": [
        "In the <b>lock-and-key</b> model, the active site already has the right shape for the substrate.",
        "In the <b>induced-fit</b> model, the active site changes shape slightly as the substrate binds, so that it fits more closely. This puts <b>strain</b> on the bonds in the substrate, which lowers the activation energy. After the reaction, the products leave and the enzyme can be used again."
      ],
      "figure": "Induced fit at the active site",
      "question": {
        "ask": "What does the induced-fit model say that the lock-and-key model does not?",
        "hint": "Look at the active site before and after the substrate binds.",
        "why": "The closer fit puts strain on the bonds in the substrate, so they break more easily.",
        "options": [
          {
            "text": "The active site changes shape as the substrate binds",
            "right": true
          },
          {
            "text": "The substrate binds to the active site of the enzyme",
            "why": "Both models say this."
          },
          {
            "text": "The enzyme is permanently changed by the reaction",
            "why": "The enzyme is unchanged at the end, so it can be used again."
          },
          {
            "text": "The substrate and the active site do not need to fit",
            "why": "They must still fit. The active site moulds around the substrate."
          }
        ]
      },
      "caption": "The active site closes around the substrate, then returns to its original shape."
    },
    {
      "title": "Inside and outside cells",
      "text": [
        "<b>Intracellular</b> enzymes work inside cells. <b>Catalase</b> breaks down hydrogen peroxide, which is toxic, into water and oxygen.",
        "<b>Extracellular</b> enzymes are secreted and work outside cells. <b>Amylase</b> breaks down starch into maltose in the mouth and small intestine. <b>Trypsin</b> breaks down proteins in the small intestine."
      ],
      "question": {
        "ask": "Why is trypsin described as an extracellular enzyme?",
        "hint": "Where does it do its job?",
        "why": "Cells in the pancreas make trypsin, but it does its job after it has been secreted.",
        "options": [
          {
            "text": "It works in the small intestine, outside cells",
            "right": true
          },
          {
            "text": "It is made in the small intestine, outside cells",
            "why": "All enzymes are made inside cells. Trypsin comes from the pancreas."
          },
          {
            "text": "It breaks down proteins that are inside cells",
            "why": "It breaks down proteins from food, outside the cells."
          },
          {
            "text": "It breaks down hydrogen peroxide inside cells",
            "why": "This is catalase, an intracellular enzyme."
          }
        ]
      }
    }
  ]
};
