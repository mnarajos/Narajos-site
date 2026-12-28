/* Hidden OCR working copy; further review remains open. */
window.OcrLessonCopy = {
  "concept": {
    "id": "biomass",
    "title": "Biomass and its energy",
    "spec": "OCR H420 6.3.1(b)",
    "needs": [],
    "key": [
      "Plants make organic compounds from carbon dioxide in the air or water. Some sugars are used as <b>respiratory substrates</b>; some are used to make biological molecules that contribute to plant <b>biomass</b>.",
      "Biomass can be compared using the <b>mass of carbon</b> or the <b>dry mass</b> of tissue per given area.",
      "The chemical energy store in dry biomass can be estimated using <b>calorimetry</b>: the sample is burned and the temperature rise of a known mass of water is measured.",
      "To find dry mass, heat the sample without burning it, then reweigh until the mass stays <b>constant</b>.",
      "<b>Biomass</b> is the mass of living and/or dead biological material in a specified group or area.",
      "The efficiency of biomass transfer between trophic levels can be calculated using:<br><b>Efficiency = biomass transferred ÷ biomass intake × 100</b><br>Use the same units for both biomass values.",
      "Human activities can alter biomass transfer. For example, keeping farm animals warm in cold conditions can reduce the energy they use to maintain body temperature, potentially increasing the proportion of food converted to animal biomass. Heating has costs and environmental effects; animal welfare must also be considered."
    ],
    "gate": "Dry mass reduces variation caused by water content and helps compare the energy stored in biological material.",
    "st": 1,
    "qs": []
  },
  "takeHome": [
    "Biomass is the mass of living and/or dead biological material in a specified group or area.",
    "Plants make organic compounds from carbon dioxide; some sugars are used as respiratory substrates and some make the biological molecules that form plant biomass.",
    "Biomass can be compared using carbon mass or dry mass of tissue per given area.",
    "The chemical energy store in dry biomass can be estimated by calorimetry: burn the sample and measure the temperature rise of a known mass of water; heat loss means it is an estimate.",
    "For biomass transfer between trophic levels, use:",
    "Efficiency = biomass transferred ÷ biomass intake × 100",
    "Use the same units for both biomass values.",
    "Humans can alter biomass transfer; for example, keeping farm animals warm can reduce energy needed for thermoregulation. Consider heating costs, environmental effects and welfare."
  ],
  "challenge": {
    "teaching": "<p>Plants make organic compounds from carbon dioxide; some sugars are respired and some are used to make biological molecules that form biomass. Biomass can be measured as mass of carbon or dry mass of tissue per area. The chemical energy in dry biomass can be estimated by calorimetry: burn a sample and measure the temperature rise of a known mass of water. The specific heat capacity of water is 4.2 J g⁻¹ °C⁻¹. Energy transferred (J) = mass of water (g) × 4.2 J g⁻¹ °C⁻¹ × temperature rise (°C).</p>",
    "tasks": {
      "bm-dry": {
        "route": "challenge",
        "title": "Why dry mass?",
        "intro": "<p>An ecologist measures the biomass of grass.</p>",
        "prompt": "Why is dry mass used rather than fresh mass?",
        "kind": "choice",
        "choices": [
          [
            "water",
            "The water content varies, for example with rainfall, so fresh mass is unreliable"
          ],
          [
            "light",
            "Dry grass is lighter to carry"
          ],
          [
            "energy",
            "Water contains most of the energy"
          ],
          [
            "fast",
            "Drying makes the grass grow faster"
          ]
        ],
        "answer": "water",
        "hints": [
          "What changes from day to day in fresh plants?"
        ],
        "correct": "Water content varies, so dry mass helps compare the biological material without that variation.",
        "retry": "Consider how water content varies between samples.",
        "model": "Water content varies.",
        "next": "bm-method"
      },
      "bm-method": {
        "route": "challenge",
        "title": "Drying to constant mass",
        "intro": "<p>The graph shows the mass of a grass sample dried in an oven at 80 °C and weighed each day.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"bm-dry-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"bm-dry-fig-t\">Graph of the mass of a grass sample dried in an oven, weighed each day. The mass falls from 12.4 g on day 1 to 9.1 g on day 2 and 8.6 g on day 3, then stays at 8.6 g on day 4.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M103.2 14V182\" stroke=\"#e3e7e6\"/><path d=\"M148.4 14V182\" stroke=\"#e3e7e6\"/><path d=\"M193.6 14V182\" stroke=\"#e3e7e6\"/><path d=\"M238.8 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 158H284\" stroke=\"#e3e7e6\"/><path d=\"M58 134H284\" stroke=\"#e3e7e6\"/><path d=\"M58 110H284\" stroke=\"#e3e7e6\"/><path d=\"M58 86H284\" stroke=\"#e3e7e6\"/><path d=\"M58 62H284\" stroke=\"#e3e7e6\"/><path d=\"M58 38H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"103.2\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">1</text><text x=\"148.4\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">2</text><text x=\"193.6\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">3</text><text x=\"238.8\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">4</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">5</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"162\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2</text><text x=\"52\" y=\"138\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">4</text><text x=\"52\" y=\"114\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">6</text><text x=\"52\" y=\"90\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">8</text><text x=\"52\" y=\"66\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">10</text><text x=\"52\" y=\"42\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">12</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">14</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time / days</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Mass / g</text><path d=\"M103.2 33.2L148.4 72.8L193.6 78.8L238.8 78.8\" stroke=\"#4d7a1f\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"103.2\" cy=\"33.2\" r=\"2.6\" fill=\"#4d7a1f\"/><circle cx=\"148.4\" cy=\"72.8\" r=\"2.6\" fill=\"#4d7a1f\"/><circle cx=\"193.6\" cy=\"78.8\" r=\"2.6\" fill=\"#4d7a1f\"/><circle cx=\"238.8\" cy=\"78.8\" r=\"2.6\" fill=\"#4d7a1f\"/></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Why is it heated until the mass stops changing?",
        "kind": "choice",
        "choices": [
          [
            "all",
            "To check that little further mass is being lost under the drying conditions"
          ],
          [
            "burn",
            "To burn the sample"
          ],
          [
            "energy",
            "To measure the energy"
          ],
          [
            "kill",
            "Only to kill bacteria"
          ]
        ],
        "answer": "all",
        "hints": [
          "What is lost on drying?"
        ],
        "correct": "A constant measured mass suggests little further mass is being lost under the drying conditions, within the balance’s resolution.",
        "retry": "At 80 °C the sample does not burn.",
        "model": "Little further mass is being lost within the balance’s resolution.",
        "next": "bm-calc"
      },
      "bm-calc": {
        "route": "challenge",
        "title": "Calorimetry",
        "intro": "<p>1.0 g of dry grass is burned under 200 g of water. The temperature rises from 20.0 °C to 38.5 °C. The specific heat capacity of water is 4.2 J g⁻¹ °C⁻¹. Energy transferred (J) = mass of water (g) × 4.2 J g⁻¹ °C⁻¹ × temperature rise (°C).</p>",
        "prompt": "Estimate the energy transferred to the water per gram of grass, in kJ per gram. Give your answer to one decimal place.",
        "kind": "number",
        "answer": 15.5,
        "tolerance": 0.05,
        "unitLabel": "kJ g⁻¹",
        "hints": [
          "200 × 4.2 × 18.5 J."
        ],
        "correct": "200 × 4.2 × 18.5 = 15,540 J, giving an estimate of 15.5 kJ per gram transferred to the water.",
        "retry": "Find the temperature rise first, then convert J to kJ.",
        "model": "15.5 kJ g⁻¹.",
        "next": "bm-under"
      },
      "bm-under": {
        "route": "challenge",
        "title": "Why an underestimate?",
        "intro": "<p>Values from a simple calorimeter are usually lower than the true energy content.</p>",
        "prompt": "Give two reasons why. (2 marks)",
        "kind": "written",
        "hints": [
          "Where else does the heat go?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Heat is lost to the surroundings / air / apparatus rather than the water.</li><li>The sample may not burn completely.</li></ul><p>Any two.</p>",
        "model": "Some heat is lost to the air and the apparatus instead of heating the water, and the sample may not burn completely, so the measured energy is too low.",
        "next": "bm-area"
      },
      "bm-area": {
        "route": "challenge",
        "title": "Biomass per area",
        "intro": "<p>A 0.25 m² quadrat of grass gave 60 g of dry biomass.</p>",
        "prompt": "Calculate the dry biomass in g per m².",
        "kind": "number",
        "answer": 240,
        "tolerance": 0,
        "unitLabel": "g m⁻²",
        "hints": [
          "⟦60|0.25⟧."
        ],
        "correct": "⟦60|0.25⟧ = 240 g m⁻².",
        "retry": "Divide by the quadrat area.",
        "model": "240 g m⁻².",
        "next": "bm-sugars"
      },
      "bm-sugars": {
        "route": "challenge",
        "title": "Where does the sugar go?",
        "intro": "<p>A plant makes sugars by photosynthesis.</p>",
        "prompt": "Explain why not all the sugar becomes biomass. (2 marks)",
        "kind": "written",
        "hints": [
          "What else are sugars used for?"
        ],
        "criteria": "<p>Possible points:</p><ul><li>Some sugars are used as respiratory substrates.</li><li>Carbon can be released as carbon dioxide in respiration; sugars can also be transported or used in other processes, so not all becomes biomass in the measured plant tissue.</li></ul>",
        "model": "Some sugars are used as respiratory substrates, releasing carbon dioxide; others can be transported or used in other processes. Therefore not all of the sugar becomes biomass in the measured tissue.",
        "next": "bm-evaluate"
      },
      "bm-evaluate": {
        "route": "challenge",
        "title": "Evaluate the method",
        "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Energy content of two crops\"><table><caption>Energy / kJ per gram of dry mass (one burn each)</caption><thead><tr><th scope=\"col\">Crop</th><th scope=\"col\">Energy</th></tr></thead><tbody><tr><th scope=\"row\">Maize</th><td>15.5</td></tr><tr><th scope=\"row\">Rapeseed</th><td>24.0</td></tr></tbody></table></div>",
        "prompt": "A farmer concludes: “Rapeseed gives more energy per hectare, so I should grow it as a fuel crop.” Evaluate this conclusion. (3 marks)",
        "kind": "written",
        "hints": [
          "What do the data measure: per gram or per hectare?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Rapeseed has more energy per gram of dry mass (24.0 vs 15.5 kJ).</li><li>The data are per gram, not per hectare; the mass of crop produced per hectare is not given.</li><li>One burn each / simple calorimetry underestimates; costs and yields also matter.</li></ul><p>Any three.</p>",
        "model": "Rapeseed contains more energy per gram (24.0 compared with 15.5 kJ). But the data are per gram, not per hectare, and maize may produce much more dry mass per hectare. Each value is from one burn with a simple calorimeter, so the conclusion is not supported.",
        "next": null
      }
    },
    "ids": [
      "bm-dry",
      "bm-method",
      "bm-calc",
      "bm-under",
      "bm-area",
      "bm-sugars",
      "bm-evaluate"
    ],
    "previousTask": {
      "bm-method": "bm-dry",
      "bm-calc": "bm-method",
      "bm-under": "bm-calc",
      "bm-area": "bm-under",
      "bm-sugars": "bm-area",
      "bm-evaluate": "bm-sugars"
    }
  }
};
