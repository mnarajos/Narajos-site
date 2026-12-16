# Cognitive-load and overcrowding audit brief

**Scope: an audit and named layout samples, not a second site-wide rulebook.**
Read the [editing guide](editing-guide.md) and the relevant canonical standards
first. Prepared from the Enzymes and dihybrid sample reviews recorded in
[#711](https://github.com/mnarajos/Narajos-site/pull/711), 15 December 2026;
reconciled with the shared control rules in this documentation change.

The aim is to make the biology easier to understand by removing unnecessary
presentation demands, while retaining the scientific relationships, useful
practice, support and accessible information. Fewer visible elements alone do
not establish a better learning experience.

The observations below are the original sample review's reports, not a new
measurement or evidence of improved student learning. Input boxes needed to
construct a Punnett square are productive task controls; distinguish these from
redundant navigation or repeated instructions when interpreting counts.

## What we found (so you do not have to rediscover it)

**GCSE Enzymes and temperature (before the sample):**
- Two green boxes ("Start here" and "Take home messages") above the questions; the Take home box was the key idea split into bullets, so the same idea appeared twice.
- Several questions one after another instead of in one frame.
- Several disclosures (a "Try another question", an "Optional" part, a table) whose purpose in the lesson was unclear.
- On the topic page, two boxes had an identical subheading, and a line "Also learn" sat under a title, against the standard that a box has a title and one quiet Revise link only.
- The title question was not scientifically phrased.

**A-level dihybrid step lesson (before the sample):**
- 10 questions in 10 separate steps, one shown at a time.
- Each step showed 7 to 12 controls on a phone, and 20 on the Punnett square step (eight of them were the "?" boxes in the question). The repeated row was Check, Hint, Next step, Previous step and Skip the worked example, plus a tap-to-define button on most terms.
- Next step was drawn to the left of Previous step.
- The worked example for the posed question was on the 9th of 10 steps, so learners using "Skip the worked example" never reached it.
- Two questions did not add anything to the one before (a genotype vocabulary check, and "Try another" repeating the exam question). One tested linkage, which a later lesson teaches.
- A skill was needed before the exam question (grouping boxes by phenotype, 3/16) but was never checked, so the exam question asked for two new things at once.

## Use the agreed sources

- [Learning and UI](learning-and-ui-standards.md) owns routes, lesson-hub exceptions,
  worked-example visibility and the control/answer-reveal table. In Learn, an
  analogous worked example is open where needed; the question's own working is
  a separate reveal. Hint is delayed; applicable Revise/Challenge MCQ answer
  access requires the documented two wrong attempts. Other response formats have
  their documented review behaviour. Do not use the former one-attempt or
  never-reveal summaries to overwrite these distinctions.
- [Course skins](course-skin-standard.md) and [visual conventions](visual-conventions.md)
  own typography, colours and action hierarchy within their scope. The lesson-hub
  standard explicitly permits its named icons/shortcuts; “title and Revise only”
  does not remove them. Simulations retain purpose-appropriate controls.
- [Teaching content](teaching-content-standards.md), [instructional language](instructional-language-standard.md)
  and [diagram quality](diagram-standard.md) govern explanations, questions and
  representations. Preserve useful retrieval and fresh transfer; question variety
  is purposeful, not novelty for its own sake.
- [The editing guide's decision record](editing-guide.md#4-reconciled-decisions-and-boundaries)
  preserves the glossary direction, source restriction and unresolved scope rather
  than restating them as a new policy here.

## Pilot and proposal boundaries

The scrolling step lesson (`scroll: true` in `public/alevel/teaching-data.js`,
rendered by `exam-skills.js` and styled by `.al-scroll-lesson`) is opt-in. Its
proposed sequence reveals the next short input/question section after an answer
or explicit skip, with no duplicate Next/Previous row. Preserve revisiting,
responses and truthful completion; do not convert every lesson or simulation.

About 90 words/one figure, equal-weight reading/question cards and the suggested
figure placement are proposals with age/phase/photograph exceptions, not universal
requirements. KS3 retains its lighter layout until the scoped pilot is reviewed.
The [sequence document](learning-sequence-and-progression-standard.md) is also a
draft. Do not promote any of these through an unrelated content fix.

## Audit deliverables when this audit is commissioned

1. Measure visible interface features at 390 px and a representative desktop width,
   including their positions and disclosure states. Separate navigation/support,
   vocabulary and productive task inputs; count panels and teaching words with a
   documented definition. Link the recorded state to its lesson and route.
2. Review the high-density states in context: what must the student notice,
   remember, decide and do? Record split attention, inaccessible information,
   redundancy and the most useful correction. Counts identify candidates; they
   are not a cognitive-load score or a sufficient ranking by educational harm.
3. Propose any numeric limits with scope, rationale, exceptions and a review method.
   No validated universal control/word/box limit is established by the samples or
   by the site's cited research. Keep proposed limits separate from acceptance rules.
4. Keep inventory/measurement work separate from learner-visible samples. Produce
   one coherent lesson sample per PR when that is the commissioned review unit,
   using the existing components and a preview. Do not remove essential reasoning,
   assessment demand, accessible alternatives or support to meet a count.

For a design sample commissioned for owner review, present concrete options and
hold that sample until its preview has been reviewed. This does not withdraw
existing authorisation for routine content fixes or create a site-wide approval
loop. Run relevant checks, review the final head and observe the rendered journey;
wait for required checks before an authorised release.
