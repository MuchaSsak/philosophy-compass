# Re-scoring brief (question bank v2, 2026-12-05)

After the first research pass, eight questions changed: options were added, widened or reworded so that
every thinker can be described fairly. The final wording is in `src/data/questions.ts` (read the
`label` and `term` of each option there). Every philosopher must be re-scored on exactly these eight
questions, in this order:

`purpose`, `source`, `science`, `consciousness`, `moral-facts`, `authority`, `punishment`, `wellbeing`

What changed (read with questions.ts):
- `purpose`: new option `evolved` (evolution shaped organs for functions, with no goal or designer).
  `none` is now the strict view (no purposes at all, only causes).
- `source`: `insight` now covers meditation, mystical insight AND revelation / scripture (e.g. Augustine,
  al-Ghazali, Kierkegaard, Shankara on the Vedas). Thinkers who ground knowledge of the highest things in
  revelation but ordinary knowledge in the senses or reason get a split (e.g. experience=0.75, insight=0.5).
- `science`: `partial` is now "up to a point: it shows how the world behaves, not what it ultimately is"
  (structural realism, Kant's appearances, the view that science cannot reach the deepest reality). It no
  longer means "some truths lie beyond science" in general.
- `consciousness`: `soul` now covers any non-physical mind (substance dualism, property dualism such as
  Chalmers, a non-physical mental stream as in Buddhism); `everywhere` now covers panpsychism AND neutral
  monism / dual-aspect views (Spinoza, James, Russell); new `form` = hylomorphism (the soul is the life and
  form of the body: Aristotle, Aquinas; possibly others who follow them).
- `moral-facts`: `invented` now covers both error theory ("there are no moral facts") and existentialist
  creation of values ("we create values by our choices": Sartre, Beauvoir, Nietzsche's revaluation).
- `authority`: `none` is now "no state truly has that right; states rest on force and serve the powerful"
  (philosophical anarchism AND the Marxist critique of the state). `results` = order and better lives.
- `punishment`: `reform` now includes restorative justice (repairing harm to victims and community);
  `example` now = "punishment is a last resort: fix the causes of crime and lead by example" (Confucius,
  Laozi, and social-causes views such as Marx).
- `wellbeing`: new option `god` = "knowing and loving God" (beatitude: Augustine, Aquinas, Avicenna,
  al-Ghazali, Pascal, Kierkegaard, perhaps Leibniz, Spinoza's intellectual love of God). `peace` is now
  "inner calm that nothing outside can take away" (Stoic, Epicurean, Pyrrhonian, Buddhist).

## Scale (unchanged)

`1` clearly and centrally held; `0.75` held with qualifications or strongly implied by the system; `0.5`
genuinely split between two options; `0.25` some sympathy; unlisted options = 0. A line may give two or
three options. `null` = no recorded or fairly inferable view: anachronism is not a reason to guess. Keep a
first-pass judgement when the option it used did not change in meaning; change it when a new or widened
option now fits better. Never invent a quotation; quote only words you have read in the source.

## Output

One file per agent, `2026-12-05-stances-rescore-<group>.md` in this folder, nothing else edited:

```
# Re-score: <group>

## <id>: <Name>
- q:purpose | evolved=0.75, none=0.25 | medium | basis with source (work, section; URL if fetched)
- q:source | ...
- q:science | ...
- q:consciousness | ...
- q:moral-facts | ...
- q:authority | ...
- q:punishment | ...
- q:wellbeing | ...
```

Exactly these eight lines per philosopher, in this order, with the same line grammar as the first pass
(`- q:<qid> | <opt>=<score>[, ...] | <high|medium|low> | <basis>` or `- q:<qid> | null | - | <reason>`).
Option ids must exist in questions.ts. End the file with a short "Changes" list: every line whose top
option changed from the first pass, one line each, with the reason.
