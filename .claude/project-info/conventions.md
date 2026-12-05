# Conventions

## Code style and naming
- TypeScript everywhere; Svelte 5 runes (`$state`, `$derived`, `$props`) in islands.
- Views (`src/views/*View.astro`) render a page; data access goes through `src/data/l10n.ts` (`questionsFor`,
  `profileFor`, `termsFor`, ...) so Polish overlays apply.
- URLs only through `url()` / `alternates()` in `src/lib/routes.ts`; never hand-build `/en/...`.
- Styles: tokens and shared components in `src/styles/global.css`; page-specific CSS in the view's
  `<style>`. Colours only through tokens (`var(--ink)`, series `--c`).
- Global class names must not collide with island classes (a global `.skip` once hid the quiz's
  "Not sure" button; the global one is now `.skip-link`).

## Folder rules
- New page type: `structure.md` (How routing works).
- New content: research file → `npm run import` (`data-model.md`); never edit `src/data/gen/` by hand.
- Scratch scripts and screenshots: `.claude/tmp/` (gitignored).

## Testing bar
- `npm run check` 0 errors, `npm run validate` 0 failures, `npm run build` 230 pages.
- UI: Playwright screenshots at 320 and 1440 px, light and dark, no horizontal overflow; quiz run end to
  end in EN and PL with no console errors.

## Git
- Commit locally, often, as Claude: `--author="Claude <noreply@anthropic.com>"`, Conventional Commits
  subject + handoff body (`.claude/skills/commit/SKILL.md`), trailer
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Never push (the owner pushes; a push to `main` deploys on Vercel). Never `--no-verify`.

## Definition of done
- [ ] check, validate, build green; real output read.
- [ ] Every new string in EN and PL, extracted; Polish gender-neutral.
- [ ] No U+2014; short copy.
- [ ] UI checked at 320 + 1440, light + dark.
- [ ] Wiki page for the change + a `log.md` line.
- [ ] Committed.

## Do NOT
- Add AI features, trackers or cookies.
- Read real `.env` files.
- Invent quotes, translations, titles or survey numbers.
