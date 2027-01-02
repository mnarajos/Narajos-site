/* Copied AQA fish exchange lesson and Challenge, adapted for OCR Biology A. */
window.OcrFishCopy = {
  "concept": {
    "id": "fish",
    "title": "Gas exchange in fish",
    "spec": "OCR H420 3.1.1(f,g)",
    "needs": [],
    "key": [
      "Fish gills are made of many <b>gill filaments</b>, each covered in thin <b>lamellae</b>. This gives a large surface area and a short diffusion distance.",
      "Water enters the mouth and is forced over the gills.",
      "In the <b>countercurrent</b> system, blood in the lamellae flows in the <b>opposite direction</b> to the water. Water can maintain a higher oxygen partial pressure than the adjacent blood along the <b>whole length</b> of the lamella, maintaining a diffusion gradient.",
      "In parallel flow, the gradient decreases and may reach equilibrium; where the partial pressures are equal, there is no net diffusion."
    ],
    "gate": "The countercurrent principle reappears in kidneys and in heat exchange. Learn the idea, not just the fish.",
    "st": 2,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Gills have many gill filaments covered in thin lamellae, giving a large surface area and short diffusion distance. Water enters the mouth and is forced over the gills. In the countercurrent system, blood in the lamellae flows the opposite way to the water, so the water stays more oxygenated than the blood next to it along the whole lamella and a diffusion gradient is maintained. In parallel flow the gradient falls and can reach equilibrium.</p>",
    "tasks": {
      "fi-counter": {
        "route": "challenge",
        "title": "Countercurrent flow",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 162\" role=\"img\" aria-labelledby=\"fi-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"fi-fig-t\">Diagram of one gill lamella. Blood flows inside the lamella from left to right. Water flows over both surfaces of the lamella from right to left.</title><defs><marker id=\"fi-arr-r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#c0392b\"/></marker><marker id=\"fi-arr-b\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#3b6fb6\"/></marker></defs><rect x=\"20\" y=\"52\" width=\"210\" height=\"54\" rx=\"27\" fill=\"#f6d2cc\" stroke=\"#d29a91\" stroke-width=\"2\"/><path d=\"M54 90H196\" stroke=\"#c0392b\" stroke-width=\"3\" marker-end=\"url(#fi-arr-r)\"/><path d=\"M232 34H22\" stroke=\"#3b6fb6\" stroke-width=\"3\" marker-end=\"url(#fi-arr-b)\"/><path d=\"M232 126H22\" stroke=\"#3b6fb6\" stroke-width=\"3\" marker-end=\"url(#fi-arr-b)\"/><text x=\"127\" y=\"22\" font-size=\"14\" fill=\"#000\" text-anchor=\"middle\">water</text><text x=\"127\" y=\"152\" font-size=\"14\" fill=\"#000\" text-anchor=\"middle\">water</text><text x=\"125\" y=\"76\" font-size=\"14\" fill=\"#000\" text-anchor=\"middle\">blood</text><path d=\"M226 92L242 104\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"246\" y=\"109\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">lamella</text></svg></div></figure><p>The diagram shows the flow of blood and water at one gill lamella.</p>",
        "prompt": "What does “countercurrent” mean here?",
        "kind": "choice",
        "choices": [
          [
            "opp",
            "Blood and water flow in opposite directions"
          ],
          [
            "same",
            "Blood and water flow in the same direction"
          ],
          [
            "still",
            "Water stays still while blood moves"
          ],
          [
            "pulse",
            "Water flows in pulses"
          ]
        ],
        "answer": "opp",
        "hints": [
          "Counter means against."
        ],
        "correct": "Blood flows in the opposite direction to the water passing over the lamellae.",
        "retry": "Same-direction flow is parallel flow.",
        "model": "Opposite directions.",
        "next": "fi-read",
        "teaching": "<ul><li>Gas exchange involves water passing over the gills and blood moving through them.</li><li>Compare the directions of the two flows at the same place.</li></ul>"
      },
      "fi-read": {
        "route": "challenge",
        "title": "Read the graph",
        "intro": "<p>The graph shows the oxygen partial pressure in water and blood along one lamella with countercurrent flow.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 254\" role=\"img\" aria-labelledby=\"fi-read-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"fi-read-fig-t\">Graph of oxygen partial pressure along one lamella with countercurrent flow. Water falls steadily from 10 kPa where it enters to 2 kPa where it leaves. Blood, next to it, is always 1.5 kPa lower: 8.5 kPa where water enters, 4.5 kPa in the middle and 0.5 kPa where water leaves.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M114.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M227.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 148.4H284\" stroke=\"#e3e7e6\"/><path d=\"M58 114.8H284\" stroke=\"#e3e7e6\"/><path d=\"M58 81.2H284\" stroke=\"#e3e7e6\"/><path d=\"M58 47.599999999999994H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"114.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">25</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">50</text><text x=\"227.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">75</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">100</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"152.4\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2</text><text x=\"52\" y=\"118.8\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">4</text><text x=\"52\" y=\"85.2\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">6</text><text x=\"52\" y=\"51.599999999999994\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">8</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">10</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Distance along lamella from where</text><text x=\"171\" y=\"248\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">water enters / %</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Oxygen partial pressure / kPa</text><path d=\"M58.0 14.0L114.5 47.6L171.0 81.2L227.5 114.8L284.0 148.4\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"14.0\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"114.5\" cy=\"47.6\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"171.0\" cy=\"81.2\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"227.5\" cy=\"114.8\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"284.0\" cy=\"148.4\" r=\"2.6\" fill=\"#3b6fb6\"/><text x=\"234.28\" y=\"103.04\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">water</text><path d=\"M58.0 39.2L114.5 72.8L171.0 106.4L227.5 140.0L284.0 173.6\" stroke=\"#c0392b\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"39.2\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"114.5\" cy=\"72.8\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"171.0\" cy=\"106.4\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"227.5\" cy=\"140.0\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"284.0\" cy=\"173.6\" r=\"2.6\" fill=\"#c0392b\"/><text x=\"171\" y=\"161.84\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">blood</text></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "What is the difference in oxygen partial pressure between water and blood in the middle of the lamella?",
        "kind": "number",
        "answer": 1.5,
        "tolerance": 0,
        "unitLabel": "kPa",
        "hints": [
          "Read both lines halfway along the lamella, then subtract."
        ],
        "correct": "6.0 − 4.5 = 1.5 kPa; the difference is similar along the whole lamella.",
        "retry": "Subtract the blood value from the water value.",
        "model": "1.5 kPa.",
        "next": "fi-why",
        "teaching": "<ul><li>Read both values at the same position on the horizontal axis.</li><li>For example, the difference between 70% and 50% is 20 percentage points.</li></ul>"
      },
      "fi-why": {
        "route": "challenge",
        "title": "Why countercurrent is efficient",
        "intro": "<p>The graph shows the oxygen partial pressure in water and blood along one lamella with countercurrent flow.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 254\" role=\"img\" aria-labelledby=\"fi-why-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"fi-why-fig-t\">Graph of oxygen partial pressure along one lamella with countercurrent flow. Water falls steadily from 10 kPa where it enters to 2 kPa where it leaves. Blood, next to it, is always 1.5 kPa lower: 8.5 kPa where water enters, 4.5 kPa in the middle and 0.5 kPa where water leaves.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M114.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M227.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 148.4H284\" stroke=\"#e3e7e6\"/><path d=\"M58 114.8H284\" stroke=\"#e3e7e6\"/><path d=\"M58 81.2H284\" stroke=\"#e3e7e6\"/><path d=\"M58 47.599999999999994H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"114.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">25</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">50</text><text x=\"227.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">75</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">100</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"152.4\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2</text><text x=\"52\" y=\"118.8\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">4</text><text x=\"52\" y=\"85.2\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">6</text><text x=\"52\" y=\"51.599999999999994\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">8</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">10</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Distance along lamella from where</text><text x=\"171\" y=\"248\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">water enters / %</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Oxygen partial pressure / kPa</text><path d=\"M58.0 14.0L114.5 47.6L171.0 81.2L227.5 114.8L284.0 148.4\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"14.0\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"114.5\" cy=\"47.6\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"171.0\" cy=\"81.2\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"227.5\" cy=\"114.8\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"284.0\" cy=\"148.4\" r=\"2.6\" fill=\"#3b6fb6\"/><text x=\"234.28\" y=\"103.04\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">water</text><path d=\"M58.0 39.2L114.5 72.8L171.0 106.4L227.5 140.0L284.0 173.6\" stroke=\"#c0392b\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"39.2\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"114.5\" cy=\"72.8\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"171.0\" cy=\"106.4\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"227.5\" cy=\"140.0\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"284.0\" cy=\"173.6\" r=\"2.6\" fill=\"#c0392b\"/><text x=\"171\" y=\"161.84\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">blood</text></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Explain why the countercurrent system allows blood to take up so much oxygen. (3 marks)",
        "kind": "written",
        "hints": [
          "Look at the gap between the two lines at each position."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Water has a higher oxygen partial pressure than adjacent blood along the whole lamella.</li><li>So an oxygen diffusion gradient is maintained along the exchange surface.</li><li>In this model, blood leaving the lamella is next to entering water at 10 kPa and reaches 8.5 kPa; equilibrium is not reached.</li></ul>",
        "model": "Along the lamella the water has a higher oxygen partial pressure than the adjacent blood, so oxygen diffuses into the blood. In this model, blood leaving the lamella meets water at 10 kPa and reaches 8.5 kPa.",
        "next": "fi-parallel",
        "teaching": "<ul><li>Net diffusion depends on a difference in concentration across a surface.</li><li>To explain sustained transfer, compare the two sides at several points along the surface.</li></ul>"
      },
      "fi-parallel": {
        "route": "challenge",
        "title": "Parallel flow",
        "intro": "<p>In a model with parallel flow, water and blood flow in the same direction. At one point, their oxygen partial pressures become equal.</p>",
        "prompt": "What happens to net oxygen diffusion at that point?",
        "kind": "choice",
        "choices": [
          [
            "none",
            "There is no net diffusion"
          ],
          [
            "in",
            "There is net diffusion into the blood"
          ],
          [
            "out",
            "There is net diffusion into the water"
          ],
          [
            "active",
            "Oxygen is pumped into the blood by active transport"
          ]
        ],
        "answer": "none",
        "hints": [
          "A difference in oxygen partial pressure is needed for net diffusion."
        ],
        "correct": "When the oxygen partial pressures are equal, there is no net diffusion at that point.",
        "retry": "Compare the partial pressures on the two sides.",
        "model": "There is no net diffusion where the partial pressures are equal.",
        "next": "fi-area",
        "teaching": "<ul><li>Net diffusion depends on a difference between the two sides of a surface.</li><li>Think about what happens to net movement as that difference gets smaller.</li></ul>"
      },
      "fi-area": {
        "route": "challenge",
        "title": "Surface area of gills",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure lesson-challenge-photo\" style=\"margin:1rem 0;width:100%;max-width:16rem\"><img src=\"/assets/micrographs/wellcome-sturgeon-gill.webp\" width=\"480\" height=\"640\" alt=\"Photograph of one gill arch from a sturgeon, with hundreds of thin red gill filaments in a row along the curved arch.\" loading=\"lazy\" style=\"display:block;width:100%;height:auto;border-radius:6px\"><figcaption style=\"font-size:.8rem\">Michael Frank, Royal College of Surgeons, Wellcome Collection. CC BY 4.0.</figcaption></figure><p>The photograph shows one gill arch from a sturgeon. A fish has 4 gill arches on each side. Each arch has 200 filaments. Each filament has a total lamella area of 2.5 mm².</p>",
        "prompt": "Calculate the total lamella surface area of the fish’s gills, in mm².",
        "kind": "number",
        "answer": 4000,
        "tolerance": 0,
        "unitLabel": "mm²",
        "hints": [
          "First find the total number of filaments. Gill arches are on both sides."
        ],
        "correct": "8 × 200 × 2.5 = 4,000 mm².",
        "retry": "Remember both sides: 8 arches.",
        "model": "4,000 mm².",
        "next": "fi-active",
        "teaching": "<ul><li>Find the total number of structures before multiplying by the area of each one.</li><li>For example, three groups of four surfaces with area 2 mm² each have a total area of 24 mm².</li></ul>"
      },
      "fi-active": {
        "route": "challenge",
        "title": "Active fish",
        "intro": "<p>Tuna swim fast and continuously. Their gills have more lamellae per filament and thinner lamellae than slow-moving fish.</p>",
        "prompt": "Explain how these features help tuna. (2 marks)",
        "kind": "written",
        "hints": [
          "Link each feature to a factor affecting diffusion."
        ],
        "criteria": "<p>Mark points:</p><ul><li>More lamellae give a larger surface area for gas exchange.</li><li>Thinner lamellae give a shorter diffusion distance, so more oxygen diffuses into the blood per second for their high rate of respiration.</li></ul>",
        "model": "More lamellae give a larger surface area, and thinner lamellae a shorter diffusion distance. Together, oxygen diffuses into the blood faster, supplying their high rate of respiration.",
        "next": "fi-evaluate",
        "teaching": "<ul><li>Exchange depends on factors including surface area and diffusion distance.</li><li>Link each structural feature to a factor, then consider oxygen demand during respiration.</li></ul>"
      },
      "fi-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A student says: “Fish gills collapse out of water, so fish die in air because there is no oxygen in air.”</p>",
        "prompt": "Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "Is there oxygen in air? What happens to the gill structure?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Air contains oxygen, so “no oxygen in air” is wrong.</li><li>Out of water, the filaments / lamellae stick together, greatly reducing the surface area.</li><li>The lamellae may also dry out, so not enough oxygen diffuses into the blood and the fish dies.</li></ul><p>Any three.</p>",
        "model": "Air contains oxygen, so that part is wrong. The reason fish die is that, without water to support them, the filaments and lamellae stick together and the surface area falls hugely; they also dry out. Too little oxygen diffuses into the blood.",
        "next": null,
        "teaching": "<ul><li>A statement can contain a correct observation and an incorrect explanation.</li><li>Consider both the availability of oxygen and whether the exchange surface can function.</li></ul>"
      }
    },
    "ids": [
      "fi-counter",
      "fi-read",
      "fi-why",
      "fi-parallel",
      "fi-area",
      "fi-active",
      "fi-evaluate"
    ],
    "previousTask": {
      "fi-read": "fi-counter",
      "fi-why": "fi-read",
      "fi-parallel": "fi-why",
      "fi-area": "fi-parallel",
      "fi-active": "fi-area",
      "fi-evaluate": "fi-active"
    }
  }
};
