/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How can milk be made lactose-free without taking the sugar out?",
    "model": "Lactose is a disaccharide of glucose and galactose. The enzyme lactase is added to the milk. It catalyses the hydrolysis of lactose: water is used to break the glycosidic bond. The milk then contains glucose and galactose instead of lactose, so nothing has to be taken out."
  },
  "takeHome": [
    "Glucose is a hexose monosaccharide, with six carbon atoms. Ribose is a pentose, with five.",
    "In α-glucose, the OH group on carbon 1 is below the ring. In β-glucose, it is above the ring.",
    "Two monosaccharides join by condensation, forming a glycosidic bond and releasing water. Hydrolysis breaks the bond.",
    "Maltose is glucose + glucose. Sucrose is glucose + fructose. Lactose is glucose + galactose."
  ],
  "sections": [
    {
      "title": "Single sugars",
      "text": [
        "A <b>monosaccharide</b> is a single sugar unit. Glucose, fructose and galactose are examples.",
        "A <b>hexose</b> has six carbon atoms. Glucose is a hexose, with the formula C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>. A <b>pentose</b> has five carbon atoms. Ribose is a pentose, found in RNA and ATP.",
        "Glucose is soluble, so it can be transported in blood plasma. Cells use it in respiration."
      ],
      "figure": "Open-chain D-ribose",
      "question": {
        "ask": "Which statement describes ribose?",
        "hint": "How many carbon atoms does the drawing show?",
        "why": "Ribose has five carbon atoms. It is part of each RNA nucleotide, and of ATP.",
        "options": [
          {
            "text": "A pentose monosaccharide found in RNA",
            "right": true
          },
          {
            "text": "A hexose monosaccharide found in RNA",
            "why": "A hexose has six carbon atoms. Ribose has five."
          },
          {
            "text": "A pentose monosaccharide found in starch",
            "why": "Starch is made of glucose, which is a hexose."
          },
          {
            "text": "A disaccharide found in ATP and RNA",
            "why": "Ribose is a single sugar unit, so it is not a disaccharide."
          }
        ]
      },
      "caption": "Ribose has five carbon atoms. This is its open-chain form."
    },
    {
      "title": "Two forms of glucose",
      "text": [
        "Glucose molecules form rings. There are two forms, called <b>α-glucose</b> and <b>β-glucose</b>.",
        "Look at carbon 1. In α-glucose the OH group is <b>below</b> the ring. In β-glucose it is <b>above</b> the ring. This small difference changes the polymers that glucose can form."
      ],
      "figure": "Compare α- and β-glucose",
      "question": {
        "ask": "How does a molecule of β-glucose differ from a molecule of α-glucose?",
        "hint": "Compare carbon 1 in the two drawings.",
        "why": "Both have the same atoms. Only the position of the OH group on carbon 1 is different.",
        "options": [
          {
            "text": "The OH group on carbon 1 is above the ring",
            "right": true
          },
          {
            "text": "The OH group on carbon 1 is below the ring",
            "why": "That describes α-glucose."
          },
          {
            "text": "It has five carbon atoms instead of six",
            "why": "Both forms are hexoses, with six carbon atoms."
          },
          {
            "text": "It has one more oxygen atom in the ring",
            "why": "Both forms have the same formula, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>."
          }
        ]
      },
      "caption": "Look at the OH on carbon 1. The other groups are not drawn."
    },
    {
      "title": "Joining two sugars",
      "text": [
        "Two monosaccharides join in a condensation reaction. This forms a <b>glycosidic bond</b> and releases a molecule of water. The product is a <b>disaccharide</b>.",
        "Hydrolysis uses a molecule of water to break the glycosidic bond."
      ],
      "figure": "Joining two monosaccharides",
      "question": {
        "ask": "Two molecules of glucose, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, join to form maltose. What is the formula of maltose?",
        "hint": "Add the atoms together, then think about what a condensation reaction releases.",
        "why": "Two glucose molecules contain C<sub>12</sub>H<sub>24</sub>O<sub>12</sub>. One H<sub>2</sub>O is released, which leaves C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>.",
        "options": [
          {
            "text": "C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>",
            "right": true
          },
          {
            "text": "C<sub>12</sub>H<sub>24</sub>O<sub>12</sub>",
            "why": "This adds the two molecules together, but a molecule of water is released when they join."
          },
          {
            "text": "C<sub>12</sub>H<sub>26</sub>O<sub>13</sub>",
            "why": "This adds a molecule of water. Condensation releases one."
          },
          {
            "text": "C<sub>11</sub>H<sub>22</sub>O<sub>11</sub>",
            "why": "Water contains no carbon, so all 12 carbon atoms stay in the maltose."
          }
        ]
      },
      "caption": "A disaccharide. Each hexagon is one sugar unit."
    },
    {
      "title": "Three disaccharides",
      "text": [
        "Each disaccharide contains at least one glucose unit.",
        "<b>Maltose</b> contains two α-glucose units. <b>Sucrose</b> contains glucose and fructose. <b>Lactose</b>, the sugar in milk, contains glucose and galactose."
      ],
      "figure": "Three disaccharides",
      "question": {
        "ask": "Lactose is completely hydrolysed. Which products are formed?",
        "hint": "Which two units does the drawing show in lactose?",
        "why": "Hydrolysis breaks the glycosidic bond, which separates the two sugar units.",
        "options": [
          {
            "text": "Glucose and galactose",
            "right": true
          },
          {
            "text": "Glucose and fructose",
            "why": "These are the products when sucrose is hydrolysed."
          },
          {
            "text": "Two molecules of glucose",
            "why": "These are the products when maltose is hydrolysed."
          },
          {
            "text": "Glucose, galactose and water",
            "why": "Water is used in hydrolysis. It is not a product."
          }
        ]
      },
      "caption": "The two sugar units in each disaccharide."
    }
  ]
};
