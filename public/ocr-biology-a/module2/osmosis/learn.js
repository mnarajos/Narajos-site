/* OCR Biology A Learn: short sections, each with one question card. */
window.OcrLearn = {
 "big": {
  "ask": "A plant cell and a red blood cell are both placed in pure water. What happens to each, and why?",
  "model": "Pure water has a water potential of 0 kPa, higher than that inside either cell, so water moves net into both by osmosis across the partially permeable membrane. The plant cell swells and becomes turgid, and its wall resists further expansion. The red blood cell has no wall, so it can burst."
 },
 "takeHome": [
  "Water potential measures the tendency of water to move. Pure water is 0 kPa, and adding solutes makes it more negative.",
  "Osmosis is the net movement of water from a higher to a lower water potential across a partially permeable membrane.",
  "Water moves both ways; with equal water potentials there is no net movement.",
  "A plant cell wall resists expansion; an animal cell has no wall and can burst."
 ],
 "sections": [
  {
   "title": "Compare water potentials",
   "text": [
    "Water potential describes the tendency of water to move. At atmospheric pressure, pure water has a water potential of 0 kPa. Of two negative values, the one closer to zero is higher.",
    "Across a partially permeable membrane, water moves in both directions. If the water potentials differ, net movement by osmosis is from the higher water potential to the lower one.",
    "For example, −200 kPa is higher than −600 kPa because −200 is closer to zero."
   ],
   "html": "<figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Comparing water potentials</strong></div><div class=\"kc-visual-art kc-visual-art-compact\"><svg viewBox=\"0 0 300 290\" role=\"img\" aria-label=\"A number line from minus 600 to zero kilopascals places minus 200 to the right of minus 600. Minus 200 is higher because it is closer to zero.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font:16px system-ui,sans-serif;fill:#233e4c;max-width:320px;margin:auto\"><text x=\"150\" y=\"30\" text-anchor=\"middle\">Water potential / kPa</text><path d=\"M30 108h240m-8-6 8 6-8 6M48 97v22m135-22v22m67-22v22\" stroke=\"#344958\" stroke-width=\"3\" fill=\"none\"/><text x=\"48\" y=\"147\" text-anchor=\"middle\">−600</text><text x=\"183\" y=\"147\" text-anchor=\"middle\">−200</text><text x=\"250\" y=\"147\" text-anchor=\"middle\">0</text><path d=\"M57 180h83m-8-6 8 6-8 6\" stroke=\"#32776d\" stroke-width=\"3\" fill=\"none\"/><text x=\"150\" y=\"220\" text-anchor=\"middle\">Increasing water potential</text><text x=\"150\" y=\"252\" text-anchor=\"middle\">−200 kPa is higher than −600 kPa</text></svg></div><figcaption>Read towards zero to find the higher water potential. Keep the negative sign when comparing values.</figcaption></figure>",
   "question": {
    "ask": "Which of these two water potentials is higher?",
    "hint": "On a number line, which water potential is closer to zero?",
    "why": "−150 kPa is higher than −650 kPa: it is closer to zero on the number line.",
    "options": [
     {
      "text": "−150 kPa",
      "right": true
     },
     {
      "text": "−650 kPa",
      "why": "−650 is further from zero, so it is the lower water potential."
     },
     {
      "text": "They are equal",
      "why": "The two numbers differ, so the water potentials differ."
     },
     {
      "text": "Neither: a negative value cannot be higher than another",
      "why": "Negative numbers can still be compared. The one closer to zero is higher."
     }
    ]
   }
  },
  {
   "title": "Predict net movement",
   "text": [
    "Compare the water potential on each side of the partially permeable membrane. Water can cross in both directions; the larger overall movement is the net movement.",
    "<strong>Worked example:</strong> If the solution is at −200 kPa and the cell is at −600 kPa, the solution has the higher water potential and water moves net into the cell."
   ],
   "html": "<lesson-animation resource=\"osmosis-utube-ks5\"></lesson-animation><figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Net water movement across a membrane</strong></div><div class=\"kc-visual-art kc-visual-art-compact\"><svg viewBox=\"0 0 300 290\" role=\"img\" aria-label=\"A cell at minus 600 kilopascals is surrounded by solution at minus 200 kilopascals. Water crosses the partially permeable membrane in both directions, but net movement is into the cell, from higher to lower water potential.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font:16px system-ui,sans-serif;fill:#233e4c;max-width:320px;margin:auto\"><text x=\"150\" y=\"25\" text-anchor=\"middle\">Solution · −200 kPa</text><text x=\"150\" y=\"46\" text-anchor=\"middle\">Higher water potential</text><ellipse cx=\"150\" cy=\"155\" rx=\"103\" ry=\"66\" fill=\"#e4f1ee\" stroke=\"#32776d\" stroke-width=\"3\"/><text x=\"150\" y=\"150\" text-anchor=\"middle\">Cell · −600 kPa</text><text x=\"150\" y=\"173\" text-anchor=\"middle\">Lower water potential</text><path d=\"M84.0 62.0Q77.6 65.7 84.0 69.4Q90.4 73.1 84.0 76.8Q77.6 80.4 84.0 84.1Q90.4 87.8 84.0 91.5Q77.6 95.2 84.0 98.9Q90.4 102.6 84.0 106.2Q77.6 109.9 84.0 113.6Q90.4 117.3 84.0 121.0\" fill=\"none\" stroke=\"#1f6fb5\" stroke-width=\"2.6\"/><path d=\"M84.0 130.0L78.5 121.0L89.5 121.0Z\" fill=\"#1f6fb5\"/><path d=\"M104.0 62.0Q97.6 65.7 104.0 69.4Q110.4 73.1 104.0 76.8Q97.6 80.4 104.0 84.1Q110.4 87.8 104.0 91.5Q97.6 95.2 104.0 98.9Q110.4 102.6 104.0 106.2Q97.6 109.9 104.0 113.6Q110.4 117.3 104.0 121.0\" fill=\"none\" stroke=\"#1f6fb5\" stroke-width=\"2.6\"/><path d=\"M104.0 130.0L98.5 121.0L109.5 121.0Z\" fill=\"#1f6fb5\"/><path d=\"M124.0 62.0Q117.6 65.7 124.0 69.4Q130.4 73.1 124.0 76.8Q117.6 80.4 124.0 84.1Q130.4 87.8 124.0 91.5Q117.6 95.2 124.0 98.9Q130.4 102.6 124.0 106.2Q117.6 109.9 124.0 113.6Q130.4 117.3 124.0 121.0\" fill=\"none\" stroke=\"#1f6fb5\" stroke-width=\"2.6\"/><path d=\"M124.0 130.0L118.5 121.0L129.5 121.0Z\" fill=\"#1f6fb5\"/><path d=\"M204.0 128.0Q210.4 124.4 204.0 120.9Q197.6 117.3 204.0 113.8Q210.4 110.2 204.0 106.6Q197.6 103.1 204.0 99.5Q210.4 95.9 204.0 92.4Q197.6 88.8 204.0 85.2Q210.4 81.7 204.0 78.1Q197.6 74.6 204.0 71.0\" fill=\"none\" stroke=\"#1f6fb5\" stroke-width=\"2.6\"/><path d=\"M204.0 62.0L209.5 71.0L198.5 71.0Z\" fill=\"#1f6fb5\"/><text x=\"150\" y=\"246\" text-anchor=\"middle\">Partially permeable membrane</text><path d=\"M150 230v-9\" stroke=\"#344958\" stroke-width=\"2\"/><text x=\"150\" y=\"274\" text-anchor=\"middle\">Net movement into cell</text></svg></div><figcaption>Compare the solution and cell values: water crosses both ways, but net movement is into the cell. There are more arrows into the cell than out.</figcaption></figure>",
   "question": {
    "ask": "A cell is initially at −350 kPa and the surrounding solution is at −800 kPa. What is the initial net direction of water movement?",
    "hint": "Which side has the higher water potential, including the minus signs?",
    "why": "Water moves net out of the cell: −350 kPa is higher than −800 kPa, and water crosses the partially permeable membrane.",
    "options": [
     {
      "text": "Out of the cell into the solution",
      "right": true
     },
     {
      "text": "Into the cell from the solution",
      "why": "The solution, at −800 kPa, has the lower water potential."
     },
     {
      "text": "There is no net movement",
      "why": "The water potentials differ."
     },
     {
      "text": "Water moves both ways in equal amounts",
      "why": "The water potentials differ, so there is a net movement."
     }
    ]
   }
  },
  {
   "title": "Connect movement to cells",
   "text": [
    "When a cell gains water, its volume and internal pressure can change. A plant cell's wall resists expansion, so the cell can become more turgid. A red blood cell has no cell wall and can burst if enough water enters.",
    "These consequences depend on the initial conditions and how the water potentials change; a wall does not stop water crossing the cell membrane."
   ],
   "html": "<lesson-animation resource=\"osmosis-red-blood-cells-ks5\"></lesson-animation><lesson-animation resource=\"osmosis-plant-cells-ks5\"></lesson-animation>",
   "question": {
    "ask": "A plant cell and a red blood cell each start at −600 kPa in a solution at −200 kPa. Which statement best describes their initial response?",
    "hint": "First compare the water potentials. Then consider what a cell wall changes when the cell expands.",
    "why": "Water initially enters both cells. The plant cell wall resists expansion and can increase turgor; the red blood cell lacks a wall and may burst if enough water enters.",
    "options": [
     {
      "text": "Both gain water overall; the plant cell may become more turgid, while the red blood cell may burst",
      "right": true
     },
     {
      "text": "The plant cell cannot take in water because its wall blocks osmosis",
      "why": "Water passes through the wall and crosses the cell membrane."
     },
     {
      "text": "Both initially lose water because −600 kPa is higher than −200 kPa",
      "why": "−200 kPa is higher than −600 kPa."
     },
     {
      "text": "The plant cell initially gains water, while the red blood cell initially loses water",
      "why": "Both cells start with the same water potential in the same solution."
     }
    ]
   }
  },
  {
   "title": "Apply the idea to a new membrane",
   "text": [
    "Two solutions are separated by a membrane that water can cross. Each solution is initially at −550 kPa. Assume the solutes cannot cross the membrane."
   ],
   "question": {
    "ask": "What is the initial net movement of water?",
    "hint": "Compare the water potentials on the two sides, then distinguish individual movement from net movement.",
    "why": "Water crosses both ways. With equal water potentials there is no net movement between the solutions.",
    "options": [
     {
      "text": "Water crosses both ways, with no net movement",
      "right": true
     },
     {
      "text": "All movement of water across the membrane stops",
      "why": "Water molecules keep moving both ways."
     },
     {
      "text": "Water moves only from the left solution to the right",
      "why": "Water moves both ways, and neither side has a higher water potential."
     },
     {
      "text": "Water moves only from the right solution to the left",
      "why": "Water moves both ways, and neither side has a higher water potential."
     }
    ]
   }
  }
 ]
};
