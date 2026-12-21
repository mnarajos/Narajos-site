# Answer reports Worker

Receives "My answer was right too" presses from the A-level flashcard review and emails one digest a day to
`support@narajos.com`. It lives apart from the static site (`wrangler.jsonc` in the repository root), so deploying
or breaking it cannot affect the site.

## What it collects

The deck, the card, the clue, the expected answer and the word the student typed (capped at 80 characters).
Identical reports are merged into one counter. It never reads or stores an IP address, cookie, user agent or
referrer, and creates no identifier. Reports are deleted once emailed, and expire after 14 days regardless.
A daily cap of 500 presses stops flooding.

## Switching it on (one-off)

1. Cloudflare dashboard > Email > Email Routing: enable it for `narajos.com`, and check `support@narajos.com` is a
   verified destination address (the Worker may only send to a verified address).
2. Create the KV namespace: `npx wrangler kv namespace create REPORTS`, then put its id in `wrangler.jsonc`
   (replacing `REPLACE_WITH_KV_NAMESPACE_ID`).
3. From this folder: `npx wrangler deploy`.
4. In the dashboard, add a rate-limiting rule for `narajos.com/api/answer-reports` (for example 10 requests a
   minute per client). Cloudflare applies this without the Worker seeing or keeping any address.
5. In `public/alevel/index.html` set `ANSWER_REPORTS_URL="/api/answer-reports"` and, in the same pull request,
   add the privacy sentence below to `public/privacy/index.html`. The button stays hidden until then.

Privacy page sentence (replace "The apps do not upload revision answers or progress to Narajos servers."):
"The apps do not upload revision answers or progress to Narajos servers. The one exception is the A-level
flashcard button 'My answer was right too': pressing it sends the flashcard, its expected answer and the word you
typed, with nothing that identifies you, so the wording can be reviewed."

## Test

`node scripts/check-answer-reports-worker.mjs`
