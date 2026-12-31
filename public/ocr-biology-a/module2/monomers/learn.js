/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How can your body build new hair from the food you eat?",
    "model": "Food contains polymers, such as proteins. During digestion, hydrolysis uses water to break the covalent bonds, which releases amino acids. Cells join the amino acids in a new order by condensation reactions, which release water. This makes new proteins, such as the keratin in hair."
  },
  "takeHome": [
    "Monomers are small molecules that join to form polymers. Monosaccharides, amino acids and nucleotides are monomers.",
    "A condensation reaction forms a covalent bond and releases a molecule of water.",
    "A hydrolysis reaction uses a molecule of water to break a covalent bond.",
    "Carbohydrates and lipids contain C, H and O. Proteins also contain N, and often S. Nucleic acids contain C, H, O, N and P."
  ],
  "sections": [
    {
      "title": "Monomers and polymers",
      "text": [
        "A <b>monomer</b> is a small molecule that can join to other small molecules. A <b>polymer</b> is a large molecule made of many monomers joined together.",
        "Monosaccharides, amino acids and nucleotides are monomers. They form polysaccharides, polypeptides and nucleic acids."
      ],
      "figure": "Units and a polymer",
      "question": {
        "ask": "Which pair shows a monomer and the polymer it forms?",
        "hint": "The monomer is the small molecule, and the polymer is the long chain.",
        "why": "Many amino acids join to form a polypeptide.",
        "options": [
          {
            "text": "Amino acid and polypeptide",
            "right": true
          },
          {
            "text": "Starch and glucose",
            "why": "This pair is the wrong way round. Glucose is the monomer and starch is the polymer."
          },
          {
            "text": "Nucleotide and polysaccharide",
            "why": "Nucleotides form nucleic acids. Polysaccharides are made of monosaccharides."
          },
          {
            "text": "Fatty acid and triglyceride",
            "why": "A triglyceride is made of only four smaller molecules, so it is not a polymer."
          }
        ]
      },
      "caption": "One monomer, and a polymer made of many monomers. Each circle is one monomer."
    },
    {
      "title": "Condensation joins monomers",
      "text": [
        "In a <b>condensation reaction</b>, two molecules join with a covalent bond, and one molecule of <b>water</b> is released.",
        "One water molecule is released for every bond that forms."
      ],
      "figure": "Condensation and hydrolysis",
      "question": {
        "ask": "A polypeptide chain contains 67 amino acids. How many molecules of water were released when it formed?",
        "hint": "Count the bonds between the amino acids, not the amino acids.",
        "why": "67 amino acids are joined by 66 bonds, and each bond releases one molecule of water.",
        "options": [
          {
            "text": "66",
            "right": true
          },
          {
            "text": "67",
            "why": "This counts the amino acids. A chain has one fewer bond than it has amino acids."
          },
          {
            "text": "1",
            "why": "One molecule is released for each bond, not for each chain."
          },
          {
            "text": "134",
            "why": "Each bond releases one molecule of water, not two for each amino acid."
          }
        ]
      },
      "caption": "Condensation joins two units and releases water. Hydrolysis is the reverse."
    },
    {
      "title": "Hydrolysis splits them again",
      "text": [
        "In a <b>hydrolysis reaction</b>, a molecule of water is used to break a covalent bond. It is the reverse of condensation.",
        "The water molecule is split. One product gains an H and the other gains an OH."
      ],
      "figure": "Hydrolysis splits a bond",
      "question": {
        "ask": "What happens to the water molecule in a hydrolysis reaction?",
        "hint": "Hydrolysis is the reverse of condensation.",
        "why": "The water is a reactant. Its H joins one product and its OH joins the other.",
        "options": [
          {
            "text": "Its H and OH are added to the two products",
            "right": true
          },
          {
            "text": "It is released when the covalent bond is broken",
            "why": "Water is released in condensation. In hydrolysis it is used."
          },
          {
            "text": "It dissolves the polymer, but it does not react",
            "why": "Water does take part. It reacts with the molecule at the bond."
          },
          {
            "text": "Both of its H atoms are added to one of the products",
            "why": "The water is split into an H and an OH, one for each product."
          }
        ]
      },
      "caption": "Water is split. H joins one product and OH joins the other."
    },
    {
      "title": "The elements they contain",
      "text": [
        "Different biological molecules contain different elements."
      ],
      "table": "<table><thead><tr><th scope=\"col\">Type of molecule</th><th scope=\"col\">Elements</th></tr></thead><tbody><tr><th scope=\"row\">carbohydrates</th><td>C, H, O</td></tr><tr><th scope=\"row\">lipids</th><td>C, H, O</td></tr><tr><th scope=\"row\">proteins</th><td>C, H, O, N, and often S</td></tr><tr><th scope=\"row\">nucleic acids</th><td>C, H, O, N, P</td></tr></tbody></table>",
      "question": {
        "ask": "A biological molecule contains carbon, hydrogen, oxygen, nitrogen and phosphorus. Which type of molecule could it be?",
        "hint": "Look for the element that appears in only one row of the table.",
        "why": "Nucleotides contain a phosphate group and a nitrogenous base, so nucleic acids contain both P and N.",
        "options": [
          {
            "text": "A nucleic acid",
            "right": true
          },
          {
            "text": "A protein",
            "why": "Proteins contain nitrogen, but amino acids do not contain phosphorus."
          },
          {
            "text": "A carbohydrate",
            "why": "Carbohydrates contain only carbon, hydrogen and oxygen."
          },
          {
            "text": "A triglyceride",
            "why": "Triglycerides contain only carbon, hydrogen and oxygen."
          }
        ]
      }
    }
  ]
};
