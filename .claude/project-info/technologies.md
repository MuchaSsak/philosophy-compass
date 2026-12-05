# Technologies

Same stack as Denomination Compass [user]. Versions from `package.json` (2026-12-05).

| Piece | Version / choice |
| --- | --- |
| Node | 22.12+ (`engines`); built locally on 22.22.0 |
| Astro | 7.4.1, pinned exactly; `output` static, `trailingSlash: 'never'` |
| Svelte | 5 (runes) for the two islands: `Quiz.svelte`, `Results.svelte` |
| Tailwind | 4 via `@tailwindcss/vite`; tokens in `src/styles/global.css` `@theme` |
| i18n | Lingui 6.12, `.po` catalogs, custom `t()` extractor (`src/i18n/extractor.ts`) |
| SEO | `@astrojs/sitemap` (hreflang alternates), JSON-LD per page type |
| Fonts | `@fontsource-variable/literata` (opsz), `@fontsource-variable/archivo` (wdth), OFL |
| Tooling | TypeScript 6, `@astrojs/check`, `tsx` for scripts, Playwright (OG images, local checks) |
| Hosting | Vercel, framework astro, `npm ci` + `npm run build`, output `dist` (vercel.json) |

## Repo layout
- `src/pages/` - home, 404, the `[lang]/[...path].astro` dispatcher. `src/views/` - one view per page type.
- `src/components/` - `Quiz.svelte`, `Results.svelte`, `Shelf.astro`.
- `src/data/` - questions, philosophers, explainers, branches, PhilPapers figures, legal text, slugs,
  `l10n.ts` (Polish overlays from `src/data/pl/*.json`); `src/data/gen/` is generated, never hand-edited.
- `src/lib/` - `scoring.ts`, `storage.ts`, `rich.ts`, `routes.ts`, `view-types.ts`.
- `src/i18n/`, `src/locales/{en,pl}.po` - UI strings.
- `scripts/` - `import-research.ts`, `validate.ts`, `og.ts`, `po-fill.mjs`.
- `.claude/project-info/research/` - source research (the truth behind `src/data/gen/`).
- `comps/` - design comps and their history (never shipped). `.impeccable/` - design tool state.

## Commands
| Do | Run |
| --- | --- |
| dev server | `npm run dev` |
| production build (230 pages) | `npm run build` |
| build + serve like production | `npm run preview` |
| type check | `npm run check` |
| data sanity (stances, self-rank, no em dash) | `npm run validate` |
| research → `src/data/gen/*.json` | `npm run import` |
| extract UI strings into `.po` | `npm run i18n:extract` |
| Open Graph images | `npm run og` (then re-embed provenance, see `scripts/og.ts`) |
| Portraits | `npm run portraits` (`-- --force` re-downloads; see `scripts/portraits.ts`) |

## Environment variables
| NAME | purpose | where set | required? |
| --- | --- | --- | --- |
| `SITE_URL` | overrides the canonical origin (default https://philosophy.muszarski.com) | build env | no |

## External services and limits
- Vercel (hosting). No other runtime service; no API keys.
- Outbound links only: Wikipedia, Stanford Encyclopedia of Philosophy, PhilPapers, denoms.muszarski.com.

## Decisions
| date | decision | alternatives rejected | reason |
| --- | --- | --- | --- |
| 2026-12-05 | one dispatcher route + views | a file per page | 230 pages in 2 languages from one `getStaticPaths` |
| 2026-12-05 | Astro pinned to 7.4.1 | caret range | matches the sister site; reproducible Vercel builds |
| 2026-12-05 | research markdown → importer → JSON | hand-written TS data | research stays reviewable with sources; re-import after edits |
