/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How can one tiny molecule hold the instructions for a whole person?",
    "model": "DNA is a very long chain of nucleotides. There are four different bases, A, T, C and G, and they can be in any order. The order of the bases is the information. The molecules are so long that they can hold the instructions for all the proteins that a person makes."
  },
  "takeHome": [
    "A nucleotide is a pentose sugar, a nitrogenous base and a phosphate group. Phosphodiester bonds join nucleotides in a chain.",
    "DNA has two antiparallel strands in a double helix. Hydrogen bonds join complementary bases: A with T, and C with G.",
    "DNA has deoxyribose and thymine. RNA has ribose and uracil, and is usually a single strand.",
    "To extract DNA, use detergent to break the membranes, protease to break down proteins, and cold ethanol to precipitate the DNA."
  ],
  "sections": [
    {
      "title": "Nucleotides",
      "text": [
        "DNA and RNA are polymers of <b>nucleotides</b>. Each nucleotide has three parts: a <b>pentose sugar</b>, a <b>nitrogenous base</b> and a <b>phosphate group</b>.",
        "Nucleotides join in condensation reactions. A <b>phosphodiester bond</b> forms between the phosphate of one nucleotide and the sugar of the next. This makes the <b>sugar-phosphate backbone</b>. Hydrolysis breaks these bonds."
      ],
      "figure": "One nucleotide",
      "question": {
        "ask": "Which bond joins the nucleotides in one strand of DNA?",
        "hint": "It joins a phosphate to a sugar.",
        "why": "It is a strong covalent bond, between the phosphate of one nucleotide and the sugar of the next.",
        "options": [
          {
            "text": "A phosphodiester bond",
            "right": true
          },
          {
            "text": "A hydrogen bond",
            "why": "Hydrogen bonds join the bases of two different strands."
          },
          {
            "text": "A peptide bond",
            "why": "Peptide bonds join amino acids."
          },
          {
            "text": "A glycosidic bond",
            "why": "Glycosidic bonds join the sugars in carbohydrates."
          }
        ]
      },
      "caption": "The three parts of a nucleotide."
    },
    {
      "title": "The double helix",
      "text": [
        "DNA has two strands, twisted into a <b>double helix</b>. The strands are <b>antiparallel</b>, which means that they run in opposite directions.",
        "Hydrogen bonds hold the strands together. The bases pair in only one way: <b>A with T</b>, and <b>C with G</b>. This is complementary base pairing."
      ],
      "photo": {
        "src": "/assets/catchup-photos/dna-double-helix-model.webp",
        "width": 640,
        "height": 495,
        "alt": "Computer model of a length of DNA. Red, white, blue and purple spheres form two strands that twist around each other.",
        "caption": "A computer model of a DNA double helix. Each sphere is one atom.",
        "credit": "Image: <a href=\"https://wellcomecollection.org/works/xqjw3c8q\">Peter Artymiuk</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>"
      },
      "figure": "Complementary DNA strands",
      "question": {
        "ask": "In a DNA molecule, 30% of the bases are adenine. What percentage of the bases are guanine?",
        "hint": "Find the percentage of thymine first.",
        "why": "A = T, so together they are 60%. The other 40% is shared equally by C and G.",
        "options": [
          {
            "text": "20%",
            "right": true
          },
          {
            "text": "30%",
            "why": "Adenine and thymine are equal. Guanine is equal to cytosine."
          },
          {
            "text": "40%",
            "why": "This is cytosine and guanine added together."
          },
          {
            "text": "70%",
            "why": "This is all the bases that are not adenine."
          }
        ]
      },
      "caption": "The strands run in opposite directions. The dashes are hydrogen bonds: two for A–T, three for C–G."
    },
    {
      "title": "Large and small bases",
      "text": [
        "Adenine and guanine are <b>purines</b>. They have two rings, so they are larger. Cytosine, thymine and uracil are <b>pyrimidines</b>. They have one ring, so they are smaller.",
        "A purine always pairs with a pyrimidine, so every pair is the same width. A–T pairs have two hydrogen bonds. C–G pairs have three."
      ],
      "question": {
        "ask": "Two purines cannot fit opposite each other in DNA. Why not?",
        "hint": "How many rings does a purine have?",
        "why": "A pair of purines has four rings. Each normal pair has three, so the helix keeps the same width.",
        "options": [
          {
            "text": "They are too wide for the space between the strands",
            "right": true
          },
          {
            "text": "They are too small to reach across to each other",
            "why": "Two pyrimidines would be too small. Purines are the larger bases."
          },
          {
            "text": "They cannot form hydrogen bonds with any base",
            "why": "Purines form hydrogen bonds with pyrimidines."
          },
          {
            "text": "They are found only in RNA and never in DNA",
            "why": "Adenine and guanine are found in both DNA and RNA."
          }
        ]
      }
    },
    {
      "title": "DNA and RNA",
      "text": [
        "RNA is also made of nucleotides, but it has the sugar <b>ribose</b> instead of deoxyribose, and the base <b>uracil</b> instead of thymine.",
        "RNA molecules are usually a <b>single strand</b> and much shorter than DNA. DNA stores genetic information. RNA is used to make proteins, and it is part of ribosomes."
      ],
      "figure": "Compare DNA and RNA",
      "question": {
        "ask": "A nucleotide contains ribose, a phosphate group and uracil. Where could it come from?",
        "hint": "Check the sugar and the base.",
        "why": "Ribose and uracil are both found in RNA, but not in DNA.",
        "options": [
          {
            "text": "RNA only",
            "right": true
          },
          {
            "text": "DNA only",
            "why": "DNA has deoxyribose, and thymine instead of uracil."
          },
          {
            "text": "DNA or RNA",
            "why": "The sugar and the base are both different in DNA."
          },
          {
            "text": "A protein",
            "why": "Proteins are made of amino acids, not nucleotides."
          }
        ]
      },
      "caption": "DNA has two strands and thymine. RNA has one strand and uracil."
    },
    {
      "title": "Extracting DNA",
      "text": [
        "Break up the tissue, then mix it with <b>detergent</b> and <b>salt</b>. The detergent breaks down the cell membranes.",
        "Add <b>protease</b> to break down the proteins that are attached to the DNA. Then add a layer of <b>cold ethanol</b>. The DNA <b>precipitates</b> as white strands.",
        "<a href=\"extraction/\">Practise explaining DNA extraction</a>"
      ],
      "question": {
        "ask": "Why is ice-cold ethanol added in the last step?",
        "hint": "What do you see when the ethanol is added?",
        "why": "The DNA comes out of solution as white strands, which can be wound onto a glass rod.",
        "options": [
          {
            "text": "DNA is insoluble in it, so the DNA precipitates",
            "right": true
          },
          {
            "text": "It breaks down the phospholipids in the membranes",
            "why": "The detergent does this, at the start."
          },
          {
            "text": "It breaks down the proteins attached to the DNA",
            "why": "Protease does this."
          },
          {
            "text": "It dissolves the DNA, which can then be filtered",
            "why": "The DNA must come out of solution, not dissolve."
          }
        ]
      }
    }
  ]
};
