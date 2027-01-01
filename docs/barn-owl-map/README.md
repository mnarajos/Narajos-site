# Barn owls: the map as the game (plan and prototype)

Status: **proposal and prototype**. Nothing in this folder is on the website, and merging it approves nothing. The only agreed parts are the owner decisions in section 3, which carry their date. Written by Claude on 31 December 2026 for the owner and for a second review by Codex. That review is done (issue #1907); section 12 has each finding and Claude's answer. Section 13 is Claude's own play test of the same day, the research on game design it drew on, and what changed in the prototype and on the live page because of it. Section 14 is the owner's feedback that afternoon on the graph and the symbols, what changed, and a proposal, not built, for a choice that makes no difference to the owls. Section 15 is the owner's nine comments on the prototype later that afternoon, what changed because of them, the three choices of section 14.6 now decided, and a proposal, not built, for putting what people want the land for into the game. Section 16 is the agreed words for the parts of the game. Section 17 is round 3 of the prototype, built that evening. Section 18 is the owner's feedback later that evening on stepping, the vole pictures and lone owls. Section 19 is what followed when a first player could not tell what to do: one instruction and one button at a time, a softer call, and Claude's views on the map of Hugglescote and on an opening film.

## 1. What is in this folder

| File | What it is |
| --- | --- |
| `README.md` | This plan. |
| `prototype.html` | Two rounds of the game played on a map, in plain shapes. One file, no network requests. Open it in a browser. It is not under `public/`, so it is not published. |
| `board-numbers.mjs` | Reproduces every figure in section 6. Run `node docs/barn-owl-map/board-numbers.mjs` (about one minute, no browser). Add `--every-board` to judge every possible round 1 board as well (about four minutes), and `--land-b` for the probe of a different land (about one minute). |

The live page that the plan would change is `/teaching/simulations/barn-owls/` (`public/teaching/simulations/barn-owls/index.html`). Its record is `docs/barn-owl-simulation.md` and its check is `scripts/check-barn-owls.mjs`. The model, its published figures and its estimates are described there and are not repeated here.

The artwork trial (two pictures in two treatments, a species sheet and a symbol sheet) is with the owner as a private preview. It is not in the repository.

## 2. Why

The page has three parts. **Play** is a game of three rounds with awards. **Level 1** is five teaching steps on what limits a population. **Level 2** is five teaching steps on chance.

On 30 December 2026 the owner asked for an adversarial review of the game: improve the game design while keeping it educational, reduce cognitive load, make the graphics beautiful and realistic, use symbols in place of text where possible, and make it much easier to understand what is going on. The review (31 December) measured the page on a phone-sized screen, 390 by 844 pixels, and listed 30 faults. Five mattered most:

1. A student could not play without scrolling. The choices began 1.2 screens down, the Run button 1.6 to 2.0 screens down, and the result was 1.9 screens long with 263 words and 32 numbers.
2. The picture was not the model. The model is a map 5 km by 5 km, on which it matters how close rough grass is to a nest and how close a nest is to the road. Play showed a side view that hid this.
3. Awards could be won while the goal was missed, and no line said whether the goal was met.
4. A round could be finished by trying every set of choices.
5. Twenty-three groups of shapes moved all the time, including while the student read.

**The first change (pull request #1899)** put right what could be put right on the page as it is: a verdict of "Goal met" or "Not yet", awards only with the goal met, the choices beside or directly under the picture, a Run bar that stays on screen, a film that can be paused and stepped, a year-by-year record, and no movement unless something is happening. It could not make the picture the model, and the choices are still buttons with amounts on them. That is what this plan is for.

## 3. Owner decisions (31 December 2026)

The review ended with ten decisions, each with options and Claude's lean. The owner replied "Go with all your leans". So:

1. Put right the live page now. Prototype the map off the site. Decide on a rebuild after the owner and a few students have tried the prototype.
2. Claude draws the map, the symbols and the animals in code. A trial of a painted treatment covers two pictures only.
3. A symbol always has a short word beside it.
4. Rounds 1 to 3 show one typical ten years. Chance arrives as its own round.
5. Nothing moves unless something is happening.
6. An award needs the goal met. The people the awards celebrate are met in an album, not in the result.
7. "What held them back" is shown after the second miss, not the first.
8. Specification codes sit in a "For teachers" fold lower down the page.
9. Rachel Carson is celebrated in a new round on rat poison, with facts checked against sources first.
10. A second attacker: Codex by a written brief, and three to five students thinking aloud with the owner.

The owner's earlier exception still holds and is not widened here: this page is the one place on the site with awards (30 December 2026, recorded in `docs/barn-owl-simulation.md`).

## 4. The proposal

### 4.1 Eight principles

1. **The map is the game.** What the student touches is what the model works out.
2. **One screen for each moment**: choose, watch, verdict. No scrolling inside a round.
3. **Symbol first, a short word beside it, numbers last** and on request.
4. **Movement only when something happens.**
5. **Show why, not only what.**
6. **One new idea in each round**, and chance only after the basics.
7. **An award means the goal was met.**
8. **Real species, a real place, honest scale.** The map shows the system. A close-up shows the animal.

These follow `docs/visual-learning-guidance.md` (one place to look at a time, each word on the thing it describes, the cause just before its effect, readable on a phone) and `docs/diagram-standard.md` ("Remove what does not teach").

### 4.2 Rounds, one new idea each

| Round | New idea | Piece to place | Goal | Matches |
| --- | --- | --- | --- | --- |
| 1 Food | Food limits the population | Meadows of rough grass | At least two pairs on the land after ten years | Level 1, steps 1 and 3 |
| 2 Homes | With enough food, nest sites become the limit | Nest boxes | Four pairs | Level 1, steps 2 and 3 |
| 3 The road | Human impact, and a trade-off | Hedges; where the boxes go | Four pairs and few road deaths | Level 1, step 5 |
| 4 Luck | Chance; small and cut-off populations | A link to neighbouring land; 20 runs | Owls still present in most of 20 runs | Level 2 |
| 5 Poison (later) | Poison passes along a food chain | Farms that stop using rat poison | To be designed | New |

Section 15.7 proposes one more round, on what people want the land for, after round 2. It is not agreed.

Play would give the experience of each idea. Levels 1 and 2 would name it, explain it and test it in exam wording, as they do now. Play does not cover the specifications by itself: a verdict does not name carrying capacity or say why a population changed, and no round shows competition between species.

### 4.3 One round on one phone screen

| Moment | On the screen | The student | Words to read |
| --- | --- | --- | --- |
| Start | The map with two barns, the goal as outlines of owl pairs, a tray of pieces, a Run button | Reads almost nothing | 12 or fewer |
| Choose | A tapped square gains a meadow or a nest box. Voles appear in a meadow at once. | Places pieces | None |
| Watch | The year on the map. Chicks appear at nests. Each year's gains and losses appear as symbols with a word. | Watches, steps or skips | 6 or fewer a year |
| Verdict | "Goal met" or "Not yet", with the goal outlines filled or empty. After a second miss, one line says what held the owls back. | Changes the board or moves on | 15 or fewer |

### 4.4 Showing what is going on

- **Goal outlines** that fill as pairs settle, so the goal is always in view.
- **A year-by-year record** that stays on screen: pairs, voles (few, average, many) and the winter.
- **Causes as symbols with a word**: chicks, arrived, died over winter, moved away, found no nest site with enough food (first written here as "found no place to breed"), killed on the road. Pull request #1899 makes the model count these. Since the afternoon of 31 December each is a small picture of the thing (section 14).
- **"What held them back"** after a second miss.
- **Squares that are too far** from every nest are marked.
- **A grid of 20 tiles for 20 runs** in the luck round. Pull request #1899 adds this to the live page.

### 4.5 Movement and awards

Nothing moves while the student reads or chooses. Every film can be paused, stepped and replayed, and a device set to reduce motion gets still pictures to step through. An award counts only when the round's goal is met, and there is no award for speed or for a first attempt.

## 5. The prototype

`prototype.html` tests one idea: that the map can be the game board. It is in plain shapes on purpose.

**Read sections 17 to 19 with this one.** This section describes rounds 1 and 2 as they stood on the afternoon of 31 December. Later the same day the prototype gained a third round (17), one button and arrows for voles (18), and one instruction at a time with a softer call (19). Where they differ from this section, they are the current state.

**Since 31 December 2026 the prototype plays on land B** (owner: "Go with leans", after the probe in section 6). Both barns stand side by side in the south-west corner, so 16 of the 25 squares start hatched as too far. Round 1 is unchanged apart from the land. Round 2 starts with two meadows by the barns and four in the north-east that no barn can reach, and the student places three nest boxes; goal, four pairs. The figures in section 6 for "the first land" describe the earlier version and are still reproduced by `board-numbers.mjs`; the land B figures come from `--land-b`. The model's own list of barns is untouched: the game passes its two barns to the model as the starting nest sites.

- **The board.** 25 squares, each 1 km across, each a button. Two barns with a pair of owls in each. One owl face is one owl, and a pair is always drawn as two faces. A ruler under the last column reads "1 km". The map is one Tab stop: the arrow keys move between squares, and Enter or Space places a piece. **Nothing marks the squares that are too far from a nest until the round's first ten years have run** (owner's comment, 31 December; section 15.3). Until then no square is hatched, the legend has no line for it, a square's spoken name does not say whether it is in reach, and a tap is not answered. After the first run the squares more than 2 km from every nest are hatched and the legend gains "too far: over 2 km from any nest".
- **A screen to read first.** Each round opens with its title, two or three sentences, one picture and a "Begin" button. Round 1: the owner's two sentences ("Barn owls in England mainly eat rodents called field voles, which live in tall, rough grass. Barn owl populations in England are often limited by food availability."), a food chain drawn as rough grass, field vole and barn owl with a word under each, and the reason for the limit, "Farmers here grow crops and keep cattle. They can spare 4 meadows." Round 2: "Both barns are full. Barn owls do not defend a territory, so more pairs can nest here, even close together.", a nest box labelled "nest box: room for one more pair", and "Volunteers have made 3 nest boxes." The same sentences are in a fold on the map screen, "About this round". Added on 31 December so that the map screen fits a phone (section 15.3).
- **The first move.** Above the map: "Start:", the two pairs drawn, "2 breeding pairs"; then "Goal: still 2 pairs after 10 years" (round 2: "Goal: 4 pairs after 10 years"). A strip joined to the top of the map carries the instruction and the pieces: "Tap a square to plant a meadow." and under it "You have 4 meadows left.", followed by the pieces left drawn as small copies of the piece (round 2: "Tap a square to put up a nest box."). With none left it reads "Tap a meadow to take it back." and "You have no meadows left." Run is an outline until a piece is on the map. The wording of the strip and of the start is the owner's (31 December). Before that the instruction was written over the map until the first piece was placed, with a separate line, "Meadows left: 4 of 4". Before 31 December's play test (section 13) the only instruction was the smallest text on the screen, under a full-width green button that did nothing.
- **An answer to every tap, once the first ten years have run.** The line under the map then says what the piece just placed can do: "In reach: owls can hunt these voles." or "Too far: no owl can hunt here."; for a nest box, how many meadows are in reach of it. The hatching redraws at once when a nest box goes up. Before the round's first run a tap places the piece, the strip counts it, and nothing says whether it is in reach.
- **Round 1, food.** Four meadows to place. A meadow is 20 hectares of rough grass, drawn to scale as a band that covers a fifth of its square. Start: 2 pairs. Goal: still 2 pairs after ten years. With no meadows the typical ten years ends with 1 pair.
- **Round 2, homes.** Six meadows are already in place: two by the barns and four too far from them. Three nest boxes to place. Goal: four pairs after ten years. Boxes beside the barns give three pairs in the typical run, and boxes by the far meadows give five.
- **Run 10 years.** The first ten years of a round wait for the student. Each year is one picture, the land as that year ends, and it stays until "Next year" is pressed: the owls at each nest, a chick in its shell with "+2" under a nest for two chicks raised there, an owl's face with crosses for eyes for an owl lost from that nest (a dashed outline until the afternoon of 31 December; section 14), and under the map the year's line and its gains and losses, then the graph of the ten years. "Play" and "Skip" are beside "Next year". A later run in the same round plays by itself, one year a second, showing only the owls, with "Pause", "Next year" and "Skip". Then the verdict, the record of the ten years, and "Watch again". Before the play test every run played, with two beats a year: chick numbers showed for 0.4 seconds and a year lasted 0.9.
- **What the pieces changed.** The verdict gives the result for the same land with none of the student's pieces: "With no meadows: 1 pair." or "With no nest boxes: 2 pairs." It is the same typical ten years, worked out the same way.
- **The verdict judges one typical ten years.** The prototype runs the board 100 times with different luck (seeds 400 to 499). It takes the run whose number of pairs in year 10 is nearest the lower middle value of the 100. That run is shown, and the goal is met if its year 10 has enough pairs. A fold in the verdict, "How sure is this?", says in how many of the 100 runs the board reached the goal, as a count and a percentage.
- **"Check".** After a second miss, one line points at what to look at: too few places to nest; nest boxes with no meadow within 2 km; meadows too far from any nest; or possibly too little food for this many pairs. It states what is so on the board. It does not test the cause through the model, so it does not say "held back by".
- **The model** is a copy of the live page's model with the road taken out. The random draws the road would use are kept, so a run matches the page's model with its road switched off. Claude compared 500 runs (5 boards, seeds 400 to 499) with the page's model: 0 differences in pairs, chicks, deaths, departures and owls each year. The comparison script is not in the repository; Codex repeated the comparison independently and found the same (section 12). The copy also accepts a list of starting nest sites, which the prototype does not use and `board-numbers.mjs --land-b` does.
- **Words.** Each uncommon word is explained where it is first used: field vole and rough grass on round 1's reading screen (the owner's text and the food chain), nest box on round 2's. The legend under the map names the barn ("barn: a pair nests here"), in round 2 the nest box ("nest box: room for one more pair"), after the first run the hatching, and the scale. One fold under the game, "What this model shows and leaves out", says what a square and a meadow measure and what the model simplifies. Until 31 December's comments there were three folds there ("Words", "What this prototype is for" and "What to look for when trying it"), and the legend read "barn: a place to nest". The river that was drawn across the first versions has gone: it had no label and no part in the model.
- **Not in it:** the road, chance, awards, the artwork, questions, and saved progress.

## 6. What tuning the prototype showed

All figures are from `board-numbers.mjs`: 1,000 runs for each board, seeds 400 to 1399.

**Where a piece goes rarely changes the result. How many pieces, and of which kind, changes it a great deal.**

| Round 1 board (two barns, no boxes) | Runs with 2 or more pairs after ten years | Runs with no pairs left | Middle run |
| --- | --- | --- | --- |
| No meadows | 24% | 37% | 1 pair |
| 1 meadow in reach | 50% | 12% | 1 pair |
| 2 meadows in reach | 64% | 14% | 2 pairs |
| 4 meadows in reach | 81% | 5% | 2 pairs |
| 6 meadows in reach | 88% | 4% | 2 pairs |
| 4 meadows too far | 24% | 37% | 1 pair |
| 2 in reach and 2 too far | 64% | 14% | 2 pairs |

- 19 of the 25 squares are within 2 km of a barn. Over 300 random boards of four meadows, all in reach, the chance of two or more pairs ran from 70% to 82%.
- **Round 1 can hardly be lost.** Of the 12,650 ways to place four meadows, the prototype says "Goal met" for 12,395 (98%). Every board with two or more meadows in reach meets the goal, wherever they are. With one in reach, 140 of 380 boards meet it. With none in reach, or nothing planted, no board does. (`node docs/barn-owl-map/board-numbers.mjs --every-board`, about four minutes.)
- **A winning board still loses a pair in about one run in five.** With four meadows in reach, two or more pairs remain in 81% of runs. The typical ten years hides the other 19%.

| Round 2 board (four meadows fixed; goal four pairs) | Runs with 4 or more pairs | Middle run |
| --- | --- | --- |
| No pieces placed | 0% | 2 pairs |
| 5 new meadows, no boxes | 0% | 2 pairs |
| 4 boxes spread, each within 2 km of a meadow | 71% | 4 pairs |
| 4 boxes beside the barns | 71% | 4 pairs |
| 4 boxes along the north edge | 64% | 4 pairs |
| 4 boxes in the north-east corner | 33% | 3 pairs |
| 2 boxes in the north-east corner, 2 meadows beside them | 68% | 4 pairs |
| 2 boxes in the north-east corner, 2 meadows in the south-west | 30% | 3 pairs |

- **Round 2 is decided by using at least two nest boxes.** With two or more boxes on squares picked at random, the goal was met on 295 to 300 of 300 boards. With one box or none it was met on 0 of 300.
- Position does matter in one case: boxes grouped where no meadow is within 2 km (33% and 30% above). Even there a box is poorer, not useless, because every square starts with 1 hectare of rough grass, as on the live page. So the hatching and the "held back" lines state a simpler rule than the model applies.
- **Position matters most for the road**, which the prototype does not have. In the live page's model, with a road along the north edge, six meadows and four boxes: boxes in the two rows nearest the road gave 29 owls killed on the road in the middle run; boxes in the second and third rows 25; boxes in the two rows furthest from the road 9.

What this means: on a map 5 km across with a hunting range of 2 km, almost every square is within reach of a barn. The 2 km comes from the Barn Owl Trust's figure for rough grass within 2 km of a nest site (recorded in `docs/barn-owl-simulation.md`), and should not be changed to make a better game. So in rounds 1 and 2 the map shows the model clearly, but placing is not yet a real decision. Three ways forward, none chosen:

- **A. Fewer places.** In rounds 1 and 2 the student taps a few marked places. The map is a picture of the model, and free placing starts with the road round.
- **B. A different board.** Keep the model's rules and change the land: for example both barns in one part of the map, so that nest boxes open up new ground and need meadows near them.
- **C. Start on the road.** Make the road round the first round on the map, and keep the present buttons for food and homes.

**A probe of B** (`board-numbers.mjs --land-b`; the same rules, 1,000 runs for each board). Both barns stand side by side in the south-west corner. Only 9 of the 25 squares are then within 2 km of a barn.

| Board on land B | Runs that reach the goal | Middle run |
| --- | --- | --- |
| Round 1, no meadows | 7% with 2 or more pairs | 1 pair |
| Round 1, four meadows in reach | 81% | 2 pairs |
| Round 1, four meadows too far | 7% | 1 pair |
| Round 2, three boxes beside the barns | 29% with 4 or more pairs | 3 pairs |
| Round 2, three boxes in the north-east, by meadows that no barn can reach | 77% | 5 pairs |
| Round 2, two boxes beside the barns | 24% | 3 pairs |
| Round 2, two boxes in the north-east | 67% | 4 pairs |

Round 2 here starts with two meadows by the barns and four in the north-east, too far from both barns. On this land the place of a piece decides the result about half the time: four meadows on random squares win round 1 on 170 of 400 boards (it was 98% on the first land), and two nest boxes on random squares win round 2 on 218 of 400 boards (it was 295 of 300). The idea it carries is true to the animal: rough grass feeds no owls until there is a nest site within reach of it.

**Leans.** Codex favours B, with A as the fallback (section 12). Claude leaned to A before the probe and to B after it. The choice is the owner's.

## 7. Finish-line numbers

Measured at 390 by 844 pixels.

| Measure | Before (30 December) | Live page after #1899 | Prototype | Target |
| --- | --- | --- | --- | --- |
| Words on the first screen | About 90 | About 91 | 87 | 30 or fewer |
| Scrolling to reach Run | 1.6 to 2.0 screens | None | None | None |
| The verdict | No verdict; a result of 263 words and 32 numbers | 25 words after a win, 27 after a second miss (rounds 1 and 2) | 19 words and 4 numbers after a win; 26 words and 5 numbers after a second miss (with the fold closed) | 40 words or fewer, 6 numbers or fewer |
| Scrolling to try again | 1.9 screens | Choices 364 pixels below the top of the verdict | None | None |
| Sets of choices that earn an award with the goal missed | 2 of 10 in round 1 | None, over every affordable set | No awards | None |
| The film | 12.7 s; cannot be stepped | 9.45 s; pause, step, skip, replay | 9.4 s; pause, step, skip, replay | 10 s or less; pause, step, replay |
| Things moving while the student reads | 23 groups | None | None | None |
| Students who can say what each symbol means | Not tested | Not tested | Not tested | 4 of 5 with the word hidden; 5 of 5 with the word |
| Students who can explain why nest boxes alone failed | Not tested | Not tested | Not tested | 4 of 5 |
| A whole round by keyboard, and by screen reader | Automatic accessibility check passed; not played through | Keyboard tested by script (Tab order; arrow keys on the 20 tiles); screen reader not tested | Keyboard tested by script: a whole round, with 5 Tab stops from the top of the page to Run; screen reader not tested | Playable by each |

**After the play test of 31 December (section 13), same screen size.** Prototype: 93 words on the first screen (7 more for what is at stake in round 1, 7 for the instruction on the map, 5 for the barn in the legend, and fewer in the piece tray); the verdict is 21 words and 4 numbers after a win and 28 words and 4 numbers after a second miss, with the fold closed; the first ten years of a round are stepped, and a later run plays in 10.4 seconds, one year a second. Live page: the first ten years of a round are stepped, and a later run plays in 10.2 seconds; the verdict of rounds 1 and 2 gains the four words "How sure is this?".

The prototype misses the first target by a wide margin: 87 words against 30 when it was first measured, and 93 now. Of the 87, 25 are round 1's first lines, which explain what a field vole is, as the owner asks for every uncommon word. The 30 was Claude's own figure, and Codex calls it a trial target, not a proven threshold. Claude proposes to the owner that it be replaced by what the student test measures: whether a student places the first piece without help.

## 8. Limits

- Claude built the page, reviewed it, and built the prototype. The counts can be trusted. The judgements need a second reviewer.
- No student has used the page or the prototype.
- Screen sizes were emulated in Chrome: 390 by 844, 360 by 640 and 320 by 640. No physical phone, no Chromebook, no screen reader, no Firefox or Safari.
- Since the afternoon of 31 December (section 15.3) the map, the pieces left and the Run button are in view together, once Begin is pressed, at 360 by 640, 320 by 640 and 320 by 568. On the shorter screens tried (667 pixels tall and less) the title and the round buttons scroll off the top at that moment. Before this, on screens 640 pixels tall the pieces were below the first screen and the Run bar covered the bottom tenth or so of the map.
- Several model values are estimates. They are listed in `docs/barn-owl-simulation.md`.
- The research behind the review was read as abstracts and summaries, not full papers.
- The play test in section 13 is the builder looking again at phone size. It is not a test with students, and it was not done on a physical phone.

## 9. Questions for a second attacker

Asked on 31 December 2026 about the first version of the prototype. The answers are in section 12.

Each needs an answer with what was tried, the evidence, a severity on the site's scale (High: can teach the wrong relationship, or makes a central mechanism hard to interpret. Medium: something can be misunderstood. Low: a presentation issue with limited effect) and a suggested change. "No fault found" is an answer if it says what was tried.

1. **The model copy.** Does `prototype.html` run the same model as the live page with its road switched off? Check it your own way.
2. **The central claim.** Given section 6, is "the map is the game" true for rounds 1 and 2? Which of A, B and C is best, or what is better than all three?
3. **The verdict.** Is one typical ten years honest and understandable, when a winning board in round 1 still loses a pair in about one run in five? What should be shown?
4. **Wrong ideas.** What wrong idea could a student aged 11 to 18 leave with? Consider the hatched "too far" squares, a meadow of 20 hectares drawn as filling a square of 100 hectares, and owls always shown at the nest.
5. **The science.** Check every sentence a student reads in the prototype against the figures recorded in `docs/barn-owl-simulation.md`.
6. **The first screen.** It has 80 words against a target of 30. What should go? Is 30 the right target?
7. **"Held back by".** Is the line right for the boards you try? Does it give the answer away?
8. **The rounds.** Is the order in section 4.2 right, with one new idea each? What should round 1 be, if 98% of boards win it?
9. **Keyboard and screen reader.** Can a whole round be played by each? What should the 25 squares do?
10. **Small screens.** What breaks at 360 by 640 and at 320 pixels wide?
11. **The exam boards.** Do the rounds serve the ideas they name in AQA and OCR A (carrying capacity, limiting factors, competition, human impact), or drift from them?
12. **What to cut.** If only one part of section 4 were built, which should it be, and what should be dropped?

## 10. Next

1. Done: the second review, and Claude's answer to each finding (section 12).
2. Done: the prototype plays on land B (owner, 31 December 2026).
3. Done: Claude's own play test, the research on game design, and the changes that came from them (section 13).
4. The student test with the owner.
5. The owner decides whether to rebuild Play on the map, and which of A, B and C.
6. If so: build it beside the present Play and swap when the numbers in section 7 are met. Then carry the map and the symbols into Levels 1 and 2.
7. The owner chooses how what people want the land for enters the game (section 15.7). Claude then prototypes that round off the site.

## 11. Research read for the review

Read on 31 December 2026 as abstracts and summaries.

- Sundararajan and Adesope (2020), a meta-analysis of the seductive details effect, Educational Psychology Review 32(3).
- Nielsen Norman Group, "Icon Usability".
- Skulmowski and colleagues (2022), a review of learning with realistic visualisations, Educational Psychology Review.
- Galesic, Garcia-Retamero and Gigerenzer (2009), "Using Icon Arrays to Communicate Medical Risks: Overcoming Low Numeracy", Health Psychology.
- Habgood and Ainsworth (2011), "Motivating Children to Learn Effectively: Exploring the Value of Intrinsic Integration in Educational Games", Journal of the Learning Sciences.
- Sailer and Homner (2020), "The Gamification of Learning: a Meta-analysis", Educational Psychology Review 32(1).

For the play test of 31 December, eight more sources were read. They are listed with what each says in section 13.3.

## 12. The second review, and Claude's answers

Codex reviewed the first version of this folder on 31 December 2026 (its comment on issue #1907). It played both rounds at three screen sizes and by keyboard, compared 500 runs with the live page's model, and ran both commands of the numbers script. Claude checked each figure it relied on before accepting a finding. "Done" means changed in `prototype.html` in this folder.

| No. | Codex found | Its severity | Claude's answer |
| --- | --- | --- | --- |
| 1 | The copy of the model agrees with the live page in 500 paired runs. The note "the model is the same, only the way of choosing has changed" claimed too much. | Low | Accepted. Done: the note says the calculation is the website's with its road switched off, and that the land and the way of choosing differ. |
| 2 | The map shows the calculation, but the place of a piece barely decides rounds 1 and 2. Favours B, with A as the fallback. The 2 km must not be shortened to make the game harder. | High | Accepted as a finding. The choice of A, B or C is the owner's. Claude ran the probe of B in section 6: on a land with both barns in one corner, place decides the result about half the time. |
| 3 | "Goal met" is shown for a board that ends below two pairs in 23 of its own 100 runs, and the same board always shows the same run. | High | Accepted. Done: the fold "How sure is this?" gives the count and the percentage. The main line stays one typical ten years, as the owner decided. Owed to the live page too. |
| 4 | Three wrong ideas. "Both pairs still here" says the same owls survive, but owls die and are replaced. A green square showed 20 hectares as 100, and bare squares already hold 1 hectare. "Owls hunt within 2 km" states a rule of the model as a limit on real owls. | High | All three accepted. Done: the goal reads "2 pairs after 10 years"; a meadow is a band covering a fifth of its square, and the notes give the 1 hectare in every square; the notes say that in this model only rough grass within 2 km of a nest feeds the pair there, and that this is not a limit on how far a real owl can fly. |
| 5 | Voles in the picture stand for voles, shrews and mice. The 20 hectares for a pair and the 2 km are the model's choices. "Young barn owls leave" needs its scope. | High | Accepted. Done: "Words" says voles stand for all the small mammals that barn owls eat; "Most young barn owls leave the place where they hatched in their first autumn". That fact is sourced (Barn Owl Trust, juvenile dispersal), and pull request #1899 records it in `docs/barn-owl-simulation.md`. |
| 6 | 77 words on the first screen. The Run bar cut off the instruction for taking a piece back. Thirty is a trial target, not a proven threshold: test with students, do not trim names to reach it. | Medium | Partly accepted. Done: the instruction is one line and shows in full above the Run bar at 390 by 844. Kept: the tag "Prototype in plain shapes", because the page must say what it is, and "Now: a pair of owls in each barn", because it teaches that two faces are a pair. The target itself is the owner's to change (section 7). |
| 7 | "Held back by" names something true of the board, not a tested cause, and one change may not be enough (boxes on squares 4 and 21). | Medium | Accepted. Done: the line starts "Check:" and says what is so. A rebuild should test each cause through the model, as the live page does for its own line. |
| 8 | The order of rounds is coherent, but round 1 gives little evidence about place. One meadow on square 6 reaches the goal in 47 of 100 runs, on square 18 in 62. Try a first round with one meadow on a redesigned land, checked over many runs. | High | Accepted as a proposal, and both figures confirmed. Not built: it depends on the owner's choice. Claude's note: 47 against 62 is too small a difference to show with one typical run. Land B gives 7% against 81%. |
| 9 | Both rounds took 62 Tab presses. The 25 squares were 25 stops. Use one stop with arrow keys. | Medium | Accepted. Done: the map is one Tab stop; the arrow keys, Home and End move between squares; 5 Tab stops from the top of the page to Run. Stepped years and the result are announced, and autoplay is not, which is what Codex asked for. A play-through with a screen reader is still not done. |
| 10 | At 360 by 640 and 320 by 640 the Run bar overlaps the map and the pieces are below the screen. At 390 by 844 it covered part of the instruction. | High | Partly done. At 390 by 844 the whole round is above the Run bar. No sideways scrolling at the three sizes, and every button is at least 44 pixels each way (the round buttons were 37 wide). Not done: screens 640 pixels tall still need a scroll. Claude rates that Medium, because everything is reached by one obvious scroll. A rebuild needs a shorter header for such screens. |
| 11 | AQA 3.7.4 was read. OCR was taken from this repository's record, not OCR's own document. Play alone shows no competition between species and does not name carrying capacity. | Medium | Accepted. Section 4.2 now says so. OCR's wording is still to be checked against OCR's own document. |
| 12 | If one thing is built, build the map with the road comparison (29 owls killed against 9), still and labelled. Defer the film polish, the awards album and the poison round. | Medium | Recorded for the owner. It is way forward C. Claude agrees that the album and the poison round come last. |
| Extra | One owl face meant one owl on the map and one pair in the goal and the record. | High | Accepted. Done: one face is one owl everywhere, and a pair is two faces in the goal, the verdict, the record and its key. |
| Extra | "Found no place to breed" also counts young owls that found an empty nest box with too little food near it (five boxes on squares 0, 2, 4, 20 and 24). | Not given | Accepted. Done: "found no nest site with enough food". The live page has the same wording. |

**Owed to the live page, and not changed by this folder:** the wording "found no nest site with enough food"; a "How sure is this?" fold on rounds 1 and 2; "Most young barn owls leave". On the live page one owl face always means one pair, so the symbol fault does not arise there.

**Still not checked by anyone:** a screen reader, a physical phone, and students.

## 13. Claude's own play test, and what the research on game design says (31 December 2026)

The owner asked: "Try it yourself, does it seem confusing if things are too symbolic? If instructions are hard to determine from contextual info? And if it goes too quickly with symbols flashing? research principles of game design to see how to improve it".

### 13.1 How it was tried

Claude played the prototype on land B, and Play on the live page, in Chrome at 390 by 844 pixels with touch input and motion allowed, as a first-time player would: the first screen, a first tap, a run with nothing useful placed, and a win. A picture was taken every quarter of a second through the first three years of each film, and every picture was looked at. This is the builder looking again at phone size. It is not a test with students.

### 13.2 What was found

| The owner's question | The prototype, before | Play on the live page, before |
| --- | --- | --- |
| Too symbolic? | Yes. The barn had no word, and the legend's "nest" was not tied to it. A blue river crossed the map with no label and no part in the model. A meadow was a thin strip whose voles were too small to recognise. A meadow planted out of reach looked the same as a useful one, and nothing said otherwise until two runs had failed. "20 ha" was not explained on the screen. | Partly. The picture is a scene, so less of it is symbolic. But what changes in it from year to year is one owl face about 10 pixels wide in a doorway, while the largest thing in the picture, the owl on the post, never changes and stands for nothing that is counted. The cost of a choice is shown as dots with no word. |
| Instructions hard to work out from what is on the screen? | Yes. The first lines said "Plant your 4 meadows", but the only instruction for doing it was the smallest text on the screen. It sat under a full-width green "Meadow, 20 ha" button that did nothing when pressed, because it was the only kind of piece. Nothing on the squares said they could be tapped. The two full-width green buttons, Meadow and Run, looked alike. | Less so. The choices are ordinary buttons with the chosen one filled in. No line says to spend the points before running, and on the first screen the choices are below the picture. |
| Too quick, with symbols flashing? | Yes. A year lasted 0.92 seconds, in two beats. Chick numbers ("+3") showed for 0.4 seconds and vanished, with nothing to show what became of the chicks. A year's gains and losses were hidden unless the film was paused. In a winning run the map looked the same for ten years, and after "Goal met" it looked exactly as it did at the start. | Yes. A year lasted 0.92 seconds, in two beats, so the label on the picture changed twice a year ("Year 2", then "Year 2: 1 pair") while almost nothing else in the picture changed. The caption did not change and the year table was blurred, so nothing told the story of a year unless the film was paused. |

### 13.3 What the research says, and what it changed

Read on 31 December 2026 as abstracts and summaries, and for the two design texts as secondary accounts. The studies support the direction, not a particular layout, and most were not done with school students playing a game.

| Principle | Source | What it says | What it changed here |
| --- | --- | --- | --- |
| Let the learner set the pace | Rey and others (2019), a meta-analysis of the segmenting effect: 56 investigations, 88 comparisons. <https://doi.org/10.1007/s10648-018-9456-4> | People remembered and used more when a lesson came in segments they stepped through than as one continuous run, with small to medium effects. Pauses built in by the designer helped as well. | The first ten years of a round wait for "Next year". |
| What disappears has to be held in mind | Wong, Leahy, Marcus and Sweller (2012), "Cognitive load theory, the transient information effect and e-learning", Learning and Instruction. <https://doi.org/10.1016/j.learninstruc.2012.05.004> | In an animation each state is replaced by the next. The authors predicted, and found in a paper-folding task, that over long sections an animation loses its advantage over still pictures. A later study with children did not always find this. | A stepped year stays on screen whole: its picture, its line, its gains and losses. A lost owl leaves a dashed outline. The year table keeps the record. Nothing is shown for less than a second. |
| It must be possible to take in | Tversky, Morrison and Betrancourt (2002), "Animation: can it facilitate?", International Journal of Human-Computer Studies 57, 247 to 262 | Animations are often too complex or too fast to be perceived accurately. Letting the viewer control them may overcome this. | One picture a year, and no numbers that appear and vanish while the years play. |
| Point at what matters | Alpizar, Adesope and Wong (2020), a meta-analysis of the signaling principle: 29 studies, 2,726 participants. <https://doi.org/10.1007/s11423-020-09748-7> | Cues that guide attention to the important part helped learning. A summary gives the average effect as d = 0.38. | The instruction sits on the map until the first piece is placed. The line under the map answers each tap. Run is an outline until there is something to run. |
| Guide with the layout, not a paragraph | Podolefsky, Moore and Perkins (2013), implicit scaffolding in PhET simulations, <https://arxiv.org/abs/1306.6544>. Andersen and others (2012), "The impact of tutorials on games of varying complexity", CHI 2012, over 45,000 players | PhET frames exploration with what controls look like, limits, cues and feedback, without written guidance. In the games study, tutorials raised play time by up to 29% in the most complex of three games and made no significant difference in the two simpler ones. | No tutorial screen was added. The instruction is seven words at the place of action, and it goes once it has been followed. |
| A choice must have a result the player can see | Salen and Zimmerman (2003), Rules of Play, on "meaningful play", read in secondary accounts | A player must be able to see that an action had an effect, and the effect must matter to the rest of the game. | Every tap is answered at once. The verdict says what the land does with none of the student's pieces. Round 1 now says what is at stake. |
| Give a sign of what can be done | Norman (2008), "Signifiers, not affordances", Interactions 15(6) | What people need, and what a design must provide, is a perceivable sign of what can be done. | The full-width piece button pointed the wrong way: it looked like the thing to press and did nothing. It has gone, and the pieces left are small pictures of the piece. |
| Feedback that informs, not decoration | Hicks and others (2019), "Juicy game design", CHI PLAY 2019: two studies, 40 and 32 players | Extra visual effects made games look better, but improved players' sense of competence only in some conditions. | No effects were added to make a win feel bigger. A win is made visible by the comparison with no pieces. |

The site's own guidance (`docs/visual-learning-guidance.md`) already asks for most of this: hold each result for a second or two, leave evidence behind, show a control's effect at once and close to what it changes, and use the layout to suggest the first move.

### 13.4 What changed in the prototype

1. The instruction is on the map until the first piece is placed: "Tap a square to plant a meadow", or "Tap a square to put up a nest box".
2. The piece button that did nothing has gone. The pieces left are drawn as small copies of the piece ("Meadows left", 4 of 4). Run is an outline until a piece is on the map, so the solid button is always the next thing to do.
3. The legend names the barn, and in round 2 the nest box, as places to nest.
4. The river has gone.
5. The voles on a meadow are drawn larger.
6. Every tap is answered on the line under the map: in reach or too far for a meadow, and the number of meadows in reach for a nest box.
7. The first ten years of a round are stepped. Later runs play, one picture a year for a second each; while they play only the owls change, and the record below is blurred, as the site's guidance asks. (The blur was taken out later the same day: section 14.)
8. In a stepped year the chick numbers stay for the whole year, a lost owl leaves a dashed outline, and a note explains only the marks that are on the map in that year. (Section 14 replaces the outline with a picture and drops the note.) The piece tray and the legend are put away while the years run, so that a year's line and events fit above the Run bar on a screen 640 pixels tall.
9. Round 1's first lines say what is at stake: "With too few voles, one pair here will probably be lost." That is true of this land: with no meadows, two or more pairs are left in 7 of 100 runs. Round 2's first lines say "top right" in place of "north-east".
10. The verdict gives the result for the same land with none of the student's pieces.
11. The fold "How sure is this?" is 46 pixels tall. It was 35, below the 44 the site asks for.

### 13.5 What changed on the live page, in the same pull request

1. The first ten years of a round wait for the student, as in the prototype. "Next year" is the main button, with "Play" and "Skip" beside it. This holds with reduced motion as well, because nothing plays by itself.
2. Each year is one picture, the land as that year ends, held for a second when the years play. The label on the picture no longer changes twice a year.
3. The three wordings owed from section 12: "found no nest site with enough food"; a fold "How sure is this?" in the verdict of rounds 1 and 2, with a count and a percentage; and "Most young barn owls leave".

One departure from the site's guidance is recorded in `docs/barn-owl-simulation.md`: the picture no longer shows a year's summer as its own beat before its winter. The order, voles, then winter, then pairs, is kept in the year's line, which the student now reads at their own pace.

Not changed on the live page: the picture, the choices, the points, the awards, round 3, and Levels 1 and 2.

### 13.6 Found and not changed: choices for the owner

- **How the first ten years run.** A: stepped the first time in each round, then played (built; Claude's lean, because the research on pace is the strongest of the eight). B: always played, at about two seconds a year, with the year's line under the picture. C: always stepped.
- **Level 2's time-lapse of single runs.** Its caption of about ten words changes every 1.15 seconds, so it has to be read while it plays. A: step it the first time, as in Play (Claude's lean). B: keep it playing and move the numbers out of the caption into a table that fills in. C: leave it.
- **The owl on the post in the live picture.** It is the largest thing in the picture and carries no information. A: leave it until the decision on the map (Claude's lean, because the picture would be replaced). B: make it smaller or remove it now.

### 13.7 What was checked after the changes

- The prototype's model against the live page's model: 500 runs, 0 differences.
- The prototype played through by script at 390 by 844, 360 by 640 and 320 by 640 (dark): both rounds, misses and wins, no errors, no sideways scrolling, no button or fold under 44 pixels.
- The map does not move when "Next year" is pressed by touch, and the year table keeps its place from year to year at all three sizes.
- After three misses the verdict is at the top of the screen whether the years are skipped at once, skipped part-way, played or stepped.
- By keyboard: 4 Tab stops from the top of the page to Run; focus goes to "Next year", then to the verdict; each stepped year and the verdict are announced.
- A year's line and events fit above the Run bar at 390 by 664, the height a phone's browser leaves, and at 360 by 640.
- The live page: `scripts/check-barn-owls.mjs` passes after being updated for the stepped years, the one picture a year, the wording and the fold.

Still not checked by anyone: students, a physical phone, a screen reader, Firefox and Safari.

## 14. The owner's feedback on the graph and the symbols (31 December 2026, afternoon)

### 14.1 What the owner said

After trying the versions of section 13, the owner said:

1. The plot of changes over time had "some kind of blur or opacity" over it, and that was distracting.
2. The plot was not easy to interpret.
3. The symbols for owls arriving and moving away were not intuitive, and nor were those for deaths and for new chicks.
4. Would it be good to have something neutral, that does not affect the number of owls? Perhaps in a later round.

He asked Claude to go with its leans and to "always return to the design principles for how we would like this educational simulation / game". This section is that return. Points 1 to 3 are changed in the prototype and on the live page (`docs/barn-owl-simulation.md`, "The graph and the symbols"). Point 4 is a proposal in 14.5 and is not built.

### 14.2 The principles, read again

The principles are the six points of `docs/visual-learning-guidance.md` and the eight in section 4.1. Read against the screen the owner saw:

| Principle | What the screen did | Verdict |
| --- | --- | --- |
| Guidance 2: one place to look at a time; keep the rest on screen, blurred. With its limits: never blur a value the student needs, and a graph drawn in step with the action is justified when reading it is part of the idea. | The record was blurred while the years played, although it was filling in at the same time and holds the numbers the goal is judged on. | Claude misread the guidance in section 13. The graph was in use, so it should have been sharp. |
| Guidance 3: put each word and number on the thing it describes. "Do not add a meter or key elsewhere." | The goal line said "goal" in grey. Only one column showed its number. Voles were bars with a key under the graph. | Not met. |
| Principle 3: symbol first, a short word beside it, numbers last. Owner decision 3: a symbol always has a word. | Each event had a word, but the symbols were signs to be learned: an arrow and a bar, a circle with a line through it. | The word was carrying all of the meaning. |
| Principle 2: one screen for each moment. | On the live page the record was below all the choices, so it was off the screen while the years ran. | Not met on the live page. |
| Principle 5: show why, not only what. Guidance 5: the cause just before its effect. | The year's line gives voles, then winter, then pairs. The gains and losses follow. | Met, and kept. |
| Principle 6: one new idea in each round. | Rounds 1 and 2 teach food and homes. | Met. It decides where a neutral choice could go (14.5). |

### 14.3 What changed in the prototype

1. **No blur.** The record is sharp while the years play and while they wait.
2. **The graph.** Its heading says what is plotted: "Pairs of owls, year by year". The goal line carries its label in its own colour, "Goal: 2" in round 1 and "Goal: 4" in round 2. Each stack of pairs has its number under it, below a base line. Voles are drawn as one, two or three small voles. A run with a hard or wet winter has a row for the winter from its first year, so the graph does not change shape part-way. The key has gone, apart from a line of words for a hard or a wet winter the first time each happens. The base line and the goal line are borders, one piece in each column, because a line painted as a background came out uneven on some screens.
3. **The five pictures** of 14.4, in the list of a year's gains and losses and on the map: the chick in its shell stands beside the number of chicks under a nest, and an owl lost from a nest is the face with crosses for eyes, where a dashed outline was.
4. **The notes under a stepped year have gone.** They explained the marks on the map ("+2 under a nest: 2 chicks raised there." and "Dashed outline: an owl lost from that nest."). The marks are now the same pictures as in the list under the map, where each has its words.
5. **A year keeps its place.** The space kept for the year's line and its list is set from a measurement: 13,274 different years, from 150 random boards run 100 times each, laid out at 23 widths from 320 to 1,280 pixels. The list is set in the same size as on the live page.

The live page has the same graph and the same pictures, and there the graph also moves up under the picture while the years run.

### 14.4 The symbols: what was drawn, and what was rejected

| Event | Now | Why this one |
| --- | --- | --- |
| chicks | A chick's head, seen from the side with its beak, in a broken eggshell | It is a picture of hatching. The old round face was the same shape as the mark for a pair. |
| arrived | A bird in flight coming down to a patch of grass | Two things a student can name: a bird and the ground. Which way it is going is shown by where the bird is and how it tilts. |
| died over winter | An owl's face with crosses for eyes | It keeps the owl. The old circle with a line through it is the sign for "not allowed". |
| moved away | The patch of grass, with the bird flying up and away from it | The mirror of "arrived". |
| found no nest site with enough food | A nest box on its post, struck through | It keeps the nest box that the student places. |

Rejected after being drawn and looked at:

- A chick's face seen from the front in a filled shell: it read as the icon for a person.
- A small bird with a diagonal arrow over a ground line: it read as a chart going down or up, which is the opposite of arriving and leaving.
- A gravestone with a cross for a death: a religious sign, and a place more than an event.
- A dashed face for a death: the goal already uses a dashed outline for "a pair still needed".

Limits: no student has seen them. "Died" still rests on a convention from cartoons. "Arrived" and "moved away" differ only in where the bird is and which way it tilts, so the words still matter, and they stay. The student test script asks for eight symbols to be named without their words; its sheet has to be redrawn with these pictures before it is used.

### 14.5 A choice that makes no difference to the owls (proposal, not built)

Claude read the owner's question as: a piece or a choice that a student can spend on, that sounds helpful, and that does nothing for the owls.

**Claude's view: yes, in a later round, on four conditions.** The conditions come from the principles.

1. **Its own round, after food and homes** (principle 6). In rounds 1 and 2 it would be a second new idea.
2. **True to the animal** (principle 8). It has to be something that really does little for barn owls, with a source.
3. **The game says so afterwards, and says why** (principle 5). The verdict already has the line for it: "With no meadows: 1 pair." For a neutral piece it would read "With no wildflower strip: the same, 3 pairs", with one sentence of reason. Without that line the student learns nothing from the piece.
4. **It costs points** (meaningful play, section 13.3). If it is free there is no reason not to take it and no consequence when it does nothing. With a cost, the lesson is a real one for conservation: money spent on the wrong thing is not spent on the right one. No award for or against it (principle 7).

**What it would teach.** An action helps the species whose needs it meets. AQA's GCSE Biology specification lists "reintroduction of field margins and hedgerows in agricultural areas where farmers grow only one type of crop" among the ways of maintaining biodiversity (4.7.3.6, <https://filestore.aqa.org.uk/resources/biology/specifications/AQA-8461-SP-2016.PDF>). The round would add one step to that: which margin, for which animal.

**Candidates.**

| Candidate | For | Against |
| --- | --- | --- |
| A. A wildflower strip (Claude's lean) | A student is likely to expect it to help: it is a real conservation action, and it is good for bees and butterflies. It sits on the map like a meadow. There is a field study (below). | In life it is not exactly nothing for small mammals. The page must say "in this model". A student could conclude that wildflower strips are useless, so the verdict must say what they are for. |
| B. Mown grass, or a hay meadow | The advice pages are clear that short grass with no litter layer holds few voles. It teaches that how grass is managed matters, not only that it is grass. | Fewer students would choose it, so fewer would meet the idea. "Meadow" is already the prototype's word for rough grass. |
| C. A bird table | Every 11-year-old knows one, and it teaches that barn owls eat voles, not seed. | Wrong scale for a map of 25 square kilometres (principle 8), and too easy for older students. |
| D. A pond, or new woodland | Both sound good for wildlife. | Not known to be neutral: trees take away open hunting ground. Set aside. |

**Evidence read for A and B.**

| Source | What it says | Limits |
| --- | --- | --- |
| McHugh and others (2025), Bird Study 72(2): 161 to 167, <https://doi.org/10.1080/00063657.2024.2392215>, read as the Game and Wildlife Conservation Trust's summary, <https://gwct.org.uk/research/paper-summaries/grass-margins-found-to-have-a-positive-relationship-with-barn-owl-fledging-success-and-prey-availability/> | Farmland in Dorset, Wiltshire and Hampshire. About 60 nest boxes were monitored from 2018 to 2021; the analysis used 14 squares of 1 km, each with one box. Squares with more rough grass had more small-mammal activity, and their boxes produced more chicks. Tracking tunnels beside wildflower-rich margins showed less small-mammal activity, and those margins did not give the breeding benefit seen with rough grass. Squares with more hedgerow also had more small-mammal activity. | Fourteen squares. A link, not a trial. The tunnels could not tell one small mammal from another. The summary notes that wildflower strips may be mown or sown differently. Whether a box was used at all was not linked to habitat or prey. |
| Barn Owl Trust, "How to manage land for Barn Owls", <https://barnowltrust.org.uk/how-to-manage-land-for-barn-owls> | A litter layer about 70 mm deep gives field voles the cover they need for tunnels and nests. Rough grassland with a good litter layer can hold up to 400 field voles a hectare. A hay meadow has no litter layer. | An advice page. |
| RSPB, "Barn Owl conservation: advice for farmers", <https://www.rspb.org.uk/helping-nature/what-we-do/influence-government-and-business/farming/advice-for-farmers-helping-bird-species/barn-owl-advice-for-farmers> | Barn owl prey is at its highest densities in rough grassland. Grass that is too short, has no litter layer or is overgrown with scrub is far less suitable. | An advice page. |
| Agricology, "Mammals", <https://web2.agricology.co.uk/sites/default/files/Mammals.pdf> | Field voles do live in hay meadows that are mown each year, but without a permanent litter layer their numbers stay relatively low. | An advice page. |

One thing in the first source bears on the live page as well: more hedgerow went with more small-mammal activity. In the model the tall hedges along the road only lift owls over the traffic and add no voles. That is a simplification to name in "What this model shows and leaves out" when the road round is next edited.

**Where it could go.**

- **A. A later Play round, "Spend wisely"** (Claude's lean). Rough grass, nest boxes and the wildflower strip all cost points, and the goal cannot be met if points go on the strip. One new idea, and the verdict's "With no wildflower strip: the same" line does the teaching.
- **B. A step in Level 1.** Predict, run, explain: "The farm sows a wildflower strip. What happens to the number of pairs?" It would be tested in exam wording, which Play does not do.
- **C. Level 2, as the case where nothing changed.** Two sets of 20 runs, with and without the strip, differ a little by chance alone. The question "is the difference chance?" has, for once, the answer yes. This is the part of chance that is hardest to teach, and it needs its own design: the two sets must use different luck, or they would be identical.

**Draft words, for A.** On the piece: "Wildflower strip: food for bees and butterflies". In the verdict: "With no wildflower strip: the same, 3 pairs. Wildflowers feed bees and butterflies. Field voles need thick, tussocky grass." (21 words.) In "What this model shows and leaves out": "In this model a wildflower strip adds no voles. In life it holds a few."

### 14.6 Choices for the owner

- **A neutral choice.** Which: A, a wildflower strip (Claude's lean), or B, mown grass. Where: A, a later Play round (Claude's lean); B, a step in Level 1; C, Level 2. Or not at all.
- **The site's guidance on blurring.** Claude blurred a graph that was filling in, and the guidance already says not to blur a value the student needs. A: leave the guidance as it is; it was misread, not wrong. B (Claude's lean): add one line, "Do not blur a part while it is changing", so that the next assistant does not make the same mistake. The guidance is shared, so it is not edited in this pull request.
- **The words "immigration" and "emigration".** A (Claude's lean): the screen keeps "arrived" and "moved away", which an 11-year-old can read. B: add the two terms once, with their meanings, in Level 1 or the "Words" fold, after checking which specifications use them.

The three choices in 13.6 are still open.

**Decided by the owner on 31 December 2026** ("yes go with leans"): a wildflower strip, in a later round of the game; the line is added to the guidance; the screen keeps "arrived" and "moved away". See section 15.2.

### 14.7 What was checked

- The prototype's model against the live page's model: 500 runs, 0 differences. `board-numbers.mjs --land-b` gives the same figures as before (7%, 81%, 170 of 400, 29%, 77%).
- The prototype played through by script at 390 by 844, 360 by 640 and 320 by 640 (dark), both rounds, and round 1 by touch at 390 by 844: no errors, no sideways scrolling. While the years play the record's filter is "none" and its opacity is 1.
- The graph keeps its place from year to year, and after three misses the verdict is at the top of the screen whether the years are skipped, played or stepped.
- The base line and the goal line, measured on screenshots of the prototype and of the live page at 22 combinations of screen width and pixel ratio (0.75 to 3.5): the same thickness in every column.
- By keyboard: 4 Tab stops from the top of the page to Run; each stepped year and the verdict are announced.
- The live page: `scripts/check-barn-owls.mjs`, updated for the graph, the pictures and the removal of the blur, passes.

Still not checked by anyone: students, a physical phone, a screen reader, Firefox and Safari.

## 15. The owner's comments on the prototype, and what people want the land for (31 December 2026, later afternoon)

### 15.1 What the owner said

At 15:15 on 31 December 2026, with the prototype open, the owner wrote: "Can you see my comments and yes go with leans. Maybe we need to consider what humans will want to use the land for and therefore what will be negative or neutral for barn owls?"

Three things follow from it. He had written nine comments on the prototype (15.3). "Yes go with leans" decides the three choices of section 14.6 (15.2). And he raised a new question, what people want the land for (15.6 and 15.7).

### 15.2 Decided: the three choices of section 14.6

| Choice | Decided by the owner, 31 December 2026 |
| --- | --- |
| A choice that makes no difference to the owls | A wildflower strip, in a later round of the game. Section 15.7 proposes the round. Not built. |
| The site's guidance on blurring | One line is added to `docs/visual-learning-guidance.md`, under "Split attention": "Do not blur a part while it is changing", with the two cases that prompted it, a graph being drawn and a count going up. |
| The words "immigration" and "emigration" | The screen keeps "arrived" and "moved away". |

The three choices in 13.6 are still open.

### 15.3 The nine comments, and what changed in the prototype

All nine were written on round 1's first screen. The middle column is the owner's words.

| Written on | The owner's comment | What changed |
| --- | --- | --- |
| The opening text | "“Barn owls in England mainly eat rodents called field voles, which live in tall, rough grass. Barn owl populations in England are often limited by food availability.” Is that ok?" | Used word for word. It is accurate (15.4). |
| The map | "“Tap a square to plant a meadow. You have 4 meadows left.”" | These two sentences are the instruction, in a strip joined to the top of the map. |
| The piece icons beside "Meadows left" | "Get rid of this text and move the icons to the instruction in the grid?" | The line "Meadows left: 4 of 4" has gone. The four icons follow "You have 4 meadows left." in the strip. |
| The caption "Now: a pair of owls in each barn." | "“Start: 2 breeding pairs”" | Used: "Start:", the two pairs drawn, "2 breeding pairs". |
| The goal, "2 pairs after 10 years" | "Surely the goal should be after what it is now?" | The goal follows the start and reads "Goal: still 2 pairs after 10 years". See "The goal" under this table. |
| "Meadows left: 4 of 4" | "Why even is there a limit of 4? Surely that should be explained? In terms of competing human interests?" | Round 1: "Farmers here grow crops and keep cattle. They can spare 4 meadows." Round 2: "Volunteers have made 3 nest boxes." Section 15.6 takes the idea further. |
| The legend, "too far: over 2 km from any nest" | "Why are we giving the game away already by saying what’s too far from any nest?" | Nothing marks which squares are too far until the round's first ten years have run: no hatching, no legend line, no answer to a tap. Then the hatching and its legend line appear, as the reason for the result. |
| The legend, "barn: a place to nest" | "Here it says a barn is a place to nest but later you see that you can have multiple places to nest right next to each other in the animation which doesnt make sense. Also are barn owls territorial at all?" | The legend reads "barn: a pair nests here". Round 2 opens: "Both barns are full. Barn owls do not defend a territory, so more pairs can nest here, even close together." The facts are in 15.5. |
| The fold "Words" | "Just consider the purposefulness and usefulness of these sections under the game" | Three folds became one, "What this model shows and leaves out", with seven lines. Each uncommon word is now explained where it is first used. |

**The goal.** Claude read "after what it is now" as an order: say what there is now, then the goal. If the owner meant that the goal should be more than the start, round 1 as built cannot offer it. Two barns hold two pairs, and with no meadows the typical ten years ends with one pair, so keeping two is the gain. The word "still" says so. The other option is to start round 1 with one pair and one empty barn, with a goal of two pairs. That changes the model's starting state, so the figures in section 6 would have to be worked out again. Put to the owner on 31 December.

**"Too far", after the first run.** This answers the owner's point and keeps what the play test found (section 13.2): a meadow out of reach looked useful until two runs had failed. Now one run fails and the map then shows why. The other option is never to hatch, and to answer only when a square is tapped. Put to the owner.

**Claude's additions**, made so that the owner's changes fit a phone.

- **A screen to read first, with "Begin".** The owner's text is 27 words. With it on the map screen, the bottom row of the map, where the barns are, went under the Run bar at 390 by 844. The reading screen holds the title, the text, one picture and the reason for the limit: 55 words in round 1. That is more reading before the first move than the owner asked for on 30 December ("with the very first round, I don't think there should be lots of writing"). The other option is one screen with the text cut to one sentence. Put to the owner.
- **A food chain on the reading screen**: rough grass, field vole, barn owl, each drawn with its word under it and an arrow between. It shows a field vole to a reader who does not know the word "rodent".
- **A fold on the map screen, "About this round"**, with the same sentences, for a student who pressed Begin without reading.
- **One row for the title and the round buttons**, and one line each for the start and the goal.

With these, the whole map, the pieces left and the Run button are in view together, once Begin is pressed, at 390 by 844, 390 by 664, 375 by 667, 360 by 640, 320 by 640 and 320 by 568. The smallest square is 49 pixels wide. The map screen has 45 words at 390 by 844 and 39 on the smaller screens.

### 15.4 Is the owner's opening text accurate?

Yes.

| The text says | Checked against |
| --- | --- |
| Barn owls in England mainly eat field voles | RSPB advice for farmers (address in 14.5): voles are the main prey, with mice, shrews and rats also taken regularly. The Game and Wildlife Conservation Trust's species leaflet puts field voles at up to 60% of the diet (<https://www.gwct.org.uk/media/732709/Barn-Owl.pdf>). |
| Field voles are rodents | They are. Shrews, which barn owls also eat, are not, which is one reason "mainly" is right. |
| Field voles live in tall, rough grass | RSPB: barn owl prey is at its highest densities in tall, tussocky grass with a thick layer of dead grass. |
| Populations are often limited by food | RSPB: the decline is put down largely to less food, as rough grassland was lost. GWCT: starvation is thought to be the main cause of death for nestlings, first-year birds and adults in winter (<https://gwct.org.uk/wildlife/research/birds/raptors/barn-owls/>). "Often" is right: nest sites, roads and poison limit numbers too, and round 2 is about nest sites. |

**To watch in the student test.** "Rodents", "populations", "limited" and "availability" are not explained on the screen. They are the words the examinations use, which suits ages 14 to 18. For a reader aged 11 a plainer version is: "Barn owls in England mainly eat field voles: small rodents, like mice, that live in tall, rough grass. Where there is less food, there are fewer barn owls." Put to the owner.

### 15.5 Are barn owls territorial?

No. They keep to a home range, and they do not defend it against other barn owls.

| Fact | Source |
| --- | --- |
| Barn owls are not territorial, though each stays faithful to its home range and to the nest and roost sites in it. Within the range most use one nest site and several roosts. | Barn Owl Trust, *Barn Owl Conservation Handbook*, section 1.1.1, read as the opening pages shown on a bookseller's page |
| Home ranges often overlap with those of neighbouring birds. | Game and Wildlife Conservation Trust, <https://gwct.org.uk/wildlife/research/birds/raptors/barn-owls/> |
| Ranges overlap with the mate's and with other birds and pairs, except where barn owls are very scarce. In the breeding season most hunting is within about 1 km of the nest. | Barn Owl Trust, "Barn Owl home range" (its website, under Barn Owl facts), read earlier the same day |
| The RSPB advises putting up nest boxes two at a time, within 500 m of each other, at about one such pair of boxes to each square kilometre. | RSPB advice for farmers (address in 14.5) |

What follows for the game:

- **Squares side by side are 1 km apart.** Two barns that look next to each other on the map stand about a kilometre apart. That is about the spacing the RSPB advises for boxes.
- **Neighbours share the hunting ground.** In the model each square's rough grass is shared between all the pairs whose nests can reach it. More pairs on the same meadows means less food for each, and past a point no more pairs settle. That is competition within a species, which AQA's A-level specification lists in 3.7.4 as intraspecific competition. A student meets it in round 2: three boxes beside the barns give three pairs in the typical run, and three boxes by the far meadows give five.
- **What the model simplifies.** One pair to each barn or box, and a pair may settle in any free box however near the next. A real pair also uses other roosts. The fold under the game says so.

### 15.6 What people want the land for (the owner's question)

**Claude's reading.** So far every piece in the game helps the owls. The land is not empty: people farm it, live on it and drive across it. A change of use is bad for barn owls, makes no difference to them, or can help if it is done well. That gives the game its harmful and neutral pieces, and it gives every limit a reason. The owner's own comment on the limit of four asked for this.

**It is true of Hugglescote.** Two changes of use are happening there now.

- **Houses.** The South East Coalville extension, between Hugglescote and Ellistown, has outline permission for up to 2,700 homes. The lead developer's part is 2,016 homes on 440 acres, which is 178 hectares: nearly two squares of this map. Sources: Coalville Nub News, 17 February 2025, <https://coalville.nub.news/news/local-news/plans-in-place-for-more-than-60-new-homes-as-part-of-south-east-coalville-sustainable-urban-extension-scheme-252595>; Harworth Group, <https://harworthgroup.com/projects/coalville/>.
- **New woodland.** The housing site describes itself as in a National Forest setting. The National Forest covers 200 square miles around Coalville and Ashby, and its woodland cover has risen from about 6% to about 20% since the 1990s. Sources: Harworth Group, as above; <https://www.wikipedia.org/wiki/The_National_Forest>. These two figures should be checked against the National Forest Company's own before a round uses them.

**What each change of use does to barn owls.**

| What people want | For barn owls | Why | Source | In the model |
| --- | --- | --- | --- | --- |
| A fast road | Harmful | Owls hunt low and are hit. Of about 12,000 young raised in Britain in a typical year, an estimated 3,000 to 5,000 are killed on roads. Major roads are under 2% of roads and have over 90% of the casualties. | Barn Owl Trust, <https://barnowltrust.org.uk/hazards-solutions/barn-owls-major-roads/> | Already in the live page's model: deaths near the road. |
| The same road with a screen of trees or shrubs at least 2 m tall | The harm can be removed | Hunting owls are made to fly higher, over the traffic. | Barn Owl Trust, <https://barnowltrust.org.uk/sitemap/galleries/preventing-owl-road-deaths-planted-screens> | Already in the live page's model: the hedges. |
| Rat poison on farms | Harmful, by an amount that is not known | 87% of barn owls in Britain carry rat poison of the newer kind. The stewardship scheme's yearly check of 100 dead owls, reported in April 2022, found traces in 88%, and signs that poison could have helped to cause death in one of them. Most had died of starvation or on the road. | Barn Owl Trust, <https://www.barnowltrust.org.uk/about-the-barn-owl-trust/barn-owl-trust-campaigns>; Campaign for Responsible Rodenticide Use, reported by the British Pest Control Association on 26 April 2022, <https://bpca.org.uk/News-and-Blog/Page-19/crru-rodenticide-surveillance-finds-stubborn-residues/275100> | Not in the model. Planned as the round that celebrates Rachel Carson (owner decision 9). The round must show "carry", not "are killed by". |
| An old barn converted or pulled down | Harmful, unless a space is left for the owls | A nest site and a roost are lost. The Trust calls site loss, often through planning decisions, a major cause of decline. Where a conversion kept a space for owls, the birds generally stayed (Ramsden 1998, Bird Study 45: 68 to 76, read earlier the same day). | Barn Owl Trust campaigns page, as above | A nest site removed. With an owl space: no change. |
| Houses, a plough, heavy grazing or yearly mowing on rough grass | Harmful | The voles' cover goes, and the owls' food with it. Grass that is too short or has no layer of dead grass is far less suitable. | RSPB advice for farmers (address in 14.5) | That square's rough grass goes. |
| Houses or solar panels on a crop field | About neutral, in this model | The crop itself is of use to owls only at some times of year. What feeds them all year on arable land is rough grass in strips and corners. | Barn Owl Trust, <https://www.barnowltrust.org.uk/wp-content/uploads/How-to-manage-land-for-Barn-Owls-leaflet.pdf> | Almost nothing changes. Real houses bring traffic too, which the model would leave out. |
| Hay or silage: grass cut every year | Neutral | A cut field has no layer of dead grass, so few voles. | Barn Owl Trust, "How to manage land for Barn Owls" (address in 14.5) | No rough grass in that square. |
| A wildflower strip, sown for bees and butterflies | Neutral for barn owls | In a study of 14 squares of farmland, wildflower-rich margins did not show the gain in small mammals or in chicks that rough grass margins showed. | McHugh and others (2025), as its summary by the Game and Wildlife Conservation Trust (both in 14.5) | No rough grass in that square. |
| A solar farm with the grass under and around the panels left rough | Can help | The frames are perches to hunt from, and rough grass with a layer of dead grass at least 70 mm deep holds voles. | Barn Owl Trust, <https://barnowltrust.org.uk/barn-owls-ground-mounted-solar-panels> | It would act as a meadow. How good a meadow is an assumption. |
| New woodland | Helps for about seven years, then stops | Rough grass grows between the young trees until they close over. | Barn Owl Trust leaflet, as above | A meadow for years 1 to 7 and nothing after. An assumption, and the only piece whose effect changes during the ten years. |
| Crops with wide strips or corners of rough grass | Helps | The Trust calls arable farming with substantial patches or strips of rough grass the best type of farmland for barn owls. | Barn Owl Trust leaflet, as above | This is the game's meadow piece. |

**One sentence covers the table.** A change of use matters to barn owls only if it changes their food, their nest sites or their deaths. Those are the three things the model already has, and the three ideas of Level 1. So houses, hay, a wildflower strip, a barn conversion and a road need no new number in the model. A solar farm and a new wood need one assumption each.

**AQA's words for this.** The A-level specification's section 3.7.4 asks students to understand the need to manage the "conflict between human needs and conservation" (the phrase as given in AQA's practical resources for the course, <https://filestore.aqa.org.uk/resources/biology/AQA-7402-PRACTICAL-RESOURCES.PDF>). Section 3.4.6 has "The balance between conservation and farming" (<https://filestore.aqa.org.uk/resources/biology/specifications/AQA-7401-7402-SP-2015.PDF>). Paper 3 of June 2020, question 02, describes "a conflict of interests" between farmers of livestock and people conserving ibex, says there must be a balance between the two needs, and asks for three actions the farmers could take to achieve it; the mark scheme credits actions tied to the data, each with its reason (<https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-74023-QP-MQP18A4-NOV20-CR.PDF>, <https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-74023-W-MS-NOV20.PDF>). GCSE Biology 4.7.3.6 is quoted in 14.5. So the examined words are "conflict", "balance", "human needs" and "conservation". A round for ages 11 to 16 can say "balance"; the explanation for A-level can use the specification's phrase.

### 15.7 How it could enter the game (proposal, not built)

Three options. They can also be steps, in this order.

**A. One new round after homes: "People need the land too" (Claude's lean).** The student also has to place what people need. First idea for the pieces: two fields of houses, which must join the village as an extension does, and the farm's wildflower strip. The goal is to lose no pairs. What the student is meant to find (not yet run through the model): houses on a meadow cost pairs; houses on a crop field cost nothing, even close to a nest; the wildflower strip changes nothing wherever it goes, unless it replaces rough grass. The verdict's comparison line does the teaching, as it does now, for example "With no houses: the same." One new idea: a change of use matters to the owls only if it takes their food, their nest sites or their lives. No new number in the model. This is where the owner's neutral piece goes.

**B. No new round.** People stay in the words, as the reason for each limit, which rounds 1 and 2 now have. The wildflower strip goes into a round of its own, "Spend wisely" (14.5). The smallest build. Against it: what people want stays off the map, and principle 1 is that the map is the game.

**C. A last level for ages 16 to 18: plan the parish.** Every square is given a use: crops, cattle, hay, rough grass, houses, a solar farm, new woodland. There are targets for food, homes and energy as well as for owls. New woodland helps for seven years and then stops, which is succession: 3.7.4 says conservation of habitats often involves managing it. This is the fullest version of the conflict between human needs and conservation, and the largest build. It has several new ideas at once, so it should come only after A.

Between A and C, the pieces that can help if done well would each make a round with one idea: a solar farm with its grass left rough, a barn conversion that keeps an owl space, a road with a tall screen.

**Open in A, to settle while prototyping.**

- The land needs a village edge with at least one meadow beside it, or there is no conflict.
- Houses may not go on a barn's square. A barn conversion is its own round.
- The goal, and how often each kind of board meets it, from `board-numbers.mjs` as in section 6.
- The verdict needs its comparison to be with the land before people's pieces went down.
- Words for age 11: "houses", "wildflower strip", and a reason in the round's limit, such as "The village needs two fields of new houses."
- The honest limit: in life houses bring traffic, and a crop field is of some use to owls at some times of year.
- The word "meadow". A hay meadow is the kind of grass that does not help. If hay becomes a piece, the helpful piece may need to be called "rough grass".

**Not carried to the live page.** The live Play keeps its earlier opening text and its "Now:" caption. The owner's wording was written on the prototype, and the live page's rounds are built differently. To raise with the owner when the rebuild is decided (section 10, step 5).

### 15.8 Choices for the owner

Put to the owner on 31 December 2026. Each has Claude's lean first. **Decided at 17:01 the same day: "Go with your leans."** So the first option of each stands: the screen to read first, "still 2 pairs", "too far" after the first run, the owner's opening text, and one new round on what people want the land for, to be prototyped off the site.

- **Reading before the map.** A: a short screen to read, with Begin, then the map (built). B: one screen, with the opening text cut to one sentence.
- **Round 1's goal.** A: "Goal: still 2 pairs after 10 years" (built). B: start with one pair and one empty barn, with a goal of two pairs.
- **"Too far".** A: hatched after the round's first ten years (built). B: never hatched, and answered only when a square is tapped.
- **The opening text.** A: the owner's words (built). B: the plainer version in 15.4 for the youngest readers.
- **What people want the land for.** A: one new round after homes. B: no new round, and the wildflower strip in "Spend wisely". C: the last level, plan the parish.

### 15.9 What was checked

- The prototype's model against the live page's model: 500 runs, 0 differences. `board-numbers.mjs --land-b` gives the same figures as before (7%, 81%, 170 of 400, 29%, 77%); the comments changed no rule of the model.
- Played through by script at 390 by 844, 360 by 640 and 320 by 640 (dark), both rounds: no errors, no sideways scrolling. No square is hatched before a round's first run; 16 are hatched after round 1's first run, and the legend gains its "too far" line.
- By keyboard: on the reading screen the Tab stops are the two round buttons and Begin. On the map screen, from the round's title, three Tab stops reach Run: the map, "About this round" and Run. Each stepped year and the verdict are announced.
- The verdict is at the top of the screen and the map keeps its place after one, two and three misses, whether the years are skipped, played or stepped.
- The year table does not move from year to year at the three sizes; nothing moves while the student reads or chooses; no target is smaller than 44 pixels.
- Dark colours: the vole in the food chain has its own colour in the dark set and stands out at 5.9 to 1 against the card.
- The student test script (a separate document, not in this repository) now says that nothing marks the far squares before the first run, and asks what the hatching means when it appears.

The check scripts are not in the repository. Still not checked by anyone: students, a physical phone, a screen reader, Firefox and Safari.

## 16. Words for the parts of the game (owner decision, 31 December 2026)

The owner asked: "Round vs level vs stage? Do we need consensus nomenclature". Claude had used the three loosely. Claude proposed one meaning for each word, with three options for "level", and the owner replied "Go with your leans." So, from 31 December 2026:

| Word | Means | Example |
| --- | --- | --- |
| Story | One species in one place. | Barn owls of Hugglescote; red squirrels next. |
| Level | A set of rounds at one difficulty, with the lesson that explains them. | Level 1, what limits a population: the rounds on food, homes, what people want the land for, and the road. Level 2, chance. |
| Round | One part of the game: one new idea, one goal, one verdict. | Round 1: food. |
| Run | One press of "Run 10 years". | "20 runs". |
| Year | One step of the model. | Year 3. |
| Step | One predict, run, explain item in a level's lesson. | "Step 2 of 5". |
| Stage | Not used for any part of the game. The site has Key Stages, and later stories will teach the stages of succession. | |

- A red squirrel game is a new story with its own levels, not "Level 4".
- In planning notes the parts of the plan are "phases". Older sections of this plan and of `docs/barn-owl-simulation.md` keep the words they were written with.
- **Nothing on the live page changes yet.** Its switch reads "Play", "Level 1", "Level 2", where Play holds three rounds and each level is a lesson of five steps. At the rebuild (section 10, step 5) each level would hold its own rounds and its own lesson, called "Why it works".
- The options not chosen: drop "level" from the screen and have one ladder of rounds; or leave the page as it is and only write the definitions down. One cost of the choice made: "Level 3" also names a course on the site, Level 3 Human Biology.

## 17. Round 3 in the prototype: people need the land too (31 December 2026, evening)

The owner chose option A of section 15.7 ("Go with your leans", 17:01). It is built in `prototype.html` only. Nothing on the website changes.

- **The land.** Round 2's land as a student might have solved it: the six meadows, and three nest boxes near the far meadows, each with a pair. A village of one square stands beside the barns, with a meadow on each side of it. Start: 5 breeding pairs. Goal: still 5 pairs after ten years.
- **The reading screen.** "People need this land too. The village is growing, and the farm is sowing a strip of wildflowers for bees and butterflies." Then the two pieces drawn with their words, and the limit: "The village needs 2 fields of new houses, joined to the village. The farm has 1 wildflower strip to sow."
- **The pieces**, placed in order: two fields of houses, then one wildflower strip. Houses go only on a square beside the village or beside houses already placed. Neither piece can go on a nest site. Run waits until all three are placed, because people's needs are not optional.
- **The rule, which adds no number to the model.** Houses or wildflowers on a meadow take its 20 hectares of rough grass. Houses also take the 1 hectare every square has. Nothing else changes.
- **The verdict** compares with the land before people's pieces: "With no new houses or wildflowers: 5 pairs." When the goal is met it adds: "Nothing the owls need was taken. Their rough grass and their nest sites are still there." After a second miss: "Check: a meadow has gone under houses or wildflowers. Its voles went too."
- **As in the other rounds**, a tap is not answered until the round's first ten years have run. Afterwards: "Houses on a meadow: its rough grass is gone." or "Houses on a crop field."

**Every board, worked out** (170 boards; the typical ten years of 100, as in section 5):

| Meadows lost to houses or wildflowers | Boards | Goal met |
| --- | --- | --- |
| None | 33 | 33 |
| One | 90 | 11 |
| Two | 43 | 2 |
| Three | 4 | 0 |

So a board that takes no meadow always keeps its five pairs, however close the houses are to a nest, and wherever the wildflower strip goes. A board that takes a meadow usually loses a pair. It does not always: 13 boards lose a meadow and still end with five pairs, mostly where other meadows are near. The fold under the game says what the model leaves out: real houses bring traffic, and a real wildflower strip holds a few small mammals.

**Limits.** The two meadows beside the village are the squares a student is most likely to tap first, which is the point, but no student has tried it. The village and the three nest boxes are placed by Claude, not carried over from the student's own round 2. The legend has five lines in this round. The script used for the table above is not in the repository. Checked by script at 390 by 844, 360 by 640 and 320 by 568 (dark): no errors, no sideways scrolling; rounds 1 and 2 behave as before, and the model still matches the live page's (500 runs, 0 differences).

## 18. One button, arrows for voles, and an owl with no mate (31 December 2026, late evening)

**What the owner said** (20:13 and 21:10). Nobody would play the years one at a time, and nobody would want to skip, so there should be one button. The vole pictures read as counts: "it goes 2 vols, 3 vols, 2 vols, 1 vol ... you can't go from 1 vol to having more vols". If one owl of a pair dies, "would that still count as half a pair?" It was "cognitively overloading and quite clunky". Of the names offered for the button he chose "10 years later". He asked for barn owl sounds while the decade runs, and for arrows to show how the voles are changing.

**Changed in the prototype only.** Sections 5, 13 and 14 describe the stepped years and the vole pictures as they were.

- **One button, "10 years later".** The ten years then play by themselves, a year and a half each. There is no "Next year", "Play", "Pause" or "Skip". A tap on the map pauses, and shows that year's line and its gains and losses; another tap goes on. With motion reduced on the device, the verdict comes at once, and "Watch again" gives one year for each tap. This withdraws the stepped first run of section 13.4, which was Claude's addition.
- **Voles are an arrow, not a picture.** Each year has an arrow up or an arrow down: more voles, or fewer, than the year before. The model's vole years run few, average, many, average, so the arrows run up, up, down, down. Every change in the model is about threefold, so there is no double arrow. The year's line says the same in words: "Year 3: fewer voles than the year before."
- **An owl with no mate.** A nest with one owl carries the words "no mate". The graph and the goal still count pairs.
- **A screech.** When the years start, the page makes one barn owl screech (barn owls screech; they do not hoot). It is made by the page from filtered noise, not recorded. A button in the header turns sound off. Claude cannot hear it: the owner has to judge it. The other option is a recording under an open licence.

**Not changed:** the live page. It still has "Run 10 years", "Next year", "Play" and "Skip", and voles drawn as voles. It follows once the owner has tried this.

**A point against the site's guidance, recorded.** `docs/visual-learning-guidance.md` asks for animations "readable on a phone, on a loop, without sound". The screech carries no information, so the round reads the same without it.

**Checked** by script at 390 by 844, 360 by 640 and 320 by 568 (dark): one button before the years and none during them; a tap pauses and the year stays for at least two seconds; year 3 is reached 2.8 seconds after the press; all three rounds reach their verdict; no errors, no sideways scrolling. The model is unchanged (500 runs against the live page's model, 0 differences). Not checked: the sound, a physical phone, a screen reader, students.

## 19. A first player could not tell what to do: one step at a time (31 December 2026, 23:21)

### 19.1 What the owner said

"Adversarial approach to improve. Focus on our game design principles particularly cognitive load and making the game buttons more straight forward. I got matt to try it out and he found it so hard to know what he had to be doing at any point."

In the same message he asked what had happened to the simplified map of Hugglescote and its surroundings (19.7); said the screech "sounds realistic. But also unpleasant sounding" and asked whether there is another barn owl call; said he did not like the "Sound on" button, because "There is literally a well known mute/unmute button"; suggested a sound "every time the populations increase"; said "There will never be a classroom of 30 phones. They will be doing this on their own."; and asked whether a short opening video with little text would help (19.8).

Matt is the first person other than the owner and Claude to play the prototype. His difficulty is the finding. Nothing else is known about how he played.

Section 18 describes the screech at the start of the years, the "Sound on" button and the pause hint in the bar as they were at 21:10. This section replaces all three.

### 19.2 The attack: what a first player met

Claude played round 1 as a first player on a screen of 390 by 844 and wrote down, at each moment, what the screen told the player to do and which button was lit.

| Moment | What was on the screen | Fault |
| --- | --- | --- |
| Every screen | In the header: "Sound on", "1", "2", "3" | Four controls before any content. The numbers have no word. "Sound on" can be read as a state or as an action. |
| Reading | Facts, a limit, "Begin" | Nothing says what the player is there to do. |
| One meadow placed | The bottom button, "10 years later", turns solid green | It invites a press with three meadows still in hand. |
| All four placed | "Tap a meadow to take it back. You have no meadows left." | At the moment to go on, the instruction says how to go back. The button looks as it did after one meadow. |
| The years pass | A year label on the map, a caption, a graph, and "Tap the map to pause." in the bar | Four places carry words. |
| After a miss | "Not yet", the pairs, a comparison, a fold. The same solid button, "10 years later" | No reason is given: that waited for a second miss (owner decision 7). Pressing the button runs the same land and gives the same result, so the one lit button leads nowhere. |
| After a miss | Sixteen squares are hatched, with a line in the legend | Nothing ties the hatching to the result. |
| After any run | "Next round" in the verdict, "10 years later" in the bar, "Watch again", and four folds | Two places to look for the next step, and seven things to press. |
| Round 3, a tap far from the village | "New houses must join the village. Choose a square beside it.", under a legend of five lines | The squares that are allowed are not shown, and the answer is far from the tap. |

In short: the screen always showed a button that could be pressed, and at three moments pressing it was the wrong thing to do: before any piece was placed, with pieces still in hand, and after a miss.

### 19.3 The rule now: one thing to do at a time

1. **Two lines joined to the top of the map always say the one thing to do now.** They are the only place an instruction appears.
2. **At most one green button, at the bottom, and only when pressing it is the next step.**
3. **A tap that cannot be done is answered in those two lines**, in the warning colour, where the eye already is.
4. **The verdict gives its reason the first time.**

| Moment | The two lines | The button |
| --- | --- | --- |
| Reading | (none: the round's words, a picture, and "Your job: ...") | Begin |
| Placing | "Tap a square to plant a meadow." / "You have 4 meadows left." with the pieces drawn | none |
| All pieces placed | "All 4 meadows are planted." / "Now press “10 years later”." | 10 years later |
| The years pass | "Year 3: 0 pairs" / "Tap the map to pause." | none |
| Goal met | "Goal met." / "Press “Next round”." | Next round |
| Not yet | "Try again: move a meadow." / "Tap a meadow to pick it up." | none, until a piece has moved |

What follows from the rule:

- **No button until every piece is on the map**, in every round. Rounds 1 and 2 used to run with fewer.
- **The same land is never run twice.** If the pieces go back where they were, the last verdict returns.
- **The reason comes with the first verdict**, not the second: "Why: 4 meadows are too far from any nest. Owls hunt up to 2 km from their nest: 2 squares." A win has a reason too: "Why: Every meadow is within 2 km of a nest, so the owls can hunt its voles." This changes owner decision 7, which gave the reason after a second miss. It does not change his comment of 31 December: nothing says which squares are too far before the first ten years have run.
- **The year label moved from the map into the two lines**, so the map carries only owls and pieces while the years pass.
- **In round 3 the squares that can take houses are marked** with a green outline, and the instruction reads "Tap a marked square to build houses."

### 19.4 Other changes

- **The reading screen says what the player is there to do**: "Your job: plant the 4 meadows where the owls can use them." (round 2: "put up the 3 nest boxes where more pairs can live."; round 3: "fit them in without losing a pair of owls."). Round 1's reading screen is now 63 words; it was 55.
- **The header is the title and the mute button.** The round buttons moved under the game, after the word "Round". The round's heading reads "Round 1 of 3: food".
- **After a win there were six things to press in the round; now there are three**: the one button, "Watch again", and one fold, "More about these ten years", which holds how sure the result is and what happened to the owls. The fold "About this round" has gone. "The land after a typical 10 years." became "The land after 10 years."; the fold says what "typical" means.
- **The legend in round 3 has three lines**, not five. The pieces are named on the reading screen and in the two lines.

### 19.5 Sound

- **Other calls.** Barn owls do not hoot. Besides the screech, sources describe: the young calling for food, likened to snoring, a repeated "shshsh" (Barn Owl Trust, *Barn Owl Conservation Handbook*; British Trust for Ornithology, <https://static.bto.org/node/77829/all>); chirrups and twitters; hisses; and a quiet purring call by which a male attracts a female (a student review of the literature at Vassar College, <https://pages.vassar.edu/sensoryecology/?p=1180>, to be checked against a primary source before any wording on the website relies on it).
- **In the game now.** The screech is no longer played. When the land gains a pair from one year to the next, the page plays a chirrup: six short, soft squeaks. Sound is a sign that something happened, as movement is (principle 4).
- **The owner chooses by ear.** A separate private page plays four calls made by the page: chirrup, purr, snore and screech. Claude cannot hear them. Rendered without a speaker and measured: chirrup, six bursts in 0.6 seconds around 4 kHz; purr, 0.75 seconds around 2 kHz with a flutter; snore, two bursts of half a second around 5 kHz; screech, 1.2 seconds around 3 kHz. None clips. That shows they are what was intended, not that they sound like an owl.
- **The mute button is the usual speaker picture, with no word.** This is an exception, at the owner's request, to his decision that a symbol always has a short word beside it. Its name for a screen reader is "Mute sound".
- **Sound is on at first.** The owner: students do this on their own, never as a class of thirty phones.
- The site's guidance asks for animations that read without sound. Nothing in the round depends on the call.

### 19.6 Left as they are, with the reason

- **The rows for voles and winters in the graph.** They are two more ideas in a round about food within reach. The owner asked for the vole arrows two hours earlier, so they stay. The other option is to move both rows into the fold.
- **On phones 360 pixels wide or less, the two lines are three or four while pieces are still in hand**, because "You have 4 meadows left." and its four pictures do not fit one line. The map keeps its place under the finger when the lines change.
- **At 320 by 568 the "Your job" sentence is under the Begin button** until the page is scrolled.
- **The live page.** It still has "Run 10 years", "Next year", "Play", "Skip" and voles drawn as voles. It follows once the owner and a first player are content with the prototype.
- **The student test script** still describes stepping through the years.

### 19.7 The simplified map of Hugglescote

**Where it is.** On the live page, in Level 1, under "Map of the land": Coalville, Ravenstone, Hugglescote, Donington le Heath, Ellistown, Ibstock, Sence Valley and the River Sence, in roughly their real places on a square 5 km across. The artwork trial also has the map at dusk. The prototype's board never had it: it was built in plain squares to test the rules first (section 5), and its barns are made up. The owner's decision of 29 December stands: real place names on a simplified map centred on Hugglescote.

**Options, not built.**

- **A (Claude's lean): the map is the board.** The 25 squares are drawn on the simplified map. A square that is mostly town cannot be planted; farmland can. The village that grows in round 3 is Hugglescote, growing towards Ellistown, as it really is. The barns stay made up. Cost: the three rounds' lands are laid out again on the real ground and their figures worked out again (sections 6 and 17).
- **B: the board stays plain, and the map appears once**, in an opening picture that closes in on the board.
- **C: names only.** The neighbours' names are written at the edges of the plain board.

A blank board of 25 like squares is part of why a first player does not know where to tap. Real ground would give the squares differences that mean something.

### 19.8 Would a short opening film help?

**Claude's view: yes for understanding, no for knowing what to do next, so it should not be relied on for that.**

- **For:** people learn more from a lesson when they already know the names and features of its main parts. Mayer reports this in five tests of five, with a median effect size of 0.85 (*Multimedia Learning*, the pre-training principle, <https://www.cambridge.org/core/product/identifier/CBO9780511811678A018/type/BOOK_PART>). Here the parts are few: rough grass, the field vole, the barn owl, the nest, and how far an owl hunts. A film could show them with almost no words and replace the 63 words of the reading screen.
- **Against relying on it:** in a study of over 45,000 players of three games, tutorials raised play time by up to 29% in the most complex game and made no significant difference in the two simpler ones, and the authors suggest tutorials may not be justified where the rules can be found by trying (Andersen and others 2012, <https://grail.cs.washington.edu/projects/game-abtesting/chi2012/>). What a first player needs at each moment has to be on the screen at that moment. Section 19.3 is the answer to that.
- **Conditions if it is made:** about fifteen seconds in three scenes, since what an animation shows and takes away has to be held in mind (the transient information effect, one of five strategies in a 2021 review, <https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870>); drawn with the game's own pictures, so that the owl, vole, grass and barn in the film are the ones on the board; its last picture is the board itself, ready for the first tap; it can be skipped; it reads without sound.

**Options.** A (Claude's lean): an opening drawn in the page, in three scenes, replacing the reading screen of round 1 only. B: no film; keep the reading screen. C: a separate video file above the game, which is slower to load and cannot end on the board.

### 19.9 A comment the owner had not sent to Claude

On the food chain picture the owner had written, at 21:56: "Can i check this is actually the proper food chain too? Because all the paragraph says is that the field voles live in the tall, rough grass, which is different from saying that the field voles actually eat it." He had not sent the thread to Claude, so nothing was changed for it and no reply was posted in it. The answer, given to him in the chat: it is a proper food chain. Grass is the field vole's major food (Mammal Society, <https://mammal.org.uk/british-mammals/field-vole>). His sentence says only that voles live in the grass. Options put to him: leave the sentence and let the picture say it, or write "which live in and eat tall, rough grass".

### 19.10 What was checked

- All three rounds played by script by touch at 390 by 844, 360 by 640 (dark) and 320 by 568, with 19 checks at each size: one button on the reading screen; none while placing; one when every piece is placed; none while the years pass; none after a miss until a piece moves; "Next round" after a win; the same land brings back the same verdict; a wrong tap is answered in the two lines; three squares marked for the first houses in round 3; no errors; no sideways scrolling.
- By keyboard with motion reduced: Begin, the map by arrow keys, the button, the verdict at once, and each change announced.
- No target smaller than 44 pixels. The two lines are two lines at 390 wide in every state.
- The model is unchanged: 500 runs against the live page's model, 0 differences, and `board-numbers.mjs --land-b` gives the same figures.
- Not checked: the sounds by ear, a physical phone, a screen reader, Firefox, Safari, and any player other than Claude. The scripts are not in the repository.
