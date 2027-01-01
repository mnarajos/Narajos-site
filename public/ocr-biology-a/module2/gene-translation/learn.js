/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How does a cell know which order to join amino acids in?",
    "model": "The order of the bases in mRNA decides it. A ribosome reads the mRNA one codon at a time. Each codon pairs with a complementary anticodon on a tRNA, and each tRNA carries a specific amino acid. The ribosome joins the amino acids with peptide bonds, in the order of the codons."
  },
  "takeHome": [
    "Translation happens at a ribosome. Each codon on the mRNA pairs with a complementary anticodon on a tRNA.",
    "Each tRNA carries a specific amino acid. ATP provides the energy to attach it.",
    "The ribosome moves along the mRNA. Peptide bonds form between the amino acids, until a stop codon is reached."
  ],
  "sections": [
    {
      "title": "Codons and anticodons",
      "text": [
        "In <b>translation</b>, a ribosome uses the mRNA to make a polypeptide. The mRNA attaches to the ribosome, and translation begins at a start codon, AUG.",
        "Three bases on mRNA are a <b>codon</b>. A <b>tRNA</b> molecule has three bases called an <b>anticodon</b> at one end, and a specific <b>amino acid</b> at the other. The anticodon pairs with the complementary codon."
      ],
      "figure": "Codons and tRNA anticodons",
      "question": {
        "ask": "An mRNA codon is GCU. Which tRNA anticodon pairs with it?",
        "hint": "Pair each base in the codon in turn.",
        "why": "G pairs with C, C pairs with G, and U pairs with A.",
        "options": [
          {
            "text": "CGA",
            "right": true
          },
          {
            "text": "GCU",
            "why": "This is the same as the codon. The anticodon is complementary to it."
          },
          {
            "text": "CGT",
            "why": "tRNA is made of RNA, so it contains no thymine."
          },
          {
            "text": "CGU",
            "why": "U pairs with A. It does not pair with U."
          }
        ]
      },
      "caption": "Each anticodon pairs with one codon."
    },
    {
      "title": "Carrying the right amino acid",
      "text": [
        "Each tRNA carries only one type of amino acid. Energy from <b>ATP</b> is used to attach the amino acid to its tRNA.",
        "When the tRNA has left its amino acid at the ribosome, it can collect another one."
      ],
      "question": {
        "ask": "What is ATP used for in translation?",
        "hint": "It happens before the tRNA reaches the ribosome.",
        "why": "This needs energy, which comes from the hydrolysis of ATP.",
        "options": [
          {
            "text": "To attach an amino acid to its tRNA",
            "right": true
          },
          {
            "text": "To carry the amino acid to the ribosome",
            "why": "The tRNA carries the amino acid."
          },
          {
            "text": "To pair the anticodon with the codon",
            "why": "The bases pair by hydrogen bonding."
          },
          {
            "text": "To provide a phosphate for the polypeptide",
            "why": "Peptide bonds do not contain phosphate."
          }
        ]
      }
    },
    {
      "title": "Building the chain",
      "text": [
        "Two tRNA molecules fit into the ribosome at a time. A <b>peptide bond</b> forms between their amino acids. The ribosomal RNA (rRNA) in the ribosome catalyses this reaction.",
        "The ribosome then moves along to the next codon. The first tRNA leaves, and another arrives."
      ],
      "figure": "Building a polypeptide",
      "question": {
        "ask": "What happens directly after a peptide bond forms between the first two amino acids?",
        "hint": "How does the next tRNA find a space?",
        "why": "The first tRNA is released, and there is space for the next tRNA.",
        "options": [
          {
            "text": "The ribosome moves along the mRNA to the next codon",
            "right": true
          },
          {
            "text": "The mRNA leaves the ribosome and is broken down",
            "why": "The rest of the mRNA has not been read yet."
          },
          {
            "text": "Both of the tRNA molecules leave the ribosome",
            "why": "Only the first tRNA leaves. The second holds the growing chain."
          },
          {
            "text": "RNA polymerase joins the next nucleotide to the mRNA",
            "why": "This happens in transcription."
          }
        ]
      },
      "caption": "A peptide bond forms between the two amino acids, then the ribosome moves along."
    },
    {
      "title": "Stopping",
      "text": [
        "This continues until the ribosome reaches a <b>stop codon</b>. No tRNA carries an amino acid for a stop codon.",
        "The polypeptide is released. It then folds into its tertiary structure."
      ],
      "figure": "Reaching a stop codon",
      "question": {
        "ask": "An mRNA reads AUG GCU AAA UAA. UAA is a stop codon. How many amino acids are in the polypeptide?",
        "hint": "Does a stop codon add an amino acid?",
        "why": "AUG, GCU and AAA each code for one amino acid. The stop codon does not.",
        "options": [
          {
            "text": "3",
            "right": true
          },
          {
            "text": "4",
            "why": "This counts the stop codon, which does not code for an amino acid."
          },
          {
            "text": "12",
            "why": "This is the number of bases. Three bases code for one amino acid."
          },
          {
            "text": "2",
            "why": "AUG is the start codon, but it also codes for an amino acid, methionine."
          }
        ]
      },
      "caption": "A release factor, not a tRNA, binds at the stop codon."
    }
  ]
};
