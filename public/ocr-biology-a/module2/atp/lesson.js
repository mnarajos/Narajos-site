/* OCR Biology A: hidden working copy; scientific review is in progress. */
window.OcrAtpCopy = {
  "concept": {
    "id": "atp",
    "title": "ATP",
    "spec": "OCR H420 2.1.3(c)",
    "needs": [
      "nucleic"
    ],
    "key": [
      "A molecule of adenosine triphosphate (<b>ATP</b>) is a nucleotide derivative, formed from a molecule of <b>ribose</b>, a molecule of <b>adenine</b> and three <b>phosphate groups</b>. <b>ADP</b> (adenosine diphosphate) also contains ribose and adenine, but has two phosphate groups.",
      "Hydrolysis of ATP to ADP and an inorganic phosphate (Pi) is catalysed by <b>ATP hydrolase</b>. It can be coupled to energy-requiring reactions in cells. For example, the sodium–potassium pump uses ATP directly to move ions against their concentration gradients.",
      "A phosphate group can be transferred from ATP to another compound, <b>phosphorylating</b> it and often making it more reactive.",
      "ATP can be resynthesised by condensation of ADP and Pi, catalysed by <b>ATP synthase</b> during oxidative phosphorylation or photophosphorylation. Other reactions also regenerate ATP."
    ],
    "gate": "ATP links topic 1 to photosynthesis and respiration in topic 5 and to muscle contraction in topic 6.",
    "st": 2,
    "qs": []
  },
  "takeHome": [
    "ATP is a nucleotide derivative made of ribose, adenine and three phosphate groups. ADP has the same sugar and base, with two phosphate groups.",
    "ATP hydrolysis can be coupled to energy-requiring reactions. ATP can transfer a phosphate group to another compound, often making it more reactive.",
    "ATP synthase resynthesises ATP by condensation of ADP and Pi during oxidative phosphorylation or photophosphorylation; other reactions also regenerate ATP.",
    "ATP hydrolase hydrolyses ATP to ADP and Pi; ATP can transfer a phosphate group to another compound."
  ],
  "challenge": {
    "teaching": "<p>ATP is a nucleotide derivative: ribose, adenine and three phosphate groups. ATP hydrolase hydrolyses ATP to ADP and inorganic phosphate (Pi); this can be coupled to energy-requiring reactions. ATP can transfer a phosphate group to other compounds, often making them more reactive. ATP synthase resynthesises ATP from ADP and Pi during oxidative phosphorylation and photophosphorylation; other reactions can also regenerate ATP.</p>",
    "tasks": {
      "at-parts": {
        "route": "challenge",
        "title": "What is ATP made of?",
        "intro": "<p>ATP stands for adenosine triphosphate.</p>",
        "prompt": "Which components make up one ATP molecule?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "Ribose, adenine and three phosphate groups"
          ],
          [
            "deoxy",
            "Deoxyribose, adenine and three phosphate groups"
          ],
          [
            "glu",
            "Glucose, adenine and three phosphate groups"
          ],
          [
            "one",
            "Ribose, adenine and one phosphate group"
          ]
        ],
        "answer": "right",
        "hints": [
          "ATP is related to an RNA nucleotide."
        ],
        "correct": "ATP = ribose + adenine + three phosphate groups.",
        "retry": "ATP contains ribose, as in RNA.",
        "model": "Ribose, adenine, three phosphates.",
        "next": "at-enzyme"
      },
      "at-enzyme": {
        "route": "challenge",
        "title": "Name the enzyme",
        "intro": "<p>A muscle cell releases energy from ATP for contraction.</p>",
        "prompt": "Which enzyme catalyses the reaction ATP → ADP + Pi?",
        "kind": "choice",
        "choices": [
          [
            "hyd",
            "ATP hydrolase"
          ],
          [
            "syn",
            "ATP synthase"
          ],
          [
            "poly",
            "DNA polymerase"
          ],
          [
            "lip",
            "Lipase"
          ]
        ],
        "answer": "hyd",
        "hints": [
          "The reaction uses water to break a bond."
        ],
        "correct": "ATP hydrolase catalyses hydrolysis of ATP to ADP and Pi.",
        "retry": "ATP synthase makes ATP.",
        "model": "ATP hydrolase.",
        "next": "at-turnover"
      },
      "at-turnover": {
        "route": "challenge",
        "title": "Turnover of ATP",
        "intro": "<p>A resting adult uses about 40 kg of ATP per day, but the body contains only about 0.25 kg of ATP at any time.</p>",
        "prompt": "On average, how many times is each ATP molecule resynthesised per day?",
        "kind": "number",
        "answer": 160,
        "tolerance": 0,
        "unitLabel": "times",
        "hints": [
          "⟦40|0.25⟧."
        ],
        "correct": "⟦40|0.25⟧ = 160 times per day.",
        "retry": "Divide the daily use by the amount present.",
        "model": "160 times.",
        "next": "at-pump"
      },
      "at-pump": {
        "route": "challenge",
        "title": "Coupled reaction",
        "intro": "<p>The sodium–potassium pump in a nerve cell moves Na⁺ and K⁺ ions against their concentration gradients. It uses ATP directly.</p>",
        "prompt": "Explain how ATP allows the pump to move ions against their concentration gradients. (2 marks)",
        "kind": "written",
        "hints": [
          "What happens to ATP, and how is its energy used?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>ATP transfers a phosphate group to the pump during its cycle.</li><li>The coupled changes in the pump drive ion movement against the gradients.</li></ul>",
        "model": "ATP is hydrolysed and a phosphate group is transferred to the pump. This is coupled to changes in the pump’s shape that move sodium and potassium ions against their gradients; phosphate is released later in the cycle.",
        "next": "at-synth"
      },
      "at-synth": {
        "route": "challenge",
        "title": "Making ATP",
        "intro": "<p>In a plant cell, ATP is made in chloroplasts and mitochondria.</p>",
        "prompt": "Which statement about ATP synthesis is correct?",
        "kind": "choice",
        "choices": [
          [
            "cond",
            "ADP and Pi join by condensation, catalysed by ATP synthase"
          ],
          [
            "hyd",
            "ADP and Pi join by hydrolysis, catalysed by ATP hydrolase"
          ],
          [
            "store",
            "ATP is made in advance and stored in large amounts"
          ],
          [
            "protein",
            "ATP is made from amino acids"
          ]
        ],
        "answer": "cond",
        "hints": [
          "Joining two molecules releases water."
        ],
        "correct": "ATP synthase catalyses the condensation of ADP and Pi during photosynthesis and respiration.",
        "retry": "Hydrolysis breaks bonds; synthesis joins them.",
        "model": "Condensation of ADP and Pi by ATP synthase.",
        "next": "at-phos"
      },
      "at-phos": {
        "route": "challenge",
        "title": "Phosphorylation",
        "intro": "<p>Glucose entering a cell is phosphorylated by transfer of a phosphate group from ATP.</p>",
        "prompt": "Suggest why phosphorylating glucose is useful to the cell.",
        "kind": "choice",
        "choices": [
          [
            "react",
            "It makes the glucose more reactive"
          ],
          [
            "store",
            "It turns glucose into a lipid"
          ],
          [
            "less",
            "It makes glucose less reactive"
          ],
          [
            "dna",
            "It adds glucose to DNA"
          ]
        ],
        "answer": "react",
        "hints": [
          "The key point says what phosphorylation often does."
        ],
        "correct": "Adding phosphate often makes a compound more reactive, so it can take part in the next reaction.",
        "retry": "Phosphorylation usually increases reactivity.",
        "model": "It makes glucose more reactive.",
        "next": "at-evaluate"
      },
      "at-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A supplement company sells ATP tablets, claiming: “Taking ATP gives your muscles instant energy.” When swallowed, ATP is hydrolysed in the gut.</p>",
        "prompt": "Evaluate the company’s claim. (3 marks)",
        "kind": "written",
        "hints": [
          "Will the ATP reach the muscles intact? How much ATP does the body make anyway?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>ATP is hydrolysed in the gut, so little or no intact ATP reaches the muscles.</li><li>Cells make their own ATP from ADP and Pi by respiration; ATP is resynthesised continuously (very large amounts per day).</li><li>A tablet’s ATP is tiny compared with daily turnover; no evidence of an effect is given.</li></ul><p>Any three.</p>",
        "model": "Swallowed ATP is hydrolysed in the gut, so it will not reach the muscles intact. Muscle cells make their own ATP by respiration, recycling ADP and Pi many times a day, and a tablet holds only a tiny amount compared with this. No evidence is given, so the claim is not supported.",
        "next": null
      }
    },
    "ids": [
      "at-parts",
      "at-enzyme",
      "at-turnover",
      "at-pump",
      "at-synth",
      "at-phos",
      "at-evaluate"
    ],
    "previousTask": {
      "at-enzyme": "at-parts",
      "at-turnover": "at-enzyme",
      "at-pump": "at-turnover",
      "at-synth": "at-pump",
      "at-phos": "at-synth",
      "at-evaluate": "at-phos"
    }
  }
};
