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
    "gate": "Comparing polysaccharide structures and functions helps explain their roles in cells.",
    "st": 2,
    "qs": []
  },
  "takeHome": [
    "Starch and glycogen are compact α-glucose energy stores; they are insoluble and do not affect cell water potential.",
    "Glycogen is highly branched, providing many ends for rapid hydrolysis and glucose release.",
    "Cellulose contains β-glucose with alternate units inverted; hydrogen bonds link straight chains into microfibrils that strengthen cell walls."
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
        "teaching": "<ul><li>Enzymes act where they can access their substrate.</li><li>When comparing polymers, consider how their shape affects the number of accessible sites.</li></ul>",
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
        "teaching": "<ul><li>Atoms can be linked within a molecule, and interactions can also occur between separate molecules.</li><li>Identify whether the question concerns links along one chain or interactions between chains.</li></ul>",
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
        "teaching": "<ul><li>Polysaccharides are made from many monosaccharide units.</li><li>When comparing chain diagrams, look for coils and points where one chain divides into two.</li></ul>",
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
        "teaching": "<ul><li>Water potential depends on the concentration of dissolved substances.</li><li>A substance that does not dissolve does not contribute to the concentration of dissolved solute in the same way.</li></ul>",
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
