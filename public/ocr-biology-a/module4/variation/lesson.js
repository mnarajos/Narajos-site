window.OcrClassificationCopy={
  "id": "variation",
  "slug": "variation",
  "title": "Variation within and between species",
  "source": [
    "a4",
    "sampling"
  ],
  "family": {
    "id": "ocr-variation",
    "title": "Variation within and between species",
    "topics": [
      "a4"
    ],
    "papers": [],
    "specification": "OCR H420 4.2.2(f)",
    "principle": "Intraspecific means within a species; interspecific means between species.",
    "model": [
      "Investigations of variation within a species involve random sampling and a large enough sample, to avoid bias and reduce the effect of chance.\n\nThe mean is the average value. The standard deviation (SD) measures the spread of values around the mean.\n\nFor normally distributed observations, about 95% lie within mean ± 2 SD. Calculate the requested range using the stated multiplier. SD measures spread of observations; these ranges are not confidence intervals and their overlap alone is not a significance test. Worked example: mean 18 mm and SD 1.5 mm gives 18 ± 3 mm, a range of 15–21 mm.\n\nThe standard deviation describes spread. It is not a statistical test.",
      "Intraspecific variation is variation within a species; interspecific variation is between species. Individuals of one species can differ in characteristics such as mass, height or leaf length without becoming different species.",
      "Continuous variation has a range of values with intermediates. Examples include leaf length in plants, body mass in animals and cell length in bacteria. Many such characteristics are influenced by multiple genes and the environment. A histogram can show the distribution of measurements.",
      "Discontinuous variation has distinct categories without intermediates. Genetic examples include ABO blood group in humans, a single-gene purple/white flower-colour trait in a plant line, and a pigment-producing/non-producing bacterial strain comparison. In such examples one or a few genes can have large effects.",
      "Mutation can create new alleles. Meiosis and random fertilisation create new combinations of existing alleles. Environmental factors, such as nutrition, light or temperature, can affect phenotype. A difference in appearance alone does not establish a genetic cause."
    ],
    "checks": [
      {
        "kind": "choice",
        "prompt": "What does standard deviation measure?",
        "options": [
          [
            "The spread of values",
            "Compare the option with the explanation."
          ],
          [
            "The most common value",
            "That is the mode."
          ],
          [
            "The difference between the largest and smallest value",
            "That is the range."
          ],
          [
            "The total of all the values",
            "That is the sum."
          ]
        ],
        "answer": 0,
        "why": "A larger SD means the values are more spread out.",
        "hints": [
          "Use the relationship explained above."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Two varieties of the same plant species have different mean heights. Which comparison is this?",
        "options": [
          [
            "Intraspecific variation.",
            ""
          ],
          [
            "Interspecific variation.",
            "The comparison does not involve different species."
          ],
          [
            "A comparison between domains.",
            "Varieties within one species are not separate domains."
          ],
          [
            "Evidence that variation requires different kingdoms.",
            "Variation can occur among individuals of the same species."
          ]
        ],
        "answer": 0,
        "why": "The organisms belong to the same species.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Which observation is an example of continuous variation?",
        "options": [
          [
            "A range of measured leaf lengths with intermediate values.",
            ""
          ],
          [
            "Four distinct ABO blood groups.",
            "ABO groups are discrete categories, not intermediate lengths or amounts."
          ],
          [
            "A flower-colour trait recorded as purple or white in a specified plant line.",
            "The stated scoring scheme has two separate categories."
          ],
          [
            "Two bacterial strains scored as pigment-producing or non-producing.",
            "The stated phenotype is scored into discrete categories."
          ]
        ],
        "answer": 0,
        "why": "Measured length can take intermediate values rather than forming separate categories.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Which display suits counts of organisms in separate phenotype categories?",
        "options": [
          [
            "A bar chart with separate bars for the categories.",
            ""
          ],
          [
            "A histogram that assumes a continuous measurement scale.",
            "A histogram represents intervals on a continuous numerical scale."
          ],
          [
            "A line that treats the categories as successive times.",
            "The categories are not a time sequence."
          ],
          [
            "A mean phenotype obtained by averaging category names.",
            "Names of categories cannot be averaged as numerical measurements."
          ]
        ],
        "answer": 0,
        "why": "A bar chart represents frequencies in discrete categories.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Genetically identical plants grow to different heights under different light conditions. What is supported?",
        "options": [
          [
            "Environment can affect phenotype.",
            ""
          ],
          [
            "Different heights prove that the plants are different species.",
            "Height alone does not establish a species boundary."
          ],
          [
            "Meiosis must have created new alleles in every plant.",
            "Meiosis reshuffles existing alleles and is not the stated cause of these differences."
          ],
          [
            "Light necessarily directed a suitable mutation in each plant.",
            "The observation does not establish a directed mutation."
          ]
        ],
        "answer": 0,
        "why": "The stated genetic similarity and different conditions support an environmental influence.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      }
    ],
    "stepFigures": [
      "OcrClassificationFigures:sampling/0",
      null,
      null,
      null,
      null
    ],
    "keyFigure": "OcrClassificationFigures:sampling/0",
    "links": [
      {
        "text": "Maths skill: standard deviation bars",
        "href": "/ocr-biology-a/module4/statistics/?from=module4/variation#practice-sdbar"
      }
    ],
    "stepHeadings": [
      "Variation within a species: sampling and standard deviation",
      "Within and between species",
      "Continuous variation",
      "Discontinuous variation",
      "Genes and environment"
    ],
    "tasks": [
      {
        "kind": "writing",
        "prompt": "Students compare mass in two animal species and also compare individuals within each species. Explain the two levels of variation and one reason for overlapping mass distributions.",
        "points": [
          "Between-species differences are interspecific; differences within each species are intraspecific.",
          "Genetic and environmental influences on mass can produce overlapping ranges, so mass alone may not identify the species."
        ],
        "hints": [
          "Link the evidence to the biological relationship."
        ]
      },
      {
        "kind": "writing",
        "prompt": "Two plant populations have different mean heights in the wild. Propose a comparison that helps separate genetic and environmental explanations, with a limitation.",
        "points": [
          "Grow random samples or their offspring under comparable controlled conditions and measure height.",
          "Persistent differences are consistent with genetic effects, but maternal effects or unmeasured conditions may remain; further evidence can strengthen the inference."
        ],
        "hints": [
          "Link the evidence to the biological relationship."
        ]
      }
    ]
  },
  "tasks": {
    "sa2-random": {
      "route": "challenge",
      "teaching": "<ul><li>A sampling method determines which individuals have a chance of being selected.</li><li>Consider how a researcher’s preferences might affect a sample.</li></ul>",
      "title": "Random sampling",
      "intro": "<p>A student wants to measure limpet shells on a shore.</p>",
      "prompt": "Why should the limpets be chosen at random?",
      "kind": "choice",
      "choices": [
        [
          "bias",
          "To avoid bias, such as choosing only large or easy-to-reach limpets"
        ],
        [
          "more",
          "To get more limpets"
        ],
        [
          "mean",
          "To make the mean bigger"
        ],
        [
          "sd",
          "To make the SD zero"
        ]
      ],
      "answer": "bias",
      "hints": [
        "What might the student do without a random method?"
      ],
      "correct": "Random sampling avoids bias, such as unconsciously choosing larger limpets.",
      "retry": "Random sampling is about avoiding bias, not size.",
      "model": "To avoid bias.",
      "next": "sa2-mean"
    },
    "sa2-mean": {
      "route": "challenge",
      "teaching": "<ul><li>The mean summarises a set of measurements using the total and the number of measurements.</li><li>For example, the mean of 2, 4 and 6 is 4.</li></ul>",
      "title": "Calculate the mean",
      "intro": "<p>Five limpets measure 30, 34, 31, 33 and 32 mm.</p>",
      "prompt": "Calculate the mean length.",
      "kind": "number",
      "answer": 32,
      "tolerance": 0,
      "unitLabel": "mm",
      "hints": [
        "Add them and divide by 5."
      ],
      "correct": "⟦160|5⟧ = 32 mm.",
      "retry": "Total ÷ number of limpets.",
      "model": "32 mm.",
      "next": "sa2-sd"
    },
    "sa2-sd": {
      "route": "challenge",
      "teaching": "<ul><li>Mean and standard deviation describe different aspects of a set of measurements.</li><li>Two sets can have the same mean while their individual measurements differ.</li></ul>",
      "title": "What does SD show?",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Shell lengths of limpets\"><table><caption>Simulated data from two shores</caption><thead><tr><th scope=\"col\">Shore</th><th scope=\"col\">Mean length / mm</th><th scope=\"col\">Standard deviation / mm</th><th scope=\"col\">Sample size</th></tr></thead><tbody><tr><th scope=\"row\">Sheltered</th><td>32</td><td>3</td><td>50</td></tr><tr><th scope=\"row\">Exposed</th><td>31</td><td>5</td><td>50</td></tr></tbody></table></div>",
      "prompt": "What does the larger SD on the exposed shore show?",
      "kind": "choice",
      "choices": [
        [
          "spread",
          "The lengths are more spread out around the mean"
        ],
        [
          "larger",
          "The limpets are larger"
        ],
        [
          "more",
          "More limpets were sampled"
        ],
        [
          "wrong",
          "The measurements were less accurate"
        ]
      ],
      "answer": "spread",
      "hints": [
        "SD measures spread."
      ],
      "correct": "A larger SD means lengths vary more around the mean.",
      "retry": "SD does not show size or sample number.",
      "model": "More spread around the mean.",
      "next": "sa2-range"
    },
    "sa2-range": {
      "route": "challenge",
      "teaching": "<ul><li>An upper limit is found by adding the stated amount of variation to the mean.</li><li>For example, a mean of 10 and an SD of 2 give an upper limit of 14 for mean plus two SD.</li></ul>",
      "title": "Using SD",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Shell lengths of limpets\"><table><caption>Simulated data from two shores</caption><thead><tr><th scope=\"col\">Shore</th><th scope=\"col\">Mean length / mm</th><th scope=\"col\">Standard deviation / mm</th><th scope=\"col\">Sample size</th></tr></thead><tbody><tr><th scope=\"row\">Sheltered</th><td>32</td><td>3</td><td>50</td></tr><tr><th scope=\"row\">Exposed</th><td>31</td><td>5</td><td>50</td></tr></tbody></table></div>",
      "prompt": "Assume the lengths are normally distributed, so about 95% of values lie within two SD of the mean. Calculate the upper limit of this range for the exposed shore.",
      "kind": "number",
      "answer": 41,
      "tolerance": 0,
      "unitLabel": "mm",
      "hints": [
        "Mean + (2 × SD)."
      ],
      "correct": "31 + (2 × 5) = 41 mm (range 21–41 mm).",
      "retry": "Add two SD to the mean.",
      "model": "41 mm.",
      "next": "sa2-overlap"
    },
    "sa2-overlap": {
      "route": "challenge",
      "teaching": "<ul><li>Standard deviation describes the spread of observations around a mean.</li><li>Interpret error bars using the statistic they represent; a suitable statistical test can assess a difference.</li></ul>",
      "title": "Do the ranges overlap?",
      "intro": "<p>The bar chart shows the mean shell length of limpets on two shores, with error bars of ±2 standard deviations.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 206\" role=\"img\" aria-labelledby=\"sa2-overlap-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"sa2-overlap-fig-t\">Bar chart of mean limpet shell length on two shores, with error bars of two standard deviations. Sheltered shore: mean 32 mm, error bar from 26 to 38 mm. Exposed shore: mean 31 mm, error bar from 21 to 41 mm.</title><path d=\"M58 150H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"154\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><path d=\"M58 134.88888888888889H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"138.88888888888889\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">5</text><path d=\"M58 119.77777777777777H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"123.77777777777777\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">10</text><path d=\"M58 104.66666666666667H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"108.66666666666667\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">15</text><path d=\"M58 89.55555555555556H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"93.55555555555556\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">20</text><path d=\"M58 74.44444444444444H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"78.44444444444444\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">25</text><path d=\"M58 59.33333333333334H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"63.33333333333334\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">30</text><path d=\"M58 44.222222222222214H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"48.222222222222214\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">35</text><path d=\"M58 29.111111111111114H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"33.111111111111114\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">40</text><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">45</text><rect x=\"86.5\" y=\"53.28888888888889\" width=\"56\" height=\"96.71111111111111\" fill=\"#9fc3e6\" stroke=\"#4d6f8f\"/><path d=\"M114.5 35.15555555555555V71.42222222222223M106.5 35.15555555555555H122.5M106.5 71.42222222222223H122.5\" stroke=\"#000\" stroke-width=\"1.3\"/><text x=\"114.5\" y=\"167\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Sheltered</text><rect x=\"199.5\" y=\"56.31111111111112\" width=\"56\" height=\"93.68888888888888\" fill=\"#9fc3e6\" stroke=\"#4d6f8f\"/><path d=\"M227.5 26.08888888888889V86.53333333333333M219.5 26.08888888888889H235.5M219.5 86.53333333333333H235.5\" stroke=\"#000\" stroke-width=\"1.3\"/><text x=\"227.5\" y=\"167\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Exposed</text><path d=\"M58 14V150H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Shore</text><text transform=\"translate(14 82) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Mean shell length / mm</text></svg></div><figcaption>Simulated data, 50 limpets per shore. Error bars show ±2 standard deviations.</figcaption></figure>",
      "prompt": "Compare the displayed mean ± 2 SD ranges and state what they do not establish on their own.",
      "kind": "written",
      "hints": [
        "Read the top and bottom of each error bar."
      ],
      "criteria": "<ul><li>Sheltered: 26–38 mm; exposed: 21–41 mm.</li><li>The ranges overlap.</li><li>SD ranges alone do not establish statistical significance of a mean difference.</li></ul>",
      "model": "The displayed ranges are 26–38 mm and 21–41 mm, so they overlap. They describe spread of observations; a suitable statistical analysis is needed to assess a difference between population means.",
      "next": "sa2-size"
    },
    "sa2-size": {
      "route": "challenge",
      "teaching": "<ul><li>Samples vary because the individuals selected vary.</li><li>Consider how the influence of an unusual measurement changes as more individuals are included.</li></ul>",
      "title": "Sample size",
      "intro": "<p>A second student measured only 5 limpets on each shore.</p>",
      "prompt": "Why is a sample of 50 better than 5?",
      "kind": "choice",
      "choices": [
        [
          "chance",
          "It reduces the effect of chance, so the mean is more likely to represent the population"
        ],
        [
          "bias",
          "It removes all bias"
        ],
        [
          "sd",
          "It always gives a smaller SD"
        ],
        [
          "same",
          "It makes no difference"
        ]
      ],
      "answer": "chance",
      "hints": [
        "Small samples are affected more by unusual individuals."
      ],
      "correct": "A larger sample reduces the effect of chance, so the mean is more representative.",
      "retry": "Sample size does not remove bias from a non-random method.",
      "model": "Reduces the effect of chance.",
      "next": "sa2-evaluate"
    },
    "sa2-evaluate": {
      "route": "challenge",
      "teaching": "<ul><li>A comparison can reveal a pattern without identifying its cause.</li><li>Consider variation in the data and other differences between the sites.</li></ul>",
      "title": "Evaluate the conclusion",
      "intro": "<p>The bar chart shows the mean shell length of limpets on two shores, with error bars of ±2 standard deviations.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 206\" role=\"img\" aria-labelledby=\"sa2-evaluate-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"sa2-evaluate-fig-t\">Bar chart of mean limpet shell length on two shores, with error bars of two standard deviations. Sheltered shore: mean 32 mm, error bar from 26 to 38 mm. Exposed shore: mean 31 mm, error bar from 21 to 41 mm.</title><path d=\"M58 150H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"154\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><path d=\"M58 134.88888888888889H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"138.88888888888889\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">5</text><path d=\"M58 119.77777777777777H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"123.77777777777777\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">10</text><path d=\"M58 104.66666666666667H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"108.66666666666667\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">15</text><path d=\"M58 89.55555555555556H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"93.55555555555556\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">20</text><path d=\"M58 74.44444444444444H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"78.44444444444444\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">25</text><path d=\"M58 59.33333333333334H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"63.33333333333334\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">30</text><path d=\"M58 44.222222222222214H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"48.222222222222214\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">35</text><path d=\"M58 29.111111111111114H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"33.111111111111114\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">40</text><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">45</text><rect x=\"86.5\" y=\"53.28888888888889\" width=\"56\" height=\"96.71111111111111\" fill=\"#9fc3e6\" stroke=\"#4d6f8f\"/><path d=\"M114.5 35.15555555555555V71.42222222222223M106.5 35.15555555555555H122.5M106.5 71.42222222222223H122.5\" stroke=\"#000\" stroke-width=\"1.3\"/><text x=\"114.5\" y=\"167\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Sheltered</text><rect x=\"199.5\" y=\"56.31111111111112\" width=\"56\" height=\"93.68888888888888\" fill=\"#9fc3e6\" stroke=\"#4d6f8f\"/><path d=\"M227.5 26.08888888888889V86.53333333333333M219.5 26.08888888888889H235.5M219.5 86.53333333333333H235.5\" stroke=\"#000\" stroke-width=\"1.3\"/><text x=\"227.5\" y=\"167\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Exposed</text><path d=\"M58 14V150H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Shore</text><text transform=\"translate(14 82) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Mean shell length / mm</text></svg></div><figcaption>Simulated data, 50 limpets per shore. Error bars show ±2 standard deviations.</figcaption></figure>",
      "prompt": "A student concludes: “Waves on the exposed shore cause limpets to grow smaller shells.” Evaluate this conclusion. (3 marks)",
      "kind": "written",
      "hints": [
        "What do the data show, and what can they not show?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>For: the mean is smaller on the exposed shore (31 compared with 32 mm), from a sample of 50 on each shore.</li><li>Against: the displayed SD ranges describe spread; they do not on their own establish statistical significance.</li><li>Against: only shore type was compared; other factors (age, food, predators) may differ, so waves are not shown to be the cause.</li></ul>",
      "model": "Exposed-shore limpets have a slightly smaller mean length (31 compared with 32 mm), from samples of 50. The displayed SD ranges overlap, but these summaries alone do not establish the significance of a mean difference. Only shore type was compared: age, food or predators might differ too. The data do not show that waves cause smaller shells.",
      "next": "ocr-apply-0"
    },
    "ocr-apply-0": {
      "route": "challenge",
      "title": "Apply the ideas 1",
      "intro": "",
      "prompt": "Students compare mass in two animal species and also compare individuals within each species. Explain the two levels of variation and one reason for overlapping mass distributions.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological relationship."
      ],
      "teaching": "<p>The level of comparison and the type of measurement are different distinctions. State which groups are being compared.</p>",
      "criteria": "<ul><li>Between-species differences are interspecific; differences within each species are intraspecific.</li><li>Genetic and environmental influences on mass can produce overlapping ranges, so mass alone may not identify the species.</li></ul>",
      "model": "<ul><li><strong>Between-species differences are interspecific; differences within each species are intraspecific.</strong></li><li><strong>Genetic and environmental influences on mass can produce overlapping ranges, so mass alone may not identify the species.</strong></li></ul>",
      "next": "ocr-apply-1"
    },
    "ocr-apply-1": {
      "route": "challenge",
      "title": "Apply the ideas 2",
      "intro": "",
      "prompt": "Two plant populations have different mean heights in the wild. Propose a comparison that helps separate genetic and environmental explanations, with a limitation.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological relationship."
      ],
      "teaching": "<p>Control environmental conditions while retaining a meaningful comparison of populations. One comparison does not isolate every possible influence.</p>",
      "criteria": "<ul><li>Grow random samples or their offspring under comparable controlled conditions and measure height.</li><li>Persistent differences are consistent with genetic effects, but maternal effects or unmeasured conditions may remain; further evidence can strengthen the inference.</li></ul>",
      "model": "<ul><li><strong>Grow random samples or their offspring under comparable controlled conditions and measure height.</strong></li><li><strong>Persistent differences are consistent with genetic effects, but maternal effects or unmeasured conditions may remain; further evidence can strengthen the inference.</strong></li></ul>",
      "next": null
    }
  },
  "challengeIds": [
    "sa2-random",
    "sa2-mean",
    "sa2-sd",
    "sa2-range",
    "sa2-overlap",
    "sa2-size",
    "sa2-evaluate",
    "ocr-apply-0",
    "ocr-apply-1"
  ],
  "takeHome": [
    "Intraspecific means within a species; interspecific means between species.",
    "Continuous variation has intermediate values; discontinuous variation has separate categories.",
    "Genes and environment affect phenotype; SD describes spread, not statistical significance."
  ],
  "figures": {
    "sampling": "<figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Spread around a mean</strong></div><div class=\"kc-visual-art\"><svg viewBox=\"0 0 320 255\" role=\"img\" aria-label=\"Two hypothetical sets of dots share the same mean on a common measurement axis. One set is more widely spread about that mean than the other. No numerical observations or significance test are represented.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;width:100%;min-width:0;height:auto;font:16px system-ui,sans-serif;fill:#233e4c\"><text x=\"160\" y=\"27\" text-anchor=\"middle\">Wider spread</text><path d=\"M30 95h260M30 182h260\" stroke=\"#344958\" stroke-width=\"2\"/><g fill=\"#32776d\"><circle cx=\"52\" cy=\"80\" r=\"6\"/><circle cx=\"104\" cy=\"80\" r=\"6\"/><circle cx=\"160\" cy=\"80\" r=\"6\"/><circle cx=\"216\" cy=\"80\" r=\"6\"/><circle cx=\"268\" cy=\"80\" r=\"6\"/><circle cx=\"118\" cy=\"167\" r=\"6\"/><circle cx=\"138\" cy=\"167\" r=\"6\"/><circle cx=\"160\" cy=\"167\" r=\"6\"/><circle cx=\"182\" cy=\"167\" r=\"6\"/><circle cx=\"202\" cy=\"167\" r=\"6\"/></g><path d=\"M160 52v62M160 141v51\" stroke=\"#a76125\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"160\" y=\"131\" text-anchor=\"middle\">Narrower spread</text><text x=\"160\" y=\"217\" text-anchor=\"middle\">Measurement (same scale)</text><text x=\"160\" y=\"242\" text-anchor=\"middle\">Dashed line: common mean</text></svg></div><figcaption>Compare the spread around the common mean. Standard deviation describes spread; overlap alone does not establish whether a difference is statistically significant. This is an illustrative model.</figcaption></figure>"
  }
};
window.ALevelTeachingFamilies={[window.OcrClassificationCopy.family.id]:window.OcrClassificationCopy.family};window.ALevelExamSkillsConfig={storageKey:"narajos.ocr.module4.variation.learn.v1"};
