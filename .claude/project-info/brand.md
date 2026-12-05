# Brand, voice and content rules

Who the readers are and how the product is positioned: root `PRODUCT.md` (owned there). This page owns
how we write.

## Identity
- Name: "Philosophy Compass" / PL "Kompas filozoficzny". Sister of "Denomination Compass" /
  "Kompas denominacji" [repo: src/locales/pl.po].
- Made by Mateusz Muszarski, contact hi@muszarski.com [repo: src/data/legal.ts].

## Voice
- Short. Less text is more (owner's standing rule from the sister site) [user].
- Accurate, neutral, professional: describe each thinker and school as their best interpreters would;
  never say who is right [user].
- Plain words for a curious 16-year-old. A technical term gets a tooltip (glossary `def`), often an
  everyday "Comparison" and a "Watch out" for a common mix-up [user].

## Hard rules
- No em dash (U+2014) anywhere shipped; use "-" (spaced) or rephrase. En dashes are normalised to "-"
  on import. `npm run validate` fails on U+2014 [user; repo: scripts/validate.ts].
- Polish UI strings are gender-neutral: no "-łeś/-łaś" forms; use impersonal or "Ty" phrasing
  ("Widzisz błąd?", "Wznowiono od miejsca, w którym przerwano.") [user, 2026-12-05].
- No invented facts, quotes or translations: a quote names its translator or says it is the original;
  a Polish book title is the published Polish title or stays in the original [research].
- No AI wording ("generated", "AI reading") and no AI features [user].

## Microcopy patterns
- "Not sure" is a real answer that leaves the question out of the result.
- Percent figures from PhilPapers always say what they count ("accept or lean towards").
- "leaning" tag marks inferred or disputed stances on profiles.
