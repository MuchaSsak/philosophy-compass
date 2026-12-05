# SEO

Approach copied from Denomination Compass [user]; keyword research in
`research/2026-12-05-seo.md`.

## What every page has [repo: src/layouts/Base.astro]
- Unique `title` and `description` (per language), canonical without trailing slash, hreflang en / pl /
  x-default, Open Graph + Twitter tags, `og:image` = `/og-<lang>.png` (1200x630, `scripts/og.ts`).
- Breadcrumb JSON-LD from `crumbs`, plus a page-type JSON-LD: Person (profiles, with `image` = the portrait), Article (question
  explainers), ItemList (schools), DefinedTermSet (glossary), Dataset (survey).
- Localized Polish slugs (`/pl/filozofowie/kartezjusz`).

## Site files
- `sitemap-index.xml` from `@astrojs/sitemap` with hreflang alternates; `/` and 404 excluded.
- `public/robots.txt` allows all and names the sitemap.

## Rules
- One H1 per page. Titles name the search intent ("28 schools of philosophy, simply explained").
- New pages: add title, description, crumbs and a fitting JSON-LD type.
