# Comps

Live design comps for picking the look (start-project-info Phase 3). Never imported by the app: the pick is
rebuilt properly in the real stack.

| File | Direction | Signature |
| --- | --- | --- |
| `gallery.html` | A · The Gallery of Thought (lead) | nine painted rooms; floor-plan progress; museum labels for thinkers |
| `paperback.html` | B · The Paperback Shelf | colour-banded covers; progress as a shelf of 32 spines; results as spines |
| `tabbed.html` | C · The Tabbed Reference | coloured divider tabs sized by question count; current tab becomes the board |
| `index.html` | review page (published as a private artifact) | |

View: open any file in a browser (fonts load from Google Fonts). Shoot:
`node <start-project-info>/scripts/shoot.mjs comps gallery paperback tabbed --widths=1440,390`
(`?shot` freezes animations). Shots per round live in `shots/r<N>/`; `shots/.work/` is scratch.

Placeholders: every result in the comps is sample data (marked "sample result"); philosopher facts shown
(Hume's dates, the Treatise quote) are real. Fonts: all OFL (Google Fonts).
