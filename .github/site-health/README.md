# Site health checks

Neither check holds up a pull request. Run either by hand from the repository's Actions tab ("Run workflow").
When a run finds something (other than on a pull request) it opens one issue that mentions the owner, or adds to it.

| Check | Runs | Looks for |
| --- | --- | --- |
| Video check | 1st of each month, or by hand | Linked YouTube videos that are no longer available. They are not played. |
| GCSE question check | After a merge that changes GCSE questions, or by hand | Missing feedback or reasons, wrong marking, `undefined`, raw symbols, sideways scrolling, script errors |

The question check cannot judge whether the science is right, and does not try wrong answers to typed, matching
or ordering questions. Another course needs its own script.
