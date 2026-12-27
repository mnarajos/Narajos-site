/* OCR Biology A: hidden working copy; scientific review is in progress. */
window.OcrMitosisCopy = {
  "concept": {
    "id": "mitosis",
    "title": "Mitosis and the cell cycle",
    "spec": "OCR H420 2.1.6(a–e)",
    "needs": [
      "euk"
    ],
    "key": [
      "Not all cells in a multicellular organism keep the ability to divide. Those that do follow the <b>cell cycle</b>.",
      "During <b>interphase</b>, a cell grows in G1, replicates its DNA in S and prepares for division in G2. After replication, each chromosome consists of two sister chromatids joined at a centromere.",
      "Mitosis has four stages: <b>prophase</b> (chromosomes condense, nuclear envelope breaks down, spindle forms), <b>metaphase</b> (chromosomes line up at the equator, attached to spindle fibres), <b>anaphase</b> (centromeres divide; chromatids are pulled to opposite poles) and <b>telophase</b> (nuclear envelopes reform). <b>Cytokinesis</b> then divides the cytoplasm.",
      "Mitosis followed by cytokinesis normally produces two genetically identical daughter cells; mutations can occur.",
      "Uncontrolled cell division can lead to tumours and cancers. Many cancer treatments control the rate of cell division.",
      "Prokaryotic cells divide by <b>binary fission</b>. Viruses do not divide: the host cell replicates them.",
      "Cell-cycle <b>checkpoints</b> regulate whether the cell proceeds. They can check for DNA damage, completion of DNA replication and attachment of chromosomes to the spindle before separation.",
      "In animal cells, centrosomes containing <b>centrioles</b> move apart and help organise the spindle. During cytokinesis the cell surface membrane pinches in. Most plant cells organise the spindle without centrioles; a cell plate forms between the daughter nuclei and develops into a new cell wall.",
      "Mitosis followed by cell division contributes to growth and tissue repair and to asexual reproduction in plants, animals and fungi."
    ],
    "gate": "Compare the behaviour of chromosomes in mitosis with their behaviour in meiosis.",
    "st": 2,
    "qs": []
  },
  "takeHome": [
    "DNA replication occurs during interphase, which is part of the cell cycle but not mitosis. Mitosis separates sister chromatids, not homologous chromosomes.",
    "Interphase comes first and DNA replicates then, so each chromosome has two sister chromatids joined at the centromere.",
    "Mitosis: prophase (chromosomes condense, nuclear envelope breaks down, spindle forms), metaphase (chromosomes align at the equator), anaphase (centromeres divide and chromatids move to opposite poles), telophase (nuclear envelopes reform); cytokinesis then divides the cytoplasm.",
    "Daughter cells normally have the same chromosome number and genetic information as the parent cell.",
    "Uncontrolled division can lead to tumours; prokaryotic cells divide by binary fission and viruses are assembled in host cells, not by mitosis.",
    "Mitosis contributes to growth, tissue repair and asexual reproduction in plants, animals and fungi."
  ],
  "challenge": {
    "teaching": "<p>DNA replicates in interphase, so each chromosome normally has two identical sister chromatids. Prophase: chromosomes condense, the nuclear envelope breaks down and the spindle forms. Metaphase: chromosomes line up at the equator on spindle fibres. Anaphase: centromeres divide and chromatids are pulled to opposite poles. Telophase: nuclear envelopes reform. Cytokinesis divides the cytoplasm, normally giving two genetically identical cells. Prokaryotes divide by binary fission.</p>",
    "tasks": {
      "mi-stage": {
        "route": "challenge",
        "title": "Name the stage",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure lesson-challenge-photo\" style=\"margin:1rem 0;width:100%;max-width:30rem\"><img src=\"/assets/catchup-photos/mitosis-three-stages.webp\" width=\"640\" height=\"212\" alt=\"Fluorescence micrograph of three human cells in mitosis, with chromosomes stained blue and spindle fibres red.\" loading=\"lazy\" style=\"display:block;width:100%;height:auto;border-radius:6px\"><figcaption style=\"font-size:.8rem\">Laura Trinkle-Mulcahy, Wellcome Collection. CC BY 4.0.</figcaption></figure><p>The photograph shows three human cells in mitosis. Chromosomes are blue and spindle fibres are red. In the middle cell, chromatids are moving towards opposite poles of the spindle.</p>",
        "prompt": "Which stage is this?",
        "kind": "choice",
        "choices": [
          [
            "ana",
            "Anaphase"
          ],
          [
            "meta",
            "Metaphase"
          ],
          [
            "pro",
            "Prophase"
          ],
          [
            "telo",
            "Telophase"
          ]
        ],
        "answer": "ana",
        "hints": [
          "When do centromeres divide?"
        ],
        "correct": "In anaphase the centromeres divide and chromatids are pulled to opposite poles.",
        "retry": "In metaphase the chromosomes are lined up at the equator.",
        "model": "Anaphase.",
        "next": "mi-order"
      },
      "mi-order": {
        "route": "challenge",
        "title": "Put them in order",
        "intro": "<p>Four events in mitosis: (W) nuclear envelopes reform; (X) chromosomes line up at the equator; (Y) chromosomes condense; (Z) chromatids separate.</p>",
        "prompt": "What is the correct order?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "Y, X, Z, W"
          ],
          [
            "wrong1",
            "X, Y, Z, W"
          ],
          [
            "wrong2",
            "Y, Z, X, W"
          ],
          [
            "wrong3",
            "W, Y, X, Z"
          ]
        ],
        "answer": "right",
        "hints": [
          "Prophase, metaphase, anaphase, telophase."
        ],
        "correct": "Condense (prophase), line up (metaphase), separate (anaphase), envelopes reform (telophase).",
        "retry": "Start with prophase.",
        "model": "Y, X, Z, W.",
        "next": "mi-dna"
      },
      "mi-dna": {
        "route": "challenge",
        "title": "DNA content",
        "intro": "<p>A cell in G1, before DNA replication, contains 12 pg of DNA.</p>",
        "prompt": "How much DNA does it contain at metaphase?",
        "kind": "number",
        "answer": 24,
        "tolerance": 0,
        "unitLabel": "pg",
        "hints": [
          "When is DNA replicated?"
        ],
        "correct": "DNA is replicated in interphase, so at metaphase there is twice as much: 24 pg.",
        "retry": "Each chromosome is two chromatids by metaphase.",
        "model": "24 pg.",
        "next": "mi-time"
      },
      "mi-time": {
        "route": "challenge",
        "title": "Time in each stage",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure lesson-challenge-photo\" style=\"margin:1rem 0;width:100%;max-width:22rem\"><img src=\"/assets/catchup-photos/onion-root-mitosis.webp\" width=\"640\" height=\"656\" alt=\"Light micrograph of stained onion root-tip cells. Most cells have a round nucleus; a few show condensed chromosomes at different stages of mitosis.\" loading=\"lazy\" style=\"display:block;width:100%;height:auto;border-radius:6px\"><figcaption style=\"font-size:.8rem\">staticd, Wikimedia Commons. CC BY-SA 3.0.</figcaption></figure><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Cells at each stage\"><table><caption>Root-tip cells counted (simulated)</caption><thead><tr><th scope=\"col\">Stage</th><th scope=\"col\">Number of cells</th></tr></thead><tbody><tr><th scope=\"row\">Interphase</th><td>180</td></tr><tr><th scope=\"row\">Prophase</th><td>10</td></tr><tr><th scope=\"row\">Metaphase</th><td>4</td></tr><tr><th scope=\"row\">Anaphase</th><td>2</td></tr><tr><th scope=\"row\">Telophase</th><td>4</td></tr></tbody></table></div><p>The cell cycle in these root-tip cells takes 20 hours. Assume the proportion of cells in a stage is proportional to the time spent in it.</p>",
        "prompt": "Calculate how long these cells spend in prophase, in minutes.",
        "kind": "number",
        "answer": 60,
        "tolerance": 0,
        "unitLabel": "minutes",
        "hints": [
          "10 out of 200 cells are in prophase."
        ],
        "correct": "Total = 200 cells; ⟦10|200⟧ = 0.05; 0.05 × 20 h = 1 h = 60 minutes.",
        "retry": "Find the fraction in prophase, multiply by 20 hours, then convert to minutes.",
        "model": "60 minutes.",
        "next": "mi-identical"
      },
      "mi-identical": {
        "route": "challenge",
        "title": "Explain why identical",
        "intro": "<p>A skin cell divides by mitosis to repair a cut.</p>",
        "prompt": "Assuming no replication errors, explain why the two daughter cells are genetically identical. (2 marks)",
        "kind": "written",
        "hints": [
          "What happens to DNA in interphase, and to chromatids in anaphase?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>DNA is replicated (semi-conservatively) in interphase, so sister chromatids are identical.</li><li>In anaphase, sister chromatids are separated, one to each pole, so each daughter cell gets one copy of every chromosome.</li></ul>",
        "model": "Each chromosome is copied in interphase, forming two identical sister chromatids. In anaphase the chromatids of each chromosome are pulled to opposite poles, so each new nucleus gets an identical set.",
        "next": "mi-cancer"
      },
      "mi-cancer": {
        "route": "challenge",
        "title": "Treating cancer",
        "intro": "<p>Vincristine is a cancer drug. It stops spindle fibres forming.</p>",
        "prompt": "Explain how vincristine slows the growth of a tumour. (2 marks)",
        "kind": "written",
        "hints": [
          "Which stages need spindle fibres?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Without spindle fibres, chromosomes cannot line up / chromatids cannot be separated (metaphase / anaphase).</li><li>So mitosis stops and cancer cells cannot divide / the rate of cell division falls.</li></ul>",
        "model": "Spindle fibres attach to chromosomes and pull chromatids apart. Without them, cells cannot complete metaphase and anaphase, so mitosis stops and tumour cells cannot divide.",
        "next": "mi-evaluate"
      },
      "mi-evaluate": {
        "route": "challenge",
        "title": "Evaluate the drug",
        "intro": "<p>Vincristine disrupts spindle formation. Many cancer cells divide rapidly, but cells in hair follicles and bone marrow also divide often.</p>",
        "prompt": "A student says: “Vincristine only harms cancer cells.” Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "Which other cells divide often?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Many rapidly dividing cancer cells can be affected.</li><li>The drug also affects dividing healthy cells, not only cancer cells.</li><li>Hair follicle and bone marrow cells divide often, so effects can include hair loss and fewer blood cells.</li></ul>",
        "model": "Many rapidly dividing cancer cells can be affected. The drug can also affect dividing healthy cells, including cells in hair follicles and bone marrow, causing effects such as hair loss.",
        "next": null
      }
    },
    "ids": [
      "mi-stage",
      "mi-order",
      "mi-dna",
      "mi-time",
      "mi-identical",
      "mi-cancer",
      "mi-evaluate"
    ],
    "previousTask": {
      "mi-order": "mi-stage",
      "mi-dna": "mi-order",
      "mi-time": "mi-dna",
      "mi-identical": "mi-time",
      "mi-cancer": "mi-identical",
      "mi-evaluate": "mi-cancer"
    }
  }
};
