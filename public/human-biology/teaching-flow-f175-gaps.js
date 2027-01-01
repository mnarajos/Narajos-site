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
    fusion: [fig("f175-fertilisation-steps", 396, "Four steps: the acrosome reaction, fusion of the sperm and oocyte membranes, the cortical reaction that blocks additional sperm, and a zygote usually containing 46 chromosomes.", "The cortical reaction stops a second sperm entering.")],
    screening: [fig("f175-antenatal-tests", 390, "A timeline of weeks 8 to 24. Dating scan and nuchal test with blood test are screening at 11 to 14 weeks; CVS at 11 to 14 weeks and amniocentesis from 15 weeks are diagnostic.", "Screening gives a chance; diagnostic tests take cells and give a definite answer.")],
    contraception: [fig("f175-contraception", 392, "Barrier methods stop sperm reaching the oocyte; the combined pill stops ovulation; a copper IUD impairs sperm function; emergency pills delay ovulation; sterilisation blocks the route.", "Each method blocks a different step. Only condoms also reduce STI spread.")],
    causes: [fig("f175-fertility-steps", 330, "Four steps where fertility can fail: sperm production, ovulation, gametes meeting and implantation, each with examples.", "Each box is a separate thing that can go wrong. Fertility tests look for which one applies.")],
    compare: [fig("f175-iui-ivf-icsi", 344, "IUI: sperm placed in the uterus; gametes may meet in an oviduct. IVF: oocytes mixed with sperm in a dish; a suitable embryo may be transferred to the uterus. ICSI: one sperm injected per oocyte.", "The methods differ in where and how sperm and oocyte are brought together.")]
  };
  const PHOTOS = {
    screening: () => [].concat(window.KeystoneCourseworkPhotos?.ultrasound || []),
    causes: () => [].concat(window.KeystoneCourseworkPhotos?.sperm || []),
    compare: () => [{ src: "/assets/micrographs/hb-icsi-micrograph.webp", width: 720, height: 540, compact: true,
      source: "https://commons.wikimedia.org/wiki/File:Icsi.JPG", credit: "Ekem, courtesy of RWJMS IVF Laboratory",
      licence: "Public domain", licenceUrl: "https://commons.wikimedia.org/wiki/File:Icsi.JPG", changes: "Resized and converted to WebP",
      alt: "A grey microscope view of one large round cell. A wide glass tube on the left holds the cell still. A very fine glass needle enters from the right and reaches the middle of the cell.",
      caption: "ICSI seen with a microscope. The fine needle on the right injects one sperm into the oocyte. The wider pipette on the left holds the oocyte still." }]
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
    input("cycle", "How does the cycle create a fertile window?", [
      "Day 1 is the first day of menstrual bleeding. In the follicular phase, FSH supports follicle development. Oestrogen from the growing follicle helps rebuild the lining of the uterus after menstruation. A surge of LH triggers ovulation, the release of an oocyte.",
      "In the luteal phase, the remains of the follicle form the corpus luteum. Its progesterone maintains the uterine lining. If pregnancy does not occur, the corpus luteum breaks down, progesterone and oestrogen fall, and the lining is shed. Menstruation overlaps the start of the next follicular phase.",
      "The fertile window includes the days leading up to ovulation. Sperm can remain capable of fertilising an oocyte for up to about five days, while the released oocyte normally remains viable for about a day. Calendar dates are estimates because the day of ovulation varies. When ovulation is irregular the window is harder to predict. In a cycle without ovulation there is no released oocyte to fertilise."
    ]),
    ask("x-progesterone", mc("x-progesterone", "Link", "What happens to the uterine lining if the corpus luteum breaks down?", 2,
      "Progesterone falls, so the lining is shed.",
      [["Oestrogen rises, so the lining thickens further.", "The corpus luteum releases progesterone; its loss lets the lining break down."],
       ["LH surges, so a second egg is released at once.", "The LH surge comes before ovulation, not after the corpus luteum breaks down."],
       ["The lining becomes the placenta.", "The placenta forms only after implantation of an embryo."]],
      "Progesterone from the corpus luteum keeps the lining thick. When it falls, the lining is shed.",
      ["Which hormone does the corpus luteum release?"], "Read the paragraph on the cycle.")),
    ask("fertile-window", mc("fertile-window", "Apply", "Intercourse takes place three days before ovulation, with no further intercourse that cycle. Why is fertilisation still possible?", 0,
      "Viable sperm may still be present when the oocyte is released.",
      [["The oocyte usually remains viable throughout the follicular phase.", "The oocyte is released at ovulation. Its short survival after release does not explain this example."],
       ["Progesterone keeps the released oocyte alive until menstruation.", "Progesterone supports the uterine lining. It does not preserve the oocyte for the rest of the cycle."],
       ["Ovulation always occurs three days earlier than the estimated date.", "Timing varies, but an earlier release is unnecessary to explain the overlap."]],
      "The sperm and oocyte need to be viable at the same time. Sperm survival can bridge the days between intercourse and ovulation.",
      ["Which gamete is already present before ovulation?"], "Review how long the gametes remain viable.")),
    input("fusion", "Fertilisation and early development", [
      "When a sperm reaches the oocyte, its acrosome releases enzymes that digest a path through the outer layer (the zona pellucida). The sperm and oocyte cell membranes fuse. This triggers the cortical reaction in the oocyte, changing its outer coat and helping to block additional sperm. Each gamete normally contributes 23 chromosomes, giving the zygote 46.",
      "The zygote divides by mitosis (cleavage) as it travels down the oviduct and becomes a hollow ball of cells, the blastocyst, which can implant in the endometrium.",
      "Until about eight weeks after fertilisation the developing human is called an embryo, and the main organs form. After that it is called a foetus, and it mostly grows and matures."
    ]),
    ask("x-cortical", mc("x-cortical", "Link", "Why does the cortical reaction matter after one sperm fuses with the oocyte?", 0,
      "It blocks an additional sperm from contributing another set of chromosomes.",
      [["It releases the enzymes that let the first sperm get through the zona.", "That is the acrosome reaction, which happens before fusion."],
       ["It makes the zygote implant immediately.", "Implantation happens days later, as a blastocyst."],
       ["It doubles the chromosomes in the oocyte.", "It prevents extra chromosomes being added by more sperm."]],
      "A second sperm could add another set of chromosomes. Blocking that extra contribution helps maintain the usual number. It cannot correct a chromosome-number error already present in a gamete.",
      ["What would happen if a second sperm entered?"], "Read the paragraph on fertilisation.")),
    input("contraception", "Contraception", [
      "Barrier methods, such as condoms, stop sperm reaching the oocyte; condoms also reduce the spread of sexually transmitted infections. Hormonal methods, such as the combined pill, mainly stop ovulation by reducing FSH and LH, and thicken cervical mucus. A copper intrauterine device (IUD) impairs sperm function and mainly prevents fertilisation. Emergency contraceptive pills delay ovulation. A copper IUD can also be used for emergency contraception. Sterilisation, by vasectomy or blocking the oviducts, is intended to be permanent. Natural methods avoid intercourse on the fertile days and are less reliable when cycles are irregular."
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
      "In an ectopic pregnancy the embryo implants outside the uterine cavity, usually in an oviduct. A growing tubal pregnancy can cause serious internal bleeding. A scan showing an embryo within an oviduct identifies a tubal pregnancy. An empty uterus on a very early scan is less informative because the pregnancy may still be too small to see.",
      "During pregnancy, placental hormones reduce sensitivity to insulin. Gestational diabetes develops if insulin production cannot compensate sufficiently. A glucose tolerance test measures blood glucose before and after a glucose drink. Each result is compared with the threshold for that sampling time.",
      "New high blood pressure after 20 weeks can prompt assessment for pre-eclampsia. Protein in the urine is one important finding. Other evidence of effects on maternal organs or the placenta can also support the diagnosis.",
      "In a multiple pregnancy, scans track each baby’s growth. A combined weight can rise even if one baby’s growth slows. Babies born before 37 completed weeks are premature. Their lungs may still be immature, and limited fat under the skin can make it harder to stay warm. Some need support with breathing, feeding or temperature."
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
      "Infertility can arise at any step. In males, sperm may be few (low sperm count), poorly moving (sperm immobility) or abnormally shaped (abnormal sperm). A semen analysis measures sperm count, motility (how well the sperm move) and malformation (abnormal shape), and compares each with the normal range. When all three are abnormal together, it is called OAT syndrome (oligoasthenoteratozoospermia): few sperm, poor movement and abnormal shape. In females, ovulation may not happen (anovulation), for example with polycystic ovary syndrome (PCOS), very low body weight or thyroid problems. Pelvic inflammatory disease (PID) can scar and block an oviduct. Endometriosis, where tissue like the uterine lining grows outside the uterus, and fibroids in the uterus wall can also reduce fertility.",
      "A history comes first: age, how long the couple has been trying, cycles, past infections, smoking, alcohol and weight. Investigations then look at each step: a semen analysis, blood hormone tests to show whether ovulation has happened, and imaging to check the oviducts and uterus. One test rarely explains everything.",
      "Ask about earlier pregnancies and how they ended. A previous birth tells the clinic that conception was possible then. Fertility can change afterwards. A miscarriage is the loss of a pregnancy after conception. The loss alone does not identify why a patient now has difficulty conceiving.",
      "After ovulation, progesterone rises as the corpus luteum develops. Sampling about a week before the expected next period aims to capture that rise. For example, for a regular 35-day cycle this means about day 28. A sample taken on day 21 could miss the rise if ovulation occurs later. One low result, especially in an irregular cycle, cannot establish persistent anovulation.",
      "Where anovulation is the problem, a fertility medicine may stimulate follicle development and ovulation. This can make an oocyte available for fertilisation. It does not remove a blockage that prevents sperm and oocyte from meeting."
    ]),
    input("semen-report", "How do you read a semen analysis?", [
      "Read each result against the matching reference. Total count is the number of sperm in the sample. Progressive motility is the percentage moving forwards. Morphology describes shape and may be reported as the percentage with a typical shape.",
      "A fictional report gives 46 million sperm in total, 21% moving forwards and 5% with typical shape. Its lower reference values are 39 million, 30% and 4% respectively. Only forward movement is below its reference. This could reduce the chance of sperm reaching an oocyte. A single sample cannot establish whether fertilisation will occur.",
      "Some chemotherapy medicines damage dividing cells in the testes that would normally develop into sperm. Fewer sperm may then be produced. A count taken after treatment shows sperm numbers at that time. It cannot show whether they have fallen without an earlier result for comparison."
    ]),
    input("male-hormones", "What can a hormone profile add?", [
      "Luteinising hormone (LH) from the pituitary stimulates the testes to produce testosterone. Testosterone helps support sperm production. Hypogonadism means reduced function of the testes or ovaries. One example is persistently low testosterone production by the testes.",
      "When testosterone falls, reduced negative feedback normally allows LH to rise. Low testosterone with high LH suggests the testes are responding poorly despite stimulation. Low testosterone with low LH suggests too little stimulation instead. These patterns help guide investigation. Neither identifies the exact cause on its own."
    ]),
    ask("x-progesterone-test", mc("x-progesterone-test", "Interpret", "A blood test a week before an expected period shows low progesterone. What does this suggest?", 1,
      "Ovulation may not have happened in this cycle.",
      [["Both of her oviducts must now be blocked.", "Oviduct blockage does not stop ovulation or progesterone release."],
       ["The sperm count is low.", "A woman's progesterone gives no information about sperm."],
       ["She is certainly pregnant.", "Pregnancy keeps progesterone high, not low."]],
      "A low value can suggest ovulation has not occurred. If the expected period date was wrong, the sample may have missed the rise. Timing and cycle history matter.",
      ["What releases progesterone after ovulation?"], "Read the paragraph on investigations.")),
    ask("progesterone-timing", mc("progesterone-timing", "Interpret", "A patient with irregular cycles has low progesterone on day 21. Her next period begins on day 38. Which interpretation is supported?", 1,
      "The sample may have been taken before the usual progesterone rise.",
      [["Day 21 is the best sampling day regardless of cycle length.", "The aim is to sample about a week before the next period. Here, day 21 was 17 days before it."],
       ["The low value shows that the corpus luteum cannot make progesterone.", "A measurement taken before a corpus luteum has formed cannot test how well it will function."],
       ["The result establishes that future cycles will also lack ovulation.", "One sample cannot predict future cycles or establish that ovulation was absent in this one."]],
      "Day 21 was 17 days before the period. A later ovulation could give a low day-21 value followed by a progesterone rise. The result alone cannot establish whether ovulation occurred in that cycle.",
      ["Count back from the next period. When would the sample ideally have been taken?"], "Review how cycle length changes the sampling day."))
  ]);

  // ------------------------------------------------------------ a4 assisted reproduction
  add("f175/a4", mc => [
    input("compare", "IUI, IVF and ICSI compared", [
      "In intrauterine insemination (IUI), prepared sperm are placed in the uterus, and fertilisation, if it happens, takes place in an oviduct, so at least one oviduct must be open. In conventional IVF, oocytes are collected after hormone stimulation and mixed with sperm in a dish. ICSI is a form of IVF in which one sperm is injected into an oocyte, which helps when sperm are few or move poorly. After IVF or ICSI, if a suitable embryo develops, it may be transferred to the uterus.",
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
      "They cannot be compared: each is out of a different total.",
      [["Clinic A is more successful because 40% is larger.", "Per transfer excludes cycles that never reached transfer, so it gives a higher figure."],
       ["Clinic B is more successful because it counts more cycles.", "The denominators differ, so neither can be called better from these figures."],
       ["Both clinics have the same success rate.", "The figures measure different things and cannot be equated."]],
      "Per transfer leaves out cycles that stopped earlier, so it is usually higher than per cycle started. Compare like with like.",
      ["What is each percentage out of?"], "Read the paragraph on success rates."))
  ]);
})();
