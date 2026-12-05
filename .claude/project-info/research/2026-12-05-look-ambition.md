# Look ambition: references, fonts, directions (research, 2026-12-05)

Brief from the owner: "a blue tint over a subtle brown"; best-in-class fonts; no sloppy or AI-slop UI. Must feel
related to the sister site Denomination Compass but clearly its own.

Sister site as measured live (denoms.muszarski.com/en, computed styles): ground `#F5EFE4` (warm parchment), ink
`#1F1B16`, gold accent `#A8812F` (small caps labels, 11.5 px, tracked +1.6 px), Fraunces Variable headings (500,
37 px), Inter Variable UI, centred single-column quiz card with lettered options, dashed "Not sure", "Add a note".
Screenshot: `inspirations/img/24-denoms-sister.png`.

So "related" = same skeleton (centred quiz column, lettered answers, info buttons, small-caps eyebrow, dark-mode
toggle, EN/PL switch) and the same honesty; "its own" = cooler ground, blue instead of gold, a different serif voice,
and a different signature object (the compass/map, not the star).

Method: Playwright screenshots at 1440×900 into `inspirations/img/` (never shipped), plus computed `font-family`,
sizes and colours read from the live DOM. Values in the table are measured, not guessed. "Seen" = I looked at the
screenshot; "styles" = judged from computed styles and prior knowledge only.

## 1. References (25)

| # | Reference | Steal (pattern) | Skip | Cost / risk |
|---|---|---|---|---|
| 01 | **Aeon** https://aeon.co (seen) | Monospace uppercase nav with slashes ("MENU / ⌕", "DONATE / NEWSLETTER") against a big serif headline; full-bleed grainy monochrome image under a centred title; sister brands shown as small wordmarks. | Pop-up social row; maroon wordmark. | Low. Custom fonts are theirs; pattern only. |
| 02 | **Psyche** https://psyche.co (seen) | Warm off-white ground `#F4F1EA` with warm grey text `#443D3D` instead of black (softer, scholarly); mono red category eyebrow; 56 px light serif headline + 19/28 sans dek. The closest "calm reading" tone. | Sign-in UI; image-led grid (we have little imagery). | Low. |
| 03 | **The Marginalian** https://www.themarginalian.org (seen) | Underlined coloured links in body (`#C33737`), quote-led openings, public statement "free, ad-free, AI-free, fully human" in the sidebar (a trust line we can echo in our own words). | Yellow highlight bars, light Fira headlines, 13 px sidebar text, dotted background. | Low. |
| 04 | **Philosophy Now** https://philosophynow.org (seen) | Their "Most read" numbered list; issue-as-theme. | Red header + yellow promo box + system fonts: the look of 2005. A floor, not a model. | n/a |
| 05 | **Stanford Encyclopedia of Philosophy** https://plato.stanford.edu (seen) | Authority cues: "First published … substantive revision …" dateline; "Entry contents / Bibliography / Author and citation info" sidebar; stable URLs. | Body in browser-default Times at 16.5/24.75 with ~90-character lines, red gradient page background, Font Awesome icons, Source Sans light headings. This is the floor to beat on readability. | n/a |
| 06 | **The Pudding** https://pudding.cool (seen) | Numbered issues "#229" in pills + mono dates; bold flat colour blocks framing a chart; "explains ideas with visual essays" positioning. Their essays show one chart at a time with prose stepping through it (scrollytelling). | Sticker/hand-drawn nav, Gooper display face, loud reds: too playful for us. | Scrollytelling is costly to build; one well-made results explainer is enough. |
| 07 | **Our World in Data** https://ourworldindata.org (seen) | Data credibility kit: every chart with source line, licence, and "Chart / Table / Sources" tabs; stats pills ("14,397 charts", "All free: open access and openly licensed"); popular-topic chips. Our agreement % per branch should carry the same footer. | Playfair Display + Lato (overused), navy+red+yellow institutional palette, cookie banner. | Low; the pattern is cheap. |
| 08 | **Are.na** https://www.are.na (styles) | Radical quiet: one custom grotesk, black on white, no decoration, content as blocks and connections. Good discipline for hub pages (philosophers, terms as plain linked blocks). | Too austere for a reading site's articles. | Low. |
| 09 | **Readwise Reader** https://readwise.io/read (styles) | Charter for headings + Inter for UI; reader-side controls for font size / line height / theme. A small "Aa" control on long explainer pages is cheap and respected. | Black marketing page, salmon links. | Low. |
| 10 | **Linear Method** https://linear.app/method (seen) | 128 px Tiempos serif headline over near-black, grey dek, and hairline line-art (two overlapping circles, hatched intersection) as the only illustration. Hairline geometry is exactly how a philosophy compass/Venn of positions could be drawn. | Dark-by-default; SaaS chrome. | Low; SVG hairlines are cheap. |
| 11 | **Stripe Press** https://press.stripe.com (seen) | Paper ground `#E8E7E0` (a grey-warm paper that is already "blue over brown"), ink `#191715`; bracketed mono labels "[ NEW & FEATURED RELEASES ]", "OPEN BOOK [+]"; scrolling ticker of italic serif titles; a 19th-century landscape painting as atmosphere. | 3D WebGL book, commercial fonts (Cardinal Fruit, Ivar, Suisse). | Look is expensive to match in motion; the palette and mono-label grammar cost nothing. |
| 12 | **Works in Progress** https://worksinprogress.co (seen) | GT America Mono for all UI + a sturdy serif for titles; bordered tab nav; plain-spoken microcopy (their cookie banner says banners are "ugly, annoying"). Honest, slightly dry voice suits us. | Commissioned colour illustrations (costly); pink-white ground. | Illustration cost if imitated. |
| 13 | **Kinfolk** https://www.kinfolk.com (styles) | Custom serif at 50/52 with −0.5 px tracking and 25 px sans dek: generous scale contrast and air. | Lifestyle imagery; fashion-magazine emptiness on content pages. | Low. |
| 14 | **Rijksmuseum** https://www.rijksmuseum.nl/en (seen) | A masterpiece as the hero, slate ground `#40474F`; giant tracked wordmark. More useful: their collection is CC0 and downloadable in high resolution, a legal source of period imagery (Dutch golden age: Spinoza's world). | Heavy hero, ticket CTA, cookie modal. | CC0 images: free; check each object's rights flag. |
| 15 | **Bodleian Libraries** https://www.bodleian.ox.ac.uk (styles) | Mostly a negative example (Arial, generic institutional). Useful as a source: Digital Bodleian manuscripts for medieval/Islamic philosophy imagery (check licence per item). | The site design. | Licence varies per item. |
| 16 | **The Public Domain Review** https://publicdomainreview.org (seen) | Caption culture: every image credited with source and date; engraved spot illustrations; navy `#1D2731` text instead of black; Alegreya serif. The tone of curated, sourced imagery is right for philosopher portraits. | Three banners + newsletter + cookie box at once; Open Sans bold UI. | Low. |
| 17 | **Noema** https://www.noemamag.com (seen) | Split hero: big high-contrast display serif left, generative white-on-black constellation drawing right. A constellation/compass of thinkers drawn as points and hairlines is our natural signature image. | Promo banners, black slabs. | Generative art needs restraint or it reads as AI art. |
| 18 | **Asterisk** https://asteriskmag.com (seen) | One public-domain botanical plate beside one bold flat panel of colour with the issue text; Noe Text + Atlas Grotesk; ground `#FAF8F0`. "One plate + one flat field" is a cheap, strong layout for school/branch pages. | The pink. | Low. |
| 19 | **Wellcome Collection** https://wellcomecollection.org (seen) | Accessible museum design system (open source on GitHub), content-type tags ("Exhibition"), Inter + a custom display face, ground `#FAFBF7`, deep teal panel. Read their repo for focus states, tags, caption components. | Grey overlay of cookie modal; museum nav. | Low. |
| 20 | **neal.fun** https://neal.fun (styles) | Interaction first, explanation never in the way (their trolley-problem toy shows up in autocomplete as "trolley problem neal fun"). Our thought-experiment pages should open with the choice, then explain. | Plain Roboto UI. | Low. |
| 21 | **The Paris Review** https://www.theparisreview.org (styles) | Archive organised by person (the "Writers at Work" interviews); classic serif (Klim's Heldane) with Founders Grotesk; red accent used sparingly. A model for philosopher profile index pages. | Red, ads for subscriptions. | Commercial fonts. |
| 22 | **Cabinet** https://www.cabinetmagazine.org (styles) | Confidence of one odd field colour (grey `#D1D1D1`) and a pale-yellow note colour; idiosyncratic but coherent. Reminder that one unusual neutral can carry a brand. | Low contrast on grey. | Low. |
| 23 | **The Point** https://thepointmag.com (styles) | Positioning line "A magazine of the examined life": direct, philosophy-native. | Cormorant Garamond for body (thin at 18 px), widely spaced geometric caps (Glacial Indifference): a stock "elegant" cliché. | n/a |
| 24 | **Nicky Case, The Evolution of Trust** https://ncase.me/trust (styles) | The explorable pattern: play a round, see the consequence, then the idea is named. Ideal for 3-5 thought experiments (Ship of Theseus, teleporter, experience machine). | Cartoon drawing style, handwritten font. | Medium: each interactive is a small build. |
| 25 | **Gwern.net** https://gwern.net (seen) | Link popovers (hover/tap previews of linked pages: exactly our glossary tooltips, done well), sidenotes, metadata line per page (dates, "certainty", "importance"), small-caps headings, auto light/dark. Fonts: Source Serif 4 + Source Sans 3 + IBM Plex Mono, all free. A "how settled is this?" tag (clear / interpretive / contested) per philosopher position would be our version of their certainty tag. | Ornament overload (drop caps, many icons, dotted boxes), dense chrome. | Popovers need care for touch and keyboard. |

Also reviewed as source channels but not inspected one by one: Awwwards, Godly, Land-book editorial picks (see Not
covered).

## 2. Cross-cutting patterns worth adopting
- **Ink, not black**: warm/blue-black text (`#16263A`-ish) on a tinted ground, as Psyche and PDR do.
- **Mono for metadata only** (labels, counts, sources, dates, brackets), serif for ideas, sans for controls. Aeon,
  Stripe Press, Works in Progress and Pudding all separate voices this way.
- **Source footers on every number** (OWID): "PhilPapers Survey 2020, 1,785 respondents, accept or lean towards".
- **Hairline geometry** for the compass and diagrams (Linear, Noema), never 3D or glow.
- **Sourced period imagery with captions** (PDR, Rijksmuseum CC0, Wellcome), not generated portraits.
- **Popovers and sidenotes** for terms (Gwern), first occurrence only.
- **Interaction first** on thought experiments (neal.fun, Nicky Case).
- **Polish typography done right**: „…” quotes, en dash with spaces for ranges in prose, non-breaking space after
  one-letter words (w, z, i, a, o, u) to avoid hanging conjunctions, `lang="pl"` for hyphenation (test per browser).

## 3. Anti-patterns (AI-slop and sloppy UI) to ban
Purple/blue gradients and gradient text; glassmorphism and glowing orbs; sparkle icons and emoji section headers;
the three-feature-cards-with-icons row; rounded-2xl cards with soft shadows on everything; bento hero grids;
"Unlock your inner philosopher" copy; generated philosopher portraits (also historically false); marble-bust-with-
neon clichés; confetti on results; fake "analysing your answers…" spinners; Space Grotesk/Playfair/Montserrat
defaults; Cormorant at body size; dark-only themes with grey-on-grey text; straight quotes, hyphens for dashes,
faux small caps, centred long paragraphs; machine-translated Polish.

## 4. Colour: what "blue tint over subtle brown" can mean, with numbers
Literal reading, computed: a subtle brown paper `#E9DFCF` under a 6 % layer of blue `#2C4A7A` gives the ground
`#DED6CA`; a stronger 10 % gives `#D6D0C6`; multiply blending pushes it to stone greys (`#C6C3BC`), too dull.
Contrast on `#DED6CA` (WCAG): ink `#16263A` 10.6:1, blue `#1F4E79` 6.0:1, umber `#6E5440` 4.85:1. The sister's gold
`#A8812F` would be 2.5:1 here (decorative use only), which is another reason to swap gold for blue.

Draft palettes per direction (all text pairs checked ≥ 4.5:1 on their ground):

| Direction | ground | surface | ink | blue | brown | rule |
|---|---|---|---|---|---|---|
| A Toned Cyanotype | `#E9E6DF` | `#F3F1EC` | `#16263A` (12.3) | `#1F4E79` (7.0) | `#6E5440` (5.6) | `#C8C0B2` |
| B Glaze | `#E4DED3` | `#EEEAE2` | `#1E2733` (11.3) | `#2C3F7C` (7.4) | `#6A5340` (5.4) | `#BFB4A3` |
| C Card Catalogue | `#E8E1D2` | `#F2EEE5` | `#1B2230` (12.2) | `#24489A` (6.5) | `#76604A` (4.6) | `#B7AA92` |
| D Atlas | `#EEEBE4` | `#F6F4EF` | `#1C2B40` (12.0) | `#36648F` (5.2) | `#775B42` (5.3) | `#CDBFA6` |
Dark mode candidates: ground `#0F1823`, text `#E7E2D8` (13.8:1), blue `#9CB8D8` (8.7:1), brown `#C2A98A` (7.9:1).

## 5. Font pairings (free for commercial use; all verified OFL 1.1 in google/fonts METADATA)
Glyph coverage was checked by downloading each regular font from the Google Fonts API and reading its `cmap`
(Fontsource serves the same files). Sets tested: **PL** ąćęłńóśźż + caps; **IAST** (Sanskrit/Pali transliteration:
ā ī ū ṛ ṝ ḷ ṃ ḥ ṅ ñ ṭ ḍ ṇ ś ṣ, needed for the Buddha); **pinyin** tones (ǎ ǐ ǒ ǔ ǚ, for Kǒng Fūzǐ, rén, lǐ);
**ʿ ʾ** (Arabic transliteration: Ibn Sīnā, al-Fārābī); **Greek** basic and **polytonic** (ἀρετή, εὐδαιμονία).
Every candidate passes Polish. The differentiator for this site is the non-Western names.

| # | Pairing | Axes | Coverage beyond PL | Why | Risk |
|---|---|---|---|---|---|
| 1 ★ | **Literata** (serif) + **Source Sans 3** (UI) + IBM Plex Mono (labels) | Literata opsz 7-72, wght 200-900, ital; Source Sans 3 wght 200-900, ital | Literata: IAST, pinyin, ʿʾ, Greek, polytonic all OK. Source Sans 3: all OK. Plex Mono: no IAST (labels only). | TypeTogether's reading face (built for Google Play Books), real optical sizes so one family does 48 px headlines and 18 px text; calm, contemporary-bookish; complete coverage for every thinker's name and term. | Literata's text cut is sturdy rather than elegant; Source Sans recalls SEP's headings, so keep it to UI. |
| 2 ★ | **Brygada 1918** (serif) + **IBM Plex Sans** (UI) | Brygada wght 400-700, ital; Plex Sans wdth 75-100, wght 100-700, ital | Brygada: pinyin, ʿʾ, Greek OK; IAST misses only ṝ; no polytonic. Plex Sans: pinyin, Greek OK; no IAST, no ʿʾ. | A Polish revival: made for the 2018 centenary of Polish independence from a 1954 National Type Foundry catalogue entry and matrices found at the Book Arts Museum in Łódź. A real story for a bilingual PL/EN site, superb Polish diacritics by design. Plex's engineered tone gives the "modern" half. | No optical sizes and a 400-700 range, so big headlines need careful tracking; ṝ and polytonic need a fallback (Gentium Book Plus). |
| 3 ★ | **Newsreader** (serif) + **Instrument Sans** (UI) | Newsreader opsz 6-72, wght 200-800, ital; Instrument Sans wdth 75-100, wght 400-700, ital | Both: PL only. No IAST, no pinyin tones, no ʿʾ, no Greek. | The most editorial and modern voice: Production Type's newsroom serif with optical sizes, plus a crisp grotesk with a width axis for compact labels. Closest to Aeon/Noema energy without commercial fonts. | Names like Kǒng Fūzǐ, anattā, Ibn Sīnā fall back to another font mid-word. Needs a fallback stack (Literata or Gentium Book Plus via `unicode-range`) or plain-ASCII display names. |
| 4 | **Source Serif 4** + **Source Sans 3** + Source Code Pro | Serif opsz 8-60, wght 200-900, ital | Serif: all OK except polytonic; Sans: all OK | Proven scholarly system (Gwern uses Serif 4 + Sans 3); one designer family, very reliable. | Looks like "Adobe default"; least distinctive; SEP association. |
| 5 | **Piazzolla** + **Hanken Grotesk** | Piazzolla opsz 8-30, wght 100-900, ital; Hanken wght 100-900, ital | Piazzolla: all OK except ṝ (incl. polytonic). Hanken: no IAST, no Greek. | Compact, lively book face by HT Fonts (the Alegreya team), designed for dense text; strong personality at small sizes. | Optical range stops at 30, so display sizes look heavy; distinctive enough to date. |
| 6 | **EB Garamond** + **Inter** | EB Garamond wght 400-800, ital; Inter opsz 14-32, wght 100-900, ital | Both: everything OK (EB Garamond incl. polytonic; Inter incl. IAST) | Classical gravitas; Inter is the sister site's UI face, so this is the "family resemblance" option. Best coverage of all. | "Philosophy = Garamond" cliché; small x-height needs 19-20 px body; Inter is everywhere. |
| 7 | **Spectral** + **Public Sans** | Spectral static (7 weights, ital); Public Sans wght 100-900 | Spectral: ʿʾ OK, no Greek, no pinyin tones; Public Sans: weak | Production Type's screen-first serif, airy and literary. | Static files, gaps in coverage; lower priority. |
| 8 | **Instrument Serif** (display only) + **Literata** (text) + **Instrument Sans** (UI) | Instrument Serif static 400 + ital | Instrument Serif: PL only | Condensed modern display serif gives a fashionable headline. | Heavily used on 2023-26 startup sites, i.e. the "AI landing page" look. Use only if the direction demands it. |
| fallback | **Gentium Book Plus** (SIL) | static, ital | everything incl. polytonic and IAST | Scholar's fallback for transliterations and Greek in any pairing. | Not for headlines. |

Not recommended as primary: **Fraunces** (the sister's face; also lacks IAST and pinyin tones), Playfair (OWID and
countless templates), Cormorant (thin at text sizes), Atkinson Hyperlegible Next (excellent legibility but no IAST,
pinyin tones or Greek; fine as an accessibility UI face if names are set in the serif).

Implementation notes: self-host via Fontsource variable packages; `font-optical-sizing: auto` for opsz families;
subset to latin + latin-ext (+ greek where used) and load the fallback only through `unicode-range`; preload one
text weight; `font-display: swap`; test Polish diacritics on headings for clipping of ą/ę ogoneks at tight
line-heights.

## Directions this suggests

### A. Toned Cyanotype (archival photograph)
- Idea: Prussian-blue prints toned with tea turn blue-brown; the whole site is "a cyanotype on toned paper".
- Colour: ground `#E9E6DF`, ink `#16263A`, Prussian blue `#1F4E79`, umber notes `#6E5440`. Dark mode = the negative
  (blue-black ground, paper-white text).
- Type: Literata + Source Sans 3 + Plex Mono (pairing 1).
- Signature: philosopher portraits (public-domain engravings, busts, paintings from Rijksmuseum/Wellcome/Commons)
  rendered as two-tone blue/brown duotones; results "develop" on screen with a slow 600 ms fade from paper to blue,
  like a print in the tray (respect `prefers-reduced-motion`).
- Layout: centred quiz column like the sister; explainers with a 66-character measure and sidenotes.
- Relation to sister: same skeleton, cooler paper, blue for gold.
- Risk: duotone becomes an Instagram filter if applied to everything; keep it to portraits and the compass.

### B. Glaze (ultramarine over umber underpainting)
- Idea: old masters laid a brown imprimatura and glazed translucent blue over it; the UI is literally blue glazes
  over a brown ground: translucent blue layers for selected answers, active states and the compass regions.
- Colour: ground `#E4DED3`, ink `#1E2733`, ultramarine `#2C3F7C`, umber `#6A5340`; states as 6-14 % blue overlays.
- Type: Piazzolla or EB Garamond + Hanken/Inter (pairings 5 or 6) for a more painterly, classical voice.
- Signature: the compass as overlapping translucent fields (each branch a glaze), where your dot sits where glazes
  overlap; subtle paper/canvas grain (one small tiled texture, under 20 KB).
- Risk: the most "beautiful" and the easiest to overdo; grain and transparency can hurt contrast and performance.

### C. Card Catalogue (library index, Swiss order)
- Idea: a library that files every idea. Library of Congress class B is philosophy, so each philosopher and term
  gets a catalogue number and a card (e.g. Kant filed under B2750-2799).
- Colour: manila ground `#E8E1D2`, blue-black ink `#1B2230`, library-stamp blue `#24489A`, card-rule umber
  `#76604A`.
- Type: Source Serif 4 or Newsreader + IBM Plex Sans + Plex Mono for call numbers (pairings 3/4).
- Signature: results as a stack of index cards (your top matches), each with a stamped blue agreement %; hubs as
  drawers (A-Z tabs); strict grid, rules, no images needed at all.
- Risk: twee if the metaphor is spelled out everywhere; keep it to numbering, cards and stamps. Cheapest to build
  (no imagery).

### D. Atlas (the compass as cartography)
- Idea: the 2D compass taken seriously as a map: blue water, brown relief, positions as places.
- Colour: paper `#EEEBE4`, ink `#1C2B40`, map blue `#36648F`, relief brown `#775B42`, contour `#CDBFA6`.
- Type: Brygada 1918 + IBM Plex Sans (pairing 2): map-style italic serif labels for philosophers, spaced small caps
  for "regions" (schools), mono for coordinates.
- Signature: the results map with contour lines around schools, a graticule, hand-placed labels, your position as a
  compass rose; the same map recurs small on every profile ("where Kant stands").
- Risk: label collisions with 47 thinkers need a real placement pass; map metaphors can drift into fantasy-map kitsch
  (no parchment edges, no sea monsters).

Not covered: Awwwards, Godly and Land-book were not browsed item by item (JS-heavy galleries; references above come
from known editorial leaders instead). Commercial-font sites were judged for pattern, not licensing their fonts.
Mobile layouts of references were not screenshotted (desktop 1440×900 only). Cookie banners obscure parts of a few
screenshots (Works in Progress, Asterisk, Wellcome, Rijksmuseum, PDR). Glyph coverage was checked on the regular
weight only; italics and other weights can differ. Image rights for specific portraits were not checked item by item.
Dark-mode palettes were checked for contrast only, not designed.
