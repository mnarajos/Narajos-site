/* Unpublished OCR cardiac-coordination Learn draft. */
window.OcrLearn = {
  "big": {
    "ask": "How is a heartbeat coordinated, and what does an ECG show?",
    "model": "The SAN starts a wave of excitation. The AVN delays it, then the wave travels through the ventricles. An ECG records electrical activity associated with the heartbeat."
  },
  "takeHome": [
    "Cardiac muscle is myogenic: its contraction starts without nervous stimulation.",
    "The SAN starts excitation; the AVN delays it before it reaches the ventricles.",
    "The wave travels through the bundle of His and Purkyne tissue, so the ventricles contract from the apex upwards.",
    "The P wave represents atrial depolarisation, the QRS complex ventricular depolarisation and the T wave ventricular repolarisation."
  ],
  "sections": [
    {
      "title": "Myogenic heart muscle",
      "text": [
        "Cardiac muscle is <b>myogenic</b>: it contracts without needing nervous stimulation."
      ],
      "question": {
        "ask": "What does myogenic mean?",
        "hint": "Think about where the activity starts.",
        "why": "The heartbeat starts in the heart muscle itself.",
        "options": [
          {
            "text": "The muscle initiates contraction without a nerve impulse.",
            "right": true
          },
          {
            "text": "The muscle needs an impulse from a nerve for every beat.",
            "why": "Myogenic muscle can initiate contraction without a nerve impulse."
          },
          {
            "text": "The muscle can never change its rate.",
            "why": "Nerves and hormones can alter heart rate."
          },
          {
            "text": "The muscle controls the direction of blood flow.",
            "why": "Valves help keep blood flowing in one direction."
          }
        ]
      }
    },
    {
      "title": "Sinoatrial node",
      "text": [
        "The <b>sinoatrial node (SAN)</b> in the right atrium sends a wave of excitation across the atria. The atria contract."
      ],
      "question": {
        "ask": "Which structure normally starts the wave of excitation?",
        "hint": "It acts as the natural pacemaker.",
        "why": "The SAN starts the wave of excitation.",
        "options": [
          {
            "text": "The sinoatrial node",
            "right": true
          },
          {
            "text": "The atrioventricular node",
            "why": "The AVN delays excitation on its way to the ventricles."
          },
          {
            "text": "The aortic valve",
            "why": "The aortic valve responds to pressure differences."
          },
          {
            "text": "The Purkyne tissue",
            "why": "Purkyne tissue conducts excitation through the ventricular walls."
          }
        ]
      },
      "figure": "The heartbeat starts in the SAN"
    },
    {
      "title": "Atrioventricular node",
      "text": [
        "Non-conducting tissue stops the wave passing directly from the atria to the ventricles. The <b>atrioventricular node (AVN)</b> delays the wave."
      ],
      "question": {
        "ask": "Why is the delay at the AVN useful?",
        "hint": "What happens to the ventricles before they contract?",
        "why": "The delay separates atrial and ventricular contraction.",
        "options": [
          {
            "text": "It allows the atria to finish contracting so the ventricles fill.",
            "right": true
          },
          {
            "text": "It makes the ventricles contract before the atria.",
            "why": "The atria contract before the ventricles."
          },
          {
            "text": "It stops the wave reaching the ventricles.",
            "why": "The wave continues to the ventricles after the delay."
          },
          {
            "text": "It makes the valves contract.",
            "why": "Valves open and close because of pressure differences."
          }
        ]
      },
      "figure": "The AVN delays the signal"
    },
    {
      "title": "Ventricular contraction",
      "text": [
        "The wave passes down the <b>bundle of His</b> and through <b>Purkyne tissue</b> in the ventricle walls. The ventricles contract from the apex upwards."
      ],
      "question": {
        "ask": "Why does contraction from the apex upwards help pump blood?",
        "hint": "The aorta and pulmonary artery leave near the top of the heart.",
        "why": "The direction of contraction helps move blood towards the arteries.",
        "options": [
          {
            "text": "It pushes blood towards the arteries leaving the heart.",
            "right": true
          },
          {
            "text": "It pushes blood back into the atria.",
            "why": "Valves help prevent backflow into the atria."
          },
          {
            "text": "It prevents excitation reaching the ventricles.",
            "why": "Excitation spreads through the ventricular walls."
          },
          {
            "text": "It means the atria contract after the ventricles.",
            "why": "The atria contract first."
          }
        ]
      },
      "figure": "Ventricles contract from the apex upwards"
    },
    {
      "title": "ECG: P and QRS",
      "text": [
        "An <b>electrocardiogram (ECG)</b> records electrical activity associated with the heart. The P wave represents atrial depolarisation. The QRS complex represents ventricular depolarisation."
      ],
      "question": {
        "ask": "What does the QRS complex represent?",
        "hint": "Think about which chambers it is associated with.",
        "why": "The QRS complex represents ventricular depolarisation.",
        "options": [
          {
            "text": "Ventricular depolarisation",
            "right": true
          },
          {
            "text": "Atrial depolarisation",
            "why": "The P wave represents atrial depolarisation."
          },
          {
            "text": "Ventricular repolarisation",
            "why": "The T wave represents ventricular repolarisation."
          },
          {
            "text": "Closure of a heart valve",
            "why": "An ECG records electrical activity, rather than valve movement."
          }
        ]
      },
      "drawing": {
        "svg": "<svg viewBox=\"0 0 420 165\" role=\"img\" aria-labelledby=\"ecg-title ecg-desc\" xmlns=\"http://www.w3.org/2000/svg\"><title id=\"ecg-title\">Simplified ECG trace</title><desc id=\"ecg-desc\">A small P wave is followed by a sharp QRS complex and then a broader T wave.</desc><rect width=\"420\" height=\"165\" fill=\"white\"/><path d=\"M38 15V120H400\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><path d=\"M40 100H70 Q80 100 86 86 Q92 76 98 86 Q104 100 112 100 H158 L167 105 L177 40 L187 116 L196 100 H250 Q265 100 278 76 Q290 62 302 78 Q314 100 328 100 H395\" fill=\"none\" stroke=\"#17675d\" stroke-width=\"3\"/><g fill=\"#24323e\" font-family=\"system-ui, sans-serif\" font-size=\"18\"><text x=\"84\" y=\"69\">P</text><text x=\"158\" y=\"29\">QRS</text><text x=\"281\" y=\"58\">T</text><text x=\"355\" y=\"148\">Time</text><text x=\"10\" y=\"16\">ECG</text></g></svg>",
        "caption": "A simplified ECG trace. P, QRS and T show electrical activity during one heartbeat."
      }
    },
    {
      "title": "ECG: T wave",
      "text": [
        "The T wave represents <b>ventricular repolarisation</b>. Electrical activity and the resulting contraction or relaxation are related events."
      ],
      "question": {
        "ask": "Which part of an ECG represents ventricular repolarisation?",
        "hint": "Look for the wave after the QRS complex.",
        "why": "The T wave represents ventricular repolarisation.",
        "options": [
          {
            "text": "The T wave",
            "right": true
          },
          {
            "text": "The P wave",
            "why": "The P wave represents atrial depolarisation."
          },
          {
            "text": "The QRS complex",
            "why": "The QRS complex represents ventricular depolarisation."
          },
          {
            "text": "A valve",
            "why": "A valve is a structure, not part of an ECG trace."
          }
        ]
      }
    }
  ]
};
