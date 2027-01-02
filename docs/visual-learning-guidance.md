# Designing animations and simulations people can follow

**Status: guidance** ([what that means](editing-guide.md#2-decision-status)), asked for by
Dr Narajos on 31 December 2026. It gives reasons and working methods. It adds no checks
and no rule IDs. For stills, use the [diagram standard](diagram-standard.md); where this
page and an agreed standard differ, the standard wins.

## The short version

1. **One idea per animation**, finished as a sentence: "After this, a student can explain why…"
2. **One place to look at a time.** Keep the rest on screen, blurred.
3. **Put each word and number on the thing it describes.**
4. **Remove what competes, never what the course requires.**
5. **Show the cause just before its effect.**
6. **Make it readable on a phone, on a loop, without sound.**

## Should it move at all?

Animations beat stills by only a small margin on average (1). They help most when the
movement is the thing to learn; a single still can be better for showing where parts are (2).

- **Still:** structure, position, comparison.
- **Animation:** a process where one thing causes the next.
- **Simulation:** what happens when a condition changes.

## Our animations: what the format forces on us

The site's [player](ks3-ks4-animation-audit.md#how-the-animations-behave) shows a still
until it is tapped, then loops silently. A tap pauses it. There is no slider and no step button.

- **Hold each result for a second or two.** A student cannot go back to something missed, except by waiting for the loop.
- **Make the loop's restart look like a restart.** A soft fade is better than a jump, which can look like part of the process.
- **Choose the poster frame deliberately.** It is the only picture some students will see, so it should show the main idea, fully labelled.
- **Design for a phone first.** A 720 px wide video is shown about 355 px wide on a phone, so everything halves. Labels must be at least 14 px as displayed ([diagram standard, section 3](diagram-standard.md#3-labels-and-label-lines)), which means about 28 px in the video. A symbol inside a small particle cannot reach that: name the particle once, large, beside the group. If the labels do not fit, there is too much in the picture.
- **The words come first.** A lesson explains the idea, then shows the animation, then asks about it ([lesson standard](learning-and-ui-standards.md#the-learn-lesson-page-for-years-9-to-11-standard-from-15-december-2026)). The caption is short: what to notice, and any limit. If it has to be read during playback, it splits attention too.

## Split attention

Students learn more when related words and pictures are together than when they are apart (3).
In an animation there is a second kind: two things moving at once in different places.

- Write a value on the thing it measures. Do not add a meter or key elsewhere.
- **Blur what is not in use** (owner's method, 30 and 31 December 2026). Every part stays on screen, so students see the whole system, but only one part is sharp. Finish with everything sharp.
- Never blur the compartment names, a value the student needs, or the thing that is about to act.
- Do not blur a part while it is changing (owner decision, 31 December 2026). A graph that is being drawn, or a count that is going up, is in use, even when the action is somewhere else.
- Do not solve it by hiding a part, by sliding the view, or by showing separate scenes, if the parts work together.
- A graph drawn in step with the action is justified when reading the graph is part of the idea. Then keep the action simple.

## Movement disappears

Breaking material into meaningful parts helped students remember and use it, even when the
pauses were built in (4).

- Leave evidence behind: a drawn line, a trail, charges that stay along the membrane.
- One process at a time. Slow down where the cause happens, not everywhere.
- Keep background movement slow and smooth. Jitter attracts the eye to nothing.

## Too much on screen

Students learned more when material the idea did not need was left out (5), and cues showing
where to look gave small to medium gains (6).

- For each object ask: "If I remove this, does the explanation break?"
- Then ask: "Does the specification or a mark scheme need it?" If yes, it stays.
- Name a repeated object once. Do not repeat the caption in the picture.

## The science comes first

These mistakes have all been made in our own drafts.

| Do not | Do instead |
| --- | --- |
| Show a state that never happens because it is convenient, such as a K⁺ channel at rest being closed, or one axon that is part myelinated and part not | Find a true starting point, or use a separate scene for the second case |
| Let the low side become as crowded as the high side | Keep the difference obvious where the student is looking, at every moment |
| Make particles vanish after they have done their job | Let them stay, or be seen to leave |
| Let a change happen with no visible cause | Show the ions arriving that raise the potential to threshold |
| Give a time or scale without its limits | Say what is not to scale. For different speeds, use separate scenes, each with its own clock and speed |
| Leave out a credited point to make a cleaner picture | Show the points one after the other |

## Simulations

Students generally did better in investigations with guidance than without (7). The PhET
team's published advice (8), as it applies here:

- Open on a simple state that makes sense, with extra readouts off. Keep the full controls available.
- Show a control's effect at once, close to what it changes.
- Use the layout to suggest the first move, not a paragraph of instructions.
- Set a question first. A prediction goes [before the evidence that settles it](visual-conventions.md), and the picture stays visible while the student predicts.

## Before you share it

Watch it once at phone size, without the caption or pausing. Then ask:

- Where did my eyes go? Did I ever need to look in two places?
- Can I say the one idea in a sentence?
- What wrong idea could a student leave with?
- If a mark scheme covers this, is each point visible?

## Worked example: six designs for the resting potential

| Design | What was wrong |
| --- | --- |
| Pump, K⁺ channel and voltage-gated Na⁺ channel, all active | The Na⁺ channel was not needed |
| Pump and K⁺ channel with a meter below | The student had to watch the ions and the meter at once |
| K⁺ channel only, value written beneath it | Easy to follow, but it lost the pump, which the mark scheme credits |
| K⁺ channel, then the view slides to the pump | The two parts of one system were never seen working together |
| Both on screen, one blurred at a time, channel first | The order hid the cause: the pump makes the gradients that K⁺ then moves down |
| Pump, then channel, then both; one blurred at a time, value beneath the channel, channel always open | Approved 31 December 2026 (`axon-resting-potential`), with the steps written as a numbered list before it |

## How far to trust this

The studies support the general direction, not a particular layout. Many used short lessons,
often with adult students, and tested them soon afterwards. Putting related things together is well
supported, but measured cognitive load does not clearly explain why (9): write "easier to follow",
not "proven to reduce cognitive load". The methods here without a number, including blurring,
loops and holding a result, are our own practice and have not been tested with our students.
Sources 1 to 7 and 9 were read as abstracts or summaries.

1. Berney and Bétrancourt (2016), 61 studies, g = 0.23. <https://doi.org/10.1016/j.compedu.2016.06.005>
2. Ploetzner, Berney and Bétrancourt (2021), 88 university students; tested perception, not understanding. <https://doi.org/10.1007/s11251-021-09541-w>
3. Schroeder and Cenkci (2018), 58 comparisons, g = 0.63. <https://doi.org/10.1007/s10648-018-9435-9>
4. Rey and others (2019), 56 investigations, small to medium effects. <https://doi.org/10.1007/s10648-018-9456-4>
5. Mayer and Fiorella (2014), 23 tests, median effect 0.86, many from the authors' own group. In *The Cambridge Handbook of Multimedia Learning*.
6. Xie and others (2017), d = 0.27 for remembering and 0.34 for using ideas. <https://doi.org/10.1371/journal.pone.0183884>
7. Lazonder and Harmsen (2016), 72 studies. <https://doi.org/10.3102/0034654315627366>
8. Podolefsky, Moore and Perkins (2013). <https://arxiv.org/abs/1306.6544>
9. Schroeder and Cenkci (2020), 41 comparisons. <https://doi.org/10.1037/edu0000372>

## Specification level and Beyond Spec (1 January 2027)

An animation, simulation or diagram that a learner sees without opening anything shows the specification model only. If that model leaves a step unexplained, mark the step plainly and say in the caption that no explanation is needed for the exam. A picture of the fuller mechanism goes inside a closed **Beyond Spec** disclosure. The rule is in the [learning and UI standard](learning-and-ui-standards.md#beyond-spec-owner-decision-1-january-2027).
