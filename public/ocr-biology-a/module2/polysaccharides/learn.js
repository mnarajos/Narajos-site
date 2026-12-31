/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Pasta and cotton are both made from glucose, so why can you only digest the pasta?",
    "model": "Pasta contains starch, which is made of α-glucose. Cotton is cellulose, which is made of β-glucose, with every other unit inverted. The glycosidic bonds are different shapes. Human digestive enzymes have active sites that are complementary to the bonds in starch, but not to the bonds in cellulose, so only the starch is hydrolysed."
  },
  "takeHome": [
    "Starch and glycogen are made of α-glucose. Cellulose is made of β-glucose.",
    "Starch and glycogen are good energy stores because they are compact, insoluble and easily hydrolysed to glucose.",
    "Glycogen has the most branches, so it has many ends where enzymes can release glucose quickly.",
    "In cellulose, alternate β-glucose units are inverted. Hydrogen bonds hold the straight chains together in strong microfibrils."
  ],
  "sections": [
    {
      "title": "Starch",
      "text": [
        "Starch is the energy store in plants. It is a mixture of two polymers of α-glucose.",
        "<b>Amylose</b> has 1,4 glycosidic bonds only. Its unbranched chain coils into a helix. <b>Amylopectin</b> has 1,4 bonds along its chains and <b>1,6 bonds</b> at its branches."
      ],
      "figure": "Polysaccharides and glucose units",
      "question": {
        "ask": "What does amylopectin have that amylose does not have?",
        "hint": "Which of the two polymers has branches?",
        "why": "The 1,6 bonds form the branches in amylopectin. Amylose has no branches.",
        "options": [
          {
            "text": "1,6 glycosidic bonds",
            "right": true
          },
          {
            "text": "1,4 glycosidic bonds",
            "why": "Both polymers have 1,4 bonds along their chains."
          },
          {
            "text": "β-glucose units",
            "why": "Both polymers are made of α-glucose."
          },
          {
            "text": "A coiled, unbranched chain",
            "why": "This describes amylose."
          }
        ]
      },
      "caption": "Each hexagon is one glucose unit."
    },
    {
      "title": "Why store glucose as a polymer?",
      "text": [
        "Starch and glycogen are <b>insoluble</b>, so they do not lower the water potential of the cell. They are also <b>compact</b>, so a lot of glucose fits in a small space.",
        "When a cell needs glucose, the polymer is hydrolysed."
      ],
      "question": {
        "ask": "A plant cell converts its glucose into starch. How does this help the cell?",
        "hint": "Glucose is soluble. What do dissolved substances do to water potential?",
        "why": "Dissolved glucose lowers the water potential of the cell. Starch is insoluble, so it does not.",
        "options": [
          {
            "text": "Less water enters the cell by osmosis",
            "right": true
          },
          {
            "text": "The starch lowers the water potential",
            "why": "Starch is insoluble, so it does not affect the water potential."
          },
          {
            "text": "The starch diffuses out of the cell faster",
            "why": "Starch molecules are too large to pass through the membrane."
          },
          {
            "text": "The starch dissolves, so it is easy to transport",
            "why": "Starch is insoluble. Plants transport sugars as sucrose."
          }
        ]
      }
    },
    {
      "title": "Glycogen",
      "text": [
        "Glycogen is the energy store in animals. It has the same bonds as amylopectin, but it has <b>more branches</b>.",
        "Enzymes release glucose from the ends of the branches. More ends means that glucose can be released faster."
      ],
      "figure": "Branched and straight chains",
      "question": {
        "ask": "How is the structure of glycogen suited to active animals?",
        "hint": "Where on the molecule do the enzymes work?",
        "why": "Many enzymes can work at the same time, one at each end, so respiration can be supplied quickly.",
        "options": [
          {
            "text": "Many branch ends allow fast release of glucose",
            "right": true
          },
          {
            "text": "Long straight chains form strong fibres",
            "why": "This describes cellulose."
          },
          {
            "text": "Many branch ends make the molecule soluble",
            "why": "Glycogen is insoluble. That is why it can be stored."
          },
          {
            "text": "Its β-glucose units release more energy",
            "why": "Glycogen is made of α-glucose."
          }
        ]
      },
      "caption": "Glycogen has many ends. The dashed lines in cellulose are hydrogen bonds."
    },
    {
      "title": "Cellulose",
      "text": [
        "Cellulose gives strength to plant cell walls. It is made of <b>β-glucose</b> joined by 1,4 bonds.",
        "Each β-glucose unit is <b>inverted</b> compared with the one before it. This makes long, straight chains. Many <b>hydrogen bonds</b> hold the parallel chains together, forming microfibrils."
      ],
      "figure": "Alternating units in cellulose",
      "question": {
        "ask": "One hydrogen bond is weak. Why are cellulose microfibrils so strong?",
        "hint": "Look at the dashed lines between the two chains.",
        "why": "Each hydrogen bond is weak, but a very large number of them together are strong.",
        "options": [
          {
            "text": "There are many hydrogen bonds between the chains",
            "right": true
          },
          {
            "text": "There are many glycosidic bonds between the chains",
            "why": "Glycosidic bonds join the glucose units within a chain, not one chain to another."
          },
          {
            "text": "The chains have many branches that link together",
            "why": "Cellulose chains are straight and unbranched."
          },
          {
            "text": "The chains coil tightly around each other",
            "why": "Coiling is found in amylose. Cellulose chains are straight and parallel."
          }
        ]
      },
      "caption": "The dots show that every other unit is inverted."
    }
  ]
};
