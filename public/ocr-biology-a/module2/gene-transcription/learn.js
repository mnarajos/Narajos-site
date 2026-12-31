/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How do the instructions leave the nucleus if the DNA never does?",
    "model": "One gene is copied into a molecule of mRNA. The DNA strands separate, and RNA nucleotides pair with the bases on the template strand. RNA polymerase joins them. In eukaryotes, the introns are then removed. The mRNA is small enough to leave through a nuclear pore, so it carries the instructions to a ribosome."
  },
  "takeHome": [
    "The DNA of a gene unwinds and unzips. One strand, the template strand, is copied.",
    "Free RNA nucleotides pair with the template: A with T, U with A, C with G and G with C. RNA polymerase joins them.",
    "In eukaryotes, the first product is pre-mRNA. Splicing removes the introns and joins the exons.",
    "Mature mRNA leaves the nucleus through a nuclear pore and attaches to a ribosome."
  ],
  "sections": [
    {
      "title": "Unzipping the gene",
      "text": [
        "<b>Transcription</b> makes an RNA copy of a gene. In eukaryotes it happens in the <b>nucleus</b>.",
        "The DNA of the gene unwinds, and the hydrogen bonds between the bases break. One of the two strands is used as the <b>template strand</b>."
      ],
      "question": {
        "ask": "In what way is transcription different from DNA replication?",
        "hint": "How much of the DNA does the cell need for one protein?",
        "why": "Replication copies all the DNA, and both strands are templates.",
        "options": [
          {
            "text": "Only one gene is copied, from one strand",
            "right": true
          },
          {
            "text": "The whole DNA molecule is copied, from both strands",
            "why": "This describes replication."
          },
          {
            "text": "Hydrogen bonds between the bases do not break",
            "why": "The strands must separate in both processes."
          },
          {
            "text": "The new nucleotides do not pair with the template",
            "why": "Complementary base pairing happens in both processes."
          }
        ]
      }
    },
    {
      "title": "Pairing the bases",
      "text": [
        "Free RNA nucleotides line up beside the template strand and pair with its bases.",
        "RNA has <b>uracil</b> instead of thymine. So A on the template pairs with <b>U</b>, T pairs with A, C pairs with G, and G pairs with C."
      ],
      "figure": "Base pairing during transcription",
      "question": {
        "ask": "The template strand reads 3′ TAC CTT 5′. What is the sequence of the mRNA?",
        "hint": "mRNA contains no thymine.",
        "why": "T pairs with A, A pairs with U, and C pairs with G.",
        "options": [
          {
            "text": "5′ AUG GAA 3′",
            "right": true
          },
          {
            "text": "5′ ATG GAA 3′",
            "why": "RNA contains uracil, not thymine."
          },
          {
            "text": "5′ UAC CUU 3′",
            "why": "This is the template with U in place of T. The mRNA is complementary to the template."
          },
          {
            "text": "5′ AUG CAA 3′",
            "why": "Check the fourth base. C on the template pairs with G."
          }
        ]
      },
      "caption": "The RNA is complementary to the template strand."
    },
    {
      "title": "Joining the nucleotides",
      "text": [
        "The enzyme <b>RNA polymerase</b> moves along the template strand. It joins the RNA nucleotides with <b>phosphodiester bonds</b>, which makes the sugar-phosphate backbone of the RNA.",
        "Behind the enzyme, the two DNA strands join together again."
      ],
      "figure": "RNA polymerase joins nucleotides",
      "question": {
        "ask": "What does RNA polymerase do in transcription?",
        "hint": "A polymerase makes a polymer.",
        "why": "It catalyses the condensation reactions that form the backbone of the RNA.",
        "options": [
          {
            "text": "It joins RNA nucleotides with phosphodiester bonds",
            "right": true
          },
          {
            "text": "It joins RNA nucleotides with hydrogen bonds",
            "why": "Hydrogen bonds form between the bases without this enzyme."
          },
          {
            "text": "It joins amino acids with peptide bonds",
            "why": "This happens in translation, at a ribosome."
          },
          {
            "text": "It joins the exons after the introns are removed",
            "why": "This is splicing. It happens after transcription."
          }
        ]
      },
      "caption": "The nucleotides pair with the template, then RNA polymerase joins them. The real enzyme covers all of the separated section."
    },
    {
      "title": "Splicing",
      "text": [
        "In eukaryotes, the RNA is first made as <b>pre-mRNA</b>. It contains both introns and exons.",
        "In <b>splicing</b>, the introns are removed and the exons are joined. This makes mature <b>mRNA</b>, which leaves the nucleus through a <b>nuclear pore</b>. Genes in most prokaryotes have no introns, so their mRNA is not spliced."
      ],
      "figure": "Splicing eukaryotic pre-mRNA",
      "question": {
        "ask": "A gene has 900 bases in its exons and 1,400 bases in its introns. How many bases from the gene are in the mature mRNA?",
        "hint": "Which sections are removed?",
        "why": "The introns are removed, so only the bases from the exons remain.",
        "options": [
          {
            "text": "900",
            "right": true
          },
          {
            "text": "1,400",
            "why": "These are the introns, which are removed."
          },
          {
            "text": "2,300",
            "why": "This is the length of the pre-mRNA, before splicing."
          },
          {
            "text": "500",
            "why": "This is the difference between the two. Splicing removes the introns."
          }
        ]
      },
      "caption": "The introns are removed and the exons are joined."
    }
  ]
};
