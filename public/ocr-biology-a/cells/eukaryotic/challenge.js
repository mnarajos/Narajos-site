/* OCR H420 Challenge copy; source and OCR review in cell-trial.md. */
window.OcrCellChallenge = {
  "teaching": "<p>The nucleus holds chromosomes (protein-bound, linear DNA) and nucleoli inside a nuclear envelope with pores. Mitochondria carry out the later stages of aerobic respiration; chloroplasts of photosynthesis. Ribosomes make proteins; rough ER has ribosomes and processes proteins; smooth ER makes and processes lipids. The Golgi apparatus modifies and packages proteins and lipids into vesicles. Lysosomes contain digestive enzymes. Plant cells have cellulose-containing cell walls and a vacuole; fungal cell walls contain chitin. Cells form tissues, tissues form organs and organs form systems.</p>",
  "tasks": {
    "eu-fungus": {
      "teaching": "<ul><li>Classification uses combinations of cell features.</li><li>Cell-wall composition differs between groups, and not every cell with a wall has the same organelles.</li></ul>",
      "route": "challenge",
      "title": "Which organism?",
      "intro": "<p>A cell has a nucleus, mitochondria and a cell wall made of chitin, but no chloroplasts.</p>",
      "prompt": "Which kind of organism is it from?",
      "kind": "choice",
      "choices": [
        [
          "fungus",
          "A fungus"
        ],
        [
          "plant",
          "A plant"
        ],
        [
          "animal",
          "An animal"
        ],
        [
          "bacterium",
          "A bacterium"
        ]
      ],
      "answer": "fungus",
      "hints": [
        "Which cell wall is made of chitin?"
      ],
      "correct": "Fungal walls contain chitin; plant walls contain cellulose and animal cells have no wall.",
      "retry": "Animal cells have no cell wall; plant walls are cellulose.",
      "model": "A fungus.",
      "next": "eu-pancreas"
    },
    "eu-pancreas": {
      "teaching": "<ul><li>Different organelles contribute to protein production and transport within a cell.</li><li>Link the cell’s stated activity to the processes and structures it is likely to need.</li></ul>",
      "route": "challenge",
      "title": "A secretory cell",
      "intro": "<figure class=\"osm-figure lesson-challenge-figure lesson-challenge-photo\" style=\"margin:1rem 0;width:100%;max-width:30rem\"><img src=\"/assets/micrographs/hb-pancreas-tem.webp\" width=\"640\" height=\"480\" alt=\"Transmission electron micrograph of part of a pancreatic cell. A large nucleus fills the centre. Around it, many parallel stacks of membranes run through the cytoplasm. Scale bar 500 nm.\" loading=\"lazy\" style=\"display:block;width:100%;height:auto;border-radius:6px\"><figcaption style=\"font-size:.8rem\">Louisa Howard, Dartmouth Electron Microscope Facility. Public domain.</figcaption></figure><p>Cells in the pancreas secrete large amounts of digestive enzymes, which are proteins. The electron micrograph shows part of one of these cells.</p>",
      "prompt": "Which organelles would you expect these cells to have in large numbers?",
      "kind": "choice",
      "choices": [
        [
          "rer",
          "Rough endoplasmic reticulum and Golgi apparatus"
        ],
        [
          "ser",
          "Smooth endoplasmic reticulum and chloroplasts"
        ],
        [
          "lys",
          "Lysosomes and vacuoles"
        ],
        [
          "wall",
          "Cell walls and nucleoli"
        ]
      ],
      "answer": "rer",
      "hints": [
        "Proteins are made on ribosomes, then processed and packaged."
      ],
      "correct": "Ribosomes on rough ER make the proteins and the ER processes them; the Golgi apparatus modifies and packages them into vesicles for secretion.",
      "retry": "Smooth ER makes lipids, not proteins.",
      "model": "Rough ER and Golgi apparatus.",
      "next": "eu-order"
    },
    "eu-order": {
      "teaching": "<ul><li>A secreted protein is produced inside the cell and then transported to the cell surface.</li><li>Track the protein through its processing and transport steps, not the route of the DNA.</li></ul>",
      "route": "challenge",
      "title": "Follow the protein",
      "intro": "<p>A protein is made for secretion from a cell.</p>",
      "prompt": "Which is the correct order of structures it passes through?",
      "kind": "choice",
      "choices": [
        [
          "right",
          "Ribosome on rough ER → Golgi apparatus → vesicle → cell-surface membrane"
        ],
        [
          "golgi",
          "Golgi apparatus → rough ER → nucleus → membrane"
        ],
        [
          "lys",
          "Ribosome → lysosome → mitochondrion → membrane"
        ],
        [
          "ser",
          "Smooth ER → nucleus → Golgi apparatus → membrane"
        ]
      ],
      "answer": "right",
      "hints": [
        "Made, processed, packaged, released."
      ],
      "correct": "Made on ribosomes on rough ER, modified and packaged by the Golgi apparatus, carried in a vesicle to the membrane.",
      "retry": "The Golgi apparatus packages proteins after the ER.",
      "model": "Ribosome/RER → Golgi → vesicle → membrane.",
      "next": "eu-mito"
    },
    "eu-mito": {
      "teaching": "<ul><li>To compare two counts as a multiplicative ratio, divide one count by the other.</li><li>For example, 60 compared with 5 is 12 times as many.</li></ul>",
      "route": "challenge",
      "title": "Count the mitochondria",
      "intro": "<p>A student counted mitochondria in electron micrographs of three cell types (simulated means).</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Mitochondria in three cell types\"><table><caption>Mean mitochondria per cell</caption><thead><tr><th scope=\"col\">Cell type</th><th scope=\"col\">Mitochondria</th></tr></thead><tbody><tr><th scope=\"row\">Heart muscle</th><td>5,000</td></tr><tr><th scope=\"row\">Liver</th><td>2,000</td></tr><tr><th scope=\"row\">Fat storage</th><td>200</td></tr></tbody></table></div>",
      "prompt": "How many times more mitochondria does a heart muscle cell have than a fat storage cell?",
      "kind": "number",
      "answer": 25,
      "tolerance": 0,
      "unitLabel": "times",
      "hints": [
        "⟦5,000|200⟧."
      ],
      "correct": "⟦5,000|200⟧ = 25 times.",
      "retry": "Divide the larger value by the smaller one.",
      "model": "25 times.",
      "next": "eu-explain"
    },
    "eu-explain": {
      "teaching": "<ul><li>Aerobic respiration transfers energy to ATP, which supports cellular processes.</li><li>Compare the types of work done by the two cells before linking their structures to demand.</li></ul>",
      "route": "challenge",
      "title": "Explain the difference",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Mitochondria in three cell types\"><table><caption>Mean mitochondria per cell</caption><thead><tr><th scope=\"col\">Cell type</th><th scope=\"col\">Mitochondria</th></tr></thead><tbody><tr><th scope=\"row\">Heart muscle</th><td>5,000</td></tr><tr><th scope=\"row\">Liver</th><td>2,000</td></tr><tr><th scope=\"row\">Fat storage</th><td>200</td></tr></tbody></table></div>",
      "prompt": "Explain why heart muscle cells have many more mitochondria than fat storage cells. (2 marks)",
      "kind": "written",
      "hints": [
        "What happens in mitochondria, and which cell needs more of it?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Mitochondria are the site of aerobic respiration, which releases energy / makes ATP.</li><li>Heart muscle contracts continuously, so needs much more energy (ATP) than fat storage cells.</li></ul>",
      "model": "Mitochondria are the site of aerobic respiration, which provides ATP. Heart muscle contracts continuously and needs a lot of energy, whereas fat storage cells are much less active.",
      "next": "eu-lysosome"
    },
    "eu-lysosome": {
      "teaching": "<ul><li>Enzymes catalyse reactions involving particular substrates.</li><li>When a breakdown reaction cannot proceed normally, consider what happens to its substrate over time.</li></ul>",
      "route": "challenge",
      "title": "A lysosome disease",
      "intro": "<p>In Tay–Sachs disease, one enzyme in lysosomes does not work. A lipid that it normally breaks down builds up inside nerve cells.</p>",
      "prompt": "Explain why the lipid builds up. (2 marks)",
      "kind": "written",
      "hints": [
        "What do lysosomes normally do?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Lysosomes contain (hydrolytic) enzymes that break down materials in the cell.</li><li>Without the working enzyme, the lipid is not broken down, so it accumulates.</li></ul>",
      "model": "Lysosomes contain enzymes that break down unwanted materials inside cells. Because the enzyme for this lipid does not work, the lipid is not broken down and builds up.",
      "next": "eu-evaluate"
    },
    "eu-evaluate": {
      "teaching": "<ul><li>Resolution describes how closely spaced details can be distinguished.</li><li>Visibility can also depend on contrast and sample preparation; distinguish an observation from an inference.</li></ul>",
      "route": "challenge",
      "title": "Evaluate the claim",
      "intro": "<p>A student looks at a light micrograph of onion epidermis cells. She sees a cell wall, cytoplasm and a nucleus, but no mitochondria or ribosomes. She concludes: “Onion epidermis cells do not have mitochondria or ribosomes.”</p>",
      "prompt": "Evaluate her conclusion. (3 marks)",
      "kind": "written",
      "hints": [
        "Could a light microscope show these organelles?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Ribosomes are too small to be resolved with a light microscope.</li><li>Mitochondria can be difficult to see without suitable contrast or staining.</li><li>Not seeing a structure is not evidence that it is absent; use an appropriately prepared electron micrograph to look for smaller details.</li></ul><p>Any three.</p>",
      "model": "Not seeing a structure does not mean it is absent. Ribosomes are too small for a light microscope to resolve, and mitochondria can be difficult to see without suitable contrast. Onion cells need ribosomes and mitochondria; a suitably prepared electron micrograph can help reveal smaller details.",
      "next": null
    }
  },
  "first": "eu-fungus"
};
