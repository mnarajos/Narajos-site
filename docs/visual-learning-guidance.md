# Visual learning guidance: animations, simulations and diagrams

**Status: guidance**, as defined in the [editing guide](editing-guide.md#2-decision-status).
Asked for by Dr Narajos on 31 December 2026 after a resting potential animation split
the viewer's attention. It explains how people learn from pictures and what that means
for our design choices. It is not a set of checks: it adds no rule ID, and work does
not fail because of it. If you have a good reason to do something else, do it and say why.

It applies to every course. The [diagram standard](diagram-standard.md) still sets the
agreed requirements for figures (labels, arrows, colour, accuracy). This page adds the
reasons, and covers what that standard says little about: movement and interaction.

## The short version

1. **One idea.** Finish the sentence "After this, a student can explain why…" with one thing.
2. **One place to look at a time.** If two things matter at the same moment, put them together or show them one after the other.
3. **Put the words and numbers where the event happens.** No key, meter or graph across the picture unless reading it is the point.
4. **Leave out everything the idea does not need**, even if it is true and interesting.
5. **Make the cause visible**, just before its effect.
6. **Few words in the picture.** Explanation goes in the caption, to be read before or after, not during.
7. **Let students stop, replay and step.** Movement disappears; a still does not.

## Ask first: does it need to move?

Animation is not better by default. Across 61 studies its overall advantage over still
pictures was small (1). It helps most when the movement itself is what must be learned; in
one study of 88 university students, a single still was better for learning how parts
are arranged (2).

| The student needs to learn… | Usually choose |
| --- | --- |
| Where parts are, or what something looks like | A labelled still |
| How something moves or changes, or what causes what | A short animation |
| How a few distinct stages differ | Stills side by side, or an animation with steps |
| What happens when a condition changes | A simulation |
| How to read a graph | The graph, still or built up in stages |

## The effects, and what to do about them

### Split attention
Students learn less when they must look back and forth between two things that only make
sense together. Placing related words and pictures together had a medium positive effect
across 58 comparisons (3).

- Write a value on or beside the thing it describes. A membrane potential belongs inside the axon, not on a meter below the picture.
- Label parts directly. Avoid keys, numbered lists beside the picture and long label lines.
- **Splitting in time counts too.** Two things moving at once in different places compete, because the eye can follow only one. Take turns, and fade what is waiting.
- **A caption can split attention.** If it must be read while the animation plays, the design has failed. The animation should make sense without it.
- Put things together only if they belong together. Moving unrelated text close to a picture does not help.

### Movement that disappears (transient information)
A student must hold in mind what has already gone. Breaking material into meaningful parts
helped both memory and use of the ideas, including when the pauses were built in (4).

- Aim for one process per animation. Two short animations usually beat one long one.
- Pause briefly after each important event. End on a still that shows the result.
- Keep the finished state visible: a trail, a drawn line, or the + and − marks left behind.
- Avoid anything a student must catch in passing.

### Extra material (coherence)
Learning improves when material the idea does not need is left out (5).

- For each object ask: "If I remove this, does the explanation break?" If not, remove it.
- True is not the same as needed. The voltage-gated Na⁺ channel is present in a resting axon, but it does not explain the resting potential.
- **Never cut what the specification needs.** If the full explanation has two parts, show them one after the other. The worked example below got this wrong first.
- Random movement in the background is also extra. Keep it slow and smooth.

### Pointing the way (signalling)
Cues that show where to look gave small to medium gains in memory and in use of the ideas (6).
The most noticeable thing is not always the most important, and in an animation, movement wins.

- Make the thing that matters the thing that moves, brightens or changes colour.
- Fade the rest instead of adding arrows and flashes.
- One cue at a time.

### Saying it twice (redundancy)
The same information in two forms has to be compared, which takes effort for no gain.

- Write each label once. Three identical channels need one name.
- Do not repeat the caption inside the picture.
- If an animation is ever narrated, do not also show the full script on screen.

### What the student already knows
Support that helps a beginner can get in the way of a confident student.

- Build a system from parts already met. Show each protein on its own before showing them together.
- For revision, the same picture with labels hidden is often worth more than a new one.

### Doing, not only watching
A smooth animation can feel understood when it is not. This point is our judgement, informed
by the site's existing evidence on retrieval and practice.

- Follow an animation with one question it helps to answer: predict, explain or label.
- Asking for a prediction before pressing play is often better than adding another label.

## Simulations

Everything above applies. Students also explore more productively with guidance than without (7).
Design advice from the PhET team, based on many rounds of testing with students (8):

- Open on a simple state that already makes sense, with extra readouts off.
- Offer only controls that lead somewhere useful, with sensible limits.
- Show the effect of a control at once, close to the control or to the thing it changes.
- Let the layout suggest what to do first, rather than a paragraph of instructions.
- Put harder variables in a later step or tab, and always give a Reset.
- Set a question to investigate. "Explore" is not a task.

## Science must survive the simplifying

Cutting load never justifies a wrong idea. Points that have come up on this site:

- The crowded side must look crowded and the emptier side emptier, all the way through.
- Particles should not vanish. If they leave the picture, let them be seen to leave.
- Show what drives a change, for example the ions that raise the potential to threshold.
- Stop where a different mechanism takes over, and give that its own animation.
- If the starting point is a teaching device, say so in the caption.
- Say what is not to scale when a scale is shown.

## A quick look before you share it

Watch once without pausing or reading the caption, on a phone-sized screen, then ask:

- Where did my eyes go at each moment? Was that the right place?
- Did I ever need to look in two places at once?
- Could I say the one idea in a sentence?
- What could I remove?
- What wrong idea could a student leave with?

## Worked example: the resting potential animation (31 December 2026)

| First design | Problem | Now |
| --- | --- | --- |
| A meter below the picture | Split attention: ions above, number below | The value is written inside the axon, under the channel |
| A pump and a channel, side by side throughout | Two processes compete | One at a time in the centre: the channel, then the view slides to the pump. Both are shown together only at the end |
| Na⁺ and K⁺ from the start | Na⁺ is not needed until the pump | Na⁺ appears when the pump does |
| + and − marks spread across the membrane | Appeared far from where the eye was | They build outwards from the channel |

One version in between left the pump out altogether. It was easy to follow, but wrong for the
lesson: the pump is one of the points AQA credits. Reduce what competes, not what is required.

## How sure is this?

The evidence is good on average, but it does not settle every design. Most studies used
short lessons, often with university students, and measured learning soon afterwards.
Averages hide cases where an effect was absent. The gain from placing things together is well
supported, but measured cognitive load does not clearly explain it (9), so describe a
design as "easier to follow", not as "proven to lower cognitive load". Watching real
students use our animations would tell us more than another review.

For this page, sources 1 to 7 and 9 were read as abstracts or summaries, not in full.

1. Berney and Bétrancourt (2016), *Does animation enhance learning? A meta-analysis*. g = 0.23 overall. <https://doi.org/10.1016/j.compedu.2016.06.005>
2. Ploetzner, Berney and Bétrancourt (2021), *When learning from animations is more successful than learning from static pictures*. Tested perception of movement and arrangement, not understanding of concepts. <https://doi.org/10.1007/s11251-021-09541-w>
3. Schroeder and Cenkci (2018), *Spatial contiguity and spatial split-attention effects in multimedia learning environments*. g = 0.63. <https://doi.org/10.1007/s10648-018-9435-9>. On unrelated text: Beege and others (2019), <https://doi.org/10.3389/feduc.2019.00086>
4. Rey and others (2019), *A meta-analysis of the segmenting effect*. 56 investigations; small to medium effects. <https://doi.org/10.1007/s10648-018-9456-4>
5. Mayer and Fiorella (2014), *Principles for reducing extraneous processing in multimedia learning*. Median effect 0.86 across 23 tests, many from the authors' own research group. In *The Cambridge Handbook of Multimedia Learning*.
6. Xie and others (2017), *The more total cognitive load is reduced by cues, the better retention and transfer*. d = 0.27 for retention and 0.34 for transfer. <https://doi.org/10.1371/journal.pone.0183884>
7. Lazonder and Harmsen (2016), *Meta-analysis of inquiry-based learning: effects of guidance*. 72 studies. <https://doi.org/10.3102/0034654315627366>
8. Podolefsky, Moore and Perkins (2013), *Implicit scaffolding in interactive simulations*. <https://arxiv.org/abs/1306.6544>
9. Schroeder and Cenkci (2020), *Do measures of cognitive load explain the spatial split-attention principle?* <https://doi.org/10.1037/edu0000372>
