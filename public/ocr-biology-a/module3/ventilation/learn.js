/* OCR Biology A: ventilation Learn question cards. */
window.OcrLearn = {
  "big": {
    "ask": "How can muscles outside the lungs make air flow into them?",
    "model": "Contraction of the diaphragm and external intercostal muscles increases thoracic volume. Pressure in the lungs falls below atmospheric pressure, so air flows in."
  },
  "takeHome": [
    "Breathing in: the external intercostal muscles and diaphragm contract. Volume of the thorax increases, so pressure falls and air moves in.",
    "Breathing out at rest is mainly passive. The internal intercostal muscles contract in forced expiration.",
    "On a spirometer trace, tidal volume is the height of one normal breath. Vital capacity is the height from a maximal breath in to a maximal breath out.",
    "<strong>Ventilation rate = tidal volume × breathing rate</strong>",
    "Soda lime absorbs carbon dioxide, so the fall in volume estimates oxygen uptake."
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
        "<b>Ventilation rate</b> is the volume of air moved into the lungs per minute.",
        "<strong>Ventilation rate = tidal volume × breathing rate</strong>",
        "For example, 0.5 dm³ per breath × 12 breaths per minute gives 6 dm³ min⁻¹."
      ],
      "question": {
        "ask": "Tidal volume is 0.4 dm³ and breathing rate is 20 breaths min⁻¹. What is the ventilation rate?",
        "hint": "Multiply the volume of one breath by the number of breaths per minute.",
        "why": "0.4 × 20 = 8 dm³ min⁻¹.",
        "options": [
          {
            "text": "8 dm³ min⁻¹",
            "right": true
          },
          {
            "text": "0.02 dm³ min⁻¹",
            "why": "This divides instead of multiplying."
          },
          {
            "text": "20.4 dm³ min⁻¹",
            "why": "Adding a volume and a rate does not give a volume per minute."
          },
          {
            "text": "50 dm³ min⁻¹",
            "why": "This divides breathing rate by tidal volume."
          }
        ]
      },
      "name": "Ventilation rate"
    },
    {
      "title": "Vital capacity",
      "text": [
        "<b>Vital capacity</b> is the maximum volume of air that can be breathed out after a maximal inspiration. On a suitable trace, it is the volume change between maximum inspiration and maximum expiration."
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
        "svg": "<svg viewBox=\"0 0 340 280\" role=\"img\" aria-label=\"Simulated spirometer trace of volume in cubic decimetres against time in seconds. Three normal breaths rise and fall between 2.5 and 3.0, marked as tidal volume. A maximal breath in reaches 4.8, then a maximal breath out falls to 1.2. An arrow from 4.8 to 1.2 marks vital capacity.\" style=\"display:block;width:100%;height:auto\"><path d=\"M56 230H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"235\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">0</text><path d=\"M56 190H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"195\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">1</text><path d=\"M56 150H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"155\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">2</text><path d=\"M56 110H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"115\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">3</text><path d=\"M56 70H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"75\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">4</text><path d=\"M56 30H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"35\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">5</text><path d=\"M56 230v5\" stroke=\"#24323e\"/><text x=\"56\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">0</text><path d=\"M147 230v5\" stroke=\"#24323e\"/><text x=\"147\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">10</text><path d=\"M238 230v5\" stroke=\"#24323e\"/><text x=\"238\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">20</text><path d=\"M329 230v5\" stroke=\"#24323e\"/><text x=\"329\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">30</text><path d=\"M56 24V230H330\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"1.5\"/><text x=\"193\" y=\"272\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">Time / s</text><text transform=\"translate(18 128) rotate(-90)\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">Volume / dm³</text><path d=\"M198 38.0H318M248 182.0H318\" stroke=\"#8a1f5c\" stroke-dasharray=\"4 4\"/><path d=\"M92 110H122M92 130.0H122\" stroke=\"#24323e\" stroke-dasharray=\"3 3\" stroke-width=\"0\"/><path d=\"M56.0 130.0L57.3 129.7L58.6 129.0L59.9 127.8L61.1 126.2L62.4 124.3L63.7 122.2L65.0 120.0L66.3 117.8L67.6 115.7L68.9 113.8L70.1 112.2L71.4 111.0L72.7 110.3L74.0 110.0L74.0 110.0L75.3 110.3L76.6 111.0L77.9 112.2L79.1 113.8L80.4 115.7L81.7 117.8L83.0 120.0L84.3 122.2L85.6 124.3L86.9 126.2L88.1 127.8L89.4 129.0L90.7 129.7L92.0 130.0L92.0 130.0L93.3 129.7L94.6 129.0L95.9 127.8L97.1 126.2L98.4 124.3L99.7 122.2L101.0 120.0L102.3 117.8L103.6 115.7L104.9 113.8L106.1 112.2L107.4 111.0L108.7 110.3L110.0 110.0L110.0 110.0L111.3 110.3L112.6 111.0L113.9 112.2L115.1 113.8L116.4 115.7L117.7 117.8L119.0 120.0L120.3 122.2L121.6 124.3L122.9 126.2L124.1 127.8L125.4 129.0L126.7 129.7L128.0 130.0L128.0 130.0L129.3 129.7L130.6 129.0L131.9 127.8L133.1 126.2L134.4 124.3L135.7 122.2L137.0 120.0L138.3 117.8L139.6 115.7L140.9 113.8L142.1 112.2L143.4 111.0L144.7 110.3L146.0 110.0L146.0 110.0L147.3 110.3L148.6 111.0L149.9 112.2L151.1 113.8L152.4 115.7L153.7 117.8L155.0 120.0L156.3 122.2L157.6 124.3L158.9 126.2L160.1 127.8L161.4 129.0L162.7 129.7L164.0 130.0L164.0 130.0L166.4 128.8L168.9 125.4L171.3 120.0L173.7 112.7L176.1 104.0L178.6 94.2L181.0 84.0L183.4 73.8L185.9 64.0L188.3 55.3L190.7 48.0L193.1 42.6L195.6 39.2L198.0 38.0L198.0 38.0L201.6 39.8L205.1 45.1L208.7 53.7L212.3 65.1L215.9 78.8L219.4 94.0L223.0 110.0L226.6 126.0L230.1 141.2L233.7 154.9L237.3 166.3L240.9 174.9L244.4 180.2L248.0 182.0L248.0 182.0L250.0 181.1L252.0 178.4L254.0 174.1L256.0 168.4L258.0 161.6L260.0 154.0L262.0 146.0L264.0 138.0L266.0 130.4L268.0 123.6L270.0 117.9L272.0 113.6L274.0 110.9L276.0 110.0L276.0 110.0L277.3 110.3L278.6 111.0L279.9 112.2L281.1 113.8L282.4 115.7L283.7 117.8L285.0 120.0L286.3 122.2L287.6 124.3L288.9 126.2L290.1 127.8L291.4 129.0L292.7 129.7L294.0 130.0L294.0 130.0L295.3 129.7L296.6 129.0\" fill=\"none\" stroke=\"#24715f\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M310 45.0V175.0\" stroke=\"#8a1f5c\" stroke-width=\"2\"/><path d=\"M305 46.0L310 38.0L315 46.0ZM305 174.0L310 182.0L315 174.0Z\" fill=\"#8a1f5c\"/><rect x=\"222\" y=\"52\" width=\"80\" height=\"38\" fill=\"#fff\"/><text x=\"300\" y=\"66\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">vital</text><text x=\"300\" y=\"83\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">capacity</text><text x=\"66\" y=\"96\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">tidal volume</text><path d=\"M110 118V122\" stroke=\"#8a1f5c\" stroke-width=\"2\"/><path d=\"M105 118L110 110.5L115 118ZM105 122L110 129.5L115 122Z\" fill=\"#8a1f5c\"/></svg>",
        "caption": "Simulated data. The small, regular waves are normal breaths. The arrow marks the vital capacity, from the highest point to the lowest."
      },
      "text": [
        "Read the highest volume after a maximal breath in and the lowest volume after a maximal breath out. The difference is the vital capacity."
      ],
      "question": {
        "ask": "A different person’s trace reaches 5.1 dm³ after a maximal breath in and 1.3 dm³ after a maximal breath out. What is their vital capacity?",
        "hint": "Subtract the lower volume from the higher volume.",
        "why": "5.1 − 1.3 = 3.8 dm³.",
        "options": [
          {
            "text": "3.8 dm³",
            "right": true
          },
          {
            "text": "5.1 dm³",
            "why": "This is the higher reading, not the change."
          },
          {
            "text": "1.3 dm³",
            "why": "This is the lower reading, not the change."
          },
          {
            "text": "6.4 dm³",
            "why": "Subtract the readings rather than adding them."
          }
        ]
      }
    },
    {
      "title": "Estimating oxygen uptake",
      "text": [
        "The person breathes in and out of a closed chamber of oxygen. <b>Soda lime</b> absorbs the carbon dioxide they breathe out.",
        "Oxygen is used and the carbon dioxide is removed, so the volume of gas in the chamber falls. This fall estimates oxygen uptake.",
        "<strong>Oxygen uptake rate = volume decrease ÷ time</strong>"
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
      },
      "drawing": {
        "svg": "<svg viewBox=\"0 0 340 280\" role=\"img\" aria-label=\"Simulated spirometer trace of volume in cubic decimetres against time in seconds. Each breath rises and falls by a similar amount, but the peaks slope down from 4.5 to about 3.5 over 35 seconds.\" style=\"display:block;width:100%;height:auto\"><path d=\"M56 230H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"235\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">0</text><path d=\"M56 190H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"195\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">1</text><path d=\"M56 150H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"155\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">2</text><path d=\"M56 110H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"115\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">3</text><path d=\"M56 70H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"75\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">4</text><path d=\"M56 30H330\" stroke=\"#e3e7e6\"/><text x=\"48\" y=\"35\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">5</text><path d=\"M56 230v5\" stroke=\"#24323e\"/><text x=\"56\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">0</text><path d=\"M124 230v5\" stroke=\"#24323e\"/><text x=\"124\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">10</text><path d=\"M192 230v5\" stroke=\"#24323e\"/><text x=\"192\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">20</text><path d=\"M260 230v5\" stroke=\"#24323e\"/><text x=\"260\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">30</text><path d=\"M328 230v5\" stroke=\"#24323e\"/><text x=\"328\" y=\"250\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">40</text><path d=\"M56 24V230H330\" fill=\"none\" stroke=\"#24323e\" stroke-width=\"1.5\"/><text x=\"193\" y=\"272\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">Time / s</text><text transform=\"translate(18 128) rotate(-90)\" text-anchor=\"middle\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">Volume / dm³</text><path d=\"M56.0 70.0L57.2 69.7L58.4 69.0L59.6 67.8L60.9 66.2L62.1 64.3L63.3 62.2L64.5 60.0L65.7 57.8L66.9 55.7L68.1 53.8L69.4 52.2L70.6 51.0L71.8 50.3L73.0 50.0L73.0 50.0L74.2 50.3L75.4 51.3L76.6 52.8L77.9 54.9L79.1 57.4L80.3 60.1L81.5 63.0L82.7 65.9L83.9 68.6L85.1 71.1L86.4 73.2L87.6 74.7L88.8 75.7L90.0 76.0L90.0 76.0L91.2 75.7L92.4 75.0L93.6 73.8L94.9 72.2L96.1 70.3L97.3 68.2L98.5 66.0L99.7 63.8L100.9 61.7L102.1 59.8L103.4 58.2L104.6 57.0L105.8 56.3L107.0 56.0L107.0 56.0L108.2 56.3L109.4 57.3L110.6 58.8L111.9 60.9L113.1 63.4L114.3 66.1L115.5 69.0L116.7 71.9L117.9 74.6L119.1 77.1L120.4 79.2L121.6 80.7L122.8 81.7L124.0 82.0L124.0 82.0L125.2 81.7L126.4 81.0L127.6 79.8L128.9 78.2L130.1 76.3L131.3 74.2L132.5 72.0L133.7 69.8L134.9 67.7L136.1 65.8L137.4 64.2L138.6 63.0L139.8 62.3L141.0 62.0L141.0 62.0L142.2 62.3L143.4 63.3L144.6 64.8L145.9 66.9L147.1 69.4L148.3 72.1L149.5 75.0L150.7 77.9L151.9 80.6L153.1 83.1L154.4 85.2L155.6 86.7L156.8 87.7L158.0 88.0L158.0 88.0L159.2 87.7L160.4 87.0L161.6 85.8L162.9 84.2L164.1 82.3L165.3 80.2L166.5 78.0L167.7 75.8L168.9 73.7L170.1 71.8L171.4 70.2L172.6 69.0L173.8 68.3L175.0 68.0L175.0 68.0L176.2 68.3L177.4 69.3L178.6 70.8L179.9 72.9L181.1 75.4L182.3 78.1L183.5 81.0L184.7 83.9L185.9 86.6L187.1 89.1L188.4 91.2L189.6 92.7L190.8 93.7L192.0 94.0L192.0 94.0L193.2 93.7L194.4 93.0L195.6 91.8L196.9 90.2L198.1 88.3L199.3 86.2L200.5 84.0L201.7 81.8L202.9 79.7L204.1 77.8L205.4 76.2L206.6 75.0L207.8 74.3L209.0 74.0L209.0 74.0L210.2 74.3L211.4 75.3L212.6 76.8L213.9 78.9L215.1 81.4L216.3 84.1L217.5 87.0L218.7 89.9L219.9 92.6L221.1 95.1L222.4 97.2L223.6 98.7L224.8 99.7L226.0 100.0L226.0 100.0L227.2 99.7L228.4 99.0L229.6 97.8L230.9 96.2L232.1 94.3L233.3 92.2L234.5 90.0L235.7 87.8L236.9 85.7L238.1 83.8L239.4 82.2L240.6 81.0L241.8 80.3L243.0 80.0L243.0 80.0L244.2 80.3L245.4 81.3L246.6 82.8L247.9 84.9L249.1 87.4L250.3 90.1L251.5 93.0L252.7 95.9L253.9 98.6L255.1 101.1L256.4 103.2L257.6 104.7L258.8 105.7L260.0 106.0L260.0 106.0L261.2 105.7L262.4 105.0L263.6 103.8L264.9 102.2L266.1 100.3L267.3 98.2L268.5 96.0L269.7 93.8L270.9 91.7L272.1 89.8L273.4 88.2L274.6 87.0L275.8 86.3L277.0 86.0L277.0 86.0L278.2 86.3L279.4 87.3L280.6 88.8L281.9 90.9L283.1 93.4L284.3 96.1L285.5 99.0L286.7 101.9L287.9 104.6L289.1 107.1L290.4 109.2L291.6 110.7L292.8 111.7L294.0 112.0L294.0 112.0L295.2 111.7L296.4 111.0L297.6 109.8L298.9 108.2L300.1 106.3L301.3 104.2L302.5 102.0L303.7 99.8L304.9 97.7L306.1 95.8L307.4 94.2L308.6 93.0L309.8 92.3L311.0 92.0L311.0 92.0L312.2 92.3L313.4 93.3L314.6 94.8L315.9 96.9L317.1 99.4L318.3 102.1L319.5 105.0L320.7 107.9L321.9 110.6L323.1 113.1L324.4 115.2L325.6 116.7L326.8 117.7L328.0 118.0\" fill=\"none\" stroke=\"#24715f\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M73 50.0L311 92.0\" stroke=\"#8a1f5c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><text x=\"318\" y=\"176\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">The peaks slope down</text><text x=\"318\" y=\"193\" text-anchor=\"end\" font-size=\"14\" fill=\"#24323e\" font-family=\"inherit\">as oxygen is used.</text></svg>",
        "caption": "Simulated data. Breaths continue at a similar size, but the total volume of gas falls."
      }
    },
    {
      "title": "Using a spirometer",
      "text": [
        "<b>Safety:</b> the person should be healthy, with no asthma or other breathing problem. Use a disinfected mouthpiece, fresh soda lime and medical-grade oxygen.",
        "<b>Accuracy:</b> the person wears a nose clip and seals their lips around the mouthpiece, so that no air leaks in or out. They breathe normally for a short time before recording starts."
      ],
      "question": {
        "ask": "Why does the person wear a nose clip?",
        "hint": "Think about where else air could enter or leave.",
        "why": "All the air breathed must pass through the spirometer, or the volumes are not accurate.",
        "options": [
          {
            "text": "So that all the air they breathe passes through the spirometer",
            "right": true
          },
          {
            "text": "So that carbon dioxide is absorbed",
            "why": "Soda lime absorbs carbon dioxide."
          },
          {
            "text": "So that their breathing rate stays constant",
            "why": "A nose clip does not control breathing rate."
          },
          {
            "text": "So that the chamber does not run out of oxygen",
            "why": "A nose clip does not change the oxygen supply. It stops leaks."
          }
        ]
      }
    }
  ]
};
