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
        "next": "fi-read"
      },
      "fi-read": {
        "route": "challenge",
        "title": "Read the graph",
        "intro": "<p>The graph shows the oxygen saturation of water and blood along one lamella with countercurrent flow.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 254\" role=\"img\" aria-labelledby=\"fi-read-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"fi-read-fig-t\">Graph of oxygen saturation along one lamella with countercurrent flow. Water falls steadily from 100% where it enters to 20% where it leaves. Blood, next to it, is always 15 percentage points lower: 85% where the water enters, 45% in the middle and 5% where the water leaves.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M114.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M227.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 148.4H284\" stroke=\"#e3e7e6\"/><path d=\"M58 114.8H284\" stroke=\"#e3e7e6\"/><path d=\"M58 81.2H284\" stroke=\"#e3e7e6\"/><path d=\"M58 47.599999999999994H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"114.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">25</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">50</text><text x=\"227.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">75</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">100</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"152.4\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">20</text><text x=\"52\" y=\"118.8\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">40</text><text x=\"52\" y=\"85.2\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">60</text><text x=\"52\" y=\"51.599999999999994\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">80</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">100</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Distance along lamella from where</text><text x=\"171\" y=\"248\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">water enters / %</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Oxygen saturation / %</text><path d=\"M58.0 14.0L114.5 47.6L171.0 81.2L227.5 114.8L284.0 148.4\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"14.0\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"114.5\" cy=\"47.6\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"171.0\" cy=\"81.2\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"227.5\" cy=\"114.8\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"284.0\" cy=\"148.4\" r=\"2.6\" fill=\"#3b6fb6\"/><text x=\"234.28\" y=\"103.04\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">water</text><path d=\"M58.0 39.2L114.5 72.8L171.0 106.4L227.5 140.0L284.0 173.6\" stroke=\"#c0392b\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"39.2\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"114.5\" cy=\"72.8\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"171.0\" cy=\"106.4\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"227.5\" cy=\"140.0\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"284.0\" cy=\"173.6\" r=\"2.6\" fill=\"#c0392b\"/><text x=\"171\" y=\"161.84\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">blood</text></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "What is the difference in oxygen saturation between water and blood in the middle of the lamella (50%)?",
        "kind": "number",
        "answer": 15,
        "tolerance": 0,
        "unitLabel": "percentage points",
        "hints": [
          "60 − 45."
        ],
        "correct": "60 − 45 = 15 percentage points; the difference is similar along the whole lamella.",
        "retry": "Subtract the blood value from the water value.",
        "model": "15 percentage points.",
        "next": "fi-why"
      },
      "fi-why": {
        "route": "challenge",
        "title": "Why countercurrent is efficient",
        "intro": "<p>The graph shows the oxygen saturation of water and blood along one lamella with countercurrent flow.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 254\" role=\"img\" aria-labelledby=\"fi-why-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"fi-why-fig-t\">Graph of oxygen saturation along one lamella with countercurrent flow. Water falls steadily from 100% where it enters to 20% where it leaves. Blood, next to it, is always 15 percentage points lower: 85% where the water enters, 45% in the middle and 5% where the water leaves.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M114.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M227.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 148.4H284\" stroke=\"#e3e7e6\"/><path d=\"M58 114.8H284\" stroke=\"#e3e7e6\"/><path d=\"M58 81.2H284\" stroke=\"#e3e7e6\"/><path d=\"M58 47.599999999999994H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"114.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">25</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">50</text><text x=\"227.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">75</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">100</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"152.4\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">20</text><text x=\"52\" y=\"118.8\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">40</text><text x=\"52\" y=\"85.2\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">60</text><text x=\"52\" y=\"51.599999999999994\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">80</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">100</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Distance along lamella from where</text><text x=\"171\" y=\"248\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">water enters / %</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Oxygen saturation / %</text><path d=\"M58.0 14.0L114.5 47.6L171.0 81.2L227.5 114.8L284.0 148.4\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"14.0\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"114.5\" cy=\"47.6\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"171.0\" cy=\"81.2\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"227.5\" cy=\"114.8\" r=\"2.6\" fill=\"#3b6fb6\"/><circle cx=\"284.0\" cy=\"148.4\" r=\"2.6\" fill=\"#3b6fb6\"/><text x=\"234.28\" y=\"103.04\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">water</text><path d=\"M58.0 39.2L114.5 72.8L171.0 106.4L227.5 140.0L284.0 173.6\" stroke=\"#c0392b\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"39.2\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"114.5\" cy=\"72.8\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"171.0\" cy=\"106.4\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"227.5\" cy=\"140.0\" r=\"2.6\" fill=\"#c0392b\"/><circle cx=\"284.0\" cy=\"173.6\" r=\"2.6\" fill=\"#c0392b\"/><text x=\"171\" y=\"161.84\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">blood</text></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Explain why the countercurrent system allows blood to take up so much oxygen. (3 marks)",
        "kind": "written",
        "hints": [
          "Look at the gap between the two lines at each position."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Water always has a higher oxygen saturation than the blood next to it (along the whole lamella).</li><li>So a diffusion / concentration gradient is maintained all the way along.</li><li>Blood leaving the lamella has picked up oxygen from water at near 100%, so it becomes highly saturated (85%) / equilibrium is not reached.</li></ul>",
        "model": "All along the lamella the water is more oxygenated than the blood next to it, so oxygen keeps diffusing into the blood. Blood leaving the lamella meets water that has just entered, at 100%, so it reaches 85% saturation; equilibrium is never reached.",
        "next": "fi-parallel"
      },
      "fi-parallel": {
        "route": "challenge",
        "title": "Parallel flow",
        "intro": "<p>In a model with parallel flow, water enters at 100% saturation and blood at 0%, both flowing the same way.</p>",
        "prompt": "What is the maximum saturation the blood could reach?",
        "kind": "choice",
        "choices": [
          [
            "50",
            "About 50%, when water and blood reach equilibrium"
          ],
          [
            "100",
            "100%"
          ],
          [
            "85",
            "85%"
          ],
          [
            "0",
            "0%"
          ]
        ],
        "answer": "50",
        "hints": [
          "Where does net diffusion stop in parallel flow?"
        ],
        "correct": "In parallel flow, oxygen diffuses until water and blood are equal, about 50% each; then there is no net diffusion.",
        "retry": "Net diffusion stops when the two are equal.",
        "model": "About 50%.",
        "next": "fi-area"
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
          "8 arches × 200 filaments × 2.5 mm²."
        ],
        "correct": "8 × 200 × 2.5 = 4,000 mm².",
        "retry": "Remember both sides: 8 arches.",
        "model": "4,000 mm².",
        "next": "fi-active"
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
        "next": "fi-evaluate"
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
        "criteria": "<p>Mark points:</p><ul><li>Air contains more oxygen than water, so “no oxygen” is wrong.</li><li>Out of water, the filaments / lamellae stick together, greatly reducing the surface area.</li><li>The lamellae may also dry out, so not enough oxygen diffuses into the blood and the fish dies.</li></ul><p>Any three.</p>",
        "model": "Air actually contains more oxygen than water, so that part is wrong. The reason fish die is that, without water to support them, the filaments and lamellae stick together and the surface area falls hugely; they also dry out. Too little oxygen diffuses into the blood.",
        "next": null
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
