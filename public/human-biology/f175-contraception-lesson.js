/* F175 section 1.4, underpinning knowledge for comparing methods. */
(function () {
  "use strict";
  const key = "f175/1.4";
  const lesson = {
    title: "How do contraceptive methods differ?",
    practice: "lesson-1.4-revise",
    takeHome: [
      "Barrier methods stop sperm reaching the oocyte. Condoms also reduce the risk of sexually transmitted infections.",
      "The combined pill and patch mainly stop ovulation. A hormonal IUS thickens cervical mucus, and a copper IUD affects how sperm move and work.",
      "Some medicines speed up the breakdown of hormones, so a pill or patch may work less well. This does not affect condoms or a copper IUD."
    ],
    revision: 1,
    goal: "Compare where methods act, how they affect the chance of conception and what can change their effectiveness.",
    explain: [
      "For fertilisation, an ovary must release an oocyte and sperm must reach it in an oviduct. Trace those events to see where a method acts."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "barriers", heading: "What keeps sperm from reaching the oocyte?", paragraphs: [
      ...lesson.explain,
      "An external condom covers the penis. An internal condom lines the vagina. Both form a barrier to semen and reduce the risk of sexually transmitted infections. A cap or diaphragm sits over the cervix and is used with spermicide. The barrier blocks sperm passing into the uterus and the spermicide kills or disables sperm. Caps and diaphragms do not give the same protection against infection as condoms."
    ]},
    {type: "input", key: "hormones", heading: "Which methods change hormone signals?", paragraphs: [
      "The combined pill and contraceptive patch supply oestrogen and progestogen. Feedback reduces FSH and LH secretion, preventing the LH surge needed for ovulation. The progestogen-only pill thickens cervical mucus, making it harder for sperm to pass. Many formulations also suppress ovulation. The contraceptive injection releases progestogen over time and suppresses ovulation.",
      "An intrauterine system (IUS) releases progestogen inside the uterus. It thickens cervical mucus and thins the uterine lining. A copper intrauterine device (IUD) acts without hormones. Copper affects sperm movement and function, making fertilisation unlikely. Both devices are reversible when removed."
    ]},
    {type: "ask", id: "devices", q: kit.choice("devices", "Compare", "Two methods sit inside the uterus. Which feature distinguishes the copper IUD from the hormonal IUS?", 1, [
      ["It releases progestogen into the uterus.", "Progestogen is released by the IUS."],
      ["It affects sperm through copper ions.", ""],
      ["It forms a barrier across the cervix.", "A cap or diaphragm covers the cervix."]
    ], "Both devices act locally. The substance released and its effect on sperm passage or function distinguish them.", ["Identify what each device releases."], "Revisit the two intrauterine methods.")},
    {type: "input", key: "timing", heading: "How do timing and reversibility matter?", paragraphs: [
      "Fertility awareness uses signs such as changes in cervical mucus and cycle timing to estimate fertile days. Avoiding unprotected intercourse during that window reduces the chance of fertilisation. Irregular ovulation makes calendar predictions less reliable. Emergency contraceptive pills delay ovulation. A copper IUD can also provide emergency contraception by interfering with fertilisation.",
      "Tubal sterilisation blocks or divides the oviducts, preventing sperm and oocyte from meeting. Vasectomy blocks or divides the ducts carrying sperm from the testes. Semen is still produced. Both procedures are intended to be permanent. After reversible methods are stopped, fertility can return, although ovulation may take months to resume after the injection."
    ]},
    {type: "input", key: "effectiveness", heading: "Why can effectiveness change?", paragraphs: [
      "A pill must be taken at the correct intervals. A device already in place does not require daily action. Some medicines, including certain treatments for epilepsy, increase the activity of liver enzymes that break down contraceptive hormones. Hormone levels from some pills or the patch may then be too low to suppress ovulation reliably.",
      "For example, compare a combined pill with a copper IUD when a medicine speeds up hormone breakdown. Follow the chain for the pill: faster breakdown, lower hormone levels, weaker suppression of ovulation. The copper IUD acts on sperm without relying on circulating contraceptive hormones. The same interaction does not explain a change in its effect."
    ]},
    {type: "input", key: "rates", heading: "How do we compare effectiveness figures?", paragraphs: [
      "Perfect use means using a method correctly every time. Typical use includes missed or incorrect use. Compare figures over the same time period and use the number of users in each group.",
      "In a fictional one-year study, 6 of 200 users of a method became pregnant. That is 3 pregnancies per 100 users over one year. The group figure cannot predict which individual will become pregnant."
    ]},
    {type: "ask", id: "interaction", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "A student claims that a medicine that speeds up the breakdown of contraceptive hormones will reduce the effectiveness of a contraceptive patch and an external condom equally. Use the mechanism of each method to judge the claim.",
      ["Link faster hormone breakdown to reduced suppression of ovulation with the patch.", "Explain why hormone breakdown does not alter the physical barrier provided by an intact, correctly used condom."],
      "The patch delivers hormones into the bloodstream. Faster breakdown can lower their levels, so an LH surge and ovulation become more likely. A condom physically prevents semen entering the vagina. That barrier does not depend on hormone levels, so the claim of an equal effect is unsupported.",
      ["Which method needs hormones in the bloodstream?"]
    )}
  ]);
})();
