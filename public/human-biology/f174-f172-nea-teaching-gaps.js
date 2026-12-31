/* OCR F174 3.2.1 (deamination and transamination) and F172 1.3.1 (variants and evolution), 1.3.2 (comparison
   with national statistics): three short lessons. Level 3 drafts for teacher review. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons, FK = window.KeystoneHumanFlowKit, T = window.KeystoneHumanTeaching;
  if (!L || !FK || !T) return;

  (function () {
    const key = "f174/3.2.1.aminogroups";
    const lesson = {
      title: "What does the liver do with the amino groups of amino acids?",
      goal: "Distinguish transamination from deamination and explain why the liver makes urea.",
      revision: 1, practice: "a3",
      explain: [
        "The body cannot store spare amino acids as protein. In the liver, an amino acid can be changed in two ways. In transamination, the amino group is passed to another molecule, making a different amino acid, so the liver can supply the amino acids the body needs. In deamination, the amino group is removed from the amino acid.",
        "Deamination releases ammonia, which is toxic. The liver quickly converts ammonia into urea. Urea is carried in the blood to the kidneys and lost in urine. The remaining carbon part of the amino acid can be used in respiration or converted to carbohydrate or fat. The detail of each reaction is not needed."
      ],
      takeHome: [
        "Transamination moves an amino group to another molecule and makes a different amino acid.",
        "Deamination removes the amino group, and the liver converts the ammonia released into urea.",
        "Urea travels in blood to the kidneys and leaves in urine."
      ]
    };
    L[key] = lesson;
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "two", heading: "Moving it or removing it", paragraphs: [
        ...lesson.explain,
        "A useful check is to ask whether the amino group stays in the body's amino acids or leaves. If it moves on to make another amino acid, that is transamination. If it is removed and ends up as urea, that is deamination."
      ] },
      { type: "ask", id: "which", q: kit.choice("which", "Interpret", "After a high-protein meal, blood urea rises. Which process in the liver mainly explains this?", 1, [
        ["Transamination, which makes new proteins from urea.", "Transamination does not make urea, and urea is not used to build protein."],
        ["Deamination, which removes amino groups to make urea.", ""],
        ["Glycogen storage, which turns spare protein into glycogen.", "Glycogen is made from glucose, not from amino groups."]
      , ["Bile production, which turns amino acids into fats.", "Bile helps to digest fats; it is not made from amino groups."]], "Extra amino acids are deaminated, and the ammonia released is converted to urea, which then rises in blood.", ["Which process removes the amino group?"], "Revisit the paragraph on deamination.") },
      { type: "ask", id: "why-urea", heading: "Try it yourself", q: T.written(
        "Explain why the liver converts ammonia to urea before it is excreted.",
        ["Ammonia is toxic.", "Urea is much less harmful and can be carried in the blood.", "Urea is lost in urine through the kidneys."],
        "Ammonia is toxic, so the liver converts it to urea, which is much less harmful. Urea is carried in blood to the kidneys and lost in urine.",
        ["What happens if ammonia builds up? Where does urea go?"]) }
    ]);
  })();

  (function () {
    const key = "f172/1.3.1.evolution";
    const lesson = {
      title: "How do gene variants and recombination feed evolution?",
      goal: "Explain how new alleles and new combinations of alleles provide variation for natural selection.",
      revision: 1, practice: "a1",
      explain: [
        "A variant is a different version of a gene, an allele, that arises by mutation. Recombination makes new combinations of existing alleles. Crossing over and independent assortment during meiosis shuffle alleles, so gametes and offspring differ from each other and from their parents.",
        "Evolution is a change in allele frequencies in a population over generations. If a variant affects survival or reproduction, individuals with it may leave more offspring, so the allele becomes more common. A variant that makes no difference to survival or reproduction may stay rare or change by chance."
      ],
      takeHome: [
        "Mutation makes new alleles; recombination makes new combinations of alleles.",
        "Variation is what natural selection acts on.",
        "Evolution is a change in allele frequency over generations, not a change in one individual."
      ]
    };
    L[key] = lesson;
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "source", heading: "Where variation comes from, and what happens next", paragraphs: [
        lesson.explain[0]
      ] },
      { type: "input", key: "frequency", heading: "What changes across generations?", paragraphs: [
        lesson.explain[1],
        "Allele frequency is the fraction of gene copies carrying an allele. For example, 12 copies among 80 is 15%. In the next generation, 30 among 200 is still 15%. The number of copies rose, but their share stayed the same.",
        "A trend alone cannot identify its cause. Evidence for selection includes individuals with a heritable difference leaving more surviving offspring in that environment.",
        "An example in humans is the allele that causes sickle cell disease when two copies are present. People with one copy are less likely to be severely ill with malaria, so in regions where malaria is common the allele has stayed more frequent."
      ] },
      { type: "ask", id: "who-evolves", q: kit.choice("who-evolves", "Interpret", "A new allele arises by mutation in one person. When does it contribute to evolution?", 2, [
        ["As soon as it arises, because the person's genes have evolved.", "An individual does not evolve. Evolution is a change in the population."],
        ["Only if the environment changes it into a useful allele.", "Alleles arise by chance and are not changed to suit the environment."],
        ["When its frequency in the population changes over generations.", ""]
      , ["Never, because one allele is too small a change.", "A single allele can spread through a population over generations."]], "Evolution is a change in allele frequency across generations. A new allele only contributes if it is inherited and becomes more or less common.", ["Is evolution a change in a person, or in a population?"], "Revisit the paragraph on evolution.") },
      { type: "ask", id: "population", heading: "Try it yourself", q: T.written(
        "Explain why a population can evolve but one person cannot.",
        ["A change in one person alone does not show a population trend.", "Evolution is a change in allele frequency in a population over generations.", "People with some alleles may survive or reproduce more, so the allele becomes more common in the next generation."],
        "Even a DNA change in one body cell does not show a change across generations. A population evolves when allele frequencies change over generations, for example if people with an allele leave more offspring.",
        ["What would you need to compare across generations?"]) }
    ]);
  })();

  (function () {
    const key = "f172/1.3.2.nationaldata";
    const lesson = {
      title: "When can a class's measurements be compared with national figures?",
      goal: "Plan a variation investigation in a defined group and say what limits a comparison with national statistics.",
      revision: 1, practice: "a1",
      explain: [
        "A variation investigation measures one feature in a defined group, such as a year group. Every person is measured in the same way, so the results can be compared. A continuous feature such as height is summarised with a mean and spread. Categories such as blood groups are summarised as counts or percentages.",
        "A national survey gives a reference. Check who was measured, how people were selected and whether the same method was used. Differences in age, sex or childhood nutrition may matter when comparing height."
      ],
      takeHome: [
        "Define the group, measure everyone in the same way, and summarise with a mean and spread or with percentages.",
        "National statistics are a reference, not a perfect match.",
        "A difference between group averages does not establish its cause."
      ]
    };
    L[key] = lesson;
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "compare", heading: "Comparing a group with national data", paragraphs: [
        ...lesson.explain,
        "A group of sixteen-year-old students is not the same as the national group of all adults, so a difference in mean height may reflect age rather than anything about the group itself. A better comparison uses national data for the same age and sex."
      ] },
      { type: "ask", id: "fair", q: kit.choice("fair", "Choose", "A Year 13 class compares its mean height with a national mean for all adults. What is the main limit of this comparison?", 0, [
        ["The groups may differ in age, sex or ethnicity.", ""],
        ["National data cannot be used to compare small groups.", "National data can be used, but the groups must be compared with care."],
        ["Height is not affected by diet or any other environment.", "Environment such as diet can affect height."]
      , ["The class measured height in centimetres, not metres.", "Units can be converted, so they do not limit the comparison."]], "A comparison is only as fair as the match between the groups. Check who is represented and which differences could affect the measurement.", ["How alike are the two groups?"], "Revisit the paragraph on limits of comparison.") },
      { type: "input", key: "group-percentages", heading: "How do unequal sample sizes affect the comparison?", paragraphs: [
        "For example, suppose 12 of 40 volunteers and 80 of 400 survey participants have blood group A. Divide each count by its own group total: 30% of volunteers and 20% of survey participants. These are invented figures. The difference is ten percentage points."
      ] },
      { type: "input", key: "group-differences", heading: "What can a group difference establish?", paragraphs: [
        "If a survey groups people by self-reported ethnicity, a difference between group means describes the samples. Those labels alone cannot distinguish inherited influences from differences in living conditions or sampling."
      ] },
      { type: "ask", id: "fairer", heading: "Try it yourself", q: T.written(
        "A Year 13 class wants a fairer comparison of its mean height with national figures. Describe two changes that would improve the comparison.",
        ["Use national data for the same age and sex.", "Measure every student in the same way, for example with the same equipment and shoes off.", "Ethnicity and environment can still differ, so the comparison keeps some limits."],
        "Use national data for the same age and sex, and measure everyone in the same way. Differences in ethnicity and environment can still limit the comparison.",
        ["Which national group is most like the class? How can the measuring be made consistent?"]) }
    ]);
  })();
})();
