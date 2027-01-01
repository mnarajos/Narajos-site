window.OcrPrototypeConcepts={};
window.OcrExtraConcepts={
  "phloem": {
    "id": "phloem",
    "title": "Phloem and the mass flow hypothesis",
    "spec": "OCR H420 3.1.3(f)",
    "needs": [],
    "key": [
      "<b>Phloem</b> transports organic substances such as sucrose: <b>translocation</b>. It moves them from <b>sources</b> (where they are made or released, such as leaves) to <b>sinks</b> (where they are used or stored, such as roots, fruits, and growing tips).",
      "In an <b>apoplast loading pathway</b>, companion-cell proton pumps use ATP to move H⁺ out of the cell. H⁺ then moves back down its concentration gradient through a co-transporter, carrying sucrose into the companion cell. Sucrose moves into the sieve tube through plasmodesmata. Sucrose loading lowers water potential, so water enters from xylem by osmosis and hydrostatic pressure rises.",
      "At the sink, sucrose is removed and used in respiration or stored. Water leaves, so the hydrostatic pressure is lower. The solution flows from high to low pressure.",
      "Evidence: <b>ringing experiments</b> (removing a ring of bark and phloem causes swelling above the ring) and <b>radioactive tracers</b> (¹⁴C from ¹⁴CO₂ appears in the phloem). Ringing and tracers support transport in phloem but do not alone establish the pressure-driven mechanism. Different rates in separate sieve tubes can be consistent with mass flow.",
      "Sap moves by <b>mass flow</b> down a hydrostatic pressure gradient, not by diffusion. Loading can occur through an active apoplast pathway or a passive symplast pathway. Phloem also carries other organic substances, such as amino acids."
    ],
    "gate": "Mass flow uses active transport, water potential and pressure from topic 2 – all at once.",
    "st": 2,
    "qs": []
  }
};
window.ALevelAddQuestions("a3",{
  "phloem": [
    {
      "t": "mcq",
      "tier": "F",
      "warm": true,
      "q": "From GCSE: which tissue transports sugars around a plant?",
      "opts": [
        "Phloem",
        "Xylem",
        "Cuticle",
        "Root hair cells"
      ],
      "a": 0,
      "fb": [
        null,
        "Xylem transports water and mineral ions; it is not the tissue transporting sugars around the plant.",
        "The cuticle is a waxy layer that reduces water loss; it is not a sugar-transport tissue.",
        "Root hair cells absorb water and mineral ions; they do not transport sugars around the plant."
      ],
      "why": "Phloem carries dissolved sugars from the leaves to the rest of the plant."
    },
    {
      "t": "order",
      "tier": "F",
      "q": "Put these in order to describe the mass flow hypothesis.",
      "items": [
        "Sucrose is actively loaded into the sieve tube elements at the source",
        "The water potential in the sieve tube becomes more negative",
        "Water enters from the xylem by osmosis",
        "The hydrostatic pressure at the source rises",
        "The solution flows towards the sink, where the pressure is lower",
        "Sucrose is removed at the sink and used or stored"
      ],
      "why": "Load → more negative water potential → water in → high pressure → mass flow → unload.",
      "alt": "r7-a3-phloem",
      "altv": 0
    },
    {
      "t": "sort",
      "tier": "F",
      "q": "Sort each part of a plant: source or sink?",
      "cats": [
        "Source",
        "Sink"
      ],
      "items": [
        [
          "A leaf that is photosynthesising",
          0
        ],
        [
          "A storage organ releasing sugar in spring",
          0
        ],
        [
          "A growing root tip",
          1
        ],
        [
          "A developing fruit",
          1
        ],
        [
          "A storage organ being filled in summer",
          1
        ]
      ],
      "why": "Sources release sucrose; sinks use or store it. The same organ can switch between the two."
    },
    {
      "t": "mcq",
      "tier": "F",
      "fixed": true,
      "q": "Look at the diagram. A ring of bark, including the phloem, is removed and tissue swells above it. Which interpretation does this observation support?",
      "opts": [
        "Blocking the phloem can cause material to build up above the ring",
        "The xylem was removed along with the phloem",
        "Sap in the plant only ever moves upwards in the xylem",
        "The swelling shows that the material that built up is sucrose"
      ],
      "a": 0,
      "fb": [
        null,
        "The diagram shows the xylem remains in place.",
        "Swelling above a ring does not establish the direction of all transport in the plant.",
        "Swelling alone does not identify the accumulated substance; a chemical test would be needed."
      ],
      "why": "Removing the phloem can interrupt transport from leaves towards roots, allowing substances to accumulate above the ring. The swelling alone does not identify the substance or prove the full transport mechanism.",
      "fig": "ringFig"
    },
    {
      "t": "two",
      "tier": "F",
      "q": "The gap remains, and the roots depend on sugars supplied by the leaves. What is a likely long-term effect on the roots?",
      "opts": [
        "Their growth and survival may decline",
        "Their growth must increase",
        "They are guaranteed to be unaffected",
        "They immediately die in every case"
      ],
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "Less sugar can reach them for respiration and growth as reserves are used",
        "Extra water from the xylem replaces the sugar supply",
        "The xylem automatically replaces the phloem sugar supply",
        "Removing phloem increases the sugar supply from the leaves"
      ],
      "a2": 0,
      "why": "The missing phloem interrupts sugar delivery from leaves. Roots may use stored reserves before declining, so the timing and outcome depend on conditions.",
      "fig": "ringFig",
      "fixed": true
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "A leaf absorbs ¹⁴CO₂, and the labelled carbon is incorporated into sugars. Labelled sugars are later detected in the phloem of the stem below the leaf. What does this support?",
      "opts": [
        "Sugar labelled in the leaf can be carried along the phloem",
        "Carbon dioxide itself is carried from the leaf along the phloem",
        "The xylem is the tissue carrying the labelled sugar",
        "The observation proves the entire pressure-flow mechanism"
      ],
      "a": 0,
      "fb": [
        null,
        "The question says the labelled carbon was incorporated into sugars before detection.",
        "The labelled sugar was detected in the phloem, not the xylem.",
        "A tracer can show where labelled material moves; this observation alone does not establish the pressure difference driving it."
      ],
      "why": "Labelled sugar was detected in the phloem below the leaf. This supports transport along the phloem, but further evidence is needed to establish the mechanism."
    },
    {
      "t": "cloze",
      "tier": "F",
      "q": "Complete the sentences about translocation.",
      "text": "Translocation moves organic substances such as {sucrose} in the phloem. They move from a/an {source}, such as a leaf, to a/an {sink}, such as a root. At the source, sucrose is loaded by {active} transport.",
      "extra": [
        "glucose",
        "passive"
      ],
      "why": "Sucrose, source to sink, active loading."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "At the source, sucrose is loaded into a sieve tube element. What happens to the water potential inside the sieve tube?",
      "opts": [
        "It becomes more negative",
        "It becomes less negative",
        "It stays the same"
      ],
      "setOk": true,
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "Sucrose is a solute, so it makes the water potential more negative",
        "Water leaves by osmosis, which lowers the hydrostatic pressure at the source",
        "Sucrose has no effect on water potential",
        "Sucrose is converted to starch at once"
      ],
      "a2": 0,
      "why": "More solute → more negative water potential → water in → higher pressure at the source.",
      "fixed": true
    },
    {
      "t": "multi",
      "tier": "H",
      "q": "Which two observations would need further investigation when evaluating a simple model in which all solutes move together through one sieve tube without resistance?",
      "n": 2,
      "opts": [
        "Two solutes are observed moving at different speeds within the same sieve tube",
        "Sieve plates present measurable resistance to sap flow",
        "Removing a ring of phloem causes swelling above the ring",
        "Labelled sugar appears in the phloem after a leaf absorbs ¹⁴CO₂",
        "Sap flows from a cut aphid stylet without suction"
      ],
      "setOk": true,
      "a": [
        0,
        1
      ],
      "why": "Different speeds within the same tube challenge the assumption that all solutes move together. Resistance means a pressure difference is needed to overcome it; neither observation alone disproves mass flow. Different rates in separate tubes can be consistent with the hypothesis."
    },
    {
      "t": "pick",
      "err": true,
      "tier": "F",
      "q": "A student wrote this about the phloem.",
      "text": "In the phloem, sucrose is unloaded at the source and moves by mass flow to the sink.",
      "asks": [
        [
          "Tap the word that is wrong.",
          "unloaded"
        ]
      ],
      "why": "Sucrose is loaded at the source and unloaded at the sink."
    },
    {
      "t": "two",
      "tier": "F",
      "q": "Which is the odd one out?",
      "opts": [
        "Xylem vessel",
        "Sieve tube element",
        "Companion cell",
        "Sieve plate"
      ],
      "a": 0,
      "q2": "Why is it the odd one out?",
      "opts2": [
        "It is the only one not in the phloem",
        "It is the only one made of cells",
        "It is the only one involved in transport",
        "It is the only one found in leaves"
      ],
      "a2": 0,
      "why": "Sieve tube elements, companion cells and sieve plates are parts of the phloem."
    },
    {
      "t": "pick",
      "tier": "F",
      "q": "Read the text about translocation.",
      "text": "Sucrose is actively loaded into sieve tubes at the source. Water enters by osmosis, increasing the hydrostatic pressure. The solution moves by mass flow to the sink.",
      "asks": [
        [
          "Tap the word for where sucrose is loaded.",
          "source"
        ],
        [
          "Tap the word for where sucrose is used or stored.",
          "sink"
        ],
        [
          "Tap the word for how water enters the sieve tube.",
          "osmosis"
        ]
      ],
      "why": "Source → mass flow → sink."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A question asks: “Explain how sucrose moves from the leaves to the roots.” (3 marks) Which answer would score more marks?",
      "cards": [
        "Sucrose is actively loaded into the phloem in the leaves, making the water potential more negative. Sucrose then diffuses to the roots, where its concentration is lower.",
        "Sucrose is actively loaded into the phloem in the leaves, so water enters by osmosis and the pressure rises. The solution flows by mass flow to the roots, where the pressure is lower."
      ],
      "opts": [
        "Answer A",
        "Answer B",
        "They would score the same"
      ],
      "setOk": true,
      "fixed": true,
      "a": 1,
      "q2": "What is the best reason?",
      "opts2": [
        "A switches to diffusion instead of mass flow",
        "A does not mention active loading",
        "B mentions osmosis, which is the only extra mark",
        "B is longer, so it must score more"
      ],
      "a2": 0,
      "why": "Translocation is mass flow driven by a hydrostatic pressure difference, not diffusion.",
      "hint": "Mark each answer against what the question asks for. Look for correct key terms used in the right way, and for points that are linked together."
    },
    {
      "t": "cloze",
      "six": true,
      "tier": "H",
      "q": "Describe the mass flow hypothesis for translocation.",
      "text": "At the source, sucrose enters the sieve tubes by {active loading|diffusion|osmosis}.¶This makes the water potential in the sieve tube {more negative|less negative|no different}, so water enters from the {xylem|phloem|stomata} by osmosis.¶This raises the {hydrostatic|atmospheric|osmotic} pressure at the source.¶At the sink, sucrose is {removed|added|made}, so the pressure is lower. The solution moves from {high to low|low to high|equal} pressure.",
      "why": "Active loading → water in → high pressure at source → mass flow → low pressure at sink."
    },
    {
      "t": "pairs",
      "tier": "H",
      "q": "Match each term to its meaning.",
      "pairs": [
        [
          "Translocation",
          "Movement of organic substances in the phloem"
        ],
        [
          "Source",
          "Where sugars are loaded into the phloem, such as a leaf"
        ],
        [
          "Sink",
          "Where sugars are used or stored, such as a root"
        ],
        [
          "Mass flow",
          "Movement of a whole solution due to a pressure difference"
        ]
      ],
      "decoys": [
        "Movement of sugars in the xylem from source to sink",
        "Movement of sugar molecules one at a time by diffusion"
      ],
      "why": "Mass flow moves the whole solution down a hydrostatic pressure gradient – it is not diffusion, and it happens in the phloem, not the xylem."
    },
    {
      "t": "pick",
      "err": true,
      "tier": "H",
      "q": "A student wrote this about translocation. Tap the word that is wrong.",
      "text": "At the source, sucrose is actively loaded into the xylem. This makes the water potential there more negative, so water enters by osmosis.",
      "asks": [
        [
          "Tap the word that is wrong.",
          "xylem"
        ]
      ],
      "why": "Sucrose is loaded into the phloem (sieve tubes). Water then enters from the xylem by osmosis, raising the hydrostatic pressure."
    },
    {
      "t": "order",
      "tier": "H",
      "q": "Put these in order to explain mass flow in the phloem.",
      "items": [
        "Sucrose is actively loaded into the sieve tubes at the source",
        "The water potential in the sieve tubes becomes more negative",
        "Water enters the sieve tubes from the xylem by osmosis",
        "Hydrostatic pressure rises at the source end",
        "The solution moves towards the sink, down the pressure gradient",
        "Sucrose is removed at the sink and used or stored"
      ],
      "why": "Mass flow is the movement of the whole solution down a hydrostatic pressure gradient. Mass flow is not diffusion.",
      "alt": "r7-a3-phloem",
      "altv": 1
    },
    {
      "t": "sort",
      "tier": "H",
      "q": "Sort each statement: xylem or phloem?",
      "cats": [
        "Xylem",
        "Phloem"
      ],
      "items": [
        [
          "Water is pulled up by tension",
          0
        ],
        [
          "Sucrose moves from source to sink",
          1
        ],
        [
          "Movement is by mass flow down a pressure gradient",
          1
        ],
        [
          "Cohesion keeps the column continuous",
          0
        ],
        [
          "Sucrose is actively loaded at the source",
          1
        ]
      ],
      "why": "Do not describe source-to-sink transport in the xylem, or call mass flow ‘diffusion’."
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "Which describes how the solution moves along the phloem from source to sink?",
      "opts": [
        "Diffusion along a pressure gradient in the tube",
        "Mass flow down a pressure gradient",
        "Active transport by the sieve tube elements",
        "Osmosis from the source to the sink cells"
      ],
      "a": 1,
      "fb": [
        "Diffusion is the movement of individual particles down a concentration gradient, not the flow of the whole solution.",
        null,
        "Sucrose can be actively loaded at the source; this does not move the solution along the tube.",
        "Osmosis brings water into the sieve tube at the source; it does not carry the solution along it."
      ],
      "why": "The sugar solution moves as a whole, by mass flow, from high hydrostatic pressure at the source to lower pressure at the sink.",
      "hintPrompt": "Decide whether the whole solution moves together or individual particles move down a gradient.",
      "nomnem": true
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Use the diagram. Suggest how the stem could swell above the ring where the bark was removed.",
      "marks": [
        "The phloem is removed with the bark",
        "Organic substances such as sucrose moving down from the leaves could collect above the ring",
        "This lowers the water potential of the cells there, so water enters by osmosis and the tissue swells"
      ],
      "why": "The observations support accumulation above the removed phloem; identifying the accumulated substance needs further evidence.",
      "fig": "ringFig"
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "In an active apoplast loading pathway, what do proton pumps in companion-cell membranes do?",
      "opts": [
        "Use ATP to move H⁺ out of the companion cell",
        "Move sucrose into the cell by diffusion",
        "Use oxygen to pump H⁺ into the cell",
        "Move H⁺ through a sieve plate without energy"
      ],
      "a": 0,
      "fb": [
        null,
        "Sucrose loading requires a transport pathway across the membrane.",
        "The pump uses energy from ATP.",
        "Sieve plates are between sieve-tube elements."
      ],
      "why": "Proton pumps use ATP to move H⁺ out, establishing a concentration gradient."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What directly drives H⁺ back into a companion cell with sucrose through a co-transporter?",
      "opts": [
        "The H⁺ concentration gradient",
        "Direct ATP hydrolysis by the co-transporter",
        "The hydrostatic pressure gradient in the xylem",
        "Light absorbed by chlorophyll"
      ],
      "a": 0,
      "fb": [
        null,
        "The co-transporter uses an ion gradient rather than directly hydrolysing ATP.",
        "Xylem pressure is not the energy source for this co-transporter.",
        "Chlorophyll absorbs light during photosynthesis."
      ],
      "why": "H⁺ moves down its concentration gradient through the co-transporter, carrying sucrose with it."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "In the OCR active-loading pathway, which cell takes up H⁺ and sucrose together?",
      "opts": [
        "A companion cell",
        "A red blood cell",
        "A guard cell",
        "A xylem vessel element"
      ],
      "a": 0,
      "fb": [
        null,
        "Red blood cells are animal cells.",
        "Guard cells control stomatal opening.",
        "Mature xylem vessels transport water and mineral ions."
      ],
      "why": "H⁺ and sucrose enter the companion cell together through a co-transporter."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "After sucrose loading lowers water potential in the phloem, what happens?",
      "opts": [
        "Water enters by osmosis and hydrostatic pressure rises",
        "Water leaves by osmosis and hydrostatic pressure rises",
        "Water enters by active transport and pressure falls",
        "Sucrose changes directly into water"
      ],
      "a": 0,
      "fb": [
        null,
        "Water moves from higher to lower water potential by osmosis.",
        "Osmosis is passive movement of water.",
        "Sucrose and water are different substances."
      ],
      "why": "Water enters the phloem by osmosis, increasing hydrostatic pressure at the source."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Which is a cell found in phloem tissue?",
      "opts": [
        "Phloem",
        "Sieve-tube element",
        "Xylem tissue",
        "Epidermis"
      ],
      "a": 1,
      "fb": [
        "Phloem is a tissue containing several cell types.",
        null,
        "Xylem is a tissue that transports water and mineral ions.",
        "The epidermis is an outer layer of cells."
      ],
      "why": "A sieve-tube element is a cell in phloem tissue."
    }
  ]
});
