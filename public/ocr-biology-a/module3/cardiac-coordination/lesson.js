/* Full copied AQA cardiac-coordination lesson, under OCR review. */
window.OcrCardiacCopy = {
  "concept": {
    "id": "heartrate",
    "title": "Myogenic stimulation of the heart",
    "spec": "OCR H420 3.1.2(g,h)",
    "needs": [],
    "key": [
      "Cardiac muscle is <b>myogenic</b>: it contracts without needing nervous stimulation.",
      "The <b>sinoatrial node (SAN)</b> in the wall of the right atrium sends out a wave of electrical activity across the atria, so the atria contract.",
      "A layer of non-conducting tissue stops the wave passing straight to the ventricles. The <b>atrioventricular node (AVN)</b> delays it, so the atria finish contracting first.",
      "The wave passes down the <b>bundle of His</b> and through the <b>Purkyne tissue</b> in the ventricle walls, so the ventricles contract from the apex upwards."
    ],
    "gate": "Each step of the conduction pathway has a purpose: the AVN delay and the bottom-up contraction both make pumping efficient.",
    "st": 2,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Cardiac muscle is myogenic: it contracts without nervous stimulation. The sinoatrial node (SAN) in the right atrium wall sends a wave of electrical activity across the atria, which contract. Non-conducting tissue stops it passing straight to the ventricles; the atrioventricular node (AVN) delays it so the atria finish contracting. The wave passes down the bundle of His and the Purkyne tissue, so the ventricles contract from the apex upwards.</p>",
    "tasks": {
      "hr-san": {
        "route": "challenge",
        "title": "The pacemaker",
        "intro": "<p>A heart transplanted into a patient keeps beating, even though its nerves were cut.</p>",
        "prompt": "Why?",
        "kind": "choice",
        "choices": [
          [
            "myo",
            "Cardiac muscle is myogenic: the SAN starts each beat"
          ],
          [
            "brain",
            "The brain sends impulses through the blood"
          ],
          [
            "valves",
            "The valves make it beat"
          ],
          [
            "avn",
            "The AVN is controlled by the spinal cord"
          ]
        ],
        "answer": "myo",
        "hints": [
          "Does cardiac muscle need nerves to contract?"
        ],
        "correct": "Cardiac muscle is myogenic; the SAN generates each wave of excitation.",
        "retry": "Nerves only change the rate.",
        "model": "It is myogenic.",
        "next": "hr-order",
        "teaching": "<ul><li>A signal controlling an organ may originate within it or come from elsewhere in the body.</li><li>Use the outcome of the transplant to consider where the initiating activity arises.</li></ul>"
      },
      "hr-order": {
        "route": "challenge",
        "title": "Order of excitation",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 200\" role=\"img\" aria-labelledby=\"hr-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"hr-fig-t\">Simplified front view of the heart. The SAN is in the wall of the right atrium. A band of non-conducting tissue separates the atria from the ventricles. The AVN sits at the base of the septum between the atria, the bundle of His runs down the septum, and the Purkyne tissue spreads from the apex up the ventricle walls.</title><g transform=\"translate(76 22) scale(0.667) translate(-110 -20)\"><path d=\"M110 40Q110 20 140 20H260Q290 20 290 40V120Q290 200 200 280Q110 200 110 120Z\" fill=\"#f6dcd6\" stroke=\"#c96f63\" stroke-width=\"4\"/><path d=\"M200 22V252\" stroke=\"#c96f63\" stroke-width=\"4\"/><rect x=\"112\" y=\"112\" width=\"176\" height=\"9\" fill=\"#b8b8b8\"/><ellipse cx=\"136\" cy=\"42\" rx=\"10\" ry=\"7\" fill=\"#5b8fd0\"/><ellipse cx=\"194\" cy=\"104\" rx=\"9\" ry=\"6.5\" fill=\"#5b8fd0\"/><path d=\"M194 108L199 124V255\" stroke=\"#5b8fd0\" stroke-width=\"5.5\" fill=\"none\"/><path d=\"M199 255Q160 240 146 196M199 255Q240 240 254 196\" stroke=\"#5b8fd0\" stroke-width=\"3.8\" fill=\"none\"/></g><path d=\"M88 37L72 37\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"68\" y=\"42\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">SAN</text><path d=\"M80 70L72 70\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"68\" y=\"66\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">right</text><text x=\"68\" y=\"82\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">atrium</text><path d=\"M82 123L72 123\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"68\" y=\"119\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">right</text><text x=\"68\" y=\"135\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">ventricle</text><path d=\"M137 76L200 66\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"204\" y=\"71\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">AVN</text><path d=\"M194 86L200 86\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"204\" y=\"91\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">non-conducting</text><text x=\"204\" y=\"107\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">tissue</text><path d=\"M137 130L200 130\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"204\" y=\"135\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">bundle of His</text><path d=\"M171 147L200 160\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"204\" y=\"165\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">Purkyne tissue</text></svg></div><figcaption>The right side of the heart is on the left of the diagram. Not to scale.</figcaption></figure><p>A wave of electrical activity passes through the heart.</p>",
        "prompt": "Which is the correct order?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "SAN → atria → AVN → bundle of His → Purkyne tissue"
          ],
          [
            "w1",
            "AVN → SAN → atria → Purkyne tissue"
          ],
          [
            "w2",
            "SAN → bundle of His → atria → AVN"
          ],
          [
            "w3",
            "Purkyne tissue → bundle of His → AVN → SAN"
          ]
        ],
        "answer": "right",
        "hints": [
          "It starts in the right atrium."
        ],
        "correct": "SAN, across the atria, delayed at the AVN, down the bundle of His and through the Purkyne tissue.",
        "retry": "The AVN comes after the atria.",
        "model": "SAN → atria → AVN → bundle of His → Purkyne tissue.",
        "next": "hr-delay",
        "teaching": "<ul><li>Specialised heart tissue conducts electrical activity between regions.</li><li>The sequence of activity coordinates the contraction of the chambers.</li></ul>"
      },
      "hr-delay": {
        "route": "challenge",
        "title": "Why the delay?",
        "intro": "<p>The AVN delays the wave by about 0.1 s.</p>",
        "prompt": "Explain why this delay is important. (2 marks)",
        "kind": "written",
        "hints": [
          "What must happen before the ventricles contract?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>The atria finish contracting / emptying blood into the ventricles.</li><li>Before the ventricles contract, so the ventricles are full.</li></ul>",
        "model": "The delay lets the atria finish contracting and emptying blood into the ventricles before the ventricles contract, so the ventricles are filled first.",
        "next": "hr-apex",
        "teaching": "<ul><li>Effective pumping depends on the timing of contraction in different chambers.</li><li>Consider the movement of blood between chambers before it leaves the heart.</li></ul>"
      },
      "hr-apex": {
        "route": "challenge",
        "title": "From the apex",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 200\" role=\"img\" aria-labelledby=\"hr-fig-apex-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"hr-fig-apex-t\">Simplified front view of the heart. The SAN is in the wall of the right atrium. A band of non-conducting tissue separates the atria from the ventricles. The AVN sits at the base of the septum between the atria, the bundle of His runs down the septum, and the Purkyne tissue spreads from the apex up the ventricle walls.</title><g transform=\"translate(76 22) scale(0.667) translate(-110 -20)\"><path d=\"M110 40Q110 20 140 20H260Q290 20 290 40V120Q290 200 200 280Q110 200 110 120Z\" fill=\"#f6dcd6\" stroke=\"#c96f63\" stroke-width=\"4\"/><path d=\"M200 22V252\" stroke=\"#c96f63\" stroke-width=\"4\"/><rect x=\"112\" y=\"112\" width=\"176\" height=\"9\" fill=\"#b8b8b8\"/><ellipse cx=\"136\" cy=\"42\" rx=\"10\" ry=\"7\" fill=\"#5b8fd0\"/><ellipse cx=\"194\" cy=\"104\" rx=\"9\" ry=\"6.5\" fill=\"#5b8fd0\"/><path d=\"M194 108L199 124V255\" stroke=\"#5b8fd0\" stroke-width=\"5.5\" fill=\"none\"/><path d=\"M199 255Q160 240 146 196M199 255Q240 240 254 196\" stroke=\"#5b8fd0\" stroke-width=\"3.8\" fill=\"none\"/></g><path d=\"M88 37L72 37\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"68\" y=\"42\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">SAN</text><path d=\"M80 70L72 70\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"68\" y=\"66\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">right</text><text x=\"68\" y=\"82\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">atrium</text><path d=\"M82 123L72 123\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"68\" y=\"119\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">right</text><text x=\"68\" y=\"135\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">ventricle</text><path d=\"M137 76L200 66\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"204\" y=\"71\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">AVN</text><path d=\"M194 86L200 86\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"204\" y=\"91\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">non-conducting</text><text x=\"204\" y=\"107\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">tissue</text><path d=\"M137 130L200 130\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"204\" y=\"135\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">bundle of His</text><path d=\"M171 147L200 160\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"204\" y=\"165\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">Purkyne tissue</text></svg></div><figcaption>The right side of the heart is on the left of the diagram. Not to scale.</figcaption></figure><p>The Purkyne tissue carries the wave to the apex of the ventricles first.</p>",
        "prompt": "Why is it useful that the ventricles contract from the apex upwards?",
        "kind": "choice",
        "choices": [
          [
            "squeeze",
            "Blood is squeezed upwards towards the arteries"
          ],
          [
            "valves",
            "It opens the atrioventricular valves"
          ],
          [
            "atria",
            "It pushes blood back into the atria"
          ],
          [
            "none",
            "It makes no difference"
          ]
        ],
        "answer": "squeeze",
        "hints": [
          "Where do the arteries leave the ventricles?"
        ],
        "correct": "Contracting from the bottom up pushes blood up and out into the aorta and pulmonary artery.",
        "retry": "The arteries leave at the top.",
        "model": "It squeezes blood up into the arteries.",
        "next": "hr-ecg",
        "teaching": "<ul><li>Pressure generated by contraction moves blood through connected vessels.</li><li>Relate the direction of contraction to the direction in which blood must leave the chamber.</li></ul>"
      },
      "hr-ecg": {
        "route": "challenge",
        "title": "Time from AVN to ventricular contraction",
        "intro": "<p>In a simplified investigation, electrical activity reaches the AVN at 0.08 s and the ventricles begin contracting at 0.20 s.</p>",
        "prompt": "How long, in seconds, is the wave between the AVN and the start of ventricular contraction?",
        "kind": "number",
        "answer": 0.12,
        "tolerance": 0.001,
        "unitLabel": "s",
        "hints": [
          "Find the time between the two events."
        ],
        "correct": "0.20 − 0.08 = 0.12 s, including the AVN delay.",
        "retry": "Subtract the two times.",
        "model": "0.12 s.",
        "next": "hr-block",
        "teaching": "<ul><li>Elapsed time is the later time minus the earlier time.</li><li>For example, from 0.5 s to 1.2 s the elapsed time is 0.7 s.</li></ul>"
      },
      "hr-block": {
        "route": "challenge",
        "title": "Heart block",
        "intro": "<p>In complete heart block, the wave from the atria cannot reach the ventricles. The ventricles then beat at their own slower rate.</p>",
        "prompt": "Explain why the ventricles still beat. (2 marks)",
        "kind": "written",
        "hints": [
          "Use the word myogenic."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Cardiac muscle is myogenic, so it can contract without the wave from the SAN.</li><li>The ventricles (or the Purkyne tissue) generate their own impulses at a slower rate.</li></ul>",
        "model": "Cardiac muscle is myogenic, so ventricular tissue can generate its own excitation without the SAN. It does so at a slower rate, so the ventricles still beat, but slowly.",
        "next": "hr-evaluate",
        "teaching": "<ul><li>Distinguish the origin of electrical activity from the route by which it travels.</li><li>Different regions of heart muscle can have different rates of activity.</li></ul>"
      },
      "hr-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A student says: “The non-conducting tissue between the atria and ventricles is useless, because it stops the electrical signal.”</p>",
        "prompt": "Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "What would happen without it?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>It does stop the wave passing directly from atria to ventricles.</li><li>This forces the wave through the AVN, which delays it, so the atria contract first.</li><li>Without it, atria and ventricles would contract together, so the ventricles would not fill properly / blood would not be pumped efficiently.</li></ul>",
        "model": "The tissue does stop the wave passing straight to the ventricles, but that is its purpose. It forces the wave through the AVN, which delays it so the atria contract first and fill the ventricles. Without it, atria and ventricles would contract together and pumping would be inefficient.",
        "next": null,
        "teaching": "<ul><li>A structure can restrict a route while contributing to coordination.</li><li>Consider the sequence and timing of electrical activity between chambers.</li></ul>"
      }
    },
    "ids": [
      "hr-san",
      "hr-order",
      "hr-delay",
      "hr-apex",
      "hr-ecg",
      "hr-block",
      "hr-evaluate"
    ],
    "previousTask": {
      "hr-order": "hr-san",
      "hr-delay": "hr-order",
      "hr-apex": "hr-delay",
      "hr-ecg": "hr-apex",
      "hr-block": "hr-ecg",
      "hr-evaluate": "hr-block"
    }
  }
};
