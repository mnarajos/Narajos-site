# Photo audit: Year 9 Chemistry 1 and 2, GCSE P2, P3, P4

Status: audit and candidate list only. No image files are added yet, because Wikimedia Commons could not be downloaded from the session that wrote this (the network proxy blocks `commons.wikimedia.org` and `upload.wikimedia.org` from the shell). Licences marked "check" were not visible in the search snippets and must be read on the file page before download.

Lesson data: Year 9 in `public/assets/school-catchup-year9.js` (steps accept `image: [src, alt]`); GCSE in `public/assets/gcse-catchup-data.js`. Whether the GCSE lesson renderer accepts a photo is not yet confirmed; see "Mechanism" below.

## Decisions by lesson

| Lesson | Photo? | Why | Candidates (Commons file page) | Licence |
| --- | --- | --- | --- | --- |
| Y9 C1 Atomic number and isotopes | No | The teaching is about particle counts in a table. A photo adds nothing. | none | n/a |
| Y9 C1 Groups in the periodic table | Yes, one | The hook asks why lithium and sodium react alike. A real reaction with water shows the shared behaviour. | `File:Potassium & water 39.jpg` (740 x 920); `File:Kaaliumi reaktsioon veega.jpg` (2000 x 1125). Best would be sodium or lithium in water, none found yet. | check both |
| Y9 C2 Ionic compounds and conductivity | Not yet | No still photo found that shows mobile ions. A conductivity-test rig or molten-salt electrolysis photo needs a separate search. | not searched | n/a |
| Y9 C2 Melting molecular substances | No | Ice melting is self-explanatory and the point is bonds versus attractions between molecules, which a photo cannot show. | none | n/a |
| GCSE P2 Resistance, current and electrical power | Yes, one | The lesson turns on the heated filament lamp curve, so a real filament helps. | `File:Lampe1.jpg` (800 x 600, whole lamp); `File:Filament.jpg` (887 x 629, magnified 200 W filament) | both stated public domain on their file pages; confirm |
| GCSE P2 Current in series and parallel | Maybe | A real parallel circuit on a bench is useful if the wiring is clear. | `File:Battery Parallel Bulb.jpg` (3264 x 2448); `File:Solderless Breadboard with LEDs.jpg` (2560 x 1920) | Breadboard: file page says any purpose allowed. Battery Parallel Bulb: check. Open the images and confirm the wiring really is parallel before using either. |
| GCSE P3 Heating and changes of state | Not yet | Plateau needs a heating-curve practical photo (ice, beaker, thermometer); not searched. | not searched | n/a |
| GCSE P3 Density and gas pressure | No | Particle-level idea; the photo would only decorate. | none | n/a |
| GCSE P4 Random decay and half-life | No | The idea is statistical. Bars already show it. | none | n/a |
| GCSE P4 Alpha, beta and gamma radiation | Yes, one or two | Tracks show the ionising and range contrast in the teaching. | `File:Cloud chamber bionerd.jpg` (short thick alpha, long thin beta tracks, described on its page); `File:Alpha radiation in a cloud chamber.jpg` and `File:Beta radiation in a cloud chamber.jpg` (1920 x 1080 each); `File:Geiger counter in use.jpg` (1331 x 1032) for measurement | check all |

## Licensing

The site shows no visible credit line on photographs. Public-domain and CC0 files allow that. CC BY and CC BY-SA files require attribution, so they cannot go in with no visible credit unless credits are published somewhere the licence accepts, for example a credits page linked from the lesson. Decide which before downloading anything that is not public domain. The existing great crested grebe photo in `docs/catchup-visual-asset-sources.md` is the precedent for a credited figure.

Record the file page URL, author, licence and date checked in `docs/catchup-visual-asset-sources.md` for every file that is added.

## Mechanism

Human Biology and A-level photos use `public/assets/clinical-photos/` and a per-course placement script. The Year 9 and GCSE catch-up lessons have no equivalent. Year 9 steps can already take `image: [src, alt]`. The GCSE lessons need checking in `public/assets/school-catchup-lesson.js` before choosing between a new placement script and extending the data.

## Not done

- Commons files not downloaded, converted to 640 px WebP or placed.
- No alt text or captions written yet. Captions only where the picture is not self-explanatory; none on Revise questions.
- P3 heating curve and Y9 C2 conductivity not searched.
