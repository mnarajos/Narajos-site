# Answer reports Worker

Receives "My answer was right too" presses from the A-level flashcard review and emails one digest a day to
`support@narajos.com`. It lives apart from the static site (`wrangler.jsonc` in the repository root), so deploying
or breaking it cannot affect the site.

## What it collects

The deck, the card, the clue, the expected answer and the word the student typed (capped at 80 characters).
Identical reports are merged into one counter. It never reads or stores an IP address, cookie, user agent or
referrer, and creates no identifier. Reports are deleted once emailed, and expire after 14 days regardless.
A daily cap of 500 presses stops flooding.

## Status (21 December 2026)

Deployed to Cloudflare as `narajos-answer-reports`, with route `narajos.com/api/answer-reports` and a daily
cron at 07:00 UTC. The KV namespace is `narajos-answer-reports`. The digest recipient is the Worker secret `TO`
(the verified Email Routing destination that `support@narajos.com` forwards to), kept out of this public
repository. Email Routing only lets a Worker send to a verified destination address, not to the alias itself.
A test report ("Setup test, please ignore") was left in storage so the first digest proves email delivery.

Still to do: confirm the first digest arrives; add a Cloudflare rate-limiting rule for the route (optional; the
Worker already has an origin check, size limits and a daily cap of 500); then switch the button on (below).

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
