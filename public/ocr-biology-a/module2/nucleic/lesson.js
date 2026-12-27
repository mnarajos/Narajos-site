/* OCR Biology A: hidden working copy; scientific review is in progress. */
window.OcrNucleicCopy = {
  "concept": {
    "id": "nucleic",
    "title": "Structure of DNA and RNA",
    "spec": "OCR H420 2.1.3(a,b,d)",
    "needs": [
      "monopoly"
    ],
    "key": [
      "DNA stores genetic information, while RNA has several roles in gene expression and protein synthesis. Ribosomes contain ribosomal RNA alongside proteins.",
      "A nucleotide is made of a <b>pentose sugar</b>, a <b>nitrogen-containing organic base</b> and a <b>phosphate group</b>.",
      "DNA: deoxyribose and the bases adenine, cytosine, guanine, and thymine. RNA: ribose and the bases adenine, cytosine, guanine, and uracil.",
      "Nucleotides become connected by <b>phosphodiester bonds</b> during condensation. A phosphodiester bond is a covalent bond formed between the phosphate group of one nucleotide and the pentose of another. Hydrolysis uses water to break phosphodiester bonds between nucleotides. DNA usually consists of two antiparallel polynucleotide strands in a double helix; complementary bases pair by hydrogen bonding (A–T and C–G). RNA is typically single-stranded; many RNA molecules are shorter than genomic DNA.",
      "The bases <b>adenine and guanine</b> are purines, with two rings. <b>Cytosine, thymine and uracil</b> are pyrimidines, with one ring. Thymine is found in DNA and uracil in RNA.",
      "In a <b>DNA extraction</b>, detergent disrupts cell membranes, salt can help DNA precipitate, and ethanol is added to precipitate the DNA so it can be spooled onto a glass rod. Protease can break down proteins associated with DNA. Animal cells have no cell walls, so grinding to break cell walls is unnecessary. <a href=\"/ocr-biology-a/module2/nucleic/extraction/\">Practise explaining DNA extraction · In development</a>."
    ],
    "gate": "Base pairing underpins DNA replication, protein synthesis and gene expression.",
    "st": 1,
    "qs": []
  },
  "takeHome": [
    "Name the correct bond: glycosidic in carbohydrates, ester in lipids, peptide in proteins, phosphodiester within nucleic acid strands, and hydrogen between complementary DNA bases and in protein structure.",
    "DNA stores genetic information; RNA has several roles in gene expression and protein synthesis. A nucleotide is a pentose sugar, a nitrogen-containing base and a phosphate group.",
    "DNA has deoxyribose and the bases A, C, G and T; RNA has ribose and the bases A, C, G and U.",
    "Nucleotides join by phosphodiester bonds. Hydrolysis uses water to break these bonds. DNA is usually two antiparallel strands in a double helix, with complementary bases paired by hydrogen bonds (A–T, C–G); RNA is typically single-stranded; many RNA molecules are shorter than genomic DNA.",
    "Complementary base pairs are held by hydrogen bonds, A with T and C with G."
  ],
  "challenge": {
    "teaching": "<p>A nucleotide has a pentose sugar, a nitrogen-containing organic base and a phosphate group. DNA has deoxyribose and the bases A, C, G and T; RNA has ribose and A, C, G and U. Nucleotides are joined by phosphodiester bonds in condensation reactions. DNA has two antiparallel strands in a double helix, with A–T and C–G pairs held by hydrogen bonds. RNA is usually single-stranded; many RNA molecules are shorter than genomic DNA.</p>",
    "tasks": {
      "nu-rna": {
        "route": "challenge",
        "title": "DNA or RNA?",
        "intro": "<p>A sample of a nucleic acid from a virus contains the bases adenine, cytosine, guanine and uracil, and the sugar ribose.</p>",
        "prompt": "What is the nucleic acid?",
        "kind": "choice",
        "choices": [
          [
            "rna",
            "RNA"
          ],
          [
            "dna",
            "DNA"
          ],
          [
            "both",
            "Both DNA and RNA"
          ],
          [
            "protein",
            "A protein"
          ]
        ],
        "answer": "rna",
        "hints": [
          "Which nucleic acid has uracil and ribose?"
        ],
        "correct": "Uracil and ribose are found in RNA, not DNA.",
        "retry": "DNA contains thymine and deoxyribose.",
        "model": "RNA.",
        "next": "nu-parts"
      },
      "nu-parts": {
        "route": "challenge",
        "title": "Parts of a nucleotide",
        "intro": "<p>A DNA nucleotide is hydrolysed completely.</p>",
        "prompt": "Which three components are produced?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "Deoxyribose, a phosphate group and a nitrogen-containing base"
          ],
          [
            "ribose",
            "Ribose, a phosphate group and uracil"
          ],
          [
            "amino",
            "An amino acid, a phosphate group and a base"
          ],
          [
            "glyc",
            "Glycerol, a phosphate group and a base"
          ]
        ],
        "answer": "right",
        "hints": [
          "DNA contains deoxyribose."
        ],
        "correct": "A DNA nucleotide is deoxyribose, a phosphate group and an organic base.",
        "retry": "Ribose and uracil are found in RNA.",
        "model": "Deoxyribose, phosphate, base.",
        "next": "nu-chargaff"
      },
      "nu-chargaff": {
        "route": "challenge",
        "title": "Use base pairing",
        "intro": "<p>In a sample of double-stranded DNA from a bacterium, 18% of the bases are adenine.</p>",
        "prompt": "What percentage of the bases are guanine?",
        "kind": "number",
        "answer": 32,
        "tolerance": 0,
        "unitLabel": "%",
        "hints": [
          "A pairs with T; C pairs with G."
        ],
        "correct": "T = 18%, so A + T = 36%. C + G = 64%, and C = G, so G = 32%.",
        "retry": "Adenine equals thymine. The rest is cytosine and guanine in equal amounts.",
        "model": "32%.",
        "next": "nu-strand"
      },
      "nu-strand": {
        "route": "challenge",
        "title": "Complementary strand",
        "intro": "<p>One DNA strand has the sequence 5′–ATGCCTA–3′.</p>",
        "prompt": "Which is the complementary strand, written from left to right in the same alignment?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "3′–TACGGAT–5′"
          ],
          [
            "same",
            "3′–ATGCCTA–5′"
          ],
          [
            "rna",
            "3′–UACGGAU–5′"
          ],
          [
            "wrongdir",
            "5′–TACGGAT–3′"
          ]
        ],
        "answer": "right",
        "hints": [
          "Pair A–T and C–G; the strands are antiparallel."
        ],
        "correct": "A–T, T–A, G–C, C–G … gives TACGGAT, running 3′ to 5′ because the strands are antiparallel.",
        "retry": "DNA contains T, not U; check the direction labels.",
        "model": "3′–TACGGAT–5′.",
        "next": "nu-bonds"
      },
      "nu-bonds": {
        "route": "challenge",
        "title": "Hydrogen bonds",
        "intro": "<p>A–T pairs are held by two hydrogen bonds and C–G pairs by three. A DNA molecule of 100 base pairs contains 30 A–T pairs.</p>",
        "prompt": "How many hydrogen bonds hold the two strands together?",
        "kind": "number",
        "answer": 270,
        "tolerance": 0,
        "unitLabel": "bonds",
        "hints": [
          "70 pairs are C–G."
        ],
        "correct": "30 × 2 + 70 × 3 = 60 + 210 = 270 hydrogen bonds.",
        "retry": "Find the number of C–G pairs first.",
        "model": "270.",
        "next": "nu-stable"
      },
      "nu-stable": {
        "route": "challenge",
        "title": "Explain the structure",
        "intro": "<p>DNA can store genetic information for a very long time.</p>",
        "prompt": "Explain how the structure of DNA makes it suited to storing information. (3 marks)",
        "kind": "written",
        "hints": [
          "Think about the bonds, the double helix and the base sequence."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Sugar-phosphate backbone with (strong covalent) phosphodiester bonds makes it stable.</li><li>Double helix / the bases are inside, protected.</li><li>The sequence of bases carries information / complementary base pairing allows accurate copying.</li><li>It is a very long molecule, so stores a lot of information.</li></ul><p>Any three.</p>",
        "model": "The phosphodiester bonds in the sugar-phosphate backbone make DNA stable, and the bases are protected inside the double helix. Information is carried in the sequence of bases, and complementary base pairing allows it to be copied accurately. The molecule is very long, so it stores a lot of information.",
        "next": "nu-evaluate"
      },
      "nu-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>Scientists measured the bases in a nucleic acid from a virus. Assume these are all the bases present, their percentages are measured accurately, and any double-stranded molecule has fully paired complementary strands.</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bases in a viral nucleic acid\"><table><caption>Percentage of each base</caption><thead><tr><th scope=\"col\">Base</th><th scope=\"col\">Percentage</th></tr></thead><tbody><tr><th scope=\"row\">Adenine</th><td>24</td></tr><tr><th scope=\"row\">Uracil</th><td>33</td></tr><tr><th scope=\"row\">Guanine</th><td>23</td></tr><tr><th scope=\"row\">Cytosine</th><td>20</td></tr></tbody></table></div>",
        "prompt": "A student says: “This virus has double-stranded RNA.” Evaluate this claim. (3 marks)",
        "kind": "written",
        "hints": [
          "In a double-stranded molecule, which percentages would be equal?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Uracil is present (and no thymine), so it is RNA.</li><li>If double-stranded, A would equal U and G would equal C.</li><li>A (24%) ≠ U (33%) and G (23%) ≠ C (20%), so it is probably single-stranded; the claim is not supported.</li></ul>",
        "model": "Uracil shows it is RNA. But in a double-stranded molecule complementary bases would be in equal amounts: A would equal U and G would equal C. Here A is 24% and U 33%, and G is 23% and C 20%, so it is probably single-stranded. The claim is not supported.",
        "next": null
      }
    },
    "ids": [
      "nu-rna",
      "nu-parts",
      "nu-chargaff",
      "nu-strand",
      "nu-bonds",
      "nu-stable",
      "nu-evaluate"
    ],
    "previousTask": {
      "nu-parts": "nu-rna",
      "nu-chargaff": "nu-parts",
      "nu-strand": "nu-chargaff",
      "nu-bonds": "nu-strand",
      "nu-stable": "nu-bonds",
      "nu-evaluate": "nu-stable"
    }
  }
};
