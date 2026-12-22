# Molecular simulations: shared source

`page.html` is the single source for two published pages:

| Page | Address | Holds |
|---|---|---|
| Molecular biology | `/teaching/simulations/molecular-biology/` | DNA replication, Meselson–Stahl, transcription, splicing, translation (Topics 1 and 4) |
| Control of gene expression | `/teaching/simulations/gene-expression-mutation/` | The gene expression views: overview, epigenetic control, transcription factors, oestrogen, RNA interference (Topic 8). A gene mutations section is planned, which is why the address ends in `-mutation`. |

Edit `page.html`, then run `node scripts/build-molecular-sims.mjs`. Never edit the built pages: the site check runs
`node scripts/build-molecular-sims.mjs --check` and fails if they differ from a fresh build.

Lines for one page only sit between `//@@ mol` or `//@@ gx` and `//@@ end` (`<!--@@ mol -->` in HTML). Everything else,
including the engine, the drawing code and every section's code, is in both pages, so a fix is made once.

Links: Molecular biology opens a section with `?tab=replication|meselson|transcription|splicing|translation`. The Topic 8
page opens a view with `?view=over|epi|tf|oest|si`. An old link to `molecular-biology/?tab=genex&view=…` is sent on to
the same view on the Topic 8 page.
