# Site structure

Every page exists under `/en/...` and `/pl/...` (230 pages). `/` redirects by `Accept-Language`
(vercel.json). Section slugs per language live in `SECTIONS` [repo: src/lib/routes.ts]; item slugs:
philosophers `slug` in `src/data/philosophers.ts`, questions `questionSlug()` in `src/data/slugs.ts`,
experiments `experimentSlug()` in `src/data/l10n.ts` (PL slug from the Polish name).

| Page | EN | PL | View |
| --- | --- | --- | --- |
| Home | `/en` | `/pl` | `src/pages/[lang]/index.astro` |
| Quiz | `/en/quiz` | `/pl/test` | `QuizView` + `Quiz.svelte` |
| Results | `/en/results#a=<code>` | `/pl/wynik#a=` | `ResultsView` + `Results.svelte` |
| Philosophers (47) | `/en/philosophers/<slug>` | `/pl/filozofowie/<slug>` | `PhilosophersView`, `PhilosopherView` |
| Big questions (32) | `/en/questions/<slug>` | `/pl/pytania/<slug>` | `QuestionsView`, `QuestionView` |
| Schools (one page, anchors) | `/en/schools` | `/pl/szkoly` | `SchoolsView` |
| Thought experiments (23) | `/en/thought-experiments/<id>` | `/pl/eksperymenty-myslowe/<slug>` | `ExperimentsView`, `ExperimentView` |
| Glossary (one page, anchors) | `/en/glossary` | `/pl/slownik` | `GlossaryView` |
| PhilPapers survey | `/en/philpapers-survey` | `/pl/ankieta-philpapers` | `SurveyView` |
| Method | `/en/how-it-works` | `/pl/jak-to-dziala` | `AboutView` |
| Privacy, terms | `/en/privacy`, `/en/terms` | `/pl/prywatnosc`, `/pl/regulamin` | `LegalView` |
| Quiz by voice (not in the nav; linked from the home page bar only) | `/en/voice` | `/pl/rozmowa-glosowa` | `VoiceView` |
| 404 | any unknown path | | `src/pages/404.astro` |

## How routing works
One dispatcher, `src/pages/[lang]/[...path].astro`: `getStaticPaths` yields `{ view, id }` props per
language, and each view in `src/views/` reads `Astro.params.lang`. A new page = a `SECTIONS` entry + a
view + a branch in the dispatcher + nav/footer links in `src/layouts/Base.astro`.

## Navigation
Header: Quiz, Philosophers, Big questions, Schools, Thought experiments, Glossary, and "Your results"
only once a result is saved; flag language menu; theme toggle. `/voice` is not in the nav. Footer: maker link, How it works, PhilPapers Survey, Privacy, Terms.
Cross-links: rich text marks (`` `id` ``) become profile or glossary links [repo: src/lib/rich.ts].
