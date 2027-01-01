/* Original OCR Biology A Challenge questions. */
window.OcrCellChallenge = {
  "teaching": "<p>Amino acids join by condensation to form peptide bonds. A polypeptide’s primary structure is its amino acid sequence. Interactions between parts of the chain support secondary and tertiary structure; some proteins also have quaternary structure or prosthetic groups. Structure affects a protein’s function.</p>",
  "tasks": {
    "pr-new-bond": {
      "route": "challenge",
      "title": "Joining amino acids",
      "intro": "<p>Two amino acids join to form a dipeptide.</p>",
      "prompt": "Which statement describes the bond and reaction?",
      "hints": [
        "Consider how amino acids join and whether water is released."
      ],
      "kind": "choice",
      "choices": [
        [
          "peptide",
          "A peptide bond forms in a condensation reaction"
        ],
        [
          "glyco",
          "A glycosidic bond forms in a condensation reaction"
        ],
        [
          "ester",
          "An ester bond forms in hydrolysis"
        ],
        [
          "hydrogen",
          "A hydrogen bond forms in hydrolysis"
        ]
      ],
      "answer": "peptide",
      "correct": "A peptide bond forms between amino acids in a condensation reaction.",
      "retry": "Consider both the monomers and the type of reaction.",
      "model": "A peptide bond forms between amino acids in a condensation reaction.",
      "teaching": "<ul><li>Monomers join in a reaction that releases a water molecule. This is condensation.</li><li>Breaking the bond uses a water molecule. This is hydrolysis.</li><li>Each type of biological molecule has its own bond. Sugars are joined by glycosidic bonds. Glycerol and fatty acids are joined by ester bonds.</li></ul>",
      "next": "pr-new-water"
    },
    "pr-new-water": {
      "route": "challenge",
      "title": "Building a chain",
      "intro": "<p>A linear polypeptide is formed from 8 amino acid molecules.</p>",
      "prompt": "How many molecules of water form as the peptide bonds are made?",
      "hints": [
        "How many links join eight separate amino acids into one chain?"
      ],
      "kind": "number",
      "answer": 7,
      "tolerance": 0,
      "unitLabel": "molecules",
      "correct": "Seven peptide bonds form, releasing seven water molecules.",
      "retry": "Count the links between the eight amino acids.",
      "model": "7",
      "teaching": "<ul><li>One water molecule is released each time a bond forms.</li><li>Try a shorter chain first: 3 amino acids are joined by 2 bonds, so 2 water molecules are released.</li><li>Now draw your chain and count the bonds.</li></ul>",
      "next": "pr-new-primary"
    },
    "pr-new-primary": {
      "route": "challenge",
      "title": "A change in sequence",
      "intro": "<p>A mutation changes the sequence of bases in a gene so that one amino acid in its polypeptide is replaced.</p>",
      "prompt": "Which level of protein structure has definitely changed?",
      "hints": [
        "Which level describes the sequence of amino acids?"
      ],
      "kind": "choice",
      "choices": [
        [
          "primary",
          "Primary structure"
        ],
        [
          "quaternary",
          "Quaternary structure in every case"
        ],
        [
          "prosthetic",
          "The number of prosthetic groups"
        ],
        [
          "none",
          "No protein structure can change"
        ]
      ],
      "answer": "primary",
      "correct": "Primary structure is the sequence of amino acids in a polypeptide. Other levels may change but are not guaranteed to.",
      "retry": "Identify the level that is defined by amino acid sequence.",
      "model": "Primary structure is the sequence of amino acids in a polypeptide. Other levels may change but are not guaranteed to.",
      "teaching": "<ul><li>Primary structure is the order of the amino acids in the chain.</li><li>Secondary structure is the chain coiling or folding into an α-helix or a β-pleated sheet.</li><li>Tertiary structure is the overall 3D shape of one chain.</li><li>Quaternary structure is how two or more chains fit together.</li></ul>",
      "next": "pr-new-secondary"
    },
    "pr-new-secondary": {
      "route": "challenge",
      "title": "Coils and sheets",
      "intro": "<p>A polypeptide has a region forming an α-helix.</p>",
      "prompt": "Which interaction helps stabilise this secondary structure?",
      "hints": [
        "Think about the interactions that stabilise a helix."
      ],
      "kind": "choice",
      "choices": [
        [
          "hydrogen",
          "Hydrogen bonds between parts of the peptide backbone"
        ],
        [
          "glyco",
          "Glycosidic bonds between glucose units"
        ],
        [
          "ester",
          "Ester bonds between fatty acids"
        ],
        [
          "phospho",
          "Phosphodiester bonds between nucleotides"
        ]
      ],
      "answer": "hydrogen",
      "correct": "Hydrogen bonds between parts of the peptide backbone stabilise the α-helix.",
      "retry": "Consider bonds within the polypeptide backbone rather than bonds in other biological molecules.",
      "model": "Hydrogen bonds between parts of the peptide backbone stabilise the α-helix.",
      "teaching": "<ul><li>A polypeptide coils because parts of the chain attract each other.</li><li>A slightly positive hydrogen atom in one part is attracted to a slightly negative oxygen atom in another part.</li><li>These attractions are weak, but there are many of them along the chain.</li></ul>",
      "next": "pr-new-tertiary"
    },
    "pr-new-tertiary": {
      "route": "challenge",
      "title": "Folding and function",
      "intro": "<p>A substitution changes a side chain within an enzyme and alters its folding.</p>",
      "prompt": "Explain how this could reduce the enzyme’s activity. (3 marks)",
      "hints": [
        "Link the change in folding to substrate binding."
      ],
      "kind": "written",
      "criteria": "<ul><li>A change in side-chain interactions can alter tertiary structure.</li><li>The active-site shape may change and be less complementary to the substrate.</li><li>Fewer enzyme–substrate complexes form per unit time.</li></ul>",
      "model": "Changed side-chain interactions may alter the enzyme’s tertiary structure and active-site shape. The substrate binds less readily, so fewer enzyme–substrate complexes form per unit time.",
      "teaching": "<ul><li>Side chains (R groups) bond with each other. These bonds hold the 3D shape of the enzyme.</li><li>The active site is part of that 3D shape.</li><li>A substrate can only bind if its shape is complementary to the active site.</li></ul>",
      "next": "pr-new-quaternary"
    },
    "pr-new-quaternary": {
      "route": "challenge",
      "title": "Several chains",
      "intro": "<p>Haemoglobin contains four polypeptide chains.</p>",
      "prompt": "What does its quaternary structure describe?",
      "hints": [
        "Consider what is arranged when more than one chain forms a functional protein."
      ],
      "kind": "choice",
      "choices": [
        [
          "chains",
          "The arrangement of its polypeptide subunits"
        ],
        [
          "sequence",
          "The order of bases in a gene"
        ],
        [
          "bonds",
          "The sequence of amino acids in one chain"
        ],
        [
          "fold",
          "Only the shape of an α-helix"
        ]
      ],
      "answer": "chains",
      "correct": "Quaternary structure describes the arrangement of multiple polypeptide subunits in a protein.",
      "retry": "Distinguish interactions between chains from structure within one chain.",
      "model": "Quaternary structure describes the arrangement of multiple polypeptide subunits in a protein.",
      "teaching": "<ul><li>A single polypeptide chain has primary, secondary and tertiary structure.</li><li>Some proteins are made from more than one chain. Each chain is called a subunit.</li><li>For example, insulin has two chains and collagen has three.</li></ul>",
      "next": "pr-new-haem"
    },
    "pr-new-haem": {
      "route": "challenge",
      "title": "A non-protein component",
      "intro": "<p>Haemoglobin contains haem groups as well as polypeptide chains.</p>",
      "prompt": "Explain the role of the haem group in oxygen transport. (2 marks)",
      "hints": [
        "What does haem bind?"
      ],
      "kind": "written",
      "criteria": "<ul><li>Haem is a non-protein prosthetic group.</li><li>Its iron binds oxygen reversibly.</li></ul>",
      "model": "Each haem is a non-protein prosthetic group containing iron that can bind oxygen reversibly.",
      "teaching": "<ul><li>Some proteins have a permanent part that is not made of amino acids. It is called a prosthetic group.</li><li>Haem is one of these. It contains an iron ion, Fe²⁺.</li><li>Haemoglobin collects oxygen in the lungs and releases it in respiring tissues. Think about what this needs haem to do.</li></ul>"
    }
  },
  "first": "pr-new-bond"
};
