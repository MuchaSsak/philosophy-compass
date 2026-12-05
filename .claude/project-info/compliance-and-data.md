# Data stored and legal pages

Facts only; not a compliance claim.

## What the site stores (browser localStorage only)
| Key | What | Cleared by |
| --- | --- | --- |
| `pc:progress:v1` | answers + current question while the quiz is unfinished | finishing, start over, privacy page button |
| `pc:history:v1` | last 10 finished results `{ code, finishedAt }`, deduplicated; the head script in `Base.astro` only checks it is non-empty to show the "Your results" links | results page delete, privacy page button |
| `pc:theme` | light / dark choice from the toggle | privacy page button |
| `pc:lang` | last chosen language | privacy page button |

No cookies, no accounts, no analytics script, no server code. Results travel only in the share link's
hash, which never reaches the server [repo: src/lib/storage.ts, src/data/legal.ts].
Hosting logs: Vercel's own.

## Legal pages
- Text in `src/data/legal.ts` (pl + en): `LEGAL_VERSION` 1.0, `LEGAL_DATE` December 5, 2026, contact
  hi@muszarski.com. Adapted from Denomination Compass with its AI parts removed.
- A storage key added or removed = update the table above and the lists in `legal.ts`, and bump
  `LEGAL_VERSION` / `LEGAL_DATE` when the meaning changes.
