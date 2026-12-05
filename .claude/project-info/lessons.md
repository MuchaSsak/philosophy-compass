# Lessons: how to work in this project

> Mistakes already paid for, as one-line rules. `.claude/hooks/session-start.mjs` injects the "Rules"
> section into every session and after every compaction, so it stays short: no more than 60 rules,
> merged and pruned. How to add one: `working-agreement.md` § 7. Product facts live in their own page.

## Rules

### The owner's way of working
- Commit often, locally, without being asked again; never push (owner: "man u havent even commiteted yettt") - 2026-12-05.
- Visual checks at 320 px and 1440 px only, unless more is very quick - 2026-12-05.
- Never ship U+2014; use "-". Validate catches it in source, but check generated text too - 2026-12-05.
- Polish UI strings gender-neutral; no "-łeś/-łaś" - 2026-12-05.
- Owner picks looks from comps; never redesign silently - 2026-12-05.
- No kicker labels above headings, side-stripe borders, glyph/emoji icons or same-size step cards: the impeccable finish review flagged all four (craft floor) - 2026-12-05.
- Quiz tooltip names (`src/data/holders.ts`) must not contradict our stance data; `npm run validate` checks it - 2026-12-05.
- Before claiming Vercel works, run `npm run preview` (it builds like production) and keep vercel.json valid; a bad deploy reached the owner once - 2026-12-05.

### Accuracy
- Never invent a Polish book title or translator; keep the original title when no published one exists (Parfit's "Reasons and Persons") - 2026-12-05.
- Do not claim a thinker has "no view" in copy without checking the stance data (Plato on AI is 0.5 low, not none) - 2026-12-05.
- Ancient places get their modern country in brackets (Carthage (Tunisia)) - 2026-12-05.

### Tools and environment
- Git Bash strips backslashes in heredoc-passed regex (sed, python -c): use the Edit tool or a script file - 2026-12-05.
- Git Bash rewrites `/en/...` arguments to Windows paths: pass page paths without the leading slash - 2026-12-05.
- Lingui: a new `t()` string shows blank placeholders until `npm run i18n:extract`; island strings with placeholders need `keep()` - 2026-12-05.
- `t('...')` with an apostrophe inside breaks the Astro parse: use double quotes - 2026-12-05.
- Playwright `setContent` on about:blank cannot load local fonts: write a temp HTML file and `goto` its file URL - 2026-12-05.
- Smoke tests must pick answer keys within each question's option count (2-8 options) - 2026-12-05.
- Global CSS class names can hide island elements (`.skip`): prefix globals (`.skip-link`) - 2026-12-05.
- Descendant selectors in a component (`.cards a`) also style links inside nested popovers: give the outer link its own class, and screenshot every popover state (owner: "the frick with this button") - 2026-12-05.
