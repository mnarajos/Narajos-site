/* F171 investigation and monitoring lessons (4.1, 4.2.1 and 4.2.2 with its a4 copy) as one page that
   alternates teaching and questions. Only the opening check is GCSE level. New questions are drafts
   for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), [])
    .filter((figure, at, all) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(figure)) === at);

  // ------------------------------------------------------------ 4.1 choosing a measurement
  (function () {
    const k = kit.begin("f171/4.1");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const monitor = lesson.followup;
    monitor.reteach = "Compare the two methods by what each shows about its sample and what the family needs between visits. Then say what a change would prompt, and finish with a limit.";

    const pre = mc("pre", "", "What is the difference between a symptom and a measurement?", 2,
      "A symptom is reported by the person; a measurement records a specific feature.",
      [["A symptom is recorded by an instrument; a measurement is reported.", "That reverses them. The person reports a symptom."],
       ["A symptom is always serious; a measurement is always mild.", "Neither is defined by how serious it is."],
       ["They are the same thing described with different words.", "A symptom is reported, while a measurement records a feature."]],
      "A symptom is reported by the person. A measurement records a specific feature, such as oxygen saturation or airflow.",
      ["Who or what provides each piece of information?"], "Read the opening question and its answer.");

    const history = mc("history", "Recall", "Which method of examination involves tapping and judging the sound?", 1,
      "Percussion.",
      [["Inspection.", "Inspection means looking."],
       ["Palpation.", "Palpation means feeling."],
       ["Auscultation.", "Auscultation means listening to body sounds."]],
      "Inspection is looking, palpation is feeling, percussion is tapping and judging the sound, and auscultation is listening.",
      ["Which word names tapping?"], "Go back to the paragraph on the medical history.");

    const initial = [
      mc("systolic", "Recall", "A cuff reading is 128/76 mmHg. What does the 128 show?", 0,
        "Systolic pressure, when the ventricles contract.",
        [["Diastolic pressure, between contractions.", "Diastolic pressure is the second number."],
         ["The pulse rate, in beats per minute.", "A blood pressure value is not a pulse rate."],
         ["The mean pressure over a whole day.", "A single reading is not a daily mean."]],
        "The first number is systolic pressure, when the ventricles contract. The second is diastolic pressure, between contractions.",
        ["Which number is recorded first?"], "Go back to the cuff reading."),
      mc("single", "Interpret", "Why is one blood pressure reading limited?", 3,
        "Rest, position and cuff fit can all change it.",
        [["Blood pressure never changes between readings.", "Conditions of measurement can change a reading."],
         ["A cuff cannot measure pressure at all.", "A cuff gives an objective pressure reading."],
         ["Systolic pressure cannot be recorded in clinic.", "Systolic pressure is recorded alongside diastolic."]],
        "A single reading is affected by conditions such as rest, position and cuff fit, so one value is only part of the picture.",
        ["What might differ between two readings?"], "Go back to the cuff reading."),
      mc("bmi", "Apply", "A fictional adult has mass 90 kg and height 1.50 m. Which BMI and limit are correct?", 2,
        "40 kg/m²; it does not separate fat from muscle.",
        [["60 kg/m²; found without squaring the height.", "Height must be squared before dividing."],
         ["40 kg/m²; it shows that the person has a disease.", "BMI does not diagnose disease."],
         ["135 kg/m²; found by multiplying mass by height.", "BMI divides mass by height squared."]],
        "Square the height first: 1.50 × 1.50 = 2.25 m². BMI is ⟦90|2.25⟧ = 40 kg/m². It puts mass in context of height but does not distinguish fat from muscle or diagnose disease.",
        ["Square the height first, then divide."], "Go back to the BMI example."),
      mc("temperature", "Evaluate", "A thermometer reads high. Which statement is supported?", 1,
        "The reading is objective but does not show why the person is feverish.",
        [["The cause of the fever is established.", "A temperature does not identify a cause."],
         ["The measurement is as subjective as a symptom reported by the person.", "A thermometer reading is objective."],
         ["The reading proves that an infection is the cause of the temperature.", "Many causes can raise temperature."]],
        "Temperature is an objective measurement, but by itself it cannot establish why someone feels feverish.",
        ["What can a temperature show, and what can it not?"], "Go back to the paragraph on initial measurements.")
    ];

    const tools = [
      mc("peak", "Apply", "A pupil wants the highest flow reached during a forced breath out. Which readout answers that question?", 0,
        "Peak expiratory flow.",
        [["The percentage of haemoglobin carrying oxygen.", "That describes oxygen saturation."],
         ["The total volume of air breathed out.", "Total volume is a different variable from peak flow."],
         ["The pressure inside the arteries.", "That is blood pressure, not airflow."]],
        "Peak expiratory flow estimates the greatest flow during a forced breath out. Separate the amount of air from its rate of movement.",
        ["Separate the amount of air from its rate of movement."], "Go back to the paragraph on peak flow."),
      mc("pulse", "Recall", "A pulse oximeter shows 94%. What does this estimate?", 3,
        "The percentage of haemoglobin carrying oxygen.",
        [["The volume of air breathed out in one second.", "That would need spirometry."],
         ["The greatest flow during a forced breath out.", "That is peak expiratory flow."],
         ["The concentration of oxygen in the air.", "The reading concerns haemoglobin in the person."]],
        "Pulse oximetry estimates the percentage of haemoglobin carrying oxygen.",
        ["What does the sensor shine light through?"], "Go back to the paragraph on pulse oximetry."),
      mc("limit", "Interpret", "Saturation falls during a walk. What can the reading not show?", 1,
        "Why it fell, or how much air was exhaled.",
        [["That a measurement was made at all.", "The reading does show a measurement."],
         ["The percentage of haemoglobin carrying oxygen.", "That is what the estimate shows."],
         ["That the value differs from the earlier one.", "A comparison with the earlier value is possible."]],
        "Saturation gives no direct measure of expiratory flow or of the cause of a change.",
        ["What does the instrument measure?"], "Go back to the paragraph on pulse oximetry.")
    ];

    const further = [
      mc("tissue", "Apply", "A scan shows an altered area. Which further test addresses whether the tissue itself has changed?", 2,
        "Examining a biopsy sample under a microscope.",
        [["Repeating the scan with the same settings.", "A repeat shows the same area. It does not examine the tissue."],
         ["Taking a second blood pressure reading.", "Blood pressure does not examine tissue."],
         ["Calculating a body mass index.", "BMI does not address the tissue itself."]],
        "An image can show an area of altered tissue. Examining a sample from that area under a microscope addresses whether the tissue itself has changed.",
        ["Which test looks at the tissue directly?"], "Go back to the paragraph on further tests."),
      mc("biopsy", "Evaluate", "Which is a limit of a biopsy result?", 0,
        "The sample represents only the site taken.",
        [["It cannot show the tissue structure at all.", "A biopsy examines the tissue itself."],
         ["It is the same as an image of the area.", "A sample differs from an image."],
         ["It always identifies the cause of every symptom.", "A single sample cannot do that."]],
        "A biopsy gives a sample of tissue for examination, but the sample represents only the site taken.",
        ["What part of the tissue was sampled?"], "Go back to the table of investigations."),
      mc("blood-test", "Evaluate", "A blood test shows an abnormal level. Which statement is justified?", 3,
        "The level may have several causes, so context is needed.",
        [["The level identifies a single cause.", "An abnormal level may have several causes."],
         ["The test is useless unless it is followed by a biopsy.", "A blood test provides useful evidence of its own."],
         ["The test measures the symptoms that the person has reported.", "A blood test measures a chosen count or concentration."]],
        "A blood test gives a chosen cell count or substance concentration. An abnormal level may have several causes.",
        ["How many things might change a level?"], "Go back to the table of investigations.")
    ];

    const recap = [
      mc("volume", "Apply", "Two people have the same peak flow but may differ in how much air they breathe out in the first second. Which measurement addresses that?", 1,
        "Spirometry, which records volume over time.",
        [["A second peak-flow reading.", "That repeats the same variable."],
         ["Pulse oximetry, which estimates saturation.", "Saturation is not exhaled volume."],
         ["A cuff reading of blood pressure.", "Blood pressure is not exhaled volume."]],
        "Spirometry can provide volume. A peak-flow reading reports an instant of highest flow, which could be similar even if the first-second volumes differ.",
        ["Which variable is the target?"], "Go back to the worked example."),
      mc("walking", "Apply", "Two records have the same maximum expiratory flow. An investigator asks whether the percentage of oxygenated haemoglobin fell during walking. Which choice fits?", 2,
        "Pulse oximetry; it shows neither the cause nor how much air is exhaled.",
        [["Peak flow; it shows the cause of any change in saturation.", "Peak flow does not measure saturation."],
         ["Pulse oximetry; it shows how much air is exhaled in each breath.", "Saturation gives no direct measure of exhaled volume."],
         ["Spirometry; it estimates the oxygen saturation of the blood.", "Spirometry records volume and flow."]],
        "Pulse oximetry estimates oxygen saturation. Comparable readings before and during walking can show whether the estimate changed, but saturation does not establish the cause or how much air is exhaled.",
        ["Name the variable, then the limit."], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "history", heading: "Start with the medical history", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "history", q: history },
      { type: "input", key: "initial", heading: "Initial measurements", paragraphs: [lesson.explain[1], lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 1).concat(fig(lesson.explainDiagrams, 2)) },
      { type: "set", id: "initial", heading: "Read what a measurement shows", reteachInput: "initial", qs: initial },
      { type: "input", key: "tools", heading: "Breathing and oxygen measurements", paragraphs: [lesson.explain[3]], dataTable: true, figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "set", id: "tools", heading: "Choose the readout", reteachInput: "tools", qs: tools },
      { type: "input", key: "further", heading: "Further tests", paragraphs: [lesson.explain[4]], table: true, figures: () => fig(lesson.explainDiagrams, 4) },
      { type: "set", id: "further", heading: "Match the test to the question", reteachInput: "further", qs: further },
      { type: "input", key: "worked", heading: "Matching the variable to the question", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "plan", heading: "Planning monitoring after a diagnosis", paragraphs: [lesson.explain[5]] },
      { type: "ask", id: "monitor", heading: "Try it yourself", q: monitor }
    ]);
  })();

  // ------------------------------------------------------------ 4.2.1 screening outcomes and monitoring needs
  (function () {
    const k = kit.begin("f171/4.2.1");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const pilot = { caption: "Fictional pilot screening and follow-up", compactScreening: true, head: lesson.table.head, rows: [["Positive", "10", "9"], ["Negative", "4", "57"]] };
    const other = { caption: "A different fictional screening programme", compactScreening: true, head: lesson.table.head, rows: [["Positive", "7", "17"], ["Negative", "3", "47"]] };
    const withTable = (q, table) => Object.assign(q, { table });
    const count = lesson.followup;
    const countRight = count.options[count.answer][0];

    const pre = mc("pre", "", "What does a positive screening result tell you?", 3,
      "The person is flagged for further assessment.",
      [["The person definitely has the condition.", "A screen flags a higher chance. A separate assessment establishes the condition."],
       ["The person definitely does not have the condition.", "A positive screen points towards further assessment."],
       ["The person needs no further assessment.", "A positive result is followed up."]],
      "The screen reports positive or negative. A separate diagnostic assessment establishes whether the condition is present.",
      ["Does a screen give the final answer?"], "Read the opening question and its answer.");

    const cells = [
      withTable(mc("missed", "Apply", "A service wants to review people who had the condition but were missed. Which cell and count give this group?", 1,
        "Negative / condition present: 4.",
        [["Positive / condition absent: 9.", "Those people were flagged although they did not have the condition."],
         ["Negative / condition absent: 57.", "Those people were correctly screened as negative."],
         ["Positive / condition present: 10.", "Those people were correctly flagged."]],
        "Start at the row for a screen that failed to flag the person, then choose the column where assessment finds the condition. That is Negative / condition present.",
        ["Find the row for a screen that failed to flag the person.", "Then choose the column where assessment finds the condition."], "Go back to how to read the table."), pilot),
      withTable(mc("flagged", "Apply", "Which count shows people who were flagged although they did not have the condition?", 2,
        "Positive / condition absent: 9.",
        [["Negative / condition present: 4.", "Those people had the condition and were missed."],
         ["Positive / condition present: 10.", "Those people were flagged and the screen agreed with assessment."],
         ["Negative / condition absent: 57.", "Those people were correctly screened as negative."]],
        "People flagged although they did not have the condition are in Positive / condition absent. These are false positives.",
        ["Start in the positive row."], "Go back to how to read the table."), pilot),
      withTable(mc("agree", "Interpret", "Which two cells show the screen agreeing with the diagnostic assessment?", 0,
        "Positive / present and negative / absent.",
        [["Positive / absent and negative / present.", "Those cells show the screen disagreeing with assessment."],
         ["Positive / present and positive / absent.", "One of these disagrees with assessment."],
         ["Negative / present and negative / absent.", "One of these disagrees with assessment."]],
        "A screen result is true when it agrees with the diagnostic assessment and false when it disagrees.",
        ["Which cells have matching results?"], "Go back to how to read the table."), pilot)
    ];

    const worked = [
      mc("fp", "Apply", "In the worked table, which count is the false positives?", 1,
        "12, positive screens with the condition absent.",
        [["18, positive screens with the condition present.", "That count is the true positives."],
         ["2, negative screens with the condition present.", "That count is the false negatives."],
         ["68, negative screens with the condition absent.", "That count is the true negatives."]],
        "False positives are positive screens where assessment finds the condition absent. In the worked table that is 12.",
        ["Positive row, condition absent column."], "Go back to the worked example."),
      withTable(mc("claim", "Evaluate", "A leaflet says most positive screens in this fictional group were confirmed. Which comparison justifies or corrects the claim?", 0,
        "Correct it: only 7 of 24 positive screens were confirmed.",
        [["Keep it: 7 of the 10 people with the condition screened positive.", "That uses the people with the condition, not the positive screens."],
         ["Correct it: 3 of 50 negative screens were missed.", "That compares the negative screens, not the positive ones."],
         ["Keep it: 47 of 50 negative screens were correct.", "That concerns the negative screens."]],
        "The claim concerns positive screens, so use the positive row: 7 + 17 = 24, of which 7 were confirmed. Use the whole relevant row or column for a proportion.",
        ["Which set of people belongs in the denominator of the leaflet’s claim?"], "Go back to the worked example."), other),
      mc("count", "Calculate", count.prompt, 2,
        countRight,
        count.options.filter((o, i) => i !== count.answer).concat([["22", "Subtract the confirmed cases from the positive screens."]]).slice(0, 3),
        count.explanation, count.hints, "Go back to the worked example.")
    ];

    const purpose = [
      mc("ward", "Apply", "A ward repeatedly checks oxygen saturation during an acute illness. What is the purpose?", 1,
        "To detect deterioration promptly.",
        [["To confirm a chronic disease for the first time.", "The repeated checks follow change during the illness."],
         ["To find well people who need a screening invitation.", "The patient is already ill, so this is not screening."],
         ["To replace the need for other assessment.", "A saturation value alone does not establish a cause."]],
        "During the acute illness, repeated observations can reveal a rapid change and prompt assessment.",
        ["Is the aim to find disease or follow change?"], "Go back to the table of contexts."),
      mc("growth", "Apply", "Successive heights are plotted on a growth chart. Why is this useful?", 3,
        "A change in growth pattern can prompt assessment, unlike one height.",
        [["A single height always shows that there is a growth problem.", "A single height alone may raise little concern."],
         ["The heights show the cause of any change in growth.", "A growth chart shows a pattern. It does not show the cause."],
         ["The chart replaces the need for diagnostic assessment.", "A pattern can prompt assessment but does not replace it."]],
        "Plotting successive heights shows a pattern. A change in growth pattern can prompt assessment even when one height alone would raise little concern.",
        ["What does a series show that one value does not?"], "Go back to the table of contexts."),
      mc("aaa", "Apply", "Ultrasound can find a widened aorta before symptoms appear. What does its diameter help to decide?", 0,
        "The follow-up needed.",
        [["The cause of the widening.", "The diameter is a measurement. It does not show the cause."],
         ["Whether the person is a smoker.", "Ultrasound does not record this."],
         ["The person’s blood pressure.", "Ultrasound of the aorta does not measure it."]],
        "Older men have a higher risk of abdominal aortic aneurysm. The diameter helps determine follow-up.",
        ["What would you do next with the measurement?"], "Go back to the table of contexts.")
    ];

    const explainNeeds = mc("needs", "Link", "After a diabetes admission, a clinic reviews the glucose record over time. Why use this check after the saturation checks?", 2,
      "A glucose record shows a pattern relevant to ongoing diabetes care.",
      [["Saturation values show how well the diabetes is being managed.", "A saturation value does not show glucose control."],
       ["The glucose record shows the cause of the earlier infection.", "A glucose record does not establish the cause of an infection."],
       ["Monitoring must stop as soon as the person leaves hospital.", "Monitoring needs change but may continue."]],
      "Later, a glucose record can show a pattern relevant to ongoing diabetes care. The team adjusts measurements and timing to the current need.",
      ["What does each check measure?"], "Go back to the model on monitoring needs.");

    const apply = {
      prompt: "A fictional child has asthma and a ward patient has an acute infection. Explain why a peak-flow diary suits one and hourly saturation checks suit the other, and give one limit of a single reading.",
      points: ["The diary compares peak flow and symptoms over time in a long-term condition, so a pattern can be seen between clinic visits.",
        "Hourly saturation checks during an acute illness can reveal a rapid change and prompt assessment promptly.",
        "A single reading is one moment. A saturation or peak-flow value alone does not establish its cause."],
      explanation: "Acute illness and chronic disease need different monitoring: a ward tracks changes promptly, while a clinic compares measurements and symptoms over time. One value never establishes a cause.",
      hints: ["Say what each check is for, then what a single value cannot show."],
      reteach: "Name the purpose of each check first. Then give the limit of one reading and what would help."
    };

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "read", heading: "Reading a screening table", paragraphs: [lesson.explain[0]], dataTable: true, figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "cells", heading: "Find the group", reteachInput: "read", qs: cells },
      { type: "input", key: "worked", heading: "Worked example: four outcomes", paragraphs: lesson.model, dataTable: true },
      { type: "set", id: "recap", heading: "Use the relevant group", reteachInput: "worked", qs: worked },
      { type: "input", key: "contexts", heading: "Who needs a check, and why?", table: true },
      { type: "set", id: "contexts", heading: "Match the check to its purpose", reteachInput: "contexts", qs: purpose },
      { type: "input", key: "needs", heading: lesson.afterComparison.heading.replace(/^Model: /, "Worked example: "), paragraphs: lesson.afterComparison.lines },
      { type: "ask", id: "needs", q: explainNeeds },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ 4.2.2 (and a4, the same lesson): credible trends
  (function () {
    const k = kit.begin("f171/4.2.2");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const guided = [].concat(lesson.guided)[0];
    const peakTable = lesson.apply.table;
    const apply = lesson.apply;
    apply.reteach = "Pick the weeks you trust first, and say why. Then say what could explain the odd week, and what you would check next.";
    const trend = lesson.followup;

    const pre = mc("pre", "", "How do repeatability and accuracy differ?", 0,
      "Readings can agree with each other yet differ from a trusted reference.",
      [["Repeatability means that the reading is always correct.", "Repeatable readings can all be wrong in the same way."],
       ["Accuracy means only that the readings agree with each other.", "Accuracy compares a reading with a trusted reference."],
       ["They always mean exactly the same thing as each other.", "Good repeatability can occur with poor accuracy."]],
      "Repeated measurements may agree with one another but still differ from a trusted reference, showing good repeatability and poor accuracy.",
      ["Can a faulty instrument still give agreeing readings?"], "Read the opening question and its answer.");

    const checks = [
      mc("missing", "Recall", "A reading is missing from a set. How should it be treated?", 2,
        "As unknown, with a mean using only the observed readings.",
        [["As normal, because the other readings are close.", "A missing value is unknown, not normal."],
         ["As zero when the mean is being calculated.", "Zero would distort the mean."],
         ["As evidence that the measurement was accurate enough.", "A missing value gives no such evidence."]],
        "A missing value is unknown. Any mean uses the observed readings and states that one is missing.",
        ["Is a missing value a known value?"], "Go back to the checks before inferring change."),
      mc("offset", "Interpret", "An instrument reads 8 mmHg high every time. Which statement is correct?", 1,
        "Many readings can remain consistently inaccurate.",
        [["Taking many readings removes the error.", "A constant offset remains in every reading."],
         ["The error shows up as random scatter.", "A constant offset is consistent, not random."],
         ["The readings must be very different from each other.", "Readings can agree closely and still carry an offset."]],
        "A consistent instrument offset can remain even when many readings are taken.",
        ["Does averaging remove an error shared by every reading?"], "Go back to the checks before inferring change."),
      mc("variation", "Interpret", "Two readings differ by 1 mmHg under the same conditions. What is the most likely explanation?", 3,
        "Normal variation.",
        [["A real change in the underlying condition.", "A very small difference may be normal variation."],
         ["A failure of the cuff.", "Nothing suggests an equipment failure."],
         ["A missing value in the record.", "Both values were recorded."]],
        "Small differences can reflect normal variation.",
        ["How large is the difference?"], "Go back to the checks before inferring change.")
    ];

    const worked = [
      mc("conditions", "Interpret", "Visit 2 readings near 146 mmHg were taken just after walking. What does the difference from visit 1 show?", 1,
        "It does not isolate a change in resting pressure.",
        [["Resting pressure has risen by about 11 mmHg.", "The conditions differed, so this is not a like-for-like comparison."],
         ["The cuff has failed.", "Nothing shows a failure of the cuff."],
         ["Visit 1 readings were wrong.", "Visit 1 was taken under the agreed resting conditions."]],
        "The person rested at visit 1 and had just walked at visit 2. The higher readings do not isolate a change in resting pressure.",
        ["Were the conditions the same at both visits?"], "Go back to the worked example."),
      withTableless(mc("guided", "Evaluate", guided.prompt, 0,
        guided.options[guided.answer][0],
        guided.options.filter((o, i) => i !== guided.answer).concat([["The two readings are different from each other, so the cuff is working properly.", "Close readings and an offset can occur together."]]).slice(0, 3),
        guided.explanation, guided.hints, "Go back to the worked example.")),
      mc("visit3", "Interpret", "Visit 3 readings are 135 and 134 mmHg, with one missing. Which comparison is fair?", 2,
        "With visit 1: both were rested, so the readings are comparable.",
        [["With visit 2: the numbers are higher.", "Visit 2 had different conditions."],
         ["With visit 2: the numbers are different.", "Visit 2 was taken just after walking."],
         ["With none: a missing value makes any comparison invalid.", "The two observed readings can still be compared."]],
        "The comparable rested readings at visit 3 sit close to visit 1. Any mean for that visit uses the two observed readings.",
        ["Which visits had the same conditions?"], "Go back to the worked example.")
    ];

    const recap = [
      mc("trend", "Evaluate", trend.prompt, 1,
        trend.options[trend.answer][0],
        trend.options.filter((o, i) => i !== trend.answer).concat([["The cause is the cuff, because the readings changed.", "A change does not identify the cause."]]).slice(0, 3),
        trend.explanation, trend.hints, "Go back to the worked example."),
      mc("method", "Apply", "A peak-flow diary records three attempts and uses the highest valid reading. What else should be noted?", 0,
        "The time, technique, symptoms and any inhaler use.",
        [["Only the highest value, with nothing else.", "Conditions help to interpret the reading."],
         ["Only whether the person felt well.", "A measurement is recorded alongside symptoms, not instead of them."],
         ["Nothing, since the device records everything.", "The person records the conditions."]],
        "Note the time, technique, symptoms and when any inhaler was used. A change after an inhaler does not by itself establish its cause.",
        ["What could affect the reading?"], "Go back to the peak-flow paragraph.")
    ];

    function withTableless(q) { return q; }

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "checks", heading: "Check before inferring change", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "checks", heading: "Judge the measurement", reteachInput: "checks", qs: checks },
      { type: "input", key: "worked", heading: "Worked example: repeated blood pressure readings", paragraphs: lesson.model, dataTable: true, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "worked", heading: "Compare like with like", reteachInput: "worked", qs: worked },
      { type: "input", key: "methods", heading: "What each monitoring method can tell us", paragraphs: [lesson.explain[1]], table: true },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "methods", qs: recap },
      { type: "input", key: "paragraph", heading: lesson.writing.title, paragraphs: [lesson.writing.prompt].concat(lesson.writing.responses.map(r => r[0] + ": " + r[1]), lesson.writing.compare || []) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: Object.assign(apply, { table: peakTable }) }
    ]);
  })();
})();
