# Photo audit: Year 9 Chemistry 1 and 2, GCSE P2, P3, P4

Status: done for the lessons where a photo adds something. Three photographs, four image files, are placed (see the sources doc). The lessons marked "Not yet" or "No" below stay without photos.

Lesson data: Year 9 in `public/assets/school-catchup-year9.js` (steps accept `image: [src, alt]`); GCSE in `public/assets/gcse-catchup-data.js`. Whether the GCSE lesson renderer accepts a photo is not yet confirmed; see "Mechanism" below.

## Decisions by lesson

| Lesson | Photo? | Why | Candidates (Commons file page) | Licence |
| --- | --- | --- | --- | --- |
| Y9 C1 Atomic number and isotopes | No | The teaching is about particle counts in a table. A photo adds nothing. | none | n/a |
| Y9 C1 Groups in the periodic table | Yes, placed | The hook asks why lithium and sodium react alike. A real reaction with water shows the shared behaviour. | `File:Potassium & water 39.jpg` (740 x 920); `File:Kaaliumi reaktsioon veega.jpg` (2000 x 1125). Best would be sodium or lithium in water, none found yet. | check both |
| Y9 C2 Ionic compounds and conductivity | Yes, placed (molten salt in a test tube) | No still photo found that shows mobile ions. A conductivity-test rig or molten-salt electrolysis photo needs a separate search. | not searched | n/a |
| Y9 C2 Melting molecular substances | No | Ice melting is self-explanatory and the point is bonds versus attractions between molecules, which a photo cannot show. | none | n/a |
| GCSE P2 Resistance, current and electrical power | Yes, one | The lesson turns on the heated filament lamp curve, so a real filament helps. | `File:Lampe1.jpg` (800 x 600, whole lamp); `File:Filament.jpg` (887 x 629, magnified 200 W filament) | both stated public domain on their file pages; confirm |
| GCSE P2 Current in series and parallel | Maybe | A real parallel circuit on a bench is useful if the wiring is clear. | `File:Battery Parallel Bulb.jpg` (3264 x 2448); `File:Solderless Breadboard with LEDs.jpg` (2560 x 1920) | Breadboard: file page says any purpose allowed. Battery Parallel Bulb: check. Open the images and confirm the wiring really is parallel before using either. |
| GCSE P3 Heating and changes of state | Not yet | Plateau needs a heating-curve practical photo (ice, beaker, thermometer); not searched. | not searched | n/a |
| GCSE P3 Density and gas pressure | No | Particle-level idea; the photo would only decorate. | none | n/a |
| GCSE P4 Random decay and half-life | No | The idea is statistical. Bars already show it. | none | n/a |
| GCSE P4 Alpha, beta and gamma radiation | Yes, one or two | Tracks show the ionising and range contrast in the teaching. | `File:Cloud chamber bionerd.jpg` (short thick alpha, long thin beta tracks, described on its page); `File:Alpha radiation in a cloud chamber.jpg` and `File:Beta radiation in a cloud chamber.jpg` (1920 x 1080 each); `File:Geiger counter in use.jpg` (1331 x 1032) for measurement | check all |

## Licensing

Decided by the site owner: the owner's own original images carry no visible credit. Creative Commons images (CC BY, CC BY-SA) carry a visible credit. Public-domain and CC0 files need none, but record them in the sources doc anyway. The existing great crested grebe photo in `docs/catchup-visual-asset-sources.md` is the precedent for a credited figure: creator, source link, licence and "resized and converted to WebP".

Record the file page URL, author, licence and date checked in `docs/catchup-visual-asset-sources.md` for every file that is added.

## Mechanism

Photos use `photo()` in `public/assets/catchup-photos.js`, which builds the credit line. Year 9 Groups: `year9OpeningSupplement` in `school-catchup-visuals.js`. GCSE P4 radiation: the step map in `gcse-more-step-visuals.js`. GCSE P2 resistance: the step override in `gcse-catchup-data.js`. The visual integrity check needs an SVG in every GCSE step figure, so a photo goes in a group with a diagram.

## Not placed

- GCSE P2 parallel circuits: the only Commons candidate found was a hand drawing, not a photograph. A bench photo of lamps wired in parallel would need a fresh search.
- Geiger counter photo (public domain) rejected: cluttered, and measurement is not what the lesson teaches.
- P3 heating curve and Y9 C2 conductivity: not searched.

## Second pass: rest of Year 9 and GCSE (9 December 2026)

Placed: Year 9 Mitosis (onion root tip), GCSE B3 Vaccination (two of the owner's own photos), B6 Variation and selection (peppered moths), B7 Sampling (quadrat), C8 Chromatography (black ink on paper). Details and licences are in `catchup-visual-asset-sources.md`.

Considered and left without a photo, because the teaching is about models, graphs or calculations: Year 9 cell structures, osmosis, active transport, energy stores, power, gas exchange, enzymes; GCSE half-life, density, wave properties, EM spectrum, motion, hormones, glucose control, reflexes, genetic crosses, conservation of mass, reaction profiles, rates, greenhouse gases, salts (already has a photo), respiration, photosynthesis (pilot).

Still worth a search later: GCSE P3 heating curve (ice-melting practical), P2 parallel circuits (a real bench circuit), P7 electromagnets (a UK-safe scrapyard lifting magnet), C7 crude oil fractions, C10 potable water treatment, B3 handwashing (the owner's handwashing photo would fit if the lesson text mentions hygiene, which it currently does not).

## Third pass (9 December 2026)

Placed: GCSE B3 Preventing transmission (owner's handwashing photo, plus one new teaching sentence on handwashing), P7 Electromagnets (nail electromagnet), C10 Potable water (filter beds). Still without a usable photo: P3 heating curve, P2 parallel circuits, C7 crude oil.
