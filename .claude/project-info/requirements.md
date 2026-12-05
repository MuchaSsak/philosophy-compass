# Requirements

## Users and roles
One role: an anonymous visitor (no accounts). Who they are: root `PRODUCT.md`.

## Features
| id | feature | priority | acceptance criteria | status |
| --- | --- | --- | --- | --- |
| F1 | Quiz: 32 questions in 9 series | must | tap or key answers (letters / 1-8, N or 0 = not sure, arrows move); auto-advance; no on-screen key hint (owner removed it); "What this asks" panel; per-answer info (definition, comparison, a "Who holds this view?" toggle that shows the names from `src/data/holders.ts` beneath it [user, 2026-12-05]); progress resumes after reload; two-step start over | done |
| F2 | Results | must | pile of thinkers (top 10 / all 47) with % and portrait thumbs, names readable (phones: name above a thin book, length = agreement); selected thinker's cover with portrait; question by question grouped by coloured series with agree / partly / differ marks and a tally [user, 2026-12-05]; share: native share sheet or copy, plus copy-link, X, Facebook, WhatsApp, Telegram, Reddit, Bluesky and email links (Simple Icons, CC0; plain links, no scripts) [user, 2026-12-05]; "Your camps": one plain sentence from the two divides + closest thinker, two scales, and 9 coloured cards with your -ism on headline questions, linked to the glossary, each with an (i) box (your answer in plain words + glossary definition) (the compass chart, scales and kindred line were removed) [user, 2026-12-05]; theists only: closable card for Denomination Compass with a live thumbnail, remembered in `pc:denoms-note:v1` [user, 2026-12-05]; series answers (answer links to its glossary entry or question-page explanation) with compact "Philosophers x%" / "Public x%" badges coloured majority / most common / minority, a two-row tally and sources in fine print, PhilPapers + Pew on the 5 questions with a robust survey [user, 2026-12-05]; history of last 10 with two-step delete; once a result is saved, a "Your results" link (header + menu) and a home "See your last result" button open the latest one (`/results` with no hash) [user, 2026-12-05] | done |
| F3 | Philosopher profiles (47) | must | tagline, summary, ideas, works, quote with translator, views by series with "leaning" tags, closest thinkers, influences, thought experiments, Wikipedia + SEP links | done |
| F4 | Question explainers (32) | must | each answer with for / against / who holds it, PhilPapers figure, prev/next | done |
| F5 | Schools (28), thought experiments (23), glossary (197), survey, method | must | one page each (experiments also 23 detail pages); terms link to the glossary with a hover/focus tooltip | done |
| F6 | EN + PL | must | every page in both, localized slugs, hreflang, language menu with SVG flags | done |
| F7 | Dark mode | must | follows the system; header toggle stored in `pc:theme` | done |
| F8 | Privacy + terms | must | storage keys listed; buttons delete `pc:*` data | done |
| F9 | Link to Denomination Compass | should | theism answer on the God question links to denoms | done |
| F10 | Quiz by voice | should | home page bar (ink band above the footer) links to `/voice`, which is not in the nav; one copyable prompt (built from the question data, `src/lib/voice-prompt.ts`) makes the reader's own chatbot interview them by voice and write `/results#a=<code>`; generic phone mockups show the steps [user, 2026-12-05] | done |

## Key flows
1. Home → Start → 32 covers → results (`/en/results#a=<code>`), saved to history.
2. Shared link → results rebuilt from the code alone (no storage needed).
3. Reload mid-quiz → "Resumed where you left off".
Edge cases: no answers, all "Not sure" or an invalid code → "No results yet" with Start
[repo: src/components/Results.svelte]; storage blocked → the quiz works for the visit, nothing saved
[repo: src/lib/storage.ts].

## Non-functional
- Static HTML; only the quiz and results hydrate (Svelte islands).
- WCAG 2.2 AA; keyboard complete; reduced motion respected.
- No horizontal overflow at 320 px; checks at 320 and 1440 px [user, 2026-12-05].
- Light and dark themes.

## Explicitly not building
AI readings, accounts, comments, ads, analytics beyond Vercel's own.
