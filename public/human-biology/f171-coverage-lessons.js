/* F171 lessons for OCR v8 statements that had questions but no Learn teaching (added 22 December 2026).
   1.2.2 causes of physiological disorders and polypharmacy; 2.1 gene, cell and organ transplants;
   2.3 health education and reasons for preventive strategies; 3.2.2 subunit, toxoid and viral vector vaccines, priming and boosting;
   4.1 practitioners' roles and interpersonal skills. Drafts for teacher review. */
(function () {
  "use strict";
  if (!window.KeystoneGapLessons) return;
  const F = window.KeystoneGapFigure, hb = "/human-biology/";
  window.KeystoneGapLessons([
    { k: "f171/1.2.2.causes", p: false, t: "Why do physiological disorders develop?",
      g: "Match named disorders to their causes, explain why occupation matters, and weigh the benefits and limits of polypharmacy.",
      h: ["Many disorders have more than one contributing factor.", "Occupation is a major cause of injury, disease and economic loss.", "Polypharmacy treats several conditions but gives an increased risk of side effects and interactions."],
      s: [
        ["i", "causes", "Many causes", [
          "A physiological disorder is a condition in which part of the body does not work normally. Many disorders have more than one contributing factor. Causes include inherited traits, diet and exercise, lifestyle, environment, infection, autoimmunity and occupation.",
          "A carrier of cystic fibrosis has one working allele and one disease-causing allele. A carrier can pass the disease-causing allele on without having the condition. A child who inherits a disease-causing allele from each parent has cystic fibrosis.",
          "Hypertension (high blood pressure) is more likely with obesity, which is linked to diet and too little exercise. Smoking is a lifestyle cause of COPD. Air pollution is an environmental factor that can trigger asthma and make it worse. Rheumatoid arthritis is autoimmune: the immune system attacks the body's own tissues, in this case the joints."]],
        ["i", "how", "How a factor leads to a disorder", [
          "In an exam, naming the factor is only the start. Say what the factor does in the body, then how this causes the disorder."], null,
          { caption: "From factor to disorder", head: ["Factor and disorder", "How the factor leads to the disorder"], rows: [
            ["Smoking and COPD", "Smoke irritates and inflames the airways. It damages the cilia, so mucus builds up, and it damages the walls of the alveoli."],
            ["Obesity and hypertension", "The heart may pump more blood each minute to supply extra tissue. If blood vessels do not widen enough to carry that extra flow, arterial pressure can rise."],
            ["Air pollution and asthma", "Polluted air irritates and inflames the airways, so they become narrower."],
            ["Inherited alleles and cystic fibrosis", "Two disease-causing alleles disrupt salt and water movement across cells lining the airways. The mucus becomes thick and difficult to clear."],
            ["Autoimmunity and rheumatoid arthritis", "The immune system attacks the joints, so they become inflamed."]] }],
        ["c", "how-check", "Which sentence explains how smoking can lead to COPD?", "Smoke damages the walls of the alveoli.",
          [["Smoking is bad for the lungs.", "This is true, but it does not say what smoke does in the lungs."], ["Many people with COPD smoke.", "This shows a link. It does not explain how smoking causes the damage."], ["The immune system attacks the lungs.", "Attacking the body’s own tissues is autoimmunity, as in rheumatoid arthritis."]],
          "The answer says what smoke does in the body. Fewer alveolar walls mean less surface area for gas exchange.", "Which sentence says what happens inside the lungs?"],
        ["c", "match", "Which cause is correctly matched with its disorder?", "Autoimmunity and rheumatoid arthritis.",
          [["Air pollution and cystic fibrosis.", "Cystic fibrosis is inherited."], ["Inherited alleles and hydatid disease.", "Hydatid disease is an infection with a tapeworm."], ["Obesity and rheumatoid arthritis.", "Rheumatoid arthritis is an autoimmune disease."]],
          "In rheumatoid arthritis the immune system attacks the person's own joints.", "Which disorder involves the immune system attacking the body?"],
        ["i", "infection", "Infection and occupation", [
          "Infection can cause disorders too. COVID-19 is caused by a virus that spread around the world in a pandemic, which is an outbreak across many countries at the same time. It damaged the lungs and other organs, and some people had symptoms for many months.",
          "Occupation is a major cause of injury and disease. It also causes economic loss, because injured or ill workers cannot work and need care. Sheep farmers are at risk of hydatid disease. Dogs that have eaten infected sheep organs pass on the eggs of a tapeworm, and cysts then grow in the farmer's liver or lungs."]],
        ["c", "farmers", "Why are sheep farmers at higher risk of hydatid disease?", "Their work involves infected dogs.",
          [["They inherit a faulty allele for it.", "Hydatid disease is an infection, not an inherited condition."], ["They breathe much more polluted air.", "Hydatid disease is not caused by air pollution."], ["They take many medicines at once.", "That describes polypharmacy."]],
          "The tapeworm eggs are passed on by dogs that have eaten infected sheep organs.", "Which animals do sheep farmers work with?"],
        ["i", "polypharmacy", "Polypharmacy", [
          "Polypharmacy means taking several medicines regularly at the same time, often five or more. It is common in older people who have several long-term conditions. The benefit is that several conditions are treated or managed together, which can improve quality of life and extend life.",
          "The main limitation is an increased risk of side effects and of interactions between the medicines. A harmful, unwanted effect of a medicine is called an adverse drug reaction (ADR). Write ‘increased risk’, not just ‘side effects’, because one medicine can have side effects too. People may also not take every medicine as instructed. A regular review checks that each medicine is still needed."]],
        ["c", "meaning", "What is polypharmacy?", "Taking several medicines at once.",
          [["Taking one medicine for too long.", "Polypharmacy is about the number of medicines."], ["Buying medicines without advice.", "Polypharmacy usually involves prescribed medicines."], ["Refusing all prescribed medicines.", "Polypharmacy means taking many medicines, not none."]],
          "Poly means many: several medicines are taken at the same time.", "What does poly mean?"],
        ["w", "poly-written", "Explain one benefit and one limitation of polypharmacy for an older person with several long-term conditions.",
          ["Benefit: each condition is treated, so health or length of life can improve.", "Limitation: an increased risk of side effects (adverse drug reactions), because the medicines can interact."],
          "Each of the person's conditions is treated, which can improve their health. However, there is an increased risk of side effects, because the medicines can interact with each other.", "Think about treating each condition, and about medicines interacting."]
      ] },
    { k: "f171/2.1.transplants", p: false, t: "What can gene, cell and organ transplants treat?",
      g: "Distinguish organ, cell and gene therapies and judge which is suitable for a given fault.",
      h: ["Organ transplant replaces a failing organ; cell therapy replaces faulty cells; gene therapy supplies a working gene.", "Match the therapy to the level of the fault.", "Donor organs and cells can be rejected."],
      s: [
        ["i", "levels", "Three levels of therapy", [
          "A curative therapy aims to remove the cause of a disease. In an organ transplant, a failing organ such as a kidney is replaced with an organ from a donor. In cell therapy, healthy cells are given to replace faulty ones. An example is a bone marrow transplant for leukaemia: the new stem cells make healthy blood cells.",
          "Gene therapy is a molecular therapy. A working copy of a gene is delivered into the patient's cells, often using a harmless virus as a carrier, so that the cells can make a protein that was missing."]],
        ["c", "gene", "A child cannot make one protein because a single gene is faulty. Which therapy targets the cause most directly?", "Gene therapy.",
          [["An organ transplant.", "A whole organ is not needed when one gene is at fault."], ["Regular doses of the missing protein.", "This replaces the protein for a time, but the gene is still faulty."], ["A blood transfusion.", "This replaces blood cells for a time. It does not correct a gene."]],
          "Gene therapy supplies a working copy of the faulty gene.", "At what level is the fault?"],
        ["i", "suitable", "Which therapy is suitable?", [
          "The suitable therapy depends on where the fault is. A whole organ damaged beyond repair needs an organ transplant. If one type of cell is faulty, replacing those cells may be enough. If a single gene is faulty, gene therapy targets the cause itself.",
          "The health of the patient matters too. A major operation may be too great a risk for a person who is frail or has another serious illness.",
          "Each therapy has limits. Donor organs and matched donor cells are scarce. They can also be rejected, because the patient’s immune system recognises the antigens on the donor cells as foreign and attacks them. Immunosuppressant drugs reduce this, but they raise the risk of infection. Gene therapy is new and expensive, is available for few conditions, and its effect may not last."]],
        ["c", "marrow", "Why does a bone marrow transplant help in leukaemia?", "New stem cells make healthy blood cells.",
          [["It removes a faulty gene from every cell.", "The transplant replaces cells; it does not change the genes in other cells."], ["It kills the bacteria in the blood.", "Leukaemia is a cancer of blood cells, not a bacterial infection."], ["It adds a working copy of one gene.", "That is gene therapy. A bone marrow transplant replaces cells."]],
          "Bone marrow contains stem cells that make blood cells.", "What does bone marrow make?"],
        ["w", "gene-kidney", "A person’s faulty gene has caused both kidneys to fail. The person is otherwise healthy. Explain why a kidney transplant is suitable.",
          ["Both whole kidneys have failed, so an organ needs to be replaced.", "The cells of the donor kidney do not have the faulty gene, so it should not be damaged in the same way.", "The person is otherwise healthy, so is more likely to recover well from the operation."],
          "Both whole kidneys have failed, so an organ needs to be replaced. The cells of the donor kidney do not have the faulty gene, so it should not be damaged in the same way. The person is otherwise healthy, so is more likely to recover well from the operation.", "Use each fact about the person. Where is the fault, and how healthy is the person?"],
        ["w", "limit", "Give one limitation of an organ transplant and explain it.",
          ["The organ can be rejected, because the immune system recognises the donor's antigens as foreign.", "Immunosuppressant drugs are needed, and these raise the risk of infection.", "Or: donor organs are scarce, so patients wait."],
          "A transplanted organ can be rejected, because the recipient's immune system recognises the antigens on the donor cells as foreign. Immunosuppressant drugs reduce this, but they raise the risk of infection.", "How does the immune system respond to donor cells?"]
      ] },
    { k: "f171/2.2.autoimmune", p: false, t: "How are multiple sclerosis and rheumatoid arthritis managed?",
      g: "Explain why these autoimmune diseases are managed and not cured, and what each kind of management does.",
      h: ["Neither disease can be cured at present; management relieves symptoms and slows damage.", "Immunosuppressants reduce the activity of the immune system and reduce inflammation. They do not stop it.", "Physiotherapy and occupational therapy keep people moving and independent."],
      s: [
        ["i", "why", "Why management, not cure", [
          "Multiple sclerosis (MS) and rheumatoid arthritis are autoimmune diseases. In MS the immune system damages the myelin around nerve fibres in the brain and spinal cord, so impulses travel more slowly. In rheumatoid arthritis it attacks the lining of joints, which become swollen, painful and stiff.",
          "Neither can be cured at present, because the cause, the immune system attacking the body's own tissue, cannot yet be switched off for good. Management aims to relieve symptoms, improve quality of life and slow further damage. Both diseases can go into remission, a period when symptoms ease or disappear, and then return."],
          [F(hb + "f171-myelin-change.svg", 280, 305, "Two nerve fibres. On the first, intact segments of myelin cover the fibre and the signal arrow is unbroken. On the second, one segment of myelin is damaged and the signal arrow is broken.", "Multiple sclerosis: where myelin is damaged, impulses may slow or be blocked."), F(hb + "f171-inflamed-joint.svg", 280, 326, "A simplified section of a joint. Two bone ends face each other across a joint space, surrounded by an inflamed lining.", "Rheumatoid arthritis: the lining of the joint is inflamed, so the joint swells and stiffens.")]],
        ["c", "remission", "A person with MS has had no symptoms for a year. Which term describes this?", "Remission, as symptoms may return.",
          [["Cure, as the disease has gone.", "MS cannot be cured at present, and symptoms can return."], ["Palliation, at the end of life.", "Palliative care relieves symptoms when a disease cannot be cured; this is a symptom-free period."], ["Relapse, as the symptoms have returned.", "A relapse is when symptoms come back. This person has had none for a year."]],
          "Remission is a period when symptoms ease or disappear. The disease is still present.", "Could the symptoms come back?"],
        ["i", "how", "Ways of managing", [
          "Medication: immunosuppressants reduce the activity of the immune system. They do not stop it. This reduces inflammation and damage, and makes remission more likely. Because the immune system is less active, the risk of infection is higher. Other medicines relieve pain.",
          "Supportive therapies: physiotherapy and exercise keep muscles strong and joints moving. Occupational therapy adapts daily tasks and the home so that the person stays independent. Surgery can replace a badly damaged joint.",
          "Monitoring: rheumatoid arthritis is followed with the Disease Activity Score for 28 joints (DAS28). It combines a check of 28 joints for swelling and tenderness, a blood test for inflammation, and how the patient feels. A lower score means that the disease is less active."]],
        ["c", "medicine", "How does a medicine that lowers immune activity help in rheumatoid arthritis?", "Less immune attack on the joints.",
          [["It kills the bacteria in the joints.", "Rheumatoid arthritis is not caused by bacteria."], ["It replaces the damaged joints.", "Surgery, not medication, replaces a joint."], ["It rebuilds myelin on the nerves.", "Myelin damage is a feature of MS, not of rheumatoid arthritis."]],
          "The joints are damaged by the person's own immune system, so lowering its activity slows the damage.", "What is attacking the joints?"],
        ["c", "das28", "A patient starts a new medicine for rheumatoid arthritis. Over six months her DAS28 score falls from 5.1 to 2.8. What does this suggest?", "Her arthritis has become less active.",
          [["Her arthritis has been cured.", "A lower score means less activity. The disease is still present and could become more active again."], ["Fewer of her joints are being checked.", "The same 28 joints are checked each time."], ["Her joints have more inflammation.", "More inflammation would raise the score."]],
          "A lower DAS28 score means less disease activity. It does not show that the disease has gone.", "Does a lower score mean more or less disease activity?"],
        ["w", "msra-written", "Explain why physiotherapy is described as management and not as a cure for multiple sclerosis.",
          ["Physiotherapy keeps muscles strong and helps movement and balance.", "It improves quality of life or independence.", "It does not stop the immune system damaging myelin, so the cause remains."],
          "Physiotherapy keeps muscles strong and helps with movement and balance, which improves quality of life. It does not stop the immune system damaging myelin, so the cause of the disease remains and it is not a cure.", "Does physiotherapy change the cause?"]
      ] },
    { k: "f171/2.3.promotion", p: false, t: "How do preventive strategies protect health?",
      g: "State the aims of preventive care and give the reason for each strategy, including health education programmes.",
      h: ["Preventive care aims to improve wellbeing and reduce disease, disability and early death.", "Finding disease early can give treatment more time to help.", "Each strategy has its own purpose: educate, protect, detect or support."],
      s: [
        ["i", "aims", "The aims of preventive care", [
          "Preventive care aims to keep people well. It promotes wellbeing and aims to prevent disease, disability and early death. Finding a long-term condition early can allow treatment before lasting damage occurs. For example, detecting type 2 diabetes can allow earlier management of blood glucose."]],
        ["i", "strategies", "A reason for each strategy", [
          "Health education programmes give people the knowledge to make choices, for example campaigns about smoking, healthy eating or checking for lumps. A campaign can reach many people, but access to healthy food or places to exercise can affect whether they can follow its advice.",
          "When an immediate food allergy is suspected, a skin prick test can show an immune response to a food. The clinician compares the result with what the person ate, their symptoms and when they began."],
          null, { caption: "Preventive strategies and the reason for each", head: ["Strategy", "Reason"], rows: [
            ["Vaccination", "Prepares the immune system and can reduce the risk of illness"],
            ["Screening", "Identifies people without symptoms who may need further tests"],
            ["Check-ups", "Find problems before the person notices them"],
            ["Well baby and well child visits", "Follow growth and development over time, so that a change is noticed early"],
            ["Meal plans and counselling", "Support a person to change habits"],
            ["Allergy and food intolerance testing", "Investigates symptoms after eating. Allergy involves an immune response to food. Intolerance can have other causes, such as difficulty digesting lactose."]] }],
        ["c", "education", "What is the main aim of a health education programme?", "To help people make healthier choices.",
          [["To diagnose disease in each person.", "Diagnosis needs an assessment of the individual."], ["To cure people who are already ill.", "Education is preventive; it does not cure."], ["To test how well a new drug works.", "That is the aim of a drug trial."]],
          "Education gives people knowledge so that they can choose to lower their risk.", "Does education treat or prevent?"],
        ["c", "early", "Which strategy offers people without symptoms a test to identify who may need further assessment?", "Screening.",
          [["Vaccination.", "Vaccination prepares the immune system for an infection."], ["Counselling.", "Counselling supports a person to cope or change habits."], ["A meal plan.", "A meal plan guides what a person eats."]],
          "Screening identifies people who may have a condition. A positive result can lead to diagnostic tests.", "Which strategy involves a test?"],
        ["w", "compare", "A town wants to reduce type 2 diabetes. Compare a health education campaign with screening for this aim.",
          ["Education can help people choose foods and activities that reduce risk. Access affects which choices people can make.", "Screening can identify people who need follow-up. If diabetes is confirmed, management can begin earlier."],
          "A campaign can help people reduce their risk by changing diet or activity where feasible. Screening can identify people who need diagnostic tests. If the tests confirm diabetes, earlier treatment can reduce the risk of complications.", "What could happen after someone receives each offer?"]
      ] },
    { k: "f171/3.2.2.classes", p: false, t: "How do subunit, toxoid and viral vector vaccines work, and why are boosters given?",
      g: "Distinguish the vaccine types, give an advantage and a disadvantage of each, and explain priming, boosting and herd immunity.",
      h: ["Subunit: chosen antigens only (protein, polysaccharide or conjugate). Toxoid: a toxin made harmless.", "Vaccines that are not live cannot cause the disease. The first dose primes; a booster activates memory cells.", "When enough people are immune, an infection can spread less easily. This lowers the risk of exposure for people who are not vaccinated (herd immunity)."],
      s: [
        ["i", "types", "Vaccines that contain part of a pathogen", [
          "A subunit vaccine contains chosen antigens, not whole organisms. The subunit may be a protein, a polysaccharide (a sugar chain from the coat of a bacterium) or a conjugate. In a conjugate vaccine, a polysaccharide is joined to a protein, so the immune system responds more strongly, especially in young children.",
          "A toxoid vaccine contains a bacterial toxin that has been made harmless. The body makes antibodies against the toxin, as with the tetanus vaccine. A viral vector vaccine uses a harmless virus to carry genetic instructions into cells, which then make the antigen."],
          [F(hb + "f171-conjugate-vaccine.svg", 280, 410, "In a conjugate vaccine a polysaccharide antigen is linked to a carrier protein. A B cell that binds the polysaccharide presents part of the carrier protein to a helper T cell, and the helper T cell's signals strengthen the response to the polysaccharide.", "A conjugate vaccine: joining the polysaccharide to a protein gives a stronger response.")]],
        ["c", "toxoid", "What does a toxoid vaccine contain?", "A toxin that has been made harmless.",
          [["A live but weakened pathogen.", "That is a live attenuated vaccine."], ["mRNA coding for one antigen.", "That is an mRNA vaccine."], ["A whole pathogen that was killed.", "That is an inactivated vaccine."]],
          "A toxoid is a toxin made harmless, so antibodies form against the toxin.", "The name contains the word toxin."],
        ["i", "compare", "Advantages, disadvantages and boosters", [
          "A live attenuated vaccine contains a weakened pathogen that can still multiply a little. The immune system meets all of its antigens, so T cells and B cells both respond strongly, and memory cells form. Immunity is strong and long-lasting, but these vaccines are unsuitable for people with weak immune systems. Inactivated, subunit and toxoid vaccines cannot cause the disease, so they are safer for these people, but the response is weaker and booster doses are needed. mRNA and viral vector vaccines can be designed quickly, though some need very cold storage.",
          "After the first dose, some B cells specific to the antigen become memory cells. A booster exposes them to the antigen again. They can multiply and produce antibody-secreting cells more quickly. Protection can last longer, but its duration varies."]],
        ["c", "weak", "Why is a subunit vaccine suitable for a person with a weak immune system?", "It cannot cause the disease.",
          [["It contains a live pathogen.", "A subunit vaccine has no whole pathogen."], ["It needs no immune response.", "Every vaccine works through an immune response."], ["It never needs a booster.", "Subunit vaccines often need boosters."]],
          "A subunit vaccine contains only chosen antigens, so it cannot cause an infection.", "What is in a subunit vaccine?"],
        ["c", "booster", "What does a booster dose do?", "It activates memory cells again.",
          [["It kills the pathogen in the blood.", "A vaccine does not kill pathogens directly."], ["It supplies ready-made antibodies.", "A vaccine makes the body produce its own antibodies."], ["It removes the old memory cells.", "A booster activates memory cells; it does not remove them."]],
          "Memory cells from the first dose respond to the booster, giving more antibodies, faster.", "Which cells remain after the first dose?"],
        ["i", "herd", "Herd immunity", [
          "Some people cannot have a vaccine, for example because they are too young or have a weak immune system. They can still be protected if most of the people around them are vaccinated. Fewer people catch the disease, so fewer people can pass it on. This is called herd immunity.",
          "If fewer people are vaccinated, herd immunity is lost and the number of cases can rise. The rise may come a few years later, because it takes time for the number of people who are not immune to build up."]],
        ["c", "herd-check", "A baby is too young for a vaccine. How does herd immunity protect the baby?", "Fewer people around the baby can pass on the disease.",
          [["The baby gets memory cells from other people.", "Memory cells stay in the person who had the vaccine or the infection."], ["The vaccine spreads from other people to the baby.", "Herd immunity is not the vaccine spreading. It is the disease spreading less."], ["The baby’s immune system becomes stronger over time.", "The baby is still not immune. The baby is just less likely to meet the pathogen."]],
          "When most people are immune, the pathogen has fewer people to infect, so the baby is less likely to meet it.", "How does a disease reach the baby? What changes if most people are immune?"],
        ["w", "live-memory", "The chickenpox vaccine contains a live attenuated virus. Explain how it protects a child who meets the chickenpox virus years later.",
          ["The weakened virus has antigens that activate T cells and B cells.", "Memory cells form and stay in the body.", "When the child meets the virus, the memory cells respond faster and make more antibodies, so the virus is destroyed before symptoms develop."],
          "The weakened virus has antigens that activate the child’s T cells and B cells, and memory cells form. If the child meets the chickenpox virus later, the memory cells respond faster and more antibodies are made, so the virus is usually destroyed before symptoms develop.", "Which cells stay in the body after the vaccine? What do they do when the real virus arrives?"]
      ] },
    { k: "f171/4.1.practitioners", p: false, t: "Who does what in a diagnosis?",
      g: "Describe the roles of a GP, nurse, pathologist, radiologist and dermatologist, and explain how interpersonal skills help diagnosis.",
      h: ["GP: first contact and referral. Nurse: measurements, samples and advice.", "Pathologist: samples. Radiologist: images. Dermatologist: skin.", "Good interpersonal skills lead to a fuller history."],
      s: [
        ["i", "roles", "Five practitioners", [
          "A GP (general practitioner) is usually the first doctor a patient sees. The GP takes the history, examines the patient, orders the first tests and refers the patient to specialists. A nurse takes measurements such as blood pressure, temperature and oxygen level, takes blood samples and gives advice.",
          "A pathologist is a doctor who studies samples, such as blood or a biopsy, in the laboratory to find the cause of disease. A radiologist is a doctor who interprets images such as X-rays, mammograms and scans. A dermatologist is a doctor who specialises in the skin."]],
        ["c", "biopsy", "Who examines a biopsy sample under a microscope to look for cancer cells?", "A pathologist.",
          [["A radiologist.", "A radiologist interprets images such as X-rays."], ["A dermatologist.", "A dermatologist specialises in the skin and may take the sample."], ["A practice nurse.", "A nurse takes measurements and samples."]],
          "Pathologists study samples of tissue and blood.", "Who works with samples in the laboratory?"],
        ["c", "mammogram", "A mammogram shows an unusual area. Who interprets the image?", "A radiologist.",
          [["A pathologist.", "A pathologist studies samples, not images."], ["A dermatologist.", "A dermatologist specialises in the skin."], ["A practice nurse.", "Interpreting images needs a specialist doctor."]],
          "Radiologists interpret X-rays, mammograms and scans.", "Which specialist works with images?"],
        ["i", "stages", "The stages of a diagnosis", [
          "A diagnosis is made in stages. At each stage there is a reason for what the practitioner does."],
          null, { caption: "Who does what at each stage, and why", head: ["Stage", "Action and reason"], rows: [
            ["Medical history", "The GP asks about symptoms, habits and family illness, to find possible causes."],
            ["Physical examination", "The GP looks at and feels the body (inspection and palpation), to find signs such as a swelling or a lump."],
            ["First measurements", "A nurse measures blood pressure, temperature or oxygen level, to compare it with the normal range."],
            ["Further tests", "A pathologist examines a biopsy or a blood sample, or a radiologist interprets an image, to find the cause."],
            ["Referral", "The GP sends the patient to a specialist, such as a dermatologist, who knows more about that condition."]] }],
        ["c", "referral-reason", "A GP feels a lump in a patient’s neck and refers the patient for a biopsy. Which reason best supports this action?", "A pathologist can find out whether the cells are cancer cells.",
          [["A biopsy is the first stage of every diagnosis.", "The history and the examination come first."], ["A biopsy shows the size of the lump from outside the body.", "An image, such as an ultrasound scan, does this without taking a sample."], ["A radiologist can remove the lump and cure the patient.", "A radiologist interprets images. A biopsy is a test, not a cure."]],
          "Feeling a lump does not show what it is made of. A biopsy lets a pathologist examine the cells.", "What does a biopsy show that feeling the lump cannot?"],
        ["i", "skills", "Interpersonal skills and the consultation room", [
          "Good interpersonal skills help diagnosis. A practitioner who listens, uses plain words and shows respect helps the patient to give a full and honest history.",
          "The room matters too. A private, quiet consultation room, where the patient and practitioner sit facing each other without a desk between them, helps the patient to talk about sensitive matters. They can make eye contact, and the practitioner can notice signs of illness more easily. If the patient can also see the computer screen, the patient knows what is being recorded."]],
        ["w", "skills-written", "Explain how a practitioner's interpersonal skills can make a diagnosis more accurate.",
          ["Listening and plain words help the patient to feel at ease and understood.", "The patient gives a fuller, more honest history.", "More complete information leads to a more accurate diagnosis."],
          "A practitioner who listens and uses plain words puts the patient at ease, so the patient gives a fuller and more honest history. More complete information makes the diagnosis more accurate.", "What does the practitioner need from the patient?"]
      ] }
  ]);
})();
