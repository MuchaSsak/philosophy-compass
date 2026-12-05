---
name: Philosophy Compass
description: Philosophy as a shelf of colour-banded paperbacks.
colors:
  blue: "#3f6d9a"
  series-reality: "#4b6275"
  series-knowledge: "#376f6a"
  series-mind: "#5d5a8a"
  series-freedom: "#3f6d9a"
  series-ethics: "#8a4a3c"
  series-god: "#7a6040"
  series-society: "#3e5e44"
  series-meaning: "#6f6a45"
  series-beauty: "#8a5a6c"
  kraft: "#e7ddcd"
  kraft-2: "#dbcfbb"
  paper: "#f7f3eb"
  ink: "#1a2531"
  muted: "#505a66"
  line: "#cfc2ad"
  on-band: "#f7f3eb"
  kraft-night: "#161b21"
  kraft-2-night: "#1e252d"
  paper-night: "#222a33"
  ink-night: "#ece6dc"
  muted-night: "#a4adb7"
  line-night: "#33404c"
  blue-night: "#8db2d8"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 1.4rem + 3.6vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 75"
  headline:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(1.6rem, 1.2rem + 1.4vw, 2.2rem)"
    fontWeight: 800
    lineHeight: 1
    fontVariation: "'wdth' 75"
  cover-title:
    fontFamily: "Literata Variable, Literata, ui-serif, Georgia, serif"
    fontSize: "clamp(1.85rem, 1.2rem + 2.4vw, 3.2rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Literata Variable, Literata, ui-serif, Georgia, serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Literata Variable, Literata, ui-serif, Georgia, serif"
    fontSize: "17.5px"
    fontWeight: 400
    lineHeight: 1.68
  label:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 400
  button:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 650
    letterSpacing: "0.005em"
  caps:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 80"
  spine-name:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "18.5px"
    fontWeight: 700
    fontVariation: "'wdth' 88"
rounded:
  hairline: "1px"
  sm: "2px"
  pill: "99px"
spacing:
  chip-gap: "6px"
  slip-gap: "10px"
  grid-gap: "14px"
  gutter-phone: "16px"
  gutter: "24px"
  column-gap: "44px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.35rem"
    height: "3rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.35rem"
    height: "3rem"
  button-on-ink:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.35rem"
    height: "3rem"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    size: "40px"
  icon-button-hover:
    backgroundColor: "{colors.kraft-2}"
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.ink}"
  cover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  cover-band:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.on-band}"
    typography: "{typography.caps}"
    padding: "14px 22px"
  cover-foot:
    backgroundColor: "{colors.blue}"
    height: "14px"
  answer-slip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "15px 52px 15px 18px"
  answer-slip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  not-sure-slip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "13px"
  shelf-spine:
    backgroundColor: "{colors.series-reality}"
    rounded: "{rounded.hairline}"
    height: "32px"
  shelf-spine-here:
    backgroundColor: "{colors.series-reality}"
    height: "54px"
  pile-book:
    backgroundColor: "{colors.series-knowledge}"
    textColor: "{colors.on-band}"
    typography: "{typography.spine-name}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "52px"
  pile-book-phone:
    backgroundColor: "{colors.series-knowledge}"
    rounded: "{rounded.sm}"
    height: "12px"
  book-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  book-card-band:
    backgroundColor: "{colors.series-knowledge}"
    textColor: "{colors.on-band}"
    typography: "{typography.caps}"
    padding: "7px 14px"
  chip:
    backgroundColor: "{colors.kraft-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  chip-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "0.1rem 0.55rem"
  menu:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "5px"
    width: "172px"
  tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  cta-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "28px"
---

# Design System: Philosophy Compass

## Overview

**Creative North Star: "The Paperback Shelf"**

Philosophy as a shelf of colour-banded paperbacks. Each of the nine branches is a series with its own bookcloth colour, each question is a cover, and the result is the pile of books you would take home. Kraft-brown ground, warm paper covers, blue-black ink: a blue tint over a subtle brown.

The system is flat and quiet, and type carries the hierarchy. Literata speaks (questions, names, reading); Archivo condensed caps label (bands, spines, page titles). Colour appears only as bookcloth, and quantity is drawn as book length.

Dark mode is a slate night shelf: ground and paper go dark, the cloth stays the same. It follows the system setting, with a toggle in the header. Rejected: the neutral quiz card with one accent and a thin progress bar, and personality-test confetti.

**Key Characteristics:**
- Kraft ground, paper covers, blue-black ink.
- Nine series colours, used only as bookcloth.
- 2px corners everywhere; one soft shadow, under covers.
- Literata for what is read, Archivo condensed caps for what is printed on cloth.
- Progress is a shelf of 32 spines; the result is a pile whose book length is the agreement.
- Light and dark, English and Polish, checked at 320 and 1440 px.

## Colors

Warm kraft and paper neutrals, a blue-black ink, and nine muted bookcloth colours that all carry light text.

### Primary
- **Series Blue** (#3f6d9a): the house cloth. Bands on covers that belong to no single series (home, 404), the first book of the brand mark, focus rings and the text-selection tint. It is also the Freedom series.

### Secondary
The nine series. Each quiz branch owns one cloth and marks everything that belongs to it.
- **Reality Slate** (#4b6275)
- **Knowledge Teal** (#376f6a)
- **Mind Violet** (#5d5a8a)
- **Freedom Blue** (#3f6d9a), the same cloth as Series Blue.
- **Ethics Brick** (#8a4a3c)
- **God Umber** (#7a6040)
- **Society Green** (#3e5e44)
- **Meaning Olive** (#6f6a45)
- **Beauty Mauve** (#8a5a6c)

Thinkers wear their era's cloth from the same set: ancient umber, medieval brick, early modern teal, 19th century violet, 20th-21st century blue.

### Neutral
- **Kraft** (#e7ddcd): page ground, header and footer; the shelf the covers stand on.
- **Deep Kraft** (#dbcfbb): pressed and hover fields: chips, icon-button hover, definition panels, history rows, survey bar tracks.
- **Cover Paper** (#f7f3eb): anything you hold: covers, answer slips, book cards, series boxes, the results sheet, menus.
- **Blue-Black Ink** (#1a2531): all text, the shelf board, primary buttons, selected answers, the CTA band, tooltips.
- **Muted Ink** (#505a66): hints, meta lines, field labels, inactive nav.
- **Kraft Line** (#cfc2ad): 1px dividers, ghost borders, the compass frame and axes.
- **Band White** (#f7f3eb): text on every series colour, in both themes.

Night shelf (dark theme): **Night Kraft** (#161b21), **Night Deep Kraft** (#1e252d), **Slate Paper** (#222a33), **Bone Ink** (#ece6dc), **Night Muted** (#a4adb7), **Night Line** (#33404c) and **Moonlit Blue** (#8db2d8, focus and selection only). Series colours do not change.

### Named Rules
**The Bookcloth Rule.** Series colour appears only as cloth: cover bands, spines, flat books, swatches, chip dots and the answer letter key. Never as a large field, a gradient or body text.

**The Band White Rule.** Text on a band is always Band White, so a band's fill is always a series colour or Series Blue, never a night token. Things outside the nine series (thought experiments) take an ink band with paper text instead.

**The Ink Selection Rule.** Chosen means inverted: a selected answer, Not sure, a hovered chip or letter tile turns ink with paper text. No accent colour marks selection.

## Typography

**Display Font:** Archivo Variable, width axis (with ui-sans-serif, system-ui, Segoe UI)
**Body Font:** Literata Variable, optical-size axis (with ui-serif, Georgia)
**Label/Mono Font:** Archivo Variable

**Character:** A bookish text serif with optical sizes for everything that is read, against a condensed grotesque in caps for everything printed on cloth.

### Hierarchy
- **Display** (Archivo 800, width 75%, uppercase): page titles and results headings ("Explore", "Your shelf").
- **Headline** (Archivo 800, width 75%, uppercase): section heads on reference pages.
- **Cover title** (Literata 500): the question on a cover, a thinker's name on a cover. The home question runs larger with optical size 72.
- **Title** (Literata 600): book card names, answer titles, glossary terms, explore links.
- **Body** (Literata 400): reading text, max 68ch. Ledes run at 18px/1.6, notes at 15.5px.
- **Label** (Archivo 400, 600-650 when active or actionable): nav, meta lines, legends, text buttons, breadcrumbs, footer.
- **Button** (Archivo 650): filled and ghost buttons.
- **Caps** (Archivo 700, width 80%, uppercase): band text (12-14px), field labels (For, Against, Who), table headers.
- **Spine name** (Archivo 700, width 88%): names printed on pile books and closest-thinker books.

Numbers that compare (percentages, counts, progress) use tabular figures. Headings balance and long Polish words hyphenate.

### Named Rules
**The Two Hands Rule.** Literata speaks, Archivo labels. Questions, answers, names and prose are serif; bands, spines, buttons, nav and UI figures are Archivo.

**The Cloth Caps Rule.** Uppercase is only ever Archivo condensed (width 75-88%). Never set Literata in caps.

## Layout

One centred column, max 1200px, with 24px gutters (16px under 640px). The header bar is 62px; its nav folds into a menu under 1080px.

The recurring composition is cover left, content right: question cover beside the answer slips, home cover beside the shelf, result book beside the pile, thinker cover beside the summary. Columns sit 44-56px apart and stack under 900px (860px on reference pages), cover first.

Collections are grids of paper boxes 14px apart: three columns, two under 1000px, one on phones. Reading text holds 62-72ch. Page heads sit 44px over 30px, sections 26px, results blocks 64px.

On phones under 480px the quiz tightens so every answer and Not sure fit in the first screen (390 x 844). Visual checks run at 320 and 1440 px, in both themes.

## Elevation & Depth

Flat by default. Fields are flat colour; depth comes from a few soft, warm-brown shadows and the 3px ink shelf board under the spines.

### Shadow Vocabulary
- **Rest** (`box-shadow: 0 1px 1px rgb(40 30 15 / .12)`): book cards, series boxes, answer panels, school cards. Contact, not lift.
- **Cover** (`box-shadow: 0 1px 1px rgb(40 30 15 / .12), 0 22px 40px -24px rgb(40 30 15 / .5)`): covers, and cards on hover. Dark: `0 1px 1px rgb(0 0 0 / .4), 0 22px 40px -24px rgb(0 0 0 / .8)`.
- **Pop** (`box-shadow: 0 14px 30px -16px rgb(40 30 15 / .45)`): menus and glossary tooltips. Dark: `0 14px 30px -16px rgb(0 0 0 / .7)`.
- **Pulled ring** (`box-shadow: 0 0 0 2px var(--kraft), 0 0 0 3px var(--ink)`): the current spine; the selected pile book uses a paper gap and a 4px ink ring.

### Named Rules
**The One Lift Rule.** Only covers float. Cards rest on a hairline and earn the Cover shadow on hover with a 2px rise; besides them only menus and tooltips cast a shadow.

## Shapes

Square-cut paper. Every rectangle has 2px corners: covers, buttons, slips, chips, menus, tooltips. Spine and swatch tops are 1px. The only round forms are the "leaning" tag pill, chip dots and compass marks. Covers clip their content so bands sit flush.

Lines are horizontal: 1px Kraft Line between list rows, a 3px ink board under the spine shelf and glossary letters, a 2px ink underline on the current nav link. A dashed border marks only Not sure, going solid on hover.

## Components

### Buttons
Plain and tactile.
- **Shape:** 2px corners, 3rem tall.
- **Primary:** ink fill, paper text, Archivo 650. Hover drops to 90% opacity; press moves it down 1px.
- **Hover / Focus:** every focusable element gets a 2px Series Blue outline, 3px offset.
- **Ghost:** transparent with a 1px Kraft Line border and ink text; hover turns the border ink. Inside the CTA band the filled button inverts to paper with ink text.
- **Text buttons** (Previous, What this asks, Start over, Show all): muted Archivo; the underline appears on hover.
- **Icon buttons:** 40px square, muted, Deep Kraft on hover. Icons are authored inline SVG, 16-20px, 2px stroke, round caps, currentColor.

### Chips
- **Style:** Deep Kraft field, ink Archivo 600 at 13.5px, 2px corners. A thinker chip leads with an 8px dot in their era colour.
- **State:** hover inverts to ink with paper text. The "leaning" tag is the one outline pill, muted.

### Cards / Containers
- **Corner Style:** 2px.
- **Cover:** paper with the Cover shadow. A caps band on top (series name left, number right), the Literata title in a roomy middle, a 14px band at the foot (8px on phones). The band cross-fades in 0.5s when the series changes.
- **Book card:** paper on the Rest shadow, a 7px caps band in the series or era colour, a Literata name and one muted line. Hover rises 2px into the Cover shadow.
- **Series box:** a band heading over a list split by 1px lines: muted question, bold answer, a muted figure line.
- **CTA band:** ink field, paper text, the button at the end.
- **Internal Padding:** 14-30px in cards, 30-48px in cover middles.

### Answer Slips
The quiz's inputs: paper slips stacked 10px apart (7px on phones).
- **Style:** paper, 1px Kraft Line border, 2px corners. A series-coloured letter key (A-H) on the left, the answer in Literata 600, the technical term below in muted Archivo. An SVG info button opens a Deep Kraft definition panel.
- **Hover:** the border goes ink and the slip nudges 3px right.
- **Selected:** inverts to ink; a 260ms pause shows the choice before the next cover.
- **Not sure:** a full-width dashed slip in Archivo 600; selected, it inverts too.
- **Dark:** the letter key mixes 45% series colour into ink.

### Navigation
- **Header:** a 62px bar on kraft with a bottom hairline. The wordmark is a three-book SVG mark plus Archivo 750 caps at width 85%; under 400px it wraps to two lines.
- **Links:** Archivo 14.5px, muted; hover ink; current page ink 650 with a 2px ink underline.
- **Tools:** language menu with inline SVG flags (22 x 15, 2px corners, hairline ring), a moon/sun SVG theme toggle, and a burger menu under 1080px. Menus are paper popovers with a 1px line border and the Pop shadow; Escape and an outside click close them.
- **Breadcrumbs and footer:** Archivo, muted, "/" between crumbs.

### Spine Shelf
The quiz progress: 32 spines, one per question, coloured by series, standing on a 3px ink board. Unanswered spines are short and faded (26%, 42% in dark), answered ones taller and near solid, skipped ones in between, and the current spine is pulled out full height with the pulled ring. Height and opacity move in 0.35s on cubic-bezier(.16, 1, .3, 1). The home page shows the same shelf at rest, uneven heights, above the series legend.

### Results Pile
Thinkers as books lying flat, top match first. Book length is the agreement relative to the top match; rank and name are printed on the cloth, dates at the far end, the percentage in Literata beside the book. The pile slides out once (0.9s). A selected book takes the pulled ring and fills the result book beside the pile.
- **Phones (under 640px):** the name reads above a thin 12px book whose length is still the agreement; dates hide; the selected row gets Deep Kraft.
- **Result book:** a kraft-framed cover with the era band, a large Literata percentage, the name, and a cloth link band to the profile.
- The same flat books show closest thinkers on profiles; survey figures use a 12px bar on a Deep Kraft track.

### Compass
A square paper map with a Kraft Line frame and dashed axes. Other thinkers are small muted dots; the top five are numbered paper rings with an ink stroke, named in a legend beside the map; You is the one solid ink dot and the only text label, with a leader line when it has to move.

### Glossary Tooltip
Terms carry a dotted underline. On hover or focus an ink card with paper Literata text (max 320px, Pop shadow) shows the one-line definition. Off on touch screens.

## Do's and Don'ts

### Do:
- **Do** stand paper on kraft: the page is the shelf; anything you hold (cover, slip, card, sheet, menu) is paper.
- **Do** give everything in a branch its series colour, and every thinker their era colour from the same nine.
- **Do** keep Band White text on series bands in both themes.
- **Do** draw quantity as book length, with the figure beside it in tabular numerals.
- **Do** carry the series name in the cover's band; the band is part of the cover, not a label on the page.
- **Do** use 2px corners on every rectangle.
- **Do** draw every icon and flag as authored inline SVG.
- **Do** set the thinker's name above a thin book on phones; the book length is the agreement.
- **Do** number the top five on the compass with rings and name them in the legend.
- **Do** check every screen at 320 and 1440 px, light and dark, English and Polish.

### Don't:
- **Don't** use the em dash character anywhere; use "-".
- **Don't** use glyph or emoji icons (arrows, ticks, stars, emoji flags).
- **Don't** put a small caps kicker or eyebrow label above a heading or title on the open page.
- **Don't** use side-stripe borders: no coloured border down one side of a card, quote or callout. Colour goes in a band across the top.
- **Don't** fill a band with a night token; in dark the cloth keeps its colour.
- **Don't** add a second accent, a gradient or a large field of series colour.
- **Don't** add shadows outside the Rest, Cover, Pop and pulled-ring set, or round a rectangle past 2px.
- **Don't** build the neutral quiz card with one accent and a thin progress bar, or celebrate with confetti.
