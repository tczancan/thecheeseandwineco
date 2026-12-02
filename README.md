# The Cheese & Wine Co — website

Astro static site + a small Cloudflare Worker (`worker/index.js`) with a D1 database for newsletter sign-ups and Pairing Index votes.

- `src/data/pairings.js` — the Pairing Index. Every fact needs a primary source in `sources`.
- `src/pages/journal/*.md` — articles (Markdown, Australian spelling).
- `src/pages/quiz/index.astro` — quiz archive. Add a quiz only after its Instagram reveal.
- `worker/schema.sql` — D1 schema (database `tcwc`).

Deploys automatically to Cloudflare Workers on every push to `main` (Workers Builds: `npm run build`, then `npx wrangler deploy`).

Local: `npm install`, `npm run dev`.
