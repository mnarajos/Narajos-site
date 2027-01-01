/* F170 and F171: six short lessons on maths skills that the specification names (Appendix D) and Learn did not teach (24 December 2026).
   F170: M0.2 standard form, M1.4 order of magnitude, M1.5 uncertainty, M0.4 estimates, M3.3 and M3.4 straight lines, M2.1 proportional, M3.2 and M3.6 graph shapes.
   F171: M1.2 mean, median and mode, M3.3 y = mx + c. Revise and Challenge questions: maths-skills-revise.js.
   Builder and step format: gap-lesson-kit.js. Contexts and data are our own. */
(function () {
  "use strict";
  if (!window.KeystoneGapLessons) return;
  const F = window.KeystoneGapFigure, hb = "/human-biology/";
  const diffusion = caption => F(hb + "f170-diffusion-line.svg", 330, 310, "Graph of dye concentration in millimoles per litre against time in minutes. Six crosses lie close to a straight line. The line meets the vertical axis at 4 and passes through 8 at 2 minutes and 20 at 8 minutes.", caption);
  const urea = caption => F(hb + "f171-urea-line.svg", 330, 310, "Graph of blood urea in millimoles per litre against days since dialysis. Seven crosses lie close to a straight line. The line meets the vertical axis at 8 and rises to 23 at 3 days.", caption);
  const sketches = caption => F(hb + "f170-four-sketches.svg", 330, 330, "Four sketch graphs with no numbers. In sketch 1, a straight line rises from the corner. In sketch 2, a curve rises and then levels off. In sketch 3, a curve rises more and more steeply. In sketch 4, a curve rises to a peak and then falls.", caption);
  window.KeystoneGapLessons([
    { k: "f170/1.1.2.powers", p: "1.1.2", t: "How do you compare sizes in powers of 10?",
      g: "Write very small sizes in standard form, and say how many orders of magnitude larger one size is than another.",
      h: ["In standard form, the first number is from 1 up to 10. It is multiplied by a power of 10, such as 2 × 10⁻⁶.", "One order of magnitude means 10 times larger. Two orders of magnitude means 100 times larger.", "To find how many times larger, divide the larger size by the smaller size. Use the same unit."],
      s: [
        ["i", "form", "Write small sizes in standard form", [
          "Cells and viruses are very small. Scientists write their sizes in standard form, so that they do not have to write a long row of zeros.",
          "The first number is 1 or more, but less than 10. Then multiply by a power of 10.",
          "5000 = 5 × 10³",
          "0.005 = 5 × 10⁻³",
          "The power shows how many places the digits move. A negative power means that the number is less than 1."]],
        ["c", "form-check", "A red blood cell is 0.000007 m wide. How do you write this in standard form?", "7 × 10⁻⁶ m",
          [["7 × 10⁶ m", "This is 7,000,000 m. A size smaller than 1 has a negative power."], ["7 × 10⁻⁵ m", "Count again. The 7 is in the sixth place after the decimal point."], ["0.7 × 10⁻⁵ m", "The first number must be 1 or more, but less than 10."]],
          "The 7 is in the sixth place after the decimal point, so the power is −6.", "Is the size more or less than 1? In which place after the decimal point is the 7?"],
        ["i", "order", "Orders of magnitude", [
          "An order of magnitude is a power of 10. If one object is 10 times larger than another, it is one order of magnitude larger. If it is 100 times larger, it is two orders of magnitude larger.",
          "The table gives approximate sizes. From a bacterium to an egg cell, the power goes from −6 to −4. The difference is 2, so an egg cell is two orders of magnitude larger."],
          null, { caption: "Approximate sizes in metres", head: ["Object", "Size", "Standard form"], rows: [["Virus", "100 nm", "1 × 10⁻⁷ m"], ["Bacterium", "1 µm", "1 × 10⁻⁶ m"], ["White blood cell", "10 µm", "1 × 10⁻⁵ m"], ["Egg cell", "100 µm", "1 × 10⁻⁴ m"]] }],
        ["c", "order-check", "Use the table. How many orders of magnitude larger is a white blood cell than a virus?", "Two",
          [["One", "The power goes from −7 to −5. This is a difference of 2."], ["Twelve", "Do not add the powers. Find the difference between −7 and −5."], ["One hundred", "It is 100 times larger. 100 is 10², so this is two orders of magnitude."]],
          "The power goes from −7 to −5. The difference is 2, so the cell is 10², or 100, times larger.", "What are the two powers? What is the difference between them?"],
        ["i", "times", "Calculate how many times larger", [
          "Divide the larger size by the smaller size. Both sizes must be in the same unit.",
          "Example: a cell is 3 × 10⁻⁵ m wide. A bacterium is 1.5 × 10⁻⁶ m wide.",
          "Times larger = ⟦larger size|smaller size⟧",
          "Times larger = ⟦0.00003|0.0000015⟧",
          "Times larger = 20",
          "On a calculator, use the ×10ˣ key to type a number in standard form. 20 is between 10 and 100, so the cell is more than one order of magnitude larger."]],
        ["c", "times-check", "A cell is 4 × 10⁻⁵ m long. A ribosome is 2 × 10⁻⁸ m wide. How many times larger is the cell?", "2000",
          [["200", "Check the powers. From −8 to −5 is a difference of 3, so multiply by 1000."], ["2", "This divides 4 by 2 only. Use the powers of 10 as well."], ["0.0005", "This divides the smaller size by the larger size."]],
          "Divide 4 by 2 to get 2. The powers differ by 3, so multiply by 10³. The answer is 2 × 1000 = 2000.", "Divide 4 by 2 first. Then find the difference between the powers."],
        ["w", "powers-written", "A virus is 200 nm long. A human egg cell is 0.1 mm wide. Write both sizes in metres, in standard form. Then calculate how many times larger the egg cell is.",
          ["The virus is 2 × 10⁻⁷ m long.", "The egg cell is 1 × 10⁻⁴ m wide.", "The egg cell is 500 times larger."],
          "The virus is 2 × 10⁻⁷ m long. The egg cell is 1 × 10⁻⁴ m wide. Divide 0.0001 by 0.0000002 to get 500, so the egg cell is 500 times larger.", "1 nm = 10⁻⁹ m, and 1 mm = 10⁻³ m."]
      ] },
    { k: "f170/1.1.2.uncertainty", p: "1.1.2", t: "How can you check a measurement and a calculation?",
      g: "Find the percentage uncertainty of one measurement or of a calculated value, and use an estimate to check an answer.",
      h: ["Resolution is the smallest change an instrument can show. Use the uncertainty given for the measurement.", "Percentage uncertainty: divide the uncertainty by the measurement, then multiply by 100%. For products and quotients, adding small percentage uncertainties estimates the maximum percentage uncertainty.", "To estimate an answer, round each number to 1 significant figure first."],
      s: [
        ["i", "percent", "Percentage uncertainty", [
          "A ruler has marks 1 mm apart. Reading each edge to the nearest mark gives a rounding uncertainty of ±0.5 mm per edge. When you subtract the two readings, the width can be out by up to 1 mm.",
          "The percentage uncertainty shows how large this is compared with the measurement. The equation is:",
          "⟦uncertainty|measurement⟧ × 100%",
          "Example: a student measures the image of a cell with this ruler. The image is 40 mm wide.",
          "⟦1|40⟧ × 100% = 2.5%",
          "If the image is only 8 mm wide, the percentage uncertainty is 12.5%. So it is better to measure a large image."]],
        ["c", "percent-check", "A patient’s mass is 50.0 kg. The stated uncertainty is ±0.5 kg. What is the percentage uncertainty?", "1%",
          [["0.01%", "Multiply by 100% at the end."], ["25%", "This multiplies the two numbers. Divide the uncertainty by the mass."], ["100%", "This divides the mass by the uncertainty. Divide the uncertainty by the mass."]],
          "Divide 0.5 by 50.0 to get 0.01. Then multiply by 100% to get 1%.", "Which number is the uncertainty? Which number is the measurement?"],
        ["i", "difference", "The uncertainty of a change", [
          "Sometimes you subtract one reading from another. If the errors act in opposite directions, their effects on the difference add. Add the absolute uncertainties to find the maximum uncertainty.",
          "Example: a patient’s temperature rises from 37.9 °C to 38.4 °C. Each reading has an uncertainty of ± 0.1 °C.",
          "Change = 38.4 − 37.9 = 0.5 °C",
          "Uncertainty = 0.1 + 0.1 = 0.2 °C",
          "The change is larger than its uncertainty, so the temperature did rise."]],
        ["i", "combine", "The uncertainty when you multiply or divide", [
          "For a product or quotient, estimate the maximum percentage uncertainty by adding the two percentage uncertainties. This approximation works well for small percentages.",
          "Example: a patient drinks 400 cm³ of water in 8 minutes. The uncertainty is 1% for the volume and 2% for the time.",
          "Rate = ⟦400|8⟧",
          "Rate = 50 cm³ per minute",
          "Estimated maximum uncertainty = 1% + 2% = 3%",
          "If you square a measurement, you multiply it by itself. So you add its percentage uncertainty twice. If the radius of a circle has an uncertainty of 4%, the estimated maximum uncertainty in its area is about 8%."]],
        ["c", "combine-check", "Magnification is the image size divided by the actual size. The uncertainty is 2% for the image size and 5% for the actual size. Estimate the maximum percentage uncertainty of the magnification.", "7%",
          [["3%", "Do not subtract the uncertainties, even when you divide the measurements."], ["2.5%", "Do not divide the uncertainties. Add the two percentages."], ["10%", "Do not multiply the uncertainties. Add the two percentages."]],
          "You divide the measurements, but you add their percentage uncertainties: 2% + 5% = 7%.", "Each measurement brings its own uncertainty. What do you do with the two percentages?"],
        ["i", "estimate", "Estimate to check your answer", [
          "An estimate shows if an answer is sensible. Round each number to 1 significant figure, and then calculate.",
          "Example: a patient takes 19 breaths per minute. Each breath is 480 cm³. What volume does he breathe in each minute?",
          "Estimate = 20 × 500 = 10,000 cm³",
          "Exact answer = 19 × 480 = 9120 cm³",
          "9120 is close to 10,000, so the answer is sensible. An answer of 912 or 91,200 would show a mistake."]],
        ["c", "estimate-check", "A heart beats 72 times per minute and pumps 68 cm³ of blood with each beat. Which is the best estimate of the volume pumped each minute?", "70 × 70 = 4900 cm³",
          [["70 + 70 = 140 cm³", "Multiply the number of beats by the volume of each beat. Do not add them."], ["100 × 100 = 10,000 cm³", "Round to 1 significant figure. 72 and 68 both round to 70."], ["7 × 7 = 49 cm³", "72 rounds to 70, not to 7. Keep the size of the number."]],
          "72 and 68 both round to 70. The exact answer is 4896 cm³, so the estimate is close.", "What is 72 to 1 significant figure?"],
        ["w", "uncertainty-written", "A student measures the image of a cell with a ruler. The image is 25 mm wide, and the uncertainty is ± 1 mm. Calculate the percentage uncertainty. Then describe one way to make it smaller.",
          ["% uncertainty = ⟦1|25⟧ × 100%", "4%", "Measure a larger image (a higher magnification), or use an instrument that measures smaller lengths."],
          "Divide 1 by 25 and multiply by 100% to get 4%. The student could use a higher magnification, so that the image is larger. Then the same uncertainty is a smaller part of the measurement.", "Divide the uncertainty by the measurement. What happens to this fraction if the image is larger?"]
      ] },
    { k: "f170/1.1.4.linegraph", p: "1.1.4", t: "How do you read a straight-line graph?",
      g: "Find the slope and the intercept of a straight line, and say what they mean.",
      h: ["The intercept is the value of y where the line meets the y-axis. It is often the value at the start.", "The slope shows how much y changes when x increases by 1. On a graph against time, the slope is a rate.", "A straight line has the equation y = mx + c. The slope is m and the intercept is c."],
      s: [
        ["i", "intercept", "The intercept", [
          "Scientists put a model cell in a solution of dye. The dye moves in through the membrane by diffusion. The graph shows the concentration of dye inside the model cell.",
          "The crosses are the results. The straight line is the line of best fit. It goes as close as possible to all of the crosses.",
          "The intercept is the value where the line meets the y-axis. Here it is 4 mmol/L. This was the concentration at the start, when the time was zero."],
          [diffusion("Diffusion of a dye into a model cell. Example data.")]],
        ["c", "intercept-check", "A graph shows the mass of glucose in a cell against time in minutes. The line meets the y-axis at 15 mg. What does the 15 mean?", "There were 15 mg of glucose at the start.",
          [["The mass went up by 15 mg each minute.", "This describes the slope. The intercept is the value at time zero."], ["The experiment lasted for 15 minutes.", "The y-axis shows the mass, not the time."], ["The largest mass of glucose was 15 mg.", "The line can go above the intercept. It is the value at the start."]],
          "At the y-axis, the time is zero. So the intercept is the mass at the start.", "What is the time where the line meets the y-axis?"],
        ["i", "slope", "The slope", [
          "The slope is also called the gradient. Choose two points on the line that are far apart. Use the line, not the crosses.",
          "Slope = ⟦change in y|change in x⟧",
          "Look at the graph again. The line passes through 8 mmol/L at 2 minutes and 20 mmol/L at 8 minutes.",
          "Change in y = 20 − 8 = 12",
          "Change in x = 8 − 2 = 6",
          "Slope = ⟦12|6⟧ = 2",
          "The unit is mmol/L per minute. So the concentration rises by 2 mmol/L each minute. This is the rate of diffusion."]],
        ["c", "slope-check", "A straight line passes through 5 at 0 minutes and 35 at 10 minutes. What is the slope?", "3 per minute",
          [["3.5 per minute", "This divides 35 by 10. Find the change in y first: 35 − 5."], ["30 per minute", "This is the change in y. Now divide it by the change in x."], ["0.33 per minute", "This divides the change in x by the change in y."]],
          "The change in y is 35 − 5 = 30. The change in x is 10 minutes. Divide 30 by 10 to get 3 per minute.", "How much does y change? How much does x change?"],
        ["i", "equation", "The equation y = mx + c", [
          "Every straight line has an equation. In y = mx + c, m is the slope and c is the intercept. For the graph of dye:",
          "y = 2x + 4",
          "To find the concentration after 7 minutes, put 7 in place of x:",
          "y = 2 × 7 + 4 = 18 mmol/L",
          "Sometimes a straight line starts at zero. Then y is proportional to x. If x doubles, y doubles. The symbol is ∝, so you can write y ∝ x."]],
        ["w", "line-written", "Scientists test a second model cell. The equation of its line is y = 0.5x + 4. The first model cell has the equation y = 2x + 4. Compare the two lines. Then suggest one difference between the two membranes.",
          ["Both lines have the same intercept, so the concentration at the start was the same (4 mmol/L).", "The second line has a smaller slope, so diffusion was slower: 0.5 and not 2 mmol/L per minute.", "A suggestion: the second membrane has a smaller surface area, or is thicker."],
          "Both lines have an intercept of 4, so both model cells had 4 mmol/L of dye at the start. The slope of the second line is smaller, so the dye moved in more slowly: 0.5 mmol/L per minute, compared with 2. The second membrane may have a smaller surface area, or it may be thicker.", "Compare the c in each equation, and then the m. What can make diffusion slower?"]
      ] },
    { k: "f170/2.2.2.sketches", p: "2.2.2", t: "What shape will the graph have?",
      g: "Choose or describe the shape of a sketch graph, and choose sensible scales for real data.",
      h: ["A sketch graph shows the shape of a relationship. It has labels on both axes, but no plotted points.", "Put the factor that you change, or time, on the x-axis. Put the factor that you measure on the y-axis.", "Give a reason for the shape: say what happens in the body when the line rises, levels off or falls."],
      s: [
        ["i", "shapes", "Four common shapes", [
          "A sketch graph shows how one factor changes with another. It needs a label on each axis and a line with the correct shape. It does not need plotted points."],
          [sketches("Four sketch graphs. Time is on the x-axis in sketches 2, 3 and 4.")],
          { caption: "What each shape means", head: ["Sketch", "What it shows"], rows: [["1", "Both factors increase at a steady rate. Example: cardiac output and heart rate, if each beat pumps the same volume."], ["2", "It rises, and then levels off. Example: breathing rate during steady exercise."], ["3", "It rises more and more quickly. Example: the number of bacteria when they have plenty of nutrients."], ["4", "It rises to a peak, and then falls. Example: blood glucose after a meal."]] }],
        ["c", "shape-check", "Look at the four sketches. A person starts to cycle at a steady speed. Which sketch shows her heart rate during the first ten minutes?", "Sketch 2, because her heart rate rises and then stays steady.",
          [["Sketch 1, because her heart rate rises for as long as she cycles.", "At a steady speed, her muscles need a steady supply of oxygen, so the heart rate levels off."], ["Sketch 3, because her heart rate doubles again and again.", "This shape fits bacteria that divide. A heart rate cannot keep doubling."], ["Sketch 4, because her heart rate falls while she cycles.", "It falls only after she stops or slows down."]],
          "At first, her muscles need more oxygen, so her heart rate rises. At a steady speed, the need stays the same, so the line levels off.", "Does she need more and more oxygen, or a steady amount?"],
        ["i", "axes", "Axes and scales", [
          "Time goes on the x-axis. If you change a factor in an experiment, this factor goes on the x-axis. The factor that you measure goes on the y-axis.",
          "In an exam, you may have to plot real data. Then you need numbers on the axes. Choose a scale that goes up in equal steps, such as 0, 5, 10, 15. The points should fill more than half of the grid. Write the unit in the label, for example ‘Time (min)’."]],
        ["c", "axis-check", "Scientists give patients different doses of a medicine and measure their blood pressure. What goes on each axis?", "Dose on the x-axis and blood pressure on the y-axis",
          [["Blood pressure on the x-axis and dose on the y-axis", "The scientists change the dose, so the dose goes on the x-axis."], ["Patients’ names on the x-axis and dose on the y-axis", "A graph shows two factors that change. Blood pressure must be on one axis."], ["Time on the x-axis and dose on the y-axis", "The question is about the dose and the blood pressure, not about time."]],
          "The scientists change the dose and measure the blood pressure.", "Which factor do the scientists choose? Which one do they measure?"],
        ["w", "sketch-written", "A healthy person eats a meal. Describe a sketch graph of blood glucose for the next three hours. Say what is on each axis, describe the shape, and explain the shape.",
          ["Time is on the x-axis and blood glucose concentration is on the y-axis.", "The line rises to a peak, and then falls back to about the starting value.", "It rises because glucose is absorbed into the blood. It falls because insulin makes cells take in glucose."],
          "Time is on the x-axis and blood glucose concentration is on the y-axis. The line rises to a peak and then falls back to about the starting value. It rises because glucose is absorbed from the small intestine into the blood. It falls because the pancreas releases insulin, and cells take in glucose.", "What happens to glucose from the food? Which hormone is released when blood glucose is high?"]
      ] },
    { k: "f171/4.2.1.averages", p: "a4", t: "Which average should you use?",
      g: "Find the mean, the median and the mode, and choose the best one for a set of patient data.",
      h: ["Mean: add all of the values, and divide by the number of values.", "Median: put the values in order, and find the middle one. Mode: find the value that appears most often.", "One very large or very small value changes the mean a lot, but it hardly changes the median."],
      s: [
        ["i", "three", "Three averages", [
          "An average is one number that describes a whole set of data. There are three kinds. Look at the number of nights that seven patients spent in hospital:",
          "3, 2, 4, 3, 21, 3, 5",
          "To find the median, first write the values in order: 2, 3, 3, 3, 4, 5, 21. The median is the fourth value."],
          null, { caption: "Three averages for the same data", head: ["Average", "How to find it", "Nights"], rows: [["Mean", "Add the values (41). Divide by 7.", "5.9"], ["Median", "Find the middle value.", "3"], ["Mode", "Find the most common value.", "3"]] }],
        ["i", "even", "An even number of values", [
          "If there is an even number of values, there are two in the middle. The median is halfway between them.",
          "Example: four pulse rates, in order, are 58, 64, 70 and 72 beats per minute.",
          "Median = ⟦64 + 70|2⟧ = 67"]],
        ["c", "median-check", "Four patients have pulse rates of 90, 60, 70 and 64 beats per minute. What is the median?", "67",
          [["65", "This uses 60 and 70, the middle two before you put the values in order."], ["71", "This is the mean. The median is the middle of the ordered values."], ["30", "This is the range: the largest value minus the smallest value."]],
          "In order, the values are 60, 64, 70, 90. The middle two are 64 and 70. Halfway between them is 67.", "Write the values in order first. Which two are in the middle?"],
        ["i", "choose", "Choose the best average", [
          "Look at the hospital data again. One patient stayed for 21 nights. This large value makes the mean 5.9 nights, but six of the seven patients stayed for fewer nights than this. The median, 3 nights, describes a typical patient better.",
          "If there are no very large or very small values, the mean is usually the best choice, because it uses every value.",
          "Use the mode when the data are words and not numbers, such as the most common symptom."]],
        ["c", "choose-check", "A clinic asks 200 patients to name their main symptom. Which average can it use?", "The mode, because the answers are words.",
          [["The mean, because it uses every answer.", "You cannot add words and divide them."], ["The median, because there are many patients.", "You cannot put symptoms in order of size."], ["No average, because the data are not numbers.", "The mode works for words. It is the most common answer."]],
          "The mode is the answer that appears most often. It works for words as well as for numbers.", "Can you add up symptoms? Can you count which one is the most common?"],
        ["w", "averages-written", "Five patients took 6, 5, 7, 6 and 31 days to recover from an infection. Calculate the mean and the median. Explain which one describes a typical patient better.",
          ["Mean = ⟦55|5⟧ = 11 days", "Median = 6 days", "The median is better, because 31 days is much longer than the other values and makes the mean too high."],
          "The total is 55, so the mean is 11 days. In order, the values are 5, 6, 6, 7, 31, so the median is 6 days. The median describes a typical patient better. One patient took 31 days, and this makes the mean higher than four of the five values.", "Add the values and divide by 5. Then put them in order. Which value is very different from the others?"]
      ] },
    { k: "f171/2.2.lines", p: "a2", t: "What does y = mx + c tell you about a patient?",
      g: "Use the equation of a straight line to describe and predict a change in a patient.",
      h: ["In y = mx + c, m is the slope. It shows how much y changes when x increases by 1.", "c is the intercept. It is the value of y when x is zero.", "If a straight line starts at zero, y is proportional to x. If x doubles, y doubles."],
      s: [
        ["i", "dialysis", "A straight line after dialysis", [
          "A patient’s kidneys have failed. Dialysis removes urea from her blood. Between sessions, the urea builds up again. The graph shows her blood urea after a session.",
          "The line of best fit is straight, so the urea goes up by the same amount each day. The equation of the line is:",
          "y = 5x + 8",
          "y is the blood urea, and x is the number of days since dialysis. The slope is 5, so her urea goes up by 5 mmol/L each day. The intercept is 8, so she had 8 mmol/L just after dialysis."],
          [urea("Blood urea of one patient after a dialysis session. Example data.")]],
        ["c", "c-check", "Another patient’s line has the equation y = 4x + 9. What was his blood urea just after dialysis?", "9 mmol/L",
          [["4 mmol/L", "This is the slope. It shows how much the urea goes up each day."], ["13 mmol/L", "This is the value after one day. Just after dialysis, x is zero."], ["36 mmol/L", "This multiplies 4 by 9. Put x = 0 into the equation."]],
          "Just after dialysis, x = 0. So y = 4 × 0 + 9 = 9 mmol/L.", "What is x just after dialysis?"],
        ["i", "predict", "Predict a value", [
          "Put the number of days in place of x. For the first patient, after 2 days:",
          "y = 5 × 2 + 8 = 18 mmol/L",
          "The prediction works only while the pattern stays the same. If she eats more protein, her body makes more urea, and the slope becomes steeper."]],
        ["i", "zero", "Lines that start at zero", [
          "Cardiac output is the volume of blood that the heart pumps each minute.",
          "Cardiac output = stroke volume × heart rate",
          "If the stroke volume stays the same, a graph of cardiac output against heart rate is a straight line. The slope is the stroke volume, and the line starts at zero. So cardiac output is proportional to heart rate. If the heart rate doubles, the cardiac output doubles."]],
        ["c", "slope-check", "Two patients have the same heart rate. On a graph of cardiac output against heart rate, the line for patient A is steeper. What does this show?", "Patient A’s heart pumps more blood with each beat.",
          [["Patient A’s heart beats more often each minute.", "Heart rate is on the x-axis. The slope is the stroke volume."], ["Patient A’s heart had pumped more blood at the start.", "Both lines start at zero."], ["Patient A’s heart is weaker than normal.", "A steeper line means that more blood is pumped with each beat."]],
          "The slope is the stroke volume: the volume of blood that is pumped with each beat.", "Which quantity is the slope of this graph?"],
        ["w", "lines-written", "Two patients have dialysis. The equation for patient A is y = 5x + 8. The equation for patient B is y = 3x + 8. Calculate patient B’s blood urea after 3 days. Then compare the two patients.",
          ["y = 3 × 3 + 8 = 17 mmol/L", "Both had the same blood urea just after dialysis (8 mmol/L).", "Patient B’s urea goes up more slowly: 3 mmol/L each day, compared with 5."],
          "After 3 days, patient B has 3 × 3 + 8 = 17 mmol/L. Both patients had 8 mmol/L just after dialysis. Patient B’s urea goes up more slowly, by 3 mmol/L each day compared with 5.", "Put 3 in place of x. Then compare the two slopes and the two intercepts."]
      ] }
  ]);
  const lessons = window.KeystoneHumanLessons || {};
  const skills = { "f170/1.1.2.powers": ["magnitude", "units"], "f170/1.1.2.uncertainty": ["uncertainty", "ventilation"], "f170/1.1.4.linegraph": ["linegraph"], "f171/4.2.1.averages": ["averages"], "f171/2.2.lines": ["cardiac", "rate"] };
  Object.keys(skills).forEach(key => { if (lessons[key]) lessons[key].skills = skills[key]; });
})();
