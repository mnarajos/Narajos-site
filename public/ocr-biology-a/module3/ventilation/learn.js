/* OCR Biology A: ventilation Learn question cards. */
window.OcrLearn = {
  "big": {
    "ask": "How can muscles outside the lungs make air flow into them?",
    "model": "Contraction of the diaphragm and external intercostal muscles increases thoracic volume. Pressure in the lungs falls below atmospheric pressure, so air flows in."
  },
  "takeHome": [
    "Inspiration: external intercostals and diaphragm contract; thoracic volume rises and lung pressure falls below atmospheric pressure.",
    "Resting expiration is mainly passive: muscles relax, the lungs recoil and air flows out. Internal intercostals contract in forced expiration.",
    "A spirometer trace shows volume against time. Tidal volume is the volume moved in one normal breath; vital capacity is the maximum exhaled after maximal inspiration.",
    "Pulmonary ventilation rate:<br><strong>Pulmonary ventilation rate = tidal volume × breathing rate</strong><br>Oxygen uptake can be estimated from volume change per unit time in a suitable closed spirometer."
  ],
  "sections": [
    {
      "title": "Why ventilate?",
      "text": [
        "<b>Ventilation</b> moves air into and out of the lungs. It replaces alveolar air and helps maintain the concentration gradients for gas exchange.",
        "Air moves from a region of higher pressure to a region of lower pressure. Breathing muscles change the volume of the thorax, which changes lung pressure."
      ],
      "question": {
        "ask": "Why does air flow into the lungs?",
        "hint": "Compare the pressure in the lungs with atmospheric pressure.",
        "why": "Air flows down a pressure difference.",
        "options": [
          {
            "text": "Lung pressure falls below atmospheric pressure.",
            "right": true
          },
          {
            "text": "Lung pressure rises above atmospheric pressure.",
            "why": "This pressure difference would move air out."
          },
          {
            "text": "The lungs pull air in using muscles in their walls.",
            "why": "Breathing muscles change thoracic volume; lungs do not pull air in using wall muscles."
          },
          {
            "text": "Oxygen diffuses into the trachea from blood.",
            "why": "Ventilation is bulk airflow, not diffusion of oxygen from blood."
          }
        ]
      }
    },
    {
      "title": "Breathing in",
      "figure": "Inspiration",
      "text": [
        "During <b>inspiration</b>, the external intercostal muscles contract and the internal intercostal muscles relax. The ribcage moves up and out.",
        "The diaphragm contracts and flattens. Thoracic volume increases, so pressure in the lungs falls below atmospheric pressure and air flows in."
      ],
      "question": {
        "ask": "What does the diaphragm do during inspiration?",
        "hint": "Which action increases the volume of the thorax?",
        "why": "The diaphragm contracts and flattens.",
        "options": [
          {
            "text": "Contracts and flattens",
            "right": true
          },
          {
            "text": "Relaxes and domes upwards",
            "why": "This occurs during resting expiration."
          },
          {
            "text": "Contracts and domes upwards",
            "why": "Contraction flattens the diaphragm."
          },
          {
            "text": "Remains still throughout a breath",
            "why": "The diaphragm changes shape during breathing."
          }
        ]
      }
    },
    {
      "title": "Breathing out",
      "figure": "Expiration at rest",
      "text": [
        "At rest, expiration is mainly passive. The diaphragm and external intercostal muscles relax, and the lungs recoil elastically.",
        "Thoracic volume falls and lung pressure rises above atmospheric pressure, so air flows out."
      ],
      "question": {
        "ask": "Why is resting expiration mainly passive?",
        "hint": "Consider the breathing muscles and elastic recoil.",
        "why": "Relaxation and elastic recoil reduce thoracic volume.",
        "options": [
          {
            "text": "Breathing muscles relax and the lungs recoil.",
            "right": true
          },
          {
            "text": "Internal intercostals contract during every resting breath.",
            "why": "Their contraction is involved in forced expiration."
          },
          {
            "text": "The diaphragm contracts to push air out.",
            "why": "The diaphragm relaxes during resting expiration."
          },
          {
            "text": "The lungs pump using muscles in their walls.",
            "why": "Elastic recoil and changes in the thorax drive resting expiration."
          }
        ]
      }
    },
    {
      "title": "Forced expiration",
      "text": [
        "During forced expiration, internal intercostal muscles contract and move the ribcage down and in. Abdominal muscles can also help force air out."
      ],
      "question": {
        "ask": "Which muscles contract during forced expiration?",
        "hint": "Resting expiration and forced expiration differ.",
        "why": "Internal intercostal and abdominal muscles can contract during forced expiration.",
        "options": [
          {
            "text": "Internal intercostal muscles",
            "right": true
          },
          {
            "text": "External intercostal muscles only",
            "why": "These help raise the ribcage during inspiration."
          },
          {
            "text": "The diaphragm only",
            "why": "The diaphragm contracts and flattens during inspiration."
          },
          {
            "text": "No muscles can contract",
            "why": "Forced expiration uses active muscle contraction."
          }
        ]
      }
    },
    {
      "title": "Tidal volume and breathing rate",
      "figure": "Reading a spirometer trace",
      "text": [
        "A <b>spirometer</b> can record changes in air volume against time. Tidal volume is the volume of air moved in or out during one normal breath.",
        "Find tidal volume from the vertical change for one breath. Count complete breaths over a known time to calculate breathing rate."
      ],
      "question": {
        "ask": "A trace rises from 2.4 to 3.0 dm³ during one normal breath. What is the tidal volume?",
        "hint": "Subtract the lower reading from the higher.",
        "why": "3.0 − 2.4 = 0.6 dm³.",
        "options": [
          {
            "text": "0.6 dm³",
            "right": true
          },
          {
            "text": "2.4 dm³",
            "why": "This is the lower reading, not the change."
          },
          {
            "text": "3.0 dm³",
            "why": "This is the higher reading, not the change."
          },
          {
            "text": "5.4 dm³",
            "why": "The two readings must be subtracted, not added."
          }
        ]
      }
    },
    {
      "title": "Ventilation rate",
      "figure": "Pulmonary ventilation rate",
      "text": [
        "<b>Pulmonary ventilation rate</b> is the volume of air moved per minute.",
        "<br><strong>Pulmonary ventilation rate = tidal volume × breathing rate</strong>",
        "For example, 0.5 dm³ per breath × 12 breaths per minute gives 6 dm³ min⁻¹."
      ],
      "question": {
        "ask": "Tidal volume is 0.4 dm³ and breathing rate is 15 breaths min⁻¹. What is the pulmonary ventilation rate?",
        "hint": "Multiply the volume per breath by breaths per minute.",
        "why": "0.4 × 15 = 6 dm³ min⁻¹.",
        "options": [
          {
            "text": "6 dm³ min⁻¹",
            "right": true
          },
          {
            "text": "0.027 dm³ min⁻¹",
            "why": "This divides instead of multiplying."
          },
          {
            "text": "15.4 dm³ min⁻¹",
            "why": "Adding volume and rate does not give volume per minute."
          },
          {
            "text": "37.5 dm³ min⁻¹",
            "why": "Dividing rate by volume does not calculate ventilation rate."
          }
        ]
      }
    },
    {
      "title": "Vital capacity",
      "text": [
        "<b>Vital capacity</b> is the maximum volume of air that can be breathed out after a maximal inspiration. On a suitable trace, it is the volume change between maximum inspiration and maximum expiration.",
        "A spirometer trace can also show oxygen uptake. In a closed system where carbon dioxide is absorbed, a downward trend in volume can be used to estimate oxygen uptake per unit time."
      ],
      "question": {
        "ask": "What does vital capacity measure?",
        "hint": "Think about the deepest possible breath in and out.",
        "why": "It is the maximum volume exhaled after a maximal inspiration.",
        "options": [
          {
            "text": "Maximum volume exhaled after maximal inspiration",
            "right": true
          },
          {
            "text": "Air left after a maximal expiration",
            "why": "This is residual volume, not vital capacity."
          },
          {
            "text": "Air moved in one normal resting breath",
            "why": "This describes tidal volume."
          },
          {
            "text": "Number of breaths in one minute",
            "why": "This is breathing rate."
          }
        ]
      }
    },
    {
      "title": "Reading vital capacity",
      "drawing": {
        "svg": "<svg viewBox=\"0 0 360 220\" role=\"img\" aria-label=\"Simulated spirometer trace: volume in cubic decimetres against time. Normal breaths vary between 2.5 and 3.0. After maximal inspiration the trace reaches 4.8; after maximal expiration it reaches 1.2.\"><path d=\"M52 15v160h280\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"2\"/><text x=\"5\" y=\"15\" font-size=\"14\">Volume / dm³</text><text x=\"260\" y=\"207\" font-size=\"14\">Time</text><text x=\"20\" y=\"35\" font-size=\"14\">4.8</text><text x=\"20\" y=\"165\" font-size=\"14\">1.2</text><path d=\"M52 100 Q72 80 92 100 T132 100 T172 100 Q194 25 215 25 Q240 25 263 155 Q288 155 320 100\" fill=\"none\" stroke=\"#24715f\" stroke-width=\"3\"/><path d=\"M48 25h8M48 155h8\" stroke=\"#24323e\" stroke-width=\"2\"/></svg>",
        "caption": "A simulated trace includes a maximal inspiration and expiration. Read volume from the vertical axis."
      },
      "text": [
        "The highest and lowest volumes after maximal breathing can be read from a spirometer trace. Their difference is the vital capacity."
      ],
      "question": {
        "ask": "The simulated trace reaches 4.8 dm³ at maximal inspiration and 1.2 dm³ after maximal expiration. What is the vital capacity?",
        "hint": "Subtract the lower volume from the higher volume.",
        "why": "4.8 − 1.2 = 3.6 dm³.",
        "options": [
          {
            "text": "3.6 dm³",
            "right": true
          },
          {
            "text": "4.8 dm³",
            "why": "This is the higher reading, not the change."
          },
          {
            "text": "1.2 dm³",
            "why": "This is the lower reading, not the change."
          },
          {
            "text": "6.0 dm³",
            "why": "Subtract the readings rather than adding them."
          }
        ]
      }
    },
    {
      "title": "Estimating oxygen uptake",
      "text": [
        "In a closed spirometer, carbon dioxide can be absorbed so a fall in recorded gas volume estimates oxygen uptake. Use the overall volume change and the time interval.",
        "<br><strong>Oxygen uptake rate = volume decrease ÷ time</strong>"
      ],
      "question": {
        "ask": "Recorded volume decreases by 0.4 dm³ over 2 minutes. Estimate oxygen uptake per minute.",
        "hint": "Divide the total decrease by the number of minutes.",
        "why": "0.4 ÷ 2 = 0.2 dm³ min⁻¹.",
        "options": [
          {
            "text": "0.2 dm³ min⁻¹",
            "right": true
          },
          {
            "text": "0.8 dm³ min⁻¹",
            "why": "Multiplying by time does not give the rate per minute."
          },
          {
            "text": "2.4 dm³ min⁻¹",
            "why": "Adding volume and time does not give a rate."
          },
          {
            "text": "5 dm³ min⁻¹",
            "why": "Divide volume by time, not time by volume."
          }
        ]
      }
    },
    {
      "title": "Applying the model",
      "text": [
        "Lung disease can affect ventilation and gas exchange. Fibrosis thickens alveolar walls; emphysema reduces surface area and elastic recoil; asthma narrows bronchioles.",
        "A relationship in a dataset is a correlation. It does not by itself establish the cause."
      ],
      "question": {
        "ask": "What effect can emphysema have on gas exchange?",
        "hint": "Consider the walls between alveoli.",
        "why": "Loss of alveolar walls reduces gas-exchange surface area.",
        "options": [
          {
            "text": "Less surface area for gas exchange",
            "right": true
          },
          {
            "text": "A greater surface area from more alveolar walls",
            "why": "Emphysema breaks down alveolar walls."
          },
          {
            "text": "A shorter diffusion distance due to fibrosis",
            "why": "Fibrosis generally thickens the exchange barrier."
          },
          {
            "text": "All gas movement stops immediately",
            "why": "Emphysema reduces efficiency; it does not necessarily stop all gas exchange."
          }
        ]
      }
    }
  ]
};
