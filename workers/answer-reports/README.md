# Answer reports Worker

Receives "My answer was right too" presses from the A-level flashcard review and emails one message per press to
the site owner. It lives apart from the static site (`wrangler.jsonc` in the repository root), so deploying or
breaking it cannot affect the site.

## What it collects

The deck, the card, the clue, the expected answer and the word the student typed (capped at 80 characters).
It never reads or stores an IP address, cookie, user agent or referrer, and creates no identifier. The email is the
only record; the one stored value is a per-day counter that stops more than 100 emails a day.

## Status (21 December 2026)

Deployed to Cloudflare as `narajos-answer-reports`, route `narajos.com/api/answer-reports`. The KV namespace
`narajos-answer-reports` holds only the daily counter. The recipient is the Worker secret `TO` (the verified Email
Routing destination that `support@narajos.com` forwards to), kept out of this public repository. Email Routing
only lets a Worker send to a verified destination address, not to the alias itself.

An end-to-end test (the real flashcard page pressing the button, forwarded to the live Worker) returned 204, which
means the email was handed to Cloudflare. Still to do: confirm the test email arrived; optionally add a Cloudflare
rate-limiting rule; then switch the button on (below).

## If the emails become too many

The first version sent one digest a day instead (merged counts per answer, a cron trigger and KV storage). It is in
this repository's history (commit "Flashcard answer rules: hints, My answer was right too, definite rejects, and the
answer-reports digest Worker"), and can be restored with a small change.

## Deploying changes

`cf deploy` needs a package: copy this folder to a scratch directory, run `cf migrate`, `npm init -y`,
`npm i -D cf wrangler`, remove the TODO lines `cf migrate` leaves in `cloudflare.config.ts`, then `cf deploy`.
(`npx wrangler deploy` with `wrangler.jsonc` also works.) Set the recipient with
`cf workers secrets update TO --worker narajos-answer-reports --text <verified address> --type secret_text`.

## Switching the button on

In `public/alevel/index.html` set `ANSWER_REPORTS_URL="/api/answer-reports"` and, in the same pull request, add the
privacy sentence below to `public/privacy/index.html`. The button stays hidden until then.

Privacy page sentence (replace "The apps do not upload revision answers or progress to Narajos servers."):
"The apps do not upload revision answers or progress to Narajos servers. The one exception is the A-level
flashcard button 'My answer was right too': pressing it sends the flashcard, its expected answer and the word you
typed, with nothing that identifies you, so the wording can be reviewed."

## Test

`node scripts/check-answer-reports-worker.mjs`
