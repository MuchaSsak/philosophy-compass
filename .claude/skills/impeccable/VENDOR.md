# Vendored: impeccable (design anti-slop detector + craft rules)

- **Upstream:** https://github.com/pbakaus/impeccable (docs: https://impeccable.style). License: Apache 2.0
  (declared in `SKILL.md`); the files are the upstream skill as published, unchanged except as listed below.
- **Pinned:** skill 4.11.0, engine 0.1.30 (`scripts/VERSION`). The engine is a self-contained binary that
  the launcher downloads ONCE per machine from the upstream GitHub release and verifies against
  `scripts/engine-checksums.txt` (sha256) before its first run; an unverifiable download is refused.
  Cache: `~/.impeccable/bin/<version>/`. `scripts/bin/` is never committed.
- **Copied from** the owner's EUNMiS project on 2026-12-01 (owner: "permanently add impeccable to the
  PstrykWeb engine to combat AI slop").

## Local changes (re-apply after an upgrade)

1. `SKILL.md` frontmatter: `disable-model-invocation: true`. The skill's own flows (init, shape, new-work,
   comps, build-phase, live, the review rounds) wait on a person and replace the visual world; a headless
   build has no person, and the design is owned by `gen-design` / `design.md`. Build agents use impeccable
   ONLY through the pieces below, as the generated site's `CLAUDE.md` says. An operator can still type
   `/impeccable` in a factory session.
2. `.gitattributes` (repo root) pins `scripts/impeccable` to LF and `scripts/impeccable.cmd` to CRLF.

## How the factory uses it

- **Generated sites:** the hook wiring in `.claude/templates/root/.claude/settings.json` (SessionStart
  warm-up + engine download, PostToolUse `Edit|Write|MultiEdit` per-edit detector, Stop deep pass), the
  project config `.claude/templates/root/.impeccable/config.json`, and the "Design detector" rules in
  `.claude/templates/root/CLAUDE.md` (read `reference/craft-floor.md` before UI work, triage every finding
  per `reference/hooks.md`, `detect` a page URL before calling a section done). Skills reach the container
  through `~/.claude/skills/` (entrypoint `provision_config`), so the hook resolves the launcher from
  `$CLAUDE_CONFIG_DIR` first and is a silent no-op where the skill is absent (a client's own clone).
- **Factory sessions:** the same three hooks in this repo's `.claude/settings.json`, and the operator-only
  `pstrykweb-ui` skill, which makes our own apps (landing, app, viewer, e-mails) use the craft floor, the
  mode files and `detect` by reading this folder directly (the flag above stays on for the builds).

## Upgrading

Copy the new upstream skill folder over this one (keep this file), re-apply the local changes, run
`sh .claude/skills/impeccable/scripts/impeccable engine-probe` (downloads + verifies the new engine) and
`... detect <a built page URL>`, then note the version in the factory wiki
(`.claude/project-info/pipeline/quality-gates.md` → "Design detector").
