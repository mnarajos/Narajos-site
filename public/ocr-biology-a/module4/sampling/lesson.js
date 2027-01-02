window.OcrBiodiversityCopy={
  "id": "sampling",
  "slug": "sampling",
  "title": "Sampling biodiversity",
  "family": {
    "id": "a7fieldwork",
    "title": "Sampling biodiversity",
    "topics": [
      "a7"
    ],
    "papers": [],
    "principle": "Random coordinates reduce selection bias; systematic transects can investigate gradients. Use appropriate methods for the different organisms present.",
    "keyFigure": 0,
    "stepFigures": [
      null,
      0,
      1,
      null,
      null,
      null
    ],
    "stepPhotos": {
      "2": "rocky-shore"
    },
    "stepHeadings": [
      "",
      "Random sampling",
      "Transects",
      "Density and population size",
      "Put it together",
      "Try another",
      "Random and opportunistic samples",
      "Stratified and systematic designs",
      "Matching methods to organisms",
      "Coverage and care",
      "Comparable field methods"
    ],
    "model": [
      "",
      "To avoid bias, place quadrats at random coordinates in the habitat, for example from a random number generator on a grid.",
      "Where conditions change across a habitat, such as from a path into a wood, place quadrats at regular intervals along a line: a transect.",
      "Find the mean number per quadrat, divide by the quadrat area to get the density (per m²), then multiply by the area of the habitat.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
      "Random sampling gives each possible sampling location an equal chance of selection, reducing placement bias. Opportunistic sampling uses conveniently available organisms or sites, so accessible areas may be over-represented. Neither method guarantees that all organisms are found.",
      "Stratified sampling divides an area into meaningful groups, such as woodland and meadow, then samples each group. Proportional allocation can reflect their relative areas. Systematic sampling follows a pattern, such as quadrats every two metres along a transect, and can reveal a gradient.",
      "Quadrats sample plants and other relatively stationary organisms. Sweep nets collect small organisms from vegetation. Pitfall traps sample ground-active invertebrates; catch depends on activity as well as abundance. Pooters collect small invertebrates by suction, with a filter protecting the operator.",
      "Use methods suited to different groups, comparable effort, reliable identification and sufficient independent samples. Repeat across relevant locations and times. Avoid unnecessary harm, release animals promptly where appropriate and use safe fieldwork procedures. Real fieldwork and PAG3 must be completed under centre supervision.",
      "Use a stated number of sweep-net strokes along comparable routes. A pitfall-trap rim should be level with the soil; a raised cover can keep out rain while allowing entry. Inspect traps regularly. A pooter uses a filtered mouth tube to draw small invertebrates into a collecting container. Identify and release specimens appropriately. Use comparable sampling durations and follow centre safety and welfare procedures."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "number",
        "prompt": "A quadrat is 0.5 m by 0.5 m. What is its area in m²?",
        "answer": 0.25,
        "why": "0.5 × 0.5 = 0.25 m².",
        "hints": [
          "Area = length × width."
        ],
        "unit": "m²",
        "numberFeedback": {
          "1": "Multiply, don't add: 0.5 × 0.5.",
          "0.5": "Multiply both sides: 0.5 × 0.5."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why are quadrats placed at random coordinates?",
        "options": [
          [
            "To avoid bias, so the sample represents the habitat",
            ""
          ],
          [
            "To find the most plants",
            "Choosing places with most plants is biased."
          ],
          [
            "To save time",
            "The reason is a fair sample."
          ],
          [
            "To make sure the quadrats cover the whole habitat",
            "Random placement avoids bias. It does not make the quadrats cover the whole habitat."
          ]
        ],
        "answer": 0,
        "why": "Random placement avoids choosing places on purpose.",
        "hints": [
          "What would happen if you chose where to put them?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "When is a transect better than random quadrats?",
        "options": [
          [
            "When conditions change across the habitat",
            ""
          ],
          [
            "When the habitat is the same everywhere",
            "Then random sampling is better."
          ],
          [
            "When counting animals that move",
            "Moving animals need mark–release–recapture."
          ],
          [
            "When the species is rare",
            "Rarity does not decide this. A transect suits conditions that change along a line."
          ]
        ],
        "answer": 0,
        "why": "A transect shows how the distribution changes along a gradient.",
        "hints": [
          "Think about a gradient."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A 0.5 m² quadrat has a mean of 3 plants. What is the density per m²?",
        "answer": 6,
        "why": "⟦3|0.5⟧ = 6 plants per m².",
        "hints": [
          "Divide by the quadrat area."
        ],
        "unit": "plants",
        "numberFeedback": {
          "1.5": "Divide by the area, don't multiply: ⟦3|0.5⟧."
        }
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "In a 400 m² field, ten 0.25 m² quadrats contain a total of 20 daisies. Estimate the number of daisies in the field.",
        "answer": 3200,
        "why": "Mean = 2 per quadrat; density = ⟦2|0.25⟧ = 8 per m²; 8 × 400 = 3200.",
        "hints": [
          "First find the mean per quadrat."
        ],
        "numberFeedback": {
          "800": "That uses the mean per quadrat (2) × 400. Convert to per m² first: ⟦2|0.25⟧.",
          "8000": "Use the mean per quadrat (⟦20|10⟧ = 2), not the total."
        },
        "worked": [
          "Mean per quadrat = ⟦20|10⟧ = 2.",
          "Density = ⟦2|0.25 m²⟧ = 8 daisies per m².",
          "Population = 8 × 400 m² = 3200 daisies."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "In a 250 m² lawn, 0.5 m² quadrats have a mean of 4 clover plants. Estimate the population.",
        "answer": 2000,
        "why": "Density = ⟦4|0.5⟧ = 8 per m²; 8 × 250 = 2000.",
        "hints": [
          "Density first, then × area."
        ],
        "numberFeedback": {
          "1000": "Convert to per m² first: ⟦4|0.5⟧ = 8."
        }
      },
      {
        "kind": "choice",
        "prompt": "Which example is opportunistic sampling?",
        "options": [
          [
            "Recording insects beside the path because they are easy to reach.",
            ""
          ],
          [
            "Choosing quadrat positions using random coordinates.",
            "Random coordinates select locations without choosing them for convenience."
          ],
          [
            "Sampling at fixed intervals along a tape.",
            "Fixed intervals form a systematic design."
          ],
          [
            "Selecting random positions within each habitat zone.",
            "Sampling within defined zones is stratified; the locations within zones can still be random."
          ]
        ],
        "answer": 0,
        "why": "Convenient access determines the positions in this example.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Which design is stratified?",
        "options": [
          [
            "Sampling woodland and meadow separately, with random positions in each.",
            ""
          ],
          [
            "Placing every quadrat beside the nearest gate.",
            "The gate is a convenience criterion and can create placement bias."
          ],
          [
            "Using only a line of fixed intervals across one meadow.",
            "A single line of fixed intervals is systematic, rather than grouping habitat zones."
          ],
          [
            "Choosing the first visible plant of every species.",
            "Selecting visible individuals can miss inconspicuous organisms and is not a habitat-stratified design."
          ]
        ],
        "answer": 0,
        "why": "Defined habitat groups are sampled separately.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Which method samples ground-active invertebrates?",
        "options": [
          [
            "A pitfall trap.",
            ""
          ],
          [
            "A quadrat used only to count rooted plants.",
            "Counting rooted plants gives data on those plants rather than ground-active invertebrates."
          ],
          [
            "A sweep net moved through tall vegetation.",
            "Sweep nets target organisms in the vegetation they pass through."
          ],
          [
            "A pooter used only on organisms already collected.",
            "A pooter transfers selected small organisms; the stated use does not provide a ground-level trapping sample."
          ]
        ],
        "answer": 0,
        "why": "A pitfall trap intercepts animals moving at ground level.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Why can a plant-only survey underestimate habitat biodiversity?",
        "options": [
          [
            "It misses groups not sampled by the method.",
            ""
          ],
          [
            "It proves every unsampled animal is absent.",
            "Not detecting a group with an unsuitable method is not evidence of its absence."
          ],
          [
            "It guarantees the number of animal species is zero.",
            "A plant survey does not establish an animal-species count."
          ],
          [
            "It measures every allele in the plant population.",
            "A plant count does not measure all genetic variation within the population."
          ]
        ],
        "answer": 0,
        "why": "A method only gives evidence about organisms it can sample.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "One group runs pitfall traps for 24 hours and another for 2 hours. Why is a direct comparison of their total catches difficult?",
        "options": [
          [
            "Different durations give different opportunities to catch animals.",
            ""
          ],
          [
            "A longer duration measures richness rather than abundance.",
            "Richness counts species; either duration can produce abundance counts or a species list. The problem is unequal effort."
          ],
          [
            "A shorter duration must produce a more representative sample.",
            "A shorter duration does not guarantee that a sample represents the population."
          ],
          [
            "Duration is unrelated to the amount of sampling effort.",
            "Duration is part of sampling effort and can affect catch size."
          ]
        ],
        "answer": 0,
        "why": "Trapping duration affects capture opportunities as well as the number of animals present. Standardise effort when comparing catches.",
        "hints": [
          "Use the relationship in the explanation."
        ]
      }
    ],
    "tasks": [
      {
        "kind": "number",
        "guided": true,
        "prompt": "A 0.5 m² quadrat contains a mean of 3 plants. Calculate the estimated density in plants per m².",
        "answer": 6,
        "unit": "plants per m²",
        "hints": [
          "Divide the mean count by the area of one quadrat."
        ],
        "why": "⟦3|0.5⟧ = 6 plants per m²."
      },
      {
        "kind": "number",
        "prompt": "In a 400 m² field, randomly placed 0.5 m² quadrats contain a mean of 3 plants. Estimate the population size.",
        "answer": 2400,
        "unit": "plants",
        "hints": [
          "Calculate plants per m², then scale to 400 m²."
        ],
        "why": "⟦3|0.5⟧ = 6 plants per m²; 6 × 400 = 2400 plants."
      },
      {
        "kind": "writing",
        "hints": [
          "Consider how coordinates are chosen and how patches affect a finite sample."
        ],
        "prompt": "The plants occur in patches. Suggest how to select quadrat positions and explain one limitation of the population estimate.",
        "points": [
          "Use random coordinates generated along two axes covering the whole field and place a quadrat at each position.",
          "Random selection reduces the investigator's selection bias.",
          "A finite sample can contain too many or too few patches by chance, so the estimate is uncertain; more independent quadrats can reduce sampling error."
        ]
      }
    ],
    "catchup": "a7-fieldwork",
    "specification": "OCR H420 4.2.1(b)",
    "schemaVersion": 1,
    "links": [
      {
        "text": "Field sampling model",
        "href": "/ocr-biology-a/module4/sampling/model/"
      },
      {
        "text": "Independent practice: transect evidence",
        "href": "/ocr-biology-a/module4/sampling/practice/"
      }
    ]
  },
  "tasks": {
    "fw-random": {
      "route": "challenge",
      "title": "Placing the quadrats",
      "intro": "<p>Simulated fieldwork evidence.</p><p>Students estimated the number of daisies on a school field 80 m long and 50 m wide. They used a 0.25 m² quadrat and counted the daisies in each quadrat.</p>",
      "prompt": "How should the students decide where to place each quadrat?",
      "kind": "choice",
      "choices": [
        [
          "random",
          "Lay two tapes as axes and use a random number generator to give coordinates"
        ],
        [
          "throw",
          "Throw the quadrat over their shoulder"
        ],
        [
          "daisies",
          "Place it where there are most daisies"
        ],
        [
          "regular",
          "Place it every 2 m along one edge of the field"
        ]
      ],
      "answer": "random",
      "hints": [
        "Which method avoids choosing positions themselves?"
      ],
      "correct": "Random coordinates from a random number generator avoid selection bias. Throwing is not truly random and can be unsafe.",
      "retry": "Choosing where daisies are, or throwing, introduces bias.",
      "model": "Lay tapes as axes and use random numbers as coordinates.",
      "next": "fw-running",
      "teaching": "<p><b>Random sampling</b>: lay two tapes as axes, use a random number generator for coordinates and place the quadrat there. A stable <b>running mean</b> suggests further samples may change the estimate little. It does not show that the quadrats represent the whole site. Population estimate = mean number per quadrat × (area of habitat ÷ area of quadrat).</p><p>A <b>transect</b> is used where conditions change along a line: place quadrats at regular intervals (systematic sampling) and measure the abiotic factor at each. Abundance can be a count, percentage cover or frequency. A correlation between abundance and a factor does not prove that the factor causes the change.</p>"
    },
    "fw-running": {
      "route": "challenge",
      "title": "Enough quadrats?",
      "intro": "<p>Simulated fieldwork evidence.</p><p>Students estimated the number of daisies on a school field 80 m long and 50 m wide. They used a 0.25 m² quadrat and counted the daisies in each quadrat.</p><p>The graph shows the running mean of daisies per quadrat as more quadrats were sampled.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:28rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"transect-running-mean-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"transect-running-mean-fig-t\">Running mean number of daisies per quadrat as more quadrats are sampled. The mean starts at 5.0 for one quadrat, falls to 3.0 at three quadrats, then stays between 3.1 and 3.3 from five quadrats to twelve.</title><path d=\"M75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M109.83333333333333 14V182\" stroke=\"#e3e7e6\"/><path d=\"M144.66666666666666 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M214.33333333333331 14V182\" stroke=\"#e3e7e6\"/><path d=\"M249.16666666666669 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M75 182H284\" stroke=\"#e3e7e6\"/><path d=\"M75 154H284\" stroke=\"#e3e7e6\"/><path d=\"M75 126H284\" stroke=\"#e3e7e6\"/><path d=\"M75 98H284\" stroke=\"#e3e7e6\"/><path d=\"M75 70H284\" stroke=\"#e3e7e6\"/><path d=\"M75 42H284\" stroke=\"#e3e7e6\"/><path d=\"M75 14H284\" stroke=\"#e3e7e6\"/><text x=\"75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"109.83333333333333\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">2</text><text x=\"144.66666666666666\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">4</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">6</text><text x=\"214.33333333333331\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">8</text><text x=\"249.16666666666669\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">12</text><text x=\"69\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"69\" y=\"158\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">1</text><text x=\"69\" y=\"130\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2</text><text x=\"69\" y=\"102\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">3</text><text x=\"69\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">4</text><text x=\"69\" y=\"46\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">5</text><text x=\"69\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">6</text><path d=\"M75 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Number of quadrats sampled</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Running mean number of</text><text transform=\"translate(31 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">daisies per quadrat</text><path d=\"M92.4 42.0L127.3 98.0L162.1 92.4L196.9 89.6L214.3 95.2L231.8 92.4L249.2 92.4L284.0 92.4\" stroke=\"#3a78b0\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"92.4\" cy=\"42.0\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"127.3\" cy=\"98.0\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"162.1\" cy=\"92.4\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"196.9\" cy=\"89.6\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"214.3\" cy=\"95.2\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"231.8\" cy=\"92.4\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"249.2\" cy=\"92.4\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"284.0\" cy=\"92.4\" r=\"2.6\" fill=\"#3a78b0\"/></svg></div></figure>",
      "prompt": "From about how many quadrats has the running mean stabilised?",
      "kind": "choice",
      "choices": [
        [
          "nine",
          "About 9"
        ],
        [
          "three",
          "About 3"
        ],
        [
          "twelve",
          "Only after 12"
        ],
        [
          "never",
          "It never stabilises"
        ]
      ],
      "answer": "nine",
      "hints": [
        "From which point does the running mean stop changing by more than 0.1?"
      ],
      "correct": "From 9 quadrats the running mean stays at 3.2, so it has stabilised.",
      "retry": "Look for where the running mean stops changing.",
      "model": "About 9 quadrats.",
      "next": "fw-estimate",
      "teaching": "<p><b>Random sampling</b>: lay two tapes as axes, use a random number generator for coordinates and place the quadrat there. A stable <b>running mean</b> suggests further samples may change the estimate little. It does not show that the quadrats represent the whole site. Population estimate = mean number per quadrat × (area of habitat ÷ area of quadrat).</p><p>A <b>transect</b> is used where conditions change along a line: place quadrats at regular intervals (systematic sampling) and measure the abiotic factor at each. Abundance can be a count, percentage cover or frequency. A correlation between abundance and a factor does not prove that the factor causes the change.</p>"
    },
    "fw-estimate": {
      "route": "challenge",
      "title": "Estimate the population",
      "intro": "<p>Simulated fieldwork evidence.</p><p>Students estimated the number of daisies on a school field 80 m long and 50 m wide. They used a 0.25 m² quadrat and counted the daisies in each quadrat.</p><p>The mean number of daisies per quadrat was 3.2.</p>",
      "prompt": "Estimate the number of daisies on the field.",
      "kind": "number",
      "answer": 51200,
      "tolerance": 0.5,
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "80 × 50 = 4000 m²; ⟦4000|0.25⟧ = 16 000 quadrat areas; 3.2 × 16 000 = 51 200 daisies.",
      "retry": "Find the field area, divide by the quadrat area, then multiply by the mean per quadrat.",
      "model": "51 200 (3.2 × ⟦4000|0.25⟧).",
      "next": "fw-transect",
      "teaching": "<p><b>Random sampling</b>: lay two tapes as axes, use a random number generator for coordinates and place the quadrat there. A stable <b>running mean</b> suggests further samples may change the estimate little. It does not show that the quadrats represent the whole site. Population estimate = mean number per quadrat × (area of habitat ÷ area of quadrat).</p><p>A <b>transect</b> is used where conditions change along a line: place quadrats at regular intervals (systematic sampling) and measure the abiotic factor at each. Abundance can be a count, percentage cover or frequency. A correlation between abundance and a factor does not prove that the factor causes the change.</p>"
    },
    "fw-transect": {
      "route": "challenge",
      "title": "Choosing a method",
      "intro": "<p>Simulated fieldwork evidence.</p><p>On a rocky shore, different seaweeds grow at different heights between the low and high tide lines.</p>",
      "prompt": "Why use a transect to investigate how seaweed abundance changes with shore height?",
      "kind": "choice",
      "choices": [
        [
          "gradient",
          "Conditions change along a line from low to high tide, so quadrats are placed at regular intervals along it"
        ],
        [
          "quick",
          "A transect always needs fewer quadrats"
        ],
        [
          "bias",
          "A transect removes all bias"
        ],
        [
          "count",
          "Seaweeds cannot be counted in random quadrats"
        ]
      ],
      "answer": "gradient",
      "hints": [
        "What changes from the sea to the top of the shore?"
      ],
      "correct": "Time covered by the sea changes along the shore, so systematic sampling along a transect shows how abundance changes with it.",
      "retry": "Transects are used where a factor changes along a line.",
      "model": "Conditions change along a line, so quadrats are placed at intervals along it.",
      "next": "fw-abundance",
      "teaching": "<p><b>Random sampling</b>: lay two tapes as axes, use a random number generator for coordinates and place the quadrat there. A stable <b>running mean</b> suggests further samples may change the estimate little. It does not show that the quadrats represent the whole site. Population estimate = mean number per quadrat × (area of habitat ÷ area of quadrat).</p><p>A <b>transect</b> is used where conditions change along a line: place quadrats at regular intervals (systematic sampling) and measure the abiotic factor at each. Abundance can be a count, percentage cover or frequency. A correlation between abundance and a factor does not prove that the factor causes the change.</p>"
    },
    "fw-abundance": {
      "route": "challenge",
      "title": "Measuring abundance",
      "intro": "<p>Simulated fieldwork evidence.</p><p>A grass grows as a dense mat, so separate plants cannot be told apart.</p>",
      "prompt": "Which measure of abundance is most suitable?",
      "kind": "choice",
      "choices": [
        [
          "cover",
          "Percentage cover in each quadrat"
        ],
        [
          "count",
          "The number of grass plants in each quadrat"
        ],
        [
          "mrr",
          "Mark–release–recapture"
        ],
        [
          "height",
          "The height of the tallest grass"
        ]
      ],
      "answer": "cover",
      "hints": [
        "If you cannot count individuals, what can you estimate?"
      ],
      "correct": "Percentage cover estimates the proportion of the quadrat covered, without counting individuals.",
      "retry": "Counting needs separate individuals.",
      "model": "Percentage cover.",
      "next": "fw-cover",
      "teaching": "<p><b>Random sampling</b>: lay two tapes as axes, use a random number generator for coordinates and place the quadrat there. A stable <b>running mean</b> suggests further samples may change the estimate little. It does not show that the quadrats represent the whole site. Population estimate = mean number per quadrat × (area of habitat ÷ area of quadrat).</p><p>A <b>transect</b> is used where conditions change along a line: place quadrats at regular intervals (systematic sampling) and measure the abiotic factor at each. Abundance can be a count, percentage cover or frequency. A correlation between abundance and a factor does not prove that the factor causes the change.</p>"
    },
    "fw-cover": {
      "route": "challenge",
      "title": "Read the transect",
      "intro": "<p>On one <strong>simulated</strong> grassland transect, a quadrat is placed at each distance from a path. In each, researchers estimate the cover of one plant species, count people passing that position during the same hour and measure light at the same time. Other conditions are not measured.</p><div class=\"osm-table-wrap\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated transect observations\"><table><caption>Observations at four quadrats on one transect</caption><thead><tr><th scope=\"col\">m from path</th><th scope=\"col\">Cover / %</th><th scope=\"col\">People / h</th><th scope=\"col\">Light / klux</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>10</td><td>36</td><td>6</td></tr><tr><th scope=\"row\">4</th><td>22</td><td>22</td><td>7</td></tr><tr><th scope=\"row\">8</th><td>31</td><td>10</td><td>8</td></tr><tr><th scope=\"row\">12</th><td>43</td><td>4</td><td>10</td></tr></tbody></table></div><p>One transect cannot show the variation among independent sites. People passing is a count during one hour; it is not a direct measure of damage to plants.</p>",
      "prompt": "By how many percentage points is the cover higher at 12 m than at 0 m?",
      "unitLabel": "percentage points",
      "kind": "number",
      "answer": 33,
      "tolerance": 0,
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "43 − 10 = 33 percentage points.",
      "retry": "Subtract the cover at 0 m from the cover at 12 m.",
      "model": "33 percentage points.",
      "next": "fw-estimate-eval",
      "teaching": "<p><b>Random sampling</b>: lay two tapes as axes, use a random number generator for coordinates and place the quadrat there. A stable <b>running mean</b> suggests further samples may change the estimate little. It does not show that the quadrats represent the whole site. Population estimate = mean number per quadrat × (area of habitat ÷ area of quadrat).</p><p>A <b>transect</b> is used where conditions change along a line: place quadrats at regular intervals (systematic sampling) and measure the abiotic factor at each. Abundance can be a count, percentage cover or frequency. A correlation between abundance and a factor does not prove that the factor causes the change.</p>"
    },
    "fw-estimate-eval": {
      "route": "challenge",
      "title": "How good is the estimate?",
      "intro": "<p>Simulated fieldwork evidence.</p><p>Students estimated the number of daisies on a school field 80 m long and 50 m wide. They used a 0.25 m² quadrat and counted the daisies in each quadrat.</p><p>The graph shows the running mean of daisies per quadrat as more quadrats were sampled.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:28rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"transect-running-mean-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"transect-running-mean-fig-t\">Running mean number of daisies per quadrat as more quadrats are sampled. The mean starts at 5.0 for one quadrat, falls to 3.0 at three quadrats, then stays between 3.1 and 3.3 from five quadrats to twelve.</title><path d=\"M75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M109.83333333333333 14V182\" stroke=\"#e3e7e6\"/><path d=\"M144.66666666666666 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M214.33333333333331 14V182\" stroke=\"#e3e7e6\"/><path d=\"M249.16666666666669 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M75 182H284\" stroke=\"#e3e7e6\"/><path d=\"M75 154H284\" stroke=\"#e3e7e6\"/><path d=\"M75 126H284\" stroke=\"#e3e7e6\"/><path d=\"M75 98H284\" stroke=\"#e3e7e6\"/><path d=\"M75 70H284\" stroke=\"#e3e7e6\"/><path d=\"M75 42H284\" stroke=\"#e3e7e6\"/><path d=\"M75 14H284\" stroke=\"#e3e7e6\"/><text x=\"75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"109.83333333333333\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">2</text><text x=\"144.66666666666666\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">4</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">6</text><text x=\"214.33333333333331\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">8</text><text x=\"249.16666666666669\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">12</text><text x=\"69\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"69\" y=\"158\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">1</text><text x=\"69\" y=\"130\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2</text><text x=\"69\" y=\"102\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">3</text><text x=\"69\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">4</text><text x=\"69\" y=\"46\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">5</text><text x=\"69\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">6</text><path d=\"M75 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Number of quadrats sampled</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Running mean number of</text><text transform=\"translate(31 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">daisies per quadrat</text><path d=\"M92.4 42.0L127.3 98.0L162.1 92.4L196.9 89.6L214.3 95.2L231.8 92.4L249.2 92.4L284.0 92.4\" stroke=\"#3a78b0\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"92.4\" cy=\"42.0\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"127.3\" cy=\"98.0\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"162.1\" cy=\"92.4\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"196.9\" cy=\"89.6\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"214.3\" cy=\"95.2\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"231.8\" cy=\"92.4\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"249.2\" cy=\"92.4\" r=\"2.6\" fill=\"#3a78b0\"/><circle cx=\"284.0\" cy=\"92.4\" r=\"2.6\" fill=\"#3a78b0\"/></svg></div></figure><p>The students estimated 51 200 daisies.</p>",
      "prompt": "Evaluate this estimate. (3 marks)",
      "kind": "written",
      "hints": [
        "What supports it? What might make the quadrats unrepresentative of the whole field?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>For: random sampling reduces selection bias.</li><li>For: the running mean stabilised at 3.2 by about 9 quadrats.</li><li>Against: 12 quadrats cover only 3 m² of a 4000 m² field, so they may not represent it (e.g. daisies clumped, shaded or trampled areas).</li><li>Against: one occasion / counting errors, e.g. small or closed daisies missed.</li></ul><p>Any three, including at least one point for and one against.</p>",
      "model": "The quadrats were placed randomly and the running mean stabilised at 3.2 by about 9 quadrats, which supports the estimate. But 12 quadrats sample only 3 m² of a 4000 m² field, so if daisies are clumped or some areas are shaded or trampled, the sample may not represent the field. It is also from one occasion, and small daisies may be missed.",
      "next": "fw-evaluate",
      "teaching": "<p><b>Random sampling</b>: lay two tapes as axes, use a random number generator for coordinates and place the quadrat there. A stable <b>running mean</b> suggests further samples may change the estimate little. It does not show that the quadrats represent the whole site. Population estimate = mean number per quadrat × (area of habitat ÷ area of quadrat).</p><p>A <b>transect</b> is used where conditions change along a line: place quadrats at regular intervals (systematic sampling) and measure the abiotic factor at each. Abundance can be a count, percentage cover or frequency. A correlation between abundance and a factor does not prove that the factor causes the change.</p>"
    },
    "fw-evaluate": {
      "route": "challenge",
      "title": "Evaluate the claim",
      "intro": "<p>On one <strong>simulated</strong> grassland transect, a quadrat is placed at each distance from a path. In each, researchers estimate the cover of one plant species, count people passing that position during the same hour and measure light at the same time. Other conditions are not measured.</p><div class=\"osm-table-wrap\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated transect observations\"><table><caption>Observations at four quadrats on one transect</caption><thead><tr><th scope=\"col\">m from path</th><th scope=\"col\">Cover / %</th><th scope=\"col\">People / h</th><th scope=\"col\">Light / klux</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>10</td><td>36</td><td>6</td></tr><tr><th scope=\"row\">4</th><td>22</td><td>22</td><td>7</td></tr><tr><th scope=\"row\">8</th><td>31</td><td>10</td><td>8</td></tr><tr><th scope=\"row\">12</th><td>43</td><td>4</td><td>10</td></tr></tbody></table></div><p>One transect cannot show the variation among independent sites. People passing is a count during one hour; it is not a direct measure of damage to plants.</p><p>A student concludes: “Trampling by people causes the lower plant cover near the path.”</p>",
      "prompt": "Evaluate this conclusion. (4 marks)",
      "kind": "written",
      "hints": [
        "What pattern supports it? What else changes along the transect? How much data is there?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>For: cover is lowest where most people pass (10% at 36 per hour) and highest where fewest pass (43% at 4 per hour).</li><li>Against: light also increases with distance, so light (or other factors) could explain the pattern.</li><li>Against: a correlation does not show cause; people counted in one hour do not directly measure trampling.</li><li>Against: one transect with four quadrats; no repeats or other transects.</li></ul><p>Any four, including at least one point for and one against.</p>",
      "model": "Cover is lowest where most people pass (10% at 36 per hour) and highest where fewest pass (43% at 4 per hour), which fits trampling. But light also increases with distance, so it or other unmeasured factors could explain the pattern, and a correlation does not show cause. People counted in one hour do not directly measure trampling, and there is only one transect with four quadrats.",
      "next": "challenge-describe",
      "teaching": "<p><b>Random sampling</b>: lay two tapes as axes, use a random number generator for coordinates and place the quadrat there. A stable <b>running mean</b> suggests further samples may change the estimate little. It does not show that the quadrats represent the whole site. Population estimate = mean number per quadrat × (area of habitat ÷ area of quadrat).</p><p>A <b>transect</b> is used where conditions change along a line: place quadrats at regular intervals (systematic sampling) and measure the abiotic factor at each. Abundance can be a count, percentage cover or frequency. A correlation between abundance and a factor does not prove that the factor causes the change.</p>"
    },
    "challenge-describe": {
      "route": "challenge",
      "title": "Describe the evidence",
      "intro": "<p>On one <strong>simulated</strong> grassland transect, a quadrat is placed at each distance from a path. In each, researchers estimate the cover of one plant species, count people passing that position during the same hour and measure light at the same time. Other conditions are not measured.</p><div class=\"osm-table-wrap\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated transect observations\"><table><caption>Observations at four quadrats on one transect</caption><thead><tr><th scope=\"col\">m from path</th><th scope=\"col\">Cover / %</th><th scope=\"col\">People / h</th><th scope=\"col\">Light / klux</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>10</td><td>36</td><td>6</td></tr><tr><th scope=\"row\">4</th><td>22</td><td>22</td><td>7</td></tr><tr><th scope=\"row\">8</th><td>31</td><td>10</td><td>8</td></tr><tr><th scope=\"row\">12</th><td>43</td><td>4</td><td>10</td></tr></tbody></table></div><p>One transect cannot show the variation among independent sites. People passing is a count during one hour; it is not a direct measure of damage to plants.</p>",
      "prompt": "Calculate the difference in plant cover between 0 m and 12 m, in percentage points. Describe how cover and the two other measurements vary along the transect.",
      "kind": "written",
      "hints": [
        "Compare the first and last cover values. Check the direction of each measurement."
      ],
      "criteria": "Calculate 43 − 10 = 33 percentage points. Cover and light increase with distance; the recorded number of people decreases. Distinguish a percentage-point difference from a relative percentage increase.",
      "model": "Cover is 33 percentage points higher at 12 m than at 0 m (43 − 10). Cover and the recorded light intensity rise with distance, while the number of people recorded in the hour falls.",
      "next": "challenge-evaluate",
      "teaching": "<p>Percentage cover is the proportion of the quadrat area covered by the species. A change from 10% to 43% is 33 percentage points. A transect records change across a gradient.</p>"
    },
    "challenge-evaluate": {
      "route": "challenge",
      "title": "Evaluate the claim",
      "intro": "<p>On one <strong>simulated</strong> grassland transect, a quadrat is placed at each distance from a path. In each, researchers estimate the cover of one plant species, count people passing that position during the same hour and measure light at the same time. Other conditions are not measured.</p><div class=\"osm-table-wrap\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated transect observations\"><table><caption>Observations at four quadrats on one transect</caption><thead><tr><th scope=\"col\">m from path</th><th scope=\"col\">Cover / %</th><th scope=\"col\">People / h</th><th scope=\"col\">Light / klux</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>10</td><td>36</td><td>6</td></tr><tr><th scope=\"row\">4</th><td>22</td><td>22</td><td>7</td></tr><tr><th scope=\"row\">8</th><td>31</td><td>10</td><td>8</td></tr><tr><th scope=\"row\">12</th><td>43</td><td>4</td><td>10</td></tr></tbody></table></div><p>One transect cannot show the variation among independent sites. People passing is a count during one hour; it is not a direct measure of damage to plants.</p>",
      "prompt": "A student concludes that trampling caused the lower plant cover near the path. Evaluate this claim using the observations and two limitations.",
      "kind": "written",
      "hints": [
        "Which other variable changes along the transect? How many independent sites were sampled?"
      ],
      "criteria": "Use the observed pattern, then explain that light also changes and other factors may differ, the evidence comes from one transect with only four quadrats, and people passing during one hour does not directly establish trampling damage. A correlation alone does not prove causation.",
      "model": "The lower cover where more people were recorded is consistent with trampling contributing to the pattern. However, light also changes and unmeasured factors such as soil moisture may differ. Four quadrats on one transect do not show variation between sites; an hour’s count is not a direct measure of trampling damage. The association alone does not establish its cause.",
      "next": "challenge-design",
      "teaching": "<p>An association between two measurements does not establish that one caused the other. Other variables may change with distance, and nearby quadrats in one transect need not be independent replicates.</p>"
    },
    "challenge-design": {
      "route": "challenge",
      "title": "Test an explanation",
      "intro": "<p>On one <strong>simulated</strong> grassland transect, a quadrat is placed at each distance from a path. In each, researchers estimate the cover of one plant species, count people passing that position during the same hour and measure light at the same time. Other conditions are not measured.</p><div class=\"osm-table-wrap\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated transect observations\"><table><caption>Observations at four quadrats on one transect</caption><thead><tr><th scope=\"col\">m from path</th><th scope=\"col\">Cover / %</th><th scope=\"col\">People / h</th><th scope=\"col\">Light / klux</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>10</td><td>36</td><td>6</td></tr><tr><th scope=\"row\">4</th><td>22</td><td>22</td><td>7</td></tr><tr><th scope=\"row\">8</th><td>31</td><td>10</td><td>8</td></tr><tr><th scope=\"row\">12</th><td>43</td><td>4</td><td>10</td></tr></tbody></table></div><p>One transect cannot show the variation among independent sites. People passing is a count during one hour; it is not a direct measure of damage to plants.</p>",
      "prompt": "Design a follow-up that better tests whether trampling affects this species. Include sampling, a comparison and one remaining limitation.",
      "kind": "written",
      "hints": [
        "Consider comparable replicated areas, a way to vary access or trampling, and other factors to measure."
      ],
      "criteria": "Propose independently replicated comparable plots or transects, a justified comparison or controlled manipulation of trampling, measurement of cover and possible confounders such as light or soil moisture, and a limitation such as fencing changing another condition.",
      "model": "In several comparable locations, randomly allocate matched plots to restricted or normal foot access. Estimate plant cover before and after with the same quadrat method; record actual foot traffic, light and soil moisture. Compare the change across independent plots. Fencing could itself alter shade or animal access, so a suitable control and further replication are needed.",
      "next": "source-0",
      "teaching": "<p>Compare several independently replicated, comparable sites or plots. Record the proposed cause and other relevant conditions. A controlled manipulation can strengthen inference, but the control must account for other effects of the intervention.</p>"
    },
    "source-0": {
      "route": "challenge",
      "title": "Apply the lesson 1",
      "intro": "",
      "prompt": "A 0.5 m² quadrat contains a mean of 3 plants. Calculate the estimated density in plants per m².",
      "kind": "number",
      "answer": 6,
      "tolerance": 0.005,
      "unitLabel": "plants per m²",
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "⟦3|0.5⟧ = 6 plants per m².",
      "retry": "Use the given context to review your reasoning.",
      "model": "⟦3|0.5⟧ = 6 plants per m².",
      "teaching": "<p>Random coordinates reduce placement bias; patchiness can still make a finite sample uncertain. To estimate abundance, divide mean count by quadrat area, then multiply by habitat area. For example, 2 plants per 0.5 m² gives 4 plants per m².</p>",
      "next": "source-1"
    },
    "source-1": {
      "route": "challenge",
      "title": "Apply the lesson 2",
      "intro": "",
      "prompt": "In a 400 m² field, randomly placed 0.5 m² quadrats contain a mean of 3 plants. Estimate the population size.",
      "kind": "number",
      "answer": 2400,
      "tolerance": 0.005,
      "unitLabel": "plants",
      "hints": [
        "Identify the quantities required before choosing the calculation."
      ],
      "correct": "⟦3|0.5⟧ = 6 plants per m²; 6 × 400 = 2400 plants.",
      "retry": "Use the given context to review your reasoning.",
      "model": "⟦3|0.5⟧ = 6 plants per m²; 6 × 400 = 2400 plants.",
      "teaching": "<p>Random coordinates reduce placement bias; patchiness can still make a finite sample uncertain. To estimate abundance, divide mean count by quadrat area, then multiply by habitat area. For example, 2 plants per 0.5 m² gives 4 plants per m².</p>",
      "next": "source-2"
    },
    "source-2": {
      "route": "challenge",
      "title": "Apply the lesson 3",
      "intro": "",
      "prompt": "The plants occur in patches. Suggest how to select quadrat positions and explain one limitation of the population estimate.",
      "kind": "written",
      "unitLabel": "",
      "hints": [
        "Consider how coordinates are chosen and how patches affect a finite sample."
      ],
      "correct": "",
      "retry": "Use the given context to review your reasoning.",
      "criteria": "<ul><li>Use random coordinates generated along two axes covering the whole field and place a quadrat at each position.</li><li>Random selection reduces the investigator's selection bias.</li><li>A finite sample can contain too many or too few patches by chance, so the estimate is uncertain; more independent quadrats can reduce sampling error.</li></ul>",
      "model": "Use random coordinates generated along two axes covering the whole field and place a quadrat at each position. Random selection reduces the investigator's selection bias. A finite sample can contain too many or too few patches by chance, so the estimate is uncertain; more independent quadrats can reduce sampling error.",
      "teaching": "<p>Random coordinates reduce placement bias; patchiness can still make a finite sample uncertain. To estimate abundance, divide mean count by quadrat area, then multiply by habitat area. For example, 2 plants per 0.5 m² gives 4 plants per m².</p>",
      "next": "ocr-application-0"
    },
    "ocr-application-0": {
      "route": "challenge",
      "title": "Use the evidence 1",
      "intro": "",
      "prompt": "A reserve is 60% meadow and 40% woodland. Allocate 25 quadrats proportionally, and explain how to select their positions.",
      "kind": "written",
      "hints": [
        "Link the evidence to a biological explanation."
      ],
      "teaching": "<p>Stratify by habitat, allocate effort using relative area, then select locations within each habitat.</p>",
      "criteria": "<ul><li>Use 15 quadrats in meadow and 10 in woodland.</li><li>Select positions randomly within each stratum to reduce placement bias while representing both habitat types.</li></ul>",
      "model": "<ul><li><strong>Use 15 quadrats in meadow and 10 in woodland.</strong></li><li><strong>Select positions randomly within each stratum to reduce placement bias while representing both habitat types.</strong></li></ul>",
      "next": "ocr-application-1"
    },
    "ocr-application-1": {
      "route": "challenge",
      "title": "Use the evidence 2",
      "intro": "",
      "prompt": "A pitfall trap catches more beetles on a warm day. Explain why this need not show that beetle population size increased.",
      "kind": "written",
      "hints": [
        "Link the evidence to a biological explanation."
      ],
      "teaching": "<p>Distinguish the number caught from the number present. Consider how the method encounters organisms.</p>",
      "criteria": "<ul><li>Warm conditions may change movement and therefore the probability of falling into a trap.</li><li>Catch depends on activity and sampling conditions as well as abundance.</li></ul>",
      "model": "<ul><li><strong>Warm conditions may change movement and therefore the probability of falling into a trap.</strong></li><li><strong>Catch depends on activity and sampling conditions as well as abundance.</strong></li></ul>",
      "next": null
    }
  },
  "challengeIds": [
    "fw-random",
    "fw-running",
    "fw-estimate",
    "fw-transect",
    "fw-abundance",
    "fw-cover",
    "fw-estimate-eval",
    "fw-evaluate",
    "challenge-describe",
    "challenge-evaluate",
    "challenge-design",
    "source-0",
    "source-1",
    "source-2",
    "ocr-application-0",
    "ocr-application-1"
  ],
  "takeHome": [
    "Choose random, opportunistic, stratified or systematic sampling for a stated purpose.",
    "Match techniques to the range of organisms in the habitat.",
    "Samples can miss species; comparable effort and appropriate replication matter."
  ],
  "notes": [
    "Random sampling gives each possible sampling location an equal chance of selection, reducing placement bias. Opportunistic sampling uses conveniently available organisms or sites, so accessible areas may be over-represented. Neither method guarantees that all organisms are found.",
    "Stratified sampling divides an area into meaningful groups, such as woodland and meadow, then samples each group. Proportional allocation can reflect their relative areas. Systematic sampling follows a pattern, such as quadrats every two metres along a transect, and can reveal a gradient.",
    "Quadrats sample plants and other relatively stationary organisms. Sweep nets collect small organisms from vegetation. Pitfall traps sample ground-active invertebrates; catch depends on activity as well as abundance. Pooters collect small invertebrates by suction, with a filter protecting the operator.",
    "Use methods suited to different groups, comparable effort, reliable identification and sufficient independent samples. Repeat across relevant locations and times. Avoid unnecessary harm, release animals promptly where appropriate and use safe fieldwork procedures. Real fieldwork and PAG3 must be completed under centre supervision.",
    "Use a stated number of sweep-net strokes along comparable routes. A pitfall-trap rim should be level with the soil; a raised cover can keep out rain while allowing entry. Inspect traps regularly. A pooter uses a filtered mouth tube to draw small invertebrates into a collecting container. Identify and release specimens appropriately. Use comparable sampling durations and follow centre safety and welfare procedures."
  ],
  "source": [
    "a7",
    "fieldwork"
  ]
};
window.ALevelTeachingFamilies={[window.OcrBiodiversityCopy.family.id]:window.OcrBiodiversityCopy.family};window.ALevelExamSkillsConfig={storageKey:"narajos.ocr.module4.sampling.learn.v1"};
