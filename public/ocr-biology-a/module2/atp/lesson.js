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
    "gate": "ATP links biological molecules with photosynthesis, respiration and muscle contraction.",
    "st": 2,
    "qs": []
  },
  "takeHome": [
    "Energy is transferred or released, not created; ATP hydrolysis can be coupled to energy-requiring processes.",
    "ATP contains adenine, ribose and three phosphate groups; ADP has two phosphate groups.",
    "Phosphorylation transfers a phosphate group to another compound, often making it more reactive.",
    "ATP is regenerated from ADP and phosphate by condensation, including via ATP synthase."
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
        "teaching": "<ul><li>A nucleotide contains a pentose sugar, a nitrogenous base and one or more phosphate groups.</li><li>RNA and DNA nucleotides have different sugars. Nucleotides can also differ in the number of phosphate groups they carry.</li></ul>",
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
        "teaching": "<ul><li>Hydrolysis uses water to split a molecule; synthesis builds a larger molecule from smaller parts.</li><li>Enzymes catalyse specific reactions. Their names often describe the reaction they catalyse.</li></ul>",
        "next": "at-turnover"
      },
      "at-turnover": {
        "route": "challenge",
        "title": "Turnover of ATP",
        "intro": "<p>In an illustrative calculation, a resting adult uses the equivalent of 40 kg of ATP per day and has an ATP pool of 0.25 kg. Assume the pool size stays constant.</p>",
        "prompt": "How many equivalent ATP-pool turnovers does this represent per day?",
        "kind": "number",
        "answer": 160,
        "tolerance": 0,
        "unitLabel": "times",
        "hints": [
          "⟦40|0.25⟧."
        ],
        "correct": "40 ÷ 0.25 = 160 equivalent pool turnovers per day. This is an average comparison, not a count for each individual molecule.",
        "retry": "Divide the daily amount used by the assumed constant pool size.",
        "model": "160 equivalent pool turnovers per day.",
        "teaching": "<ul><li>Divide the total amount used by the size of the pool to compare them.</li><li>For example, 12 kg used from a 3 kg pool represents four equivalent pool turnovers.</li></ul>",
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
        "teaching": "<ul><li>Moving a substance against its concentration gradient requires an energy source.</li><li>Transport proteins can change shape during their cycle; the change can alter which side of the membrane they face.</li></ul>",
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
        "teaching": "<ul><li>Cells continually regenerate ATP rather than relying on a large store.</li><li>Enzymes are specific: an enzyme that builds a molecule need not be the one that breaks it down.</li></ul>",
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
            "It can make glucose more reactive for subsequent reactions"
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
        "correct": "Phosphorylation can make glucose more reactive for subsequent reactions.",
        "retry": "Consider how adding phosphate can change glucose for the next reaction.",
        "model": "It can make glucose more reactive for subsequent reactions.",
        "teaching": "<ul><li>Phosphorylation adds a phosphate group to a molecule.</li><li>For example, phosphorylation can alter the activity of a protein. The effect depends on the molecule involved.</li></ul>",
        "next": "at-evaluate"
      },
      "at-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A supplement company sells a tablet containing 0.4 g of ATP, claiming: “Taking ATP gives your muscles instant energy.” For this simplified example, assume the ATP in the tablet is hydrolysed before it can be absorbed intact. Compare this with an illustrative daily ATP turnover of 40 kg.</p>",
        "prompt": "Evaluate the company’s claim. (3 marks)",
        "kind": "written",
        "hints": [
          "Under the stated assumption, can the tablet’s ATP reach the muscles intact? How does the tablet amount compare with daily turnover?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Under the stated assumption the tablet’s ATP is hydrolysed before absorption, so it does not reach the muscles intact.</li><li>Muscle cells resynthesise ATP from ADP and Pi, including through respiration.</li><li>0.4 g is tiny compared with 40 kg of daily turnover; the claim gives no evidence of an instant effect.</li></ul><p>Any three.</p>",
        "model": "Under the stated assumption, ATP in the tablet is hydrolysed before absorption and does not reach the muscles intact. Muscle cells resynthesise ATP from ADP and Pi, including through respiration. The 0.4 g tablet is tiny compared with the illustrative 40 kg daily turnover, and no evidence is given for the instant-effect claim.",
        "teaching": "<ul><li>Evaluate a claim by asking whether the substance reaches its target and whether an effect has been measured.</li><li>Before comparing quantities, express them in the same units: 2 kg is 2,000 g.</li></ul>",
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
