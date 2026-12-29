# Barn owl model: what limits a population?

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

The model's own results were compared with these: adult survival came out at 0.63 to 0.74 and first-year survival at 0.36 to 0.46 across set-ups.

### Estimates with no published source yet

Food found away from rough grass (30% of need); road risk by distance (50% within 1 km, 30% at 1 to 2 km, 15% at 2 to 3 km, adults at 30% of that); screening leaves 20% of road deaths; how often wet and hard winters come and what they cost; about 0.8 young owls arriving from outside each year; "20 hectares per pair" as a reading of the Barn Owl Trust's 17 to 26 hectares, which their page does not state per pair.

## Artwork and map

All artwork is drawn in code in the page; there are no outside images.

- **Scene.** A dusk side view: a barn owl on a post, two old barns, nest boxes on poles, rough grass, field voles, and in step 5 a road, a lorry, screening hedges and an owl's flight path. It redraws as the controls change. An owl face in a barn or box marks a nest site used by a pair. It appears as "Before" in the task and "After ten years" in the result: the same scene in two states.
- **Map.** Places are in roughly their real positions, from Ordnance Survey grid references. The square runs from easting 439.5 to 444.5 km and northing 309.7 to 314.7 km: Coalville, Ravenstone, Hugglescote, Donington le Heath, Ellistown (position estimated), Ibstock, Sence Valley Forest Park and the River Sence. Fields, small woods and the strips of rough grass are illustrative. The fast road is made up for the story, and the page says so.
- Real nest sites are not shown and must never be added: barn owls are protected from disturbance at the nest.

## Limits (also stated on the page)

Simulated numbers, not counts from real farms. One food supply stands for field voles, shrews and mice. Chance is left out of Level 1. Several values are estimates, listed above.

## Not started

Level 2 (chance and small populations; estimating voles by mark-release-recapture), Level 3 (competition with kestrels; pyramids and energy transfer), Level 4 (red squirrels, grey squirrels and pine martens). Links from lessons to this page. Rereading the AQA and OCR examiners' reports in the boards' own files for the question wording.
