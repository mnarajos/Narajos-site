# Required practicals: navigation review

The before captures predate the navigation draft. The after captures show the local branch integrated with the shared learning/UI standard and the merged RP2, RP3 and RP7 pilots, captured against `main` at `9f21166` and the pilot follow-up in [PR #122](https://github.com/mnarajos/Narajos-site/pull/122), now merged. They do not show the older private hosted preview.

The before and after screenshots show the A-level home, catalogue and the RP7 and RP11 practical pages at 1280 px and 390 px. The captures use the same local static site, with external fonts blocked and system fallbacks; full-page captures include the existing activities below the navigation.

| View | Desktop | Mobile |
| --- | --- | --- |
| Home | [Before](before-home-desktop.png) · [After](after-home-desktop.png) | [Before](before-home-mobile.png) · [After](after-home-mobile.png) |
| Catalogue | [Before](before-catalogue-desktop.png) · [After](after-catalogue-desktop.png) | [Before](before-catalogue-mobile.png) · [After](after-catalogue-mobile.png) |
| RP7 | [Before](before-rp7-desktop.png) · [After](after-rp7-desktop.png) | [Before](before-rp7-mobile.png) · [After](after-rp7-mobile.png) |
| RP11 | [Before](before-rp11-desktop.png) · [After](after-rp11-desktop.png) | [Before](before-rp11-mobile.png) · [After](after-rp11-mobile.png) |
| RP7 hint and feedback | [Desktop](after-rp7-support-feedback-desktop.png) | [Mobile](after-rp7-support-feedback-mobile.png) |
| RP11 hint and feedback | [Desktop](after-rp11-support-feedback-desktop.png) | [Mobile](after-rp11-support-feedback-mobile.png) |

## Content audit and routing

The RP2, RP3 and RP7 pilots provide Learn / Revise / Challenge; their Learn routes develop practical understanding and catch-up. Other practicals retain their existing topic catch-up lessons, key ideas, associated diagrams where available, and topic questions. No lesson or course progress was moved.

| RP | Existing practical activity and learning purpose | Simulation route |
| --- | --- | --- |
| 1 | Method and worked endpoint, then a rate calculation and an independent method decision | — |
| 2 | Slide preparation and worked microscopy, then identification and counting from a second image | — |
| 3 | Dilution setup and worked mass change, then graph interpretation and application | — |
| 4 | Membrane and colorimeter setup, worked comparison, then application to a new experiment | — |
| 5 | Dissection photograph, supported observation and independent structure–function reasoning | — |
| 6 | Antimicrobial photographs and measurement, followed by interpreting inhibition zones | — |
| 7 | TLC setup, worked Rf, photographic measurement, supported and independent questions | Separate paper chromatography simulation, retaining its own saved progress and internal design |
| 8 | DCPIP preparation, interactive treatment comparison, then a new-run application | Embedded with its investigation and practice |
| 9 | Yeast endpoint setup, interactive comparison and evidence questions | Separate respiration simulation, retaining its own saved progress and internal design |
| 10 | Choice-chamber model, observations and a directly accessible independent application | Embedded; the supported comparison uses the student's model evidence |
| 11 | Quantitative Benedict’s setup, calibration graph, worked interpolation and dilution application | Separate glucose calibration simulation, retaining its own saved progress and internal design |
| 12 | Quadrat and transect model, observations and a directly accessible independent application | Embedded; the supported comparison uses the student's sample |

The method explanations and worked examples stay with their original activities as scaffolds. Only repeated links promoting the separate RP7, RP9 and RP11 simulations were removed from those activity bodies. Their simulations, questions, diagrams, feedback, storage keys and learning sequences remain in their original applications. On RP8, RP10 and RP12, switching between the in-page links keeps the mounted investigation and its current evidence during the visit. RP10 and RP12 keep their normal evidence-based progression, while their self-contained application questions can also be opened directly. The original `#practical-N` links and standalone simulation URLs still work; the optional `#practical-N-practice` and embedded `#practical-N-simulation` fragments provide direct destinations.

Outside the three pilots, catch-up lessons and topic questions are existing resources rather than newly authored practical catch-up courses; their depth and access depend on the original lesson and course settings. Existing activity hint and reveal controls remain unchanged under phased adoption. The online resources support preparation and revision, not a replacement for teacher-supervised practical work.

## Review limitation and shared dependency

The existing RP11 practical form does not persist an unsaved response after leaving for Catch up and returning with the browser Back button: entering `4` in the first calculation, opening Catch up and going back returns an empty field. The earlier form behaviour is unchanged. The RP2, RP3 and RP7 pilot responses use their existing tab-local session storage, and the standalone simulations retain their separate device-local storage. Switching between the new in-page destinations keeps the mounted activity during that visit.

A coordinated fix for legacy practicals needs a shared decision on draft and feedback restoration across `public/alevel/required-practicals.js` and the course router in `public/alevel/index.html`, including storage failures, Back and existing simulation state. The legacy hint/reveal controls also remain pending phased adoption of the shared support interface. This navigation change does not introduce a competing progress or control implementation.
