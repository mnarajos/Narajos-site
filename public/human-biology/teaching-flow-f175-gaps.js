/* F175 Human reproduction: Learn teaching for the F175 Revise questions in knowledge-revise-f175.js.
   Each lesson gains inputs with a check each, inserted before its final question.
   All new teaching and checks are Level 3 drafts for teacher review. Saved answers are keyed by the
   explicit ids below; added checks start with "x-" so they cannot clash with existing ids. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  const L = window.KeystoneHumanLessons;
  if (!kit || !L) return;
  const fig = (file, height, alt, caption) => ({ src: "/human-biology/" + file + ".svg", width: 280, height, compact: true, alt, caption });
  const FIGS = {
    fusion: [fig("f175-fertilisation-steps", 396, "Four steps: the acrosome reaction, fusion of one sperm, the cortical reaction that keeps other sperm out, and a zygote with 46 chromosomes.", "The cortical reaction stops a second sperm entering.")],
    screening: [fig("f175-antenatal-tests", 390, "A timeline of weeks 8 to 24. Dating scan and nuchal test with blood test are screening at 11 to 14 weeks; CVS at 11 to 14 weeks and amniocentesis from 15 weeks are diagnostic.", "Screening gives a chance; diagnostic tests take cells and give a definite answer.")],
    contraception: [fig("f175-contraception", 392, "Barrier methods stop sperm reaching the oocyte; the combined pill stops ovulation; an IUD stops fertilisation or implantation; emergency contraception mainly delays ovulation; sterilisation blocks the route.", "Each method blocks a different step. Only condoms also reduce STI spread.")],
    causes: [fig("f175-fertility-steps", 326, "Four steps where fertility can fail: sperm production, ovulation, gametes meeting and implantation, each with examples.", "Tests check each step in turn.")],
    compare: [fig("f175-iui-ivf-icsi", 344, "IUI: sperm placed in the uterus; gametes may meet in an oviduct. IVF: oocytes mixed with sperm in a dish; a suitable embryo may be transferred to the uterus. ICSI: one sperm injected per oocyte.", "The methods differ in where and how sperm and oocyte are brought together.")]
  };
  const PHOTOS = {
    screening: () => [].concat(window.KeystoneCourseworkPhotos?.ultrasound || []),
    causes: () => [].concat(window.KeystoneCourseworkPhotos?.sperm || [])
  };
  const input = (key, heading, paragraphs) => Object.assign({ type: "input", key, heading, paragraphs }, FIGS[key] ? { figures: FIGS[key] } : {}, PHOTOS[key] ? { photos: PHOTOS[key] } : {});
  const ask = (id, q) => ({ type: "ask", id, q });
  function add(key, items) {
    const lesson = L[key];
    if (!lesson?.flow) return;
    const built = items(kit.begin(key).mc);
    lesson.flow.splice(lesson.flow.length - 1, 0, ...built);
  }

  // ------------------------------------------------------------ a1 conception and pregnancy
  add("f175/a1", mc => [
    input("cycle", "Oestrogen and progesterone in the cycle", [
      "The growing follicle releases oestrogen, which makes the uterine lining (endometrium) thicken. A surge of LH triggers ovulation. The empty follicle becomes the corpus luteum, which releases progesterone to keep the lining thick. If there is no pregnancy, the corpus luteum breaks down, progesterone falls and the lining is shed in menstruation. Irregular ovulation makes the fertile days harder to predict."
    ]),
    ask("x-progesterone", mc("x-progesterone", "Link", "What happens to the uterine lining if the corpus luteum breaks down?", 2,
      "Progesterone falls, so the lining is shed.",
      [["Oestrogen rises, so the lining thickens further.", "The corpus luteum releases progesterone; its loss lets the lining break down."],
       ["LH surges, so a second egg is released at once.", "The LH surge comes before ovulation, not after the corpus luteum breaks down."],
       ["The lining becomes the placenta.", "The placenta forms only after implantation of an embryo."]],
      "Progesterone from the corpus luteum keeps the lining thick. When it falls, the lining is shed.",
      ["Which hormone does the corpus luteum release?"], "Read the paragraph on the cycle.")),
    input("fusion", "Fertilisation and early development", [
      "When a sperm reaches the oocyte, its acrosome releases enzymes that digest a path through the outer layer (the zona pellucida). After one sperm fuses with the oocyte, a cortical reaction changes the outer layer so further sperm cannot enter. The fertilised cell is a zygote. It divides by mitosis (cleavage) as it travels down the oviduct and becomes a hollow ball of cells, the blastocyst, which implants in the endometrium.",
      "Until about eight weeks after fertilisation the developing human is called an embryo, and the main organs form. After that it is called a foetus, and it mostly grows and matures."
    ]),
    ask("x-cortical", mc("x-cortical", "Link", "Why does the cortical reaction matter after one sperm fuses with the oocyte?", 0,
      "It stops more sperm entering, so the zygote has the right chromosome number.",
      [["It releases enzymes that let the first sperm in.", "That is the acrosome reaction, which happens before fusion."],
       ["It makes the zygote implant immediately.", "Implantation happens days later, as a blastocyst."],
       ["It doubles the chromosomes in the oocyte.", "It prevents extra chromosomes being added by more sperm."]],
      "If more than one sperm fused, the zygote would have too many chromosomes. The cortical reaction prevents this.",
      ["What would happen if a second sperm entered?"], "Read the paragraph on fertilisation.")),
    input("contraception", "Contraception", [
      "Barrier methods, such as condoms, stop sperm reaching the oocyte; condoms also reduce the spread of sexually transmitted infections. Hormonal methods, such as the combined pill, mainly stop ovulation by reducing FSH and LH, and thicken cervical mucus. An intrauterine device (IUD) sits in the uterus and prevents fertilisation or implantation. Emergency contraception mainly delays ovulation. Sterilisation, by vasectomy or blocking the oviducts, is intended to be permanent. Natural methods avoid intercourse on the fertile days and are less reliable when cycles are irregular."
    ]),
    ask("x-pill", mc("x-pill", "Link", "How does the combined contraceptive pill mainly prevent pregnancy?", 1,
      "It reduces FSH and LH so ovulation does not happen.",
      [["It kills sperm in the vagina.", "That describes a spermicide. The pill acts on hormones."],
       ["It stops a blastocyst growing after implantation.", "The pill acts before fertilisation, mainly by preventing ovulation."],
       ["It blocks the oviducts permanently.", "That describes sterilisation, which is meant to be permanent."]],
      "The hormones in the pill reduce FSH and LH, so follicles do not mature and no oocyte is released.",
      ["Which hormones trigger ovulation?"], "Read the paragraph on contraception."))
  ]);

  // ------------------------------------------------------------ a2 pregnancy and antenatal care
  add("f175/a2", mc => [
    input("screening", "Antenatal screening and diagnosis", [
      "An early ultrasound scan, around 11 to 14 weeks, dates the pregnancy from the size of the foetus, and later scans check growth and anatomy. The nuchal translucency is a fluid space at the back of the foetal neck; it is combined with a blood test to estimate the chance of some chromosomal conditions. This is screening: it gives a chance, not a diagnosis.",
      "Diagnostic tests take cells from the pregnancy. Chorionic villus sampling (CVS) takes cells from the placenta, usually at 11 to 14 weeks. Amniocentesis takes amniotic fluid, usually from 15 weeks. They give a definite answer but carry a small risk of miscarriage, so they are offered, not routine."
    ]),
    ask("x-nuchal", mc("x-nuchal", "Interpret", "A nuchal translucency result shows a higher chance of a chromosomal condition. Which statement is correct?", 3,
      "It is a screening result; a diagnostic test can be offered.",
      [["It is a diagnosis, so no further test is needed.", "Screening estimates chance; it does not diagnose."],
       ["It measures the size of the placenta.", "It measures fluid at the back of the foetal neck."],
       ["It shows the foetus has an infection.", "It is used to estimate the chance of some chromosomal conditions."]],
      "Screening gives a chance. CVS or amniocentesis can confirm, and the parents decide whether to have them.",
      ["Does screening give a definite answer?"], "Read the paragraph on screening.")),
    input("complications", "Complications in pregnancy", [
      "In an ectopic pregnancy the embryo implants outside the uterine cavity, usually in an oviduct. A growing tubal pregnancy can cause serious internal bleeding. Ultrasound and clinical assessment help locate an early pregnancy.",
      "During pregnancy, placental hormones reduce sensitivity to insulin. Gestational diabetes develops if insulin production cannot compensate sufficiently. Blood glucose testing helps identify it.",
      "New high blood pressure after 20 weeks can prompt assessment for pre-eclampsia. Protein in the urine is one important finding. Other evidence of effects on maternal organs or the placenta can also support the diagnosis.",
      "Twins and other multiple pregnancies need closer monitoring. Babies born before 37 completed weeks are premature and may need support with breathing, feeding or temperature."
    ]),
    ask("x-pe", mc("x-pe", "Link", "Why are a pregnant woman's blood pressure and urine checked at routine face-to-face antenatal visits?", 0,
      "To look for signs of pre-eclampsia.",
      [["To find the date of conception.", "Dating uses an ultrasound scan, not blood pressure."],
       ["To check for an ectopic pregnancy.", "Ectopic pregnancy is found with a scan and symptoms early in pregnancy."],
       ["To measure the foetus's growth.", "Growth is measured on ultrasound scans."]],
      "A rise in blood pressure and protein in the urine can alert the team to pre-eclampsia. Blood pressure, symptoms, other tests and the baby’s growth are considered together.",
      ["Which complication can affect both blood pressure and kidney function?"], "Read the paragraph on complications."))
  ]);

  // ------------------------------------------------------------ a3 fertility and infertility
  add("f175/a3", mc => [
    input("causes", "Causes and investigations", [
      "Infertility can arise at any step. In males, sperm may be few, poorly moving or abnormally shaped. In females, ovulation may not happen (anovulation), for example with polycystic ovary syndrome (PCOS), very low body weight or thyroid problems. Oviducts can be blocked after infection. Endometriosis, where tissue like the uterine lining grows outside the uterus, and fibroids in the uterus wall can also reduce fertility.",
      "A history comes first: age, how long the couple has been trying, cycles, past infections, smoking, alcohol and weight. Investigations then look at each step: a semen analysis, blood hormone tests to show whether ovulation has happened, and imaging to check the oviducts and uterus. One test rarely explains everything."
    ]),
    ask("x-progesterone-test", mc("x-progesterone-test", "Interpret", "A blood test a week before an expected period shows low progesterone. What does this suggest?", 1,
      "Ovulation may not have happened in this cycle.",
      [["The oviducts must be blocked.", "Oviduct blockage does not stop ovulation or progesterone release."],
       ["The sperm count is low.", "A woman's progesterone gives no information about sperm."],
       ["She is certainly pregnant.", "Pregnancy keeps progesterone high, not low."]],
      "After ovulation the corpus luteum releases progesterone. Low progesterone suggests no ovulation in that cycle.",
      ["What releases progesterone after ovulation?"], "Read the paragraph on investigations."))
  ]);

  // ------------------------------------------------------------ a4 assisted reproduction
  add("f175/a4", mc => [
    input("compare", "IUI, IVF and ICSI compared", [
      "In intrauterine insemination (IUI), prepared sperm are placed in the uterus, and fertilisation, if it happens, takes place in an oviduct, so at least one oviduct must be open. In IVF, oocytes are collected after hormone stimulation and mixed with sperm in a dish. In ICSI, one sperm is injected into each oocyte, which helps when sperm are few or move poorly. After IVF or ICSI, if a suitable embryo develops, it may be transferred to the uterus.",
      "Success rates need a clear denominator: per cycle started, per egg collection or per embryo transfer give different percentages. Eligibility rules decide who is offered treatment; they are not the same as the chance of success. In the UK the Human Fertilisation and Embryology Authority (HFEA) licenses clinics, and written consent is needed for treatment and for storing gametes or embryos."
    ]),
    ask("x-iui", mc("x-iui", "Apply", "A woman has both oviducts blocked. Why is IUI unlikely to work for her?", 2,
      "Fertilisation in IUI still happens in an oviduct.",
      [["IUI places the embryo directly in the uterus.", "IUI places sperm, not an embryo, in the uterus."],
       ["IUI uses only one sperm, which is too few.", "IUI places many prepared sperm; ICSI uses one."],
       ["IUI needs the eggs to be collected first.", "Egg collection is part of IVF, not IUI."]],
      "In IUI the sperm and oocyte still have to meet in an oviduct, so blocked oviducts prevent it. IVF bypasses them.",
      ["Where do sperm and oocyte meet in IUI?"], "Read the paragraph comparing the methods.")),
    ask("x-denominator", mc("x-denominator", "Evaluate", "Clinic A reports 40% success per embryo transfer and clinic B reports 30% per cycle started. Which conclusion is justified?", 0,
      "The figures cannot be compared directly because the denominators differ.",
      [["Clinic A is more successful because 40% is larger.", "Per transfer excludes cycles that never reached transfer, so it gives a higher figure."],
       ["Clinic B is more successful because it counts more cycles.", "The denominators differ, so neither can be called better from these figures."],
       ["Both clinics have the same success rate.", "The figures measure different things and cannot be equated."]],
      "Per transfer leaves out cycles that stopped earlier, so it is usually higher than per cycle started. Compare like with like.",
      ["What is each percentage out of?"], "Read the paragraph on success rates."))
  ]);
})();
