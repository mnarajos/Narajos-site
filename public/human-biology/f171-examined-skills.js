/* F171: eight short lessons on points that the F171 papers ask about and Learn did not teach (24 December 2026).
   Found by checking every part of the sample, 2025 practice and June 2026 papers against the lesson text:
   see docs/HUMAN_BIOLOGY_EXAM_EVIDENCE.md, "F171 short answers and gaps". Builder and step format: gap-lesson-kit.js. */
(function () {
  "use strict";
  if (!window.KeystoneGapLessons) return;
  const F = window.KeystoneGapFigure, hb = "/human-biology/";
  window.KeystoneGapLessons([
    { k: "f171/1.3.1.hospital", p: "a1", t: "How are infections in hospital found and prevented?",
      g: "Explain how staff find the cause of a wound infection, and describe exact ways to prevent it.",
      h: ["Bacteria such as MRSA can enter the body through a wound.", "Testing a swab from the wound shows which bacteria are there, and which antibiotics can kill them.", "Give an exact precaution: say what is cleaned or sterilised, and when."],
      s: [
        ["i", "signs", "Signs of a wound infection", [
          "Bacteria can get into a wound during an operation or on the ward. The skin around the wound becomes red, hot and swollen. There may be pus. The patient may have a high body temperature.",
          "Staff must act quickly. Bacteria can spread from the wound into the blood. The body’s response to the infection can then damage its own organs. This is sepsis. It can cause death."]],
        ["i", "swab", "Find the cause", [
          "A nurse rubs a swab on the wound. The swab is sent to a laboratory. The test shows which bacteria are in the wound. It also shows which antibiotics can kill them.",
          "This matters because some bacteria are resistant. MRSA is resistant to several antibiotics, so the wrong antibiotic would not work.",
          "Many hospitals also test patients for MRSA when they arrive. A patient can carry MRSA on the skin and feel well."]],
        ["c", "swab-check", "Five days after an operation, a patient’s wound is red and has pus. Which action would show the cause?", "Test a swab from the wound.",
          [["Give the patient an antibiotic.", "This does not show the cause. The bacteria may be resistant to that antibiotic."], ["Take an X-ray of the wound.", "An X-ray shows bones and some tissues. It does not show which bacteria are there."], ["Measure the patient’s temperature.", "A high temperature is a sign of infection. It does not show the cause."]],
          "A laboratory can grow and identify the bacteria from the swab. It can also find an antibiotic that works.", "Which test would collect some of the bacteria?"],
        ["i", "prevent", "Prevent infections: be exact", [
          "‘Keep the hospital clean’ gains no marks, because it is too vague. Say what is cleaned or sterilised, and when. The table gives some examples."],
          null, { caption: "Precautions against wound infections", head: ["Where", "Exact precautions"], rows: [
            ["During the operation", "Use sterile instruments. Wear sterile gowns and gloves. Clean the patient’s skin with antiseptic before the first cut."],
            ["On the ward", "Wash hands before and after touching each patient. Change the dressing regularly, and use a sterile dressing."],
            ["Visitors", "Use hand gel when they arrive and before they leave."]] }],
        ["c", "exact-check", "Which answer gives an exact precaution for an operation?", "Sterilise the instruments before the operation.",
          [["Keep the area around the patient very clean.", "This is too vague. It does not say what is cleaned, or how."], ["Look after the wound well.", "This does not name an action."], ["Give the patient a good diet.", "This may help the patient to heal, but it does not stop bacteria from getting in."]],
          "This answer names an object, an action and a time.", "Look for an answer that names an object and an action."],
        ["w", "drip-written", "A patient has a thin tube in a vein in her hand. After four days, the skin around it is red and hot, and she has a fever. Explain how staff can find the cause. Then describe one way to prevent this in other patients.",
          ["Take a swab from the skin (or a blood sample) and test it for bacteria.", "The test shows which bacteria are there, or which antibiotic will work.", "An exact precaution, such as washing hands before touching the tube, or cleaning the skin with antiseptic before the tube is put in."],
          "Staff should take a swab from the skin around the tube and test it for bacteria. The result shows which bacteria are there and which antibiotic will kill them. To prevent this in other patients, staff should clean the skin with antiseptic before they put the tube in.", "There are two parts. For the second part, name an object and an action."]
      ] },
    { k: "f171/2.1.plates", p: "a2", t: "How do you test which antibiotic works best?",
      g: "Use clear zones to compare antibiotics, explain why a control disc is needed, and calculate the area of a clear zone.",
      h: ["A larger clear zone means that the antibiotic was more effective against these bacteria.", "A control disc has no antibiotic. It shows that the clear zones are caused by the antibiotics.", "Area of a clear zone = π × r². The radius, r, is half of the diameter."],
      s: [
        ["i", "discs", "Discs on an agar plate", [
          "Bacteria are spread over the surface of an agar plate. Then paper discs are put on top. Each disc contains a different antibiotic. The plate is incubated, so that the bacteria can grow.",
          "The antibiotic spreads from the disc into the agar. If it works, bacteria cannot grow near the disc. The area without bacteria is called the clear zone (or zone of inhibition).",
          "A larger clear zone means that the antibiotic was more effective. If bacteria grow right up to the disc, they are resistant to that antibiotic."],
          [F(hb + "f171-antibiotic-discs.svg", 350, 290, "An agar plate covered with bacteria, with four discs. Disc Q has a large clear zone and disc R has a smaller one. Bacteria grow right up to disc P and disc C.", "P, Q and R contain different antibiotics. C is the control disc.")]],
        ["c", "plate-read", "Use the drawing. What does the result for disc P show?", "The bacteria are resistant to antibiotic P.",
          [["Antibiotic P is the most effective.", "The most effective antibiotic has the largest clear zone. There is no clear zone around P."], ["Disc P has killed all of the bacteria.", "Bacteria are growing right up to disc P."], ["Disc P does not contain an antibiotic.", "That is disc C, the control. Disc P contains an antibiotic that did not work."]],
          "Bacteria grow right up to disc P, so antibiotic P did not stop them.", "Is there a clear zone around disc P?"],
        ["i", "control", "Why is there a control disc?", [
          "The control disc is the same size and has the same liquid on it, but it has no antibiotic. Bacteria should grow right up to it.",
          "This shows that the paper and the liquid do not stop the bacteria. So the clear zones around the other discs must be caused by the antibiotics. The control makes the test valid. This means that it measures what you want to measure.",
          "The table shows other ways to improve the test."],
          null, { caption: "How to improve the test", head: ["Action", "Why it helps"], rows: [
            ["Use the same concentration of each antibiotic", "The comparison is fair."],
            ["Repeat the test and calculate a mean", "One unusual result has less effect."],
            ["Use bacteria from the patient’s own wound", "The result shows what works against this infection."]] }],
        ["c", "control-check", "In one test, there is a clear zone around the control disc as well. What does this show?", "Something other than an antibiotic stopped growth.",
          [["The control disc contains the best antibiotic.", "The control disc has no antibiotic."], ["Every bacterium on the plate is resistant.", "Resistant bacteria would grow right up to the discs."], ["The test worked as expected.", "Bacteria should grow right up to the control disc."]],
          "The liquid on the disc may have stopped the bacteria. So you cannot be sure that the antibiotics caused the other clear zones.", "What is on the control disc?"],
        ["i", "area", "The area of a clear zone", [
          "A clear zone is a circle, so you can calculate its area. The exam paper gives you the equation:",
          "Area = π × r²",
          "Measure the diameter across the middle of the disc, from one edge of the clear zone to the other. Then halve it to find the radius, r.",
          "Example: the diameter is 16 mm, so the radius is 8 mm.",
          "Area = 3.14 × 8 × 8 = 201 mm²",
          "This is to the nearest whole number. The unit is mm², because this is an area."]],
        ["c", "area-check", "A clear zone has a diameter of 20 mm. What is its area? Use π = 3.14.", "314 mm²",
          [["1256 mm²", "This uses the diameter, 20. The equation needs the radius."], ["31.4 mm²", "This uses 3.14 × 10. The equation has r², so use 10 × 10."], ["62.8 mm²", "This multiplies the diameter by π. That gives the distance around the circle."]],
          "The radius is 10 mm. Area = 3.14 × 10 × 10 = 314 mm².", "Halve the diameter first."],
        ["w", "plates-written", "A doctor tests bacteria from a patient’s wound with three antibiotic discs and one control disc. Explain how she should choose an antibiotic, and why she needs the control disc.",
          ["Choose the antibiotic with the largest clear zone.", "This antibiotic was the most effective against the bacteria.", "The control disc has no antibiotic, so bacteria should grow right up to it.", "This shows that the clear zones are caused by the antibiotics."],
          "She should choose the antibiotic with the largest clear zone, because it was the most effective against these bacteria. The control disc has no antibiotic, so bacteria should grow right up to it. This shows that the clear zones are caused by the antibiotics and not by the discs.", "Write about the size of the clear zones first. Then write about the control."]
      ] },
    { k: "f171/2.1.casts", p: "a2", t: "Plaster or fibreglass: which cast is better?",
      g: "Compare plaster and fibreglass casts, and choose one for a patient.",
      h: ["A cast holds a broken bone still while it heals.", "Fibreglass is lighter, dries faster and is harder to damage than plaster.", "Plaster costs less and is easier to shape closely around the limb."],
      s: [
        ["i", "materials", "Two materials", [
          "A cast stops the ends of a broken bone from moving, so that the bone can heal in the correct position. The table compares two materials."],
          null, { caption: "Plaster and fibreglass casts", head: ["Feature", "Plaster", "Fibreglass"], rows: [
            ["Mass", "Heavy", "Light"],
            ["Time to dry", "Up to 48 hours", "About 30 minutes to an hour"],
            ["Strength", "Can crack", "Lasts longer"],
            ["Water", "Becomes soft", "The outside resists water"],
            ["Shape", "Easy to shape closely", "Harder to shape"],
            ["Cost", "Lower", "Higher"]] }],
        ["c", "cast-water", "A patient has a fibreglass cast. She says that she can now go swimming. Which reply is correct?", "The padding under the cast could stay wet.",
          [["Water would make the fibreglass soft.", "Plaster becomes soft in water. Fibreglass resists water."], ["She can swim, because the cast resists water.", "Only the outside resists water. The padding next to her skin does not."], ["Water would make the bone heal more slowly.", "Water does not reach the bone. The problem is wet padding next to the skin."]],
          "The outside of the cast resists water, but the padding inside does not. Wet padding can damage the skin.", "What is between the cast and the skin?"],
        ["i", "patient", "Give a reason that fits the patient", [
          "In an exam, link a feature of the cast to a fact about the patient. ‘It is lighter’ is a start. ‘It is lighter, so a small child can move more easily’ is a better reason.",
          "Fibreglass is not always the best choice. A new injury may still be swelling. Plaster is easy to shape, so staff can make a cast that covers only part of the limb and leaves space for the swelling."]],
        ["c", "cast-swelling", "A man broke his wrist an hour ago. It is still swelling. Which reason supports a plaster cast at this time?", "It can be shaped to leave space for the swelling.",
          [["It is lighter and stronger than a fibreglass cast.", "Plaster is heavier than fibreglass."], ["It dries faster than a fibreglass cast.", "Plaster can take up to 48 hours to dry."], ["It is not damaged by water.", "Plaster becomes soft when it is wet."]],
          "Plaster is easy to shape. Staff can leave space, and change the cast when the swelling goes down.", "Which feature of plaster helps when the wrist changes in size?"],
        ["w", "cast-written", "A gardener has a broken wrist. The swelling has gone down, and he wants to return to work outside. Choose a type of cast and explain two reasons for your choice.",
          ["Choice: fibreglass.", "The outside resists water, so rain is less likely to damage it.", "It is light, so he can move his arm more easily, or it lasts longer, so it is less likely to crack when he works."],
          "I would choose a fibreglass cast. The outside resists water, so it is less likely to be damaged by rain. It is also stronger than plaster, so it is less likely to crack when he uses tools.", "Find two facts about the gardener. Link each one to a feature of the cast."]
      ] },
    { k: "f171/2.2.nocure", p: "a2", t: "Why can some diseases be managed but not cured?",
      g: "Explain why inherited, autoimmune and neurodegenerative diseases are managed, and how an immunosuppressant helps in Crohn’s disease.",
      h: ["Medicines cannot cure most inherited diseases, because the faulty DNA stays in the patient’s cells.", "Immunosuppressants reduce the activity of the immune system. They do not stop it.", "Management reduces symptoms and slows damage, but the disease is still there."],
      s: [
        ["i", "cause", "The cause is still there", [
          "A cure removes a disease. Management reduces the symptoms, slows the damage and improves quality of life. Some diseases can only be managed, because no treatment removes the cause.",
          "The table gives the reason for each type of disease."],
          null, { caption: "Why some diseases cannot be cured", head: ["Type and examples", "Why there is no cure"], rows: [
            ["Inherited: polycystic kidney disease (PKD), cystic fibrosis", "The faulty DNA is in the patient’s cells. Medicines do not change it."],
            ["Autoimmune: Crohn’s disease, multiple sclerosis, rheumatoid arthritis", "The immune system continues to attack the body’s own cells."],
            ["Neurodegenerative: Parkinson’s disease, motor neurone disease", "Neurones die, and the body does not replace them."]] }],
        ["c", "pkd-check", "A man has inherited polycystic kidney disease. Why can medicines not cure it?", "They do not change the faulty DNA in his cells.",
          [["The cysts are caused by a bacterial infection.", "The cysts are caused by a genetic mutation, not by an infection."], ["He has not taken them for long enough.", "Time is not the problem. The medicines do not remove the cause."], ["They cannot reach the kidneys.", "Medicines reach the kidneys in the blood. They treat symptoms, such as high blood pressure."]],
          "New cells also have the faulty DNA. So medicines can treat high blood pressure or an infection, but cysts can still form.", "What causes this disease?"],
        ["i", "crohns", "Crohn’s disease and immunosuppressants", [
          "In Crohn’s disease, the patient’s immune system attacks the lining of the gut. This causes inflammation, pain and diarrhoea.",
          "An immunosuppressant is a medicine that reduces the activity of the immune system. There is less inflammation in the gut, so the symptoms are reduced. The patient is more likely to go into remission. This means that the symptoms go away for a time.",
          "There is a risk as well. The patient’s defence against infection is weaker.",
          "Use exact words. Write ‘reduces the activity’, not ‘stops the immune system’. Write ‘inflammation’, not only ‘swelling’."]],
        ["c", "crohns-check", "How does an immunosuppressant help a patient with Crohn’s disease?", "It reduces inflammation in the gut.",
          [["It stops the immune system completely.", "It reduces the activity of the immune system. The immune system still works."], ["It kills the bacteria that cause the disease.", "Antibiotics kill bacteria. Crohn’s disease is not caused by an infection."], ["It replaces the damaged part of the gut.", "It reduces the attack on the gut. It does not replace tissue."]],
          "The immune system attacks the gut less, so there is less inflammation.", "What does the immune system do to the gut in this disease?"],
        ["i", "future", "Could these diseases be cured in the future?", [
          "Gene therapy adds a working copy of a gene to some of the patient’s cells, or changes the faulty gene. It is already used for a few inherited diseases. Cell therapy may be able to replace cells that have died.",
          "Scientists are still testing these treatments. So more diseases may be cured in the future."]],
        ["w", "cf-written", "Cystic fibrosis is an inherited disease. Explain why physiotherapy and medicines can manage it but cannot cure it.",
          ["The faulty DNA is in the patient’s cells.", "Physiotherapy and medicines do not change the DNA.", "They reduce symptoms, for example by clearing mucus from the airways or treating infections."],
          "The faulty DNA is in the patient’s cells, and physiotherapy and medicines do not change it. So the body still makes thick mucus. The treatments manage the disease because they clear mucus from the airways and treat infections.", "Start with the cause. Then say what the treatments do and what they do not do."]
      ] },
    { k: "f171/4.1.goodpractice", p: "a4", t: "How do you take a measurement correctly?",
      g: "Describe good practice for six measurements, and explain how a mistake changes a result.",
      h: ["Good practice makes a reading more accurate. Follow the same steps every time.", "Repeat a reading, because one reading can be wrong by chance.", "In an exam, name the mistake. Then say how it changes the result."],
      s: [
        ["i", "body", "Blood pressure, BMI and temperature", [
          "A reading can be wrong even if the equipment works. The patient may be in the wrong position, or may have just been active. Doctors use readings to make decisions, so each reading must be taken with care."],
          [{ src: "/assets/clinical-photos/bp-good-practice.webp", width: 640, height: 640, compact: true,
            alt: "A man sits in a chair and rests his forearm on a table. His shirt sleeve is rolled up. A black blood pressure cuff is around his bare upper arm. His mouth is closed.",
            caption: "Good practice. The cuff is on a bare arm, level with the heart. The patient is resting and does not talk." },
          { src: "/assets/clinical-photos/bp-two-mistakes.webp", width: 640, height: 640, compact: true,
            alt: "The same man sits with his forearm on the table. He now wears a thick jumper, and the cuff is around the outside of the sleeve. His mouth is open and his other hand is raised as he speaks.",
            caption: "Two mistakes. The cuff is on top of a thick sleeve, and the patient is talking. Each mistake can make the reading too high." }], { caption: "Good practice: blood pressure, BMI and temperature", head: ["Measurement", "Good practice, and why"], rows: [
            ["Blood pressure", "The patient sits and rests for five minutes first, and does not talk. The cuff goes on a bare arm, level with the heart. Activity, talking or a sleeve under the cuff can make the reading too high."],
            ["BMI", "The patient takes off shoes and heavy clothes. Measure height and mass at the same visit. A coat and shoes make the BMI too high."],
            ["Temperature", "Clean the thermometer before and after use. Wait after a hot or cold drink. Leave it in place until it beeps."]] }],
        ["c", "stairs-check", "A nurse takes a man’s blood pressure as soon as he has climbed the stairs. How does this affect the reading?", "It is higher than his resting blood pressure.",
          [["It is lower than his resting blood pressure.", "Exercise makes the heart pump harder, so the pressure rises."], ["It is more accurate, because his heart is working.", "The nurse needs to know his resting blood pressure."], ["It does not change, because the cuff is the same.", "The equipment is the same, but his body is not at rest."]],
          "Exercise raises blood pressure for a short time. He should sit and rest for five minutes first.", "What does the heart do during exercise?"],
        ["i", "breath", "Peak flow, oxygen level and urine", [
          "The next three measurements also depend on careful steps."],
          null, { caption: "Good practice: peak flow, oxygen level and urine", head: ["Measurement", "Good practice, and why"], rows: [
            ["Peak flow meter", "Stand or sit up straight. Take a full breath in, close the lips tightly around the mouthpiece, and blow hard and fast. Record the highest of three readings. If air escapes, the reading is too low."],
            ["Pulse oximeter", "Rest first. Put it on a warm finger with no nail varnish. Wait until the number stops changing. Cold fingers or nail varnish can make the reading wrong."],
            ["Reagent strip for urine", "Use a fresh sample and a clean strip that is in date. Keep the lid on the bottle of strips. Read the colour at the time on the label. An old sample or a damp strip can show the wrong colour."]] }],
        ["c", "seal-check", "A woman does not close her lips tightly around a peak flow meter. How does this affect the reading?", "It is too low, because some air escapes.",
          [["It is too high, because extra air gets in.", "She is breathing out, so air leaves through the gap."], ["It is correct if she blows hard enough.", "Some of the air still does not go through the meter."], ["It is correct if she repeats it three times.", "All three readings would be too low."]],
          "Some of the air does not go through the meter, so the meter does not measure it.", "Where does some of the air go?"],
        ["i", "pairs", "Name the mistake, then the effect", [
          "Some exam questions describe how a person takes a measurement. You have to find the mistakes. Each mistake usually has two marks: one for the mistake, and one for its effect.",
          "Example: a student has a hot drink and then puts a thermometer under her tongue.",
          "Mistake: she did not wait after a hot drink.",
          "Effect: her mouth is warmer than usual, so the reading is higher than her real body temperature."]],
        ["w", "strip-written", "A man takes a reagent strip from a bottle that has been open for a month. He dips it into a fresh urine sample. The label says ‘read at 60 seconds’, but he reads the colour after ten minutes. Explain two reasons why the result may be wrong.",
          ["Mistake: the bottle was open for a month.", "Effect: the strip may be damp or damaged, so the colour change may be wrong.", "Mistake: he read the strip too late.", "Effect: the colour keeps changing, so it no longer matches the chart."],
          "The bottle was open for a month, so the strip may be damp and may not change to the correct colour. He also read the strip too late. The colour keeps changing after 60 seconds, so it may match the wrong colour on the chart.", "Write two pairs: a mistake and its effect, and then another mistake and its effect."]
      ] },
    { k: "f171/4.1.calculations", p: "a4", t: "How do you calculate with patient data?",
      g: "Round to significant figures, calculate a percentage change, use ‘1 in 20’ and find a surface area to volume ratio.",
      h: ["Significant figures start at the first digit that is not zero.", "Percentage change: divide the change by the starting value, then multiply by 100%.", "Write every step, because your working can earn marks."],
      s: [
        ["i", "sigfig", "Round to 2 significant figures", [
          "Significant figures start at the first digit that is not zero. For 2 significant figures, keep two digits. Then look at the next digit. If it is 5 or more, round up.",
          "Example: a mean is 86.7. Keep the 8 and the 6. The next digit is 7, so round up. The answer is 87.",
          "Do all of the calculation first. Round only the final answer."],
          null, { caption: "Numbers rounded to 2 significant figures", head: ["Number", "2 significant figures"], rows: [["86.7", "87"], ["4.32", "4.3"], ["0.0518", "0.052"], ["1263", "1300"]] }],
        ["c", "sigfig-check", "A mean peak flow is 412.6 L/min. What is this to 2 significant figures?", "410 L/min",
          [["41 L/min", "Keep the size of the number. Put a zero in place of the 2."], ["413 L/min", "This has 3 significant figures."], ["420 L/min", "The next digit is 2, so do not round up."]],
          "Keep the 4 and the 1. The next digit is 2, so do not round up. Then write a zero to keep the size of the number.", "Which two digits do you keep? What is the next digit?"],
        ["i", "percent", "Percentage change", [
          "% change = ⟦change|starting value⟧ × 100%",
          "Example: a clinic had 640 missed appointments one year, and 528 the next year.",
          "Change = 640 − 528 = 112",
          "% decrease = ⟦112|640⟧ × 100% = 17.5%",
          "Always divide by the starting value. Here it is 640, the first year."]],
        ["c", "percent-check", "A patient’s mass falls from 80 kg to 74 kg. What is the percentage decrease?", "7.5%",
          [["8.1%", "This divides by 74. Divide by the starting value, 80."], ["6%", "The change is 6 kg. Now divide it by the starting value."], ["92.5%", "This is the percentage that remains."]],
          "The change is 6 kg. Divide 6 by 80, then multiply by 100% = 7.5%.", "What is the change? What is the starting value?"],
        ["i", "onein", "Use ‘1 in 20’", [
          "‘1 in 20 people have asthma’ is another way to write the fraction ⟦1|20⟧. To find a number of people, multiply the population by this fraction.",
          "Example: a town has 36,000 people.",
          "⟦1|20⟧ × 36,000 = 1800",
          "So 1800 people in the town have asthma."]],
        ["c", "onein-check", "1 in 6 patients has a side effect. How many of 4500 patients is this?", "750",
          [["27,000", "This multiplies by 6. The answer cannot be more than 4500."], ["270", "This is 6% of 4500. ‘1 in 6’ means divide by 6."], ["4494", "This subtracts 6. ‘1 in 6’ means divide by 6."]],
          "Divide 4500 by 6 to get 750.", "Should the answer be more or less than 4500?"],
        ["i", "ratio", "Surface area to volume ratio", [
          "A B cell grows when it becomes a plasma cell. Its volume increases more than its surface area. You can show this with a ratio. The exam paper gives you the equations for a sphere:",
          "Surface area = 4 × π × r²",
          "Volume = ⟦4|3⟧ × π × r³",
          "Example: a cell has a radius of 2 µm.",
          "Surface area = 4 × 3.14 × 2 × 2 = 50.2 µm²",
          "r³ = 2 × 2 × 2 = 8",
          "Volume = ⟦4|3⟧ × 3.14 × 8",
          "Volume = 33.5 µm³",
          "Ratio = ⟦50.2|33.5⟧ = 1.5",
          "Write the ratio as 1.5 : 1. A larger cell has a smaller ratio."]],
        ["c", "ratio-check", "A plasma cell has a surface area of 452 µm² and a volume of 904 µm³. What is its surface area to volume ratio?", "0.5 : 1",
          [["2 : 1", "This divides the volume by the surface area. Divide the surface area by the volume."], ["452 : 1", "Divide the surface area by the volume."], ["1356 : 1", "This adds the two numbers. Divide the surface area by the volume."]],
          "Divide 452 by 904 to get 0.5. So the ratio is 0.5 : 1.", "Which number comes first in ‘surface area to volume’?"],
        ["w", "mean-written", "Three blood glucose readings are 6.2, 6.9 and 6.5 mmol/L. Calculate the mean. Round it to 2 significant figures, and show your working.",
          ["6.2 + 6.9 + 6.5 = 19.6", "19.6 divided by 3 = 6.533", "6.5 mmol/L"],
          "6.2 + 6.9 + 6.5 = 19.6. Then 19.6 divided by 3 = 6.533. To 2 significant figures, the mean is 6.5 mmol/L.", "Add the readings first. How many readings are there?"]
      ] },
    { k: "f171/4.2.2.choosing", p: "a4", t: "Which monitoring method suits the patient?",
      g: "Compare ways to monitor a patient, and give reasons that use facts about the patient.",
      h: ["Monitoring means repeating a measurement to see if a condition changes.", "Each method has benefits and limitations. The best choice depends on the patient.", "For each reason, link a feature of the method to a fact about the patient."],
      s: [
        ["i", "methods", "Four ways to monitor", [
          "A long-term condition, such as hypertension or diabetes, needs regular checks. The table compares four ways to do this."],
          null, { caption: "Four ways to monitor a patient", head: ["Method", "Benefit", "Limitation"], rows: [
            ["Visit to a clinic", "Trained staff take the reading. They can change the treatment.", "It shows one time only. The patient has to travel."],
            ["Readings at home", "There are many readings, and the patient is relaxed.", "The patient may forget, or may use the wrong method."],
            ["24-hour monitor", "It takes readings during the day and night.", "The cuff gets tight and can disturb sleep."],
            ["Continuous glucose monitor", "It shows each rise and fall, and gives a warning.", "A sensor stays on the skin. Many need a phone."]] }],
        ["c", "sleep-check", "A doctor wants to know if a patient’s blood pressure falls while he sleeps. Which method is best?", "A 24-hour monitor.",
          [["One reading at the clinic.", "This shows one time only, and he is awake."], ["Two readings a day at home.", "He would have to be awake to take a reading."], ["A continuous glucose monitor.", "This measures glucose, not blood pressure."]],
          "A 24-hour monitor takes readings while the patient is asleep.", "Which method can work while he is asleep?"],
        ["i", "fit", "Make each reason fit the patient", [
          "An exam question may describe a patient and ask you to choose a method. Find the facts about the patient. Then link each fact to a feature of the method.",
          "Example: Leah has type 1 diabetes. She often forgets to test her blood, and her glucose level can fall when she plays football.",
          "A weak reason: ‘A continuous glucose monitor is modern and easy.’",
          "A better reason: ‘Leah often forgets to test her blood. A continuous glucose monitor takes readings without her, so she does not have to remember.’"]],
        ["i", "pump", "A monitor that controls a pump", [
          "Some glucose monitors send their readings to an insulin pump. The pump then changes the dose of insulin. This is called a hybrid closed loop system.",
          "It helps to keep the blood glucose level in the normal range. The patient still has to enter meals, and to change the sensor."]],
        ["c", "pump-check", "A woman with type 1 diabetes often has a low blood glucose level at night. Which reason supports a hybrid closed loop system?", "It can reduce her insulin while she sleeps.",
          [["It cures type 1 diabetes over time.", "It manages the disease. Her pancreas still does not make insulin."], ["It works without a sensor on her skin.", "The system needs readings from a sensor."], ["It gives her glucose while she sleeps.", "The pump gives insulin. It does not give glucose."]],
          "The monitor finds that her glucose level is falling. The pump then gives less insulin.", "What does the pump control?"],
        ["w", "choose-written", "Mr Shah has hypertension. He lives alone, 30 miles from the clinic, and he is good at using his phone. Choose a way to monitor his blood pressure. Explain two reasons for your choice.",
          ["A suitable choice: readings at home (or a 24-hour monitor).", "He lives a long way from the clinic, so he does not have to travel for each reading.", "He is good at using his phone, so he can record the readings or send them to the clinic."],
          "I would choose readings at home. Mr Shah lives 30 miles from the clinic, so he would not have to travel for each reading. He is good at using his phone, so he could send his readings to the clinic.", "Find two facts about Mr Shah. Use one in each reason."]
      ] },
    { k: "f171/5.2.trials", p: "a5", t: "What makes a clinical trial fair?",
      g: "Explain why a trial needs a control group, a placebo and a large sample, and find the weaknesses in a plan.",
      h: ["A control group does not get the new treatment. It shows what happens without it.", "A placebo looks like the real medicine but has no drug in it.", "A large sample that represents the population gives results that apply to more patients."],
      s: [
        ["i", "groups", "Why are there two groups?", [
          "A clinical trial tests if a treatment works. If every patient gets the new medicine, you cannot tell what caused a change. Some patients get better with time. Some feel better because they expect to.",
          "So the patients are put into two groups. One group gets the new medicine. The control group gets a placebo or the usual treatment. A placebo looks the same as the medicine but has no drug in it.",
          "A computer puts each patient into a group at random. This makes the two groups similar, so the comparison is fair. The patients do not know which group they are in, so both groups expect the same result."]],
        ["c", "placebo-check", "Why does the control group get a placebo and not nothing at all?", "So that both groups expect the same result.",
          [["So that the control group also gets the drug.", "A placebo has no drug in it."], ["So that the control group gets better faster.", "The aim is a fair comparison, not a faster recovery."], ["So that fewer patients are needed.", "A placebo does not change the number of patients that are needed."]],
          "Patients who think that they have a medicine may feel better. With a placebo, this happens in both groups.", "What do patients expect when they take a tablet?"],
        ["i", "check", "Find the strengths and weaknesses", [
          "Some exam questions describe a plan for a trial. Use the table to check it."],
          null, { caption: "How to check a plan for a trial", head: ["Check", "Why it matters"], rows: [
            ["How many patients?", "In a small sample, one unusual result has a large effect."],
            ["Where are they from?", "Patients from one clinic may not represent all patients."],
            ["How long is it?", "A short trial may miss later effects."],
            ["How is the result measured?", "People describe pain differently. A measurement depends less on opinion."],
            ["What stays the same?", "If other treatments change as well, you cannot tell which one worked."]] }],
        ["c", "sample-check", "A trial of a new inhaler uses 400 patients. All of them are students at one university. What is the main weakness?", "The sample does not represent all patients.",
          [["The sample is too small.", "400 is a large sample. Look at who the patients are."], ["The patients are not all the same age.", "Students are similar in age. That is part of the problem."], ["The patients agreed to take part.", "Patients must give consent, so this is good practice."]],
          "Most students are young adults. The results may not apply to children or older people.", "Who is missing from this sample?"],
        ["w", "trial-written", "A company gives a new medicine for hay fever to 30 patients for one week. All of the patients know that it is new, and they all say that they feel better. Explain two weaknesses of this trial. Suggest an improvement for each one.",
          ["Weakness: there is no control group, so the patients may feel better for another reason.", "Improvement: give half of the patients a placebo, and choose them at random.", "Weakness: the sample is small, or the trial is short, so the results may not apply to other patients or to longer use.", "Improvement: use more patients from different places, or continue for longer."],
          "There is no control group, so the patients may feel better because they expect to. The company should give half of the patients a placebo. The sample is also small, so the results may not apply to other patients. The company should use more patients from several different clinics.", "Write two pairs: a weakness and an improvement, and then another weakness and its improvement."]
      ] }
  ]);
})();
