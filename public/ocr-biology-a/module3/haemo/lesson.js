/* Complete copied AQA haemoglobin lesson, under OCR review. */
window.OcrHaemoCopy = {
  "concept": {
    "id": "haemo",
    "title": "Haemoglobin and the dissociation curve",
    "spec": "OCR H420 3.1.2(i,j)",
    "needs": [],
    "key": [
      "Haemoglobins are a group of chemically similar proteins with a <b>quaternary structure</b>: four polypeptide chains, each with a <b>haem group</b> containing iron (Fe²⁺) that binds oxygen.",
      "Haemoglobin <b>loads</b> (associates with) oxygen where the partial pressure of oxygen is high, such as the lungs, and <b>unloads</b> (dissociates) it where the partial pressure is low, such as respiring tissues.",
      "<b>Affinity</b> is how readily haemoglobin binds oxygen.",
      "The oxyhaemoglobin dissociation curve is S-shaped. Binding of the first oxygen changes the shape of the haemoglobin, making it easier for further oxygen molecules to bind: <b>cooperative binding</b>.",
      "<b>Carbon monoxide</b> binds to haem groups and forms <b>carboxyhaemoglobin</b>. Fewer haem groups are left for oxygen, so the maximum saturation falls. The remaining haem groups hold oxygen more tightly, so less oxygen is unloaded where the partial pressure of oxygen is low."
    ],
    "gate": "Reading the dissociation curve is a core data skill: every shift left or right is explained by affinity.",
    "st": 2,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Haemoglobin with a higher affinity for oxygen has a curve further to the left: it loads oxygen more readily but unloads it less readily. The curve is S-shaped because binding of the first oxygen molecule changes the shape of haemoglobin, making it easier for further oxygen molecules to bind. Subtract unloading saturation from loading saturation to find the fall in percentage points. Comparing oxygen release per volume also requires equal oxygen capacity.</p>",
    "tasks": {
      "challenge-left": {
        "route": "challenge",
        "teaching": "<p>Affinity describes how readily a molecule binds a substance. Percentage saturation describes the proportion of binding sites occupied.</p>",
        "title": "Read the curves",
        "intro": "<p>A fetus gets oxygen from its mother’s blood across the placenta. The graph shows simulated dissociation curves for fetal and adult haemoglobin.</p><figure class=\"haemo-figure\" style=\"margin:1rem 0;width:100%\"><svg viewBox=\"0 0 300 242\" role=\"img\" aria-labelledby=\"hb-fetal-t\" style=\"display:block;width:100%;max-width:20rem;height:auto;background:#fff\"><title id=\"hb-fetal-t\">Oxygen dissociation curves for fetal haemoglobin F and adult haemoglobin A. At 3 kPa, F is 62% saturated and A is 40% saturated.</title>\n<g stroke=\"#1f2933\" stroke-width=\"1.5\" fill=\"none\"><path d=\"M58 24V190H286\"/><path d=\"M58 190v5\"/><path d=\"M90.3 190v5\"/><path d=\"M122.6 190v5\"/><path d=\"M154.89999999999998 190v5\"/><path d=\"M187.2 190v5\"/><path d=\"M219.5 190v5\"/><path d=\"M251.79999999999998 190v5\"/><path d=\"M284.09999999999997 190v5\"/><path d=\"M53 190h5\"/><path d=\"M53 148.5h5\"/><path d=\"M53 107h5\"/><path d=\"M53 65.5h5\"/><path d=\"M53 24h5\"/></g>\n<g stroke=\"#d5dde0\" stroke-width=\"1\"><path d=\"M58 148.5H286\"/><path d=\"M58 107H286\"/><path d=\"M58 65.5H286\"/><path d=\"M58 24H286\"/></g>\n<g font-size=\"14\" fill=\"#000\"><text x=\"58\" y=\"212\" text-anchor=\"middle\">0</text><text x=\"90.3\" y=\"212\" text-anchor=\"middle\">2</text><text x=\"122.6\" y=\"212\" text-anchor=\"middle\">4</text><text x=\"154.89999999999998\" y=\"212\" text-anchor=\"middle\">6</text><text x=\"187.2\" y=\"212\" text-anchor=\"middle\">8</text><text x=\"219.5\" y=\"212\" text-anchor=\"middle\">10</text><text x=\"251.79999999999998\" y=\"212\" text-anchor=\"middle\">12</text><text x=\"284.09999999999997\" y=\"212\" text-anchor=\"middle\">14</text><text x=\"49\" y=\"195\" text-anchor=\"end\">0</text><text x=\"49\" y=\"153.5\" text-anchor=\"end\">25</text><text x=\"49\" y=\"112\" text-anchor=\"end\">50</text><text x=\"49\" y=\"70.5\" text-anchor=\"end\">75</text><text x=\"49\" y=\"29\" text-anchor=\"end\">100</text><text x=\"172\" y=\"234\" text-anchor=\"middle\">Partial pressure of oxygen / kPa</text><text x=\"14\" y=\"107\" text-anchor=\"middle\" transform=\"rotate(-90 14 107)\">Saturation / %</text></g>\n<path d=\"M58.0 190.0L61.2 189.8L64.5 188.8L67.7 186.6L70.9 182.7L74.2 177.1L77.4 169.9L80.6 161.3L83.8 151.7L87.1 141.6L90.3 131.3L93.5 121.2L96.8 111.6L100.0 102.6L103.2 94.4L106.4 87.0L109.7 80.3L112.9 74.4L116.1 69.2L119.4 64.5L122.6 60.4L125.8 56.8L129.1 53.6L132.3 50.8L135.5 48.3L138.8 46.1L142.0 44.2L145.2 42.4L148.4 40.9L151.7 39.5L154.9 38.3L158.1 37.2L161.4 36.2L164.6 35.3L167.8 34.4L171.0 33.7L174.3 33.0L177.5 32.4L180.7 31.9L184.0 31.3L187.2 30.9L190.4 30.5L193.7 30.1L196.9 29.7L200.1 29.4L203.3 29.1L206.6 28.8L209.8 28.5L213.0 28.3L216.3 28.1L219.5 27.8L222.7 27.6L226.0 27.5L229.2 27.3L232.4 27.1L235.6 27.0L238.9 26.8L242.1 26.7L245.3 26.6L248.6 26.5L251.8 26.4L255.0 26.3L258.3 26.2L261.5 26.1L264.7 26.0L267.9 25.9L271.2 25.8L274.4 25.8L277.6 25.7L280.9 25.6L284.1 25.6\" fill=\"none\" stroke=\"#1f2933\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/><text x=\"77.53\" y=\"121.18320593171585\" font-size=\"14\" font-weight=\"700\" fill=\"#000\">F</text><path d=\"M58.0 190.0L61.2 189.9L64.5 189.5L67.7 188.6L70.9 187.0L74.2 184.5L77.4 181.3L80.6 177.1L83.8 172.1L87.1 166.4L90.3 160.0L93.5 153.1L96.8 146.0L100.0 138.6L103.2 131.3L106.4 124.0L109.7 117.0L112.9 110.2L116.1 103.8L119.4 97.8L122.6 92.2L125.8 87.0L129.1 82.1L132.3 77.7L135.5 73.6L138.8 69.9L142.0 66.4L145.2 63.3L148.4 60.4L151.7 57.8L154.9 55.4L158.1 53.2L161.4 51.2L164.6 49.4L167.8 47.7L171.0 46.1L174.3 44.7L177.5 43.4L180.7 42.2L184.0 41.1L187.2 40.1L190.4 39.1L193.7 38.3L196.9 37.5L200.1 36.7L203.3 36.0L206.6 35.4L209.8 34.8L213.0 34.2L216.3 33.7L219.5 33.2L222.7 32.8L226.0 32.3L229.2 31.9L232.4 31.6L235.6 31.2L238.9 30.9L242.1 30.6L245.3 30.3L248.6 30.0L251.8 29.8L255.0 29.5L258.3 29.3L261.5 29.1L264.7 28.9L267.9 28.7L271.2 28.5L274.4 28.3L277.6 28.1L280.9 28.0L284.1 27.8\" fill=\"none\" stroke=\"#1f2933\" stroke-width=\"2.5\"/><text x=\"141.98\" y=\"82.43106958838455\" font-size=\"14\" font-weight=\"700\" fill=\"#000\">A</text></svg><figcaption>F: fetal haemoglobin (dashed line). A: adult haemoglobin (solid line).</figcaption></figure>",
        "prompt": "Which haemoglobin has the higher affinity for oxygen?",
        "kind": "choice",
        "choices": [
          [
            "f",
            "Fetal haemoglobin, because its curve is to the left"
          ],
          [
            "a",
            "Adult haemoglobin, because its curve is to the right"
          ],
          [
            "same",
            "Both, because both reach about 100%"
          ],
          [
            "a2",
            "Adult haemoglobin, because it is more saturated at 12 kPa"
          ]
        ],
        "answer": "f",
        "hints": [
          "At the same partial pressure, which is more saturated?"
        ],
        "correct": "At a given partial pressure such as 3 kPa, fetal haemoglobin is more saturated: its curve is to the left, so it has a higher affinity.",
        "retry": "Compare saturations at a low partial pressure such as 3 kPa.",
        "model": "Fetal haemoglobin.",
        "next": "challenge-shape"
      },
      "challenge-shape": {
        "route": "challenge",
        "teaching": "<p>Haemoglobin has several oxygen-binding sites. Binding at one site can affect the properties of other sites.</p>",
        "title": "Explain the S shape",
        "intro": "<p>A fetus gets oxygen from its mother’s blood across the placenta. The graph shows simulated dissociation curves for fetal and adult haemoglobin.</p><figure class=\"haemo-figure\" style=\"margin:1rem 0;width:100%\"><svg viewBox=\"0 0 300 242\" role=\"img\" aria-labelledby=\"hb-fetal-t\" style=\"display:block;width:100%;max-width:20rem;height:auto;background:#fff\"><title id=\"hb-fetal-t\">Oxygen dissociation curves for fetal haemoglobin F and adult haemoglobin A. At 3 kPa, F is 62% saturated and A is 40% saturated.</title>\n<g stroke=\"#1f2933\" stroke-width=\"1.5\" fill=\"none\"><path d=\"M58 24V190H286\"/><path d=\"M58 190v5\"/><path d=\"M90.3 190v5\"/><path d=\"M122.6 190v5\"/><path d=\"M154.89999999999998 190v5\"/><path d=\"M187.2 190v5\"/><path d=\"M219.5 190v5\"/><path d=\"M251.79999999999998 190v5\"/><path d=\"M284.09999999999997 190v5\"/><path d=\"M53 190h5\"/><path d=\"M53 148.5h5\"/><path d=\"M53 107h5\"/><path d=\"M53 65.5h5\"/><path d=\"M53 24h5\"/></g>\n<g stroke=\"#d5dde0\" stroke-width=\"1\"><path d=\"M58 148.5H286\"/><path d=\"M58 107H286\"/><path d=\"M58 65.5H286\"/><path d=\"M58 24H286\"/></g>\n<g font-size=\"14\" fill=\"#000\"><text x=\"58\" y=\"212\" text-anchor=\"middle\">0</text><text x=\"90.3\" y=\"212\" text-anchor=\"middle\">2</text><text x=\"122.6\" y=\"212\" text-anchor=\"middle\">4</text><text x=\"154.89999999999998\" y=\"212\" text-anchor=\"middle\">6</text><text x=\"187.2\" y=\"212\" text-anchor=\"middle\">8</text><text x=\"219.5\" y=\"212\" text-anchor=\"middle\">10</text><text x=\"251.79999999999998\" y=\"212\" text-anchor=\"middle\">12</text><text x=\"284.09999999999997\" y=\"212\" text-anchor=\"middle\">14</text><text x=\"49\" y=\"195\" text-anchor=\"end\">0</text><text x=\"49\" y=\"153.5\" text-anchor=\"end\">25</text><text x=\"49\" y=\"112\" text-anchor=\"end\">50</text><text x=\"49\" y=\"70.5\" text-anchor=\"end\">75</text><text x=\"49\" y=\"29\" text-anchor=\"end\">100</text><text x=\"172\" y=\"234\" text-anchor=\"middle\">Partial pressure of oxygen / kPa</text><text x=\"14\" y=\"107\" text-anchor=\"middle\" transform=\"rotate(-90 14 107)\">Saturation / %</text></g>\n<path d=\"M58.0 190.0L61.2 189.8L64.5 188.8L67.7 186.6L70.9 182.7L74.2 177.1L77.4 169.9L80.6 161.3L83.8 151.7L87.1 141.6L90.3 131.3L93.5 121.2L96.8 111.6L100.0 102.6L103.2 94.4L106.4 87.0L109.7 80.3L112.9 74.4L116.1 69.2L119.4 64.5L122.6 60.4L125.8 56.8L129.1 53.6L132.3 50.8L135.5 48.3L138.8 46.1L142.0 44.2L145.2 42.4L148.4 40.9L151.7 39.5L154.9 38.3L158.1 37.2L161.4 36.2L164.6 35.3L167.8 34.4L171.0 33.7L174.3 33.0L177.5 32.4L180.7 31.9L184.0 31.3L187.2 30.9L190.4 30.5L193.7 30.1L196.9 29.7L200.1 29.4L203.3 29.1L206.6 28.8L209.8 28.5L213.0 28.3L216.3 28.1L219.5 27.8L222.7 27.6L226.0 27.5L229.2 27.3L232.4 27.1L235.6 27.0L238.9 26.8L242.1 26.7L245.3 26.6L248.6 26.5L251.8 26.4L255.0 26.3L258.3 26.2L261.5 26.1L264.7 26.0L267.9 25.9L271.2 25.8L274.4 25.8L277.6 25.7L280.9 25.6L284.1 25.6\" fill=\"none\" stroke=\"#1f2933\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/><text x=\"77.53\" y=\"121.18320593171585\" font-size=\"14\" font-weight=\"700\" fill=\"#000\">F</text><path d=\"M58.0 190.0L61.2 189.9L64.5 189.5L67.7 188.6L70.9 187.0L74.2 184.5L77.4 181.3L80.6 177.1L83.8 172.1L87.1 166.4L90.3 160.0L93.5 153.1L96.8 146.0L100.0 138.6L103.2 131.3L106.4 124.0L109.7 117.0L112.9 110.2L116.1 103.8L119.4 97.8L122.6 92.2L125.8 87.0L129.1 82.1L132.3 77.7L135.5 73.6L138.8 69.9L142.0 66.4L145.2 63.3L148.4 60.4L151.7 57.8L154.9 55.4L158.1 53.2L161.4 51.2L164.6 49.4L167.8 47.7L171.0 46.1L174.3 44.7L177.5 43.4L180.7 42.2L184.0 41.1L187.2 40.1L190.4 39.1L193.7 38.3L196.9 37.5L200.1 36.7L203.3 36.0L206.6 35.4L209.8 34.8L213.0 34.2L216.3 33.7L219.5 33.2L222.7 32.8L226.0 32.3L229.2 31.9L232.4 31.6L235.6 31.2L238.9 30.9L242.1 30.6L245.3 30.3L248.6 30.0L251.8 29.8L255.0 29.5L258.3 29.3L261.5 29.1L264.7 28.9L267.9 28.7L271.2 28.5L274.4 28.3L277.6 28.1L280.9 28.0L284.1 27.8\" fill=\"none\" stroke=\"#1f2933\" stroke-width=\"2.5\"/><text x=\"141.98\" y=\"82.43106958838455\" font-size=\"14\" font-weight=\"700\" fill=\"#000\">A</text></svg><figcaption>F: fetal haemoglobin (dashed line). A: adult haemoglobin (solid line).</figcaption></figure>",
        "prompt": "Why does the curve rise steeply between about 2 and 6 kPa?",
        "kind": "choice",
        "choices": [
          [
            "coop",
            "After one oxygen binds, haemoglobin changes shape, making it easier for more oxygen to bind"
          ],
          [
            "diff",
            "Oxygen diffuses faster at higher partial pressures"
          ],
          [
            "four",
            "Each haemoglobin molecule can only bind one oxygen"
          ],
          [
            "denature",
            "Haemoglobin is denatured at low partial pressures"
          ]
        ],
        "answer": "coop",
        "hints": [
          "Haemoglobin has four polypeptides, each with a haem group."
        ],
        "correct": "Binding of the first oxygen changes the quaternary structure, increasing the affinity of the remaining binding sites.",
        "retry": "Think about how binding one oxygen affects the next.",
        "model": "Cooperative binding: the shape changes after the first oxygen binds.",
        "next": "challenge-fetal-unload"
      },
      "challenge-fetal-unload": {
        "route": "challenge",
        "teaching": "<p>Percentage points describe the difference between two percentage values. They are distinct from percentage change.</p>",
        "title": "Oxygen unloaded",
        "intro": "<p>The table gives values read from the curves.</p><div class=\"haemo-table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Saturation of fetal and adult haemoglobin\"><table class=\"haemo-table\"><caption>Percentage saturation read from the curves</caption><thead><tr><th scope=\"col\">Partial pressure of oxygen / kPa</th><th scope=\"col\">Fetal / %</th><th scope=\"col\">Adult / %</th></tr></thead><tbody><tr><th scope=\"row\">12 (lungs)</th><td>99</td><td>97</td></tr><tr><th scope=\"row\">3 (placenta / tissue)</th><td>62</td><td>40</td></tr><tr><th scope=\"row\">2 (very active tissue)</th><td>35</td><td>18</td></tr></tbody></table></div>",
        "prompt": "By how many percentage points does adult haemoglobin’s saturation fall between the lungs (12 kPa) and tissue at 3 kPa?",
        "kind": "number",
        "answer": 57,
        "tolerance": 0,
        "unitLabel": "percentage points",
        "hints": [
          "Subtract the 3 kPa value from the 12 kPa value."
        ],
        "correct": "The fall in saturation is 97 − 40 = 57 percentage points.",
        "retry": "Use the adult column.",
        "model": "57 percentage points.",
        "next": "challenge-placenta"
      },
      "challenge-placenta": {
        "route": "challenge",
        "teaching": "<p>Oxygen can move between blood supplies without them mixing. Diffusion depends on a difference in oxygen partial pressure.</p>",
        "title": "Explain the advantage",
        "intro": "<p>A fetus gets oxygen from its mother’s blood across the placenta. The graph shows simulated dissociation curves for fetal and adult haemoglobin.</p><figure class=\"haemo-figure\" style=\"margin:1rem 0;width:100%\"><svg viewBox=\"0 0 300 242\" role=\"img\" aria-labelledby=\"hb-fetal-t\" style=\"display:block;width:100%;max-width:20rem;height:auto;background:#fff\"><title id=\"hb-fetal-t\">Oxygen dissociation curves for fetal haemoglobin F and adult haemoglobin A. At 3 kPa, F is 62% saturated and A is 40% saturated.</title>\n<g stroke=\"#1f2933\" stroke-width=\"1.5\" fill=\"none\"><path d=\"M58 24V190H286\"/><path d=\"M58 190v5\"/><path d=\"M90.3 190v5\"/><path d=\"M122.6 190v5\"/><path d=\"M154.89999999999998 190v5\"/><path d=\"M187.2 190v5\"/><path d=\"M219.5 190v5\"/><path d=\"M251.79999999999998 190v5\"/><path d=\"M284.09999999999997 190v5\"/><path d=\"M53 190h5\"/><path d=\"M53 148.5h5\"/><path d=\"M53 107h5\"/><path d=\"M53 65.5h5\"/><path d=\"M53 24h5\"/></g>\n<g stroke=\"#d5dde0\" stroke-width=\"1\"><path d=\"M58 148.5H286\"/><path d=\"M58 107H286\"/><path d=\"M58 65.5H286\"/><path d=\"M58 24H286\"/></g>\n<g font-size=\"14\" fill=\"#000\"><text x=\"58\" y=\"212\" text-anchor=\"middle\">0</text><text x=\"90.3\" y=\"212\" text-anchor=\"middle\">2</text><text x=\"122.6\" y=\"212\" text-anchor=\"middle\">4</text><text x=\"154.89999999999998\" y=\"212\" text-anchor=\"middle\">6</text><text x=\"187.2\" y=\"212\" text-anchor=\"middle\">8</text><text x=\"219.5\" y=\"212\" text-anchor=\"middle\">10</text><text x=\"251.79999999999998\" y=\"212\" text-anchor=\"middle\">12</text><text x=\"284.09999999999997\" y=\"212\" text-anchor=\"middle\">14</text><text x=\"49\" y=\"195\" text-anchor=\"end\">0</text><text x=\"49\" y=\"153.5\" text-anchor=\"end\">25</text><text x=\"49\" y=\"112\" text-anchor=\"end\">50</text><text x=\"49\" y=\"70.5\" text-anchor=\"end\">75</text><text x=\"49\" y=\"29\" text-anchor=\"end\">100</text><text x=\"172\" y=\"234\" text-anchor=\"middle\">Partial pressure of oxygen / kPa</text><text x=\"14\" y=\"107\" text-anchor=\"middle\" transform=\"rotate(-90 14 107)\">Saturation / %</text></g>\n<path d=\"M58.0 190.0L61.2 189.8L64.5 188.8L67.7 186.6L70.9 182.7L74.2 177.1L77.4 169.9L80.6 161.3L83.8 151.7L87.1 141.6L90.3 131.3L93.5 121.2L96.8 111.6L100.0 102.6L103.2 94.4L106.4 87.0L109.7 80.3L112.9 74.4L116.1 69.2L119.4 64.5L122.6 60.4L125.8 56.8L129.1 53.6L132.3 50.8L135.5 48.3L138.8 46.1L142.0 44.2L145.2 42.4L148.4 40.9L151.7 39.5L154.9 38.3L158.1 37.2L161.4 36.2L164.6 35.3L167.8 34.4L171.0 33.7L174.3 33.0L177.5 32.4L180.7 31.9L184.0 31.3L187.2 30.9L190.4 30.5L193.7 30.1L196.9 29.7L200.1 29.4L203.3 29.1L206.6 28.8L209.8 28.5L213.0 28.3L216.3 28.1L219.5 27.8L222.7 27.6L226.0 27.5L229.2 27.3L232.4 27.1L235.6 27.0L238.9 26.8L242.1 26.7L245.3 26.6L248.6 26.5L251.8 26.4L255.0 26.3L258.3 26.2L261.5 26.1L264.7 26.0L267.9 25.9L271.2 25.8L274.4 25.8L277.6 25.7L280.9 25.6L284.1 25.6\" fill=\"none\" stroke=\"#1f2933\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/><text x=\"77.53\" y=\"121.18320593171585\" font-size=\"14\" font-weight=\"700\" fill=\"#000\">F</text><path d=\"M58.0 190.0L61.2 189.9L64.5 189.5L67.7 188.6L70.9 187.0L74.2 184.5L77.4 181.3L80.6 177.1L83.8 172.1L87.1 166.4L90.3 160.0L93.5 153.1L96.8 146.0L100.0 138.6L103.2 131.3L106.4 124.0L109.7 117.0L112.9 110.2L116.1 103.8L119.4 97.8L122.6 92.2L125.8 87.0L129.1 82.1L132.3 77.7L135.5 73.6L138.8 69.9L142.0 66.4L145.2 63.3L148.4 60.4L151.7 57.8L154.9 55.4L158.1 53.2L161.4 51.2L164.6 49.4L167.8 47.7L171.0 46.1L174.3 44.7L177.5 43.4L180.7 42.2L184.0 41.1L187.2 40.1L190.4 39.1L193.7 38.3L196.9 37.5L200.1 36.7L203.3 36.0L206.6 35.4L209.8 34.8L213.0 34.2L216.3 33.7L219.5 33.2L222.7 32.8L226.0 32.3L229.2 31.9L232.4 31.6L235.6 31.2L238.9 30.9L242.1 30.6L245.3 30.3L248.6 30.0L251.8 29.8L255.0 29.5L258.3 29.3L261.5 29.1L264.7 28.9L267.9 28.7L271.2 28.5L274.4 28.3L277.6 28.1L280.9 28.0L284.1 27.8\" fill=\"none\" stroke=\"#1f2933\" stroke-width=\"2.5\"/><text x=\"141.98\" y=\"82.43106958838455\" font-size=\"14\" font-weight=\"700\" fill=\"#000\">A</text></svg><figcaption>F: fetal haemoglobin (dashed line). A: adult haemoglobin (solid line).</figcaption></figure><div class=\"haemo-table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Saturation of fetal and adult haemoglobin\"><table class=\"haemo-table\"><caption>Percentage saturation read from the curves</caption><thead><tr><th scope=\"col\">Partial pressure of oxygen / kPa</th><th scope=\"col\">Fetal / %</th><th scope=\"col\">Adult / %</th></tr></thead><tbody><tr><th scope=\"row\">12 (lungs)</th><td>99</td><td>97</td></tr><tr><th scope=\"row\">3 (placenta / tissue)</th><td>62</td><td>40</td></tr><tr><th scope=\"row\">2 (very active tissue)</th><td>35</td><td>18</td></tr></tbody></table></div>",
        "prompt": "Explain why fetal haemoglobin having a higher affinity for oxygen is important. (3 marks)",
        "kind": "written",
        "hints": [
          "At the placenta, which haemoglobin is loading and which is unloading?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>The partial pressure of oxygen at the placenta is low (e.g. 3 kPa).</li><li>At this partial pressure, adult haemoglobin unloads oxygen / has a low saturation (40%).</li><li>Fetal haemoglobin loads readily at low partial pressure. Oxygen diffuses from maternal to fetal blood down a partial-pressure gradient.</li></ul>",
        "model": "At the placenta the partial pressure of oxygen is low. Here the mother’s haemoglobin unloads oxygen (40% saturated at 3 kPa), and oxygen diffuses from maternal to fetal blood down its partial-pressure gradient. The higher affinity of fetal haemoglobin helps it load at low partial pressure.",
        "next": "challenge-carry"
      },
      "challenge-carry": {
        "route": "challenge",
        "teaching": "<p>Each gram of haemoglobin has a maximum oxygen capacity. Percentage saturation represents a fraction of that maximum.</p>",
        "title": "Volume of oxygen carried",
        "intro": "<p>1 g of fully saturated haemoglobin carries 1.34 cm³ of oxygen. A sample of adult blood contains 15 g of haemoglobin per 100 cm³. In the lungs it is 97% saturated.</p>",
        "prompt": "Calculate the volume of oxygen carried by haemoglobin in 100 cm³ of this blood. Give your answer to one decimal place.",
        "kind": "number",
        "answer": 19.5,
        "tolerance": 0.05,
        "unitLabel": "cm³",
        "hints": [
          "Find the volume if fully saturated, then allow for the percentage saturation."
        ],
        "correct": "15 × 1.34 × 0.97 = 19.5 cm³.",
        "retry": "Find the fully saturated volume, then multiply by 0.97.",
        "model": "19.5 cm³.",
        "next": "challenge-llama"
      },
      "challenge-llama": {
        "route": "challenge",
        "teaching": "<p>Atmospheric pressure is lower at high altitude. The partial pressure of oxygen contributes to diffusion gradients.</p>",
        "title": "Living at altitude",
        "intro": "<p>Llamas live high in the Andes, where the partial pressure of oxygen in the air is low. Llama haemoglobin’s dissociation curve is to the left of human haemoglobin’s.</p>",
        "prompt": "How does this help llamas?",
        "kind": "choice",
        "choices": [
          [
            "load",
            "Their haemoglobin can still become highly saturated in the lungs at low partial pressure"
          ],
          [
            "unload",
            "Their haemoglobin unloads oxygen more readily in the lungs"
          ],
          [
            "less",
            "They need less oxygen for respiration"
          ],
          [
            "more",
            "They have more haemoglobin, so the curve moves left"
          ]
        ],
        "answer": "load",
        "hints": [
          "A curve to the left means higher affinity."
        ],
        "correct": "Higher affinity means llama haemoglobin loads oxygen well even when the partial pressure in the lungs is low.",
        "retry": "Higher affinity helps loading, not unloading.",
        "model": "It loads oxygen readily at low partial pressure.",
        "next": "challenge-fetal-evaluate"
      },
      "challenge-fetal-evaluate": {
        "route": "challenge",
        "teaching": "<p>Oxygen transport involves both loading and unloading. A comparison depends on the stated conditions and assumptions.</p>",
        "title": "Evaluate the claim",
        "intro": "<p>For the after-birth comparison, assume equal haemoglobin oxygen capacity per volume, equal blood flow and equilibrium at the same lung and tissue pressures. Ignore dissolved oxygen.</p><p>A fetus gets oxygen from its mother’s blood across the placenta. The graph shows simulated dissociation curves for fetal and adult haemoglobin.</p><figure class=\"haemo-figure\" style=\"margin:1rem 0;width:100%\"><svg viewBox=\"0 0 300 242\" role=\"img\" aria-labelledby=\"hb-fetal-t\" style=\"display:block;width:100%;max-width:20rem;height:auto;background:#fff\"><title id=\"hb-fetal-t\">Oxygen dissociation curves for fetal haemoglobin F and adult haemoglobin A. At 3 kPa, F is 62% saturated and A is 40% saturated.</title>\n<g stroke=\"#1f2933\" stroke-width=\"1.5\" fill=\"none\"><path d=\"M58 24V190H286\"/><path d=\"M58 190v5\"/><path d=\"M90.3 190v5\"/><path d=\"M122.6 190v5\"/><path d=\"M154.89999999999998 190v5\"/><path d=\"M187.2 190v5\"/><path d=\"M219.5 190v5\"/><path d=\"M251.79999999999998 190v5\"/><path d=\"M284.09999999999997 190v5\"/><path d=\"M53 190h5\"/><path d=\"M53 148.5h5\"/><path d=\"M53 107h5\"/><path d=\"M53 65.5h5\"/><path d=\"M53 24h5\"/></g>\n<g stroke=\"#d5dde0\" stroke-width=\"1\"><path d=\"M58 148.5H286\"/><path d=\"M58 107H286\"/><path d=\"M58 65.5H286\"/><path d=\"M58 24H286\"/></g>\n<g font-size=\"14\" fill=\"#000\"><text x=\"58\" y=\"212\" text-anchor=\"middle\">0</text><text x=\"90.3\" y=\"212\" text-anchor=\"middle\">2</text><text x=\"122.6\" y=\"212\" text-anchor=\"middle\">4</text><text x=\"154.89999999999998\" y=\"212\" text-anchor=\"middle\">6</text><text x=\"187.2\" y=\"212\" text-anchor=\"middle\">8</text><text x=\"219.5\" y=\"212\" text-anchor=\"middle\">10</text><text x=\"251.79999999999998\" y=\"212\" text-anchor=\"middle\">12</text><text x=\"284.09999999999997\" y=\"212\" text-anchor=\"middle\">14</text><text x=\"49\" y=\"195\" text-anchor=\"end\">0</text><text x=\"49\" y=\"153.5\" text-anchor=\"end\">25</text><text x=\"49\" y=\"112\" text-anchor=\"end\">50</text><text x=\"49\" y=\"70.5\" text-anchor=\"end\">75</text><text x=\"49\" y=\"29\" text-anchor=\"end\">100</text><text x=\"172\" y=\"234\" text-anchor=\"middle\">Partial pressure of oxygen / kPa</text><text x=\"14\" y=\"107\" text-anchor=\"middle\" transform=\"rotate(-90 14 107)\">Saturation / %</text></g>\n<path d=\"M58.0 190.0L61.2 189.8L64.5 188.8L67.7 186.6L70.9 182.7L74.2 177.1L77.4 169.9L80.6 161.3L83.8 151.7L87.1 141.6L90.3 131.3L93.5 121.2L96.8 111.6L100.0 102.6L103.2 94.4L106.4 87.0L109.7 80.3L112.9 74.4L116.1 69.2L119.4 64.5L122.6 60.4L125.8 56.8L129.1 53.6L132.3 50.8L135.5 48.3L138.8 46.1L142.0 44.2L145.2 42.4L148.4 40.9L151.7 39.5L154.9 38.3L158.1 37.2L161.4 36.2L164.6 35.3L167.8 34.4L171.0 33.7L174.3 33.0L177.5 32.4L180.7 31.9L184.0 31.3L187.2 30.9L190.4 30.5L193.7 30.1L196.9 29.7L200.1 29.4L203.3 29.1L206.6 28.8L209.8 28.5L213.0 28.3L216.3 28.1L219.5 27.8L222.7 27.6L226.0 27.5L229.2 27.3L232.4 27.1L235.6 27.0L238.9 26.8L242.1 26.7L245.3 26.6L248.6 26.5L251.8 26.4L255.0 26.3L258.3 26.2L261.5 26.1L264.7 26.0L267.9 25.9L271.2 25.8L274.4 25.8L277.6 25.7L280.9 25.6L284.1 25.6\" fill=\"none\" stroke=\"#1f2933\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/><text x=\"77.53\" y=\"121.18320593171585\" font-size=\"14\" font-weight=\"700\" fill=\"#000\">F</text><path d=\"M58.0 190.0L61.2 189.9L64.5 189.5L67.7 188.6L70.9 187.0L74.2 184.5L77.4 181.3L80.6 177.1L83.8 172.1L87.1 166.4L90.3 160.0L93.5 153.1L96.8 146.0L100.0 138.6L103.2 131.3L106.4 124.0L109.7 117.0L112.9 110.2L116.1 103.8L119.4 97.8L122.6 92.2L125.8 87.0L129.1 82.1L132.3 77.7L135.5 73.6L138.8 69.9L142.0 66.4L145.2 63.3L148.4 60.4L151.7 57.8L154.9 55.4L158.1 53.2L161.4 51.2L164.6 49.4L167.8 47.7L171.0 46.1L174.3 44.7L177.5 43.4L180.7 42.2L184.0 41.1L187.2 40.1L190.4 39.1L193.7 38.3L196.9 37.5L200.1 36.7L203.3 36.0L206.6 35.4L209.8 34.8L213.0 34.2L216.3 33.7L219.5 33.2L222.7 32.8L226.0 32.3L229.2 31.9L232.4 31.6L235.6 31.2L238.9 30.9L242.1 30.6L245.3 30.3L248.6 30.0L251.8 29.8L255.0 29.5L258.3 29.3L261.5 29.1L264.7 28.9L267.9 28.7L271.2 28.5L274.4 28.3L277.6 28.1L280.9 28.0L284.1 27.8\" fill=\"none\" stroke=\"#1f2933\" stroke-width=\"2.5\"/><text x=\"141.98\" y=\"82.43106958838455\" font-size=\"14\" font-weight=\"700\" fill=\"#000\">A</text></svg><figcaption>F: fetal haemoglobin (dashed line). A: adult haemoglobin (solid line).</figcaption></figure><div class=\"haemo-table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Saturation of fetal and adult haemoglobin\"><table class=\"haemo-table\"><caption>Percentage saturation read from the curves</caption><thead><tr><th scope=\"col\">Partial pressure of oxygen / kPa</th><th scope=\"col\">Fetal / %</th><th scope=\"col\">Adult / %</th></tr></thead><tbody><tr><th scope=\"row\">12 (lungs)</th><td>99</td><td>97</td></tr><tr><th scope=\"row\">3 (placenta / tissue)</th><td>62</td><td>40</td></tr><tr><th scope=\"row\">2 (very active tissue)</th><td>35</td><td>18</td></tr></tbody></table></div>",
        "prompt": "A student says: “Fetal haemoglobin is better than adult haemoglobin, so adults should keep it after birth.” Evaluate this claim. (3 marks)",
        "kind": "written",
        "hints": [
          "Compare loading and unloading using the 12 kPa and 2 kPa rows."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Fetal haemoglobin loads more at low partial pressure (62% vs 40% at 3 kPa), which suits the placenta.</li><li>For the stated 12 to 2 kPa comparison, fetal saturation falls 64 points and adult saturation falls 79 points.</li><li>With equal capacity and blood flow, adult haemoglobin releases more oxygen to tissues in this comparison. The result depends on the stated conditions.</li></ul><p>Any three, including at least one point for and one against.</p>",
        "model": "Fetal haemoglobin is better at loading oxygen at low partial pressure (62% compared with 40% at 3 kPa), which suits the placenta. Between 12 and 2 kPa, the fetal saturation falls 64 points and the adult saturation falls 79 points. Under the stated assumptions, the adult sample releases more oxygen to tissues. Which is better depends on the conditions.",
        "next": null
      }
    },
    "ids": [
      "challenge-left",
      "challenge-shape",
      "challenge-fetal-unload",
      "challenge-placenta",
      "challenge-carry",
      "challenge-llama",
      "challenge-fetal-evaluate"
    ],
    "previousTask": {
      "challenge-shape": "challenge-left",
      "challenge-fetal-unload": "challenge-shape",
      "challenge-placenta": "challenge-fetal-unload",
      "challenge-carry": "challenge-placenta",
      "challenge-llama": "challenge-carry",
      "challenge-fetal-evaluate": "challenge-llama"
    }
  },
  "additional": {
    "teaching": "<p>At the same oxygen partial pressure, higher saturation indicates higher affinity under these stated conditions. Loading and unloading depend on the lung and tissue partial pressures, not the affinity label alone.</p><p>Subtract tissue saturation from lung saturation to find the percentage-point fall. If haemoglobin oxygen capacity is equal, this fall compares oxygen released per equal volume of blood. Delivery per unit time also depends on blood flow; haemoglobin concentration, dissolved oxygen and other conditions can change the comparison.</p>",
    "tasks": {
      "challenge-affinity": {
        "route": "challenge",
        "teaching": "<p>Table entries pair a condition with a measured value. Compare quantities expressed in the same units and under the same conditions.</p>",
        "title": "Compare affinity",
        "intro": "<p>Two haemoglobin samples, A and B, are equilibrated at each stated oxygen partial pressure. Results are simulated. Each blood sample has the same haemoglobin concentration and oxygen-carrying capacity. Assume each reaches the listed equilibrium saturation, ignore dissolved oxygen and hold blood flow constant. A and B are compared at the same lung and tissue partial pressures.</p><div class=\"haemo-table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Simulated haemoglobin saturation data\"><table class=\"haemo-table\"><caption>Haemoglobin saturation at each oxygen partial pressure</caption><thead><tr><th scope=\"col\">Oxygen partial pressure / kPa</th><th scope=\"col\">A / %</th><th scope=\"col\">B / %</th></tr></thead><tbody><tr><th scope=\"row\">10 (lung, condition 1)</th><td>96</td><td>99</td></tr><tr><th scope=\"row\">5 (lung, condition 2)</th><td>72</td><td>86</td></tr><tr><th scope=\"row\">4 (lung, condition 3)</th><td>60</td><td>80</td></tr><tr><th scope=\"row\">3 (tissue, all conditions)</th><td>48</td><td>65</td></tr></tbody></table></div>",
        "prompt": "At 3 kPa, which sample has the higher saturation?",
        "kind": "choice",
        "choices": [
          [
            "a",
            "A"
          ],
          [
            "b",
            "B"
          ],
          [
            "same",
            "They are equal"
          ]
        ],
        "answer": "b",
        "hints": [
          "Compare A and B at the same partial pressure."
        ],
        "correct": "B is 65% saturated compared with 48% for A at 3 kPa. B has the higher oxygen affinity under these conditions.",
        "retry": "Use the row at 3 kPa and compare the two saturations.",
        "model": "B: 65% compared with 48% for A at 3 kPa.",
        "next": "challenge-unload"
      },
      "challenge-unload": {
        "route": "challenge",
        "teaching": "<p>A difference between two percentages can be expressed in percentage points. This is distinct from a percentage change.</p>",
        "title": "Compare unloading",
        "intro": "<p>Two haemoglobin samples, A and B, are equilibrated at each stated oxygen partial pressure. Results are simulated. Each blood sample has the same haemoglobin concentration and oxygen-carrying capacity. Assume each reaches the listed equilibrium saturation, ignore dissolved oxygen and hold blood flow constant. A and B are compared at the same lung and tissue partial pressures.</p><div class=\"haemo-table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Simulated haemoglobin saturation data\"><table class=\"haemo-table\"><caption>Haemoglobin saturation at each oxygen partial pressure</caption><thead><tr><th scope=\"col\">Oxygen partial pressure / kPa</th><th scope=\"col\">A / %</th><th scope=\"col\">B / %</th></tr></thead><tbody><tr><th scope=\"row\">10 (lung, condition 1)</th><td>96</td><td>99</td></tr><tr><th scope=\"row\">5 (lung, condition 2)</th><td>72</td><td>86</td></tr><tr><th scope=\"row\">4 (lung, condition 3)</th><td>60</td><td>80</td></tr><tr><th scope=\"row\">3 (tissue, all conditions)</th><td>48</td><td>65</td></tr></tbody></table></div>",
        "prompt": "In condition 1, by how many percentage points does A’s saturation fall between lungs and tissue?",
        "kind": "number",
        "answer": 48,
        "tolerance": 0,
        "unitLabel": "percentage points",
        "hints": [
          "Subtract A’s tissue saturation from its lung saturation."
        ],
        "correct": "96 − 48 = 48 percentage points. B falls by 99 − 65 = 34 percentage points. With equal capacity and flow, A releases more oxygen per equal volume of blood in this model.",
        "retry": "Use A’s 10 kPa lung value and 3 kPa tissue value.",
        "model": "96 − 48 = 48 percentage points.",
        "next": "challenge-altitude"
      },
      "challenge-altitude": {
        "route": "challenge",
        "teaching": "<p>Oxygen capacity is the maximum oxygen a blood sample can carry. A change in saturation can be considered alongside that capacity.</p>",
        "title": "Change lung conditions",
        "intro": "<p>Two haemoglobin samples, A and B, are equilibrated at each stated oxygen partial pressure. Results are simulated. Each blood sample has the same haemoglobin concentration and oxygen-carrying capacity. Assume each reaches the listed equilibrium saturation, ignore dissolved oxygen and hold blood flow constant. A and B are compared at the same lung and tissue partial pressures.</p><div class=\"haemo-table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Simulated haemoglobin saturation data\"><table class=\"haemo-table\"><caption>Haemoglobin saturation at each oxygen partial pressure</caption><thead><tr><th scope=\"col\">Oxygen partial pressure / kPa</th><th scope=\"col\">A / %</th><th scope=\"col\">B / %</th></tr></thead><tbody><tr><th scope=\"row\">10 (lung, condition 1)</th><td>96</td><td>99</td></tr><tr><th scope=\"row\">5 (lung, condition 2)</th><td>72</td><td>86</td></tr><tr><th scope=\"row\">4 (lung, condition 3)</th><td>60</td><td>80</td></tr><tr><th scope=\"row\">3 (tissue, all conditions)</th><td>48</td><td>65</td></tr></tbody></table></div>",
        "prompt": "In condition 2, which sample releases more oxygen per equal volume of blood between the lungs and tissue?",
        "kind": "choice",
        "choices": [
          [
            "a",
            "A"
          ],
          [
            "b",
            "B"
          ],
          [
            "same",
            "They release the same amount"
          ]
        ],
        "answer": "a",
        "hints": [
          "Calculate the fall in saturation for each sample using 5 kPa in the lungs and 3 kPa in the tissue."
        ],
        "correct": "A falls 72 − 48 = 24 percentage points; B falls 86 − 65 = 21. B loads more, but its higher tissue saturation means it retains more oxygen in this comparison.",
        "retry": "Compare the lung-to-tissue falls, not the lung saturations alone.",
        "model": "A falls by 24 points and B by 21 points; equal capacity makes A’s release greater per equal volume of blood.",
        "next": "challenge-low-oxygen"
      },
      "challenge-low-oxygen": {
        "route": "challenge",
        "teaching": "<p>Oxygen partial pressure in the lungs and tissues can vary. Interpret each condition using the values stated for it.</p>",
        "title": "Lower lung oxygen further",
        "intro": "<p>Two haemoglobin samples, A and B, are equilibrated at each stated oxygen partial pressure. Results are simulated. Each blood sample has the same haemoglobin concentration and oxygen-carrying capacity. Assume each reaches the listed equilibrium saturation, ignore dissolved oxygen and hold blood flow constant. A and B are compared at the same lung and tissue partial pressures.</p><div class=\"haemo-table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Simulated haemoglobin saturation data\"><table class=\"haemo-table\"><caption>Haemoglobin saturation at each oxygen partial pressure</caption><thead><tr><th scope=\"col\">Oxygen partial pressure / kPa</th><th scope=\"col\">A / %</th><th scope=\"col\">B / %</th></tr></thead><tbody><tr><th scope=\"row\">10 (lung, condition 1)</th><td>96</td><td>99</td></tr><tr><th scope=\"row\">5 (lung, condition 2)</th><td>72</td><td>86</td></tr><tr><th scope=\"row\">4 (lung, condition 3)</th><td>60</td><td>80</td></tr><tr><th scope=\"row\">3 (tissue, all conditions)</th><td>48</td><td>65</td></tr></tbody></table></div>",
        "prompt": "In condition 3, the lung partial pressure falls to 4 kPa while tissue partial pressure remains at 3 kPa. Which sample releases more oxygen per equal volume of blood?",
        "kind": "choice",
        "choices": [
          [
            "a",
            "A"
          ],
          [
            "b",
            "B"
          ],
          [
            "same",
            "They release the same amount"
          ]
        ],
        "answer": "b",
        "hints": [
          "For each sample, subtract the tissue saturation at 3 kPa from the lung saturation at 4 kPa."
        ],
        "correct": "A falls 60 − 48 = 12 percentage points; B falls 80 − 65 = 15. B now releases more per equal blood volume because its greater loading more than offsets its higher tissue saturation.",
        "retry": "Calculate both lung-to-tissue saturation falls before comparing them.",
        "model": "A falls by 12 points and B by 15 points. Under the equal-capacity assumption, B releases more per equal blood volume in this condition.",
        "next": "challenge-evaluate"
      },
      "challenge-evaluate": {
        "route": "challenge",
        "teaching": "<p>A model’s conclusions apply to the conditions given. Check whether the evidence covers every situation in a broad claim.</p>",
        "title": "Evaluate the claim",
        "intro": "<p>Two haemoglobin samples, A and B, are equilibrated at each stated oxygen partial pressure. Results are simulated. Each blood sample has the same haemoglobin concentration and oxygen-carrying capacity. Assume each reaches the listed equilibrium saturation, ignore dissolved oxygen and hold blood flow constant. A and B are compared at the same lung and tissue partial pressures.</p><div class=\"haemo-table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Simulated haemoglobin saturation data\"><table class=\"haemo-table\"><caption>Haemoglobin saturation at each oxygen partial pressure</caption><thead><tr><th scope=\"col\">Oxygen partial pressure / kPa</th><th scope=\"col\">A / %</th><th scope=\"col\">B / %</th></tr></thead><tbody><tr><th scope=\"row\">10 (lung, condition 1)</th><td>96</td><td>99</td></tr><tr><th scope=\"row\">5 (lung, condition 2)</th><td>72</td><td>86</td></tr><tr><th scope=\"row\">4 (lung, condition 3)</th><td>60</td><td>80</td></tr><tr><th scope=\"row\">3 (tissue, all conditions)</th><td>48</td><td>65</td></tr></tbody></table></div>",
        "prompt": "A student claims that B always supplies more oxygen to tissues because it has higher affinity. Evaluate the claim using all three conditions and explain what else is needed to compare oxygen delivery per minute.",
        "kind": "written",
        "hints": [
          "Compare all three lung-to-tissue differences. What determines oxygen per unit blood, and how much blood arrives each minute?"
        ],
        "criteria": "Compare all three saturation differences, explain the loading–unloading trade-off and identify capacity and flow assumptions.",
        "model": "B loads more at each stated lung pressure but also remains more saturated at the tissue pressure. A falls by 48 versus B’s 34 points in condition 1 and by 24 versus 21 in condition 2; in condition 3, A falls by 12 versus B’s 15 points. Under the equal-capacity assumption A releases more per equal blood volume in the first two comparisons, while B releases more in the third. Delivery per minute also depends on blood flow and oxygen capacity, including haemoglobin concentration; the results do not establish what happens under other pressures or conditions.",
        "next": null
      }
    },
    "ids": [
      "challenge-affinity",
      "challenge-unload",
      "challenge-altitude",
      "challenge-low-oxygen",
      "challenge-evaluate"
    ],
    "previousTask": {
      "challenge-unload": "challenge-affinity",
      "challenge-altitude": "challenge-unload",
      "challenge-low-oxygen": "challenge-altitude",
      "challenge-evaluate": "challenge-low-oxygen"
    }
  }
};
