# Barn owls: the map as the game (plan and prototype)

Status: **proposal and prototype**. Nothing in this folder is on the website, and merging it approves nothing. The only agreed parts are the owner decisions in section 3, which carry their date. Written by Claude on 31 December 2026 for the owner and for a second review by Codex. The brief for that review is the issue labelled `for-codex` titled "Barn owls: attack the map prototype and the plan".

## 1. What is in this folder

| File | What it is |
| --- | --- |
| `README.md` | This plan. |
| `prototype.html` | Two rounds of the game played on a map, in plain shapes. One file, no network requests. Open it in a browser. It is not under `public/`, so it is not published. |
| `board-numbers.mjs` | Reproduces every figure in section 6. Run `node docs/barn-owl-map/board-numbers.mjs` (about one minute, no browser). Add `--every-board` to judge every possible round 1 board as well (about four minutes). |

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
| 1 Food | Food limits the population | Meadows of rough grass | Both pairs still here after ten years | Level 1, steps 1 and 3 |
| 2 Homes | With enough food, nest sites become the limit | Nest boxes | Four pairs | Level 1, steps 2 and 3 |
| 3 The road | Human impact, and a trade-off | Hedges; where the boxes go | Four pairs and few road deaths | Level 1, step 5 |
| 4 Luck | Chance; small and cut-off populations | A link to neighbouring land; 20 runs | Owls still present in most of 20 runs | Level 2 |
| 5 Poison (later) | Poison passes along a food chain | Farms that stop using rat poison | To be designed | New |

Play would give the experience of each idea. Levels 1 and 2 would name it, explain it and test it in exam wording, as they do now.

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
- **Causes as symbols with a word**: chicks, arrived, died over winter, moved away, found no place to breed, killed on the road. Pull request #1899 makes the model count these.
- **"What held them back"** after a second miss.
- **Squares that are too far** from every nest are marked.
- **A grid of 20 tiles for 20 runs** in the luck round. Pull request #1899 adds this to the live page.

### 4.5 Movement and awards

Nothing moves while the student reads or chooses. Every film can be paused, stepped and replayed, and a device set to reduce motion gets still pictures to step through. An award counts only when the round's goal is met, and there is no award for speed or for a first attempt.

## 5. The prototype

`prototype.html` tests one idea: that the map can be the game board. It is in plain shapes on purpose.

- **The board.** 25 squares, each 1 km across, each a button. Two barns with a pair of owls in each. Squares more than 2 km from every nest are hatched and labelled "too far". A ruler under the last column reads "1 km".
- **Round 1, food.** Four meadows to place. A meadow is 20 hectares of rough grass. Goal: 2 pairs after ten years, which means keeping both pairs.
- **Round 2, homes.** Four meadows are already in place. Five pieces, each a nest box or a meadow. Goal: four pairs after ten years.
- **Run 10 years.** A film of ten years, two beats a year, with Pause, Next year and Skip. Then the verdict, the record of the ten years, and "Watch again".
- **The verdict judges one typical ten years.** The prototype runs the board 100 times with different luck (seeds 400 to 499). It takes the run whose number of pairs in year 10 is nearest the lower middle value of the 100. That run is shown, and the goal is met if its year 10 has enough pairs.
- **"Held back by".** After a second miss, one of four lines: too few places to nest; nest boxes with no meadow within 2 km; meadows too far from any nest; too little food for this many pairs.
- **The model** is a copy of the live page's model with the road taken out. The random draws the road would use are kept, so a run matches the page's model with its road switched off. Claude compared 500 runs (5 boards, seeds 400 to 499) with the page's model: 0 differences in pairs, chicks, deaths, departures and owls each year. The comparison script is not in the repository, so treat this as a claim to check.
- **Words.** Uncommon words are explained in the live page's own wording: the field vole in round 1's first lines, and field vole, rough grass, meadow, hectare, pair and nest box in a fold called "Words".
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

## 7. Finish-line numbers

Measured at 390 by 844 pixels.

| Measure | Before (30 December) | Live page after #1899 | Prototype | Target |
| --- | --- | --- | --- | --- |
| Words on the first screen | About 90 | About 91 | 90 | 30 or fewer |
| Scrolling to reach Run | 1.6 to 2.0 screens | None | None | None |
| The verdict | No verdict; a result of 263 words and 32 numbers | 25 words after a win, 27 after a second miss (rounds 1 and 2) | 15 words and 4 numbers after a win; 23 words and 5 numbers after a second miss | 40 words or fewer, 6 numbers or fewer |
| Scrolling to try again | 1.9 screens | Choices 364 pixels below the top of the verdict | None | None |
| Sets of choices that earn an award with the goal missed | 2 of 10 in round 1 | None, over every affordable set | No awards | None |
| The film | 12.7 s; cannot be stepped | 9.45 s; pause, step, skip, replay | 9.4 s; pause, step, skip, replay | 10 s or less; pause, step, replay |
| Things moving while the student reads | 23 groups | None | None | None |
| Students who can say what each symbol means | Not tested | Not tested | Not tested | 4 of 5 with the word hidden; 5 of 5 with the word |
| Students who can explain why nest boxes alone failed | Not tested | Not tested | Not tested | 4 of 5 |
| A whole round by keyboard, and by screen reader | Automatic accessibility check passed; not played through | Keyboard tested by script (Tab order; arrow keys on the 20 tiles); screen reader not tested | Not tested: the 25 squares are 25 separate Tab stops | Playable by each |

The prototype misses the first target by a wide margin: 90 words against 30. Of the 90, 25 are round 1's first lines, which explain what a field vole is, as the owner asks for every uncommon word. The 30 was Claude's own figure. It may not fit with that rule, or with a word beside every symbol.

## 8. Limits

- Claude built the page, reviewed it, and built the prototype. The counts can be trusted. The judgements need a second reviewer.
- No student has used the page or the prototype.
- Screen sizes were emulated in Chrome: 390 by 844, 360 by 640 and 320 by 640. No physical phone, no Chromebook, no screen reader, no Firefox or Safari.
- On small screens the pieces are below the first screen, and the Run bar covers the bottom edge of the map until the student scrolls: about a twentieth of the map at 360 by 640, and about a tenth at 320 by 640.
- Several model values are estimates. They are listed in `docs/barn-owl-simulation.md`.
- The research behind the review was read as abstracts and summaries, not full papers.

## 9. Questions for a second attacker

Each needs an answer with what was tried, the evidence, a severity on the site's scale (High: can teach the wrong relationship, or makes a central mechanism hard to interpret. Medium: something can be misunderstood. Low: a presentation issue with limited effect) and a suggested change. "No fault found" is an answer if it says what was tried.

1. **The model copy.** Does `prototype.html` run the same model as the live page with its road switched off? Check it your own way.
2. **The central claim.** Given section 6, is "the map is the game" true for rounds 1 and 2? Which of A, B and C is best, or what is better than all three?
3. **The verdict.** Is one typical ten years honest and understandable, when a winning board in round 1 still loses a pair in about one run in five? What should be shown?
4. **Wrong ideas.** What wrong idea could a student aged 11 to 18 leave with? Consider the hatched "too far" squares, a meadow of 20 hectares drawn as filling a square of 100 hectares, and owls always shown at the nest.
5. **The science.** Check every sentence a student reads in the prototype against the figures recorded in `docs/barn-owl-simulation.md`.
6. **The first screen.** It has 90 words against a target of 30. What should go? Is 30 the right target?
7. **"Held back by".** Is the line right for the boards you try? Does it give the answer away?
8. **The rounds.** Is the order in section 4.2 right, with one new idea each? What should round 1 be, if 98% of boards win it?
9. **Keyboard and screen reader.** Can a whole round be played by each? What should the 25 squares do?
10. **Small screens.** What breaks at 360 by 640 and at 320 pixels wide?
11. **The exam boards.** Do the rounds serve the ideas they name in AQA and OCR A (carrying capacity, limiting factors, competition, human impact), or drift from them?
12. **What to cut.** If only one part of section 4 were built, which should it be, and what should be dropped?

## 10. Next

1. The second review (the issue named at the top) and the student test with the owner.
2. Claude answers each finding here: accepted with the change, or rejected with the reason.
3. The owner decides whether to rebuild Play on the map, and which of A, B and C.
4. If so: build it beside the present Play and swap when the numbers in section 7 are met. Then carry the map and the symbols into Levels 1 and 2.

## 11. Research read for the review

Read on 31 December 2026 as abstracts and summaries.

- Sundararajan and Adesope (2020), a meta-analysis of the seductive details effect, Educational Psychology Review 32(3).
- Nielsen Norman Group, "Icon Usability".
- Skulmowski and colleagues (2022), a review of learning with realistic visualisations, Educational Psychology Review.
- Galesic, Garcia-Retamero and Gigerenzer (2009), "Using Icon Arrays to Communicate Medical Risks: Overcoming Low Numeracy", Health Psychology.
- Habgood and Ainsworth (2011), "Motivating Children to Learn Effectively: Exploring the Value of Intrinsic Integration in Educational Games", Journal of the Learning Sciences.
- Sailer and Homner (2020), "The Gamification of Learning: a Meta-analysis", Educational Psychology Review 32(1).
