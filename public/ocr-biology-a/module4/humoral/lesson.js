window.OcrModule4Lesson={
  "id": "humoral",
  "slug": "humoral",
  "title": "Antibodies and humoral immunity",
  "spec": "4.1.1(f,g,h,i)",
  "tasks": {
    "learn-clone": {
      "route": "learn",
      "title": "From B cell to antibodies",
      "intro": "<p>A B cell whose surface antibody binds antigen P is selected. With helper T-cell stimulation it divides by mitosis to form a clone. Cells in the clone can differentiate into plasma cells and memory cells.</p><p><strong>Worked example:</strong> plasma cells descended from this B cell secrete antibodies with binding sites complementary to P. Memory cells can contribute to a faster response if P is encountered again.</p><figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Clonal selection of a B cell</strong></div><div class=\"kc-visual-art kc-visual-art-compact\"><svg viewBox=\"0 0 300 385\" role=\"img\" aria-label=\"A foreign antigen binds a B cell whose surface antibody is complementary. With helper T-cell stimulation the selected B cell divides by mitosis. Its clone differentiates into antibody-secreting plasma cells and memory cells.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font: 16px system-ui, sans-serif; fill:#233e4c\"><text x=\"150\" y=\"24\" text-anchor=\"middle\">Antigen binds matching B cell</text><g transform=\"translate(0 25)\"><circle cx=\"150\" cy=\"79\" r=\"33\" fill=\"#d8ece5\" stroke=\"#32776d\" stroke-width=\"3\"/><path d=\"M150 46V35m0 8-8-8m8 8 8-8\" stroke=\"#32776d\" stroke-width=\"3\" fill=\"none\"/><path d=\"M150 31l-8-9 8-9 8 9z\" fill=\"#d08b69\" stroke=\"#9d563b\" stroke-width=\"2\"/><text x=\"150\" y=\"85\" text-anchor=\"middle\">B cell</text><text x=\"17\" y=\"129\">Helper T cell</text><path d=\"M116 124h29m-7-6 7 6-7 6\" stroke=\"#344958\" stroke-width=\"2\" fill=\"none\"/><path d=\"M150 116v26m-6-7 6 7 6-7\" stroke=\"#344958\" stroke-width=\"2\" fill=\"none\"/><text x=\"150\" y=\"165\" text-anchor=\"middle\">Mitosis · clone</text><circle cx=\"150\" cy=\"198\" r=\"20\" fill=\"#d8ece5\" stroke=\"#32776d\" stroke-width=\"2\"/><path d=\"M132 211l-45 31m2-9-2 9 9-2M168 211l45 31m-9-2 9 2-2-9\" stroke=\"#344958\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"75\" cy=\"269\" r=\"24\" fill=\"#d5ddf1\" stroke=\"#516eaa\" stroke-width=\"2\"/><circle cx=\"225\" cy=\"269\" r=\"24\" fill=\"#f4dfba\" stroke=\"#a5792e\" stroke-width=\"2\"/><text x=\"75\" y=\"315\" text-anchor=\"middle\">Plasma cells</text><text x=\"75\" y=\"339\" text-anchor=\"middle\">secrete antibody</text><text x=\"225\" y=\"315\" text-anchor=\"middle\">Memory cells</text><text x=\"225\" y=\"339\" text-anchor=\"middle\">remain</text></g></svg></div><figcaption>Follow the selected B cell: helper T-cell stimulation supports division, producing plasma cells and memory cells. Cells descended from the selected B cell have the same antigen specificity.</figcaption></figure>",
      "prompt": "Which cell secretes large quantities of antibodies?",
      "kind": "choice",
      "choices": [
        [
          "plasma",
          "Plasma cell"
        ],
        [
          "memory",
          "Memory B cell"
        ],
        [
          "phagocyte",
          "Phagocyte"
        ]
      ],
      "answer": "plasma",
      "hints": [
        "Which B-cell descendant is specialised for secretion, and what is the other descendant’s later role?"
      ],
      "correct": "Plasma cells secrete antibodies. Memory cells can respond on later exposure to the same antigen.",
      "retry": "One branch secretes antibody now; the other helps a response on later exposure.",
      "model": "A plasma cell secretes antibodies. Their antigen-binding sites have a complementary shape to the antigen.",
      "next": "learn-antibody",
      "teaching": "<p>B cells with a complementary receptor can be activated and divide. Some descendants specialise in secretion, while others persist for later responses.</p>"
    },
    "learn-antibody": {
      "route": "learn",
      "title": "Antibody structure",
      "intro": "<p>An antibody is a protein made of four polypeptide chains. Each has a <strong>constant region</strong> and a <strong>variable region</strong>. The variable region forms the <strong>antigen-binding site</strong>, which has a shape complementary to one antigen.</p><p><strong>Worked example:</strong> each antibody has two binding sites, so one antibody can bind two bacteria. Many antibodies link many bacteria together: <strong>agglutination</strong>. The clumps are easier for phagocytes to engulf.</p>",
      "prompt": "Why do antibodies made against one antigen not bind to a different antigen?",
      "kind": "choice",
      "choices": [
        [
          "variable",
          "Their variable region has a binding site complementary only to the first antigen"
        ],
        [
          "constant",
          "Their constant region is different for every antigen"
        ],
        [
          "chains",
          "They have only two polypeptide chains"
        ],
        [
          "kill",
          "They kill the first pathogen before meeting the second"
        ]
      ],
      "answer": "variable",
      "hints": [
        "Which region forms the antigen-binding site?"
      ],
      "correct": "The antigen-binding site is in the variable region; its shape is complementary to one particular antigen.",
      "retry": "The constant region is the same in many antibodies.",
      "model": "The variable region’s binding site is complementary only to its own antigen.",
      "next": "learn-memory",
      "teaching": "<p>An antibody’s binding site has a particular shape. Binding depends on complementarity between that site and an antigen.</p>"
    },
    "learn-memory": {
      "route": "learn",
      "title": "Compare later exposure",
      "intro": "<p>Memory B cells specific to an antigen can respond rapidly on later exposure, dividing and differentiating to form antibody-secreting plasma cells. Compare a later response to the <em>same antigen</em> with the first response; prior exposure to other antigens cannot be assumed.</p><p>Individuals and antigens vary. Antibody concentration, illness and transmission are different measurements; one does not by itself establish the others.</p><figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Primary and secondary antibody responses</strong></div><div class=\"kc-visual-art kc-visual-art-compact\"><svg viewBox=\"0 0 300 330\" role=\"img\" aria-label=\"Illustrative graph of antibody concentration against time after exposure. The primary response rises slowly to a smaller peak. The secondary response rises sooner and reaches a larger peak after later exposure to the same antigen. No numerical values are implied.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font: 16px system-ui, sans-serif; fill:#233e4c\"><path d=\"M52 49v176h223\" stroke=\"#344958\" stroke-width=\"2\" fill=\"none\"/><text x=\"18\" y=\"137\" text-anchor=\"middle\" transform=\"rotate(-90 18 137)\">Antibody concentration</text><path d=\"M53 223h42C102 223 103 202 111 196C121 188 128 219 145 223H160\" fill=\"none\" stroke=\"#397fa4\" stroke-width=\"4\"/><path d=\"M160 223h4C166 223 168 126 174 85C180 60 185 64 191 80C207 110 220 190 240 215Q260 223 272 223\" fill=\"none\" stroke=\"#a05a75\" stroke-width=\"4\" stroke-dasharray=\"8 4\"/><text x=\"83\" y=\"185\">Primary</text><text x=\"183\" y=\"45\">Secondary</text><path d=\"M75 251v-22m-5 5 5-5 5 5M160 251v-22m-5 5 5-5 5 5\" stroke=\"#344958\" stroke-width=\"2\" fill=\"none\"/><text x=\"75\" y=\"272\" text-anchor=\"middle\">First</text><text x=\"75\" y=\"292\" text-anchor=\"middle\">exposure</text><text x=\"160\" y=\"272\" text-anchor=\"middle\">Later</text><text x=\"160\" y=\"292\" text-anchor=\"middle\">exposure</text><text x=\"235\" y=\"315\" text-anchor=\"middle\">Time →</text></svg></div><figcaption>Compare the curves after each exposure to the same antigen. Memory cells contribute to the faster, larger secondary response. This is a schematic graph, not experimental data.</figcaption></figure><p>Imagine a person has memory B cells for antigen P. Assume antigen Q has never been encountered and does not share a recognised binding site with P.</p>",
      "prompt": "Which prediction follows for the antibody responses?",
      "kind": "choice",
      "choices": [
        [
          "specific",
          "P memory cells can respond rapidly; Q needs a first Q-specific response"
        ],
        [
          "both",
          "The P memory cells must respond equally to Q"
        ],
        [
          "neither",
          "Neither antigen can trigger an antibody response"
        ]
      ],
      "answer": "specific",
      "hints": [
        "Would memory cells for P necessarily recognise Q? Consider the stated exposure history."
      ],
      "correct": "P-specific memory can support a faster response to P. The stated assumptions leave Q to trigger a first Q-specific response.",
      "retry": "The graph compares repeat exposure to the same antigen, not all possible antigens.",
      "model": "P-specific memory cells can respond rapidly to P. With no Q-specific memory and no shared recognised binding site, Q requires a first Q-specific response.",
      "next": "ocr-humoral-learn-0",
      "teaching": "<p>Memory lymphocytes can persist after a first response. Compare the speed and size of responses to the same antigen on later exposure.</p>"
    },
    "hu-variable": {
      "route": "challenge",
      "title": "Different antibodies",
      "intro": "<p>Plasma cells from two different clones of the same antibody class secrete antibodies against two different antigens.</p>",
      "prompt": "Which part of the antibody molecule differs between the two types of antibody?",
      "kind": "choice",
      "choices": [
        [
          "variable",
          "The variable region, which forms the antigen-binding sites"
        ],
        [
          "constant",
          "The constant region"
        ],
        [
          "chains",
          "The number of polypeptide chains"
        ],
        [
          "all",
          "Every part of the molecule"
        ]
      ],
      "answer": "variable",
      "hints": [
        "Which part binds the antigen?"
      ],
      "correct": "The variable region forms the antigen-binding sites, whose shape is complementary to one antigen. Within an antibody class, the constant region has the same general structure.",
      "retry": "Antibodies to different antigens differ where they bind the antigen.",
      "model": "The variable region, which forms the antigen-binding sites.",
      "next": "hu-agglutinate",
      "teaching": "<p>Different parts of an antibody have different roles. Distinguish antigen recognition from interactions involving other immune components.</p>"
    },
    "hu-agglutinate": {
      "route": "challenge",
      "title": "Clumping blood cells",
      "intro": "<p>Anti-A antibodies are added to red blood cells that have antigen A on their surface. The red blood cells clump together.</p>",
      "prompt": "How can antibodies join red blood cells together?",
      "kind": "choice",
      "choices": [
        [
          "two",
          "Each antibody has two antigen-binding sites, so it can bind antigen A on two different cells"
        ],
        [
          "enzyme",
          "Antibodies hydrolyse the membranes, so the cells fuse"
        ],
        [
          "constant",
          "The constant region binds the second cell"
        ],
        [
          "four",
          "Each of the four chains binds a different cell"
        ]
      ],
      "answer": "two",
      "hints": [
        "How many antigen-binding sites does one antibody have?"
      ],
      "correct": "With two antigen-binding sites, one antibody can bind two cells. Many antibodies cause agglutination.",
      "retry": "Antibodies are not enzymes. Count the antigen-binding sites.",
      "model": "Each antibody has two antigen-binding sites, so it binds antigen A on two cells: agglutination.",
      "next": "hu-select",
      "teaching": "<p>Antibodies have more than one binding site. Consider how one molecule could bind antigens on separate cells.</p>"
    },
    "hu-select": {
      "route": "challenge",
      "title": "Which B cells respond?",
      "intro": "<p>A person has millions of different B cells. A bacterium enters the blood, but only a few B cells are stimulated to divide.</p>",
      "prompt": "Why do only a few B cells respond?",
      "kind": "choice",
      "choices": [
        [
          "complementary",
          "Only B cells with an antibody on their surface complementary to the bacterium’s antigen are selected"
        ],
        [
          "first",
          "Only the B cells that touch the bacterium first can respond"
        ],
        [
          "tcell",
          "The other B cells have been turned into T cells"
        ],
        [
          "used",
          "Most B cells have already been used up by earlier infections"
        ]
      ],
      "answer": "complementary",
      "hints": [
        "What has to match the antigen for a B cell to be selected?"
      ],
      "correct": "This is clonal selection: only B cells with a complementary antibody on their surface are selected and stimulated to divide.",
      "retry": "Think about what each B cell carries on its surface.",
      "model": "Only B cells with a surface antibody complementary to the antigen are selected (clonal selection).",
      "next": "hu-ratio",
      "teaching": "<p>A population of B cells contains different receptor specificities. Only cells that recognise the antigen are selected for the response.</p>"
    },
    "hu-ratio": {
      "route": "challenge",
      "title": "Compare the responses",
      "intro": "<p>A person was exposed to the same antigen twice, one year apart. The table shows the antibody concentration in their blood after each exposure. The results are simulated.</p><div class=\"immunity-table-scroll\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated antibody concentration in one person / arbitrary units, after a first exposure and a second exposure one year later\"><table class=\"immunity-table\"><caption>Simulated antibody concentration in one person / arbitrary units, after a first exposure and a second exposure one year later</caption><thead><tr><th scope=\"col\">Day</th><th scope=\"col\">First</th><th scope=\"col\">Second</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>0</td><td>2</td></tr><tr><th scope=\"row\">7</th><td>5</td><td>600</td></tr><tr><th scope=\"row\">14</th><td>40</td><td>450</td></tr><tr><th scope=\"row\">21</th><td>20</td><td>300</td></tr><tr><th scope=\"row\">28</th><td>8</td><td>200</td></tr></tbody></table></div>",
      "prompt": "How many times greater is the peak antibody concentration after the second exposure than after the first?",
      "kind": "number",
      "answer": 15,
      "tolerance": 0,
      "hints": [
        "Compare the two peak heights using division."
      ],
      "correct": "⟦600|40⟧ = 15 times greater, and the peak came at day 7, not day 14.",
      "retry": "Divide the highest value after the second exposure by the highest value after the first.",
      "model": "15: ⟦600|40⟧.",
      "next": "hu-score",
      "teaching": "<p>A ratio compares quantities using division. Read both peak values from the graph and keep the requested order.</p>"
    },
    "hu-score": {
      "route": "challenge",
      "title": "Which answer scores more?",
      "intro": "<p>The graph shows the antibody concentration in the blood of one person after a first exposure to an antigen and after a second exposure one year later. The results are simulated.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"hu-score-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"hu-score-fig-t\">Graph of antibody concentration against days after exposure, for a first and a second exposure to the same antigen. After the first exposure the concentration is 0, 5, 40, 20 and 8 arbitrary units on days 0, 7, 14, 21 and 28. After the second exposure it is 2, 600, 450, 300 and 200.</title><path d=\"M75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M127.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M231.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M75 182H284\" stroke=\"#e3e7e6\"/><path d=\"M75 154H284\" stroke=\"#e3e7e6\"/><path d=\"M75 126H284\" stroke=\"#e3e7e6\"/><path d=\"M75 98H284\" stroke=\"#e3e7e6\"/><path d=\"M75 70H284\" stroke=\"#e3e7e6\"/><path d=\"M75 42H284\" stroke=\"#e3e7e6\"/><path d=\"M75 14H284\" stroke=\"#e3e7e6\"/><text x=\"75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"127.25\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">7</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">14</text><text x=\"231.75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">21</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">28</text><text x=\"69\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"69\" y=\"158\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">100</text><text x=\"69\" y=\"130\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">200</text><text x=\"69\" y=\"102\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">300</text><text x=\"69\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">400</text><text x=\"69\" y=\"46\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">500</text><text x=\"69\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">600</text><path d=\"M75 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Days after exposure</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Antibody concentration /</text><text transform=\"translate(31 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">arbitrary units</text><path d=\"M75.0 182.0L127.3 180.6L179.5 170.8L231.8 176.4L284.0 179.8\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"75.0\" cy=\"182.0\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"127.3\" cy=\"180.6\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"179.5\" cy=\"170.8\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"231.8\" cy=\"176.4\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"284.0\" cy=\"179.8\" r=\"2.6\" fill=\"#3b6fb6\"/><text x=\"190.69642857142858\" y=\"160.16\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">First exposure</text><path d=\"M75.0 181.4L127.3 14.0L179.5 56.0L231.8 98.0L284.0 126.0\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"75.0\" cy=\"181.4\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"127.3\" cy=\"14.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"179.5\" cy=\"56.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"231.8\" cy=\"98.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"284.0\" cy=\"126.0\" r=\"2.6\" fill=\"#c8553d\"/><text x=\"137.7\" y=\"18.200000000000017\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">Second exposure</text></svg></div><figcaption>Simulated data.</figcaption></figure><p>Two students explained the second response.</p><p><strong>Answer 1:</strong> “The body has a bigger immune response the second time.”</p><p><strong>Answer 2:</strong> “Memory cells divide rapidly into plasma cells, which secrete more antibodies more quickly.”</p>",
      "prompt": "Which is the best judgement?",
      "kind": "choice",
      "choices": [
        [
          "two",
          "Answer 2 scores more, because it names memory cells and says how more antibodies are made faster"
        ],
        [
          "one",
          "Answer 1 scores more, because it describes the whole response"
        ],
        [
          "same",
          "They score the same, because both say the response is larger"
        ],
        [
          "neither",
          "Neither scores, because memory cells secrete antibodies directly"
        ]
      ],
      "answer": "two",
      "hints": [
        "Does “bigger immune response” say which cells cause it?"
      ],
      "correct": "A “bigger immune response” is not enough; the answer must explain the role of memory cells and plasma cells.",
      "retry": "Look for the answer that names the cells involved.",
      "model": "Answer 2: it explains the role of memory cells and plasma cells; “a bigger immune response” alone does not.",
      "next": "hu-explain",
      "teaching": "<p>An explanation must link the relevant cells to antibody production. A correct name without its role may not explain the observation.</p>"
    },
    "hu-explain": {
      "route": "challenge",
      "title": "Explain the second response",
      "intro": "<p>The graph shows the antibody concentration in the blood of one person after a first exposure to an antigen and after a second exposure one year later. The results are simulated.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"hu-explain-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"hu-explain-fig-t\">Graph of antibody concentration against days after exposure, for a first and a second exposure to the same antigen. After the first exposure the concentration is 0, 5, 40, 20 and 8 arbitrary units on days 0, 7, 14, 21 and 28. After the second exposure it is 2, 600, 450, 300 and 200.</title><path d=\"M75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M127.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M231.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M75 182H284\" stroke=\"#e3e7e6\"/><path d=\"M75 154H284\" stroke=\"#e3e7e6\"/><path d=\"M75 126H284\" stroke=\"#e3e7e6\"/><path d=\"M75 98H284\" stroke=\"#e3e7e6\"/><path d=\"M75 70H284\" stroke=\"#e3e7e6\"/><path d=\"M75 42H284\" stroke=\"#e3e7e6\"/><path d=\"M75 14H284\" stroke=\"#e3e7e6\"/><text x=\"75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"127.25\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">7</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">14</text><text x=\"231.75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">21</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">28</text><text x=\"69\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"69\" y=\"158\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">100</text><text x=\"69\" y=\"130\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">200</text><text x=\"69\" y=\"102\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">300</text><text x=\"69\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">400</text><text x=\"69\" y=\"46\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">500</text><text x=\"69\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">600</text><path d=\"M75 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Days after exposure</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Antibody concentration /</text><text transform=\"translate(31 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">arbitrary units</text><path d=\"M75.0 182.0L127.3 180.6L179.5 170.8L231.8 176.4L284.0 179.8\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"75.0\" cy=\"182.0\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"127.3\" cy=\"180.6\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"179.5\" cy=\"170.8\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"231.8\" cy=\"176.4\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"284.0\" cy=\"179.8\" r=\"2.6\" fill=\"#3b6fb6\"/><text x=\"190.69642857142858\" y=\"160.16\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">First exposure</text><path d=\"M75.0 181.4L127.3 14.0L179.5 56.0L231.8 98.0L284.0 126.0\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"75.0\" cy=\"181.4\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"127.3\" cy=\"14.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"179.5\" cy=\"56.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"231.8\" cy=\"98.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"284.0\" cy=\"126.0\" r=\"2.6\" fill=\"#c8553d\"/><text x=\"137.7\" y=\"18.200000000000017\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">Second exposure</text></svg></div><figcaption>Simulated data.</figcaption></figure>",
      "prompt": "Use the data to describe and explain the differences between the two responses. (3 marks)",
      "kind": "written",
      "hints": [
        "Compare the peak and the time to the peak. Then explain using the cells formed in the first response."
      ],
      "criteria": "<p>Mark points:</p><ul><li>Second response: higher peak (600 vs 40) / 15 times higher, and faster (peak at day 7 vs day 14).</li><li>Memory cells were formed during the first response.</li><li>Memory cells divide rapidly into plasma cells, which secrete antibodies.</li></ul><p>Ignore “bigger immune response” without the cells.</p>",
      "model": "The second response reached a peak 15 times higher (600 vs 40) and a week sooner (day 7 vs day 14). Memory cells formed in the first response divide rapidly into plasma cells, which secrete more antibodies more quickly.",
      "next": "hu-polyclonal",
      "teaching": "<p>Use the graph to compare response timing and magnitude. Then explain the differences using the cells that persist after first exposure.</p>"
    },
    "hu-polyclonal": {
      "route": "challenge",
      "title": "Several antibodies",
      "intro": "<p>A bacterium has three different antigens on its surface. A person who has recovered from infection has three different antibodies against it in their blood.</p>",
      "prompt": "Explain why. (3 marks)",
      "kind": "written",
      "hints": [
        "How many B cells are selected, and what does each clone secrete?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Each antigen is complementary to the antibody of a different B cell.</li><li>Three different B cells are selected and divide by mitosis to form three clones.</li><li>The plasma cells of each clone secrete one type of antibody (a polyclonal response).</li></ul>",
      "model": "Each antigen is complementary to a different B cell’s surface antibody, so three different B cells are selected. Each divides by mitosis to form a clone, and the plasma cells of each clone secrete one type of antibody, giving three different antibodies.",
      "next": "hu-evaluate",
      "teaching": "<p>An antigen can have several distinct binding regions. Different B-cell clones can respond to different regions.</p>"
    },
    "hu-evaluate": {
      "route": "challenge",
      "title": "Evaluate the explanation",
      "intro": "<p>The graph shows the antibody concentration in the blood of one person after a first exposure to an antigen and after a second exposure one year later. The results are simulated.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"hu-evaluate-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"hu-evaluate-fig-t\">Graph of antibody concentration against days after exposure, for a first and a second exposure to the same antigen. After the first exposure the concentration is 0, 5, 40, 20 and 8 arbitrary units on days 0, 7, 14, 21 and 28. After the second exposure it is 2, 600, 450, 300 and 200.</title><path d=\"M75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M127.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M231.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M75 182H284\" stroke=\"#e3e7e6\"/><path d=\"M75 154H284\" stroke=\"#e3e7e6\"/><path d=\"M75 126H284\" stroke=\"#e3e7e6\"/><path d=\"M75 98H284\" stroke=\"#e3e7e6\"/><path d=\"M75 70H284\" stroke=\"#e3e7e6\"/><path d=\"M75 42H284\" stroke=\"#e3e7e6\"/><path d=\"M75 14H284\" stroke=\"#e3e7e6\"/><text x=\"75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"127.25\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">7</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">14</text><text x=\"231.75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">21</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">28</text><text x=\"69\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"69\" y=\"158\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">100</text><text x=\"69\" y=\"130\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">200</text><text x=\"69\" y=\"102\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">300</text><text x=\"69\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">400</text><text x=\"69\" y=\"46\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">500</text><text x=\"69\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">600</text><path d=\"M75 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Days after exposure</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Antibody concentration /</text><text transform=\"translate(31 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">arbitrary units</text><path d=\"M75.0 182.0L127.3 180.6L179.5 170.8L231.8 176.4L284.0 179.8\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"75.0\" cy=\"182.0\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"127.3\" cy=\"180.6\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"179.5\" cy=\"170.8\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"231.8\" cy=\"176.4\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"284.0\" cy=\"179.8\" r=\"2.6\" fill=\"#3b6fb6\"/><text x=\"190.69642857142858\" y=\"160.16\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">First exposure</text><path d=\"M75.0 181.4L127.3 14.0L179.5 56.0L231.8 98.0L284.0 126.0\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"75.0\" cy=\"181.4\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"127.3\" cy=\"14.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"179.5\" cy=\"56.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"231.8\" cy=\"98.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"284.0\" cy=\"126.0\" r=\"2.6\" fill=\"#c8553d\"/><text x=\"137.7\" y=\"18.200000000000017\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">Second exposure</text></svg></div><figcaption>Simulated data.</figcaption></figure><p>A student says: “The second response is faster because antibodies from the first exposure were still in the blood.”</p>",
      "prompt": "Use the data to evaluate this explanation. (3 marks)",
      "kind": "written",
      "hints": [
        "Look at the concentration on day 0 of the second exposure. Where did the 600 units come from?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Against: at day 0 of the second exposure the concentration was close to zero, so few antibodies remained.</li><li>Against: the concentration rose to 600, so most antibodies were newly made.</li><li>The faster response is explained by memory cells dividing rapidly into plasma cells.</li><li>Limitation: simulated results from one person.</li></ul><p>Any three.</p>",
      "model": "The data do not support this. At day 0 of the second exposure the concentration was close to zero, but it rose to 600, so most antibodies were newly made. The faster response is better explained by memory cells dividing rapidly into plasma cells. These are simulated results from one person.",
      "next": "ocr-humoral-apply-0",
      "teaching": "<p>Separate what the data show from a proposed mechanism. Support a conclusion with the comparison and acknowledge limits of the evidence.</p>"
    },
    "ocr-humoral-learn-0": {
      "route": "learn",
      "title": "Antibody structure",
      "intro": "<p>An antibody is a protein with two heavy and two light polypeptide chains linked by disulfide bonds. Variable regions form specific antigen-binding sites. The constant region can interact with other parts of the immune system.</p>",
      "prompt": "Which feature determines the antigen an antibody binds?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "The shape of its variable region."
        ],
        [
          "1",
          "The length of a nearby phagocyte."
        ],
        [
          "2",
          "The number of platelets in the blood."
        ],
        [
          "3",
          "The concentration of fibrin in a clot."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>A complementary variable region enables specific binding.</p>",
      "correct": "A complementary variable region enables specific binding.",
      "retry": "Compare the options with the explanation.",
      "model": "The shape of its variable region.",
      "next": "ocr-humoral-learn-1"
    },
    "ocr-humoral-learn-1": {
      "route": "learn",
      "title": "Opsonins and agglutinins",
      "intro": "<p>Opsonins coat a pathogen and make binding and uptake by phagocytes easier. Agglutinins bind antigens on different cells or pathogens, cross-linking them into clumps. Antibody binding does not digest a pathogen.</p>",
      "prompt": "What distinguishes agglutination from opsonisation?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "Cross-linking pathogens into clumps."
        ],
        [
          "1",
          "Coating a pathogen to aid phagocytosis."
        ],
        [
          "2",
          "Digesting a pathogen inside a lysosome."
        ],
        [
          "3",
          "Releasing signalling molecules from T cells."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>Agglutination involves cross-linking; opsonisation assists phagocyte binding.</p>",
      "correct": "Agglutination involves cross-linking; opsonisation assists phagocyte binding.",
      "retry": "Compare the options with the explanation.",
      "model": "Cross-linking pathogens into clumps.",
      "next": "ocr-humoral-learn-2"
    },
    "ocr-humoral-learn-2": {
      "route": "learn",
      "title": "Anti-toxins",
      "intro": "<p>Anti-toxin antibodies bind toxins and neutralise them, for example by preventing a toxin binding to its target. Neutralising a toxin is different from killing the bacterium that produced it.</p>",
      "prompt": "How can an anti-toxin reduce harm?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "By binding a toxin and blocking its action."
        ],
        [
          "1",
          "By selecting resistant bacteria for survival."
        ],
        [
          "2",
          "By forming a fibrin mesh over a wound."
        ],
        [
          "3",
          "By digesting all bacteria in the bloodstream."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>Binding can prevent a toxin interacting with its target.</p>",
      "correct": "Binding can prevent a toxin interacting with its target.",
      "retry": "Compare the options with the explanation.",
      "model": "By binding a toxin and blocking its action.",
      "next": "ocr-humoral-learn-3"
    },
    "ocr-humoral-learn-3": {
      "route": "learn",
      "title": "Memory cells",
      "intro": "<p>B memory cells and T memory cells can persist after an initial response. Re-exposure to the same antigen activates specific memory cells. A secondary antibody response is normally faster and greater than a primary response.</p>",
      "prompt": "Why does immune memory not guarantee protection against a different antigen?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "Memory cells retain antigen specificity."
        ],
        [
          "1",
          "Memory cells have no cell-surface receptors."
        ],
        [
          "2",
          "All memory cells become red blood cells."
        ],
        [
          "3",
          "Secondary responses cannot involve lymphocytes."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>Memory is specific; an unrelated antigen may require a different selected clone.</p>",
      "correct": "Memory is specific; an unrelated antigen may require a different selected clone.",
      "retry": "Compare the options with the explanation.",
      "model": "Memory cells retain antigen specificity.",
      "next": null
    },
    "ocr-humoral-apply-0": {
      "route": "challenge",
      "title": "Apply the ideas",
      "intro": "",
      "prompt": "An antibody binds a bacterial toxin but does not change the bacterial population size. Explain how it could still reduce disease severity.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological mechanism."
      ],
      "teaching": "<p>Distinguish a pathogen from a substance it releases. An immune response can reduce the effect of that substance.</p>",
      "criteria": "<ul><li>Binding can neutralise the toxin and prevent interaction with host-cell targets.</li><li>Less toxin damage can occur without killing the bacteria.</li></ul>",
      "model": "<ul><li><strong>Binding can neutralise the toxin and prevent interaction with host-cell targets.</strong></li><li><strong>Less toxin damage can occur without killing the bacteria.</strong></li></ul>",
      "next": "ocr-humoral-apply-1"
    },
    "ocr-humoral-apply-1": {
      "route": "challenge",
      "title": "Apply the ideas",
      "intro": "",
      "prompt": "A mutation alters an antibody’s variable region but leaves the heavy-chain constant region unchanged. Explain a possible effect on its action.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological mechanism."
      ],
      "teaching": "<p>Protein structure determines binding. Distinguish antigen recognition from interactions with other immune components.</p>",
      "criteria": "<ul><li>The antigen-binding site may change shape and bind the original antigen less effectively.</li><li>Effector interactions associated with the constant region may remain possible, but useful action still depends on binding.</li></ul>",
      "model": "<ul><li><strong>The antigen-binding site may change shape and bind the original antigen less effectively.</strong></li><li><strong>Effector interactions associated with the constant region may remain possible, but useful action still depends on binding.</strong></li></ul>",
      "next": null
    }
  },
  "learnIds": [
    "learn-clone",
    "learn-antibody",
    "learn-memory",
    "ocr-humoral-learn-0",
    "ocr-humoral-learn-1",
    "ocr-humoral-learn-2",
    "ocr-humoral-learn-3"
  ],
  "challengeIds": [
    "hu-variable",
    "hu-agglutinate",
    "hu-select",
    "hu-ratio",
    "hu-score",
    "hu-explain",
    "hu-polyclonal",
    "hu-evaluate",
    "ocr-humoral-apply-0",
    "ocr-humoral-apply-1"
  ],
  "concept": {
    "id": "humoral",
    "title": "Antibodies and humoral immunity",
    "spec": "OCR H420 4.1.1(f,g,h,i)",
    "needs": [],
    "key": [
      "The response of <b>B lymphocytes</b> to a foreign antigen is the <b>humoral response</b>. It involves <b>clonal selection</b>: the B cell with a complementary antibody on its surface is selected.",
      "Stimulated by a helper T cell, a selected B cell divides by mitosis to form a clone, including <b>plasma cells</b> and <b>memory cells</b>. Plasma cells from one clone secrete antibodies of the same specificity (monoclonal antibodies). A pathogen can activate several clones, producing a polyclonal response.",
      "An <b>antibody</b> is a protein made of four polypeptide chains. It has a <b>variable region</b> with an antigen-binding site and a <b>constant region</b>. Binding forms an <b>antigen–antibody complex</b>.",
      "Antibodies cause <b>agglutination</b> (clumping) of pathogens, which helps phagocytes engulf them.",
      "The <b>primary response</b> is slow. In the <b>secondary response</b>, memory cells divide rapidly into plasma cells, so antibodies are made faster and in larger amounts.",
      "An antibody is a protein with two heavy and two light polypeptide chains linked by disulfide bonds. Variable regions form specific antigen-binding sites. The constant region can interact with other parts of the immune system.",
      "Opsonins coat a pathogen and make binding and uptake by phagocytes easier. Agglutinins bind antigens on different cells or pathogens, cross-linking them into clumps. Antibody binding does not digest a pathogen.",
      "Anti-toxin antibodies bind toxins and neutralise them, for example by preventing a toxin binding to its target. Neutralising a toxin is different from killing the bacterium that produced it.",
      "B memory cells and T memory cells can persist after an initial response. Re-exposure to the same antigen activates specific memory cells. A secondary antibody response is normally faster and greater than a primary response."
    ],
    "gate": "Use the biological mechanism to explain the evidence.",
    "st": 2
  },
  "family": {
    "id": "a2humoral",
    "title": "B lymphocytes and antibodies",
    "topics": [
      "a2"
    ],
    "papers": [
      "p1",
      "p3"
    ],
    "principle": "A B cell with complementary antibodies is selected, divides by mitosis and forms plasma cells, which secrete antibodies, and memory cells, which give a faster secondary response.",
    "figureFamily": "bcell",
    "keyFigure": 0,
    "stepFigures": [
      null,
      0,
      1,
      2,
      3,
      4
    ],
    "stepHeadings": [
      "",
      "Clonal selection",
      "Plasma cells and memory cells",
      "Antibody structure",
      "Agglutination",
      "Primary and secondary responses"
    ],
    "model": [
      "",
      "Each B cell has antibodies of one shape on its surface. The B cell with antibodies complementary to the antigen binds it. Stimulated by a helper T cell, it is selected.",
      "The selected B cell divides by mitosis. Some of the new cells become plasma cells, which secrete large amounts of one antibody. Others become memory cells.",
      "An antibody is a protein made of four polypeptide chains. The variable region forms two antigen-binding sites and differs between antibodies. Within an antibody class, the constant region has the same general structure.",
      "Each antibody has two binding sites, so it can bind two pathogens. This clumps pathogens together, which is called agglutination. Phagocytes then engulf the clumps.",
      "The first time an antigen is met, the response is slow: the primary response. Memory cells stay in the body. Next time, they divide quickly, so the secondary response is faster and larger."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "Which cells stimulate a selected B cell to divide?",
        "options": [
          [
            "Helper T cells",
            ""
          ],
          [
            "Red blood cells",
            "Red blood cells are not part of the immune response."
          ],
          [
            "Cytotoxic T cells",
            "Cytotoxic T cells kill infected cells."
          ]
        ],
        "answer": 0,
        "why": "Activated helper T cells stimulate the selected B cell.",
        "hints": [
          "Think back to the cellular response."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why is only one B cell selected?",
        "options": [
          [
            "Only its antibodies are complementary to the antigen",
            ""
          ],
          [
            "It is the largest B cell",
            "Size does not matter; shape does."
          ],
          [
            "It has engulfed the pathogen",
            "B cells are selected by binding, not by engulfing."
          ],
          [
            "It is the first B cell to meet the antigen",
            "Selection depends on a complementary receptor, not on which cell arrives first."
          ]
        ],
        "answer": 0,
        "why": "The B cell with complementary antibodies binds the antigen and is selected.",
        "hints": [
          "Which antibody shape fits?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which cells secrete antibodies?",
        "options": [
          [
            "Memory cells",
            "Memory cells stay in the body for a later infection."
          ],
          [
            "Plasma cells",
            ""
          ],
          [
            "Helper T cells",
            "Helper T cells stimulate B cells; they do not make antibodies."
          ]
        ],
        "answer": 1,
        "why": "Plasma cells secrete antibodies, all of the same shape.",
        "hints": [
          "Compare the roles of the cell types produced after the B cell divides."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which part of an antibody differs between antibodies?",
        "options": [
          [
            "The constant region",
            "The constant region is not what makes antigen binding specific."
          ],
          [
            "The variable region",
            ""
          ],
          [
            "The number of polypeptide chains",
            "All antibodies have four polypeptide chains."
          ]
        ],
        "answer": 1,
        "why": "The variable region has a different shape in each antibody, so it binds a different antigen.",
        "hints": [
          "Which part forms the binding sites?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "How does agglutination help destroy pathogens?",
        "options": [
          [
            "Clumps are easier for phagocytes to engulf",
            ""
          ],
          [
            "It makes the pathogens divide faster",
            "Agglutination stops spread; it does not speed division."
          ],
          [
            "Antibodies digest the pathogens",
            "Antibodies bind; phagocytes digest."
          ],
          [
            "It neutralises the toxins the pathogens make",
            "Neutralising toxins is a different action of antibodies and is not what agglutination does."
          ]
        ],
        "answer": 0,
        "why": "Clumped pathogens are engulfed more easily by phagocytes.",
        "hints": [
          "Who engulfs pathogens?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why is the secondary response faster?",
        "options": [
          [
            "Memory cells divide quickly into plasma cells",
            ""
          ],
          [
            "Plasma cells from the first infection stay in the blood for life",
            "Plasma cells are short-lived. Memory cells are what remain after the first infection."
          ],
          [
            "The pathogen is weaker the second time",
            "The pathogen has not changed; the immune system has."
          ]
        ],
        "answer": 0,
        "why": "Memory cells recognise the antigen and quickly make plasma cells.",
        "hints": [
          "Which cells were left after the first infection?"
        ]
      }
    ],
    "tasks": [
      {
        "kind": "choice",
        "guided": true,
        "prompt": "What type of molecule is an antibody?",
        "options": [
          "A protein",
          "A lipid",
          "A carbohydrate"
        ],
        "answer": 0,
        "hints": [
          "It is made of polypeptide chains."
        ],
        "why": "Antibodies are proteins made of four polypeptide chains."
      },
      {
        "kind": "choice",
        "prompt": "Why can one antibody only bind to one type of antigen?",
        "options": [
          "Its binding sites are complementary to one antigen shape",
          "It has only one binding site",
          "Its constant region matches the antigen"
        ],
        "answer": 0,
        "hints": [
          "Think about the shape of the binding site."
        ],
        "why": "The variable region's binding sites are complementary to one antigen."
      },
      {
        "kind": "writing",
        "prompt": "Explain why a person who has had a disease is unlikely to show symptoms if infected by the same pathogen again.",
        "hints": [
          "What remains after the first response, and how could it change the speed of antibody production on reinfection?"
        ],
        "points": [
          "Memory cells were made during the first (primary) response.",
          "On reinfection, memory cells recognise the antigen.",
          "They divide rapidly to form plasma cells.",
          "More antibody is made more quickly, so the pathogen is destroyed before symptoms develop."
        ]
      }
    ],
    "catchup": "a2-humoral",
    "misconception": "Saying memory cells or B cells secrete antibodies; only plasma cells do.",
    "specification": "3.2.4",
    "schemaVersion": 1
  },
  "takeHome": [
    "An antibody is a protein with two heavy and two light polypeptide chains linked by disulfide bonds. Variable regions form specific antigen-binding sites. The constant region can interact with other parts of the immune system.",
    "Opsonins coat a pathogen and make binding and uptake by phagocytes easier. Agglutinins bind antigens on different cells or pathogens, cross-linking them into clumps. Antibody binding does not digest a pathogen.",
    "Anti-toxin antibodies bind toxins and neutralise them, for example by preventing a toxin binding to its target. Neutralising a toxin is different from killing the bacterium that produced it."
  ],
  "sourceConcept": {
    "id": "humoral",
    "title": "B lymphocytes and antibodies",
    "spec": "3.2.4",
    "needs": [
      "cellmed"
    ],
    "key": [
      "The response of <b>B lymphocytes</b> to a foreign antigen is the <b>humoral response</b>. It involves <b>clonal selection</b>: the B cell with a complementary antibody on its surface is selected.",
      "Stimulated by a helper T cell, a selected B cell divides by mitosis to form a clone, including <b>plasma cells</b> and <b>memory cells</b>. Plasma cells from one clone secrete antibodies of the same specificity (monoclonal antibodies). A pathogen can activate several clones, producing a polyclonal response.",
      "An <b>antibody</b> is a protein made of four polypeptide chains. It has a <b>variable region</b> with an antigen-binding site and a <b>constant region</b>. Binding forms an <b>antigen–antibody complex</b>.",
      "Antibodies cause <b>agglutination</b> (clumping) of pathogens, which helps phagocytes engulf them.",
      "The <b>primary response</b> is slow. In the <b>secondary response</b>, memory cells divide rapidly into plasma cells, so antibodies are made faster and in larger amounts."
    ],
    "gate": "Antibody structure is protein structure (topic 1) applied: quaternary structure and a specific tertiary shape.",
    "st": 3,
    "qs": []
  },
  "notes": [
    "An antibody is a protein with two heavy and two light polypeptide chains linked by disulfide bonds. Variable regions form specific antigen-binding sites. The constant region can interact with other parts of the immune system.",
    "Opsonins coat a pathogen and make binding and uptake by phagocytes easier. Agglutinins bind antigens on different cells or pathogens, cross-linking them into clumps. Antibody binding does not digest a pathogen.",
    "Anti-toxin antibodies bind toxins and neutralise them, for example by preventing a toxin binding to its target. Neutralising a toxin is different from killing the bacterium that produced it.",
    "B memory cells and T memory cells can persist after an initial response. Re-exposure to the same antigen activates specific memory cells. A secondary antibody response is normally faster and greater than a primary response."
  ],
  "opening": null
};
