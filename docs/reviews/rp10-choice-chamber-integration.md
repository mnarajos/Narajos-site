# RP10 choice-chamber simulation review

The supplied prototype targets AQA A-level Biology required practical 10. The existing choice-chamber and track activity in `public/alevel/practical-simulations.js` remains available. The new model gives learners guided humidity runs, light and species variants, calculations and a track view. Its animals, tracks and results are simulated; its numerical parameters and species differences are illustrative assumptions, not measured data. It is not a substitute for supervised practical work.

## Scientific decisions

- The humidity model imposes a kinesis. Faster movement in the dry condition and slower movement and stopping in the damp condition can lead to accumulation without directed movement towards moisture. A single stochastic run need not show the typical pattern, so prediction feedback displays the actual run without labelling a different prediction incorrect.
- Groups share a chamber, with interactions between animals; individual positions and repeated observations cannot automatically be treated as independent. The pooled chi-squared tasks are explicitly **conditional calculation practice**, not evidence of a real-world significant effect. The four-category test compares counts with an equal expected distribution and does not establish that both light and humidity individually cause the pattern. Fresh groups improve a design but do not guarantee independence within each group.
- The chi-squared conclusion distinguishes rejecting from not rejecting the stated null model and gives the probability interpretation conditional on the null model and assumptions. Expected values are 25 and 10 for the two- and four-category worked cases. A maze example has χ² = 3.00. The track ratio example is (42/30)/(18/60) = 4.67, conventionally 4.7.
- Species behaviour, stopping times and relative speeds are model choices, not verified species comparisons or evidence for a particular physiological mechanism. The pill-woodlouse and settling questions are framed as model or hypothetical cases, rather than asserting the outcome of every run.

## Sources and limitations

- [AQA specification: responses to stimuli and RP10](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/organisms-respond-to-changes-in-their-internal-and-external-environments) and [RP10 setup guide](https://filestore.aqa.org.uk/resources/biology/AQA-7401-7402-P10.PDF) establish the course context.
- [Practical Biology: choice chamber](https://practicalbiology.org/animal-behaviour/animal-movement/using-a-choice-chamber-to-investigate-animal-responses-to-stimuli.html) discusses movement and chamber conditions.
- A [woodlouse aggregation study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3045452/) illustrates why social interactions and independence need consideration. A [classic review of animal responses](https://symposium.cshlp.org/content/25/345.full.pdf) describes humidity responses and their variation; the supplied model should not be interpreted as measured parameters.

Automated checks exercise the full core task sequence, all four model scenarios, investigation-card multiple-choice feedback variants, completed-run persistence, opening accessibility, desktop and narrow layouts. Test hooks accelerate simulated time. These checks do not exhaust every seed, all interaction states, or establish full assistive-technology access. Unfinished chamber runs reset on reload, which is disclosed on the page. An independent subject review and classroom use remain valuable before release.
