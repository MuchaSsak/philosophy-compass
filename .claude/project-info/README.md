# Philosophy Compass - project info

> The knowledge base for people and agents working on Philosophy Compass. Root `CLAUDE.md` routes
> tasks to these pages; this file maps them. Last updated 2026-12-05.

## Map
- `project-brief.md` - what it is, goal, scope, constraints, who decides
- `brand.md` - name, voice and the hard content rules (no em dash, neutral Polish, no invented facts)
- `requirements.md` - features with acceptance criteria, flows, non-functional bar
- `structure.md` - every page and URL in EN and PL, how routing works, navigation
- `technologies.md` - stack and versions, repo layout, commands, env var names, decisions
- `data-model.md` - content data, the research → JSON pipeline, scoring, share code
- `i18n.md` - Lingui strings, Polish overlays, language selection
- `seo.md` - meta, JSON-LD, sitemap, robots, OG images
- `compliance-and-data.md` - localStorage keys and the legal pages
- `design.md` - the picked look and where its tokens, contract and comps live
- `conventions.md` - code rules, testing bar, git, definition of done
- `working-agreement.md` - how every session runs
- `lessons.md` - one-line lessons, injected into every session
- `open-questions.md` - unresolved items
- `log.md` - history of this wiki
- `research/` - raw research notes with sources (unrouted; the importer reads some of them)

## Rules
- Read only what the task needs (routing table in CLAUDE.md). The code wins over a page: fix the page.
- One home per fact; link instead of copying. Update the page in the same change as the code.
- A new page gets a routing-table row in CLAUDE.md and a line here.
- Append one line to `log.md` per change. Never put secrets in a page.
