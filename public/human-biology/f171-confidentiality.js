/* F171 section 5.3: interpreting a request for confidential patient information. */
(function () {
  "use strict";
  const key = "f171/5.3";
  const lesson = {
    title: "When can patient information be shared?",
    revision: 1, practice: "a5",
    goal: "Judge a request for health information by considering purpose, confidentiality and the minimum information needed.",
    explain: ["Personal data can identify a living person, directly or when combined with other information. A list of names and home addresses is personal data. A named blood test result also reveals something about health and receives extra protection as special category data."],
    takeHome: [
      "Identifiable health information is personal data with extra protection.",
      "A sharing agreement describes how organisations handle data. Each disclosure still needs a justified purpose and authority.",
      "Consider the benefits and risks of sharing, who needs the information and the minimum detail needed."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "data", heading: "What could the recipient learn about a person?", figures: [{
      src: "/assets/clinical-photos/reception-overheard.webp", width: 960, height: 539,
      alt: "An older man leans over a reception desk and speaks to a receptionist. A woman and a younger man stand close behind him and look towards him.",
      caption: "Other people can hear what this patient says. Staff could offer him a private room."
    }], paragraphs: [
      ...lesson.explain,
      "Removing a name may leave someone identifiable. For example, an unusual condition, age and small village together may point to one person. Counts for larger groups can sometimes answer the same question while reducing that risk."
    ]},
    {type: "input", key: "duties", heading: "How do the safeguards work together?", paragraphs: [
      "In the UK, the Data Protection Act 2018 and UK GDPR provide a framework for using personal data. Article 6 of the UK GDPR requires a lawful basis for processing personal data. Processing health data also needs an appropriate Article 9 condition. The common law duty of confidentiality applies separately to information entrusted in confidence.",
      "A professional code sets expectations for protecting patients' information. An employment contract can require staff to follow confidentiality rules. A data sharing agreement between organisations sets out the purpose, which information is needed, who may access it and how to protect it. The agreement records arrangements. Its existence alone does not authorise releasing a patient's records.",
      "Staff should check the requester's identity, authority and purpose, share only the information needed through an authorised secure route, and record the decision. A confidential disclosure can be justified by valid consent, a legal requirement or, in limited circumstances, an overriding public interest such as preventing serious harm. Uncertain cases need advice from the responsible information-governance lead."
    ]},
    {type: "input", key: "model", heading: "Can a planning question be answered with less detail?", paragraphs: [
      "A transport planner wants to know which areas need better bus services to a clinic. The planner requests the names, diagnoses and addresses of everyone who attended. Improving access is a legitimate aim, but names and diagnoses add little to a comparison of areas. Sharing them would expose private information.",
      "The clinic could first check whether counts across broad areas would answer the question. Very small groups may still reveal who attended. Combining areas or withholding a small count can reduce that risk. The clinic should check the disclosure is appropriate before sending even a summary."
    ]},
    {type: "ask", id: "agreement", q: kit.choice("agreement", "Interpret", "Two organisations have signed a data sharing agreement for one service. A staff member requests records for a different project. What should the clinic establish first?", 1, [
      ["Whether the same secure email address can receive the file.", "Secure transfer protects the file in transit. It does not establish permission to share it."],
      ["Whether the new purpose and disclosure are authorised.", ""],
      ["Whether removing surnames will make the records anonymous.", "Other details can still identify people, and the purpose must be checked."]
    ], "An agreement for one service does not automatically cover another project. Check the purpose and authority before choosing the data and transfer method.", ["Which change could take the request outside the agreement?"], "Revisit the role of a data sharing agreement.")},
    {type: "ask", id: "evaluate", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "A charity wants to choose a town for a new support group. It asks a clinic for each patient's diagnosis and full postcode. Explain a benefit of using clinic data, a risk of this request and how the clinic could respond.",
      ["Relate a benefit to locating support where people may need it.", "Link detailed postcodes and diagnoses to a risk of identifying people.", "Suggest a proportionate alternative, such as appropriately grouped counts, and explain why it could answer the question with less disclosure."],
      "Clinic data could help the charity locate support where demand is greater. A full postcode and a rare diagnosis together could identify someone. The clinic could explore whether counts by town would be sufficient, combine very small groups, and check the purpose and authority before release. Other responses are reasonable if they justify how confidentiality would be protected.",
      ["Which details are actually needed to choose a town?"]
    )}
  ]);
})();
