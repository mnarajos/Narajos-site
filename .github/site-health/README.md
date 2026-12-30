# Site health checks

Neither check holds up a pull request. Run either by hand from the repository's Actions tab ("Run workflow").
When a run finds something (other than on a pull request) it opens one issue that mentions the owner, or adds to it.

| Check | Runs | Looks for |
| --- | --- | --- |
| Video check | 1st of each month, or by hand | Linked YouTube videos that are no longer available. They are not played. |
| GCSE, A-level and Human Biology question checks | After a merge that changes that course's questions, or by hand | Missing feedback, wrong marking, a right answer much longer than the others (GCSE and A-level), `undefined`, raw symbols, sideways scrolling, script errors |

A missing reason for a wrong option is a fault in GCSE, and only counted in A-level and Human Biology.

The question checks cannot judge whether the science is right, and do not try wrong answers to typed, matching
or ordering questions. The Human Biology check does not reach activities inside Learn lessons or skills questions
with changing numbers.
