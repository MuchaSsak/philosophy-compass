# Working agreement: how every session works here

> Read once per session: the SessionStart hook points here at startup and after every compaction.
> This page owns HOW we work; WHAT the project is lives in the routed pages. Personal rules:
> `CLAUDE.local.md`. The latest explicit instruction beats both.

## 1. Start
1. Read the pages the prompt hook lists and the routing-table rows the task touches, then the code.
   The code wins over a page (then fix the page).
2. Apply `lessons.md` (the session card carries its Rules). Unfinished work (uncommitted files):
   read `git log -3` bodies and `git status` before touching it.
3. Dated decisions in pages are settled; a new instruction that contradicts one updates that page.

## 2. Quality bar
- Do the whole ask, including messages that arrive mid-task (fold them in, say so in one line).
- Done means `conventions.md` Definition of done: check + validate + build; UI at 320 and 1440 px,
  light and dark, reduced motion.
- Edge cases are part of the feature: empty states, long Polish words, all "Not sure", storage blocked,
  320 px with no horizontal overflow, keyboard and screen reader.
- Accuracy before polish: a source behind every stance, quote, title and number shown to users.
- A new look or a big visual change is shown as comps for the owner to pick before it is built; every
  version is kept (`comps/HISTORY.md`).
- Ask only when blocked on a decision that is genuinely the owner's; otherwise take the default and say so.

## 3. Long tasks and compaction
- Compaction is not a stop: keep working on the current task.
- After a compaction: re-read a file before editing it, check `git status` / `git diff`, re-run the last
  failing check.
- Long commands (preview server) run in the background.

## 4. Pausing and resuming
- Only the user pauses. At a pause and at a finished task: commit, then two lines: where you stopped,
  what comes next.
- "continue" / "go" resumes from that next step without asking again.

## 5. Finishing a task
1. Verify at the scale of the change and read the real output.
2. Docs in the same change: the page that describes the behaviour + a `log.md` line.
3. Lessons (§ 7).
4. Commit with `.claude/skills/commit` (local only, never push, never skip hooks).
5. Report (§ 6).

## 6. The report
- Short. Order: what changed (as the user sees it) → decisions made for them, with the reason → what was
  NOT verified → what they must do (push, Vercel) → what still blocks release.
- Numbers from real output ("validate 47/47"), never "should work".

## 7. The lessons loop
- Write a lesson when the user corrected you, a tool failed and you found what works, or a check caught a
  mistake you would make again.
- Where: a product fact → its routed page; how to work here → `lessons.md` `## Rules`.
- One imperative line + date. Cap 60: merge duplicates, delete what stopped being true.

## 8. The machinery
| Piece | Does |
| --- | --- |
| `CLAUDE.md` | routing table + invariants + this page's pointer; loaded every session |
| `CLAUDE.local.md` | personal rules, gitignored |
| `.claude/hooks/session-start.mjs` (SessionStart) | this page's pointer, the lessons, the in-flight git state |
| `.claude/hooks/wiki-context.mjs` (UserPromptSubmit) | the ≤ 5 routed pages for each prompt |
| `.claude/hooks/wiki-check.mjs` (Stop + by hand) | code changed without the wiki: blocks the stop once; lints the wiki |
