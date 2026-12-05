# Content data and scoring

No database. All content is static data compiled into the pages.

## Pipeline
1. Research lives in `.claude/project-info/research/*.md` with sources (SEP, primary works). It is the
   source of truth.
2. `npm run import` (`scripts/import-research.ts`) turns it into `src/data/gen/*.json`: stances +
   profiles (`stances-*.md`, re-scores in `stances-rescore-*.md`), explainers, glossary, schools,
   thought experiments. It replaces em and en dashes and splits lists outside parentheses.
3. Hand-maintained data: `src/data/questions.ts` (32 questions, 9 series), `branches.ts` (series and
   colours), `philpapers.ts` (survey figures), `explainers.ts` (overrides on top of the generated
   explainers), `philosophers.ts` (display fields: slug, short name, colour, dates).
4. Polish overlays: `src/data/pl/*.json`, keyed by id, translatable fields only; split files
   (`name-1.json`, `name-2.json`) are merged; a missing entry falls back to English [repo: src/data/l10n.ts].
5. `npm run validate` checks every stance names a real question and option, every thinker ranks first
   on their own answers (47/47), every quiz answer has "Held by" names and any of our 47 named there
   holds that answer at >= 0.5 in their stances, and no U+2014 in source or locales.

## Entities
| Entity | Count | Where |
| --- | --- | --- |
| Question (id, series, options with `term`) | 32 | `src/data/questions.ts` |
| Philosopher (stances per question with weights 1 / 0.75 / 0.5 / 0.25, confidence high/medium/low, profile) | 47 | `src/data/gen/philosophers.json` + `philosophers.ts` |
| Explainer (per option: term, detail, analogy, for, against, who) | 32 | `gen/explainers.json` + `explainers.ts` |
| Glossary term (def, analogy, trap, also, people) | 197 | `gen/glossary.json` |
| School | 28 | `gen/schools.json` |
| Thought experiment | 23 | `gen/experiments.json` |
| "Held by" names per answer (individuals only; one question = one answer per name) | 119 answers | `src/data/holders.ts` |
| PhilPapers 2020 figure (survey question, answer, share of 1,785) | per question | `src/data/philpapers.ts` |

## Rich text marks
`` `id` `` = link to a philosopher (short name) or a glossary term (class `gl`, `data-def` tooltip);
`*x*` = emphasis; everything else escaped. `plain()` strips marks for meta tags and JSON-LD
[repo: src/lib/rich.ts].

## Scoring [repo: src/lib/scoring.ts]
- Per shared question: stance on your answer / max(top stance, 0.75 if several options held, 0.5 if one
  lone lean), clamped to 0-1. Skipped answers and questions with no recorded view are left out.
- Weighted by confidence: high 1, medium 0.8, low 0.55.
- Shrunk towards 50% with K = 3 pseudo-questions, so 6/6 cannot beat 28/30.
- Ranked by the unrounded score, ties by shared questions. The compass is the expected position over
  the axes.
- Method in plain words for users: `/en/how-it-works`.

## Share code
One base-36 character per question (option index), `_` = skipped, in the URL hash `#a=`; 32 characters
[repo: src/lib/storage.ts `encodeAnswers` / `decodeAnswers`].
