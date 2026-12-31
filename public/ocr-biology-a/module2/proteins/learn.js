/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Hair is tough and egg white is runny, so how can both be made of the same building blocks?",
    "model": "Both are proteins, made of amino acids. The sequence of amino acids is different in each protein, and this decides how the chain folds and where its bonds form. Keratin in hair is a fibrous protein, with long, strong, insoluble molecules. The proteins in egg white are globular, with a compact shape, and are soluble."
  },
  "takeHome": [
    "Amino acids join by condensation, forming peptide bonds. Only the R group differs between amino acids.",
    "Primary structure is the sequence of amino acids. Secondary structure is an α-helix or a β-pleated sheet, held by hydrogen bonds.",
    "Tertiary structure is the overall 3D shape, held by hydrogen, ionic and disulfide bonds and by hydrophobic and hydrophilic interactions.",
    "Globular proteins, such as haemoglobin, are compact and usually soluble. Fibrous proteins, such as collagen, are long, strong and insoluble."
  ],
  "sections": [
    {
      "title": "Amino acids and peptide bonds",
      "text": [
        "Every amino acid has a central carbon atom joined to an <b>amine group</b> (NH<sub>2</sub>), a <b>carboxyl group</b> (COOH), a hydrogen atom and an <b>R group</b>. The R group is different in each amino acid.",
        "Two amino acids join in a condensation reaction. This forms a <b>peptide bond</b> between the carboxyl group of one and the amine group of the other. Many amino acids joined in a chain form a <b>polypeptide</b>."
      ],
      "drawing": {
        "svg": "<svg viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"Two amino acids join in a condensation reaction. The COOH of the first and the NH2 of the second form a peptide bond, CO to NH. Water is released.\"><g font-family=\"inherit\" font-size=\"17\" fill=\"#24323e\"><path d=\"M42 66H85M103 66H128M94 56V36M94 75V94\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><text x=\"94\" y=\"72\" text-anchor=\"middle\">C</text><text x=\"26\" y=\"72\" text-anchor=\"middle\">H<tspan font-size='12' dy='4'>2</tspan><tspan dy='-4'>N</tspan></text><text x=\"155\" y=\"72\" text-anchor=\"middle\">COOH</text><text x=\"94\" y=\"110\" text-anchor=\"middle\">H</text><circle cx=\"94\" cy=\"20\" r=\"17\" fill=\"#bfe5da\"/><text x=\"94\" y=\"26\" text-anchor=\"middle\">R<tspan font-size='12' dy='4'>1</tspan></text><path d=\"M244 66H287M305 66H330M296 56V36M296 75V94\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><text x=\"296\" y=\"72\" text-anchor=\"middle\">C</text><text x=\"228\" y=\"72\" text-anchor=\"middle\">H<tspan font-size='12' dy='4'>2</tspan><tspan dy='-4'>N</tspan></text><text x=\"357\" y=\"72\" text-anchor=\"middle\">COOH</text><text x=\"296\" y=\"110\" text-anchor=\"middle\">H</text><circle cx=\"296\" cy=\"20\" r=\"17\" fill=\"#f3cfa8\"/><text x=\"296\" y=\"26\" text-anchor=\"middle\">R<tspan font-size='12' dy='4'>2</tspan></text><text x=\"195\" y=\"72\" text-anchor=\"middle\">+</text><path d=\"M195 125V163\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><path d=\"M189 161L195 173L201 161Z\"/><text x=\"209\" y=\"154\">condensation</text><path d=\"M44 238H66M84 238H108M136 238H160\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><path d=\"M136 238H160\" fill=\"none\" stroke=\"#b3261e\" stroke-width=\"4\"/><path d=\"M190 238H214M232 238H256M75 228V212M75 247V264M223 228V212M223 247V264\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><text x=\"26\" y=\"244\" text-anchor=\"middle\">H<tspan font-size='12' dy='4'>2</tspan><tspan dy='-4'>N</tspan></text><text x=\"75\" y=\"244\" text-anchor=\"middle\">C</text><text x=\"122\" y=\"244\" text-anchor=\"middle\">CO</text><text x=\"175\" y=\"244\" text-anchor=\"middle\">NH</text><text x=\"223\" y=\"244\" text-anchor=\"middle\">C</text><text x=\"283\" y=\"244\" text-anchor=\"middle\">COOH</text><circle cx=\"75\" cy=\"196\" r=\"17\" fill=\"#bfe5da\"/><text x=\"75\" y=\"202\" text-anchor=\"middle\">R<tspan font-size='12' dy='4'>1</tspan></text><text x=\"75\" y=\"280\" text-anchor=\"middle\">H</text><circle cx=\"223\" cy=\"196\" r=\"17\" fill=\"#f3cfa8\"/><text x=\"223\" y=\"202\" text-anchor=\"middle\">R<tspan font-size='12' dy='4'>2</tspan></text><text x=\"223\" y=\"280\" text-anchor=\"middle\">H</text><text x=\"326\" y=\"244\">+  H<tspan font-size='12' dy='4'>2</tspan><tspan dy='-4'>O</tspan></text><text x=\"149\" y=\"270\" text-anchor=\"middle\" fill=\"#b3261e\">peptide bond</text></g></svg>",
        "caption": "The two amino acids have different R groups. The rest of each molecule is the same."
      },
      "question": {
        "ask": "Which part of an amino acid is different in different amino acids?",
        "hint": "Compare the two amino acids in the drawing.",
        "why": "The other groups are the same in every amino acid. The R group gives each one its own properties.",
        "options": [
          {
            "text": "The R group",
            "right": true
          },
          {
            "text": "The amine group",
            "why": "Every amino acid has an amine group."
          },
          {
            "text": "The carboxyl group",
            "why": "Every amino acid has a carboxyl group."
          },
          {
            "text": "The peptide bond",
            "why": "A peptide bond joins two amino acids. It is not part of a single one."
          }
        ]
      }
    },
    {
      "title": "Primary and secondary structure",
      "text": [
        "The <b>primary structure</b> is the sequence of amino acids in the polypeptide.",
        "Parts of the chain then coil or fold. This is the <b>secondary structure</b>. It can be an <b>α-helix</b> or a <b>β-pleated sheet</b>. Both are held in place by <b>hydrogen bonds</b>."
      ],
      "figure": "Two secondary structures",
      "question": {
        "ask": "What holds an α-helix in its coiled shape?",
        "hint": "Look at the dashed lines in the drawing.",
        "why": "Hydrogen bonds form between amino acids at different points along the coil.",
        "options": [
          {
            "text": "Hydrogen bonds between parts of the chain",
            "right": true
          },
          {
            "text": "Peptide bonds between the turns of the coil",
            "why": "Peptide bonds join the amino acids along the chain. They do not hold the coil in shape."
          },
          {
            "text": "Disulfide bonds between two different chains",
            "why": "Disulfide bonds are part of the tertiary or quaternary structure."
          },
          {
            "text": "Glycosidic bonds between the R groups",
            "why": "Glycosidic bonds are found in carbohydrates."
          }
        ]
      },
      "caption": "The dashed lines are hydrogen bonds."
    },
    {
      "title": "Tertiary and quaternary structure",
      "text": [
        "The chain folds further into a 3D shape, its <b>tertiary structure</b>. Interactions between R groups hold the shape: hydrogen bonds, ionic bonds, <b>disulfide bonds</b>, and hydrophobic and hydrophilic interactions.",
        "Disulfide bonds are covalent bonds between two cysteine R groups. In a soluble protein, hydrophilic R groups face the water and hydrophobic R groups are on the inside.",
        "A protein with more than one polypeptide chain has a <b>quaternary structure</b>."
      ],
      "figure": "Protein structure",
      "question": {
        "ask": "A mutation replaces a cysteine in a protein with a different amino acid. Which bond can no longer form there?",
        "hint": "What is special about the R group of cysteine?",
        "why": "A disulfide bond needs two cysteine R groups, because each one contains sulfur.",
        "options": [
          {
            "text": "A disulfide bond",
            "right": true
          },
          {
            "text": "A peptide bond",
            "why": "Every amino acid can form peptide bonds, so the chain is still complete."
          },
          {
            "text": "A hydrogen bond in the α-helix",
            "why": "These bonds form between parts of the backbone, which every amino acid has."
          },
          {
            "text": "An ester bond",
            "why": "Ester bonds are found in lipids, not in proteins."
          }
        ]
      },
      "caption": "The chain folds, joins other chains, and may gain a prosthetic group. Only some of the bonds are drawn."
    },
    {
      "title": "Globular and fibrous proteins",
      "text": [
        "<b>Globular</b> proteins are compact and usually soluble. Enzymes, such as amylase, and hormones, such as insulin, are globular. <b>Haemoglobin</b> is globular, with four polypeptide chains. It is also a <b>conjugated</b> protein, because each chain has a haem group, which is not made of amino acids. Haem binds oxygen.",
        "<b>Fibrous</b> proteins are long, strong and insoluble. <b>Collagen</b> gives tendons strength. <b>Keratin</b> is in hair and nails. <b>Elastin</b> lets artery walls stretch and recoil."
      ],
      "photo": {
        "src": "/assets/catchup-photos/red-blood-cells-sem-close-up.webp",
        "width": 960,
        "height": 666,
        "alt": "Electron micrograph, coloured pink, of round red blood cells with a dip in the middle.",
        "caption": "Red blood cells are packed with haemoglobin.",
        "credit": "Photograph: <a href=\"https://wellcomecollection.org/works/dzxq46ey\">David Gregory and Debbie Marshall</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>"
      },
      "question": {
        "ask": "Which feature makes haemoglobin a conjugated protein?",
        "hint": "Which part of haemoglobin is not made of amino acids?",
        "why": "A conjugated protein has a non-protein part, called a prosthetic group. In haemoglobin this is haem.",
        "options": [
          {
            "text": "Each chain has a haem group",
            "right": true
          },
          {
            "text": "It has four polypeptide chains",
            "why": "This gives haemoglobin a quaternary structure."
          },
          {
            "text": "It has a compact, rounded shape",
            "why": "This makes haemoglobin a globular protein."
          },
          {
            "text": "It is soluble in the cytoplasm",
            "why": "Many proteins are soluble. This does not make them conjugated."
          }
        ]
      }
    }
  ]
};
