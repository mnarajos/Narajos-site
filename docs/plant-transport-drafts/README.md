# Plant transport source material

The original, editable diagram drafts remain in `diagrams/`, and
`questions.json` retains the earlier editorial snapshot. The reviewed and
adapted bank that supplies the Challenge activities is
[`public/alevel/plant-transport/questions.json`](../../public/alevel/plant-transport/questions.json).
Its numbers are illustrative, and the unfamiliar terms are supplied in each
context. The activities are original teaching material and are not produced or
endorsed by AQA.

The website uses the shared A-level learning-pilot renderer. The course-specific
activity config and its selected, adapted diagrams are in
[`public/alevel/plant-transport/`](../../public/alevel/plant-transport/).

## Specification and content review

On 28 November 2026 the current AQA 7402 specification was checked against
[plant mass transport](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/organisms-exchange-substances-with-their-environment),
[membranes](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/cells)
and [biological molecules](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/biological-molecules).
These cover xylem and cohesion–tension, phloem and mass flow, tracer and ringing
evidence, membrane transport, water potential and cellulose. The new contexts
explain the additional names and facts they need, rather than assuming that
learners must recall those names from the plant-transport specification. They
ask students to apply the stated information and the core biology; they are
not past-paper questions or official mark schemes.

All six datasets are invented, and each context distinguishes its observations
from the stronger claims a learner is asked to evaluate. The review also
distinguishes wall wetting from the driving force for water flow, pressure at a
cut stylet from pressure differences along a sieve tube, a labelled element
from the identity of the labelled substance, and uptake from transpiration.

The longer multipart activities are in Challenge. Selecting an individual
question as optional Stretch at the end of Revise would need an optional
end-of-route destination in the shared pilot renderer; this PR leaves that
shared behaviour to the coordinating work.

The course-wide reset also needs shared coordination. The reset handler in
`public/alevel/index.html` does not currently clear pilot response keys in
`sessionStorage`; `public/alevel/learning-pilot.js` also retains an in-memory
copy without a reset hook. This activity adds the prefix
`narajos.plant-transport.pilot.v1.`. A shared reset solution needs to cover that
prefix and the existing practical pilots, report blocked storage and the limits
of other open tabs, and clear in-memory copies without changing other courses.
The new activity does not advertise its tab-scoped responses as durable course
progress, but the existing reset should not imply they were cleared.

Open PR [#122](https://github.com/mnarajos/Narajos-site/pull/122) changes the
shared pilot's mode switching and the same A-level router. The plant route now
passes its proposed `from` and `overview` parameters through and preserves the
origin in context links, but the proposed shared overview says “this practical”
and treats every Challenge part as one contents list. A reusable subject-neutral
overview and appropriate grouping for the six contexts need coordination. Open
PR [#124](https://github.com/mnarajos/Narajos-site/pull/124), based on #122,
also changes the router. A read-only merge check found conflicts in
`public/alevel/index.html`; reconcile and rerun the plant and practical suites
after the relevant PRs merge, rather than importing their unmerged changes here.
