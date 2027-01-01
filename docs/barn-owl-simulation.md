# Barn owl model: Play (be the warden), what limits a population (Level 1) and chance (Level 2)

Page: `/teaching/simulations/barn-owls/`. One hand-written page, `public/teaching/simulations/barn-owls/index.html`, holding the model, the artwork, the steps and the questions. Check it with `node scripts/check-barn-owls.mjs`.

Commissioned by the owner on 27 to 29 December 2026 as the entry level ("Level 1") of an ecology model for ages 11 to 18, built around true stories of English wildlife. The owner asked that it highlight only the key principles, that questioning be effective, that cognitive load be managed, that uncommon or scientific vocabulary be explained, and said on 29 December that it could go on the website straight away.

## What it teaches

Five steps, one idea each, then four questions on other animals.

| Step | What the student does | Key idea shown afterwards |
| --- | --- | --- |
| 1 The land today | Predicts how many pairs 25 hectares of rough grass and two barns support, then runs ten years (about one pair) | Carrying capacity; intraspecific competition |
| 2 Put up nest boxes | Adds nest boxes with no extra grass; almost nothing changes | Limiting factor |
| 3 Grow rough grass | Changes rough grass and nest boxes to reach an average of three pairs | Interdependence: rough grass → field vole → barn owl |
| 4 Good years and bad years | Reads a graph of chicks fledged against vole years and winters | Carrying capacity is not fixed: biotic and abiotic factors; here the prey controls the predator |
| 5 A fast road opens | Sees road deaths, then screens the road | Human impact and conservation |
| Apply the ideas | Blue tits and bird boxes, frogs in a pond, kestrels, an abiotic factor | Transfer to unfamiliar animals |

Each step has one prediction (labelled **Predict:**, checked by **Run 10 years**), one thing to change, and one to three questions asked one at a time. Question wording uses the student's own results. Questions have four options, each wrong one tied to a likely misconception and given its own feedback; the few with three are complete sets (for example more, fewer, the same) and are marked `setOk`. **Hint** and **Reteach** are available from the start; **Show answer** appears 10 seconds after Hint is opened, with no countdown. The end of a step shows a neutral "Answers checked" count. **Explore** keeps every control open at any time; nothing is locked.

Specification links: AQA A-level Biology 3.7.4 (carrying capacity; abiotic factors; interspecific and intraspecific competition; predation), AQA GCSE Biology 4.7.1 (communities, abiotic and biotic factors, interdependence and competition), and the Key Stage 3 work on relationships in an ecosystem.

## Play: be the warden (30 December 2026)

**Owner's exception.** The site's standards say no scores and no badges. On 30 December 2026 the owner decided that this simulation is the one self-contained place with awards ("this could be the one self contained thing with a score", "multiple awards that a student can get for each round", overlapping across rounds). The exception applies to this page only and is not a pattern for other pages. The teaching levels stay unscored: Check, Hint, Reteach and the neutral "Answers checked" count are unchanged.

The owner also asked that the very first round has little writing and no predicting, so that students become interested first. Play is therefore where a new visitor starts, shown first in the level switch. It has no predictions and no questions. Level 1 and Level 2 remain one tap away, and returning visitors stay where they were.

The first version of Play (30 December) is described in the history of this file. It was put right on 31 December 2026 after an adversarial review: see the next section for how it works now.

### Play put right (31 December 2026)

The owner asked for an adversarial review of the game design, the cognitive load, the graphics, the use of symbols and how easy it is to see what is going on ("Do not intervene yet. Just plan first."), and then approved every recommendation ("Go with all your leans"). The review is the project document `claude/barn-owl-adversarial-review.md`. Measured on a 390 by 844 pixel phone before the change: the Run button was 1.6 screens down; the result was 263 words and 32 numbers over 1.9 screens and had no line saying whether the goal was met; awards were given when the goal was missed, including one person's card at 0 of 20; the "not enough points" message reached screen readers only; a label named a map that Play did not show; and 23 groups in the picture moved all the time.

What a round is now, in one card, in the order a phone shows it:

1. **Goal, and later the verdict, in the same place.** "Goal: 3 pairs or more after 10 years", with one owl face for each pair the land has now and a dashed outline for each pair still needed. After a run this becomes "Goal met" or "Not yet", as a tick or a cross with the words, and the pairs after 10 years. In rounds 1 and 2 a fold, "How sure is this?", says in how many of the 100 runs these choices reached the goal, as a count and a percentage (added later on 31 December; see "The ten years wait for the student"). After a second miss in the round, one more line names what held the owls back: too little food, too few places to nest, the road, or no owls arriving. After a win the same box holds the round's awards and the "Next round" button.
2. **The picture.** The dusk scene redraws as choices change. Nothing in it moves by itself.
3. **The choices, straight under the picture.** Each has a symbol and a word, and its cost as dots. Because they sit next to the picture, a student sees a choice change it (nest boxes appear, the grass thickens), and after a miss the verdict, the picture and the choices are on one screen. A choice that costs too much is refused with a message that everyone can see. Changing a choice clears the old result, so the picture and the verdict never disagree. On a wide screen the page widens for Play, the choices sit beside the picture, and the picture is about half as large again.
4. **Run is always in view.** The Run button sits in a bar that stays at the bottom of the screen while the round is on screen.
5. **The ten years.** The first time a round is run, the ten years wait for the student: "Run 10 years" shows year 1 and stops. Each year is one picture in the round's own scene, the land as that year ends: the voles of that year (many, average or few), snow or rain if its winter was hard or wet, and an owl face for each pair that is left. The year and its pairs are written on the picture. Under it are the year's line ("Year 2: few voles. 1 pair.") and its gains and losses, and they stay until "Next year" is pressed. On a phone the graph of the ten years (item 6) sits under them while the years run, above the choices. "Next year" is the main button, with "Play" and "Skip" beside it. A later run in the same round plays by itself, one year a second, so ten years take about ten seconds, with "Pause", "Next year" and "Skip"; "Watch again" replays it. For anyone whose device asks for reduced motion nothing plays by itself: the first run is stepped in the same way, a later run shows its result at once, and "Step through the ten years" shows one year for each press. Until later on 31 December every run played, and each year had two beats, its summer for 0.4 seconds and its winter for 0.52: see "The ten years wait for the student" below.
6. **The record: the graph of the ten years.** "Pairs of owls, year by year": one column for each year. Each pair is one owl face, stacked up from a base line, with the number of pairs written under the stack. The goal is a green line with "Goal: 3" written on it. The line runs along the top of the third pair, so a stack that reaches it has met the goal. Under the pairs, each year's voles are drawn as one, two or three voles (few, average, many). A run with a hard or a wet winter has a row for the winter, and a line of words under the graph the first time each kind happens ("hard winter: snow hides the voles"). The graph gains a column for each year and is never blurred or faded. On a phone it sits under the picture while the years run, and below the choices before and after a run; on a wide screen it is always under the picture. It is an HTML table, so every label is ordinary text of at least 14px, and a screen reader gets the years as column headers and the numbers as text. Until the afternoon of 31 December it was called the year table, was blurred while the years played, showed the voles as bars and needed a key: see "The graph and the symbols" below.
7. **What happened, with symbols and words.** A paused or stepped year lists that year's gains and losses under the picture: chicks, owls that arrived, owls that died over winter, were killed on the road, moved away, or found no nest site with enough food (the model counts an owl here when there is no free nest site, or when a free one has too little food near it). Each has its own picture, with the words beside it: a chick in a broken eggshell, a bird coming down to a patch of grass (arrived), an owl's face with crosses for eyes (died over winter), a lorry (killed on the road), a bird flying up and away from a patch of grass (moved away), and a nest box struck through (found no nest site with enough food). After the run the ten-year totals are in a fold under the graph, "What happened to the owls". The counts add up: owls before + chicks + arrived - died - killed on the road - moved away - found no nest site = owls after, in every year of every run (checked by the script). One simplification: the model counts the young that "moved away" after the winter, among those that survived it. In life the young leave in their first autumn and many of the first-winter deaths happen while they are looking for a home; the fold says when they leave.
8. **Awards.** After a win, one chip for each award in the round, in the verdict box. An award counts only when the goal is met. Pressing a chip shows why it was earned and, for two awards, the person it celebrates, or how to earn it. After a miss no awards are shown with the result. "My awards", under the choices, keeps all six in one list at any time, with the rounds each can be earned in.
9. **Keyboard and screen reader.** Every control is a button. Focus moves to the verdict when a result appears, to "Next year" when the years wait, and to "Pause" when they play; the bar that holds Run never covers the control that has focus; the 20 tiles of round 3 are one stop for the Tab key, with the arrow keys moving between them; the verdict, a refused choice and a stepped year are announced. This has been checked by script, with a keyboard, and with the automated axe scan. It has not been tried with a screen reader.

**How the visual learning guidance was applied.** The owner's guidance on animations and simulations (`docs/visual-learning-guidance.md`, 31 December 2026) arrived while this change was being built, and the card was reworked to follow it. One place to look while the years play: the picture. The year and the pairs are written on the picture, the caption under it does not change during playback ("An owl face marks a nest site used by a pair."), and the goal row does not change. Until the afternoon of 31 December the year table, which fills in step with the action, was kept on screen but blurred until the years were paused or over, as the guidance's blurring method describes. The owner found that distracting, and the graph is now sharp at all times (see "The graph and the symbols" below). Cause before effect: when this was written a year's voles were shown before its winter and its pairs, as two beats; since later the same day the order is kept in the year's line instead (see "The ten years wait for the student"). Evidence is left behind: the graph of the ten years. A control's effect is shown at once, close to what it changes: the choices sit next to the picture. The page opens on a simple state with the readouts off: no table and no counts until a run. Not met: the guidance asks for labels on the thing they describe, and the barns, nest boxes and voles in the picture have no labels; that waits for the artwork trial.

**One typical ten years, then chance as its own round.** Rounds 1 and 2 no longer show 20 futures. Each set of choices is run 100 times with different luck (seeds 400 to 499), and the student sees the run nearest the middle: nearest the median number of pairs after 10 years, then the median number of owls killed on the road, then the median of the last four years. The goal is judged on that run. Round 3 is where chance arrives: the same choices are run 20 times (seeds 400 to 419), each run is a tile showing its pairs after 10 years, sorted from most to fewest, and the goal is 3 pairs or more in at least 15 of 20 runs. Pressing a tile shows that run's picture, year table and counts, and "Watch this run" plays it. The runs are the same for every student and on every attempt.

| Round | Points | Choices and costs | Awards on offer |
| --- | --- | --- | --- |
| 1 A home for owls | 4 | Rough grass 25, 50, 100, 150 hectares (0, 1, 2, 4 points); nest boxes 0, 4, 6 (0, 1, 2) | Full house, Thrifty warden |
| 2 The fast road | 5 | As round 1, plus where the boxes go (free) and tall hedges along the road (2) | Full house, Safe crossing, Vole meadow |
| 3 Cut off | 6 | As round 1, plus a link to neighbouring land (2) | Full house, Thrifty warden, Vole meadow, Safe hands, Good neighbour |

Awards, each needing the round's goal: Full house (reach the goal); Thrifty warden (with points left over); Vole meadow (with 150 hectares of rough grass); Safe crossing (with 3 or fewer owls killed on the road in the ten years shown); Safe hands (with no more than 1 of 20 runs ending with no pairs); Good neighbour (with the land linked).

Design checks from the model. The script walks every set of choices a student can afford (10 in round 1, 38 in round 2, 22 in round 3) and fails if any award is given without the goal, or if any award cannot be earned.

- Round 1: only two sets reach the goal, 100 hectares with 4 boxes (typical ten years end with 4 pairs; both awards) and 100 hectares with 6 boxes (4 pairs; Full house). Nest boxes without more rough grass end with 1 pair. Rough grass without nest boxes ends with 2 pairs, and with 150 hectares and no boxes 19 owls found no nest site with enough food.
- Round 2: eight sets reach the goal. 100 hectares, 4 boxes far from the road and tall hedges earns Safe crossing (2 owls killed on the road). 150 hectares with 4 boxes earns Vole meadow but 12 owls are killed on the road, or 30 with the boxes beside it. The points do not stretch to both, so the round has two different ways to win.
- Round 3: three sets reach the goal. 100 hectares, 4 boxes and the link: 17 of 20 runs, 1 run with no pairs left, four awards. 100 hectares, 6 boxes and the link: 16 of 20. 150 hectares, 6 boxes and no link: 16 of 20, but 3 runs end with no pairs, so it earns Vole meadow and not Safe hands.

**Top of the page.** The specification codes moved from the top into a fold, "For teachers", near the foot of the page. The three parts are one row of short labels (Play, Level 1, Level 2) with their full names as accessible names. Level 1's control is labelled "Rough grass", not "Rough grass on the map".

**A visit saved before this version** keeps its choices and its Level 1 and Level 2 work. Its Play results and awards were judged by the old rules, so they are cleared, and the saved state is marked version 2.

**Not done in this change, and planned:** the map as the game board, a painted treatment of the artwork, a species sheet and a symbol sheet, a round on rat poison with Rachel Carson's award, people for the other four awards, and a test with students. The finish-line numbers in the review (first screen of 30 words or fewer, a result of 40 words or fewer) are for that rebuild. Measured on the same 390 by 844 pixel phone after this change: Run is on the first screen at all times (it was 1.6 screens down); the round card starts a third of the way down the first screen (it started half way down); the choices start 0.9 screens down (1.2); every result opens with a verdict of 15 words and 4 numbers, and the verdict box is 25 words after a win with its awards and 27 after a second miss with what held the owls back (the old result was 263 words and 32 numbers over 1.9 screens); after a miss the choices start 364 pixels below the top of the verdict, on the same screen (1,590 pixels of scrolling before); the year table and 36 more words are below the choices for anyone who wants them. Round 3 shows more, because it shows 20 runs: its verdict box holds 84 words, 12 numbers and the 20 tiles. The first screen still holds about 90 words.

### The ten years wait for the student (31 December 2026, later the same day)

The owner asked Claude to try the game itself and say whether it was confusing because things were too symbolic, whether the instructions were hard to work out from what was on the screen, and whether it went too quickly with symbols flashing, and to research principles of game design. Claude played Play at 390 by 844 pixels with touch, taking a picture every quarter of a second through the film. The full account, with the research and the changes to the map prototype, is `docs/barn-owl-map/README.md`, section 13.

**What was wrong on this page.** A year lasted 0.92 seconds in two beats, so the label on the picture changed twice a year ("Year 2", then "Year 2: 1 pair") while almost nothing else in the picture changed: one owl face about 10 pixels wide, and a vole. The caption did not change and the year table was blurred. Nothing told the story of a year unless the student found Pause.

**What changed.**

- The first ten years of a round wait for the student, a year for each press of "Next year" (item 5 above). The year's line and its gains and losses are read at the student's own pace. Later runs in the round play.
- One picture a year, held for a second when the years play, in place of two beats.
- While the years wait, the line and the gains and losses keep a fixed height, so the choices below them do not jump from year to year (checked by the script).
- "Found no place to breed" now reads "found no nest site with enough food", because the model also counts a young owl that finds an empty nest box with too little food near it (Codex's review of the map prototype, issue #1907).
- "Young barn owls leave the place where they hatched in their first autumn" now begins "Most young barn owls". The fact is the Barn Owl Trust's (see the table of figures below).
- Rounds 1 and 2 gain the fold "How sure is this?": "This is one typical ten years. Luck changes the result. These choices ended with 3 pairs or more in 83 of 100 runs (83%)." (the figures are for 100 hectares and 4 nest boxes in round 1). Round 3 shows its 20 runs instead.

**Why.** People remembered and used more when a lesson came in segments they stepped through than as one continuous run (Rey and others 2019, a meta-analysis of 56 investigations, <https://doi.org/10.1007/s10648-018-9456-4>, the same source as the site's guidance). In an animation each state is replaced by the next, which the learner then has to hold in mind (Wong, Leahy, Marcus and Sweller 2012, <https://doi.org/10.1016/j.learninstruc.2012.05.004>), and animations are often too fast to be perceived accurately (Tversky, Morrison and Betrancourt 2002). These were read as abstracts and summaries. None was a study of school students playing a game, and the change has not been tested with students.

**One departure from the visual learning guidance, recorded as the editing guide asks.** The guidance says to show the cause just before its effect, and the film did that by showing a year's voles as a summer beat before its winter and its pairs. At 0.4 seconds that beat could not be taken in. The picture now shows the year as it ends, and the order, voles, then winter, then pairs, is kept in the year's line. In a hard or wet winter the picture shows the snow or rain and no voles, as the winter beat did; that year's voles are in its line and in the year table.

**Not changed:** the picture, the choices and their costs, the awards, round 3, Levels 1 and 2, and the model. A visit saved earlier needs no change: the page counts a round's runs already, and the first run is the one that waits.

**Found and left for the owner:** Level 2's time-lapse of single runs changes a caption of about ten words every 1.15 seconds, so it has to be read while it plays; and the owl on the post is the largest thing in Play's picture and carries no information. Options for both are in `docs/barn-owl-map/README.md`, section 13.6.

**Measured after the change, 390 by 844 pixels.** A played run takes 10.2 seconds. The verdict of rounds 1 and 2 is 20 words and 4 numbers after a first miss, 28 words after a second miss and 30 after a win with two awards, with the fold closed. By keyboard: Enter on Run, then Enter for each year, then the verdict; each stepped year and the verdict are announced.

### The graph and the symbols (31 December 2026, afternoon)

The owner looked at the page after the change above and said four things. The blur over the plot of the ten years was distracting. The plot was not easy to interpret. The symbols for owls arriving and moving away were not intuitive, and nor were those for deaths and for chicks hatching. And he asked whether a choice that makes no difference to the owls would be worth having, perhaps in a later round. He asked Claude to go with its leans and to "always return to the design principles". Those are the six points of `docs/visual-learning-guidance.md` and the eight principles in `docs/barn-owl-map/README.md`, section 4.1. The same changes were made to the map prototype. Section 14 of that file has the prototype's account, the symbols that were drawn and rejected, and the proposal for a neutral choice, which is not built.

**What changed on this page.**

- **Nothing is blurred.** The rule that blurred and faded the record while the years played has gone. The graph is sharp at all times.
- **The graph reads without a key.** The goal line carries its own label, "Goal: 3", in the line's colour; it used to say "goal" in grey. Every stack of owl faces has its number under it, below a base line; a number used to show only for the year on show, on top of the stack, where it met the goal line. Voles are drawn as one, two or three small voles; they were bars of three heights, which needed the key "few or many voles". The key under the graph has gone, apart from the line of words for a hard or a wet winter. The heading says what is plotted: "Pairs of owls, year by year" ("The ten years, year by year" before).
- **The graph is where the student is looking.** On a phone it used to sit below all the choices, so it could not be seen while the years ran without scrolling past them. It now moves up under the picture, the year's line and the gains and losses while the years run, and goes back below the choices when they end. The order in the page's code does not change, and the graph holds nothing that takes the keyboard's focus while the years run, so the order of Tab stops is the same.
- **Pictures in place of signs.** The five things that can happen to an owl, other than the road, were drawn as signs that had to be learned. Each is now a small picture of the thing, in the same line style, with the same words beside it:

  | What happened | Before | Now |
  | --- | --- | --- |
  | chicks | a round face, the same shape as the mark for a pair | a chick's head in a broken eggshell |
  | arrived | an arrow pointing at a bar | a bird coming down to a patch of grass |
  | died over winter | a circle with a line through it | an owl's face with crosses for eyes |
  | moved away | a bar with an arrow leaving it | a bird flying up and away from a patch of grass |
  | found no nest site with enough food | a square with a cross in it | a nest box on its post, struck through |

  The two pictures with a bird are one and a half times as wide as the others, and in the list of a year's gains and losses every picture is 21 pixels tall (just under 19 before).
- **The two lines are drawn as borders.** The base line and the goal line are each a border in every column, where they were first painted as a background in each cell. On the pull request's preview a painted line came out one pixel thinner in one column of the ten. Measured on screenshots at 22 combinations of screen width and pixel ratio, from 0.75 to 3.5, both lines are now the same thickness in every column.
- **A year keeps its place.** The year's line and its gains and losses keep a fixed height while the years wait, so the graph under them does not move from year to year. The height is now set from a measurement: every year of every run for every set of choices in the three rounds (10,917 different years) was laid out at 33 widths from 320 to 1,600 pixels, and the tallest fits the space kept for it at each width. The winter row is there from the first year in a run that has a hard or wet winter, so the graph does not change shape part-way.

**How the principles decided each point.**

| Decision | Principle |
| --- | --- |
| No blur on the graph | Guidance: "Never blur ... a value the student needs", and "A graph drawn in step with the action is justified when reading the graph is part of the idea. Then keep the action simple." The graph holds the numbers the goal is judged on. |
| "Goal: 3" on the line; a number under each stack; no key | Guidance 3: put each word and number on the thing it describes. "Do not add a meter or key elsewhere." |
| Voles as voles, not bars | Barn owl principle 3: symbol first, a short word beside it. A picture of the thing needs no key. |
| Pictures for chicks, arriving, dying, moving away and no nest site, each with its words | Owner decision 3: a symbol always has a short word beside it. Barn owl principle 3. |
| The graph under the picture while the years run | Barn owl principle 2: one screen for each moment. Guidance 2: keep the rest on screen. The choices are not part of the moment of watching. |
| Gains and losses above the graph | Guidance 5: show the cause just before its effect. The year's voles and winter come first in its line, then what happened to the owls, then the pairs on the graph. Barn owl principle 5: show why, not only what. |
| A year keeps its place; the winter row is there from the start | Guidance: hold each result; leave evidence behind. Barn owl principle 4: movement only when something happens. |

**A misreading of the visual learning guidance, put right.** The change before this one blurred the record while the years played, as "what is not in use". It was in use: it was filling in step with the years, so it drew the eye and could not be read. By the guidance's own limits, quoted in the table, it should have been sharp. One point of the guidance is still not applied here, and is recorded as the editing guide asks: the method "Blur what is not in use" is not used for the choices while the years run either. On a phone they are below the graph in that moment, and the owner found blur on this page distracting. The shared guidance is not changed by this pull request. Whether it should say more is the owner's call, and the options are in section 14.6 of the map plan. The owner chose later the same day: the guidance now carries the line "Do not blur a part while it is changing" (section 15.2 of the map plan), added in a separate pull request.

**Limits.**

- On a short phone screen the lower rows of the graph are under the bar that holds "Next year" until the student scrolls. Measured in a stepped year, with the browser's own bars counted in the height:

  | Screen, in pixels | In view without scrolling |
  | --- | --- |
  | 390 by 844, 412 by 780 | the whole graph |
  | 430 by 739 | the pairs, their numbers and the voles |
  | 390 by 664 | the pairs and their numbers |
  | 375 by 667, 360 by 660 | the pairs; their numbers are just under the bar |
  | 375 by 553, 320 by 568 | only the graph's heading |

  While the years play, the year's line is one sentence and there is no list of gains and losses, so the graph sits about 110 pixels higher.
- The pictures have not been shown to students. The student test asks each student to name eight symbols shown without their words, and that is the check that counts.
- When the student pauses a played run, the year's line and its gains and losses appear between the picture and the graph, so the graph moves down by their height.

**Not changed:** the model and its numbers, the words beside each symbol, the picture, the choices and their costs, the verdict, the awards, round 3's tiles, and Levels 1 and 2. A visit saved earlier needs no change.

**Checked.** `scripts/check-barn-owls.mjs` now checks that the graph is not blurred or faded while the years wait or play; that on a phone it is under the picture and above the choices while the years run, and that the choices are under the picture again afterwards; that it does not move or change shape from year to year; that the goal is written on its line and the line runs along the top of the third pair; that every column carries the same piece of the base line and of the goal line, the years still to come included; that the number under each stack counts its faces; that each vole year is one, two or three voles with its word for a screen reader; that nothing needs the old key; and that the six things that can happen to an owl have six different pictures. The script passes, with its axe scans at 320 and 1,280 pixels in light and dark. The page was also played by touch at 390 by 844, 390 by 664, 375 by 667, 360 by 640 and 320 by 640, with a mouse at 1,280 by 800, and in dark mode: no errors.

### People celebrated by the awards

The owner asked that the awards celebrate mainly British, and also international, conservation biologists and ecologists. An earned award can show two or three sentences about one person whose work matches what the student did. Since 31 December the card is behind a press on the award, and in "My awards", so that it does not push the result down the page. Awards are tied to actions, not arranged as a ladder, so no scientist is ranked above another. No portraits are shown. Two cards are live as a sample for the owner; the other four awards have no person yet.

| Award | Person | What the card says | Sources (read 30 December 2026) |
| --- | --- | --- | --- |
| Vole meadow | Charles Elton, 1900 to 1991, English ecologist | Studied why numbers of voles and other small mammals rise and crash; set up the Bureau of Animal Population at Oxford in 1932; published *Voles, Mice and Lemmings* in 1942 | Oxford Research Archive, Elton Archive ("Reflections on the Bureau of Animal Population"); Western Kentucky University chronology of biogeographers; Lindström and others, *Biological Reviews* 2001 |
| Safe hands | Georgina Mace, 1953 to 2020, British conservation scientist | Studied what makes small populations likely to die out; led the work that gave the IUCN Red List its criteria for extinction risk | University College London memorial page; IUCN, "IUCN mourns the loss of leading conservationist Georgina Mace"; Royal Society fellow page; *Nature* obituary |

Candidates for the other awards, not yet checked: Carl Jones (Mauritius kestrel), E. O. Wilson and Robert MacArthur (island biogeography), Rachel Carson, Wangari Maathai, Roy Dennis, Peter Scott, Gerald Durrell, the founders of the Barn Owl Trust.

### Lighter start to Level 1, and more artwork (30 December 2026)

Level 1, step 1 no longer opens with a prediction: it has one short paragraph and a run, then its question. The word meanings it used to spell out in the text are in "Words in this step". Predictions start at step 2. Artwork: the lorry has lights; the snow frame has drifts, snow on the far hills and flakes of different sizes; the rain frame has a darker sky, slanting rain and puddles; the map has soft shading at its edges and a little paper grain.

## Level 2: chance

Added 30 December 2026 at the owner's request ("start Level 2"; chance only, with counting voles kept for its own level; counts and percentages together; merge when checks pass). A level switch sits above the steps. Each level keeps its own progress, and nothing is locked.

| Step | What the student does | Key idea shown afterwards |
| --- | --- | --- |
| 1 Run it again | Runs the land that met Level 1's goal (100 hectares, two barns, six nest boxes) at least three times; the results differ | Chance |
| 2 Run it 20 times | Reads a dot plot of 20 runs, the mean and the range, and "goal met in 16 of 20 runs (80%)" | Repeats, mean and range; probability |
| 3 Chance, or a real difference? | Compares two sets of 20 runs on the same land (means 3.9 and 3.6) with a set on 150 hectares (mean 5.4) | A difference is likely to be real when it is much bigger than the difference chance alone makes. A fold-out for A-level names the null hypothesis, the 0.05 probability level and the t-test, with no calculation |
| 4 Small populations | Compares 50 hectares with 150 hectares; 3 of 20 runs against 0 of 20 end with no pairs | Small populations can be lost to chance |
| 5 Cut off | Compares the land with and without young owls arriving; goal met in 16 of 20 runs against 8 of 20 | Immigration; linked habitats |
| Apply the ideas | Dormice, a fish model, frogs in two ponds, red squirrels on an island | Transfer |

How chance works in the model: each run draws its own start point in the four-year vole cycle, its own winters (ordinary 74%, wet 18%, hard 8%) and its own births and deaths. Seeds are fixed, so every student meets the same runs in the same order and the questions can quote the numbers on screen. The sets shown were chosen to be close to the long-run figures from 2,000 runs: goal met in 80% of runs with 100 hectares, 25% with 50 hectares, 94% with 150 hectares, and 34% with 100 hectares and no arrivals; runs ending with no pairs 2%, 13%, under 1% and 28%.

The A-level note's claim was checked on the runs shown: a t-test gives t = 4.0 for 100 against 150 hectares (38 degrees of freedom, probability below 0.05) and t = 0.65 for the two sets from the same land (above 0.05).

Estimate that matters most here: about 0.8 young owls a year arrive from outside the map. No published figure was found, so the size of the "cut off" effect is illustrative. The page says the number is an estimate.

Wording: "the probability that the difference is due to chance" and "reject the null hypothesis" follow the usual A-level phrasing as reported by revision sites; AQA's own mark schemes were not read for it.

Answer options in both levels are now shown in a fixed shuffled order for each question, so the correct answer is not always first. Predictions that form a natural sequence keep their order.

### Time-lapse of a single run (30 December 2026)

The owner asked for the model to feel more like a game and to look better. First sample: in Level 2, step 1, each run plays year by year before its result appears. The scene shows that year's voles (many, average, few), the nest sites in use, and a snow or rain frame after a hard or wet winter, with a caption giving the year's numbers. It has a "Skip to the result" button, does not play for anyone whose device asks for reduced motion, and stops if the student leaves the step. The pictures are drawn from the model's numbers; the page says they are not a film of real events.

### Art pass on the scene (30 December 2026)

Second piece of the owner's request for a more game-like, better-looking model. The dusk scene gained stars, a thin moon, drifting cloud, hedgerow trees on the skyline, ground mist, evening light with darker corners, and a little grain. The rough grass swayed, the voles moved, and one owl quartered the grass and dropped onto a vole. That movement was decoration and carried no data. It was removed on 31 December 2026, with its "Pause movement" button and the falling rain and snow: the site's diagram standard says to remove what does not teach, and the owner approved "nothing moves unless something is happening". The scene now changes only while years are playing.

## Vocabulary

Each step explains its terms in the text when they first appear and lists them again under "Words in this step". Meanings follow `public/dictionary/data.json` where it has the term (population, species, carrying capacity, competition, intraspecific and interspecific competition, interdependence, producer, predator, prey, biotic factor, abiotic factor, conservation).

**Limiting factor** is used here for the resource in shortest supply for a population. The dictionary entry (SCI-0503) gives the photosynthesis sense, "a condition that restricts the rate of a process". AQA's A-level specification does not use the term for populations; an OCR A mark scheme does. This is a different sense, not a conflict, and is recorded here so that a later vocabulary review can decide whether the dictionary needs a second sense.

## The model

A square 5 km by 5 km, as 25 squares of 1 square kilometre. One step is one year: breeding, then winter. A Python copy of the model, used to tune it over 2,000 runs for each of ten set-ups, is kept in the owner's Claude project (`claude/barn-owl-model-v0.py`, results in `claude/barn-owl-model-status.md`).

- Food for a pair is the rough grass within 2 km of its nest, shared with other pairs hunting the same ground, multiplied by that year's vole level. Twenty hectares in an average vole year meets a pair's needs.
- A pair needs a nest site. Whether it breeds, and how many chicks fledge (0 to 6), depends on food.
- Adult and first-year survival depend on food and the winter. The road kills mostly first-year owls, more the closer the nest is. Screening removes most road deaths.
- Half of the surviving young leave the map. The rest, and an occasional arrival from outside, look for a mate or an empty nest site with enough food.
- Level 1 uses one fixed story of ten years (vole years: average, many, average, few, repeating; a wet winter after year 3, a hard winter after year 4, a wet winter after year 8) and shows the average of 300 runs, so that a sound decision always gives the expected result. Chance is planned for a later level.

Typical results: the land today about 0.9 pairs; six nest boxes alone 1.1; 150 hectares with only the barns 1.8; 100 hectares with boxes about 4; road open 3.4 pairs and 11 owls killed in ten years; road screened 3.8 pairs and 2 killed.

### Published figures used

| Figure | Value | Source (read 29 December 2026) |
| --- | --- | --- |
| Adult survival per year | 0.72 | British Trust for Ornithology, BirdFacts: barn owl |
| First-year survival | 0.37 | BTO BirdFacts |
| Chicks reared | six or more in good small-mammal years, one or two in poor years | BTO BirdFacts |
| Rough grass within 2 km of a nest site, mixed farmland | 17 to 26 hectares | Barn Owl Trust, habitat requirements (University of York research) |
| Diet | field voles 45%, common shrews 20%, wood mice 15% | Barn Owl Trust, hunting and feeding |
| Winter | most deaths December to March, mainly starvation; prey matters more than weather | Barn Owl Trust, barn owls in winter |
| Roads | an estimated 3,000 to 5,000 of about 12,000 young a year killed; over 90% of casualties on major roads; risk out to 3 km; screening recommended | Barn Owl Trust, major roads |
| Field vole cycle | about four years, about tenfold from low to high | Mammal Society, field vole fact sheet |
| Margin type | rough grass margins linked to better fledging; wildflower margins not | Game and Wildlife Conservation Trust study summary |
| Young owls leaving | dispersal is typically August to November; the average distance in Britain is 7.8 km; more barn owls die during dispersal than at any other stage of life | Barn Owl Trust, "Barn Owls in autumn" (juvenile dispersal), read 31 December 2026 |

The model's own results were compared with these: adult survival came out at 0.63 to 0.74 and first-year survival at 0.36 to 0.46 across set-ups.

### Estimates with no published source yet

Food found away from rough grass (30% of need); road risk by distance (50% within 1 km, 30% at 1 to 2 km, 15% at 2 to 3 km, adults at 30% of that); screening leaves 20% of road deaths; how often wet and hard winters come and what they cost; about 0.8 young owls arriving from outside each year; half of the young that survive settling outside the map (the map is 5 km across and the average dispersal distance is 7.8 km, so the true share may be higher); "20 hectares per pair" as a reading of the Barn Owl Trust's 17 to 26 hectares, which their page does not state per pair.

## Artwork and map

All artwork is drawn in code in the page; there are no outside images.

- **Scene.** A dusk side view: a barn owl on a post, two old barns, nest boxes on poles, rough grass, field voles, and in step 5 a road, a lorry, screening hedges and an owl's flight path. It redraws as the controls change. An owl face in a barn or box marks a nest site used by a pair. It appears as "Before" in the task and "After ten years" in the result: the same scene in two states.
- **Map.** Places are in roughly their real positions, from Ordnance Survey grid references. The square runs from easting 439.5 to 444.5 km and northing 309.7 to 314.7 km: Coalville, Ravenstone, Hugglescote, Donington le Heath, Ellistown (position estimated), Ibstock, Sence Valley Forest Park and the River Sence. Fields, small woods and the strips of rough grass are illustrative. The fast road is made up for the story, and the page says so.
- Real nest sites are not shown and must never be added: barn owls are protected from disturbance at the nest.

## Limits (also stated on the page)

Simulated numbers, not counts from real farms. One food supply stands for field voles, shrews and mice. Chance is left out of Level 1. Several values are estimates, listed above.

## Not started

Counting voles by mark-release-recapture (the next level; needs a sourced figure for field voles per hectare), competition with kestrels and energy transfer, then red squirrels, grey squirrels and pine martens. Links from lessons to this page. Rereading the AQA and OCR examiners' reports in the boards' own files for the question wording.
