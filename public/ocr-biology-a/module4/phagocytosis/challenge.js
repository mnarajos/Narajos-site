/* Hidden OCR working copy of the original Challenge. */
window.OcrCellChallenge = {
  "teaching": "<p>Surface molecules can help the immune system recognise pathogens, foreign cells, abnormal cells and toxins. An antigen is a molecule, often a protein on a cell surface, that is recognised by the immune system and can trigger a specific immune response. If a pathogen’s antigens change, existing memory cells may recognise it less well. In phagocytosis, a phagocyte engulfs a pathogen into a phagosome; a lysosome fuses with it and its hydrolytic enzymes digest the pathogen. Lysosomes contain hydrolytic enzymes like lysozyme.</p>",
  "tasks": {
    "ph-antigen": {
      "route": "challenge",
      "title": "What is an antigen?",
      "intro": "<p>A doctor says a bacterium has “antigens on its surface”.</p>",
      "prompt": "What is an antigen?",
      "kind": "choice",
      "choices": [
        [
          "right",
          "A molecule, often a protein on a cell surface, recognised by the immune system that can trigger a specific immune response"
        ],
        [
          "antibody",
          "A protein made by white blood cells to destroy pathogens"
        ],
        [
          "toxin",
          "Any poison made by a bacterium"
        ],
        [
          "cell",
          "A type of white blood cell"
        ]
      ],
      "answer": "right",
      "hints": [
        "Think about recognition by the immune system and what can follow."
      ],
      "correct": "An antigen is recognised by the immune system and can trigger a specific immune response.",
      "retry": "Antibodies are proteins made in response to antigens.",
      "model": "A molecule, often a protein on a cell surface, recognised by the immune system that can trigger a specific immune response.",
      "next": "ph-order"
    },
    "ph-order": {
      "route": "challenge",
      "title": "Phagocytosis in order",
      "intro": "<figure class=\"osm-figure lesson-challenge-figure lesson-challenge-photo\" style=\"margin:1rem 0;width:100%;max-width:22rem\"><img src=\"/assets/catchup-photos/phagocytosis-tem.webp\" width=\"640\" height=\"589\" alt=\"Transmission electron micrograph of a white blood cell. A large, dark, rounded cell sits inside its cytoplasm, surrounded by a membrane.\" loading=\"lazy\" style=\"display:block;width:100%;height:auto;border-radius:6px\"><figcaption style=\"font-size:.8rem\">Dr Jeremy Skepper, Wellcome Collection. CC BY 4.0.</figcaption></figure><p>The electron micrograph shows a phagocyte that has engulfed another cell. Separately, consider a phagocyte engulfing a bacterium. Four events: (P) a lysosome fuses with the phagosome; (Q) the phagocyte engulfs the bacterium; (R) enzymes hydrolyse the bacterium; (S) the bacterium is enclosed in a phagosome.</p>",
      "prompt": "What is the correct order?",
      "kind": "choice",
      "choices": [
        [
          "right",
          "Q, S, P, R"
        ],
        [
          "w1",
          "S, Q, R, P"
        ],
        [
          "w2",
          "Q, P, S, R"
        ],
        [
          "w3",
          "P, Q, S, R"
        ]
      ],
      "answer": "right",
      "hints": [
        "Engulf first; enzymes act last."
      ],
      "correct": "Engulf, enclose in a phagosome, lysosome fuses, enzymes hydrolyse the bacterium.",
      "retry": "The lysosome fuses with the phagosome after the bacterium is enclosed.",
      "model": "Q, S, P, R.",
      "next": "ph-rate"
    },
    "ph-rate": {
      "route": "challenge",
      "title": "How many bacteria?",
      "intro": "<p>In a simulated experiment, one phagocyte engulfed 6 bacteria in 15 minutes. Assume 50 phagocytes each continue at that same constant rate for one hour.</p>",
      "prompt": "At this rate, how many bacteria would 50 phagocytes engulf in one hour?",
      "kind": "number",
      "answer": 1200,
      "tolerance": 0,
      "unitLabel": "bacteria",
      "hints": [
        "One phagocyte: 6 × 4 per hour."
      ],
      "correct": "6 × 4 = 24 per hour; 24 × 50 = 1,200 bacteria.",
      "retry": "Find the rate per hour for one phagocyte first.",
      "model": "1,200.",
      "next": "ph-transplant"
    },
    "ph-transplant": {
      "route": "challenge",
      "title": "Transplant rejection",
      "intro": "<p>A patient receives a kidney whose surface antigens differ from their own. Their immune system attacks the kidney.</p>",
      "prompt": "Explain why the patient’s immune system recognises the donated kidney as foreign. (2 marks)",
      "kind": "written",
      "hints": [
        "What is on the surface of the donor’s cells?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>The donor’s cells have different (surface) proteins / antigens from the patient’s.</li><li>The immune system recognises these as non-self / foreign antigens, triggering a response.</li></ul>",
      "model": "The donor’s cells carry surface proteins that differ from the patient’s own. The immune system recognises these as foreign (non-self) antigens and responds against the kidney.",
      "next": "ph-flu"
    },
    "ph-flu": {
      "route": "challenge",
      "title": "A new flu strain",
      "intro": "<p>Influenza viruses can change their surface antigens over time.</p>",
      "prompt": "Explain why someone who had flu last year can catch flu again this year. (2 marks)",
      "kind": "written",
      "hints": [
        "Use the idea of antigen variability."
      ],
      "criteria": "<p>Possible points:</p><ul><li>The virus’s antigens have changed (antigen variability).</li><li>Memory cells from an earlier infection may recognise the new antigens less effectively, so the secondary response can be reduced or delayed.</li></ul>",
      "model": "If the virus’s surface antigens have changed sufficiently, existing memory cells may recognise the new strain less effectively. The secondary response can be reduced or delayed, so the person may become ill again.",
      "next": "ph-lysosome"
    },
    "ph-lysosome": {
      "route": "challenge",
      "title": "Lysosome enzymes",
      "intro": "<p>In a simplified example, phagocytes engulf bacteria normally, but their lysosomes lack working enzymes. Assume lysosomal digestion is the main way these bacteria are destroyed in the cells.</p>",
      "prompt": "Which outcome is most likely?",
      "kind": "choice",
      "choices": [
        [
          "survive",
          "Engulfed bacteria are less effectively broken down and may persist"
        ],
        [
          "none",
          "Phagocytes cannot engulf bacteria"
        ],
        [
          "more",
          "Bacteria are destroyed faster"
        ],
        [
          "antigen",
          "Bacteria lose their antigens"
        ]
      ],
      "answer": "survive",
      "hints": [
        "Which step needs lysosome enzymes?"
      ],
      "correct": "Lysosomal enzymes normally help digest bacteria inside the phagosome. Under the stated assumption, the bacteria are less effectively broken down and may persist.",
      "retry": "Engulfing still happens.",
      "model": "Engulfed bacteria are less effectively broken down and may persist.",
      "next": "ph-evaluate"
    },
    "ph-evaluate": {
      "route": "challenge",
      "title": "Evaluate the claim",
      "intro": "<p>Researchers counted live bacteria in two samples of blood (simulated).</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bacteria in blood samples\"><table><caption>Live bacteria per cm³</caption><thead><tr><th scope=\"col\">Time / min</th><th scope=\"col\">With phagocytes</th><th scope=\"col\">Phagocytes removed</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>1,000</td><td>1,000</td></tr><tr><th scope=\"row\">60</th><td>200</td><td>950</td></tr></tbody></table></div>",
      "prompt": "A student concludes: “Phagocytes kill 80% of bacteria in an hour in every person.” Evaluate this conclusion. (3 marks)",
      "kind": "written",
      "hints": [
        "Calculate the percentage, then think about what the data cover."
      ],
      "criteria": "<p>Possible points:</p><ul><li>With phagocytes, the count fell from 1,000 to 200 per cm³, an 80% fall.</li><li>The comparison without phagocytes fell from 1,000 to 950, consistent with an effect of phagocytes, but other differences between samples could matter.</li><li>These simulated data do not establish the result for every person; controlled repeats and more samples would strengthen the evidence.</li></ul>",
      "model": "With phagocytes the count fell by 80%, compared with 5% without them. The comparison is consistent with a role for phagocytes, but other differences between the samples could matter. Simulated data from one comparison do not establish the same result for every person; controlled repeats and more samples are needed.",
      "next": null
    }
  },
  "first": "ph-antigen"
};
