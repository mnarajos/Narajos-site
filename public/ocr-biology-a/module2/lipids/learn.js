/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Why won’t oil mix with water?",
    "model": "Oil is made of triglycerides. Their fatty acid tails are non-polar, so they are hydrophobic. Water molecules are polar and form hydrogen bonds with each other, but not with the tails. The triglycerides are insoluble, so the oil stays separate from the water."
  },
  "takeHome": [
    "A triglyceride is one glycerol joined to three fatty acids by ester bonds. Its formation releases three molecules of water.",
    "Saturated fatty acids have no carbon–carbon double bonds. Unsaturated fatty acids have at least one, which makes the chain bend.",
    "Triglycerides are energy stores. They are insoluble, so they do not affect water potential.",
    "Phospholipids have a hydrophilic phosphate head and two hydrophobic tails, so they form a bilayer in water. Cholesterol regulates the fluidity of membranes."
  ],
  "sections": [
    {
      "title": "Building a triglyceride",
      "text": [
        "A <b>triglyceride</b> is made of one molecule of <b>glycerol</b> and three <b>fatty acids</b>.",
        "Each fatty acid joins to the glycerol in a condensation reaction. This forms an <b>ester bond</b> and releases water. Hydrolysis breaks the ester bonds again."
      ],
      "figure": "Triglyceride structure",
      "question": {
        "ask": "How many molecules of water are released when one triglyceride forms?",
        "hint": "Count the ester bonds in the drawing.",
        "why": "Three ester bonds form, and each condensation reaction releases one molecule of water.",
        "options": [
          {
            "text": "Three",
            "right": true
          },
          {
            "text": "One",
            "why": "One molecule is released for each ester bond, and there are three bonds."
          },
          {
            "text": "Two",
            "why": "A phospholipid has two fatty acids. A triglyceride has three."
          },
          {
            "text": "None",
            "why": "Ester bonds form by condensation, which releases water."
          }
        ]
      },
      "caption": "Three ester bonds join the fatty acids to glycerol."
    },
    {
      "title": "Saturated and unsaturated",
      "text": [
        "A <b>saturated</b> fatty acid has no double bonds between its carbon atoms. An <b>unsaturated</b> fatty acid has one or more <b>carbon–carbon double bonds</b>.",
        "A double bond usually puts a bend in the chain. Bent chains cannot pack closely together, so many unsaturated triglycerides are liquid at room temperature. We call them oils."
      ],
      "drawing": {
        "svg": "<svg viewBox=\"0 0 390 320\" role=\"img\" aria-label=\"Two fatty acids, each with a carboxyl group at one end. The saturated chain is straight. The unsaturated chain bends at its carbon to carbon double bond.\"><g font-family=\"inherit\" font-size=\"17\" fill=\"#24323e\"><text x=\"12\" y=\"24\" font-size=\"16\">saturated</text><text x=\"24\" y=\"84\" text-anchor=\"middle\" font-size=\"16\">HO</text><path d=\"M37 78H50\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><text x=\"58\" y=\"84\" text-anchor=\"middle\" font-size=\"16\">C</text><path d=\"M55.5 68V58M60.5 68V58\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><text x=\"58\" y=\"54\" text-anchor=\"middle\" font-size=\"16\">O</text><path d=\"M66 75L75 70\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><path d=\"M75.0 70.0L94.1 81.0L113.1 70.0L132.2 81.0L151.2 70.0L170.3 81.0L189.3 70.0L208.4 81.0L227.4 70.0L246.5 81.0L265.5 70.0L284.6 81.0L303.6 70.0L322.7 81.0L341.7 70.0\" fill=\"none\" stroke=\"#2f6f5e\" stroke-width=\"3\"/><text x=\"12\" y=\"128\" font-size=\"16\">unsaturated</text><text x=\"24\" y=\"184\" text-anchor=\"middle\" font-size=\"16\">HO</text><path d=\"M37 178H50\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><text x=\"58\" y=\"184\" text-anchor=\"middle\" font-size=\"16\">C</text><path d=\"M55.5 168V158M60.5 168V158\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><text x=\"58\" y=\"154\" text-anchor=\"middle\" font-size=\"16\">O</text><path d=\"M66 175L75 170\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><path d=\"M75.0 170.0L94.1 181.0L113.1 170.0L132.2 181.0L151.2 170.0L170.3 181.0L189.3 170.0\" fill=\"none\" stroke=\"#2f6f5e\" stroke-width=\"3\"/><path d=\"M208.4 181.0L208.4 203.0L227.4 214.0L227.4 236.0L246.5 247.0L246.5 269.0L265.5 280.0L265.5 302.0\" fill=\"none\" stroke=\"#2f6f5e\" stroke-width=\"3\"/><path d=\"M189.3 170.0L208.4 181.0M189.5 175.9L203.2 183.8\" fill=\"none\" stroke=\"#b3261e\" stroke-width=\"3\"/><text x=\"212.36791218280362\" y=\"167.0\" font-size=\"16\" fill=\"#b3261e\">C=C double bond</text></g></svg>",
        "caption": "Both chains have the same number of carbon atoms, one at each corner. The hydrogen atoms on the chains are not drawn."
      },
      "question": {
        "ask": "Sunflower oil is liquid at room temperature. What does this suggest about many of its fatty acids?",
        "hint": "What does a double bond do to the shape of the chain?",
        "why": "The bends keep the molecules further apart, so the forces between them are weaker.",
        "options": [
          {
            "text": "They have double bonds, so they cannot pack closely",
            "right": true
          },
          {
            "text": "They have double bonds, so they pack closely together",
            "why": "Double bonds bend the chain, which stops the molecules packing closely."
          },
          {
            "text": "They have no double bonds, so their chains are straight",
            "why": "Straight, saturated chains pack closely. Those fats are usually solid."
          },
          {
            "text": "They have no ester bonds, so they separate easily",
            "why": "All triglycerides have ester bonds."
          }
        ]
      }
    },
    {
      "title": "Storing energy",
      "text": [
        "Triglycerides have many C–H bonds. When they are respired, a lot of energy is transferred for the synthesis of ATP.",
        "They are hydrophobic and <b>insoluble</b>, so they do not affect the water potential of the cell. In animals, they are stored under the skin and around organs, where they also insulate and protect."
      ],
      "question": {
        "ask": "A cell stores a large amount of triglyceride. Why does this not cause water to enter the cell?",
        "hint": "Which substances affect water potential?",
        "why": "Only dissolved substances lower the water potential of the cell.",
        "options": [
          {
            "text": "Triglycerides are insoluble in water",
            "right": true
          },
          {
            "text": "Triglycerides are small and soluble",
            "why": "Small, soluble molecules would lower the water potential, so water would enter."
          },
          {
            "text": "Triglycerides form hydrogen bonds with water",
            "why": "The tails are hydrophobic. They do not form hydrogen bonds with water."
          },
          {
            "text": "Triglycerides raise the water potential of the cell",
            "why": "They do not dissolve, so they have no effect on water potential."
          }
        ]
      }
    },
    {
      "title": "Phospholipids",
      "text": [
        "In a <b>phospholipid</b>, a phosphate group replaces one of the fatty acids.",
        "The phosphate head is <b>hydrophilic</b>: it is attracted to water. The two fatty acid tails are <b>hydrophobic</b>: they are repelled by water. In water, phospholipids form a <b>bilayer</b>, with the heads outside and the tails inside."
      ],
      "figure": "Phospholipids in water",
      "question": {
        "ask": "Which part of a phospholipid is found in the middle of a bilayer?",
        "hint": "There is water on both sides of the bilayer.",
        "why": "The tails point inwards, away from the water on both sides.",
        "options": [
          {
            "text": "The fatty acid tails, because they are hydrophobic",
            "right": true
          },
          {
            "text": "The fatty acid tails, because they are hydrophilic",
            "why": "The position is right, but the tails are repelled by water, so they are hydrophobic."
          },
          {
            "text": "The phosphate heads, because they are hydrophobic",
            "why": "The heads are attracted to water, so they face outwards."
          },
          {
            "text": "The phosphate heads, because they are hydrophilic",
            "why": "Hydrophilic heads face the water, on the outside of the bilayer."
          }
        ]
      },
      "caption": "The heads face the water and the tails face each other."
    },
    {
      "title": "Cholesterol",
      "text": [
        "<b>Cholesterol</b> is a small lipid. It fits between the phospholipids in cell membranes.",
        "At high temperatures, it limits the movement of the phospholipids. At low temperatures, it stops them packing too closely. The membrane is kept stable, and not too fluid or too rigid."
      ],
      "question": {
        "ask": "What effect does cholesterol have on a cell membrane at a high temperature?",
        "hint": "At high temperatures, phospholipids have more kinetic energy.",
        "why": "Cholesterol restricts the movement of the phospholipids, so the membrane stays stable.",
        "options": [
          {
            "text": "It makes the membrane less fluid",
            "right": true
          },
          {
            "text": "It makes the membrane more fluid",
            "why": "At high temperatures, cholesterol limits movement. It stops the membrane becoming too fluid."
          },
          {
            "text": "It breaks the bilayer into two layers",
            "why": "Cholesterol helps to keep the bilayer stable."
          },
          {
            "text": "It forms channels for ions to move through",
            "why": "Channel proteins do this, not cholesterol."
          }
        ]
      }
    }
  ]
};
