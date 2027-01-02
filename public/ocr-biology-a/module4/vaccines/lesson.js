window.OcrModule4Lesson={
  "id": "vaccines",
  "slug": "vaccines",
  "title": "Immunity and vaccination programmes",
  "spec": "4.1.1(j,l)",
  "tasks": {
    "learn-vaccine": {
      "route": "learn",
      "title": "How a vaccine works",
      "intro": "<p>A vaccine contains antigens, for example from dead or weakened pathogens.</p><p><strong>Worked example:</strong> a child receives a vaccine containing antigens from the measles virus. B cells with complementary antibodies are selected and form plasma cells and <strong>memory cells</strong>: a primary response. Years later, the child meets the measles virus. Memory cells divide rapidly into plasma cells, so antibodies are made faster and in larger amounts, and the child is unlikely to become ill.</p>",
      "prompt": "Why does the vaccinated child not become ill when they later meet the measles virus?",
      "kind": "choice",
      "choices": [
        [
          "memory",
          "Memory cells produce a rapid secondary response before the virus causes symptoms"
        ],
        [
          "antibodies",
          "Antibodies from the vaccine stay in the blood for life"
        ],
        [
          "dead",
          "The vaccine kills every measles virus in the environment"
        ],
        [
          "passive",
          "The vaccine gives passive immunity"
        ]
      ],
      "answer": "memory",
      "hints": [
        "What was made during the response to the vaccine that lasts?"
      ],
      "correct": "The vaccine causes memory cells to form. On later exposure, they produce a rapid, large secondary response.",
      "retry": "Antibodies made after vaccination are broken down over time; what lasts?",
      "model": "Memory cells give a rapid secondary response.",
      "next": "learn-passive",
      "teaching": "<p>Vaccination exposes the immune system to antigenic material. Consider what persists and what happens when the antigen is encountered again.</p>"
    },
    "learn-passive": {
      "route": "learn",
      "title": "Active or passive?",
      "intro": "<p><strong>Active immunity:</strong> the person makes their own antibodies, after infection or vaccination. Memory cells form, so it can last a long time.</p><p><strong>Passive immunity:</strong> antibodies are given, for example across the placenta, in breast milk or by injection. Protection is immediate but temporary: the antibodies are broken down and no memory cells form.</p>",
      "prompt": "A newborn baby receives antibodies in breast milk. Which statement is correct?",
      "kind": "choice",
      "choices": [
        [
          "passive",
          "This is passive immunity; it is short-lived because no memory cells are made"
        ],
        [
          "active",
          "This is active immunity; it lasts for life"
        ],
        [
          "vaccine",
          "This is the same as being vaccinated"
        ],
        [
          "memory",
          "The baby’s memory cells make these antibodies"
        ]
      ],
      "answer": "passive",
      "hints": [
        "Did the baby make the antibodies?"
      ],
      "correct": "The antibodies were made by the mother, so this is passive immunity. No memory cells form, so protection fades.",
      "retry": "Active immunity needs the person to make their own antibodies.",
      "model": "Passive immunity: short-lived, with no memory cells.",
      "next": "learn-herd",
      "teaching": "<p>Distinguish making an immune response from receiving antibodies. Their consequences for speed and memory differ.</p>"
    },
    "learn-herd": {
      "route": "learn",
      "title": "Your turn: herd immunity",
      "intro": "<p>Some babies are too young to be vaccinated against measles. In a town, 95% of the other people are vaccinated.</p>",
      "prompt": "Explain how vaccinating most people in the town helps protect the unvaccinated babies. (2 marks)",
      "kind": "written",
      "hints": [
        "Think about how the virus spreads from person to person."
      ],
      "criteria": "<p>Mark points:</p><ul><li>Most people are immune, so few people can catch and pass on the virus / transmission is reduced.</li><li>So the unvaccinated babies are less likely to come into contact with an infected person (herd immunity).</li></ul>",
      "model": "Because most people are immune, few people can become infected and spread the virus, so transmission falls. The babies are therefore less likely to meet an infected person: this is herd immunity.",
      "next": "ocr-vaccines-learn-0",
      "teaching": "<p>Transmission requires susceptible hosts. Reducing the number of susceptible people can affect exposure of people who have not been vaccinated.</p>"
    },
    "va-antigen": {
      "route": "challenge",
      "title": "What does the vaccine contain?",
      "intro": "<p>The measles vaccine contains weakened measles virus.</p>",
      "prompt": "What in the vaccine stimulates the immune response?",
      "kind": "choice",
      "choices": [
        [
          "antigen",
          "Antigens on the surface of the weakened virus"
        ],
        [
          "antibody",
          "Antibodies against measles"
        ],
        [
          "memory",
          "Memory cells for measles"
        ],
        [
          "enzyme",
          "Enzymes that destroy measles virus"
        ]
      ],
      "answer": "antigen",
      "hints": [
        "What does the immune system recognise on a pathogen?"
      ],
      "correct": "The vaccine contains measles antigens. They stimulate a primary response and the formation of memory cells.",
      "retry": "The vaccine does not contain cells or antibodies. What on the virus does the immune system recognise?",
      "model": "Antigens on the weakened virus.",
      "next": "va-passive",
      "teaching": "<p>A vaccine stimulates a specific immune response by presenting material the immune system recognises. Distinguish that material from substances that directly kill a pathogen.</p>"
    },
    "va-passive": {
      "route": "challenge",
      "title": "An injection of antibodies",
      "intro": "<p>A person bitten by a venomous snake is given antivenom. Antivenom contains antibodies against the venom, made in another animal.</p>",
      "prompt": "Which type of immunity does antivenom give, and why does it act quickly?",
      "kind": "choice",
      "choices": [
        [
          "passive",
          "Passive: antibodies are given, so no primary response is needed"
        ],
        [
          "active",
          "Active: the person makes their own antibodies quickly"
        ],
        [
          "passivememory",
          "Passive: memory cells in the antivenom respond rapidly"
        ],
        [
          "activeantigen",
          "Active: the venom is an antigen, so it is like a vaccine"
        ]
      ],
      "answer": "passive",
      "hints": [
        "Who made the antibodies?"
      ],
      "correct": "The antibodies are given, not made by the person: passive immunity. They can bind the venom straight away.",
      "retry": "Antivenom contains antibodies made by another animal.",
      "model": "Passive immunity: antibodies are given, so they act without a primary response.",
      "next": "va-temporary",
      "teaching": "<p>Ready-made antibodies can bind their targets without waiting for clonal expansion. Consider who produced the antibodies and how they were transferred.</p>"
    },
    "va-temporary": {
      "route": "challenge",
      "title": "A year later",
      "intro": "<p>The same person is bitten by the same species of snake one year later.</p>",
      "prompt": "Explain why the antivenom given last year does not protect them now. (2 marks)",
      "kind": "written",
      "hints": [
        "Were memory cells made? What happens to the injected antibodies?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>No memory cells were made (the person did not make the antibodies).</li><li>The injected antibodies were broken down / not replaced.</li></ul>",
      "model": "Antivenom gives passive immunity, so no memory cells were made. The injected antibodies were broken down and not replaced, so none remain a year later.",
      "next": "va-flu",
      "teaching": "<p>Transferred antibodies are proteins and are eventually broken down. Receiving them does not itself produce a population of specific memory cells.</p>"
    },
    "va-flu": {
      "route": "challenge",
      "title": "Once or every year?",
      "intro": "<p>One dose schedule of the measles vaccine protects for many years. A new influenza vaccine is offered every year.</p>",
      "prompt": "Suggest why. (3 marks)",
      "kind": "written",
      "hints": [
        "Do the antigens of the two viruses stay the same?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Influenza antigens change (antigenic variability) / new strains have different antigens.</li><li>Memory cells / antibodies from earlier vaccination are not complementary to the new antigens (so a new primary response is needed).</li><li>Measles antigens do not change, so memory cells remain complementary.</li></ul>",
      "model": "Influenza antigens change from year to year, so memory cells and antibodies from last year’s vaccine are not complementary to the new antigens. Measles antigens do not change, so memory cells from the vaccine stay complementary.",
      "next": "va-herdcalc",
      "teaching": "<p>Antigen recognition depends on complementarity. A change in pathogen surface antigens can affect recognition by existing antibodies.</p>"
    },
    "va-herdcalc": {
      "route": "challenge",
      "title": "Calculate the fall",
      "intro": "<p>The table shows measles cases in one country at two levels of vaccination coverage. The results are simulated.</p><div class=\"immunity-table-scroll\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated measles cases in one country\"><table class=\"immunity-table\"><caption>Simulated measles cases in one country</caption><thead><tr><th scope=\"col\">Vaccination coverage</th><th scope=\"col\">Measles cases per year</th></tr></thead><tbody><tr><th scope=\"row\">60%</th><td>12 000</td></tr><tr><th scope=\"row\">95%</th><td>300</td></tr></tbody></table></div>",
      "prompt": "Calculate the percentage decrease in measles cases.",
      "unitLabel": "%",
      "kind": "number",
      "answer": 97.5,
      "tolerance": 0.05,
      "hints": [
        "Compare the fall with the starting number."
      ],
      "correct": "⟦12 000 − 300|12 000⟧ × 100% = 97.5%.",
      "retry": "Find the decrease, divide by the original number of cases, then multiply by 100.",
      "model": "97.5%.",
      "next": "va-herd",
      "teaching": "<p>Express the change relative to the starting number. Keep the percentage change separate from a percentage-point difference.</p>"
    },
    "va-herd": {
      "route": "challenge",
      "title": "Protecting the unvaccinated",
      "intro": "<div class=\"immunity-table-scroll\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated measles cases in one country\"><table class=\"immunity-table\"><caption>Simulated measles cases in one country</caption><thead><tr><th scope=\"col\">Vaccination coverage</th><th scope=\"col\">Measles cases per year</th></tr></thead><tbody><tr><th scope=\"row\">60%</th><td>12 000</td></tr><tr><th scope=\"row\">95%</th><td>300</td></tr></tbody></table></div><p>Babies are too young to receive the measles vaccine. At 95% coverage, far fewer babies catch measles.</p>",
      "prompt": "Explain why. (2 marks)",
      "kind": "written",
      "hints": [
        "What happens to the spread of measles when most people are immune?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Most people are immune, so fewer people are infected / carry the virus.</li><li>So transmission falls and babies are less likely to come into contact with the virus (herd immunity).</li></ul>",
      "model": "With 95% coverage most people are immune, so fewer people are infected and pass the virus on. Babies are therefore less likely to meet the virus: herd immunity.",
      "next": "va-evaluate",
      "teaching": "<p>Indirect protection depends on reducing transmission. Link the number of susceptible hosts to the likelihood of continuing a chain of infection.</p>"
    },
    "va-evaluate": {
      "route": "challenge",
      "title": "Evaluate the proposal",
      "intro": "<div class=\"immunity-table-scroll\" role=\"region\" tabindex=\"0\" aria-label=\"Simulated measles cases in one country\"><table class=\"immunity-table\"><caption>Simulated measles cases in one country</caption><thead><tr><th scope=\"col\">Vaccination coverage</th><th scope=\"col\">Measles cases per year</th></tr></thead><tbody><tr><th scope=\"row\">60%</th><td>12 000</td></tr><tr><th scope=\"row\">95%</th><td>300</td></tr></tbody></table></div><p>A student argues: “Measles vaccination should be compulsory, because raising coverage to 95% cut cases by 97.5%.”</p>",
      "prompt": "Evaluate this argument. (4 marks)",
      "kind": "written",
      "hints": [
        "What do the data support? What else could explain them? What ethical issues does compulsion raise?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>For: cases fell by 97.5% as coverage rose.</li><li>For: high coverage gives herd immunity, protecting people who cannot be vaccinated, such as babies.</li><li>Against: the data show a correlation; other factors may also have changed.</li><li>Against: ethical issues: individual choice / rare side effects / people who cannot be vaccinated safely.</li><li>Against: simulated data from one country.</li></ul><p>Any four, including at least one point for and one against.</p>",
      "model": "Cases fell by 97.5% as coverage rose, and high coverage gives herd immunity that protects babies who cannot be vaccinated. But the data show a correlation from one (simulated) country, so other factors may have contributed. Compulsion also raises ethical issues: it removes individual choice, and some people may have side effects or cannot safely be vaccinated.",
      "next": "ocr-vaccines-apply-0",
      "teaching": "<p>Compare the evidence for protection with limitations such as coverage, antigen differences and time since vaccination. A programme’s effect is not determined by one observation alone.</p>"
    },
    "ocr-vaccines-learn-0": {
      "route": "learn",
      "title": "Four types of immunity",
      "intro": "<p>Active immunity follows the body’s own immune response and can produce memory cells. Passive immunity comes from transferred antibodies. Natural active immunity can follow infection; vaccination produces artificial active immunity. Antibodies across the placenta or in breast milk provide natural passive immunity; injected antivenom provides artificial passive immunity.</p>",
      "prompt": "Which example is natural passive immunity?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "Transfer of antibodies across the placenta."
        ],
        [
          "1",
          "A response after catching an infection."
        ],
        [
          "2",
          "A response to an injected vaccine."
        ],
        [
          "3",
          "Injection of an antibody preparation."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>Placental transfer supplies ready-made maternal antibodies without vaccination or antibody injection.</p>",
      "correct": "Placental transfer supplies ready-made maternal antibodies without vaccination or antibody injection.",
      "retry": "Compare the options with the explanation.",
      "model": "Transfer of antibodies across the placenta.",
      "next": "ocr-vaccines-learn-1"
    },
    "ocr-vaccines-learn-1": {
      "route": "learn",
      "title": "Routine programmes",
      "intro": "<p>Vaccination programmes schedule doses to protect people before exposure. Boosters may be needed to maintain protection. High uptake can reduce transmission and indirectly protect susceptible people, but protection and the coverage needed vary between diseases.</p>",
      "prompt": "Why can falling vaccine uptake increase epidemic risk?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "More susceptible hosts can sustain transmission."
        ],
        [
          "1",
          "Fewer susceptible hosts remain available."
        ],
        [
          "2",
          "Every vaccine immediately changes the pathogen’s antigens."
        ],
        [
          "3",
          "All vaccinated people become infectious carriers."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>More susceptible hosts can allow a chain of transmission to continue.</p>",
      "correct": "More susceptible hosts can allow a chain of transmission to continue.",
      "retry": "Compare the options with the explanation.",
      "model": "More susceptible hosts can sustain transmission.",
      "next": "ocr-vaccines-learn-2"
    },
    "ocr-vaccines-learn-2": {
      "route": "learn",
      "title": "Changing programmes",
      "intro": "<p>Pathogen antigens can change, so a previous response may bind less effectively. Programmes may also change with disease incidence, evidence of protection, vaccine supply or safety. Cold-chain requirements, costs, access, conflict and public confidence can affect global coverage.</p>",
      "prompt": "Which problem most directly concerns vaccine delivery rather than antigen change?",
      "kind": "choice",
      "choices": [
        [
          "0",
          "Loss of refrigeration during transport."
        ],
        [
          "1",
          "A change in a pathogen’s surface proteins."
        ],
        [
          "2",
          "A mutation changing an antigen-binding target."
        ],
        [
          "3",
          "Spread of a strain with altered antigens."
        ]
      ],
      "answer": "0",
      "hints": [
        "Use the relationship explained above."
      ],
      "teaching": "<p>A cold-chain failure can compromise storage and delivery without changing the pathogen’s antigens.</p>",
      "correct": "A cold-chain failure can compromise storage and delivery without changing the pathogen’s antigens.",
      "retry": "Compare the options with the explanation.",
      "model": "Loss of refrigeration during transport.",
      "next": null
    },
    "ocr-vaccines-apply-0": {
      "route": "challenge",
      "title": "Apply the ideas",
      "intro": "",
      "prompt": "Two districts use the same vaccine. Uptake is lower in a district with unreliable refrigerated transport. Explain one possible link and one other factor that should be investigated.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological mechanism."
      ],
      "teaching": "<p>Coverage depends on biological protection and practical delivery. More than one factor can produce an observed difference.</p>",
      "criteria": "<ul><li>A disrupted cold chain can reduce usable vaccine supply and access.</li><li>Investigate another factor such as clinic access, cost, conflict or confidence before attributing the difference entirely to refrigeration.</li></ul>",
      "model": "<ul><li><strong>A disrupted cold chain can reduce usable vaccine supply and access.</strong></li><li><strong>Investigate another factor such as clinic access, cost, conflict or confidence before attributing the difference entirely to refrigeration.</strong></li></ul>",
      "next": "ocr-vaccines-apply-1"
    },
    "ocr-vaccines-apply-1": {
      "route": "challenge",
      "title": "Apply the ideas",
      "intro": "",
      "prompt": "A person needs immediate protection after exposure to a toxin. Compare an injection of specific antibodies with vaccination for speed and duration.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological mechanism."
      ],
      "teaching": "<p>Compare whether a treatment supplies ready-made molecules or stimulates the recipient’s cells. Link this to time and memory.</p>",
      "criteria": "<ul><li>Transferred antibodies can act immediately but are broken down and do not themselves produce memory.</li><li>Vaccination takes time to stimulate a response, but can produce memory cells and longer-lasting protection.</li></ul>",
      "model": "<ul><li><strong>Transferred antibodies can act immediately but are broken down and do not themselves produce memory.</strong></li><li><strong>Vaccination takes time to stimulate a response, but can produce memory cells and longer-lasting protection.</strong></li></ul>",
      "next": null
    }
  },
  "learnIds": [
    "learn-vaccine",
    "learn-passive",
    "learn-herd",
    "ocr-vaccines-learn-0",
    "ocr-vaccines-learn-1",
    "ocr-vaccines-learn-2"
  ],
  "challengeIds": [
    "va-antigen",
    "va-passive",
    "va-temporary",
    "va-flu",
    "va-herdcalc",
    "va-herd",
    "va-evaluate",
    "ocr-vaccines-apply-0",
    "ocr-vaccines-apply-1"
  ],
  "concept": {
    "id": "vaccines",
    "title": "Immunity and vaccination programmes",
    "spec": "OCR H420 4.1.1(j,l)",
    "needs": [],
    "key": [
      "A <b>vaccine</b> contains antigens (for example from dead or weakened pathogens). It can stimulate a primary response and the formation of <b>memory cells</b>. If the person later meets the pathogen, immune memory can produce a faster response, reducing the risk of illness or severe disease.",
      "<b>Herd immunity</b>: population immunity reduces transmission of an infection, indirectly protecting susceptible people. Some spread can still occur.",
      "<b>Active immunity</b>: the person makes their own antibodies (after infection or vaccination). It can be long-lasting because memory cells are made.",
      "<b>Passive immunity</b>: antibodies are given (across the placenta, in breast milk or by injection). This can provide prompt, usually temporary protection. Receiving antibodies alone does not form memory cells, and the supplied antibodies are broken down.",
      "The use of vaccines raises <b>ethical issues</b>. Give each one with its reason. Testing vaccines on animals may make the animals suffer. A few people have side effects, so each person takes a small risk that also protects others. Making vaccination compulsory would remove a person’s choice, but high coverage gives herd immunity, which protects people who cannot be vaccinated.",
      "Active immunity follows the body’s own immune response and can produce memory cells. Passive immunity comes from transferred antibodies. Natural active immunity can follow infection; vaccination produces artificial active immunity. Antibodies across the placenta or in breast milk provide natural passive immunity; injected antivenom provides artificial passive immunity.",
      "Vaccination programmes schedule doses to protect people before exposure. Boosters may be needed to maintain protection. High uptake can reduce transmission and indirectly protect susceptible people, but protection and the coverage needed vary between diseases.",
      "Pathogen antigens can change, so a previous response may bind less effectively. Programmes may also change with disease incidence, evidence of protection, vaccine supply or safety. Cold-chain requirements, costs, access, conflict and public confidence can affect global coverage."
    ],
    "gate": "Use the biological mechanism to explain the evidence.",
    "st": 2
  },
  "family": null,
  "takeHome": [
    "Active immunity follows the body’s own immune response and can produce memory cells. Passive immunity comes from transferred antibodies. Natural active immunity can follow infection; vaccination produces artificial active immunity. Antibodies across the placenta or in breast milk provide natural passive immunity; injected antivenom provides artificial passive immunity.",
    "Vaccination programmes schedule doses to protect people before exposure. Boosters may be needed to maintain protection. High uptake can reduce transmission and indirectly protect susceptible people, but protection and the coverage needed vary between diseases.",
    "Pathogen antigens can change, so a previous response may bind less effectively. Programmes may also change with disease incidence, evidence of protection, vaccine supply or safety. Cold-chain requirements, costs, access, conflict and public confidence can affect global coverage."
  ],
  "sourceConcept": {
    "id": "vaccines",
    "title": "Vaccines and immunity",
    "spec": "3.2.4",
    "needs": [
      "humoral"
    ],
    "key": [
      "A <b>vaccine</b> contains antigens (for example from dead or weakened pathogens). It can stimulate a primary response and the formation of <b>memory cells</b>. If the person later meets the pathogen, immune memory can produce a faster response, reducing the risk of illness or severe disease.",
      "<b>Herd immunity</b>: population immunity reduces transmission of an infection, indirectly protecting susceptible people. Some spread can still occur.",
      "<b>Active immunity</b>: the person makes their own antibodies (after infection or vaccination). It can be long-lasting because memory cells are made.",
      "<b>Passive immunity</b>: antibodies are given (across the placenta, in breast milk or by injection). This can provide prompt, usually temporary protection. Receiving antibodies alone does not form memory cells, and the supplied antibodies are broken down.",
      "The use of vaccines raises <b>ethical issues</b>. Give each one with its reason. Testing vaccines on animals may make the animals suffer. A few people have side effects, so each person takes a small risk that also protects others. Making vaccination compulsory would remove a person’s choice, but high coverage gives herd immunity, which protects people who cannot be vaccinated."
    ],
    "gate": "Active vs passive is a favourite comparison question; memory cells are the deciding factor.",
    "st": 3,
    "qs": []
  },
  "notes": [
    "Active immunity follows the body’s own immune response and can produce memory cells. Passive immunity comes from transferred antibodies. Natural active immunity can follow infection; vaccination produces artificial active immunity. Antibodies across the placenta or in breast milk provide natural passive immunity; injected antivenom provides artificial passive immunity.",
    "Vaccination programmes schedule doses to protect people before exposure. Boosters may be needed to maintain protection. High uptake can reduce transmission and indirectly protect susceptible people, but protection and the coverage needed vary between diseases.",
    "Pathogen antigens can change, so a previous response may bind less effectively. Programmes may also change with disease incidence, evidence of protection, vaccine supply or safety. Cold-chain requirements, costs, access, conflict and public confidence can affect global coverage."
  ],
  "opening": null
};
