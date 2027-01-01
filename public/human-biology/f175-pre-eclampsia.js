/* OCR F175 §2.4. Clinical definitions checked against NICE NG133. */
(function () {
  "use strict";
  const key = "f175/2.4";
  const lesson = {
    title: "Interpreting signs of pre-eclampsia",
    goal: "Connect blood pressure, kidney and placental findings and explain why a pregnancy may need closer monitoring.",
    practice: false,
    revision: 1,
    explain: [
      "A blood pressure reading measures the pressure exerted by blood on artery walls. A urine test asks a different question. Healthy kidney filters normally retain most large proteins in the blood. When the filters are affected, more protein can pass into urine.",
      "In pre-eclampsia, new high blood pressure arises after 20 weeks of pregnancy alongside evidence that organs or the placenta are affected. Protein in the urine can provide evidence of kidney involvement. Some patients have other signs of organ or placental dysfunction without detectable protein in the urine. Earlier blood pressure records help distinguish a new rise from hypertension present before pregnancy."
    ],
    takeHome: [
      "Pre-eclampsia is new high blood pressure after 20 weeks of pregnancy, with signs that organs or the placenta are affected.",
      "Protein in the urine can show that the kidneys are affected, but some patients have pre-eclampsia without it.",
      "If the placenta works less well, the baby may grow slowly. Measuring growth over time can show this."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "At 32 weeks a patient has newly raised blood pressure on repeat measurements and new protein in her urine. She feels well and worries that more visits will disrupt work. Explain why the team would assess her and her baby, and how it could address her concern.",
    ["Link the new blood pressure and protein findings to possible kidney involvement in pre-eclampsia.", "Give a reason to check the baby as well as the patient.", "Connect one practical or psychological effect to an appropriate form of support."],
    "The two findings together raise concern about pre-eclampsia even though the patient feels well. Kidney blood tests could help assess how her kidneys are functioning. Placental dysfunction can limit the baby’s growth, so the team could compare growth on ultrasound with previous measurements. Explaining the purpose of each check and discussing appointment times could reduce uncertainty and help her plan time away from work. Other relevant explanations and support are possible.",
    ["Which finding concerns an organ? What information about the baby is missing?"]
  );
  kit.finish([
    {type: "input", key: "pressure", heading: "Why check both blood pressure and urine?", paragraphs: lesson.explain},
    {type: "input", key: "placenta", heading: "Why might the team assess growth?", paragraphs: [
      "The placenta supplies oxygen and nutrients to the baby. If placental function is impaired, growth may slow. Measuring growth over time can reveal a change that one measurement at one visit would miss.",
      "At 30 weeks, a fictional patient has newly raised blood pressure confirmed on repeat measurement. A urine dipstick shows no protein. Serial scans suggest the baby is growing more slowly than expected. The absent protein result does not explain away the blood pressure or the growth findings. The team would assess maternal health and placental function; other causes of slow growth are also possible."
    ]},
    {type: "ask", id: "repeat-assessment", q: kit.choice("repeat-assessment","Interpret","In the 30-week example, why compare the recent scans with earlier measurements?",1,[
      ["To establish whether protein is present in urine.","A scan does not test urine. Different investigations answer different questions."],
      ["To see whether the baby’s growth pattern has changed.",""],
      ["To establish which disorder caused high blood pressure.","Growth measurements alone cannot establish the cause of maternal hypertension."]
    ],"Serial measurements provide evidence of a change in growth. Maternal findings and other investigations help the team interpret it.",["What information does the earlier measurement add?"],"Revisit the 30-week example.")},
    {type: "input", key: "support", heading: "Why might extra checks matter to a patient who feels well?", paragraphs: [
      "Changes in blood pressure, urine or fetal growth may be detectable before a patient notices symptoms. Explain which change each visit will check. Ask about practical barriers: arranging scans and blood tests on the same day, when appropriate, can reduce travel and time away from work."
    ]},
    {type: "ask", id: "maternal-and-fetal", heading: "Try it yourself", q: apply}
  ]);
})();
