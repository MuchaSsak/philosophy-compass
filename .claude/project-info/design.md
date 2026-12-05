# Design

The look is "Paperback Shelf", picked by the owner in round 2 ("B Paperback shelf", then "Go, build it")
[user, 2026-12-05]. It must not look like Denomination Compass [user].

## Where each part lives
| What | File |
| --- | --- |
| Tokens and component rules (colours, type, spacing, components, do / don't) | root `DESIGN.md` + `.impeccable/design.json` |
| The direction contract (thesis, world, first viewport, signature) | `.impeccable/surfaces/src-pages-lang-quiz-astro.md` |
| CSS tokens as code | `src/styles/global.css` (`:root`, `.dark`, `@theme`, components layer) |
| Comps and the owner's words per round | `comps/README.md`, `comps/HISTORY.md`, tags `history/comps-r*` |
| Look research | `research/2026-12-05-look-ambition.md`, `research/2026-12-05-competitors.md` |

## The idea in one paragraph
Philosophy as a shelf of colour-banded paperbacks. Each of the nine series (reality, knowledge, mind,
freedom, ethics, God, society, meaning, beauty) is a bookcloth colour; each question is a cover; the
quiz progress is a shelf of 32 spines; the result is the pile of books you would take home, lying flat
so names and percentages read across (owner: "here i would like to better read the names with which
philosophers i agree and percentages").

## Owner decisions
- Dark mode: follows the system, plus a header toggle [user].
- Language menu: SVG flags, not "PL/EN" text and not emoji (emoji flags do not render on Windows) [user].
- Fonts: Literata (questions, names, prose), Archivo condensed caps (bands, spines, display) [comps r1-r2].

- Colour bands (`.band`) keep fixed bookcloth colours with light text in both themes; theme tokens would turn them light in dark mode [repo: src/styles/global.css].

- Portraits: a plate inside the profile cover between the top band and the name (4:5, 5:4 on phones), credit line under the cover; 64x80 thumbnails on the list cards [owner asked for pictures, 2026-12-05; treatment not from a comp].
- Profile quote: rule above, no side stripe (craft floor).
- Thought-experiment figures (`src/components/ExperimentFigure.astro`): our own flat SVG drawings for 7 experiments (trolley, cave, ship of Theseus, Chinese room, Buridan, teletransporter, brain in a vat) plus a table for Pascal's wager (SEP section 2 wording). Theme colours, labels as numbered badges with an HTML key (badges scale up on phones) [owner: "if fit or useful", 2026-12-05].

## Checks for any UI change
320 px and 1440 px, light and dark; reduced motion; no horizontal overflow
[user, 2026-12-05: "maybe you can just have checks for 320px and 1440px"].
