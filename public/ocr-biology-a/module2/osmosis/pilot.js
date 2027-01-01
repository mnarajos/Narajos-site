/* OCR Biology A: unmerged working copy; review remains in progress. */
window.OcrOsmosisCopy = {
  "pilot": {
    "practicalId": "theory-a2-osmosis",
    "pageHeadingId": "osmosis-theory-heading",
    "topicHref": "#topic-a2",
    "storagePrefix": "narajos.osmosis-theory.pilot.v1.",
    "tasks": {
      "learn-compare": {
        "route": "learn",
        "title": "Compare water potentials",
        "intro": "<div class=\"osm-explanation\"><div><p class=\"osm-eyebrow\">Key idea and worked example</p><p>Water potential describes the tendency of water to move. At atmospheric pressure, pure water has a water potential of 0 kPa. Of two negative values, the one closer to zero is higher.</p><p>Across a partially permeable membrane, water moves in both directions. If the water potentials differ, net movement by osmosis is from the higher water potential to the lower one.</p><p>For example, −200 kPa is higher than −600 kPa because −200 is closer to zero.</p></div><figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Comparing water potentials</strong></div><div class=\"kc-visual-art kc-visual-art-compact\"><svg viewBox=\"0 0 300 290\" role=\"img\" aria-label=\"A number line from minus 600 to zero kilopascals places minus 200 to the right of minus 600. Minus 200 is higher because it is closer to zero.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font:16px system-ui,sans-serif;fill:#233e4c;max-width:320px;margin:auto\"><text x=\"150\" y=\"30\" text-anchor=\"middle\">Water potential / kPa</text><path d=\"M30 108h240m-8-6 8 6-8 6M48 97v22m135-22v22m67-22v22\" stroke=\"#344958\" stroke-width=\"3\" fill=\"none\"/><text x=\"48\" y=\"147\" text-anchor=\"middle\">−600</text><text x=\"183\" y=\"147\" text-anchor=\"middle\">−200</text><text x=\"250\" y=\"147\" text-anchor=\"middle\">0</text><path d=\"M57 180h83m-8-6 8 6-8 6\" stroke=\"#32776d\" stroke-width=\"3\" fill=\"none\"/><text x=\"150\" y=\"220\" text-anchor=\"middle\">Increasing water potential</text><text x=\"150\" y=\"252\" text-anchor=\"middle\">−200 kPa is higher than −600 kPa</text></svg></div><figcaption>Read towards zero to find the higher water potential. Keep the negative sign when comparing values.</figcaption></figure></div>",
        "prompt": "Which of these two water potentials is higher?",
        "kind": "choice",
        "choices": [
          [
            "high",
            "−150 kPa"
          ],
          [
            "low",
            "−650 kPa"
          ],
          [
            "equal",
            "They are equal"
          ]
        ],
        "answer": "high",
        "hints": [
          "On a number line, which water potential is closer to zero?"
        ],
        "correct": "Correct. −150 kPa is higher because it is closer to zero than −650 kPa.",
        "retry": "Keep the minus signs and compare which value is closer to zero. Try again.",
        "model": "−150 kPa is higher than −650 kPa: it is closer to zero on the number line.",
        "next": "learn-movement"
      },
      "learn-movement": {
        "route": "learn",
        "title": "Predict net movement",
        "intro": "<lesson-animation resource=\"osmosis-utube-ks5\"></lesson-animation><div class=\"osm-explanation\"><div><p>Compare the water potential on each side of the partially permeable membrane. Water can cross in both directions; the larger overall movement is the net movement.</p><p><strong>Worked example:</strong> If the solution is at −200 kPa and the cell is at −600 kPa, the solution has the higher water potential and water moves net into the cell.</p></div><figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Net water movement across a membrane</strong></div><div class=\"kc-visual-art kc-visual-art-compact\"><svg viewBox=\"0 0 300 290\" role=\"img\" aria-label=\"A cell at minus 600 kilopascals is surrounded by solution at minus 200 kilopascals. Water crosses the partially permeable membrane in both directions, but net movement is into the cell, from higher to lower water potential.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font:16px system-ui,sans-serif;fill:#233e4c;max-width:320px;margin:auto\"><text x=\"150\" y=\"25\" text-anchor=\"middle\">Solution · −200 kPa</text><text x=\"150\" y=\"46\" text-anchor=\"middle\">Higher water potential</text><ellipse cx=\"150\" cy=\"155\" rx=\"103\" ry=\"66\" fill=\"#e4f1ee\" stroke=\"#32776d\" stroke-width=\"3\"/><text x=\"150\" y=\"150\" text-anchor=\"middle\">Cell · −600 kPa</text><text x=\"150\" y=\"173\" text-anchor=\"middle\">Lower water potential</text><path d=\"M84.0 62.0Q77.6 65.7 84.0 69.4Q90.4 73.1 84.0 76.8Q77.6 80.4 84.0 84.1Q90.4 87.8 84.0 91.5Q77.6 95.2 84.0 98.9Q90.4 102.6 84.0 106.2Q77.6 109.9 84.0 113.6Q90.4 117.3 84.0 121.0\" fill=\"none\" stroke=\"#1f6fb5\" stroke-width=\"2.6\"/><path d=\"M84.0 130.0L78.5 121.0L89.5 121.0Z\" fill=\"#1f6fb5\"/><path d=\"M104.0 62.0Q97.6 65.7 104.0 69.4Q110.4 73.1 104.0 76.8Q97.6 80.4 104.0 84.1Q110.4 87.8 104.0 91.5Q97.6 95.2 104.0 98.9Q110.4 102.6 104.0 106.2Q97.6 109.9 104.0 113.6Q110.4 117.3 104.0 121.0\" fill=\"none\" stroke=\"#1f6fb5\" stroke-width=\"2.6\"/><path d=\"M104.0 130.0L98.5 121.0L109.5 121.0Z\" fill=\"#1f6fb5\"/><path d=\"M124.0 62.0Q117.6 65.7 124.0 69.4Q130.4 73.1 124.0 76.8Q117.6 80.4 124.0 84.1Q130.4 87.8 124.0 91.5Q117.6 95.2 124.0 98.9Q130.4 102.6 124.0 106.2Q117.6 109.9 124.0 113.6Q130.4 117.3 124.0 121.0\" fill=\"none\" stroke=\"#1f6fb5\" stroke-width=\"2.6\"/><path d=\"M124.0 130.0L118.5 121.0L129.5 121.0Z\" fill=\"#1f6fb5\"/><path d=\"M204.0 128.0Q210.4 124.4 204.0 120.9Q197.6 117.3 204.0 113.8Q210.4 110.2 204.0 106.6Q197.6 103.1 204.0 99.5Q210.4 95.9 204.0 92.4Q197.6 88.8 204.0 85.2Q210.4 81.7 204.0 78.1Q197.6 74.6 204.0 71.0\" fill=\"none\" stroke=\"#1f6fb5\" stroke-width=\"2.6\"/><path d=\"M204.0 62.0L209.5 71.0L198.5 71.0Z\" fill=\"#1f6fb5\"/><text x=\"150\" y=\"246\" text-anchor=\"middle\">Partially permeable membrane</text><path d=\"M150 230v-9\" stroke=\"#344958\" stroke-width=\"2\"/><text x=\"150\" y=\"274\" text-anchor=\"middle\">Net movement into cell</text></svg></div><figcaption>Compare the solution and cell values: water crosses both ways, but net movement is into the cell. There are more arrows into the cell than out.</figcaption></figure></div>",
        "prompt": "A cell is initially at −350 kPa and the surrounding solution is at −800 kPa. What is the initial net direction of water movement?",
        "kind": "choice",
        "choices": [
          [
            "out",
            "Out of the cell into the solution"
          ],
          [
            "in",
            "Into the cell from the solution"
          ],
          [
            "none",
            "There is no net movement"
          ]
        ],
        "answer": "out",
        "hints": [
          "Which side has the higher water potential, including the minus signs?"
        ],
        "correct": "Correct. −350 kPa is higher than −800 kPa, so water moves net from the cell into the solution across its partially permeable membrane.",
        "retry": "Compare the signed values, then trace net movement from higher to lower water potential.",
        "model": "Water moves net out of the cell: −350 kPa is higher than −800 kPa, and water crosses the partially permeable membrane.",
        "next": "learn-cells"
      },
      "learn-cells": {
        "route": "learn",
        "title": "Connect movement to cells",
        "intro": "<p>When a cell gains water, its volume and internal pressure can change. A plant cell's wall resists expansion, so the cell can become more turgid. A red blood cell has no cell wall and can burst if enough water enters.</p><p>These consequences depend on the initial conditions and how the water potentials change; a wall does not stop water crossing the cell membrane.</p><lesson-animation resource=\"osmosis-red-blood-cells-ks5\"></lesson-animation><lesson-animation resource=\"osmosis-plant-cells-ks5\"></lesson-animation>",
        "prompt": "A plant cell and a red blood cell each start at −600 kPa in a solution at −200 kPa. Which statement best describes their initial response?",
        "kind": "choice",
        "choices": [
          [
            "gain",
            "Both gain water overall; the plant cell may become more turgid, while the red blood cell may burst"
          ],
          [
            "wall",
            "The plant cell cannot take in water because its wall blocks osmosis"
          ],
          [
            "reverse",
            "Both initially lose water because −600 kPa is higher than −200 kPa"
          ],
          [
            "opposite",
            "The plant cell initially gains water, while the red blood cell initially loses water"
          ]
        ],
        "answer": "gain",
        "hints": [
          "First compare the water potentials. Then consider what a cell wall changes when the cell expands."
        ],
        "correct": "Correct. The solution initially has the higher water potential, so both cells gain water overall. The plant cell wall resists expansion; a red blood cell has no wall and may burst.",
        "retry": "Compare −200 and −600 kPa, then separate the direction of water movement from the effect of a cell wall.",
        "model": "Water initially enters both cells. The plant cell wall resists expansion and can increase turgor; the red blood cell lacks a wall and may burst if enough water enters.",
        "next": "learn-apply"
      },
      "learn-apply": {
        "route": "learn",
        "title": "Apply the idea to a new membrane",
        "intro": "<p>Two solutions are separated by a membrane that water can cross. Each solution is initially at −550 kPa. Assume the solutes cannot cross the membrane.</p>",
        "prompt": "What is the initial net movement of water?",
        "kind": "choice",
        "choices": [
          [
            "balanced",
            "Water crosses both ways, with no net movement"
          ],
          [
            "stops",
            "All movement of water across the membrane stops"
          ],
          [
            "oneway",
            "Water moves only from the left solution to the right"
          ],
          [
            "rightleft",
            "Water moves only from the right solution to the left"
          ]
        ],
        "answer": "balanced",
        "hints": [
          "Compare the water potentials on the two sides, then distinguish individual movement from net movement."
        ],
        "correct": "Correct. Equal water potentials mean no net water movement, although individual water molecules still cross in both directions.",
        "retry": "Equal water potentials do not mean that individual water molecules stop moving. Try again.",
        "model": "Water crosses both ways. With equal water potentials there is no net movement between the solutions.",
        "next": "revise-direction"
      },
      "revise-direction": {
        "route": "revise",
        "title": "Retrieve the direction",
        "intro": "<p>A plant cell is initially at −700 kPa in a surrounding solution at −400 kPa.</p>",
        "prompt": "What is the initial net direction of water movement?",
        "kind": "choice",
        "choices": [
          [
            "in",
            "Into the cell"
          ],
          [
            "out",
            "Out of the cell"
          ],
          [
            "none",
            "No net movement"
          ]
        ],
        "answer": "in",
        "hints": [
          "Compare the signed water potentials on the two sides of the membrane."
        ],
        "correct": "Correct. −400 kPa is higher than −700 kPa, so water moves net into the cell.",
        "retry": "The value nearer zero is higher. Trace net movement towards the lower water potential.",
        "model": "Water initially moves net into the cell because the surrounding solution has the higher water potential.",
        "next": "revise-explain"
      },
      "revise-explain": {
        "route": "revise",
        "title": "Explain a mass gain",
        "intro": "<p>A tissue sample initially at −700 kPa is placed in a solution at −250 kPa. Its mass increases after soaking.</p>",
        "prompt": "Explain the initial water movement and how it relates to the change in mass. Write your explanation, then review it against the criteria.",
        "kind": "written",
        "hints": [
          "Compare the initial water potentials, name the membrane and link net movement to mass."
        ],
        "criteria": "Identify the solution as having the higher initial water potential; describe net movement into cells across partially permeable membranes by osmosis; link water uptake to increased mass.",
        "model": "The solution initially has the higher water potential. Water moves net into cells across partially permeable membranes by osmosis, increasing the tissue's mass.",
        "next": "challenge-highest"
      },
      "challenge-highest": {
        "route": "challenge",
        "title": "Which is highest?",
        "intro": "<p>Three solutions are kept at atmospheric pressure.</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Water potentials of three solutions\"><table><caption>Water potential of three solutions</caption><thead><tr><th scope=\"col\">Solution</th><th scope=\"col\">Water potential / kPa</th></tr></thead><tbody><tr><th scope=\"row\">Pure water</th><td>0</td></tr><tr><th scope=\"row\">0.2 mol dm⁻³ sucrose</th><td>−540</td></tr><tr><th scope=\"row\">0.5 mol dm⁻³ sucrose</th><td>−1450</td></tr></tbody></table></div>",
        "prompt": "Which solution has the highest water potential?",
        "kind": "choice",
        "choices": [
          [
            "water",
            "Pure water"
          ],
          [
            "low",
            "0.2 mol dm⁻³ sucrose"
          ],
          [
            "high",
            "0.5 mol dm⁻³ sucrose"
          ],
          [
            "same",
            "They are all the same"
          ]
        ],
        "answer": "water",
        "hints": [
          "Of two negative numbers, the one closer to zero is higher."
        ],
        "correct": "At atmospheric pressure, pure water is at 0 kPa, the highest value in this table. Both sucrose solutions have lower water potentials.",
        "retry": "−1450 is lower than −540: it is further below zero.",
        "model": "Pure water (0 kPa).",
        "teaching": "<ul><li>Water potential can be expressed as a signed number.</li><li>For example, minus 30 is higher than minus 70: it is closer to zero on a number line.</li></ul>",
        "next": "challenge-blood"
      },
      "challenge-blood": {
        "route": "challenge",
        "title": "Red blood cells in water",
        "intro": "<p>Red blood cells are placed in pure water. After a few minutes many of them have burst.</p>",
        "prompt": "Which explanation is correct?",
        "kind": "choice",
        "choices": [
          [
            "osmosis",
            "Water entered by osmosis, from a higher water potential outside to a lower water potential inside, and there is no cell wall"
          ],
          [
            "active",
            "Water was actively transported into the cells"
          ],
          [
            "solute",
            "Solutes moved into the cells by osmosis"
          ],
          [
            "out",
            "Water left the cells by osmosis, so they collapsed"
          ]
        ],
        "answer": "osmosis",
        "hints": [
          "Compare the water potential of pure water with that of the cytoplasm."
        ],
        "correct": "Water moved by osmosis from the higher water potential outside to the lower water potential inside. Red blood cells lack a cell wall and can burst if enough water enters.",
        "retry": "Osmosis is the movement of water, not solutes, and it is passive.",
        "model": "Water entered by osmosis from higher to lower water potential; with no cell wall, the cells burst.",
        "teaching": "<ul><li>Cell-surface membranes have different permeability to different substances.</li><li>Animal cells do not have a cellulose cell wall. Compare water potentials before considering what may happen to a cell.</li></ul>",
        "next": "challenge-drip"
      },
      "challenge-drip": {
        "route": "challenge",
        "title": "A hospital drip",
        "intro": "<p>An intravenous fluid has a water potential close to that of blood plasma. Consider its effect on red blood cells compared with pure water.</p>",
        "prompt": "Why does this fluid cause less change in red blood cell volume than pure water?",
        "kind": "choice",
        "choices": [
          [
            "equal",
            "Its water potential is close to that of the plasma, so it causes much less net movement of water into or out of red blood cells than pure water"
          ],
          [
            "higher",
            "It has a higher water potential than blood, so water enters the cells"
          ],
          [
            "salt",
            "The cells need sodium ions to carry out osmosis"
          ],
          [
            "energy",
            "It provides energy for the cells"
          ]
        ],
        "answer": "equal",
        "hints": [
          "What would pure water do to red blood cells?"
        ],
        "correct": "A fluid close to plasma in water potential causes little change in the gradient across the red blood cell membrane. Pure water would lower the solute concentration outside the cells, favouring net water entry.",
        "retry": "Pure water has a higher water potential than blood and would make cells burst.",
        "model": "The fluid is close to plasma in water potential, so it causes much less net movement than pure water would.",
        "teaching": "<ul><li>At equal water potentials, water molecules can move in both directions across a partially permeable membrane.</li><li>Dynamic equilibrium means there is no net movement even though individual molecules continue to move.</li></ul>",
        "next": "challenge-percent"
      },
      "challenge-percent": {
        "route": "challenge",
        "title": "Percentage change in mass",
        "intro": "<p>In a plant-tissue investigation, a potato cylinder of mass 2.50 g was left in 0.6 mol dm⁻³ sucrose solution. Its final mass was 2.30 g.</p>",
        "prompt": "Calculate the percentage change in mass. Enter a signed number.",
        "unitLabel": "%",
        "kind": "number",
        "signed": true,
        "answer": -8,
        "tolerance": 0.05,
        "hints": [
          "(final − initial) ÷ initial × 100. A loss is negative."
        ],
        "correct": "⟦2.30 − 2.50|2.50⟧ × 100% = −8.0%.",
        "retry": "Subtract the initial mass from the final mass first; a loss gives a negative value.",
        "model": "−8.0%.",
        "teaching": "<ul><li>Percentage change compares the signed change with the initial value.</li><li>For example, an increase from 4 g to 5 g is a change of 1 g, or positive 25% of the initial mass.</li></ul>",
        "next": "challenge-curve"
      },
      "challenge-curve": {
        "route": "challenge",
        "title": "Find the no-change point",
        "intro": "<p>The graph shows the change in mass of potato cylinders after 24 hours in sucrose solutions of different concentrations. There was one potato cylinder at each concentration.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"osm-curve-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"osm-curve-fig-t\">Graph of the change in mass of potato cylinders after 24 hours against sucrose concentration. The changes at 0.0, 0.2, 0.4 and 0.6 mol dm⁻³ are +12, +5, −2 and −8 per cent.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M95.66666666666667 14V182\" stroke=\"#e3e7e6\"/><path d=\"M133.33333333333334 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M208.66666666666669 14V182\" stroke=\"#e3e7e6\"/><path d=\"M246.33333333333334 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 148.4H284\" stroke=\"#e3e7e6\"/><path d=\"M58 114.8H284\" stroke=\"#e3e7e6\"/><path d=\"M58 81.2H284\" stroke=\"#e3e7e6\"/><path d=\"M58 47.599999999999994H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.0</text><text x=\"95.66666666666667\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.1</text><text x=\"133.33333333333334\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.2</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.3</text><text x=\"208.66666666666669\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.4</text><text x=\"246.33333333333334\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.5</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.6</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">−10</text><text x=\"52\" y=\"152.4\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">−5</text><text x=\"52\" y=\"118.8\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"85.2\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+5</text><text x=\"52\" y=\"51.599999999999994\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+10</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+15</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><path d=\"M58 114.8H284\" stroke=\"#000\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Sucrose concentration / mol dm⁻³</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Change in mass / %</text><path d=\"M58.0 34.2L133.3 81.2L208.7 128.2L284.0 168.6\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"34.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"133.3\" cy=\"81.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"208.7\" cy=\"128.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"284.0\" cy=\"168.6\" r=\"2.6\" fill=\"#c8553d\"/></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Assume the change is linear between 0.2 and 0.4 mol dm⁻³. Estimate the sucrose concentration that would give no change in mass. Give your answer to two decimal places.",
        "unitLabel": "mol dm⁻³",
        "kind": "number",
        "answer": 0.34,
        "tolerance": 0.02,
        "hints": [
          "Find where the line crosses zero. Or calculate: between 0.2 and 0.4 the change falls by 7 percentage points. How far along must it go to fall by 5?"
        ],
        "correct": "0.2 + 0.2 × ⟦5|7⟧ = 0.34 mol dm⁻³.",
        "retry": "The change is +5 at 0.2 and −2 at 0.4. Find the fraction of the gap needed to reach 0.",
        "model": "0.34 mol dm⁻³ (0.2 + 0.2 × 5/7).",
        "teaching": "<ul><li>On a graph, a zero-change point is where the response crosses the zero line.</li><li>If a straight line falls from 1 at a concentration of 1 to minus 1 at 3, it crosses zero halfway between, at 2.</li></ul>",
        "next": "challenge-explain"
      },
      "challenge-explain": {
        "route": "challenge",
        "title": "Explain the results",
        "intro": "<p>The graph shows the change in mass of potato cylinders after 24 hours in sucrose solutions of different concentrations. There was one potato cylinder at each concentration.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"osm-explain-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"osm-explain-fig-t\">Graph of the change in mass of potato cylinders after 24 hours against sucrose concentration. The changes at 0.0, 0.2, 0.4 and 0.6 mol dm⁻³ are +12, +5, −2 and −8 per cent.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M95.66666666666667 14V182\" stroke=\"#e3e7e6\"/><path d=\"M133.33333333333334 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M208.66666666666669 14V182\" stroke=\"#e3e7e6\"/><path d=\"M246.33333333333334 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 148.4H284\" stroke=\"#e3e7e6\"/><path d=\"M58 114.8H284\" stroke=\"#e3e7e6\"/><path d=\"M58 81.2H284\" stroke=\"#e3e7e6\"/><path d=\"M58 47.599999999999994H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.0</text><text x=\"95.66666666666667\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.1</text><text x=\"133.33333333333334\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.2</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.3</text><text x=\"208.66666666666669\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.4</text><text x=\"246.33333333333334\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.5</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.6</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">−10</text><text x=\"52\" y=\"152.4\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">−5</text><text x=\"52\" y=\"118.8\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"85.2\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+5</text><text x=\"52\" y=\"51.599999999999994\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+10</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+15</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><path d=\"M58 114.8H284\" stroke=\"#000\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Sucrose concentration / mol dm⁻³</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Change in mass / %</text><path d=\"M58.0 34.2L133.3 81.2L208.7 128.2L284.0 168.6\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"34.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"133.3\" cy=\"81.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"208.7\" cy=\"128.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"284.0\" cy=\"168.6\" r=\"2.6\" fill=\"#c8553d\"/></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Explain why the potato gained mass in pure water but lost mass in 0.6 mol dm⁻³ sucrose. (3 marks)",
        "kind": "written",
        "hints": [
          "Compare the water potential of the potato cells with each solution."
        ],
        "criteria": "<p>Mark points:</p><ul><li>In pure water, the water potential outside is higher than inside the potato cells, so water enters by osmosis and mass increases.</li><li>In 0.6 mol dm⁻³ sucrose, the water potential outside is lower than inside the cells, so water leaves by osmosis and mass decreases.</li><li>Osmosis is across a partially permeable (cell-surface) membrane.</li></ul>",
        "model": "In pure water the water potential outside is higher than in the potato cells, so water enters by osmosis across the partially permeable membrane and mass increases. In 0.6 mol dm⁻³ sucrose the water potential outside is lower, so water leaves by osmosis and mass decreases.",
        "teaching": "<ul><li>Adding a non-penetrating solute lowers a solution’s water potential.</li><li>Water molecules can cross a partially permeable membrane in both directions. Compare the conditions on the two sides.</li></ul>",
        "next": "challenge-blot"
      },
      "challenge-blot": {
        "route": "challenge",
        "title": "Before weighing",
        "intro": "<p>After removing each cylinder from its solution, the student blotted it gently with paper towel before weighing.</p>",
        "prompt": "Why?",
        "kind": "choice",
        "choices": [
          [
            "surface",
            "To remove surface solution that would otherwise contribute to the measured mass"
          ],
          [
            "dry",
            "To dry out the tissue so all cylinders have the same water content"
          ],
          [
            "sugar",
            "To remove sucrose that had entered the cells"
          ],
          [
            "stop",
            "To stop osmosis by sealing the surface"
          ]
        ],
        "answer": "surface",
        "hints": [
          "What would liquid on the outside add to the mass?"
        ],
        "correct": "Surface solution would add to the measured mass. Blotting consistently helps reduce that source of measurement error.",
        "retry": "Blotting removes liquid on the outside only.",
        "model": "Remove surface solution so it contributes less to the measured mass; blot consistently across samples.",
        "teaching": "<ul><li>A balance records the mass of the tissue and anything adhering to it.</li><li>Consistent handling helps make measurements comparable between samples.</li></ul>",
        "next": "challenge-evaluate"
      },
      "challenge-evaluate": {
        "route": "challenge",
        "title": "Evaluate the conclusion",
        "intro": "<p>The graph shows the change in mass of potato cylinders after 24 hours in sucrose solutions of different concentrations. There was one potato cylinder at each concentration.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"osm-evaluate-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"osm-evaluate-fig-t\">Graph of the change in mass of potato cylinders after 24 hours against sucrose concentration. The changes at 0.0, 0.2, 0.4 and 0.6 mol dm⁻³ are +12, +5, −2 and −8 per cent.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M95.66666666666667 14V182\" stroke=\"#e3e7e6\"/><path d=\"M133.33333333333334 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M208.66666666666669 14V182\" stroke=\"#e3e7e6\"/><path d=\"M246.33333333333334 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 148.4H284\" stroke=\"#e3e7e6\"/><path d=\"M58 114.8H284\" stroke=\"#e3e7e6\"/><path d=\"M58 81.2H284\" stroke=\"#e3e7e6\"/><path d=\"M58 47.599999999999994H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.0</text><text x=\"95.66666666666667\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.1</text><text x=\"133.33333333333334\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.2</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.3</text><text x=\"208.66666666666669\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.4</text><text x=\"246.33333333333334\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.5</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.6</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">−10</text><text x=\"52\" y=\"152.4\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">−5</text><text x=\"52\" y=\"118.8\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"85.2\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+5</text><text x=\"52\" y=\"51.599999999999994\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+10</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">+15</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><path d=\"M58 114.8H284\" stroke=\"#000\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Sucrose concentration / mol dm⁻³</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Change in mass / %</text><path d=\"M58.0 34.2L133.3 81.2L208.7 128.2L284.0 168.6\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><circle cx=\"58.0\" cy=\"34.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"133.3\" cy=\"81.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"208.7\" cy=\"128.2\" r=\"2.6\" fill=\"#c8553d\"/><circle cx=\"284.0\" cy=\"168.6\" r=\"2.6\" fill=\"#c8553d\"/></svg></div><figcaption>Simulated data.</figcaption></figure><p>The student concludes: “The water potential of this potato is equal to that of 0.34 mol dm⁻³ sucrose solution.”</p>",
        "prompt": "Evaluate this conclusion. (3 marks)",
        "kind": "written",
        "hints": [
          "How was 0.34 found? How many concentrations and repeats were there?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: 0.34 mol dm⁻³ is the estimated zero-mass-change point. If mass changes mainly reflect water movement, this is consistent with similar initial water potentials.</li><li>Against: assumes a straight line between 0.2 and 0.4; more concentrations in this range would give a better estimate.</li><li>Against: one cylinder per concentration / no repeats, so an anomalous result could not be identified.</li><li>Against: may apply only to this potato / tissue; simulated results.</li></ul><p>Any three, including at least one point for and one against.</p>",
        "model": "Assuming mass change mainly reflects water movement, the zero-change estimate is consistent with the potato tissue and solution having similar initial water potentials. The estimate of 0.34 mol dm⁻³ assumes a straight line between the two tested concentrations. Closely spaced concentrations and replicate cylinders would help assess the uncertainty. These simulated results do not establish exact equality or a value for other potatoes.",
        "teaching": "<ul><li>An estimate depends on the measurements and assumptions used to obtain it.</li><li>For example, a single weighing cannot reveal how much repeated measurements of the same sample might vary.</li></ul>",
        "next": "challenge-animal-investigation"
      },
      "challenge-animal-investigation": {
        "route": "challenge",
        "title": "Plan an animal-cell investigation",
        "intro": "<p>A laboratory has prepared equal samples of red blood cells and a range of solutions with known water potentials. The effect of the solutions can be investigated by measuring the proportion of cells that remain intact after the same time.</p><p>This is a planning exercise. No animal-cell classroom practical is provided here.</p>",
        "prompt": "Plan how to investigate how solution water potential affects the proportion of intact red blood cells. Explain how you would make the comparison fair and improve confidence in the result.",
        "kind": "written",
        "hints": [
          "Identify the variable changed and the measurement, then consider controlled conditions and repeats."
        ],
        "criteria": "<p>Compare solutions with different known water potentials. Use the same initial cell suspension and equal volumes, time and temperature. Count intact cells in the same volume using a consistent method. Estimate the proportion remaining intact as the sample count divided by the count in a matched control in a solution that keeps the cells intact. Repeat each condition and compare means and variation. Explain how net osmosis can change cell volume and, if enough water enters, cause cells to burst.</p>",
        "model": "Mix equal volumes of the same prepared cell suspension with equal volumes of solutions of different known water potentials. Keep temperature and exposure time the same. Count intact cells in the same volume using a consistent method. Estimate the proportion remaining intact by dividing each sample count by the count in a matched control in a solution that keeps the cells intact. Repeat each condition and compare the means and variation. Water can enter cells in a solution with a higher water potential; if enough enters, cells can burst. The results would show the effect for this preparation and these conditions.",
        "teaching": "<ul><li>An investigation changes an independent variable and measures a dependent variable.</li><li>Controlled conditions support a fair comparison, while independent repeats show how variable the results are.</li></ul>",
        "next": null
      }
    },
    "previousTask": {
      "learn-movement": "learn-compare",
      "learn-cells": "learn-movement",
      "learn-apply": "learn-cells",
      "revise-explain": "revise-direction",
      "challenge-blood": "challenge-highest",
      "challenge-drip": "challenge-blood",
      "challenge-percent": "challenge-drip",
      "challenge-curve": "challenge-percent",
      "challenge-explain": "challenge-curve",
      "challenge-blot": "challenge-explain",
      "challenge-evaluate": "challenge-blot",
      "challenge-animal-investigation": "challenge-evaluate"
    },
    "routeInfo": {
      "learn": {
        "title": "Learn",
        "description": "Build understanding of osmosis and water potential.",
        "first": "learn-compare"
      },
      "revise": {
        "title": "Revise",
        "description": "Retrieve and apply water-potential reasoning.",
        "first": "revise-direction"
      },
      "challenge": {
        "title": "Challenge",
        "description": "Apply this lesson to unfamiliar contexts and data.",
        "first": "challenge-highest"
      }
    },
    "modeMatches": {
      "learn-movement": {
        "revise": "revise-direction"
      },
      "revise-direction": {
        "learn": "learn-movement"
      }
    },
    "hintTerms": {
      "learn-compare": [
        "water-potential",
        "water potential"
      ]
    },
    "wordHelpTargets": {
      "learn-compare": [
        "water-potential"
      ],
      "learn-movement": [
        "osmosis",
        "water-potential"
      ],
      "learn-apply": [
        "osmosis",
        "water-potential"
      ]
    },
    "incidentalTerms": [
      "osmosis",
      "water-potential",
      "solute",
      "turgor-pressure"
    ],
    "targetedTeaching": "<p>Water potential describes the tendency of water to move. At atmospheric pressure, pure water has a water potential of 0 kPa. Of two negative values, the one closer to zero is higher.</p><p>Across a partially permeable membrane, water moves in both directions. If the water potentials differ, net movement by osmosis is from the higher water potential to the lower one.</p>"
  },
  "concept": {
    "id": "osmosis",
    "title": "Osmosis and water potential",
    "spec": "OCR H420 2.1.5(e)",
    "needs": [
      "diffusion"
    ],
    "key": [
      "<b>Water potential</b> (ψ) is a measure of the tendency of water to move. It is measured in kPa.",
      "At atmospheric pressure, pure water has a water potential of <b>0 kPa</b>. Adding solutes makes the water potential more negative.",
      "<b>Osmosis</b> is the net movement of water from a higher water potential to a lower water potential, across a partially permeable membrane.",
      "Investigate water potential using a dilution series and plant tissue. A graph can identify the solution concentration at which there is no net change in mass; a suitable calibration relates concentration to water potential."
    ],
    "gate": "Water potential helps explain water uptake, movement in plants and osmoregulation.",
    "st": 2,
    "qs": []
  },
  "takeHome": [
    "Water moves by osmosis from higher to lower water potential across a partially permeable membrane.",
    "Osmosis describes the net movement of water; water molecules move both ways."
  ]
};
