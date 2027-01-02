/* Full copied AQA phloem lesson, under OCR review. */
window.OcrPhloemCopy = {
  "concept": {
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
  },
  "challenge": {
    "tasks": {
      "challenge-ph-source": {
        "route": "challenge",
        "teaching": "<ul><li>A source releases sugar into the phloem and a sink takes it out.</li><li>The same organ can be either, depending on whether it is releasing or using sugar at that time.</li></ul>",
        "title": "Source or sink?",
        "intro": "<p>In spring, a stored potato tuber sprouts. Its starch is hydrolysed and the sugars are transported to the growing shoots.</p>",
        "prompt": "In spring, what are the tuber and the growing shoots?",
        "kind": "choice",
        "choices": [
          [
            "source",
            "The tuber is a source and the shoots are sinks"
          ],
          [
            "sink",
            "The tuber is a sink and the shoots are sources"
          ],
          [
            "both",
            "Both are sources"
          ],
          [
            "neither",
            "Neither, because only leaves can be sources"
          ]
        ],
        "answer": "source",
        "hints": [
          "A source is where sugars are made or released; a sink is where they are used or stored."
        ],
        "correct": "The tuber releases sugars (source) and the growing shoots use them (sinks). A storage organ can be a sink at one time and a source at another.",
        "retry": "Leaves are not the only sources: a store that releases sugars is a source.",
        "model": "The tuber is a source and the shoots are sinks.",
        "next": "challenge-ph-stylet"
      },
      "challenge-ph-stylet": {
        "route": "challenge",
        "teaching": "<ul><li>Liquid only flows out of an opening if something pushes or pulls it.</li><li>Nothing is sucking here, so think about the pressure inside compared with outside.</li></ul>",
        "title": "An aphid’s stylet",
        "intro": "<p>An aphid feeds by pushing its narrow mouthpart, a stylet, into one phloem sieve tube. If the aphid is removed and its stylet is cut, sap keeps flowing out of the stylet without any suction.</p>",
        "prompt": "What does this show about the contents of the sieve tube?",
        "kind": "choice",
        "choices": [
          [
            "pressure",
            "They are under high hydrostatic pressure"
          ],
          [
            "tension",
            "They are under tension, like xylem"
          ],
          [
            "active",
            "The aphid actively pumps the sap"
          ],
          [
            "dead",
            "Sieve tubes are dead, hollow tubes"
          ]
        ],
        "answer": "pressure",
        "hints": [
          "Sap flows out with nothing pulling it."
        ],
        "correct": "Sap flows out with no suction, so the sieve-tube contents are under higher pressure than outside.",
        "retry": "Xylem is under tension; would sap under tension flow out of a cut?",
        "model": "The contents are under high hydrostatic pressure.",
        "next": "challenge-ph-speed"
      },
      "challenge-ph-speed": {
        "route": "challenge",
        "teaching": "<ul><li>Speed is distance divided by time, using the differences between the two points.</li><li>For example, moving 30 cm in 30 minutes is 30 cm in 0.5 hours, which is 60 cm per hour.</li></ul>",
        "title": "How fast?",
        "intro": "<p>A leaf was given carbon dioxide containing radioactive carbon, ¹⁴C. Detectors on the stem below recorded when the peak of radioactivity passed two points.</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Simulated arrival of radioactivity in the stem below a labelled leaf\"><table><caption>Simulated arrival of radioactivity in the stem below a labelled leaf</caption><thead><tr><th scope=\"col\">Point</th><th scope=\"col\">Distance from leaf / cm</th><th scope=\"col\">Time of peak</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>10</td><td>10:00</td></tr><tr><th scope=\"row\">B</th><td>70</td><td>10:45</td></tr></tbody></table></div>",
        "prompt": "Calculate the mean speed of the peak between A and B in cm h⁻¹.",
        "unitLabel": "cm h⁻¹",
        "kind": "number",
        "answer": 80,
        "tolerance": 0.05,
        "hints": [
          "Find the distance between A and B, and the time between the peaks in hours."
        ],
        "correct": "⟦60 cm|0.75 h⟧ = 80 cm h⁻¹.",
        "retry": "Use the distance between the points and convert the time to hours.",
        "model": "80 cm h⁻¹ (60 cm in 0.75 h).",
        "next": "challenge-ph-massflow"
      },
      "challenge-ph-massflow": {
        "route": "challenge",
        "teaching": "<ul><li>Take the source and the sink separately.</li><li>At each end, ask what happens to sucrose, then to water potential, then to water, then to pressure.</li></ul>",
        "title": "Explain mass flow",
        "intro": "<p>Sap in the sieve tubes moves from the labelled leaf towards the roots.</p>",
        "prompt": "Use the mass flow hypothesis to explain how sap moves from a source to a sink. (4 marks)",
        "kind": "written",
        "hints": [
          "Start at the source: sucrose, then water potential, then water, then pressure."
        ],
        "criteria": "<p>Mark points:</p><ul><li>At the source, proton pumps establish an H⁺ gradient and H⁺/sucrose co-transport loads companion cells; sucrose enters sieve tubes.</li><li>This lowers the water potential, so water enters the sieve tubes from the xylem by osmosis.</li><li>This increases the hydrostatic pressure at the source.</li><li>At the sink, sucrose is removed (used in respiration or stored), so water leaves and pressure is lower; sap flows from high to low pressure.</li></ul>",
        "model": "At the source, proton pumps establish an H⁺ gradient. H⁺ and sucrose enter companion cells by co-transport, and sucrose enters sieve tubes. This lowers the water potential, so water enters from the xylem by osmosis, raising the hydrostatic pressure. At the sink, sucrose is removed for respiration or storage, water leaves and the pressure is lower, so sap flows from high to low pressure.",
        "next": "challenge-ph-ring"
      },
      "challenge-ph-ring": {
        "route": "challenge",
        "teaching": "<ul><li>Removing bark takes away one transport tissue and leaves the other.</li><li>Decide which way that tissue was carrying substances, and what happens where the route stops.</li></ul>",
        "title": "A ringed tree",
        "intro": "<p>A ring of bark, including the phloem, was removed all the way round a tree trunk. The xylem was left intact. The diagram shows the trunk after some weeks.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 250\" role=\"img\" aria-labelledby=\"pt-ring-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"pt-ring-fig-t\">Diagram of a tree. The crown of leaves is at the top. A band of bark has been removed all the way round the trunk, leaving pale wood. The trunk is swollen just above the band and normal below it, with roots at the base.</title><ellipse cx=\"90\" cy=\"46\" rx=\"62\" ry=\"38\" fill=\"#cfe3c4\" stroke=\"#6b8f5e\" stroke-width=\"1.6\"/><path d=\"M78 84V126Q78 136 70 142Q64 150 78 158V178H102V158Q116 150 110 142Q102 136 102 126V84Z\" fill=\"#c9a679\" stroke=\"#8a6d3b\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M78 158H102V172H78Z\" fill=\"#ecdcb8\" stroke=\"#8a6d3b\" stroke-width=\"1.4\"/><path d=\"M78 178L62 214M90 178V218M102 178L118 214\" stroke=\"#8a6d3b\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M114 142L168 112\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"172\" y=\"117\" font-size=\"14\" fill=\"#000\">Swelling</text><path d=\"M104 165L168 165\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"172\" y=\"161\" font-size=\"14\" fill=\"#000\">Ring of bark and</text><text x=\"172\" y=\"177\" font-size=\"14\" fill=\"#000\">phloem removed</text><path d=\"M130 40L168 40\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"172\" y=\"45\" font-size=\"14\" fill=\"#000\">Leaves</text><path d=\"M112 212L168 212\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"172\" y=\"217\" font-size=\"14\" fill=\"#000\">Roots</text></svg></div></figure>",
        "prompt": "Which explanation fits the swelling?",
        "kind": "choice",
        "choices": [
          [
            "sugar",
            "Sugars from the leaves could not pass the ring, so they built up above it"
          ],
          [
            "water",
            "Water could not move up past the ring"
          ],
          [
            "roots",
            "Sugars from the roots built up above the ring"
          ],
          [
            "xylem",
            "The xylem was blocked, so water collected above the ring"
          ]
        ],
        "answer": "sugar",
        "hints": [
          "Which tissue was removed, and which way do sugars move from the leaves?"
        ],
        "correct": "Phloem was removed, so sugars moving down from the leaves built up above the ring; water still rose in the intact xylem.",
        "retry": "The xylem was left intact, so water still moved up.",
        "model": "Sugars from the leaves could not pass the ring, so they built up above it.",
        "next": "challenge-ph-label"
      },
      "challenge-ph-label": {
        "route": "challenge",
        "teaching": "<ul><li>A radioactive label follows an atom, not one particular molecule.</li><li>Think about what else a leaf can make from carbon dioxide, and how mixtures can be separated.</li></ul>",
        "title": "What does the label show?",
        "intro": "<p>Radioactivity from the ¹⁴C supplied to the leaf was detected in sap collected from an aphid stylet. A student says this proves the sap contains labelled sucrose.</p>",
        "prompt": "Explain why this conclusion is not justified, and suggest how it could be tested. (2 marks)",
        "kind": "written",
        "hints": [
          "Which molecules could contain carbon from the carbon dioxide?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>The ¹⁴C could be in other organic substances made from the carbon dioxide, such as amino acids / other sugars.</li><li>Identify the labelled substance, for example by chromatography of the sap.</li></ul>",
        "model": "Carbon from the labelled carbon dioxide could be in other organic substances, such as amino acids, not only sucrose. The labelled substance would need to be identified, for example by separating the sap by chromatography.",
        "next": "challenge-ph-evaluate"
      },
      "challenge-ph-evaluate": {
        "route": "challenge",
        "teaching": "<ul><li>“Proves” is a strong word: a model with several steps needs evidence for each.</li><li>Say what the observation does show, then which steps it does not test.</li></ul>",
        "title": "Evaluate the claim",
        "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Simulated arrival of radioactivity in the stem below a labelled leaf\"><table><caption>Simulated arrival of radioactivity in the stem below a labelled leaf</caption><thead><tr><th scope=\"col\">Point</th><th scope=\"col\">Distance from leaf / cm</th><th scope=\"col\">Time of peak</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>10</td><td>10:00</td></tr><tr><th scope=\"row\">B</th><td>70</td><td>10:45</td></tr></tbody></table></div><p>A student claims: “Sap flowing out of a cut stylet proves the mass flow hypothesis.”</p>",
        "prompt": "Evaluate this claim. (3 marks)",
        "kind": "written",
        "hints": [
          "What does the flow show? What does the hypothesis also need to be true?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Supports: outflow without suction indicates higher pressure inside the sieve tube than at the cut end.</li><li>Supports: if both peaks track the same labelled material, their timing is consistent with transport away from the leaf at 80 cm h⁻¹.</li><li>Limit: the observations do not measure a pressure difference from source to sink.</li><li>Limit: they do not establish that sucrose loading caused the pressure difference.</li></ul><p>Any three, including at least one point of support and one limitation.</p>",
        "model": "Outflow without suction indicates higher pressure inside the sieve tube than at the cut end. The tracer results are compatible with transport away from the leaf. The observations do not establish a pressure difference from source to sink or show that sucrose loading caused it.",
        "next": null
      }
    },
    "ids": [
      "challenge-ph-source",
      "challenge-ph-stylet",
      "challenge-ph-speed",
      "challenge-ph-massflow",
      "challenge-ph-ring",
      "challenge-ph-label",
      "challenge-ph-evaluate"
    ],
    "previousTask": {
      "challenge-ph-stylet": "challenge-ph-source",
      "challenge-ph-speed": "challenge-ph-stylet",
      "challenge-ph-massflow": "challenge-ph-speed",
      "challenge-ph-ring": "challenge-ph-massflow",
      "challenge-ph-label": "challenge-ph-ring",
      "challenge-ph-evaluate": "challenge-ph-label"
    },
    "teaching": "<p>In an active apoplast loading pathway, proton pumps use ATP to move H⁺ out of companion cells. H⁺ returns down its gradient through a co-transporter, carrying sucrose into the cells. Sucrose enters sieve tubes, lowering water potential so water enters by osmosis. The resulting hydrostatic-pressure difference drives mass flow from source to sink.</p>"
  }
};
