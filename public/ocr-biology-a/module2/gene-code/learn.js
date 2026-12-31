/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How can bacteria make a medicine that works in humans?",
    "model": "The genetic code is nearly universal. The same triplet of bases codes for the same amino acid in bacteria and in humans. If the human insulin gene is put into bacteria, they read the triplets in the same way and join the same amino acids in the same order. They make human insulin."
  },
  "takeHome": [
    "A triplet of three DNA bases codes for one amino acid. Some triplets are stop signals.",
    "The code is degenerate: most amino acids are coded for by more than one triplet.",
    "The code is non-overlapping: each base is part of only one triplet. It is also nearly universal: almost all organisms use the same code.",
    "In eukaryotes, many genes contain introns, which do not code for amino acids, between the exons."
  ],
  "sections": [
    {
      "title": "Three bases, one amino acid",
      "text": [
        "A <b>gene</b> is a length of DNA that codes for a polypeptide, or for a length of RNA.",
        "The order of the bases gives the order of the amino acids. Three bases, called a <b>triplet</b>, code for <b>one amino acid</b>. Some triplets do not code for an amino acid. They are signals to stop."
      ],
      "question": {
        "ask": "A polypeptide has 67 amino acids. How many DNA bases code for these amino acids, not counting start and stop signals?",
        "hint": "How many bases are in a triplet?",
        "why": "67 × 3 = 201, because each amino acid is coded for by three bases.",
        "options": [
          {
            "text": "201",
            "right": true
          },
          {
            "text": "67",
            "why": "This would be one base for each amino acid."
          },
          {
            "text": "134",
            "why": "This would be two bases for each amino acid."
          },
          {
            "text": "22",
            "why": "This divides by three. There are more bases than amino acids."
          }
        ]
      }
    },
    {
      "title": "A degenerate code",
      "text": [
        "There are 64 different triplets, but only 20 amino acids. Most amino acids are coded for by <b>more than one triplet</b>. The code is <b>degenerate</b>.",
        "The code is also <b>non-overlapping</b>. Each base is read once, as part of one triplet."
      ],
      "figure": "Triplets and the genetic code",
      "question": {
        "ask": "A mutation changes one base in a gene, but the polypeptide does not change. Which feature of the code explains this?",
        "hint": "How many triplets can code for one amino acid?",
        "why": "The new triplet codes for the same amino acid as the original triplet.",
        "options": [
          {
            "text": "It is degenerate",
            "right": true
          },
          {
            "text": "It is non-overlapping",
            "why": "This means that one changed base affects only one triplet. It does not explain why the amino acid is the same."
          },
          {
            "text": "It is nearly universal",
            "why": "This means that different organisms use the same code."
          },
          {
            "text": "It is a triplet code",
            "why": "This means that three bases code for one amino acid."
          }
        ]
      },
      "caption": "Two different triplets code for the same amino acid."
    },
    {
      "title": "A universal code",
      "text": [
        "Almost all organisms use the same code. The code is <b>nearly universal</b>.",
        "This is why a human gene can be read by a bacterium. Insulin for people with diabetes is made in this way."
      ],
      "photo": {
        "src": "/assets/catchup-photos/human-insulin-vial.webp",
        "width": 750,
        "height": 1188,
        "alt": "A small glass bottle with an orange cap. The label says Humulin R, 100 IU per ml.",
        "caption": "Human insulin made by genetically modified cells.",
        "credit": "Photograph: <a href=\"https://commons.wikimedia.org/wiki/File:Human_insulin_100IU-ml_vial_yellow_background.jpg\">Wesalius</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>"
      },
      "question": {
        "ask": "The gene for human insulin is put into bacteria. Why do the bacteria make the same polypeptide?",
        "hint": "Which feature of the code is shared by nearly all organisms?",
        "why": "The base sequence is read in the same way, so the amino acids are joined in the same order.",
        "options": [
          {
            "text": "Each triplet codes for the same amino acid in both",
            "right": true
          },
          {
            "text": "Bacteria and humans have the same genes",
            "why": "Their genes are different. It is the code that is shared."
          },
          {
            "text": "Each amino acid has only one triplet in both",
            "why": "Most amino acids have more than one triplet."
          },
          {
            "text": "Bacteria change the gene to match their own",
            "why": "The base sequence of the gene stays the same."
          }
        ]
      }
    },
    {
      "title": "Exons and introns",
      "text": [
        "In eukaryotes, much of the DNA in the nucleus does not code for polypeptides.",
        "Many genes contain <b>introns</b>. These sections do not code for amino acids. The <b>exons</b> are the sections that are kept in the mature mRNA. There are also non-coding sequences between genes."
      ],
      "figure": "Exons, intron and DNA between genes",
      "question": {
        "ask": "What is an intron?",
        "hint": "Where is the intron in the drawing?",
        "why": "Introns are copied into pre-mRNA, then removed before translation.",
        "options": [
          {
            "text": "A section within a gene that does not code for amino acids",
            "right": true
          },
          {
            "text": "A section between two genes that does not code for amino acids",
            "why": "This is non-coding DNA, but an intron is inside a gene."
          },
          {
            "text": "A section within a gene that is kept in the mature mRNA",
            "why": "This describes an exon."
          },
          {
            "text": "A triplet that signals the end of the polypeptide",
            "why": "This describes a stop signal."
          }
        ]
      },
      "caption": "The intron is inside the gene, between two exons."
    }
  ]
};
