window.OcrModule4Lesson={
  "id": "cellmed",
  "slug": "cellmed",
  "title": "Cell-mediated immunity",
  "spec": "4.1.1(f,g,k)",
  "tasks": {
    "learn-recognition": {
      "route": "learn",
      "title": "Recognise the antigen",
      "intro": "<p>A phagocyte can present an antigen from an engulfed pathogen. A helper T cell with a complementary receptor binds to the presented antigen and can be activated.</p><p><strong>Worked example:</strong> an antigen-presenting cell displays antigen P. A helper T cell with a receptor complementary to P can bind and, after activation, divide. It can help stimulate other immune cells; it does not turn into a B cell.</p>",
      "prompt": "Which cell can bind the displayed antigen using a complementary receptor?",
      "kind": "choice",
      "choices": [
        [
          "helper",
          "A matching helper T cell"
        ],
        [
          "red",
          "A red blood cell carrying haemoglobin"
        ],
        [
          "platelet",
          "A platelet forming a blood clot"
        ]
      ],
      "answer": "helper",
      "hints": [
        "What must match the displayed antigen for a cell to recognise it?"
      ],
      "correct": "A helper T cell with a complementary receptor can bind to the presented antigen and be activated.",
      "retry": "Which cell has a receptor that could match the displayed antigen?",
      "model": "A matching helper T cell binds using its complementary receptor.",
      "next": "learn-cyto",
      "teaching": "<p>A receptor and an antigen need complementary shapes to bind. Antigen presentation lets immune cells inspect material associated with another cell.</p>"
    },
    "learn-cyto": {
      "route": "learn",
      "title": "What helper T cells stimulate",
      "intro": "<p>An activated helper T cell divides by mitosis. Its clone stimulates other cells:</p><ul><li><strong>cytotoxic T cells</strong>, which kill body cells infected with a virus;</li><li><strong>B cells</strong>, which divide and form plasma cells that secrete antibodies;</li><li><strong>phagocytes</strong>, which engulf pathogens.</li></ul><p><strong>Worked example:</strong> a virus is inside a body cell, where antibodies cannot reach it. The infected cell presents viral antigen on its surface, so cytotoxic T cells with a complementary receptor can bind to it and kill the cell.</p>",
      "prompt": "Which cell kills a body cell that is infected with a virus?",
      "kind": "choice",
      "choices": [
        [
          "cyto",
          "A cytotoxic T cell"
        ],
        [
          "plasma",
          "A plasma cell"
        ],
        [
          "helper",
          "A helper T cell"
        ],
        [
          "memory",
          "A memory B cell"
        ]
      ],
      "answer": "cyto",
      "hints": [
        "Which T cell kills, rather than stimulating other cells?"
      ],
      "correct": "Cytotoxic T cells kill infected body cells. Helper T cells stimulate them; plasma cells secrete antibodies.",
      "retry": "Helper T cells stimulate other cells; they do not kill infected cells themselves.",
      "model": "A cytotoxic T cell.",
      "next": "learn-cm-apply",
      "teaching": "<p>Distinguish killing an infected body cell from engulfing a pathogen. Different white blood cells carry out these functions.</p>"
    },
    "learn-cm-apply": {
      "route": "learn",
      "title": "Your turn: describe the response",
      "intro": "<p>A bacterium is engulfed by a phagocyte.</p>",
      "prompt": "Describe how this leads to the activation of cytotoxic T cells. (3 marks)",
      "kind": "written",
      "hints": [
        "Start with what the phagocyte does with the bacterium’s antigens."
      ],
      "criteria": "<p>Mark points:</p><ul><li>The phagocyte presents the antigen on its surface (antigen-presenting cell).</li><li>A helper T cell with a complementary receptor binds to the antigen.</li><li>The helper T cell is stimulated to divide by mitosis and stimulates cytotoxic T cells.</li></ul>",
      "model": "The phagocyte presents the bacterium’s antigen on its cell-surface membrane. A helper T cell with a complementary receptor binds to it and is stimulated to divide by mitosis. The helper T cells then stimulate cytotoxic T cells.",
      "next": "ocr-cellmed-learn-0",
      "teaching": "<p>An antigen is first recognised by a complementary receptor. Cell signalling and clonal expansion link recognition to a larger response.</p>"
    },
    "cm-infected": {
      "route": "challenge",
      "title": "Which cell is attacked?",
      "intro": "<p>Influenza virus infects epithelial cells lining the airways. An infected cell displays viral antigens on its cell-surface membrane. Uninfected cells nearby do not.</p>",
      "prompt": "Why does a cytotoxic T cell kill an infected epithelial cell but not an uninfected one?",
      "kind": "choice",
      "choices": [
        [
          "antigen",
          "Only the infected cell displays a viral antigen complementary to the T cell’s receptor"
        ],
        [
          "noantigen",
          "Uninfected cells have no antigens on their surface"
        ],
        [
          "engulf",
          "The T cell has engulfed the virus, so it recognises the infected cell"
        ],
        [
          "antibody",
          "Antibodies on uninfected cells block the T cell"
        ]
      ],
      "answer": "antigen",
      "hints": [
        "What does the infected cell display that the uninfected cell does not?"
      ],
      "correct": "The receptor on the cytotoxic T cell is complementary to the viral antigen, which only infected cells display. Uninfected cells still have their own (self) antigens.",
      "retry": "All body cells have antigens on their surface. Which antigen is only on the infected cell?",
      "model": "Only the infected cell displays a viral (non-self) antigen complementary to the T cell’s receptor.",
      "next": "cm-divide",
      "teaching": "<p>Infected cells can display antigens associated with the pathogen. T-cell specificity depends on recognition, rather than on attacking every nearby cell.</p>"
    },
    "cm-divide": {
      "route": "challenge",
      "title": "After binding",
      "intro": "<p>A phagocyte engulfs influenza virus and presents its antigens. A helper T cell with a complementary receptor protein binds to the presented antigen.</p>",
      "prompt": "What happens to this helper T cell next?",
      "kind": "choice",
      "choices": [
        [
          "mitosis",
          "It divides by mitosis to form many helper T cells with the same receptor"
        ],
        [
          "bcell",
          "It differentiates into a B cell"
        ],
        [
          "antibody",
          "It secretes antibodies against the virus"
        ],
        [
          "engulf",
          "It engulfs the antigen-presenting cell"
        ]
      ],
      "answer": "mitosis",
      "hints": [
        "How does one selected cell become many cells with the same receptor?"
      ],
      "correct": "The helper T cell is stimulated to divide by mitosis, forming a clone with the same complementary receptor.",
      "retry": "T cells do not secrete antibodies or become B cells. How does one cell become many identical cells?",
      "model": "It is stimulated to divide by mitosis, forming many helper T cells with the same receptor.",
      "next": "cm-rounds",
      "teaching": "<p>Selecting a matching lymphocyte is only the start of a response. Mitosis can increase the number of cells with that specificity.</p>"
    },
    "cm-rounds": {
      "route": "challenge",
      "title": "How many divisions?",
      "intro": "<p>Researchers counted helper T cells specific to one influenza antigen in a sample of blood. The results are simulated.</p><div class=\"immunity-table-scroll\" role=\"region\" tabindex=\"0\" aria-label=\"Helper T cells specific to one influenza antigen\"><table class=\"immunity-table\"><caption>Helper T cells specific to one influenza antigen</caption><thead><tr><th scope=\"col\">Day after infection</th><th scope=\"col\">Cells per µL of blood</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>50</td></tr><tr><th scope=\"row\">7</th><td>3200</td></tr></tbody></table></div>",
      "prompt": "Assume every cell divided into two at the same rate and no cells died. How many rounds of mitosis took place between day 0 and day 7?",
      "kind": "number",
      "answer": 6,
      "tolerance": 0,
      "hints": [
        "Track how the number changes in one division."
      ],
      "correct": "⟦3200|50⟧ = 64, and 2⁶ = 64, so there were 6 rounds of mitosis.",
      "retry": "Work out the factor of increase first, then the power of 2 that gives it.",
      "model": "6: ⟦3200|50⟧ = 64 = 2⁶.",
      "next": "cm-explain",
      "teaching": "<p>One round of mitosis doubles the number of cells. Follow successive doublings rather than treating a doubling as an increase by a fixed number.</p>"
    },
    "cm-explain": {
      "route": "challenge",
      "title": "Explain the increase",
      "intro": "<p>The number of helper T cells specific to this influenza antigen rose only after the virus entered the body.</p>",
      "prompt": "Explain why. (3 marks)",
      "kind": "written",
      "hints": [
        "Start with the phagocyte. Then: which helper T cells bind, and what do they do?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>A phagocyte engulfs the virus and presents its antigens / becomes an antigen-presenting cell.</li><li>Only helper T cells with a receptor complementary to the antigen bind (are selected).</li><li>These helper T cells are stimulated to divide by mitosis (forming a clone).</li></ul><p>Ignore “T cells make antibodies”.</p>",
      "model": "A phagocyte engulfs the virus and presents its antigens on its surface. Only helper T cells with a receptor complementary to this antigen bind to it. They are stimulated to divide by mitosis, so their number increases.",
      "next": "cm-score",
      "teaching": "<p>Antigen recognition is specific. Link the receptor to activation and then to the action of the responding cells.</p>"
    },
    "cm-score": {
      "route": "challenge",
      "title": "Which answer scores more?",
      "intro": "<p>Two students described the role of helper T cells.</p><p><strong>Answer 1:</strong> “Helper T cells make antibodies that destroy the virus.”</p><p><strong>Answer 2:</strong> “Helper T cells stimulate cytotoxic T cells, which kill infected cells, and stimulate B cells to divide into plasma cells that secrete antibodies.”</p>",
      "prompt": "Which is the best judgement?",
      "kind": "choice",
      "choices": [
        [
          "two",
          "Answer 2 scores more, because helper T cells do not make antibodies; they stimulate other cells"
        ],
        [
          "one",
          "Answer 1 scores more, because antibodies are what destroy the virus"
        ],
        [
          "same",
          "They score the same, because both link T cells to antibodies"
        ],
        [
          "neither",
          "Neither scores, because only cytotoxic T cells respond to viruses"
        ]
      ],
      "answer": "two",
      "hints": [
        "Which cells secrete antibodies?"
      ],
      "correct": "Plasma cells secrete antibodies. Helper T cells stimulate cytotoxic T cells, B cells and phagocytes.",
      "retry": "Check which cell actually secretes antibodies.",
      "model": "Answer 2: helper T cells do not make antibodies; they stimulate cytotoxic T cells, B cells and phagocytes.",
      "next": "cm-transplant",
      "teaching": "<p>A causal explanation links a cell’s recognition to its response. Compare each statement with the mechanism rather than selecting familiar vocabulary alone.</p>"
    },
    "cm-transplant": {
      "route": "challenge",
      "title": "A transplanted kidney",
      "intro": "<p>A patient receives a kidney from an unrelated donor. Weeks later, cytotoxic T cells are found attacking cells of the transplanted kidney.</p>",
      "prompt": "Suggest why the patient’s T cells attack the donor kidney. (3 marks)",
      "kind": "written",
      "hints": [
        "What is different about the surface of the donor’s cells? Then follow the cellular response."
      ],
      "criteria": "<p>Mark points:</p><ul><li>The donor’s cells have different proteins / antigens on their surface, recognised as non-self / foreign.</li><li>Helper T cells with complementary receptors bind to these (presented) antigens and divide by mitosis.</li><li>Helper T cells stimulate cytotoxic T cells, which kill the donor cells.</li></ul>",
      "model": "The donor’s cells have different proteins (antigens) on their surface, which are recognised as non-self. Helper T cells with complementary receptors bind to these antigens and divide. They stimulate cytotoxic T cells, which kill the donor kidney cells.",
      "next": "cm-rate",
      "teaching": "<p>Cells from another individual can carry different surface antigens. Recognition of those antigens can activate an immune response.</p>"
    },
    "cm-rate": {
      "route": "challenge",
      "title": "Read the trial",
      "intro": "<p>Ciclosporin is a drug given to transplant patients. It reduces the activation and division of helper T cells. The results below are simulated.</p><div class=\"immunity-table-scroll\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated results one year after a kidney transplant: number of patients out of 100 in each group\"><table class=\"immunity-table\"><caption>Simulated results one year after a kidney transplant: number of patients out of 100 in each group</caption><thead><tr><th scope=\"col\">Group</th><th scope=\"col\">Kidney rejected</th><th scope=\"col\">Serious infection</th></tr></thead><tbody><tr><th scope=\"row\">No ciclosporin</th><td>48</td><td>10</td></tr><tr><th scope=\"row\">Ciclosporin</th><td>15</td><td>30</td></tr></tbody></table></div>",
      "prompt": "By how many percentage points did ciclosporin reduce kidney rejection?",
      "unitLabel": "percentage points",
      "kind": "number",
      "answer": 33,
      "tolerance": 0,
      "hints": [
        "Find the difference between the two rejection percentages."
      ],
      "correct": "48% − 15% = 33 percentage points.",
      "retry": "Subtract the rejection percentage with ciclosporin from the percentage without it.",
      "model": "33 percentage points (48% − 15%).",
      "next": "cm-evaluate",
      "teaching": "<p>A percentage-point difference compares two percentages by subtraction. It is different from expressing a change as a percentage of the starting value.</p>"
    },
    "cm-evaluate": {
      "route": "challenge",
      "title": "Evaluate the claim",
      "intro": "<div class=\"immunity-table-scroll\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated results one year after a kidney transplant: number of patients out of 100 in each group\"><table class=\"immunity-table\"><caption>Simulated results one year after a kidney transplant: number of patients out of 100 in each group</caption><thead><tr><th scope=\"col\">Group</th><th scope=\"col\">Kidney rejected</th><th scope=\"col\">Serious infection</th></tr></thead><tbody><tr><th scope=\"row\">No ciclosporin</th><td>48</td><td>10</td></tr><tr><th scope=\"row\">Ciclosporin</th><td>15</td><td>30</td></tr></tbody></table></div><p>A student concludes: “Every transplant patient should be given ciclosporin.”</p>",
      "prompt": "Use the data and your knowledge of helper T cells to evaluate this conclusion. (4 marks)",
      "kind": "written",
      "hints": [
        "What does ciclosporin reduce? What else do helper T cells do?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>For: rejection fell from 48% to 15% / by 33 percentage points.</li><li>Explanation: fewer helper T cells divide, so fewer cytotoxic T cells are stimulated to kill donor cells.</li><li>Against: serious infections rose from 10% to 30%.</li><li>Explanation: fewer helper T cells, so less stimulation of cytotoxic T cells, B cells and phagocytes against pathogens.</li><li>Against: simulated data / one trial / no repeats or statistical test.</li></ul><p>Any four, including at least one point for and one against.</p>",
      "model": "Ciclosporin reduced rejection from 48% to 15%, because fewer helper T cells divide and stimulate cytotoxic T cells to kill donor cells. But serious infections rose from 10% to 30%, because helper T cells also stimulate cytotoxic T cells, B cells and phagocytes against pathogens. The data are simulated from one trial, so the benefit must be weighed against the infection risk for each patient.",
      "next": "ocr-cellmed-apply-0",
      "teaching": "<p>An immunosuppressant can reduce a harmful response as well as useful immune defence. Use the data and the mechanism to weigh benefit against risk.</p>"
    },
    "ocr-cellmed-learn-0": {
      "route": "learn",
      "title": "Lymphocytes and signals",
      "intro": "<p>Lymphocytes have a large nucleus and relatively little cytoplasm. Receptors on their cell-surface membranes bind complementary antigens. T helper cells release interleukins: signalling molecules that stimulate other immune cells.</p>",
      "prompt": "What is the role of an interleukin released by a T helper cell?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "Signalling to other immune cells."
        ],
        [
          "1",
          "Binding oxygen for transport."
        ],
        [
          "2",
          "Forming the mesh of a clot."
        ],
        [
          "3",
          "Breaking down engulfed material."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>Interleukins are cell-signalling molecules.</p>",
      "correct": "Interleukins are cell-signalling molecules.",
      "retry": "Compare the options with the explanation.",
      "model": "Signalling to other immune cells.",
      "next": "ocr-cellmed-learn-1"
    },
    "ocr-cellmed-learn-1": {
      "route": "learn",
      "title": "Selection and expansion",
      "intro": "<p>A lymphocyte with a complementary receptor is selected by an antigen. Activation and repeated mitosis produce a clone of cells with the same specificity. T killer cells destroy infected body cells; T memory cells can persist.</p>",
      "prompt": "What does clonal expansion of an activated lymphocyte produce?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "Cells with the same antigen specificity."
        ],
        [
          "1",
          "Cells with a receptor for every antigen."
        ],
        [
          "2",
          "Only cells with new receptor specificities."
        ],
        [
          "3",
          "Cells selected without antigen recognition."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>Mitosis produces a clone with the specificity of the selected cell.</p>",
      "correct": "Mitosis produces a clone with the specificity of the selected cell.",
      "retry": "Compare the options with the explanation.",
      "model": "Cells with the same antigen specificity.",
      "next": "ocr-cellmed-learn-2"
    },
    "ocr-cellmed-learn-2": {
      "route": "learn",
      "title": "Autoimmune disease",
      "intro": "<p>In an autoimmune disease, the immune system attacks the body’s own cells or tissues. Rheumatoid arthritis is an example: an immune response damages joint tissues. Not every form of arthritis is autoimmune.</p>",
      "prompt": "Which feature makes rheumatoid arthritis autoimmune?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "An immune response against the body’s own tissues."
        ],
        [
          "1",
          "An immune response against foreign bacterial antigens."
        ],
        [
          "2",
          "Reduced movement caused only by mechanical wear."
        ],
        [
          "3",
          "A response against an antigen in a vaccine."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>Autoimmunity involves a response against self tissues.</p>",
      "correct": "Autoimmunity involves a response against self tissues.",
      "retry": "Compare the options with the explanation.",
      "model": "An immune response against the body’s own tissues.",
      "next": null
    },
    "ocr-cellmed-apply-0": {
      "route": "challenge",
      "title": "Apply the ideas",
      "intro": "",
      "prompt": "A drug reduces interleukin signalling from helper T cells. Explain why this may reduce both cell-mediated and humoral responses.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological mechanism."
      ],
      "teaching": "<p>Helper T cells coordinate responses by cell signalling. Follow the consequences for each responding cell type.</p>",
      "criteria": "<ul><li>Less stimulation of T killer cells can reduce destruction of infected cells.</li><li>Less stimulation of B cells can reduce clonal expansion and plasma-cell production.</li></ul>",
      "model": "<ul><li><strong>Less stimulation of T killer cells can reduce destruction of infected cells.</strong></li><li><strong>Less stimulation of B cells can reduce clonal expansion and plasma-cell production.</strong></li></ul>",
      "next": null
    }
  },
  "learnIds": [
    "learn-recognition",
    "learn-cyto",
    "learn-cm-apply",
    "ocr-cellmed-learn-0",
    "ocr-cellmed-learn-1",
    "ocr-cellmed-learn-2"
  ],
  "challengeIds": [
    "cm-infected",
    "cm-divide",
    "cm-rounds",
    "cm-explain",
    "cm-score",
    "cm-transplant",
    "cm-rate",
    "cm-evaluate",
    "ocr-cellmed-apply-0"
  ],
  "concept": {
    "id": "cellmed",
    "title": "Cell-mediated immunity",
    "spec": "OCR H420 4.1.1(f,g,k)",
    "needs": [],
    "key": [
      "The response of <b>T lymphocytes</b> to a foreign antigen presented on a body cell is the <b>cellular response</b>.",
      "After phagocytosis, the phagocyte <b>presents</b> the antigens on its surface (an antigen-presenting cell).",
      "A <b>helper T cell</b> with a complementary <b>receptor protein</b> binds to the antigen. It is stimulated to divide by mitosis.",
      "Helper T cells stimulate <b>cytotoxic T cells</b> (which kill infected cells), <b>B cells</b> (which divide and differentiate into plasma cells that secrete antibodies) and phagocytes (which engulf pathogens).",
      "Lymphocytes have a large nucleus and relatively little cytoplasm. Receptors on their cell-surface membranes bind complementary antigens. T helper cells release interleukins: signalling molecules that stimulate other immune cells.",
      "A lymphocyte with a complementary receptor is selected by an antigen. Activation and repeated mitosis produce a clone of cells with the same specificity. T killer cells destroy infected body cells; T memory cells can persist.",
      "In an autoimmune disease, the immune system attacks the body’s own cells or tissues. Rheumatoid arthritis is an example: an immune response damages joint tissues. Not every form of arthritis is autoimmune."
    ],
    "gate": "Use the biological mechanism to explain the evidence.",
    "st": 2
  },
  "family": {
    "id": "a2cellmed",
    "title": "T lymphocytes and the cellular response",
    "topics": [
      "a2"
    ],
    "papers": [
      "p1",
      "p3"
    ],
    "principle": "A phagocyte presents antigens. The helper T cell with a complementary receptor binds and divides by mitosis to form a clone. The clone stimulates phagocytes, B cells (which divide and differentiate into plasma cells that secrete antibodies) and cytotoxic T cells.",
    "figureFamily": "tcell",
    "keyFigure": 1,
    "stepFigures": [
      null,
      0,
      1,
      2,
      3
    ],
    "stepHeadings": [
      "",
      "Antigen presentation",
      "A matching helper T cell",
      "Clonal expansion",
      "What the clone does"
    ],
    "model": [
      "",
      "After a phagocyte engulfs a pathogen, it puts the pathogen's antigens on its own cell-surface membrane. It is now an antigen-presenting cell.",
      "Each T cell has receptors of one shape. Only the helper T cell with a receptor complementary to the presented antigen binds to it and is activated.",
      "The activated helper T cell divides by mitosis to make a clone of identical helper T cells, all with the same receptor.",
      "The cloned helper T cells stimulate phagocytes to engulf more pathogens, and stimulate B cells, which divide and become plasma cells that secrete antibodies. They also activate cytotoxic T cells, which kill infected body cells using perforin."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "What is an antigen?",
        "options": [
          [
            "A molecule, often a protein, that triggers an immune response",
            ""
          ],
          [
            "A protein made by B cells to destroy pathogens",
            "That describes an antibody."
          ],
          [
            "A white blood cell that engulfs pathogens",
            "That describes a phagocyte."
          ]
        ],
        "answer": 0,
        "why": "Antigens are molecules, often proteins on cell surfaces, that cause an immune response.",
        "hints": [
          "Antigens are found on the surface of cells and pathogens."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "What does an antigen-presenting cell display?",
        "options": [
          [
            "Antibodies",
            "Antibodies are made by plasma cells."
          ],
          [
            "The pathogen's antigens",
            ""
          ],
          [
            "Its own receptor for T cells",
            "It displays antigens; T cells have the receptors."
          ]
        ],
        "answer": 1,
        "why": "It displays antigens from the pathogen it engulfed.",
        "hints": [
          "What did it take from the pathogen?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why is only one type of helper T cell activated?",
        "options": [
          [
            "Only its receptor is complementary to the antigen",
            ""
          ],
          [
            "It is the only T cell in the blood",
            "There are millions of T cells with different receptors."
          ],
          [
            "It has engulfed the pathogen",
            "Phagocytes engulf pathogens; T cells do not."
          ],
          [
            "Its receptors change shape to fit every antigen",
            "Each helper T cell has one receptor shape. Only the cell with a complementary receptor is activated."
          ]
        ],
        "answer": 0,
        "why": "Binding needs a receptor that is complementary to that antigen.",
        "hints": [
          "Think about shape."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "By which process does the activated T cell divide?",
        "options": [
          [
            "Meiosis",
            "Meiosis makes gametes. A clone needs identical cells."
          ],
          [
            "Mitosis",
            ""
          ],
          [
            "Binary fission",
            "Binary fission is how bacteria divide."
          ]
        ],
        "answer": 1,
        "why": "Mitosis makes genetically identical cells, so the clone shares the receptor.",
        "hints": [
          "The new cells are identical."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which cells kill body cells infected with a virus?",
        "options": [
          [
            "Helper T cells",
            "Helper T cells stimulate other cells; they do not kill infected cells."
          ],
          [
            "Plasma cells",
            "Plasma cells secrete antibodies."
          ],
          [
            "Cytotoxic T cells",
            ""
          ]
        ],
        "answer": 2,
        "why": "Cytotoxic T cells kill infected cells by making holes in them with perforin.",
        "hints": [
          "Compare direct action on infected cells with stimulating other cells or secreting antibodies."
        ]
      }
    ],
    "tasks": [
      {
        "kind": "choice",
        "guided": true,
        "prompt": "Which cell first presents a pathogen's antigens to helper T cells?",
        "options": [
          "A phagocyte",
          "A plasma cell",
          "A cytotoxic T cell"
        ],
        "answer": 0,
        "hints": [
          "Which cell engulfs the pathogen?"
        ],
        "why": "A phagocyte engulfs the pathogen and displays its antigens."
      },
      {
        "kind": "choice",
        "prompt": "Put the cellular response in order. What happens straight after a helper T cell binds a presented antigen?",
        "options": [
          "It divides by mitosis to form a clone",
          "It engulfs the pathogen",
          "It releases perforin"
        ],
        "answer": 0,
        "hints": [
          "Consider the role of a helper T cell and how its numbers change after activation."
        ],
        "why": "The activated helper T cell undergoes clonal expansion before stimulating other cells."
      },
      {
        "kind": "writing",
        "prompt": "Describe the role of helper T cells in the cellular response.",
        "hints": [
          "How is a helper T cell activated, and what effects can it have on other immune cells?"
        ],
        "points": [
          "A helper T cell with a complementary receptor binds to an antigen on an antigen-presenting cell.",
          "It is activated and divides by mitosis to form a clone.",
          "The clone stimulates phagocytes to engulf pathogens.",
          "It stimulates B cells to divide and secrete antibodies, and activates cytotoxic T cells."
        ]
      }
    ],
    "catchup": "a2-cellmed",
    "misconception": "Confusing helper T cells, which stimulate other cells, with cytotoxic T cells, which kill infected cells.",
    "specification": "3.2.4",
    "schemaVersion": 1
  },
  "takeHome": [
    "Lymphocytes have a large nucleus and relatively little cytoplasm. Receptors on their cell-surface membranes bind complementary antigens. T helper cells release interleukins: signalling molecules that stimulate other immune cells.",
    "A lymphocyte with a complementary receptor is selected by an antigen. Activation and repeated mitosis produce a clone of cells with the same specificity. T killer cells destroy infected body cells; T memory cells can persist.",
    "In an autoimmune disease, the immune system attacks the body’s own cells or tissues. Rheumatoid arthritis is an example: an immune response damages joint tissues. Not every form of arthritis is autoimmune."
  ],
  "sourceConcept": {
    "id": "cellmed",
    "title": "T lymphocytes and the cellular response",
    "spec": "3.2.4",
    "needs": [
      "phago"
    ],
    "key": [
      "The response of <b>T lymphocytes</b> to a foreign antigen presented on a body cell is the <b>cellular response</b>.",
      "After phagocytosis, the phagocyte <b>presents</b> the antigens on its surface (an antigen-presenting cell).",
      "A <b>helper T cell</b> with a complementary <b>receptor protein</b> binds to the antigen. It is stimulated to divide by mitosis.",
      "Helper T cells stimulate <b>cytotoxic T cells</b> (which kill infected cells), <b>B cells</b> (which divide and differentiate into plasma cells that secrete antibodies) and phagocytes (which engulf pathogens)."
    ],
    "gate": "The helper T cell is the link between phagocytosis and the humoral response; HIV can reduce the number of helper T cells.",
    "st": 3,
    "qs": []
  },
  "notes": [
    "Lymphocytes have a large nucleus and relatively little cytoplasm. Receptors on their cell-surface membranes bind complementary antigens. T helper cells release interleukins: signalling molecules that stimulate other immune cells.",
    "A lymphocyte with a complementary receptor is selected by an antigen. Activation and repeated mitosis produce a clone of cells with the same specificity. T killer cells destroy infected body cells; T memory cells can persist.",
    "In an autoimmune disease, the immune system attacks the body’s own cells or tissues. Rheumatoid arthritis is an example: an immune response damages joint tissues. Not every form of arthritis is autoimmune."
  ],
  "opening": null
};
