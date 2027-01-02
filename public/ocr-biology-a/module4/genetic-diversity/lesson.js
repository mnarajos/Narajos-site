window.OcrBiodiversityCopy={
  "id": "geneticdiversity",
  "slug": "genetic-diversity",
  "title": "Measuring genetic biodiversity",
  "family": {
    "id": "ocr-genetic-diversity",
    "title": "Measuring genetic biodiversity",
    "topics": [
      "a4"
    ],
    "papers": [],
    "principle": "Why might two rare breeds of the same species be worth keeping?",
    "model": [
      "",
      "A locus is a position of a gene on a chromosome. A locus is polymorphic in a population when more than one allele occurs there. Genetic biodiversity can differ among populations or breeds even when they belong to the same species.",
      "Proportion of polymorphic loci = number of polymorphic loci divided by total loci examined. Multiply by 100 for a percentage. For example, 6 polymorphic loci out of 24 gives a proportion of 0.25, or 25%. This is a proportion of loci, not the percentage of individuals that are heterozygous.",
      "Small isolated populations, including captive breeding groups and rare breeds, may lose alleles by genetic drift. Inbreeding can increase homozygosity; it does not by itself mean that an allele has disappeared. Lower genetic variation can reduce the range of responses to future selection pressures. Measurements depend on which loci and individuals are sampled."
    ],
    "checks": [
      {
        "kind": "choice",
        "prompt": "What is an allele?",
        "options": [
          [
            "An alternative version of a gene.",
            ""
          ],
          [
            "A whole community of organisms.",
            "A community includes different species."
          ],
          [
            "The mass of a population.",
            "Mass does not describe a version of a gene."
          ]
        ],
        "answer": 0,
        "why": "Alleles are versions of a gene."
      },
      {
        "kind": "choice",
        "prompt": "What makes a locus polymorphic in a population?",
        "options": [
          [
            "More than one allele occurs at that locus.",
            ""
          ],
          [
            "Every individual carries the same allele there.",
            "One allele throughout the population does not make that locus polymorphic."
          ],
          [
            "The population contains more than one species.",
            "Species richness is different from allele variation within a population."
          ],
          [
            "Each individual has a different number of chromosomes.",
            "Chromosome number does not establish whether a particular locus has alternative alleles."
          ]
        ],
        "answer": 0,
        "why": "Polymorphism concerns alternative alleles at a locus in the population.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Eight of 40 examined loci are polymorphic. What percentage is polymorphic?",
        "options": [
          [
            "20%",
            ""
          ],
          [
            "8%",
            "Eight is the count of polymorphic loci; a percentage must relate it to the total examined."
          ],
          [
            "32%",
            "32 is the number of non-polymorphic loci, not the percentage requested."
          ],
          [
            "40%",
            "40 is the total number of examined loci, not the percentage that are polymorphic."
          ]
        ],
        "answer": 0,
        "why": "⟦8|40⟧ × 100% = 20%.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Why does a higher measured polymorphic proportion not guarantee survival after an environmental change?",
        "options": [
          [
            "The relevant alleles and other conditions still matter.",
            ""
          ],
          [
            "A percentage always measures survival directly.",
            "A proportion of variable loci is not a direct survival measurement."
          ],
          [
            "All polymorphic loci must improve survival equally.",
            "Allele effects depend on their biology and environment; variation is not uniformly beneficial."
          ],
          [
            "Genetic variation removes all environmental effects.",
            "Environment continues to affect survival and reproduction."
          ]
        ],
        "answer": 0,
        "why": "A summary of variation does not identify every allele’s effect or the conditions organisms face.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      }
    ],
    "tasks": [
      {
        "kind": "writing",
        "prompt": "In a simulated survey, 18 of 60 loci in a captive population are polymorphic. Calculate the proportion and percentage, then state one limitation of the estimate.",
        "points": [
          "The proportion is ⟦18|60⟧ = 0.30, or 30%.",
          "It describes the sampled loci and individuals; other loci or individuals may give a different estimate."
        ],
        "hints": [
          "Link allele variation to the stated population."
        ]
      },
      {
        "kind": "writing",
        "prompt": "A rare breed has lost an allele found in other breeds of the same species. Explain why retaining different breeds can help maintain genetic biodiversity.",
        "points": [
          "Breeds can carry different alleles.",
          "Maintaining several breeds can preserve gene variants that might otherwise disappear from the species’ managed populations."
        ],
        "hints": [
          "Link allele variation to the stated population."
        ]
      }
    ],
    "stepHeadings": [
      "",
      "Alleles and loci",
      "Measuring a proportion",
      "Isolated populations"
    ],
    "specification": "OCR H420 4.2.1(a,e)",
    "links": []
  },
  "tasks": {
    "ocr-application-0": {
      "route": "challenge",
      "title": "Use the evidence 1",
      "intro": "",
      "prompt": "In a simulated survey, 18 of 60 loci in a captive population are polymorphic. Calculate the proportion and percentage, then state one limitation of the estimate.",
      "kind": "written",
      "hints": [
        "Link the evidence to a biological explanation."
      ],
      "teaching": "<p>Define the numerator and denominator before calculating. A sample estimate has a stated scope.</p>",
      "criteria": "<ul><li>The proportion is ⟦18|60⟧ = 0.30, or 30%.</li><li>It describes the sampled loci and individuals; other loci or individuals may give a different estimate.</li></ul>",
      "model": "<ul><li><strong>The proportion is ⟦18|60⟧ = 0.30, or 30%.</strong></li><li><strong>It describes the sampled loci and individuals; other loci or individuals may give a different estimate.</strong></li></ul>",
      "next": "ocr-application-1"
    },
    "ocr-application-1": {
      "route": "challenge",
      "title": "Use the evidence 2",
      "intro": "",
      "prompt": "A rare breed has lost an allele found in other breeds of the same species. Explain why retaining different breeds can help maintain genetic biodiversity.",
      "kind": "written",
      "hints": [
        "Link the evidence to a biological explanation."
      ],
      "teaching": "<p>Genetic biodiversity occurs within a species. Compare which alleles are retained, rather than just counting species.</p>",
      "criteria": "<ul><li>Breeds can carry different alleles.</li><li>Maintaining several breeds can preserve gene variants that might otherwise disappear from the species’ managed populations.</li></ul>",
      "model": "<ul><li><strong>Breeds can carry different alleles.</strong></li><li><strong>Maintaining several breeds can preserve gene variants that might otherwise disappear from the species’ managed populations.</strong></li></ul>",
      "next": null
    }
  },
  "challengeIds": [
    "ocr-application-0",
    "ocr-application-1"
  ],
  "takeHome": [
    "Genetic biodiversity concerns variation within a species.",
    "A polymorphic locus has more than one allele in the population.",
    "State whether a result is a proportion or percentage of the loci examined."
  ],
  "notes": [
    "A locus is a position of a gene on a chromosome. A locus is polymorphic in a population when more than one allele occurs there. Genetic biodiversity can differ among populations or breeds even when they belong to the same species.",
    "Proportion of polymorphic loci = number of polymorphic loci divided by total loci examined. Multiply by 100 for a percentage. For example, 6 polymorphic loci out of 24 gives a proportion of 0.25, or 25%. This is a proportion of loci, not the percentage of individuals that are heterozygous.",
    "Small isolated populations, including captive breeding groups and rare breeds, may lose alleles by genetic drift. Inbreeding can increase homozygosity; it does not by itself mean that an allele has disappeared. Lower genetic variation can reduce the range of responses to future selection pressures. Measurements depend on which loci and individuals are sampled."
  ],
  "source": [
    "a4",
    "investdiv"
  ]
};
window.ALevelTeachingFamilies={[window.OcrBiodiversityCopy.family.id]:window.OcrBiodiversityCopy.family};window.ALevelExamSkillsConfig={storageKey:"narajos.ocr.module4.geneticdiversity.learn.v1"};
