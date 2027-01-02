window.OcrClassificationCopy={
  "id": "evolutionaryevidence",
  "slug": "evolutionary-evidence",
  "title": "Evidence for evolution",
  "source": [
    "a4",
    "investdiv"
  ],
  "family": {
    "id": "ocr-evolutionaryevidence",
    "title": "Evidence for evolution",
    "topics": [
      "a4"
    ],
    "papers": [],
    "specification": "OCR H420 4.2.2(c,d,e)",
    "principle": "Darwin and Wallace contributed to evolution by natural selection.",
    "model": [
      "Genetic diversity within, or between, species can be investigated by comparing: the frequency of observable characteristics, the base sequence of DNA, the base sequence of mRNA and the amino acid sequence of the proteins encoded.\n\nThe fewer the differences in sequence, the more closely related the species are.\n\nGene technology has changed the methods: scientists used to infer diversity from observable characteristics; now they can compare DNA and protein sequences directly, giving more detailed evidence.",
      "Darwin and Wallace independently developed explanations of evolution by natural selection. Their ideas linked variation, the struggle for survival and differences in reproductive success. Their contributions helped explain how populations can change over generations.",
      "Fossils provide evidence of organisms that lived in the past and changes in forms over geological time. Similar structures in successive fossil groups can support evolutionary relationships. The record is incomplete because preservation is rare and some tissues decay readily.",
      "Compare homologous DNA regions or corresponding proteins, using enough sequence data. Similarity supports common ancestry, but the strength of an inference depends on what was compared and other evidence. Fossils, anatomy and molecular comparisons can support the same account."
    ],
    "checks": [
      {
        "kind": "choice",
        "prompt": "From GCSE: what makes one person’s DNA different from another’s?",
        "options": [
          [
            "The order of the bases",
            "Compare the option with the explanation."
          ],
          [
            "The shape of the helix",
            "DNA has the same general helix shape in different people; this does not normally explain their genetic differences."
          ],
          [
            "The number of strands",
            "DNA normally has the same number of strands in different people; this does not normally explain their genetic differences."
          ],
          [
            "The type of sugar",
            "DNA contains the same type of sugar in different people; this does not normally explain their genetic differences."
          ]
        ],
        "answer": 0,
        "why": "The order of bases differs between individuals. Comparing base sequences shows how similar organisms are.",
        "hints": [
          "Use the relationship explained above."
        ]
      },
      {
        "kind": "choice",
        "prompt": "What did Darwin and Wallace contribute?",
        "options": [
          [
            "Independent explanations of evolution by natural selection.",
            ""
          ],
          [
            "The idea that an individual deliberately changes its alleles when needed.",
            "Natural selection does not require directed changes because an individual needs them."
          ],
          [
            "Proof that every offspring survives to reproduce.",
            "Variation in survival and reproduction is central to the explanation."
          ],
          [
            "The claim that environmental conditions never affect survival.",
            "Conditions can affect which heritable variants leave more offspring."
          ]
        ],
        "answer": 0,
        "why": "Both contributed to the theory of natural selection.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Why does a gap in a fossil series not by itself disprove evolution?",
        "options": [
          [
            "The fossil record preserves only part of past life.",
            ""
          ],
          [
            "Every organism must leave a fossil in every generation.",
            "Fossilisation is uncommon and depends on conditions and tissues."
          ],
          [
            "Fossils provide no information about past organisms.",
            "Fossils can provide information about past form and the sequence in which organisms occurred."
          ],
          [
            "All rocks were formed at the same time.",
            "Rocks have different ages, which helps place fossils in a time sequence."
          ]
        ],
        "answer": 0,
        "why": "Incomplete preservation can leave gaps even if populations changed through time.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Why compare corresponding regions of the same gene in different species?",
        "options": [
          [
            "They provide homologous information for a meaningful comparison.",
            ""
          ],
          [
            "Every gene evolves at exactly the same rate.",
            "Rates can differ among genes and lineages."
          ],
          [
            "Any unrelated DNA fragments must give the same answer.",
            "Unrelated fragments are not equivalent evidence of differences in the same inherited region."
          ],
          [
            "A single identical base establishes the whole evolutionary history.",
            "One base provides too little evidence to establish an overall history."
          ]
        ],
        "answer": 0,
        "why": "Comparable homologous sequences make differences interpretable.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      }
    ],
    "stepFigures": [
      "OcrClassificationFigures:investdiv/0",
      null,
      null,
      null
    ],
    "keyFigure": "OcrClassificationFigures:investdiv/0",
    "links": [
      {
        "text": "Maths skill: statistical evidence",
        "href": "/ocr-biology-a/module4/statistics/?from=module4/evolutionary-evidence#practice-stats"
      }
    ],
    "stepHeadings": [
      "Investigating genetic diversity",
      "Darwin and Wallace",
      "Fossil evidence",
      "Combining evidence"
    ],
    "tasks": [
      {
        "kind": "writing",
        "prompt": "A fossil series and comparisons of several homologous genes support the same grouping of species. Explain why the agreement strengthens the account and name one limitation.",
        "points": [
          "Independent lines of evidence support a shared evolutionary explanation.",
          "Fossil preservation is incomplete, or sampled genes may not represent every part of the genome; further evidence can refine the relationship."
        ],
        "hints": [
          "Link the evidence to the biological relationship."
        ]
      }
    ]
  },
  "tasks": {
    "id-closest": {
      "route": "challenge",
      "teaching": "<ul><li>Molecular comparisons can be used as evidence about relationships between organisms.</li><li>Compare differences in the same molecule across the species shown.</li></ul>",
      "title": "Closest relative",
      "intro": "<p>Cytochrome c is a protein found in almost all organisms.</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Amino acid differences in cytochrome c\"><table><caption>Differences from the human sequence (104 amino acids)</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Differences</th></tr></thead><tbody><tr><th scope=\"row\">Chimpanzee</th><td>0</td></tr><tr><th scope=\"row\">Rhesus monkey</th><td>1</td></tr><tr><th scope=\"row\">Dog</th><td>11</td></tr><tr><th scope=\"row\">Chicken</th><td>13</td></tr><tr><th scope=\"row\">Yeast</th><td>44</td></tr></tbody></table></div>",
      "prompt": "Which species is most closely related to humans, on this evidence?",
      "kind": "choice",
      "choices": [
        [
          "chimp",
          "Chimpanzee"
        ],
        [
          "dog",
          "Dog"
        ],
        [
          "chicken",
          "Chicken"
        ],
        [
          "yeast",
          "Yeast"
        ]
      ],
      "answer": "chimp",
      "hints": [
        "Fewer differences means more closely related."
      ],
      "correct": "Chimpanzee cytochrome c has no differences from the human sequence.",
      "retry": "Look for the fewest differences.",
      "model": "Chimpanzee.",
      "next": "id-percent"
    },
    "id-percent": {
      "route": "challenge",
      "teaching": "<ul><li>A percentage is the relevant count divided by the total count, multiplied by 100.</li><li>For example, if 18 of 20 positions match, the percentage matching is 90%.</li></ul>",
      "title": "Percentage similarity",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Amino acid differences in cytochrome c\"><table><caption>Differences from the human sequence (104 amino acids)</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Differences</th></tr></thead><tbody><tr><th scope=\"row\">Chimpanzee</th><td>0</td></tr><tr><th scope=\"row\">Rhesus monkey</th><td>1</td></tr><tr><th scope=\"row\">Dog</th><td>11</td></tr><tr><th scope=\"row\">Chicken</th><td>13</td></tr><tr><th scope=\"row\">Yeast</th><td>44</td></tr></tbody></table></div>",
      "prompt": "What percentage of amino acids in dog cytochrome c are the same as in human? Give your answer to one decimal place.",
      "kind": "number",
      "answer": 89.4,
      "tolerance": 0.05,
      "unitLabel": "%",
      "hints": [
        "⟦104 − 11|104⟧ × 100."
      ],
      "correct": "⟦93|104⟧ × 100% = 89.4%.",
      "retry": "Find the number that are the same first.",
      "model": "89.4%.",
      "next": "id-why"
    },
    "id-why": {
      "route": "challenge",
      "teaching": "<ul><li>Characteristics can be influenced by both genetic and environmental factors.</li><li>Consider what type of evidence each comparison measures directly.</li></ul>",
      "title": "Why compare DNA?",
      "intro": "<p>Two species of warbler look almost identical.</p>",
      "prompt": "Why might comparing DNA base sequences be better than comparing appearance?",
      "kind": "choice",
      "choices": [
        [
          "direct",
          "DNA differences are measured directly and are not affected by the environment"
        ],
        [
          "quick",
          "DNA never mutates"
        ],
        [
          "look",
          "Appearance always shows the exact number of different alleles"
        ],
        [
          "same",
          "There is no difference between the methods"
        ]
      ],
      "answer": "direct",
      "hints": [
        "What else affects appearance?"
      ],
      "correct": "Observable characteristics can be affected by the environment and by many genes; DNA sequences compare the genetic material directly.",
      "retry": "Appearance is affected by the environment.",
      "model": "DNA is measured directly and is not affected by the environment.",
      "next": "id-degenerate"
    },
    "id-degenerate": {
      "route": "challenge",
      "teaching": "<ul><li>The genetic code is a set of relationships between base triplets and amino acids.</li><li>Consider a sequence change at each level, from a triplet to the amino acid it specifies.</li></ul>",
      "title": "DNA or protein?",
      "intro": "<p>Two species have identical amino acid sequences for a protein, but their DNA for that gene differs at 6 bases.</p>",
      "prompt": "Explain how this is possible. (2 marks)",
      "kind": "written",
      "hints": [
        "Use a property of the genetic code from earlier in Topic 4."
      ],
      "criteria": "<p>Mark points:</p><ul><li>The genetic code is degenerate: more than one triplet codes for most amino acids.</li><li>So base changes can occur without changing the amino acid sequence / DNA comparison is more detailed.</li></ul>",
      "model": "The genetic code is degenerate, so several triplets code for the same amino acid. The 6 base differences change triplets without changing the amino acids, so comparing DNA reveals differences that comparing proteins misses.",
      "next": "id-ratio"
    },
    "id-ratio": {
      "route": "challenge",
      "teaching": "<ul><li>To compare quantities as a factor, divide one quantity by the other.</li><li>For example, 15 differences compared with five is three times as many.</li></ul>",
      "title": "Compare differences",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Amino acid differences in cytochrome c\"><table><caption>Differences from the human sequence (104 amino acids)</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Differences</th></tr></thead><tbody><tr><th scope=\"row\">Chimpanzee</th><td>0</td></tr><tr><th scope=\"row\">Rhesus monkey</th><td>1</td></tr><tr><th scope=\"row\">Dog</th><td>11</td></tr><tr><th scope=\"row\">Chicken</th><td>13</td></tr><tr><th scope=\"row\">Yeast</th><td>44</td></tr></tbody></table></div>",
      "prompt": "How many times more amino acid differences are there between yeast and human than between dog and human? Give your answer to one decimal place.",
      "kind": "number",
      "answer": 4,
      "tolerance": 0.05,
      "unitLabel": "times",
      "hints": [
        "⟦44|11⟧."
      ],
      "correct": "⟦44|11⟧ = 4.0 times.",
      "retry": "Divide the yeast value by the dog value.",
      "model": "4.0 times.",
      "next": "id-mrna"
    },
    "id-mrna": {
      "route": "challenge",
      "teaching": "<ul><li>In eukaryotes, RNA can be processed before it is translated.</li><li>Compare the sequence in the mature transcript with the original gene sequence.</li></ul>",
      "title": "Using mRNA",
      "intro": "<p>A scientist compares the base sequences of the mRNA for one protein in two species.</p>",
      "prompt": "What does this comparison show that comparing the DNA of the whole gene might not?",
      "kind": "choice",
      "choices": [
        [
          "exons",
          "Only the expressed sequences (exons), without introns"
        ],
        [
          "more",
          "More introns"
        ],
        [
          "none",
          "Nothing: mRNA contains exactly the same sequence as the gene"
        ],
        [
          "protein",
          "The protein’s tertiary structure"
        ]
      ],
      "answer": "exons",
      "hints": [
        "Is pre-mRNA spliced?"
      ],
      "correct": "Mature mRNA contains only exons, so it compares the sequences that code for the protein.",
      "retry": "Splicing removes introns.",
      "model": "The exon (coding) sequences only.",
      "next": "id-evaluate"
    },
    "id-evaluate": {
      "route": "challenge",
      "teaching": "<ul><li>One molecular comparison provides evidence about relationships, but a broader conclusion may need independent evidence.</li><li>Consider the amount and range of evidence used to construct a tree.</li></ul>",
      "title": "Evaluate the conclusion",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Amino acid differences in cytochrome c\"><table><caption>Differences from the human sequence (104 amino acids)</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Differences</th></tr></thead><tbody><tr><th scope=\"row\">Chimpanzee</th><td>0</td></tr><tr><th scope=\"row\">Rhesus monkey</th><td>1</td></tr><tr><th scope=\"row\">Dog</th><td>11</td></tr><tr><th scope=\"row\">Chicken</th><td>13</td></tr><tr><th scope=\"row\">Yeast</th><td>44</td></tr></tbody></table></div>",
      "prompt": "A student concludes: “Dogs are more closely related to humans than chickens are, so this protein proves the whole evolutionary tree.” Evaluate this conclusion. (3 marks)",
      "kind": "written",
      "hints": [
        "How much evidence is one protein?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>For: dog has fewer differences (11) than chicken (13), supporting a closer relationship.</li><li>The difference between 11 and 13 is small.</li><li>Only one protein was compared; other proteins / DNA sequences / several genes are needed before drawing a tree.</li></ul><p>Any three.</p>",
      "model": "Dog differs from humans by 11 amino acids and chicken by 13, which supports dogs being more closely related. But the difference is small and comes from just one protein of 104 amino acids. Many proteins and DNA sequences would be needed; one protein cannot prove a whole tree.",
      "next": "ocr-apply-0"
    },
    "ocr-apply-0": {
      "route": "challenge",
      "title": "Apply the ideas 1",
      "intro": "",
      "prompt": "A fossil series and comparisons of several homologous genes support the same grouping of species. Explain why the agreement strengthens the account and name one limitation.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological relationship."
      ],
      "teaching": "<p>Converging evidence is stronger than a claim based on one observation, but each method retains limitations.</p>",
      "criteria": "<ul><li>Independent lines of evidence support a shared evolutionary explanation.</li><li>Fossil preservation is incomplete, or sampled genes may not represent every part of the genome; further evidence can refine the relationship.</li></ul>",
      "model": "<ul><li><strong>Independent lines of evidence support a shared evolutionary explanation.</strong></li><li><strong>Fossil preservation is incomplete, or sampled genes may not represent every part of the genome; further evidence can refine the relationship.</strong></li></ul>",
      "next": null
    }
  },
  "challengeIds": [
    "id-closest",
    "id-percent",
    "id-why",
    "id-degenerate",
    "id-ratio",
    "id-mrna",
    "id-evaluate",
    "ocr-apply-0"
  ],
  "takeHome": [
    "Darwin and Wallace contributed to evolution by natural selection.",
    "Fossils and molecular comparisons provide evidence of change and common ancestry.",
    "Compare homologous sequences and state the limits of the evidence."
  ],
  "figures": {
    "investdiv": "<figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Comparing short DNA sequences</strong></div><div class=\"kc-visual-art\"><svg viewBox=\"0 0 320 215\" role=\"img\" aria-label=\"A hypothetical reference sequence A C G T is compared with sequence A C G T and sequence A C G A. The first comparison has no differences in the four positions shown; the second has one. A short fragment alone cannot establish a full evolutionary relationship.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;width:100%;min-width:0;height:auto;font:16px system-ui,sans-serif;fill:#233e4c\"><text x=\"22\" y=\"37\">Reference</text><text x=\"140\" y=\"37\" style=\"font:20px monospace\">A C G T</text><text x=\"22\" y=\"90\">Sample 1</text><text x=\"140\" y=\"90\" style=\"font:20px monospace\">A C G T</text><text x=\"22\" y=\"143\">Sample 2</text><text x=\"140\" y=\"143\" style=\"font:20px monospace\">A C G <tspan fill=\"#a76125\">A</tspan></text><path d=\"M219 153v19\" stroke=\"#a76125\"/><text x=\"160\" y=\"199\" text-anchor=\"middle\">Example: one difference in sample 2</text></svg></div><figcaption>Compare each base position with the reference. Fewer differences in this fragment indicate greater similarity here; broader sequence evidence is needed to infer relationships.</figcaption></figure>"
  }
};
window.ALevelTeachingFamilies={[window.OcrClassificationCopy.family.id]:window.OcrClassificationCopy.family};window.ALevelExamSkillsConfig={storageKey:"narajos.ocr.module4.evolutionaryevidence.learn.v1"};
