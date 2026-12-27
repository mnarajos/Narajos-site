/* OCR Biology A: unmerged working copy; review remains in progress. */
window.OcrMonomersCopy = {
  "concept": {
    "id": "monopoly",
    "title": "Monomers, polymers, condensation, and hydrolysis",
    "spec": "OCR H420 2.1.2(b–c)",
    "needs": [],
    "key": [
      "A <b>monomer</b> is a small molecular unit capable of joining to other units. A <b>polymer</b> contains many monomer units linked into a larger molecule.",
      "Biologically important monomers include monosaccharides, amino acids, and nucleotides.",
      "In a <b>condensation reaction</b>, molecules become joined by a new covalent bond and a molecule of water is released.",
      "In <b>hydrolysis</b>, a molecule of water is used to break a covalent bond, such as the bond linking two units of a polymer.",
      "Focus on the chemical change rather than memorising a particular sentence: hydrolysis splits a bond within a larger molecule, and water supplies the H and OH groups added to the products.",
      "Biological molecules contain different elements: carbohydrates and lipids contain <b>carbon, hydrogen and oxygen</b>; proteins also contain <b>nitrogen</b> and may contain <b>sulfur</b>; nucleic acids contain carbon, hydrogen, oxygen, nitrogen and <b>phosphorus</b>."
    ],
    "gate": "Condensation and hydrolysis come back in every topic: carbohydrates, lipids, proteins, nucleic acids, ATP, and digestion.",
    "st": 1,
    "qs": []
  },
  "takeHome": [
    "A monomer is a small unit that can join to others; a polymer is many monomers linked together. The key monomers are monosaccharides, amino acids and nucleotides.",
    "Condensation joins molecules by a covalent bond and releases water; hydrolysis uses water to break that bond.",
    "Hydrolysis uses a molecule of water to break a covalent bond; the water supplies the H and OH to the two products."
  ],
  "challenge": {
    "teaching": "<p>A monomer is a small unit that can join to others; a polymer contains many monomers. Monosaccharides, amino acids and nucleotides are monomers. A condensation reaction joins two molecules with a new covalent bond and releases water. Hydrolysis uses water to break a covalent bond.</p>",
    "tasks": {
      "mp-monomer": {
        "route": "challenge",
        "title": "Spot the monomer",
        "intro": "<p>Starch, proteins and DNA are all polymers.</p>",
        "prompt": "Which list gives the monomers of these three polymers, in order?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "Monosaccharides, amino acids, nucleotides"
          ],
          [
            "fatty",
            "Fatty acids, amino acids, nucleotides"
          ],
          [
            "swap",
            "Amino acids, monosaccharides, nucleotides"
          ],
          [
            "glycerol",
            "Glycerol, amino acids, monosaccharides"
          ]
        ],
        "answer": "right",
        "hints": [
          "Starch is a carbohydrate."
        ],
        "correct": "Starch is made of monosaccharides (glucose), proteins of amino acids and DNA of nucleotides.",
        "retry": "Match each polymer to the type of molecule it is.",
        "model": "Monosaccharides, amino acids, nucleotides.",
        "next": "mp-reaction"
      },
      "mp-reaction": {
        "route": "challenge",
        "title": "Name the reaction",
        "intro": "<p>In the stomach, the enzyme pepsin breaks bonds between amino acids in a protein. Water molecules are used.</p>",
        "prompt": "Which type of reaction is this?",
        "kind": "choice",
        "choices": [
          [
            "hydro",
            "Hydrolysis"
          ],
          [
            "cond",
            "Condensation"
          ],
          [
            "ox",
            "Oxidation"
          ],
          [
            "denat",
            "Denaturation"
          ]
        ],
        "answer": "hydro",
        "hints": [
          "Is water used or released?"
        ],
        "correct": "Water is used to break covalent bonds between monomers: hydrolysis.",
        "retry": "In condensation, water is released.",
        "model": "Hydrolysis.",
        "next": "mp-water"
      },
      "mp-water": {
        "route": "challenge",
        "title": "Count the water",
        "intro": "<p>A polypeptide of 51 amino acids is made by condensation reactions, with the amino acids joined in a single chain.</p>",
        "prompt": "How many water molecules are released when this chain is made?",
        "kind": "number",
        "answer": 50,
        "tolerance": 0,
        "unitLabel": "molecules",
        "hints": [
          "How many bonds join 51 units in a line?"
        ],
        "correct": "51 monomers in a chain are joined by 50 bonds, and each condensation releases one water molecule: 50.",
        "retry": "Draw 4 monomers in a line: how many bonds join them?",
        "model": "50 water molecules.",
        "next": "mp-hydrolyse"
      },
      "mp-hydrolyse": {
        "route": "challenge",
        "title": "Water needed for hydrolysis",
        "intro": "<p>A starch molecule in a seed contains 3,000 glucose monomers in one unbranched chain. It is completely hydrolysed to glucose.</p>",
        "prompt": "How many water molecules are used?",
        "kind": "number",
        "answer": 2999,
        "tolerance": 0,
        "unitLabel": "molecules",
        "hints": [
          "One water molecule is used for each bond broken."
        ],
        "correct": "3,000 monomers in a chain have 2,999 bonds; hydrolysing each uses one water molecule.",
        "retry": "Count the bonds between the monomers, not the monomers.",
        "model": "2,999 water molecules.",
        "next": "mp-explain"
      },
      "mp-explain": {
        "route": "challenge",
        "title": "Explain the difference",
        "intro": "<p>A student says: “Condensation and hydrolysis are the same reaction, because both involve water.”</p>",
        "prompt": "Explain how condensation and hydrolysis differ. (2 marks)",
        "kind": "written",
        "hints": [
          "Compare what happens to the bond and to the water in each."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Condensation joins two molecules with a (new) covalent bond and releases water.</li><li>Hydrolysis breaks a covalent bond and uses / adds water.</li></ul>",
        "model": "Condensation joins two molecules by forming a covalent bond, releasing a water molecule. Hydrolysis is the reverse: water is used to break a covalent bond, splitting the molecule.",
        "next": "mp-mass"
      },
      "mp-mass": {
        "route": "challenge",
        "title": "Mass of a polymer",
        "intro": "<p>Each glucose monomer has a relative mass of 180 and water has a relative mass of 18. A chain of 10 glucose monomers is made by condensation.</p>",
        "prompt": "Calculate the relative mass of the chain.",
        "kind": "number",
        "answer": 1638,
        "tolerance": 0,
        "unitLabel": "",
        "hints": [
          "10 × 180, then subtract the water released."
        ],
        "correct": "10 × 180 = 1,800. Nine water molecules are released: 9 × 18 = 162. 1,800 − 162 = 1,638.",
        "retry": "Subtract the mass of one water molecule for each bond formed.",
        "model": "1,638.",
        "next": "mp-evaluate"
      },
      "mp-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A food label says: “Our drink contains no sugar. It is sweetened with maltodextrin, a polymer of glucose.” Maltodextrin is hydrolysed by enzymes in the gut.</p>",
        "prompt": "Evaluate the claim that drinking it adds no sugar to the body. (3 marks)",
        "kind": "written",
        "hints": [
          "What are the products of hydrolysing maltodextrin?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: maltodextrin is a polymer, not a free sugar, as sold.</li><li>Against: hydrolysis breaks the glycosidic / covalent bonds, releasing glucose.</li><li>So glucose (a sugar) is absorbed after digestion; the claim is misleading.</li></ul><p>Any three.</p>",
        "model": "As sold, maltodextrin is a polymer rather than free sugar. But enzymes in the gut hydrolyse the bonds between its glucose monomers, releasing glucose, which is absorbed. So it does add sugar to the body; the claim is misleading.",
        "next": null
      }
    },
    "ids": [
      "mp-monomer",
      "mp-reaction",
      "mp-water",
      "mp-hydrolyse",
      "mp-explain",
      "mp-mass",
      "mp-evaluate"
    ],
    "previousTask": {
      "mp-reaction": "mp-monomer",
      "mp-water": "mp-reaction",
      "mp-hydrolyse": "mp-water",
      "mp-explain": "mp-hydrolyse",
      "mp-mass": "mp-explain",
      "mp-evaluate": "mp-mass"
    }
  }
};
