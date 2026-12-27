/* OCR Biology A: hidden working copy; scientific review is in progress. */
window.OcrPolysaccharidesCopy = {
  "concept": {
    "id": "polysac",
    "title": "Starch, glycogen, and cellulose",
    "spec": "OCR H420 2.1.2(e–g)",
    "needs": [
      "sugars"
    ],
    "key": [
      "<b>Starch</b> and <b>glycogen</b> contain α-glucose units connected by glycosidic bonds. <b>Cellulose</b> contains β-glucose units joined together.",
      "Starch (plants) and glycogen (animals) are energy stores: insoluble, so they do not affect water potential; compact; easily hydrolysed to glucose.",
      "Glycogen is more highly branched than starch, so there are more ends where enzymes can hydrolyse it, releasing glucose rapidly.",
      "In cellulose, alternate β-glucose molecules are inverted, giving long straight chains. Hydrogen bonds between parallel chains form <b>microfibrils</b>, which give strength to plant cell walls.",
      "<b>Amylose</b> is an unbranched chain of α-glucose with 1,4 glycosidic bonds and coils; <b>amylopectin</b> has α-1,4 links in chains and α-1,6 links at branches. Starch contains both. Glycogen also has α-1,4 chains and α-1,6 branches and is more highly branched than amylopectin."
    ],
    "gate": "Relating structure to function is the core skill of A-level Biology. Polysaccharides are the first place it is examined.",
    "st": 2,
    "qs": []
  },
  "takeHome": [
    "Starch and glycogen are made of α-glucose units and store energy: they are insoluble, so they do not affect water potential, they are compact and they are easily hydrolysed to glucose.",
    "Glycogen is more highly branched than starch, so there are more ends for enzymes to hydrolyse and glucose is released rapidly.",
    "Cellulose is made of β-glucose, with alternate molecules inverted to give long straight chains; hydrogen bonds between parallel chains form microfibrils that strengthen plant cell walls.",
    "Glycogen has more branches, so enzymes act at more ends and release glucose faster."
  ],
  "challenge": {
    "teaching": "<p>Starch and glycogen store energy; cellulose is structural. Amylose is unbranched, amylopectin and glycogen branch, and cellulose chains are linked by hydrogen bonds.</p>",
    "ids": [
      "ps-branch",
      "ps-bonds",
      "ps-starch",
      "ps-water"
    ],
    "tasks": {
      "ps-branch": {
        "route": "challenge",
        "title": "A rapid energy store",
        "intro": "<p>Apply what you know about polysaccharide structure and function.</p>",
        "prompt": "A cell needs a storage polymer from which glucose can be released rapidly. Which feature provides many ends for enzymes?",
        "kind": "choice",
        "choices": [
          [
            "b",
            "Frequent branching"
          ],
          [
            "s",
            "Straight, unbranched chains"
          ],
          [
            "h",
            "Hydrogen bonds between cellulose chains"
          ],
          [
            "c",
            "A cellulose cell wall"
          ]
        ],
        "answer": "b",
        "hints": [
          "Link the named structure or property to its biological effect."
        ],
        "correct": "Branching creates more chain ends for enzymes to act on.",
        "retry": "Use the hint to connect structure to function.",
        "model": "Branching creates more chain ends for enzymes to act on.",
        "next": "ps-bonds"
      },
      "ps-bonds": {
        "route": "challenge",
        "title": "Cell wall fibres",
        "intro": "<p>Apply what you know about polysaccharide structure and function.</p>",
        "prompt": "Which bond links neighbouring cellulose chains into strong fibres?",
        "kind": "choice",
        "choices": [
          [
            "h",
            "Hydrogen bonds"
          ],
          [
            "g",
            "Glycosidic bonds"
          ],
          [
            "p",
            "Peptide bonds"
          ],
          [
            "e",
            "Ester bonds"
          ]
        ],
        "answer": "h",
        "hints": [
          "Link the named structure or property to its biological effect."
        ],
        "correct": "Hydrogen bonds link adjacent cellulose chains; glycosidic bonds join glucose within a chain.",
        "retry": "Use the hint to connect structure to function.",
        "model": "Hydrogen bonds link adjacent cellulose chains; glycosidic bonds join glucose within a chain.",
        "next": "ps-starch"
      },
      "ps-starch": {
        "route": "challenge",
        "title": "Two parts of starch",
        "intro": "<p>Apply what you know about polysaccharide structure and function.</p>",
        "prompt": "Which statement distinguishes amylose from amylopectin?",
        "kind": "choice",
        "choices": [
          [
            "a",
            "Amylose is unbranched; amylopectin has branches"
          ],
          [
            "b",
            "Amylose is branched; amylopectin is unbranched"
          ],
          [
            "c",
            "Both are made of β-glucose"
          ],
          [
            "d",
            "Only amylose contains glycosidic bonds"
          ]
        ],
        "answer": "a",
        "hints": [
          "Link the named structure or property to its biological effect."
        ],
        "correct": "Amylose is unbranched and coiled; amylopectin is branched.",
        "retry": "Use the hint to connect structure to function.",
        "model": "Amylose is unbranched and coiled; amylopectin is branched.",
        "next": "ps-water"
      },
      "ps-water": {
        "route": "challenge",
        "title": "Water balance",
        "intro": "<p>Apply what you know about polysaccharide structure and function.</p>",
        "prompt": "Why is an insoluble carbohydrate useful as a storage substance?",
        "kind": "choice",
        "choices": [
          [
            "a",
            "It has little effect on the cell’s water potential"
          ],
          [
            "b",
            "It diffuses out of the cell rapidly"
          ],
          [
            "c",
            "It always forms strong cell-wall fibres"
          ],
          [
            "d",
            "It cannot be broken down"
          ]
        ],
        "answer": "a",
        "hints": [
          "Link the named structure or property to its biological effect."
        ],
        "correct": "An insoluble store does not substantially lower the cell’s water potential.",
        "retry": "Use the hint to connect structure to function.",
        "model": "An insoluble store does not substantially lower the cell’s water potential.",
        "next": null
      }
    },
    "previousTask": {
      "ps-bonds": "ps-branch",
      "ps-starch": "ps-bonds",
      "ps-water": "ps-starch"
    }
  }
};
