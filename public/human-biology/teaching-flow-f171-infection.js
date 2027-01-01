/* F171 section 1.3.1 infection examples as one page that alternates teaching and questions:
   viruses, bacteria, fungi, protozoa and worms. Only the opening check is GCSE level.
   New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), []);

  // ------------------------------------------------------------ viruses
  (function () {
    const k = kit.begin("f171/1.3.1.viruses");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what HIV status shows and what AIDS means. Then say what a symptom survey can and cannot establish before you give the two problems.";

    const pre = mc("pre", "", "What is a pathogen?", 2,
      "A microorganism that causes disease.",
      [["A medicine that kills microorganisms.", "A medicine acts against pathogens. It is not one itself."],
       ["A cell that makes antibodies.", "Antibodies are made by lymphocytes, which are part of the defence."],
       ["A surface that traps microorganisms.", "That describes a barrier such as mucus, not a pathogen."]],
      "A pathogen is a microorganism that causes disease. A virus is one type of pathogen.",
      ["Think about what makes someone ill."], "Read the first paragraph.");

    const stage = mc("stage", "Recall", "Which statement separates HIV infection from AIDS?", 0,
      "AIDS is an advanced stage of HIV infection.",
      [["AIDS is the virus that causes HIV infection.", "HIV is the virus. AIDS is a stage of illness that can follow."],
       ["HIV infection always means AIDS has begun.", "Many people with HIV do not have AIDS, especially with treatment."],
       ["AIDS spreads through saliva in ordinary contact.", "Ordinary social contact and saliva do not transmit HIV."]],
      "HIV is the virus. AIDS is an advanced stage of HIV infection with severe damage to immune defences.",
      ["Which one is the virus and which one is a stage?"], "Read the first paragraph and the diagram of stages.");

    const signs = [
      mc("overlap", "Evaluate", "Three pupils have measured fevers and feel tired. A student says this shows COVID-19. Which response is best?", 1,
        "Disagree: these findings fit several infections.",
        [["Agree: fever with tiredness is specific to COVID-19.", "Fever and tiredness occur in many infections."],
         ["Agree: three cases in one school prove the cause.", "A cluster of cases does not identify the cause."],
         ["Disagree: fever cannot be a sign of infection.", "A raised temperature can prompt assessment."]],
        "Signs and symptoms can prompt assessment but they overlap between infections. Testing gives different evidence.",
        ["Do these findings belong to only one infection?"], "Go back to the paragraph on signs and symptoms."),
      mc("sign-symptom", "Apply", "A pupil reports loss of smell and a nurse records a temperature of 38.6 °C. Which classification is correct?", 3,
        "Loss of smell is a symptom and the temperature is a sign.",
        [["Both are symptoms, because both come from the pupil.", "The thermometer reading is measured, so it is a sign."],
         ["Both are signs, because both can be recorded.", "Loss of smell is experienced and reported, so it is a symptom."],
         ["Loss of smell is a sign and the temperature a symptom.", "The two are the wrong way round."]],
        "A symptom is experienced and reported. A sign is observed or measured.",
        ["Which finding is measured, and which is reported?"], "Go back to the paragraph on signs and symptoms."),
      mc("none", "Predict", "A person is infected with HIV but reports no symptoms. What can be concluded?", 2,
        "Infection can be present without any obvious illness.",
        [["The person cannot be infected.", "HIV infection can occur without obvious illness."],
         ["The person must have advanced AIDS.", "AIDS is an advanced stage with severe damage to immune defences."],
         ["The person cannot be tested for HIV.", "Testing provides evidence whether or not symptoms are present."]],
        "Symptoms are not required for infection. Early HIV may cause no obvious illness.",
        ["Does infection depend on symptoms?"], "Go back to the row on HIV over time.")
    ];

    const routes = [
      mc("air", "Apply", "A classroom is crowded and stuffy. Which measure most directly reduces exposure to SARS-CoV-2 there?", 0,
        "Ventilation to replace the shared indoor air.",
        [["Screening donated blood for the virus.", "That addresses blood exposure and does not change the air in a room."],
         ["Handing out condoms to all of the pupils.", "Condoms address sexual exposure, not airborne particles."],
         ["Testing every pupil for HIV before lessons.", "HIV is not spread through classroom air."]],
        "SARS-CoV-2 can be breathed in as infectious respiratory particles. Ventilation reduces the amount in shared indoor air.",
        ["Which route does COVID-19 follow?"], "Go back to the row on COVID-19."),
      mc("blood", "Apply", "Donated blood is screened for HIV. Which exposure does this measure address?", 1,
        "Exposure to HIV through blood products.",
        [["Exposure to HIV through shared classroom air.", "HIV is not spread through shared air."],
         ["Exposure to HIV through ordinary social contact.", "Ordinary contact does not transmit HIV."],
         ["Exposure to SARS-CoV-2 through coughing.", "Blood screening does not change respiratory spread."]],
        "Screening donated blood reduces blood-borne infection risk. It does not change other routes.",
        ["Which route does the measure interrupt?"], "Go back to the row on HIV."),
      mc("saliva", "Evaluate", "A pupil avoids a classmate with HIV because of saliva. Which statement is supported?", 3,
        "Ordinary contact and saliva do not transmit HIV.",
        [["Saliva carries HIV, so avoiding contact is sensible.", "Saliva does not transmit HIV."],
         ["HIV spreads freely wherever people share a room.", "HIV needs specific body fluids and a route of exposure."],
         ["Only people who have AIDS can pass on HIV.", "HIV can be passed on without AIDS, though treatment greatly reduces this."]],
        "Certain body fluids can transmit HIV by sex, blood exposure or from parent to child. Ordinary social contact and saliva do not.",
        ["Which routes are listed for HIV?"], "Go back to the row on HIV.")
    ];

    const recap = [
      mc("undetectable", "Interpret", "A person on treatment has an undetectable viral load. Which statement is supported?", 2,
        "They do not pass HIV on through sex.",
        [["They have been cured and no longer have HIV.", "Treatment controls the virus. It is not described as a cure."],
         ["They can still pass it on through saliva.", "Saliva does not transmit HIV."],
         ["They must have advanced AIDS by now.", "Effective treatment protects immune function."]],
        "Effective treatment protects immune function, and a person maintaining an undetectable viral load does not pass HIV on through sex.",
        ["What does effective treatment do?"], "Go back to the row on HIV over time."),
      mc("wrong-route", "Evaluate", "A report claims screening donated blood will stop COVID-19 in a classroom. What is the main flaw?", 1,
        "The measure changes blood exposure, not the shared air.",
        [["Blood screening is not possible for any virus.", "Screening donations can reduce blood-borne infection risk."],
         ["COVID-19 is spread only through blood products.", "COVID-19 follows a respiratory route."],
         ["Classrooms cannot transmit any infection.", "Shared indoor air can carry infectious particles."]],
        "A measure helps only if it changes the exposure that actually occurs. Blood screening cannot change the air shared in a classroom.",
        ["Which exposure does each measure change?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "viruses", heading: "Two viruses, two stories", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "stage", q: stage },
      { type: "input", key: "signs", heading: "Signs and symptoms", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "signs", heading: "Interpret what was recorded", reteachInput: "signs", qs: signs },
      { type: "input", key: "compare", heading: "Routes and prevention", table: true, afterTable: () => flat(lesson.comparisonFigures, [0, 2]) },
      { type: "set", id: "routes", heading: "Match the measure to the route", reteachInput: "compare", qs: routes },
      { type: "input", key: "worked", heading: "Checking which exposure a measure changes", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ bacteria
  (function () {
    const k = kit.begin("f171/1.3.1.bacteria");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = {
      prompt: "Patient A has MRSA on a routine skin screen and feels well. Patient B has a painful wound with visible pus but no organism result. Explain what each record can and cannot show.",
      points: ["A positive screen on well skin can mean colonisation rather than disease.",
        "B has findings compatible with a wound infection, but no organism result.",
        "Appearance alone cannot identify the cause or show antibiotic resistance."],
      explanation: "A may be colonised, since intact skin can carry MRSA harmlessly. B has findings compatible with wound infection, but the cause remains uncertain without an organism result, and appearance cannot show antibiotic resistance.",
      hints: ["Take each patient separately: what was found, and what was not?"],
      reteach: "Read the MRSA row of the table. Separate carrying a bacterium from having disease, then say what the wound appearance does not establish."
    };

    const pre = mc("pre", "", "What does a vector do in the spread of disease?", 1,
      "Carries a pathogen from one host to another.",
      [["Makes the toxins that cause symptoms.", "Toxins are made by some pathogens. A vector only carries them."],
       ["Destroys pathogens inside the body.", "That describes part of the immune response."],
       ["Is the organism that causes the disease.", "The pathogen is the cause. The vector carries it."]],
      "A vector carries a pathogen between hosts, for example a tick or a mosquito.",
      ["Is the vector the cause, or the carrier?"], "Read the first paragraph.");

    const causeVector = mc("cause-vector", "Recall", "In Lyme disease, which statement is correct?", 2,
      "The tick is the vector and Borrelia is the cause.",
      [["The tick is the cause and Borrelia is the vector.", "The two roles are the wrong way round."],
       ["Both the tick and Borrelia are vectors.", "The bacterium is the pathogen that causes the disease."],
       ["The tick is the portal of entry for the bacterium.", "The portal is where the organism enters, such as a break in the skin."]],
      "The tick carries the pathogen between hosts, so it is the vector. The Borrelia bacterium is the cause.",
      ["Which one carries, and which one causes?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("tick", "Evaluate", "A tick is seen attached to skin. What can be concluded?", 0,
        "A possible exposure, but not that it carried the bacterium.",
        [["Lyme disease is now confirmed in the person who was bitten.", "Attachment does not show that the tick carried the bacterium."],
         ["The tick has certainly passed on Borrelia.", "A bite does not show transmission."],
         ["Exposure is ruled out if there is no rash.", "Some people never notice a rash."]],
        "A tick on the skin shows a possible exposure. It does not show that the tick carried Borrelia or that infection occurred.",
        ["What does seeing a tick establish?"], "Go back to the Lyme disease row."),
      mc("colonised", "Interpret", "A routine skin screen finds MRSA on a person who feels well. Which interpretation fits?", 1,
        "They may be colonised, without active disease.",
        [["They have an active MRSA infection.", "Intact skin can carry the bacteria harmlessly."],
         ["They are resistant to every antibiotic.", "Appearance and a screen do not show resistance to every antibiotic."],
         ["They will certainly infect others on contact.", "Carrying bacteria does not mean transmission occurs."]],
        "Intact skin may carry MRSA harmlessly. A positive screen without findings of infection can mean colonisation rather than disease.",
        ["Is the person ill, or carrying the bacteria?"], "Go back to the MRSA row."),
      mc("tb", "Apply", "A person has latent TB infection. Which statement is supported?", 3,
        "They do not spread TB to others.",
        [["They spread TB to others through coughing.", "Spread is linked to active infectious pulmonary TB."],
         ["They have night sweats and weight loss.", "Latent infection does not by itself involve those findings."],
         ["They need ventilation for the people nearby.", "Ventilation matters where someone has active infectious TB."]],
        "Latent TB infection does not spread to others. Infectious particles come from a person with active infectious pulmonary TB.",
        ["Which form of TB is infectious?"], "Go back to the TB row.")
    ];

    const recap = [
      mc("rash", "Evaluate", "Which finding best supports a diagnosis of Lyme disease?", 2,
        "An expanding rash after a possible tick exposure.",
        [["Tiredness after an afternoon spent outdoors walking.", "Tiredness has many causes."],
         ["A tick seen on a coat after a walk.", "A tick on clothing shows no infection."],
         ["A headache on the day after the walk.", "Headache is a non-specific symptom."]],
        "A characteristic expanding rash can support a clinical diagnosis. Fatigue or a tick on clothing gives a much weaker basis.",
        ["Which finding is distinctive?"], "Go back to the worked example."),
      mc("cough", "Evaluate", "Two pupils in one classroom have a persistent cough. A student says it must be TB. Which response is best?", 1,
        "Disagree: a persistent cough has other possible causes.",
        [["Agree: airborne spread is unique to tuberculosis infections.", "Other infections also spread through the air."],
         ["Agree: any cough that lasts is TB.", "A prolonged cough can prompt assessment but is not specific."],
         ["Disagree: TB never causes a cough.", "Prolonged cough can prompt assessment for TB."]],
        "A prolonged cough can prompt assessment for TB but it has other possible causes, so it does not identify the bacterium.",
        ["Is the cough specific to one cause?"], "Go back to the TB row."),
      mc("hands", "Apply", "A ward adds hand cleaning and covered wounds. Which route does this mainly interrupt?", 0,
        "Contact spread of MRSA.",
        [["Spread of TB through inhaled particles.", "Hand cleaning does not remove infectious particles from the air."],
         ["Transmission by a tick bite.", "A tick bite is not a contact route in the ward."],
         ["Spread of Lyme disease by contact.", "Lyme disease is not transmitted by contact between people."]],
        "MRSA can spread by contact. Clean hands and covered wounds interrupt that route.",
        ["Which organism spreads by contact?"], "Go back to the MRSA row.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "vector", heading: "Cause, vector, route and portal", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "cause-vector", q: causeVector },
      { type: "input", key: "compare", heading: "Three bacterial examples", table: true, afterTable: () => flat(lesson.comparisonFigures, [0, 1, 2]), photos: () => flat(lesson.comparisonPhotos, [0, 1, 2]) },
      { type: "set", id: "compare", heading: "Interpret the findings", reteachInput: "compare", qs: set1 },
      { type: "input", key: "worked", heading: "How strong is the evidence?", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0]), photos: () => flat(lesson.modelPhotos, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ fungi
  (function () {
    const k = kit.begin("f171/1.3.1.fungi");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Start with the source of each fungus. Then say what two cases at the same event can and cannot show, and why thrush follows a different route.";

    const pre = mc("pre", "", "Which group of organisms includes yeasts?", 3,
      "Fungi.",
      [["Viruses.", "Viruses are not cells, so they are not yeasts."],
       ["Bacteria.", "Yeasts are not bacteria. They are single-celled fungi."],
       ["Protozoa.", "Protozoa are single-celled organisms in a different group."]],
      "Yeasts are single-celled fungi.",
      ["Think about which group includes mushrooms and moulds."], "Read the first paragraph.");

    const source = mc("source", "Recall", "Where does the Candida in vaginal thrush usually come from?", 0,
      "Yeast already present that has overgrown.",
      [["Spores breathed in from disturbed soil.", "That describes the route for histoplasmosis."],
       ["Direct transfer from a sexual partner.", "It is not usually acquired through sex."],
       ["A bite from an infected insect.", "Candida is not carried by a vector."]],
      "Candida yeast already present can overgrow. It is not usually acquired through sex.",
      ["Is the yeast new, or already there?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("microscopy", "Interpret", "Microscopy shows yeast in a sample from a person with soreness. Which statement is best?", 1,
        "It supports the interpretation alongside the findings.",
        [["It proves the yeast was caught from a partner.", "It does not show how the yeast arrived."],
         ["It shows illness, since yeast never occurs in health.", "Candida can also be present without illness."],
         ["It rules out any other possible cause of soreness.", "A finding supports an interpretation and does not exclude other causes."]],
        "Microscopy showing yeast supports the interpretation alongside the reported and observed findings. Candida can also be present without illness.",
        ["What does the yeast finding add, and what does it leave open?"], "Go back to the thrush row."),
      mc("dust", "Apply", "A public-health notice warns people to avoid disturbing contaminated dust. Which disease does this address?", 2,
        "Histoplasmosis, but not vaginal thrush.",
        [["Vaginal thrush, because yeast overgrows in dust.", "Thrush follows overgrowth of yeast already present."],
         ["Both diseases, because both are fungal.", "A shared group does not mean a shared route."],
         ["Neither disease, because fungi are not inhaled.", "Histoplasma spores from the environment can be inhaled."]],
        "A precaution against environmental dust addresses the source of histoplasmosis. Thrush has a different source.",
        ["Which fungus comes from the environment?"], "Go back to the histoplasmosis row."),
      mc("silent", "Predict", "Many people infected with Histoplasma have no symptoms. What follows?", 3,
        "Having no symptoms does not show that there is no infection.",
        [["They cannot have been exposed to spores.", "Exposure can occur without symptoms."],
         ["They are certainly spreading it to contacts.", "Ordinary contact with a patient is not the usual route."],
         ["They must have developed lung illness already.", "Many infections cause no symptoms."]],
        "Many infections cause no symptoms, so a lack of symptoms does not show a lack of infection.",
        ["Do all infections cause symptoms?"], "Go back to the histoplasmosis row.")
    ];

    const recap = [
      mc("chest", "Evaluate", "Several people report chest discomfort. Which is the best next step?", 1,
        "Ask about a shared environmental exposure.",
        [["Conclude that a fungus is the cause.", "A symptom does not identify a fungus."],
         ["Treat each person as having thrush.", "Thrush involves a different site and source."],
         ["Assume that they infected one another.", "Ordinary contact is not the usual route."]],
        "Chest discomfort does not identify a fungus, but a shared environmental exposure can guide further investigation.",
        ["What can the symptom guide, and what can it not?"], "Go back to the worked example."),
      mc("contact", "Evaluate", "A patient with histoplasmosis is on a ward. Which statement is supported?", 2,
        "Ordinary contact with the patient is not the usual route.",
        [["Ordinary contact with the patient is the usual route.", "Spores from the environment are the usual source."],
         ["Ventilation of the ward is the only precaution that matters.", "The statement is not supported by the table."],
         ["Every visitor will develop lung illness soon after.", "Many infections cause no symptoms."]],
        "Histoplasma spores from the environment can be inhaled. Ordinary contact with a patient is not the usual route.",
        ["Where do the spores come from?"], "Go back to the histoplasmosis row.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "sources", heading: "Two sources of fungi", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "source", q: source },
      { type: "input", key: "compare", heading: "Source and findings", table: true, afterTable: () => flat(lesson.comparisonFigures, [0, 1]), photos: () => flat(lesson.comparisonPhotos, [0, 1]) },
      { type: "set", id: "compare", heading: "Use the source to interpret", reteachInput: "compare", qs: set1 },
      { type: "input", key: "worked", heading: "Same group, different route", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]), photos: () => flat(lesson.modelPhotos, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ protozoa
  (function () {
    const k = kit.begin("f171/1.3.1.protozoa");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what the blood film adds for A. Then say what swollen nodes and a shared trip can and cannot show about B.";

    const pre = mc("pre", "", "What is a protozoan?", 0,
      "A single-celled organism, some of which are parasites.",
      [["A multicellular worm that lives in the gut of a person.", "Worms are multicellular parasites, not protozoa."],
       ["A virus with a protein coat.", "Viruses are not cells."],
       ["A bacterium with a peptidoglycan wall.", "Bacteria are a different group of single-celled organisms."]],
      "Protozoans are single-celled organisms, and some are parasites.",
      ["How many cells does a protozoan have?"], "Read the first paragraph.");

    const vector = mc("vector", "Recall", "A mosquito bite transmits malaria. Which statement is correct?", 1,
      "The mosquito is the vector and Plasmodium is the cause.",
      [["The mosquito is the cause of malaria.", "The mosquito carries the parasite and is not the cause."],
       ["The mosquito and Plasmodium are both vectors.", "Plasmodium is the parasite that causes the disease."],
       ["Plasmodium is the vector and the mosquito the cause.", "The two roles are the wrong way round."]],
      "A mosquito transmits the malaria parasite, so it is the vector. Plasmodium is the cause.",
      ["Which one carries, and which one causes?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("nets", "Apply", "Bed nets are distributed in an area. Which infection does this most directly address?", 2,
        "Malaria, by reducing mosquito bites.",
        [["Toxoplasmosis, by blocking cat faeces.", "Toxoplasma is not spread by mosquito bites."],
         ["Both, because both are protozoan.", "A shared group does not mean a shared route."],
         ["Neither, because nets cannot affect parasites.", "Bite avoidance addresses the malaria vector."]],
        "Bite avoidance, including suitable nets, addresses the malaria vector. It cannot prevent all protozoan infections.",
        ["Which route does a net interrupt?"], "Go back to the malaria row."),
      mc("anaemia", "Link", "Why can malaria reduce oxygen delivery when air reaches the lungs normally?", 0,
        "Red-cell loss reduces the haemoglobin available.",
        [["Mosquito bites usually obstruct the airways.", "The bite is the route of exposure and does not block the airways."],
         ["The parasite stops oxygen entering the alveoli.", "Gas exchange in the lungs is not described as affected."],
         ["Fever by itself removes oxygen from the blood.", "Fever does not remove oxygen from the blood."]],
        "Red-cell loss can cause anaemia and fatigue, so there is less haemoglobin to carry oxygen even if the lungs work normally.",
        ["What carries oxygen in the blood?"], "Go back to the malaria row and the diagram of red cells."),
      mc("cat", "Evaluate", "A person owns a cat. A student says they must have toxoplasmosis. Which response is best?", 3,
        "Disagree: contact with a cat alone does not establish infection.",
        [["Agree: all cat owners are infected.", "Contact does not itself establish infection."],
         ["Agree: cats are the vector for malaria.", "Cats are not a vector for malaria."],
         ["Disagree: toxoplasmosis never involves cats in any way.", "Material contaminated by cat faeces is one route."]],
        "Toxoplasma can be acquired from material contaminated by infected cat faeces, but contact with a cat does not itself establish infection.",
        ["Does exposure mean infection?"], "Go back to the toxoplasmosis row.")
    ];

    const recap = [
      mc("film", "Interpret", "A trained microscopist finds Plasmodium on a blood film. What does this add?", 1,
        "Organism-specific evidence, not when or where the bite happened.",
        [["Proof of the exact time and place of the mosquito bite.", "A blood film does not establish when or where a bite occurred."],
         ["Evidence that every fever is malaria.", "Fever overlaps with other illnesses."],
         ["Evidence for toxoplasmosis as well.", "The film identifies Plasmodium, not Toxoplasma."]],
        "A laboratory report identifying malaria parasites is direct evidence of the organism. It does not establish when or where a bite occurred.",
        ["What does the film identify, and what does it leave open?"], "Go back to the worked example."),
      mc("fever", "Evaluate", "A measured fever and chills follow travel. Which statement is best supported?", 2,
        "Compatible with malaria, but overlapping with other illnesses.",
        [["Malaria is the only possible cause.", "These findings overlap with other illnesses."],
         ["Malaria is ruled out unless a blood film has been taken.", "The findings are compatible with malaria."],
         ["Toxoplasmosis is the most likely cause.", "Nothing in the findings points to toxoplasmosis."]],
        "A measured fever and reported chills after travel are compatible with malaria but overlap with other illnesses.",
        ["Do the findings point to one cause alone?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "vector", heading: "The parasite and its vector", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0).concat([{
        // A real vector beside the flow chart. iNaturalist observation 63867365 (Anopheles annulipes), also used in GCSE; see docs/catchup-visual-asset-sources.md.
        src: "/assets/catchup-photos/anopheles-mosquito-feeding.webp", width: 960, height: 715, assessmentSensitive: true,
        alt: "A mosquito with long striped legs and spotted wings stands on skin. Its body is swollen and red with blood.",
        caption: "A female Anopheles mosquito feeding on blood. Mosquitoes of this kind can be the vector of malaria.",
        credit: "bunyip", licenceName: "CC BY-NC 4.0", adaptation: "Cropped, resized and converted to WebP", site: "https://www.inaturalist.org/", siteName: "iNaturalist",
        source: "https://www.inaturalist.org/observations/63867365", licence: "https://creativecommons.org/licenses/by-nc/4.0/" }]) },
      { type: "ask", id: "vector", q: vector },
      { type: "input", key: "compare", heading: "Two protozoan infections", table: true, afterTable: () => flat(lesson.comparisonFigures, [0, 1]), photos: () => flat(lesson.comparisonPhotos, [0, 1]) },
      { type: "set", id: "compare", heading: "Link route, findings and prevention", reteachInput: "compare", qs: set1 },
      { type: "input", key: "worked", heading: "What a blood film adds", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]), photos: () => flat(lesson.modelPhotos, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ worms
  (function () {
    const k = kit.begin("f171/1.3.1.worms");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = {
      prompt: "A fictional liver scan of a dog-pen worker shows a cyst. Explain why this does not identify hydatid disease, and describe one measure that targets the route of exposure.",
      points: ["A cyst is structural evidence and does not identify the organism.",
        "Work with dogs makes an exposure plausible, but ingestion of eggs must also be possible.",
        "Handwashing before eating, with safe food and water, targets the ingestion route."],
      explanation: "A cyst on a scan shows structure, not the organism. The worker's job makes exposure plausible, but you must ask whether ingestion was possible. Handwashing before eating, with safe food and water, targets the route of exposure.",
      hints: ["What does a scan show? Then ask how the eggs would enter the body."],
      reteach: "Say what a scan can and cannot show. Then follow the route: eggs on hands, then eaten. Choose a measure that breaks that step."
    };

    const pre = mc("pre", "", "What is a parasite?", 2,
      "An organism that lives on or in a host and harms it.",
      [["An organism that makes its own food in a host.", "Parasites take what they need from the host."],
       ["A microorganism that is always harmless.", "A parasite harms its host."],
       ["A host cell that is infected by a virus.", "A parasite is an organism, not a host cell."]],
      "A parasite lives on or in a host and harms it.",
      ["Who benefits, and who is harmed?"], "Read the first paragraph.");

    const portal = mc("portal", "Recall", "For fasciolosis and hydatid disease, which is the portal of entry?", 3,
      "The gastrointestinal tract.",
      [["The skin, through an insect bite.", "Neither disease follows a bite."],
       ["The airways, by inhaling spores.", "These parasites enter by ingestion."],
       ["The blood, through screened products.", "Neither is described as a blood-borne route."]],
      "In both worm examples the portal of entry is the gastrointestinal tract, because the eggs or larvae are swallowed.",
      ["How do people swallow the parasite?"], "Read the first paragraph and the diagrams of ingestion.");

    const set1 = [
      mc("plants", "Apply", "Which measure most directly addresses fasciolosis?", 1,
        "Avoid eating uncooked aquatic plants from unsafe sources.",
        [["Sleep under an insecticide-treated net over the bed.", "Nets address bites, not eating plants."],
         ["Screen all donated blood.", "Fasciolosis follows eating contaminated plants."],
         ["Cover the skin when outdoors.", "That addresses a different route."]],
        "People can acquire liver fluke infection by eating contaminated raw freshwater plants, so the measure targets what is eaten.",
        ["How does the infection reach the person?"], "Go back to the fasciolosis row."),
      mc("sign", "Apply", "Which finding is a sign rather than a symptom?", 0,
        "An enlarged liver recorded on examination.",
        [["A feeling of nausea reported by the patient.", "Nausea is experienced and reported, so it is a symptom."],
         ["Abdominal pain described by the patient.", "Pain is experienced and reported."],
         ["Tiredness that the patient mentions.", "Tiredness is a reported symptom."]],
        "A sign is observed or measured. Liver enlargement found on examination is a sign, while nausea and pain are reported symptoms.",
        ["Which finding was observed rather than reported?"], "Go back to the findings column."),
      mc("cyst", "Interpret", "A scan shows a cyst in an organ. What can be concluded?", 2,
        "It is structural evidence but does not identify a tapeworm.",
        [["It shows that a tapeworm egg was swallowed by the person.", "A cyst alone does not identify a tapeworm."],
         ["It rules out every parasitic disease.", "A cyst is compatible with several causes."],
         ["It proves the person works with dogs.", "A scan shows structure, not occupation."]],
        "A scan can show a cyst. A cyst alone does not identify a tapeworm, so more evidence is needed.",
        ["What does the scan show, and what does it not?"], "Go back to the hydatid disease row.")
    ];

    const recap = [
      mc("occupation", "Evaluate", "A worker cleans dog pens and has a liver cyst. A student says it must be hydatid disease. Which response is best?", 3,
        "Disagree: exposure is plausible, but ingestion must also be shown.",
        [["Agree: working with dogs proves hydatid disease.", "Occupation can make exposure plausible but does not prove infection."],
         ["Agree: a cyst identifies a tapeworm.", "A cyst alone does not identify a tapeworm."],
         ["Disagree: dogs are never a source of tapeworm eggs for people.", "Faeces from infected dogs can contaminate hands, food or water."]],
        "The cyst provides structural evidence and the job makes exposure plausible. You still need to ask whether ingestion was possible before concluding.",
        ["What has been shown, and what has only been suggested?"], "Go back to the worked example."),
      mc("farm", "Apply", "A farm already has safe drinking water. Workers clean dog pens before lunch. Which added measure most directly addresses hydatid exposure?", 0,
        "Handwashing facilities and time to wash before eating.",
        [["Mosquito nets for all of the workers.", "Hydatid disease is not spread by mosquito bites."],
         ["Screening every worker who reports abdominal pain.", "Screening alone does not stop the exposure."],
         ["Avoiding raw freshwater plants entirely.", "That addresses fasciolosis, not hydatid disease."]],
        "Eggs can reach the mouth on hands after contact with dog faeces. Handwashing before eating targets that route.",
        ["Where could the eggs be picked up, and how are they swallowed?"], "Go back to the worked example and the diagram of ingestion.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "helminths", heading: "Parasitic worms and their entry", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "portal", q: portal },
      { type: "input", key: "compare", heading: "Two parasites, two preventive decisions", table: true, afterTable: () => flat(lesson.comparisonFigures, [0, 1]) },
      { type: "input", key: "parasite-prevention", heading: "Break the route of infection", paragraphs: [lesson.explain[1]] },
      { type: "set", id: "compare", heading: "Follow the route to prevention", reteachInput: "compare", qs: set1 },
      { type: "input", key: "worked", heading: "From a scan to a conclusion", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]), photos: () => flat(lesson.modelPhotos, [0]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
