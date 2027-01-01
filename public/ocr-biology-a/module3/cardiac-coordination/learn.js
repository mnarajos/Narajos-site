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
    "The P wave represents atrial depolarisation, the QRS complex ventricular depolarisation and the T wave ventricular repolarisation.",
    "At the same ECG time scale, wider QRS spacing can indicate bradycardia; closer spacing can indicate tachycardia. An early beat can be ectopic; irregular intervals and absent distinct P waves can suggest atrial fibrillation."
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
    },
    {
      "title": "A slower rate",
      "text": [
        "Bradycardia is a slower than normal heart rate. On traces recorded over the same duration, QRS complexes are farther apart."
      ],
      "question": {
        "ask": "Each trace shows 3 seconds from an adult at rest. A typical resting rate is 60–100 beats per minute. Which term describes the observed heart rate?",
        "hint": "Compare the observed trace with the reference over the same duration.",
        "why": "Bradycardia describes a slower heart rate.",
        "options": [
          {
            "text": "Bradycardia",
            "right": true
          },
          {
            "text": "Tachycardia",
            "why": "Tachycardia describes a faster heart rate."
          },
          {
            "text": "Ectopic heartbeat",
            "why": "An ectopic heartbeat is an extra or early beat arising outside the sinoatrial node."
          },
          {
            "text": "Atrial fibrillation",
            "why": "Atrial fibrillation involves uncoordinated atrial activity."
          }
        ]
      },
      "drawing": {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 184\" role=\"img\" aria-labelledby=\"bradycardia-title bradycardia-desc\"><title id=\"bradycardia-title\">Illustrative ECG comparison</title><desc id=\"bradycardia-desc\">In the observed trace the QRS peaks are farther apart than in the reference trace. Both traces cover the same duration; the reference is typical at rest.</desc><rect width=\"360\" height=\"184\" fill=\"white\"/><text x=\"20\" y=\"20\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#193029\">Reference (typical resting trace)</text><path d=\"M 20 65 L 38 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 108 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 178 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 248 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 340 65\" fill=\"none\" stroke=\"#205c4e\" stroke-width=\"2\"/><text x=\"20\" y=\"97\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#193029\">Observed</text><path d=\"M 20 140 L 68 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 218 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 340 140\" fill=\"none\" stroke=\"#205c4e\" stroke-width=\"2\"/><text x=\"180\" y=\"178\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#193029\">Same duration in each trace →</text></svg>",
        "caption": "Illustrative traces each covering 3 seconds; not clinical recordings."
      }
    },
    {
      "title": "A faster rate",
      "text": [
        "Tachycardia is a faster than normal heart rate. On traces recorded over the same duration, QRS complexes are closer together."
      ],
      "question": {
        "ask": "Each trace shows 3 seconds from an adult at rest. A typical resting rate is 60–100 beats per minute. Which term describes the observed heart rate?",
        "hint": "Compare the observed trace with the reference over the same duration.",
        "why": "Tachycardia describes a faster heart rate.",
        "options": [
          {
            "text": "Tachycardia",
            "right": true
          },
          {
            "text": "Bradycardia",
            "why": "Bradycardia describes a slower heart rate."
          },
          {
            "text": "Ectopic heartbeat",
            "why": "An ectopic heartbeat is an extra or early beat arising outside the sinoatrial node."
          },
          {
            "text": "Atrial fibrillation",
            "why": "Atrial fibrillation involves uncoordinated atrial activity."
          }
        ]
      },
      "drawing": {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 184\" role=\"img\" aria-labelledby=\"tachycardia-title tachycardia-desc\"><title id=\"tachycardia-title\">Illustrative ECG comparison</title><desc id=\"tachycardia-desc\">In the observed trace the QRS peaks are closer together than in the reference trace. Both traces cover the same duration; the reference is typical at rest.</desc><rect width=\"360\" height=\"184\" fill=\"white\"/><text x=\"20\" y=\"20\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#193029\">Reference (typical resting trace)</text><path d=\"M 20 65 L 38 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 108 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 178 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 248 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 340 65\" fill=\"none\" stroke=\"#205c4e\" stroke-width=\"2\"/><text x=\"20\" y=\"97\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#193029\">Observed</text><path d=\"M 20 140 L 23 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 73 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 123 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 173 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 223 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 273 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 340 140\" fill=\"none\" stroke=\"#205c4e\" stroke-width=\"2\"/><text x=\"180\" y=\"178\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#193029\">Same duration in each trace →</text></svg>",
        "caption": "Illustrative traces each covering 3 seconds; not clinical recordings."
      }
    },
    {
      "title": "An early beat",
      "text": [
        "An ectopic heartbeat starts outside the sinoatrial node and may appear earlier than expected in a regular pattern."
      ],
      "question": {
        "ask": "Which term could describe the unexpected beat in the observed trace?",
        "hint": "Compare the observed trace with the reference over the same duration.",
        "why": "An ectopic heartbeat can occur earlier than expected.",
        "options": [
          {
            "text": "Ectopic heartbeat",
            "right": true
          },
          {
            "text": "Bradycardia",
            "why": "Bradycardia describes a slower heart rate."
          },
          {
            "text": "Tachycardia",
            "why": "Tachycardia describes a faster heart rate."
          },
          {
            "text": "Atrial fibrillation",
            "why": "Atrial fibrillation involves uncoordinated atrial activity."
          }
        ]
      },
      "drawing": {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 184\" role=\"img\" aria-labelledby=\"ectopic-title ectopic-desc\"><title id=\"ectopic-title\">Illustrative ECG comparison</title><desc id=\"ectopic-desc\">In the observed trace one QRS complex appears earlier than expected from the preceding regular pattern. Both traces cover the same duration; the reference is typical at rest.</desc><rect width=\"360\" height=\"184\" fill=\"white\"/><text x=\"20\" y=\"20\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#193029\">Reference (typical resting trace)</text><path d=\"M 20 65 L 38 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 108 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 178 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 248 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 340 65\" fill=\"none\" stroke=\"#205c4e\" stroke-width=\"2\"/><text x=\"20\" y=\"97\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#193029\">Observed</text><path d=\"M 20 140 L 38 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 108 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 153 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 223 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 293 140 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 340 140\" fill=\"none\" stroke=\"#205c4e\" stroke-width=\"2\"/><text x=\"180\" y=\"178\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#193029\">Same duration in each trace →</text></svg>",
        "caption": "Illustrative traces covering the same duration; not clinical recordings."
      }
    },
    {
      "title": "Atrial fibrillation",
      "text": [
        "Fibrillation is rapid, uncoordinated electrical activity. In atrial fibrillation, distinct P waves may be absent and the QRS intervals can be irregular."
      ],
      "question": {
        "ask": "Which condition could the observed trace suggest?",
        "hint": "Compare the observed trace with the reference over the same duration.",
        "why": "Absent distinct P waves with irregular QRS intervals can suggest atrial fibrillation.",
        "options": [
          {
            "text": "Atrial fibrillation",
            "right": true
          },
          {
            "text": "Bradycardia",
            "why": "Bradycardia describes a slower heart rate."
          },
          {
            "text": "Tachycardia",
            "why": "Tachycardia describes a faster heart rate."
          },
          {
            "text": "One ectopic heartbeat",
            "why": "A single ectopic beat can interrupt an otherwise regular pattern."
          }
        ]
      },
      "drawing": {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 184\" role=\"img\" aria-labelledby=\"atrial_fibrillation-title atrial_fibrillation-desc\"><title id=\"atrial_fibrillation-title\">Illustrative ECG comparison</title><desc id=\"atrial_fibrillation-desc\">In the observed trace there are no distinct P waves and the QRS intervals are irregular. Both traces cover the same duration; the reference is typical at rest.</desc><rect width=\"360\" height=\"184\" fill=\"white\"/><text x=\"20\" y=\"20\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#193029\">Reference (typical resting trace)</text><path d=\"M 20 65 L 38 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 108 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 178 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 248 65 q 4 -14 8 0 l 3 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 340 65\" fill=\"none\" stroke=\"#205c4e\" stroke-width=\"2\"/><text x=\"20\" y=\"97\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#193029\">Observed</text><path d=\"M 20 140 L 38 140 l 11 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 98 140 l 11 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 188 140 l 11 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 253 140 l 11 0 l 4 0 l 3 4 l 4 -25 l 4 29 l 3 -8 l 3 0 q 5 -14 10 0 L 340 140\" fill=\"none\" stroke=\"#205c4e\" stroke-width=\"2\"/><text x=\"180\" y=\"178\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#193029\">Same duration in each trace →</text></svg>",
        "caption": "Illustrative traces covering the same duration; not clinical recordings."
      }
    }
  ]
};
