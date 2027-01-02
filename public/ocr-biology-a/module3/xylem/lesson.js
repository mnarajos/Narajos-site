/* Full copied AQA xylem Challenge, under OCR review. */
window.OcrXylemCopy = {
  "concept": {
    "id": "xylem",
    "title": "Xylem and the cohesion-tension theory",
    "spec": "OCR H420 3.1.3(b–d)",
    "needs": [],
    "key": [
      "<b>Xylem</b> is the tissue that transports water and mineral ions in solution. Xylem vessels are long, hollow tubes of dead cells with no end walls, strengthened by lignin.",
      "<b>Cohesion-tension</b>: water evaporates from mesophyll cell walls into the air spaces. Water vapour diffuses out through the stomata (<b>transpiration</b>). This makes the water potential of the mesophyll cells more negative, so water moves into them from the xylem.",
      "This pulls water up the xylem, creating <b>tension</b>. Water molecules are held together by <b>hydrogen bonds</b> (<b>cohesion</b>), so a continuous column of water is pulled up. Water also sticks to the xylem walls (<b>adhesion</b>).",
      "In a well-watered plant, transpiration usually increases with brighter light, higher temperature, lower humidity and more air movement. Other conditions and changes in stomatal opening can affect the response. A <b>potometer</b> measures water uptake, which estimates transpiration."
    ],
    "gate": "Cohesion comes from the hydrogen bonds in topic 1. The xylem is water chemistry on a large scale.",
    "st": 2,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Water evaporates from mesophyll cell walls and water vapour diffuses out through stomata. This lowers mesophyll water potential, drawing water from xylem. Tension pulls the continuous water column upward; cohesion helps keep it continuous.</p>",
    "tasks": {
      "challenge-xy-vessel": {
        "route": "challenge",
        "teaching": "<ul><li>A column of water stays joined because its molecules are attracted to each other.</li><li>Think about which features of a tube would let that column run from end to end without being interrupted.</li></ul>",
        "title": "Built for a water column",
        "intro": "<p>Water moves up a plant in the xylem as a continuous column.</p>",
        "prompt": "Which feature of xylem vessels allows water to move up as a continuous column?",
        "kind": "choice",
        "choices": [
          [
            "ends",
            "They are hollow tubes with no end walls"
          ],
          [
            "alive",
            "They contain living cytoplasm"
          ],
          [
            "pores",
            "They have end walls with small pores"
          ],
          [
            "thin",
            "Their walls are thin and flexible"
          ]
        ],
        "answer": "ends",
        "hints": [
          "What would interrupt a column of water moving through a tube?"
        ],
        "correct": "Xylem vessels are long, hollow tubes of dead cells with no end walls, so nothing interrupts the water column. Lignin strengthens their walls.",
        "retry": "Xylem vessels are dead cells, strengthened by lignin. What is missing between one cell and the next?",
        "model": "They are hollow tubes with no end walls.",
        "next": "challenge-xy-trunk"
      },
      "challenge-xy-trunk": {
        "route": "challenge",
        "teaching": "<ul><li>Water under tension is being pulled, and that pull also acts on the walls of the vessels holding it.</li><li>Read the time from the graph, then ask what the leaves are doing at that time of day.</li></ul>",
        "title": "A shrinking trunk",
        "intro": "<p>The graph shows the diameter of one tree trunk through a sunny day.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"pt-trunk-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"pt-trunk-fig-t\">Graph of the diameter of a tree trunk through one sunny day. The diameter is 812.40 mm at 06:00, 812.38 at 08:00, 812.30 at 10:00, 812.20 at 12:00, 812.15 at 14:00, 812.18 at 16:00, 812.25 at 18:00, 812.31 at 20:00 and 812.35 at 22:00.</title><path d=\"M80 14V182\" stroke=\"#e3e7e6\"/><path d=\"M104.875 14V182\" stroke=\"#e3e7e6\"/><path d=\"M129.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M154.625 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M204.375 14V182\" stroke=\"#e3e7e6\"/><path d=\"M229.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M254.125 14V182\" stroke=\"#e3e7e6\"/><path d=\"M279 14V182\" stroke=\"#e3e7e6\"/><path d=\"M80 182H279\" stroke=\"#e3e7e6\"/><path d=\"M80 158.0000000000234H279\" stroke=\"#e3e7e6\"/><path d=\"M80 133.9999999999922H279\" stroke=\"#e3e7e6\"/><path d=\"M80 110.00000000001559H279\" stroke=\"#e3e7e6\"/><path d=\"M80 86.000000000039H279\" stroke=\"#e3e7e6\"/><path d=\"M80 62.00000000000779H279\" stroke=\"#e3e7e6\"/><path d=\"M80 38.00000000003118H279\" stroke=\"#e3e7e6\"/><path d=\"M80 14H279\" stroke=\"#e3e7e6\"/><text x=\"80\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">06:00</text><text x=\"129.75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10:00</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">14:00</text><text x=\"229.25\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">18:00</text><text x=\"279\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">22:00</text><text x=\"74\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.10</text><text x=\"74\" y=\"162.0000000000234\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.15</text><text x=\"74\" y=\"137.9999999999922\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.20</text><text x=\"74\" y=\"114.00000000001559\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.25</text><text x=\"74\" y=\"90.000000000039\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.30</text><text x=\"74\" y=\"66.00000000000779\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.35</text><text x=\"74\" y=\"42.00000000003118\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.40</text><text x=\"74\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.45</text><path d=\"M80 14V182H279\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time of day</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Trunk diameter / mm</text><path d=\"M80.0 38.0L104.9 47.6L129.8 86.0L154.6 134.0L179.5 158.0L204.4 143.6L229.3 110.0L254.1 81.2L279.0 62.0\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"80.0\" cy=\"38.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"104.9\" cy=\"47.6\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"129.8\" cy=\"86.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"154.6\" cy=\"134.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"179.5\" cy=\"158.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"204.4\" cy=\"143.6\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"229.3\" cy=\"110.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"254.1\" cy=\"81.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"279.0\" cy=\"62.0\" r=\"2.6\" fill=\"#c8553d\"/></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Why was the trunk narrowest in the early afternoon?",
        "kind": "choice",
        "choices": [
          [
            "tension",
            "Transpiration was fastest, so tension in the xylem pulled the vessel walls inwards"
          ],
          [
            "growth",
            "The tree grows more slowly in the afternoon"
          ],
          [
            "sugar",
            "Sugars were removed from the trunk for respiration"
          ],
          [
            "root",
            "Root pressure was highest, squeezing the trunk"
          ]
        ],
        "answer": "tension",
        "hints": [
          "When is transpiration fastest? What does it do to the water in the xylem?"
        ],
        "correct": "Faster transpiration pulls water up the xylem under greater tension, which pulls the vessel walls inwards, so the trunk narrows.",
        "retry": "Think about the water column being pulled up from the leaves.",
        "model": "Transpiration was fastest, so tension in the xylem pulled the walls inwards.",
        "next": "challenge-xy-explain"
      },
      "challenge-xy-explain": {
        "route": "challenge",
        "teaching": "<ul><li>Build the explanation in order: what happens in the leaf, then what that does to the water in the xylem.</li><li>Finish by linking your chain to the change shown in the data.</li></ul>",
        "title": "Explain the change",
        "intro": "<p>The graph shows the diameter of one tree trunk through a sunny day.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"pt-explain-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"pt-explain-fig-t\">Graph of the diameter of a tree trunk through one sunny day. The diameter is 812.40 mm at 06:00, 812.38 at 08:00, 812.30 at 10:00, 812.20 at 12:00, 812.15 at 14:00, 812.18 at 16:00, 812.25 at 18:00, 812.31 at 20:00 and 812.35 at 22:00.</title><path d=\"M80 14V182\" stroke=\"#e3e7e6\"/><path d=\"M104.875 14V182\" stroke=\"#e3e7e6\"/><path d=\"M129.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M154.625 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M204.375 14V182\" stroke=\"#e3e7e6\"/><path d=\"M229.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M254.125 14V182\" stroke=\"#e3e7e6\"/><path d=\"M279 14V182\" stroke=\"#e3e7e6\"/><path d=\"M80 182H279\" stroke=\"#e3e7e6\"/><path d=\"M80 158.0000000000234H279\" stroke=\"#e3e7e6\"/><path d=\"M80 133.9999999999922H279\" stroke=\"#e3e7e6\"/><path d=\"M80 110.00000000001559H279\" stroke=\"#e3e7e6\"/><path d=\"M80 86.000000000039H279\" stroke=\"#e3e7e6\"/><path d=\"M80 62.00000000000779H279\" stroke=\"#e3e7e6\"/><path d=\"M80 38.00000000003118H279\" stroke=\"#e3e7e6\"/><path d=\"M80 14H279\" stroke=\"#e3e7e6\"/><text x=\"80\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">06:00</text><text x=\"129.75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10:00</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">14:00</text><text x=\"229.25\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">18:00</text><text x=\"279\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">22:00</text><text x=\"74\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.10</text><text x=\"74\" y=\"162.0000000000234\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.15</text><text x=\"74\" y=\"137.9999999999922\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.20</text><text x=\"74\" y=\"114.00000000001559\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.25</text><text x=\"74\" y=\"90.000000000039\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.30</text><text x=\"74\" y=\"66.00000000000779\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.35</text><text x=\"74\" y=\"42.00000000003118\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.40</text><text x=\"74\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.45</text><path d=\"M80 14V182H279\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time of day</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Trunk diameter / mm</text><path d=\"M80.0 38.0L104.9 47.6L129.8 86.0L154.6 134.0L179.5 158.0L204.4 143.6L229.3 110.0L254.1 81.2L279.0 62.0\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"80.0\" cy=\"38.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"104.9\" cy=\"47.6\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"129.8\" cy=\"86.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"154.6\" cy=\"134.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"179.5\" cy=\"158.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"204.4\" cy=\"143.6\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"229.3\" cy=\"110.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"254.1\" cy=\"81.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"279.0\" cy=\"62.0\" r=\"2.6\" fill=\"#c8553d\"/></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Use the cohesion-tension theory to explain why the trunk diameter decreased during the day. (4 marks)",
        "kind": "written",
        "hints": [
          "Start at the leaves: what happens to water there? Then what happens in the xylem?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Water evaporates from the leaves / transpiration through stomata (increases in the day).</li><li>This lowers the water potential of the mesophyll cells, so water moves out of the xylem into them.</li><li>Water is pulled up the xylem as a continuous column because of cohesion / hydrogen bonds between water molecules.</li><li>This creates tension in the xylem, pulling the walls inwards, so the diameter decreases.</li></ul>",
        "model": "During the day water evaporates from the leaves and diffuses out through the stomata. The water potential of the mesophyll cells falls, so water moves into them from the xylem. Water molecules are held together by hydrogen bonds (cohesion), so a continuous column is pulled up, creating tension that pulls the xylem walls inwards and narrows the trunk.",
        "next": "challenge-xy-air"
      },
      "challenge-xy-air": {
        "route": "challenge",
        "teaching": "<ul><li>Cohesion only holds a column together where water molecules are next to each other.</li><li>Think about what could get into a cut vessel while the stem is in air.</li></ul>",
        "title": "Setting up a potometer",
        "intro": "<p>When a leafy shoot is set up in a potometer, its stem is cut and fitted to the apparatus under water.</p>",
        "prompt": "Why is the stem cut under water?",
        "kind": "choice",
        "choices": [
          [
            "air",
            "To stop air entering the xylem, which would break the continuous column of water"
          ],
          [
            "clean",
            "To wash sugars out of the phloem"
          ],
          [
            "cool",
            "To keep the leaves cool so they do not transpire"
          ],
          [
            "osmosis",
            "So that water enters the stem by osmosis"
          ]
        ],
        "answer": "air",
        "hints": [
          "What would an air bubble do to a column held together by cohesion?"
        ],
        "correct": "Air in the xylem would break the continuous water column, so water could not be pulled up.",
        "retry": "Think about what keeps the water column continuous.",
        "model": "To stop air entering the xylem and breaking the water column.",
        "next": "challenge-xy-rate"
      },
      "challenge-xy-rate": {
        "route": "challenge",
        "teaching": "<ul><li>A rate is a volume divided by the time taken to move it.</li><li>The water that has moved fills a thin cylinder, so use the radius and the distance moved. For example, π × 1² × 10 gives the volume for a radius of 1 mm and a distance of 10 mm.</li></ul>",
        "title": "Calculate the rate",
        "intro": "<p>A leafy shoot was set up in a potometer. The diagram shows the position of the air bubble in the capillary tube at the start and after 4 minutes. The radius of the capillary tube was 0.5 mm. Volume of a cylinder = πr²l.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 222\" role=\"img\" aria-labelledby=\"pt-potometer-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"pt-potometer-fig-t\">Diagram of a potometer. A leafy shoot is fixed into a water-filled tube that leads to a horizontal capillary tube. An air bubble in the capillary tube is shown at the start, at 6 mm on a scale in millimetres, and after 4 minutes, at 54 mm. The scale runs from 0 to 60 mm.</title><g stroke=\"#6b8f5e\" stroke-width=\"1.6\" fill=\"#cfe3c4\"><ellipse cx=\"22\" cy=\"38\" rx=\"20\" ry=\"8\" transform=\"rotate(-20 22 38)\"/><ellipse cx=\"56\" cy=\"34\" rx=\"20\" ry=\"8\" transform=\"rotate(20 56 34)\"/><ellipse cx=\"38\" cy=\"20\" rx=\"8\" ry=\"16\"/></g><path d=\"M38 58V112\" stroke=\"#6b8f5e\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M38 104V150H282\" fill=\"none\" stroke=\"#4d6f8f\" stroke-width=\"12\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 100V150H282\" fill=\"none\" stroke=\"#dbe8f3\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"96\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#d9c9a8\" stroke=\"#a47a3a\" stroke-width=\"1.2\"/><rect x=\"74.6\" y=\"146\" width=\"14\" height=\"8\" rx=\"4\" fill=\"#fff\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><rect x=\"247.4\" y=\"146\" width=\"14\" height=\"8\" rx=\"4\" fill=\"#fff\" stroke=\"#4d6f8f\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/><path d=\"M60 168H276\" stroke=\"#8a6d3b\" stroke-width=\"1.6\"/><path d=\"M60 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"60\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><path d=\"M96 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"96\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><path d=\"M132 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"132\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">20</text><path d=\"M168 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"168\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">30</text><path d=\"M204 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"204\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">40</text><path d=\"M240 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"240\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">50</text><path d=\"M276 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"276\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">60</text><text x=\"168\" y=\"214\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Scale / mm</text><path d=\"M82 145V102\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"64\" y=\"96\" font-size=\"14\" fill=\"#000\">Bubble at start</text><path d=\"M254 145V80\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"290\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">Bubble after 4 minutes</text><path d=\"M74 32L96 32\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"100\" y=\"37\" font-size=\"14\" fill=\"#000\">Leafy shoot</text><path d=\"M175 143V132\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"175\" y=\"126\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Capillary tube</text></svg></div></figure>",
        "prompt": "Calculate the rate of water uptake in mm³ min⁻¹. Give your answer to one decimal place.",
        "unitLabel": "mm³ min⁻¹",
        "kind": "number",
        "answer": 9.4,
        "tolerance": 0.05,
        "hints": [
          "Use the scale to find how far the bubble moved. Volume = πr²l, then divide by the time."
        ],
        "correct": "π × 0.5² × 48 = 37.7 mm³; ⟦37.7|4⟧ = 9.4 mm³ min⁻¹.",
        "retry": "Work out the volume with πr²l, then divide by the time.",
        "model": "9.4 mm³ min⁻¹ (π × 0.25 × 48 = 37.7 mm³ in 4 minutes).",
        "next": "challenge-xy-humid"
      },
      "challenge-xy-humid": {
        "route": "challenge",
        "teaching": "<ul><li>Water vapour diffuses down a gradient between the air spaces in the leaf and the air outside.</li><li>Decide how the change to the air around the leaves affects that gradient, then follow the effect down into the xylem.</li></ul>",
        "title": "A clear plastic bag",
        "intro": "<p>A leafy shoot was set up in a potometer. The diagram shows the position of the air bubble in the capillary tube at the start and after 4 minutes. The radius of the capillary tube was 0.5 mm. Volume of a cylinder = πr²l.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 222\" role=\"img\" aria-labelledby=\"pt-potometer-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"pt-potometer-fig-t\">Diagram of a potometer. A leafy shoot is fixed into a water-filled tube that leads to a horizontal capillary tube. An air bubble in the capillary tube is shown at the start, at 6 mm on a scale in millimetres, and after 4 minutes, at 54 mm. The scale runs from 0 to 60 mm.</title><g stroke=\"#6b8f5e\" stroke-width=\"1.6\" fill=\"#cfe3c4\"><ellipse cx=\"22\" cy=\"38\" rx=\"20\" ry=\"8\" transform=\"rotate(-20 22 38)\"/><ellipse cx=\"56\" cy=\"34\" rx=\"20\" ry=\"8\" transform=\"rotate(20 56 34)\"/><ellipse cx=\"38\" cy=\"20\" rx=\"8\" ry=\"16\"/></g><path d=\"M38 58V112\" stroke=\"#6b8f5e\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M38 104V150H282\" fill=\"none\" stroke=\"#4d6f8f\" stroke-width=\"12\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 100V150H282\" fill=\"none\" stroke=\"#dbe8f3\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"96\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#d9c9a8\" stroke=\"#a47a3a\" stroke-width=\"1.2\"/><rect x=\"74.6\" y=\"146\" width=\"14\" height=\"8\" rx=\"4\" fill=\"#fff\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><rect x=\"247.4\" y=\"146\" width=\"14\" height=\"8\" rx=\"4\" fill=\"#fff\" stroke=\"#4d6f8f\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/><path d=\"M60 168H276\" stroke=\"#8a6d3b\" stroke-width=\"1.6\"/><path d=\"M60 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"60\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><path d=\"M96 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"96\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><path d=\"M132 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"132\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">20</text><path d=\"M168 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"168\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">30</text><path d=\"M204 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"204\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">40</text><path d=\"M240 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"240\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">50</text><path d=\"M276 168V176\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"276\" y=\"193\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">60</text><text x=\"168\" y=\"214\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Scale / mm</text><path d=\"M82 145V102\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"64\" y=\"96\" font-size=\"14\" fill=\"#000\">Bubble at start</text><path d=\"M254 145V80\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"290\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">Bubble after 4 minutes</text><path d=\"M74 32L96 32\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"100\" y=\"37\" font-size=\"14\" fill=\"#000\">Leafy shoot</text><path d=\"M175 143V132\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"175\" y=\"126\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Capillary tube</text></svg></div></figure><p>A clear plastic bag was then placed over the leaves. The bubble moved more slowly.</p>",
        "prompt": "Explain why. (3 marks)",
        "kind": "written",
        "hints": [
          "What happens to the humidity inside the bag? How does that affect water vapour leaving the stomata?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Humidity / water vapour concentration around the leaves increases.</li><li>So the water potential gradient between the air spaces and the air outside is smaller / less water vapour diffuses out through the stomata.</li><li>So less water is pulled up the xylem / less water is taken up.</li></ul>",
        "model": "Water vapour builds up inside the bag, so the humidity rises. The water potential gradient between the air spaces in the leaf and the air outside is smaller, so less water vapour diffuses out through the stomata. Less water is pulled up the xylem, so the bubble moves more slowly.",
        "next": "challenge-xy-evaluate"
      },
      "challenge-xy-evaluate": {
        "route": "challenge",
        "teaching": "<ul><li>To evaluate a claim, say what each piece of evidence shows about it.</li><li>Consider what was missing from the shoot, when the trunk changed, and what the data cannot tell you.</li></ul>",
        "title": "Evaluate the claim",
        "intro": "<p>The graph shows the diameter of one tree trunk through a sunny day.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"pt-evaluate-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"pt-evaluate-fig-t\">Graph of the diameter of a tree trunk through one sunny day. The diameter is 812.40 mm at 06:00, 812.38 at 08:00, 812.30 at 10:00, 812.20 at 12:00, 812.15 at 14:00, 812.18 at 16:00, 812.25 at 18:00, 812.31 at 20:00 and 812.35 at 22:00.</title><path d=\"M80 14V182\" stroke=\"#e3e7e6\"/><path d=\"M104.875 14V182\" stroke=\"#e3e7e6\"/><path d=\"M129.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M154.625 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M204.375 14V182\" stroke=\"#e3e7e6\"/><path d=\"M229.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M254.125 14V182\" stroke=\"#e3e7e6\"/><path d=\"M279 14V182\" stroke=\"#e3e7e6\"/><path d=\"M80 182H279\" stroke=\"#e3e7e6\"/><path d=\"M80 158.0000000000234H279\" stroke=\"#e3e7e6\"/><path d=\"M80 133.9999999999922H279\" stroke=\"#e3e7e6\"/><path d=\"M80 110.00000000001559H279\" stroke=\"#e3e7e6\"/><path d=\"M80 86.000000000039H279\" stroke=\"#e3e7e6\"/><path d=\"M80 62.00000000000779H279\" stroke=\"#e3e7e6\"/><path d=\"M80 38.00000000003118H279\" stroke=\"#e3e7e6\"/><path d=\"M80 14H279\" stroke=\"#e3e7e6\"/><text x=\"80\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">06:00</text><text x=\"129.75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10:00</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">14:00</text><text x=\"229.25\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">18:00</text><text x=\"279\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">22:00</text><text x=\"74\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.10</text><text x=\"74\" y=\"162.0000000000234\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.15</text><text x=\"74\" y=\"137.9999999999922\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.20</text><text x=\"74\" y=\"114.00000000001559\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.25</text><text x=\"74\" y=\"90.000000000039\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.30</text><text x=\"74\" y=\"66.00000000000779\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.35</text><text x=\"74\" y=\"42.00000000003118\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.40</text><text x=\"74\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.45</text><path d=\"M80 14V182H279\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time of day</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Trunk diameter / mm</text><path d=\"M80.0 38.0L104.9 47.6L129.8 86.0L154.6 134.0L179.5 158.0L204.4 143.6L229.3 110.0L254.1 81.2L279.0 62.0\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"80.0\" cy=\"38.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"104.9\" cy=\"47.6\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"129.8\" cy=\"86.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"154.6\" cy=\"134.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"179.5\" cy=\"158.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"204.4\" cy=\"143.6\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"229.3\" cy=\"110.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"254.1\" cy=\"81.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"279.0\" cy=\"62.0\" r=\"2.6\" fill=\"#c8553d\"/></svg></div><figcaption>Simulated data.</figcaption></figure><p>A student claims: “Water rises in the xylem mainly because the roots push it up.”</p>",
        "prompt": "Use the evidence in this Challenge to evaluate this claim. (3 marks)",
        "kind": "written",
        "hints": [
          "Did the potometer shoot have roots? When did the trunk shrink?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Against: the cut shoot in the potometer took up water with no roots.</li><li>Against: the trunk was narrowest when transpiration was fastest, showing water is under tension (pulled), not pushed.</li><li>Against: this fits cohesion-tension: water is pulled up from the leaves.</li><li>Limitation: simulated data / one tree / one day.</li></ul><p>Any three.</p>",
        "model": "The evidence does not support the claim. The cut shoot took up water with no roots attached, and the trunk was narrowest when transpiration was fastest, showing the water was under tension, being pulled rather than pushed. This fits the cohesion-tension theory. The data are simulated, from one tree on one day.",
        "next": null
      }
    },
    "ids": [
      "challenge-xy-vessel",
      "challenge-xy-trunk",
      "challenge-xy-explain",
      "challenge-xy-air",
      "challenge-xy-rate",
      "challenge-xy-humid",
      "challenge-xy-evaluate"
    ],
    "previousTask": {
      "challenge-xy-trunk": "challenge-xy-vessel",
      "challenge-xy-explain": "challenge-xy-trunk",
      "challenge-xy-air": "challenge-xy-explain",
      "challenge-xy-rate": "challenge-xy-air",
      "challenge-xy-humid": "challenge-xy-rate",
      "challenge-xy-evaluate": "challenge-xy-humid"
    }
  },
  "additional": {
    "teaching": "<p>Water evaporates from mesophyll cell walls and water vapour diffuses out through stomata. This lowers mesophyll water potential, drawing water from xylem. Tension pulls the continuous water column upward; cohesion helps keep it continuous.</p>",
    "tasks": {
      "challenge-xy-change": {
        "route": "challenge",
        "teaching": "<p>Millimetres and micrometres are units of length. Conversion changes the units, not the measured length.</p>",
        "title": "Convert the units",
        "intro": "<p>The graph shows the diameter of one tree trunk through a sunny day.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"pt-change-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"pt-change-fig-t\">Graph of the diameter of a tree trunk through one sunny day. The diameter is 812.40 mm at 06:00, 812.38 at 08:00, 812.30 at 10:00, 812.20 at 12:00, 812.15 at 14:00, 812.18 at 16:00, 812.25 at 18:00, 812.31 at 20:00 and 812.35 at 22:00.</title><path d=\"M80 14V182\" stroke=\"#e3e7e6\"/><path d=\"M104.875 14V182\" stroke=\"#e3e7e6\"/><path d=\"M129.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M154.625 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M204.375 14V182\" stroke=\"#e3e7e6\"/><path d=\"M229.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M254.125 14V182\" stroke=\"#e3e7e6\"/><path d=\"M279 14V182\" stroke=\"#e3e7e6\"/><path d=\"M80 182H279\" stroke=\"#e3e7e6\"/><path d=\"M80 158.0000000000234H279\" stroke=\"#e3e7e6\"/><path d=\"M80 133.9999999999922H279\" stroke=\"#e3e7e6\"/><path d=\"M80 110.00000000001559H279\" stroke=\"#e3e7e6\"/><path d=\"M80 86.000000000039H279\" stroke=\"#e3e7e6\"/><path d=\"M80 62.00000000000779H279\" stroke=\"#e3e7e6\"/><path d=\"M80 38.00000000003118H279\" stroke=\"#e3e7e6\"/><path d=\"M80 14H279\" stroke=\"#e3e7e6\"/><text x=\"80\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">06:00</text><text x=\"129.75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10:00</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">14:00</text><text x=\"229.25\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">18:00</text><text x=\"279\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">22:00</text><text x=\"74\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.10</text><text x=\"74\" y=\"162.0000000000234\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.15</text><text x=\"74\" y=\"137.9999999999922\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.20</text><text x=\"74\" y=\"114.00000000001559\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.25</text><text x=\"74\" y=\"90.000000000039\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.30</text><text x=\"74\" y=\"66.00000000000779\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.35</text><text x=\"74\" y=\"42.00000000003118\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.40</text><text x=\"74\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">812.45</text><path d=\"M80 14V182H279\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time of day</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Trunk diameter / mm</text><path d=\"M80.0 38.0L104.9 47.6L129.8 86.0L154.6 134.0L179.5 158.0L204.4 143.6L229.3 110.0L254.1 81.2L279.0 62.0\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"80.0\" cy=\"38.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"104.9\" cy=\"47.6\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"129.8\" cy=\"86.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"154.6\" cy=\"134.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"179.5\" cy=\"158.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"204.4\" cy=\"143.6\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"229.3\" cy=\"110.0\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"254.1\" cy=\"81.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"279.0\" cy=\"62.0\" r=\"2.6\" fill=\"#c8553d\"/></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Calculate the decrease in diameter between 06:00 and 14:00. Give your answer in micrometres (µm).",
        "unitLabel": "µm",
        "kind": "number",
        "answer": 250,
        "tolerance": 0.5,
        "hints": [
          "Find the difference between the two readings, then change mm to µm."
        ],
        "correct": "812.40 − 812.15 = 0.25 mm = 250 µm.",
        "retry": "Find the difference in mm first, then convert: 1 mm = 1000 µm.",
        "model": "250 µm (0.25 mm).",
        "next": null
      }
    },
    "ids": [
      "challenge-xy-change"
    ],
    "previousTask": {}
  },
  "practical": {
    "tasks": {
      "plant-practical-1": {
        "route": "challenge",
        "teaching": "<p>Sections reveal the internal structure of a tissue. The plane of a cut changes the view obtained.</p>",
        "title": "Choose a section",
        "intro": "<p>Use the plant practical teaching and the observations described.</p>",
        "prompt": "A student wants to see how the vascular bundles are arranged around a stem. Describe the direction of the cut needed.",
        "kind": "written",
        "hints": [
          "Think about the tissue, cut or drawing method described in the lesson."
        ],
        "criteria": "<p>Points to include:</p><ul><li>Cut across the stem to make a transverse section.</li></ul>",
        "model": "Cut across the stem to make a transverse section.",
        "next": "plant-practical-2"
      },
      "plant-practical-2": {
        "route": "challenge",
        "teaching": "<p>A section is a thin slice through tissue. Its orientation affects the appearance of structures.</p>",
        "title": "Compare sections",
        "intro": "<p>Use the plant practical teaching and the observations described.</p>",
        "prompt": "Explain the difference between a transverse section and a longitudinal section of a stem.",
        "kind": "written",
        "hints": [
          "Think about the tissue, cut or drawing method described in the lesson."
        ],
        "criteria": "<p>Points to include:</p><ul><li>A transverse section is cut across the stem.</li><li>A longitudinal section is cut along the length of the stem.</li></ul>",
        "model": "A transverse section is cut across the stem; a longitudinal section is cut along its length.",
        "next": "plant-practical-3"
      },
      "plant-practical-3": {
        "route": "challenge",
        "teaching": "<p>Vascular bundles contain xylem and phloem. Position within an organ can help identify tissues.</p>",
        "title": "Stem bundles",
        "intro": "<p>Use the plant practical teaching and the observations described.</p>",
        "prompt": "Describe the positions of xylem and phloem in a vascular bundle in a typical herbaceous dicot stem cross section.",
        "kind": "written",
        "hints": [
          "Think about the tissue, cut or drawing method described in the lesson."
        ],
        "criteria": "<p>Points to include:</p><ul><li>Xylem is towards the centre of the stem.</li><li>Phloem is towards the outside of the stem.</li></ul>",
        "model": "Xylem is towards the centre of the stem and phloem is towards the outside.",
        "next": "plant-practical-4"
      },
      "plant-practical-4": {
        "route": "challenge",
        "teaching": "<p>Root vascular tissue is organised differently from that in a typical stem. Compare its position with the centre of the organ.</p>",
        "title": "Root tissues",
        "intro": "<p>Use the plant practical teaching and the observations described.</p>",
        "prompt": "Describe the positions of xylem and phloem in a typical herbaceous dicot root cross section.",
        "kind": "written",
        "hints": [
          "Think about the tissue, cut or drawing method described in the lesson."
        ],
        "criteria": "<p>Points to include:</p><ul><li>The xylem forms a central star.</li><li>The phloem is between the arms of the xylem.</li></ul>",
        "model": "The xylem forms a central star, with phloem between its arms.",
        "next": "plant-practical-5"
      },
      "plant-practical-5": {
        "route": "challenge",
        "teaching": "<p>Tissues can be identified using position and visible cell-wall features. Stains can help distinguish tissue structures.</p>",
        "title": "Identify the tissue",
        "intro": "<p>Use the plant practical teaching and the observations described.</p>",
        "prompt": "A student looks at a stained stem section and sees groups of wide cells with thick walls. Explain why xylem is a possible identification.",
        "kind": "written",
        "hints": [
          "Think about the tissue, cut or drawing method described in the lesson."
        ],
        "criteria": "<p>Points to include:</p><ul><li>Xylem vessels have thick, lignified walls.</li><li>Xylem vessels are hollow / have no cell contents when mature.</li></ul>",
        "model": "Xylem vessels have thick, lignified walls and are hollow when mature. Their position in the section can provide more evidence.",
        "next": "plant-practical-6"
      },
      "plant-practical-6": {
        "route": "challenge",
        "teaching": "<p>A biological drawing communicates observed structures and their proportions. Labels identify the features shown.</p>",
        "title": "Record observations",
        "intro": "<p>Use the plant practical teaching and the observations described.</p>",
        "prompt": "Describe how to make a biological drawing of the tissues seen in a stained section.",
        "kind": "written",
        "hints": [
          "Think about the tissue, cut or drawing method described in the lesson."
        ],
        "criteria": "<p>Points to include:</p><ul><li>Draw the structures observed with clear single lines and no shading.</li><li>Use straight ruled label lines that do not cross.</li><li>Include an appropriate scale or magnification.</li></ul>",
        "model": "Draw the observed structures with clear single lines and no shading. Add straight ruled label lines and an appropriate scale or magnification.",
        "next": "plant-practical-7"
      },
      "plant-practical-7": {
        "route": "challenge",
        "teaching": "<p>Stains can interact differently with different materials. Identification can use more than one observation.</p>",
        "title": "Use the evidence",
        "intro": "<p>Use the plant practical teaching and the observations described.</p>",
        "prompt": "A student says a tissue is xylem only because it is red. Explain why colour alone may not be enough to identify the tissue.",
        "kind": "written",
        "hints": [
          "Think about the tissue, cut or drawing method described in the lesson."
        ],
        "criteria": "<p>Points to include:</p><ul><li>Colours depend on the stain used.</li><li>Use visible structure and position in the specimen as additional evidence.</li></ul>",
        "model": "Colours depend on the stain used. The student should also consider the tissue’s visible structure and position.",
        "next": null
      }
    },
    "ids": [
      "plant-practical-1",
      "plant-practical-2",
      "plant-practical-3",
      "plant-practical-4",
      "plant-practical-5",
      "plant-practical-6",
      "plant-practical-7"
    ],
    "previousTask": {
      "plant-practical-2": "plant-practical-1",
      "plant-practical-3": "plant-practical-2",
      "plant-practical-4": "plant-practical-3",
      "plant-practical-5": "plant-practical-4",
      "plant-practical-6": "plant-practical-5",
      "plant-practical-7": "plant-practical-6"
    }
  }
};
