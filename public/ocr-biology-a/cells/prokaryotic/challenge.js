/* OCR H420 Challenge copy; source and OCR review in cell-trial.md. */
window.OcrCellChallenge = {
  "teaching": "<p>Bacteria are prokaryotes without a membrane-bound nucleus or membrane-bound organelles; their ribosomes are smaller than eukaryotic cytoplasmic ribosomes. Bacterial DNA is usually circular and lies in the cytoplasm. Typical bacterial cell walls contain murein (peptidoglycan); some bacteria have plasmids, a capsule or flagella. Viruses are acellular particles with genetic material inside a capsid.</p>",
  "tasks": {
    "pr-identify": {
      "teaching": "<ul><li>Cell groups differ in features such as membrane-bound nuclei and the composition of cell walls.</li><li>Use the combination of observations rather than relying on a single size estimate.</li></ul>",
      "route": "challenge",
      "title": "Identify the cell",
      "intro": "<figure class=\"osm-figure lesson-challenge-figure lesson-challenge-photo\" style=\"margin:1rem 0;width:100%;max-width:24rem\"><img src=\"/assets/catchup-photos/e-coli-sem.webp\" width=\"720\" height=\"605\" alt=\"Scanning electron micrograph of a cluster of rod-shaped Escherichia coli cells, coloured, each about 2 micrometres long.\" loading=\"lazy\" style=\"display:block;width:100%;height:auto;border-radius:6px\"><figcaption style=\"font-size:.8rem\">NIAID. Public domain.</figcaption></figure><p>The scanning electron micrograph shows cells of <i>Escherichia coli</i>. Each cell is about 2 µm long. Each has a murein cell wall, a single loop of DNA in the cytoplasm and small ribosomes.</p>",
      "prompt": "What type of cell is this?",
      "kind": "choice",
      "choices": [
        [
          "prok",
          "A prokaryotic cell"
        ],
        [
          "plant",
          "A plant cell"
        ],
        [
          "fungus",
          "A fungal cell"
        ],
        [
          "virus",
          "A virus"
        ]
      ],
      "answer": "prok",
      "hints": [
        "Murein walls and DNA free in the cytoplasm."
      ],
      "correct": "A murein wall, circular DNA free in the cytoplasm and small ribosomes are features of a prokaryotic cell.",
      "retry": "Viruses are not cells and have no ribosomes.",
      "model": "Prokaryotic.",
      "next": "pr-virus"
    },
    "pr-virus": {
      "teaching": "<ul><li>A cell has a surface membrane enclosing cytoplasm and genetic material.</li><li>Viruses contain genetic material in a protein coat; some also have an envelope.</li></ul>",
      "route": "challenge",
      "title": "Is a virus a cell?",
      "intro": "<p>Influenza viruses contain RNA, a capsid and attachment proteins, surrounded by an envelope.</p>",
      "prompt": "Why are viruses described as acellular?",
      "kind": "choice",
      "choices": [
        [
          "acell",
          "They are not made of cells: no cytoplasm, ribosomes or cell membrane of their own"
        ],
        [
          "small",
          "They are smaller than bacteria"
        ],
        [
          "rna",
          "They contain RNA instead of DNA"
        ],
        [
          "nuc",
          "They have no nucleus but are otherwise cells"
        ]
      ],
      "answer": "acell",
      "hints": [
        "Acellular means not made of cells."
      ],
      "correct": "Viruses have no cytoplasm, ribosomes or cell-surface membrane of their own; they are particles, not cells.",
      "retry": "Size and type of nucleic acid do not decide whether something is a cell.",
      "model": "They are not made of cells.",
      "next": "pr-size"
    },
    "pr-size": {
      "teaching": "<ul><li>Express both measurements in the same unit before making a ratio.</li><li>For example, 40 compared with 10 is four times as large.</li></ul>",
      "route": "challenge",
      "title": "Compare sizes",
      "intro": "<p>An <i>E. coli</i> bacterium is about 2 µm long. A human liver cell is about 30 µm across.</p>",
      "prompt": "How many times wider is the liver cell than the bacterium?",
      "kind": "number",
      "answer": 15,
      "tolerance": 0,
      "unitLabel": "times",
      "hints": [
        "⟦30|2⟧."
      ],
      "correct": "⟦30|2⟧ = 15 times.",
      "retry": "Divide the liver cell width by the bacterium length.",
      "model": "15 times.",
      "next": "pr-penicillin"
    },
    "pr-penicillin": {
      "teaching": "<ul><li>A treatment can be selective when its target differs between an infectious organism and its host.</li><li>Selective action does not guarantee that a treatment has no unwanted effects.</li></ul>",
      "route": "challenge",
      "title": "Why penicillin works",
      "intro": "<p>Penicillin stops bacteria from making the cross-links in murein.</p>",
      "prompt": "Explain why penicillin acts selectively on bacteria rather than directly targeting human cells. (2 marks)",
      "kind": "written",
      "hints": [
        "Do human cells have murein?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Bacterial cell walls contain murein; without cross-links the wall is weakened and the bacterium may burst.</li><li>Human cells do not have murein cell walls, so this target is absent from human cells.</li></ul>",
      "model": "Penicillin prevents cross-linking of bacterial murein, weakening the wall so a bacterium may burst as water enters. Human cells do not have a murein wall, so they lack this target. This selectivity does not mean penicillin cannot cause side effects.",
      "next": "pr-structures"
    },
    "pr-structures": {
      "teaching": "<ul><li>DNA can occur in different physical forms inside cells.</li><li>Structures on the cell surface can have different roles, including movement or attachment.</li></ul>",
      "route": "challenge",
      "title": "Plasmids and flagella",
      "intro": "<p>Some bacteria carry a plasmid with a gene for antibiotic resistance. Others have a flagellum.</p>",
      "prompt": "Which statement is correct?",
      "kind": "choice",
      "choices": [
        [
          "right",
          "Plasmids are small loops of DNA; flagella are used for movement"
        ],
        [
          "swap",
          "Plasmids are used for movement; flagella contain DNA"
        ],
        [
          "nuc",
          "Plasmids are found in the nucleus"
        ],
        [
          "all",
          "All bacteria have plasmids and flagella"
        ]
      ],
      "answer": "right",
      "hints": [
        "Bacteria have no nucleus."
      ],
      "correct": "Plasmids are small, circular DNA molecules; a flagellum rotates to move the cell. Many, but not all, bacteria have them.",
      "retry": "Bacteria have no nucleus.",
      "model": "Plasmids are DNA loops; flagella move the cell.",
      "next": "pr-ribo"
    },
    "pr-ribo": {
      "teaching": "<ul><li>A molecule may bind more readily to one target than another if their structures differ.</li><li>Ribosomes are involved in protein synthesis. Selectivity does not imply that other cells cannot be affected.</li></ul>",
      "route": "challenge",
      "title": "Ribosome size",
      "intro": "<p>Bacterial cytoplasmic ribosomes are 70S and human cytoplasmic ribosomes are 80S. Tetracycline binds more readily to bacterial ribosomes.</p>",
      "prompt": "Suggest why tetracycline can inhibit bacterial protein synthesis more than protein synthesis on human cytoplasmic ribosomes. (2 marks)",
      "kind": "written",
      "hints": [
        "Compare the two ribosome types."
      ],
      "criteria": "<p>Mark points:</p><ul><li>Tetracycline binds to bacterial ribosomes and inhibits bacterial protein synthesis.</li><li>Human cytoplasmic ribosomes differ in structure, so the drug binds to them less readily.</li></ul>",
      "model": "The drug binds more readily to bacterial 70S ribosomes, inhibiting protein synthesis. Human cytoplasmic 80S ribosomes have a different structure, so binding is less likely. Selectivity is not a guarantee that human cells are unaffected.",
      "next": "pr-evaluate"
    },
    "pr-evaluate": {
      "teaching": "<ul><li>Medicines act on particular biological targets.</li><li>When evaluating advice, consider whether the infectious agent has the target and whether use has wider consequences.</li></ul>",
      "route": "challenge",
      "title": "Evaluate the advice",
      "intro": "<p>A patient with a cold, caused by a virus, asks for antibiotics. A friend says: “Antibiotics kill microbes, so they will cure your cold.”</p>",
      "prompt": "Evaluate the friend’s advice. (3 marks)",
      "kind": "written",
      "hints": [
        "What do antibiotics such as penicillin and tetracycline act on?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Antibiotics act on bacterial structures such as murein walls or 70S ribosomes.</li><li>Viruses have no cell wall or ribosomes of their own / are acellular, so antibiotics have no effect on them.</li><li>So antibiotics will not cure a cold; unnecessary use can also select for resistant bacteria.</li></ul><p>Any three.</p>",
      "model": "Antibiotics target bacterial features such as murein walls or 70S ribosomes. Viruses are acellular and have neither, so antibiotics cannot affect them. The advice is wrong; using antibiotics unnecessarily can also select for resistant bacteria.",
      "next": null
    }
  },
  "first": "pr-identify"
};
