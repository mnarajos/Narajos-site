/* OCR F170 §3.3.3. Fictional contexts distinguish group risk from individual circumstances. */
(function () {
  "use strict";
  const key = "f170/3.3.3.pregnancy";
  const lesson = {
    title: "How can later pregnancy affect different people?",
    goal: "Weigh a biological consideration and a benefit relevant to a particular person, while explaining what age alone can tell us.",
    practice: "3.3.3", revision: 1,
    explain: [
      "The ovaries contain a finite supply of follicles. As the number of remaining follicles falls, fertility generally declines. A person may take longer to conceive. With increasing maternal age, errors in chromosome separation in oocytes also become more common. This raises the chance of a pregnancy with a chromosome-number difference and contributes to a higher chance of miscarriage.",
      "These are changes in probability. Age alone cannot tell you how long one person will take to conceive, whether a miscarriage will occur or which chromosomes a baby has."
    ],
    takeHome: [
      "Fertility and some pregnancy risks change with maternal age on average.",
      "A practical or personal benefit of waiting must come from the person’s circumstances.",
      "A balanced explanation links each consideration to its effect and distinguishes a change in chance from a prediction."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "Jo is 39. Delaying pregnancy allowed her to finish training and arrange flexible working. She asks whether being older means her pregnancy will definitely have a complication. Explain one advantage relevant to Jo, a biological disadvantage and the limit of an age-based prediction.",
    ["Connect a detail about Jo’s circumstances to a practical benefit.", "Explain one age-related change and why it matters for conception or pregnancy.", "State why that change cannot determine Jo’s individual outcome."],
    "Jo’s flexible hours may make it easier to attend antenatal appointments. Chromosome separation errors in oocytes become more frequent with maternal age, so the chance of a pregnancy with an altered chromosome number increases. That is a difference in probability between groups; it cannot tell Jo the chromosome number or outcome of her own pregnancy. A different well-explained benefit or age-related consideration is also valid.",
    ["Which benefit follows from Jo’s arrangements? Does an increased chance mean certainty?"]
  );
  kit.finish([
    {type: "input", key: "probability", heading: "What changes with age?", paragraphs: lesson.explain},
    {type: "input", key: "context", heading: "Which advantages depend on the person?", paragraphs: [
      "Imagine someone who delayed pregnancy while living far from relatives. They now live near a relative who has offered regular childcare. In this example, waiting has made practical support available. Age by itself tells us nothing about a person’s income, experience, relationships or access to help.",
      "The same person might find that conception takes longer than they expected. A balanced comparison can acknowledge a real benefit and a biological disadvantage without deciding what that person should do."
    ]},
    {type: "ask", id: "individual-risk", q: kit.choice("individual-risk","Interpret","A report finds more miscarriages per 100 pregnancies in an older group. Which interpretation fits the finding?",1,[
      ["Most pregnancies in the older group ended in miscarriage.","A higher proportion than another group can still be well below half."],
      ["Miscarriage was more common in the older group studied.",""],
      ["An individual’s age establishes why their miscarriage occurred.","A group comparison cannot identify the cause for an individual."]
    ],"Use the direction of the comparison. The report gives neither an individual prediction nor evidence that most pregnancies ended this way.",["Does ‘more per 100’ specify more than 50 per 100?"],"Revisit the distinction between chance and outcome.")},
    {type: "ask", id: "personal-balance", heading: "Try it yourself", q: apply}
  ]);
})();
