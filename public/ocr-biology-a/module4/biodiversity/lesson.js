window.OcrBiodiversityCopy={
  "id": "biodiversity",
  "slug": "biodiversity",
  "title": "Biodiversity and Simpson’s index",
  "family": {
    "id": "a4biodiv",
    "title": "Biodiversity and Simpson’s index",
    "topics": [
      "a4"
    ],
    "papers": [],
    "principle": "Species richness counts species; evenness describes relative abundances. Use the OCR-supplied D = 1 − Σ(⟦n|N⟧)².",
    "keyFigure": "ALevelCatchupFigures:biodiv/0",
    "links": [
      {
        "text": "Independent practice: diversity evidence",
        "href": "/ocr-biology-a/module4/biodiversity-practice/"
      }
    ],
    "stepFigures": [
      null,
      "idiv/0",
      null,
      null,
      "OcrBiodiversityFigures:idiv/1",
      null,
      null,
      null,
      null,
      null
    ],
    "stepPhotos": {
      "7": "barley-and-meadow"
    },
    "stepHeadings": [
      "",
      "Richness is not enough",
      "The formula",
      "Find N",
      "Square each proportion",
      "Sum the squares",
      "Subtract from 1",
      "What d tells you",
      "Put it together",
      "Try another",
      "Three levels",
      "Richness and evenness"
    ],
    "model": [
      "",
      "Species richness is the number of different species in a community. It ignores how many individuals each species has. Two communities can have the same richness and very different biodiversity.",
      "OCR supplies D = 1 − Σ(⟦n|N⟧)². N is the total number of individuals and n is the number belonging to one species. Σ means sum for all species. You do not need to recall this formula.",
      "For counts 6, 3 and 1, the total N is 10.",
      "Divide each count by 10 and square the result: 0.6² = 0.36, 0.3² = 0.09 and 0.1² = 0.01.",
      "Sum the squared proportions: 0.36 + 0.09 + 0.01 = 0.46.",
      "Subtract from 1: D = 1 − 0.46 = 0.54. Keep full precision until the final answer.",
      "D is between 0 and 1. A higher value indicates a more diverse sample. D = 0 occurs if all sampled individuals belong to one species. A value close to 1 suggests many species with relatively even abundances; a finite sample does not reach exactly 1. A diverse community may be more resilient if other species can maintain functions when one declines, but an index alone does not establish future stability.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
      "Habitat biodiversity concerns the variety of habitats, such as sand dunes, woodland, meadows and streams. Species biodiversity includes richness and evenness. Genetic biodiversity concerns variation in alleles within a species, including differences among breeds.",
      "Species richness counts the different species present. Species evenness describes how evenly individuals are distributed among those species. Compare counts collected with comparable methods and sampling effort."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "A pond has 12 frogs, 8 newts and 5 snails. What is the species richness?",
        "options": [
          [
            "3",
            ""
          ],
          [
            "25",
            "That is the total number of individuals. Richness counts species."
          ],
          [
            "12",
            "That is the biggest count. Richness is the number of different species."
          ]
        ],
        "answer": 0,
        "why": "There are three different species, so the species richness is 3.",
        "hints": [
          "Count the kinds of animal, not the animals."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Communities P and Q each have 3 species and 30 individuals. P has 10 of each species; Q has 28, 1 and 1. Which statement is correct?",
        "options": [
          [
            "Q has the same richness as P but is less diverse, because one species dominates",
            ""
          ],
          [
            "Q is more diverse than P because it has more individuals of one species",
            "More individuals of one species does not mean more diversity."
          ],
          [
            "Q and P are equally diverse because their richness is the same",
            "Richness ignores how evenly the individuals are spread."
          ]
        ],
        "answer": 0,
        "why": "Richness is the same (3), but nearly all the individuals in Q belong to one species, so Q is less diverse.",
        "hints": [
          "Look at how evenly the 30 individuals are shared between the species."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "In D = 1 − Σ(⟦n|N⟧)², what does n stand for?",
        "options": [
          [
            "The number of individuals of one species",
            ""
          ],
          [
            "The total number of individuals of all species",
            "That is N, with a capital letter."
          ],
          [
            "The number of species",
            "n counts individuals of one species, rather than the number of species."
          ]
        ],
        "answer": 0,
        "why": "n is the number of individuals of one species; N is the total across all species.",
        "hints": [
          "Capital N is the whole sample. Lower-case n is one species."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A sample has counts of 6, 3 and 1. Find N.",
        "answer": 10,
        "why": "6 + 3 + 1 = 10.",
        "hints": [
          "Follow the step explained above."
        ],
        "numberFeedback": {}
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "One species has n = 6 and N = 10. Calculate (n/N)².",
        "answer": 0.36,
        "why": "0.6² = 0.36.",
        "hints": [
          "Follow the step explained above."
        ],
        "numberFeedback": {}
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "The squared proportions are 0.36, 0.09 and 0.01. Find their sum.",
        "answer": 0.46,
        "why": "0.36 + 0.09 + 0.01 = 0.46.",
        "hints": [
          "Follow the step explained above."
        ],
        "numberFeedback": {}
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "Use D = 1 − 0.46 to calculate D.",
        "answer": 0.54,
        "why": "1 − 0.46 = 0.54.",
        "hints": [
          "Follow the step explained above."
        ],
        "numberFeedback": {}
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Community P has D = 0.74 and Q has D = 0.13. What does this show?",
        "options": [
          [
            "P is more diverse than Q",
            ""
          ],
          [
            "Q is more diverse than P",
            "A higher index means more diversity."
          ],
          [
            "They are equally diverse",
            "The indices are different, so the diversity is different."
          ]
        ],
        "answer": 0,
        "why": "A higher index of diversity means a more diverse community.",
        "hints": [
          "Which community has the bigger d?"
        ]
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "A beetle sample has counts of 7, 5, 3 and 1. Use D = 1 − Σ(⟦n|N⟧)². Give D to 3 significant figures.",
        "answer": 0.672,
        "why": "N = 16. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦49 + 25 + 9 + 1|256⟧ = 0.672 (3 significant figures).",
        "hints": [
          "Find the total number, then each species’ squared proportion."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A sample has counts of 9, 6, 3 and 2. Use D = 1 − Σ(⟦n|N⟧)². Give D to 3 significant figures.",
        "answer": 0.675,
        "why": "N = 20. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦81 + 36 + 9 + 4|400⟧ = 0.675 (3 significant figures).",
        "hints": [
          "Find the total number, then each species’ squared proportion."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Which comparison concerns habitat biodiversity?",
        "options": [
          [
            "The range of woodland, streams and meadows in an area.",
            ""
          ],
          [
            "The relative abundance of species in one meadow.",
            "Relative abundances describe species evenness within a habitat."
          ],
          [
            "The different alleles within one sheep breed.",
            "Allele variation concerns genetic biodiversity within a species."
          ],
          [
            "The number of plant species recorded in one quadrat.",
            "A count of species measures richness, rather than the variety of habitats."
          ]
        ],
        "answer": 0,
        "why": "The comparison concerns different habitats, rather than species or alleles.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Two samples each contain four species. What further information is needed to compare their evenness?",
        "options": [
          [
            "The number of individuals of each species.",
            ""
          ],
          [
            "Only the total area of each habitat.",
            "Area alone does not show how individuals are distributed among species."
          ],
          [
            "Only the names of the four species.",
            "Names identify the species but do not give their relative abundance."
          ],
          [
            "Only the time taken to identify one specimen.",
            "Identification time alone does not provide abundance data."
          ]
        ],
        "answer": 0,
        "why": "Evenness depends on the relative abundances of the species.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      }
    ],
    "tasks": [
      {
        "kind": "number",
        "guided": true,
        "prompt": "For counts 4 and 2, calculate the sum of (n/N)² to 3 significant figures.",
        "answer": 0.556,
        "hints": [
          "Find the total before calculating proportions."
        ],
        "why": "N = 6. The sum is ⟦16 + 4|36⟧ = 0.556 (3 significant figures)."
      },
      {
        "kind": "number",
        "prompt": "A sample has counts of 8, 4 and 3. Use D = 1 − Σ(⟦n|N⟧)². Give D to 2 decimal places.",
        "answer": 0.6,
        "hints": [
          "Find the total number, then each species’ squared proportion."
        ],
        "why": "N = 15. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦64 + 16 + 9|225⟧ = 0.60 (2 decimal places)."
      }
    ],
    "catchup": "a4-biodiv",
    "specification": "OCR H420 4.2.1(a,c,d)",
    "schemaVersion": 1
  },
  "tasks": {
    "diversity-read": {
      "route": "challenge",
      "title": "Distinguish the measures",
      "intro": "<p>Researchers counted the plants in ten random quadrats in each of two fields. The counts are <strong>simulated</strong>.</p><div class=\"diversity-sample-data\" role=\"region\" aria-label=\"Community sample counts\" tabindex=\"0\"><table><caption>Plants counted in the sampled quadrats</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Field A</th><th scope=\"col\">Field B</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>9</td><td>18</td></tr><tr><th scope=\"row\">2</th><td>7</td><td>2</td></tr><tr><th scope=\"row\">3</th><td>5</td><td>2</td></tr><tr><th scope=\"row\">4</th><td>3</td><td>2</td></tr></tbody></table></div>",
      "kind": "choice",
      "prompt": "How does observed species richness compare between the samples?",
      "choices": [
        [
          "same",
          "It is the same"
        ],
        [
          "a",
          "It is higher in A"
        ],
        [
          "b",
          "It is higher in B"
        ]
      ],
      "answer": "same",
      "hints": [
        "Count species with at least one observed individual, rather than adding all the individuals."
      ],
      "correct": "Both samples contain four observed species. This does not mean their abundance distributions or indices are the same.",
      "retry": "Species richness counts different species present, not the total plants or the abundance of the most common species.",
      "model": "Observed species richness is four in each sample. The same richness can accompany different distributions of individuals.",
      "next": "diversity-calc-a",
      "teaching": "<p>Species richness counts the species recorded, not the individuals. Evenness concerns their relative abundances.</p>"
    },
    "diversity-calc-a": {
      "route": "challenge",
      "title": "Calculate the index for A",
      "intro": "<p>Researchers counted the plants in ten random quadrats in each of two fields. The counts are <strong>simulated</strong>.</p><div class=\"diversity-sample-data\" role=\"region\" aria-label=\"Community sample counts\" tabindex=\"0\"><table><caption>Plants counted in the sampled quadrats</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Field A</th><th scope=\"col\">Field B</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>9</td><td>18</td></tr><tr><th scope=\"row\">2</th><td>7</td><td>2</td></tr><tr><th scope=\"row\">3</th><td>5</td><td>2</td></tr><tr><th scope=\"row\">4</th><td>3</td><td>2</td></tr></tbody></table></div>",
      "kind": "number",
      "prompt": "Calculate D for field A using D = 1 − Σ(⟦n|N⟧)². Give 2 decimal places.",
      "answer": 0.72,
      "tolerance": 0.005,
      "unitLabel": "",
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "N = 24. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦81 + 49 + 25 + 9|576⟧ = 0.72 (2 decimal places).",
      "retry": "Square each species’ proportion before adding.",
      "model": "0.72.",
      "next": "diversity-calc-b",
      "teaching": "<p>Species richness counts species. D = 1 − Σ(⟦n|N⟧)² uses relative abundances; higher D means greater diversity. Interpret a sample within its method and uncertainty.</p>"
    },
    "diversity-calc-b": {
      "route": "challenge",
      "title": "Calculate the index for B",
      "intro": "<p>Researchers counted the plants in ten random quadrats in each of two fields. The counts are <strong>simulated</strong>.</p><div class=\"diversity-sample-data\" role=\"region\" aria-label=\"Community sample counts\" tabindex=\"0\"><table><caption>Plants counted in the sampled quadrats</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Field A</th><th scope=\"col\">Field B</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>9</td><td>18</td></tr><tr><th scope=\"row\">2</th><td>7</td><td>2</td></tr><tr><th scope=\"row\">3</th><td>5</td><td>2</td></tr><tr><th scope=\"row\">4</th><td>3</td><td>2</td></tr></tbody></table></div>",
      "kind": "number",
      "prompt": "Calculate D for field B using D = 1 − Σ(⟦n|N⟧)². Give 2 decimal places.",
      "answer": 0.42,
      "tolerance": 0.005,
      "unitLabel": "",
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "N = 24. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦324 + 4 + 4 + 4|576⟧ = 0.42 (2 decimal places).",
      "retry": "Square each species’ proportion before adding.",
      "model": "0.42.",
      "next": "diversity-explain",
      "teaching": "<p>Species richness counts species. D = 1 − Σ(⟦n|N⟧)² uses relative abundances; higher D means greater diversity. Interpret a sample within its method and uncertainty.</p>"
    },
    "diversity-explain": {
      "route": "challenge",
      "title": "Explain the difference",
      "intro": "<p>Researchers counted the plants in ten random quadrats in each of two fields. The counts are <strong>simulated</strong>.</p><div class=\"diversity-sample-data\" role=\"region\" aria-label=\"Community sample counts\" tabindex=\"0\"><table><caption>Plants counted in the sampled quadrats</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Field A</th><th scope=\"col\">Field B</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>9</td><td>18</td></tr><tr><th scope=\"row\">2</th><td>7</td><td>2</td></tr><tr><th scope=\"row\">3</th><td>5</td><td>2</td></tr><tr><th scope=\"row\">4</th><td>3</td><td>2</td></tr></tbody></table></div>",
      "kind": "written",
      "prompt": "Explain why the index of diversity is higher for field A even though species richness is the same. (2 marks)",
      "hints": [
        "How are the 24 plants spread among the species?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>The index takes into account the number of individuals of each species (as well as the number of species).</li><li>In B one species dominates (18 of 24), whereas in A individuals are spread more evenly among the species.</li></ul>",
      "model": "The index takes into account how many individuals there are of each species, not just the number of species. In B, species 1 makes up 18 of the 24 plants, while in A the plants are spread more evenly.",
      "next": "diversity-hedge",
      "teaching": "<p>An index uses abundance as well as richness. Dominance by one species makes a distribution less even.</p>"
    },
    "diversity-hedge": {
      "route": "challenge",
      "title": "Farming and biodiversity",
      "intro": "<p>A farmer removes the hedgerows between several small fields to make one large field for a single crop.</p>",
      "kind": "choice",
      "prompt": "Why does this reduce biodiversity?",
      "choices": [
        [
          "habitat",
          "It removes habitats and food sources, and a monoculture supports fewer species"
        ],
        [
          "yield",
          "It reduces crop yield"
        ],
        [
          "soil",
          "It makes the soil more fertile"
        ],
        [
          "pest",
          "It increases the number of pest species, which increases diversity"
        ]
      ],
      "answer": "habitat",
      "hints": [
        "What lives in hedgerows?"
      ],
      "correct": "Hedgerows provide habitats and food for many species; replacing them with one crop leaves fewer niches.",
      "retry": "Think about habitats.",
      "model": "Fewer habitats and a monoculture support fewer species.",
      "next": "diversity-sample",
      "teaching": "<p>Hedgerows provide habitat and food for different organisms. Habitat simplification can remove resources without eliminating every species.</p>"
    },
    "diversity-sample": {
      "route": "challenge",
      "title": "Test the claim",
      "intro": "<p>Researchers counted the plants in ten random quadrats in each of two fields. The counts are <strong>simulated</strong>.</p><div class=\"diversity-sample-data\" role=\"region\" aria-label=\"Community sample counts\" tabindex=\"0\"><table><caption>Plants counted in the sampled quadrats</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Field A</th><th scope=\"col\">Field B</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>9</td><td>18</td></tr><tr><th scope=\"row\">2</th><td>7</td><td>2</td></tr><tr><th scope=\"row\">3</th><td>5</td><td>2</td></tr><tr><th scope=\"row\">4</th><td>3</td><td>2</td></tr></tbody></table></div><p>A has an unsprayed field margin; B is cropped to its boundary. The fields were not randomly assigned to these regimes and other conditions were not fully matched.</p>",
      "kind": "written",
      "prompt": "A student concludes that margins caused higher biodiversity throughout field A. Evaluate the evidence and propose one improvement that addresses a specific limitation.",
      "hints": [
        "Separate what the sample shows from the whole-field and causal claims. What was independently assigned or repeated?"
      ],
      "criteria": "Use the sample comparison; explain a sampling or causal limitation; give a linked improvement rather than a stock criticism.",
      "model": "The sampled annual plants have a higher index in A, but that does not establish higher diversity of all organisms throughout the field. Random quadrats reduce placement bias, yet rare species or unsampled areas may be missed. One field per regime gives no independent replication of the management comparison, and unmeasured soil or previous land use could contribute. Randomly allocate margins across replicated independent plots, with appropriate controls and comparable surveys. Additional quadrats within these same two fields alone would not create independent treatment replication.",
      "next": "diversity-yield",
      "teaching": "<p>Random sampling reduces placement bias. A causal test also needs suitable comparison groups and independent replication of the treatment.</p>"
    },
    "diversity-yield": {
      "route": "challenge",
      "title": "Cost of a margin",
      "intro": "<p>In a different, simulated trial, twelve plots were randomly allocated to crop only or crop with an unsprayed margin, six plots each, for one season.</p><p id=\"diversity-scroll-help\" class=\"diversity-note\">Scroll the table sideways if needed; focus it to use the arrow keys.</p><div class=\"diversity-data\" role=\"region\" aria-label=\"Margin trial results\" aria-describedby=\"diversity-scroll-help\" tabindex=\"0\"><table><caption>Mean results after one season</caption><thead><tr><th scope=\"col\">Treatment</th><th scope=\"col\">Crop yield / tonnes per whole-plot hectare</th><th scope=\"col\">Observed plant species richness</th></tr></thead><tbody><tr><th scope=\"row\">Crop only</th><td>5.0</td><td>3</td></tr><tr><th scope=\"row\">With margin</th><td>4.6</td><td>6</td></tr></tbody></table></div><p>Yield is for the whole plot, including any margin.</p>",
      "kind": "number",
      "prompt": "Calculate the percentage reduction in mean crop yield with a margin.",
      "answer": 8,
      "tolerance": 0.01,
      "unitLabel": "%",
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "⟦5.0 − 4.6|5.0⟧ × 100% = 8%.",
      "retry": "Use the crop-only yield as the denominator.",
      "model": "8%.",
      "next": "diversity-decision",
      "teaching": "<p>Percentage decrease compares the fall with the starting value. For example, a fall from 8 to 6 is ⟦8 − 6|8⟧ × 100% = 25%.</p>"
    },
    "diversity-decision": {
      "route": "challenge",
      "title": "Balance the outcomes",
      "intro": "<p>In a different, simulated trial, twelve plots were randomly allocated to crop only or crop with an unsprayed margin, six plots each, for one season.</p><p id=\"diversity-scroll-help\" class=\"diversity-note\">Scroll the table sideways if needed; focus it to use the arrow keys.</p><div class=\"diversity-data\" role=\"region\" aria-label=\"Margin trial results\" aria-describedby=\"diversity-scroll-help\" tabindex=\"0\"><table><caption>Mean results after one season</caption><thead><tr><th scope=\"col\">Treatment</th><th scope=\"col\">Crop yield / tonnes per whole-plot hectare</th><th scope=\"col\">Observed plant species richness</th></tr></thead><tbody><tr><th scope=\"row\">Crop only</th><td>5.0</td><td>3</td></tr><tr><th scope=\"row\">With margin</th><td>4.6</td><td>6</td></tr></tbody></table></div><p>Yield is for the whole plot, including any margin.</p>",
      "kind": "written",
      "prompt": "Calculate the percentage reduction in mean crop yield with a margin. Recommend a cautious next management step, weighing conservation against production and identifying evidence still needed.",
      "hints": [
        "Use crop-only yield as the percentage denominator. Distinguish richness, an index, crop yield and profit."
      ],
      "criteria": "Calculate the yield change; weigh the observed richness benefit against production; make a conditional decision and identify a relevant uncertainty.",
      "model": "The reduction is ⟦5.0 − 4.6|5.0⟧ × 100% = 8%. Margins have higher observed plant richness but lower crop yield per whole-plot hectare. A limited trial with monitoring could be justified if its conservation benefit and cost are acceptable. The means do not show variability or establish statistical significance. Abundance data would allow an index comparison; costs and prices are needed for profit, and more seasons and other organisms would test wider conservation benefits. Other decisions justified with these trade-offs are defensible.",
      "next": "diversity-calculate",
      "teaching": "<p>Compare conservation outcomes and production costs. A percentage fall uses the starting value; variability and replication affect what conclusions a comparison supports.</p>"
    },
    "diversity-calculate": {
      "route": "challenge",
      "title": "Calculate and interpret",
      "intro": "<p>Researchers counted the plants in ten random quadrats in each of two fields. The counts are <strong>simulated</strong>.</p><div class=\"diversity-sample-data\" role=\"region\" aria-label=\"Community sample counts\" tabindex=\"0\"><table><caption>Plants counted in the sampled quadrats</caption><thead><tr><th scope=\"col\">Species</th><th scope=\"col\">Field A</th><th scope=\"col\">Field B</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>9</td><td>18</td></tr><tr><th scope=\"row\">2</th><td>7</td><td>2</td></tr><tr><th scope=\"row\">3</th><td>5</td><td>2</td></tr><tr><th scope=\"row\">4</th><td>3</td><td>2</td></tr></tbody></table></div>",
      "kind": "written",
      "prompt": "Use D = 1 − Σ(⟦n|N⟧)² to calculate both indices to 2 decimal places and explain their difference.",
      "hints": [
        "Find N, then each squared proportion."
      ],
      "criteria": "Show N, the squared proportions, their sum and each D; explain the comparison using evenness.",
      "model": "A: N = 24. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦81 + 49 + 25 + 9|576⟧ = 0.72 (2 decimal places). B: N = 24. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦324 + 4 + 4 + 4|576⟧ = 0.42 (2 decimal places). A has a more even distribution despite equal richness.",
      "next": "source-0",
      "teaching": "<p>Species richness counts species. D = 1 − Σ(⟦n|N⟧)² uses relative abundances; higher D means greater diversity. Interpret a sample within its method and uncertainty.</p>"
    },
    "source-0": {
      "route": "challenge",
      "title": "Apply the lesson 1",
      "intro": "",
      "prompt": "For counts 4 and 2, calculate the sum of (n/N)² to 3 significant figures.",
      "kind": "number",
      "answer": 0.556,
      "tolerance": 0.005,
      "unitLabel": "",
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "N = 6. The sum is ⟦16 + 4|36⟧ = 0.556 (3 significant figures).",
      "retry": "Use the given context to review your reasoning.",
      "model": "N = 6. The sum is ⟦16 + 4|36⟧ = 0.556 (3 significant figures).",
      "teaching": "<p>Biodiversity can be considered at habitat, species and genetic levels. Species diversity includes richness and evenness. OCR supplies D = 1 − Σ(n/N)² when needed; interpret the result as a sample index, not a percentage.</p>",
      "next": "source-1"
    },
    "source-1": {
      "route": "challenge",
      "title": "Apply the lesson 2",
      "intro": "",
      "prompt": "A sample has counts of 8, 4 and 3. Use D = 1 − Σ(⟦n|N⟧)². Give D to 2 decimal places.",
      "kind": "number",
      "answer": 0.6,
      "tolerance": 0.005,
      "unitLabel": "",
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "N = 15. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦64 + 16 + 9|225⟧ = 0.60 (2 decimal places).",
      "retry": "Use the given context to review your reasoning.",
      "model": "N = 15. D = 1 − Σ(⟦n|N⟧)² = 1 − ⟦64 + 16 + 9|225⟧ = 0.60 (2 decimal places).",
      "teaching": "<p>Biodiversity can be considered at habitat, species and genetic levels. Species diversity includes richness and evenness. OCR supplies D = 1 − Σ(n/N)² when needed; interpret the result as a sample index, not a percentage.</p>",
      "next": "ocr-application-0"
    },
    "ocr-application-0": {
      "route": "challenge",
      "title": "Use the evidence 1",
      "intro": "",
      "prompt": "Two samples have equal species richness, but one is dominated by a single species. Explain why richness alone misses a difference.",
      "kind": "written",
      "hints": [
        "Link the evidence to a biological explanation."
      ],
      "teaching": "<p>Separate how many species occur from how the individuals are distributed.</p>",
      "criteria": "<ul><li>Richness counts species without using relative abundances.</li><li>The dominated sample is less even, so the samples can differ in diversity despite equal richness.</li></ul>",
      "model": "<ul><li><strong>Richness counts species without using relative abundances.</strong></li><li><strong>The dominated sample is less even, so the samples can differ in diversity despite equal richness.</strong></li></ul>",
      "next": null
    }
  },
  "challengeIds": [
    "diversity-read",
    "diversity-calc-a",
    "diversity-calc-b",
    "diversity-explain",
    "diversity-hedge",
    "diversity-sample",
    "diversity-yield",
    "diversity-decision",
    "diversity-calculate",
    "source-0",
    "source-1",
    "ocr-application-0"
  ],
  "takeHome": [
    "Biodiversity can be considered at habitat, species and genetic levels.",
    "Species diversity includes richness and evenness.",
    "OCR supplies D = 1 − Σ(n/N)² when needed; interpret the result as a sample index, not a percentage."
  ],
  "notes": [
    "Habitat biodiversity concerns the variety of habitats, such as sand dunes, woodland, meadows and streams. Species biodiversity includes richness and evenness. Genetic biodiversity concerns variation in alleles within a species, including differences among breeds.",
    "Species richness counts the different species present. Species evenness describes how evenly individuals are distributed among those species. Compare counts collected with comparable methods and sampling effort."
  ],
  "source": [
    "a4",
    "biodiv"
  ]
};
window.ALevelTeachingFamilies={[window.OcrBiodiversityCopy.family.id]:window.OcrBiodiversityCopy.family};window.ALevelExamSkillsConfig={storageKey:"narajos.ocr.module4.biodiversity.learn.v1"};
