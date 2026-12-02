# slides-design.md — BiangBiang deck design guide

> **What this is**: the design source of truth for the BiangBiang Milestone 3 deck (`m3-deck/`). It records the theme the deck *already has* (colors, fonts, decoration, layouts) so any AI agent or teammate keeps it, and it lists design **guidelines** for composing good slides inside that theme.
>
> **How to read it**: the tokens in the YAML block describe what `m3-deck/index.html` already does. Do not invent a new palette, font pair or motif. Everything outside the "Must-haves" section is a guideline: *prefer*, *aim for*, *default to*, and break it when the content is better served another way. When a guideline fights the existing deck, the deck wins.
>
> Adapted from the open-source `presentation-design-skill` spec (blisse-code), which was itself inspired by Google Labs' design.md.

---

## What this deck is for

A **graded classroom report** for Milestone 3 of the Innovation by Design course: about 10 minutes, presented live to the professor and classmates, then read again as a PDF when grading. That changes some usual pitch-deck advice:

- **Graders hunt for rubric items.** Each rubric section (Prototype, Validation, Sales & promo, Manufacturing, Unit economics, AI & ethics) should be easy to find from the headline. Pattern that works: `Section word: takeaway`, e.g. "Prototype decisions: colder, lighter, simpler". `M3-requirements-map.md` lists which slide covers which item.
- **Evidence beats persuasion.** Show sample sizes, sources (`.src` line), test numbers and what was *not* proven. Prefer honest "model, not yet measured" over a confident claim.
- **Density is allowed where the rubric asks for detail** (BOM, risk register, schedule), but put the full tables in the Annex and keep the main slide to the takeaway plus a short table.
- **Prefer unequal cards**, even for parallel rubric items: give the item that answers the main question (e.g. Technical, answering "can it really work?") the wider or `win` card and stack the rest smaller. Equal cards only when the items truly weigh the same (e.g. the Prototyping Canvas).
- **The audience also includes classmates**, so headlines should read as plain sentences, not jargon.
- **Close with next steps and the ask** (pre-order), then take questions.

---

## Must-haves (the only hard rules)

1. **Keep the theme.** Use the colors, fonts and decoration below. New colors only for genuinely new needs (e.g. a chart series), and pick them from the same cool blue family.
2. **Readable from the back of a classroom.** Body text no smaller than the deck's `.small` (~29px on the 1920×1080 canvas); captions/sources (`.src`, ~22px) only for sources and footnotes, never for content people must read.
3. **Contrast.** Text at least 4.5:1 on its background; large text (≥ ~48px bold, e.g. big numbers) at least 3:1. Values for our pairs are listed under the tokens.
4. **Works as a static PDF.** Every slide must make sense with all click-reveals shown (reveal.js `?print-pdf`). Animation can help, but nothing may depend on it.
5. **No `[TBC …]` left when presenting.** The orange placeholder box is a working tool, not a design element.

---

## Design tokens (filled from the current deck)

```yaml
meta:
  format: slides-design.md/1.0-biangbiang
  canvas: 1920x1080            # reveal.js width/height in index.html
  engine: reveal.js 5.1 + markdown plugin; content in m3-deck/slides.md
  theme-file: m3-deck/index.html   # CSS lives here; slides.md only picks layouts and blocks
  export: [html, pdf (?print-pdf)]

# ─── P1: COLOR FOUNDATION ───
colors:
  # Roughly 60/25/10 — a guide for balance, not a quota.
  dominant-surface: "#EAF4FF"   # --bg   ice-blue page background (~60%)
  secondary-surface: "#1B72CF"  # --blue band / panel / title block, table header, numbers (~25–30%)
  secondary-dark: "#155CA8"     # --blue-d  bold text, darker blue details
  card-surface: "#FFFFFF"       # --white   cards, stat tiles, tables, image backgrounds
  pale: "#CFE4FB"               # --pale    inactive dots, table rules, placeholder boxes, past timeline steps
  accent: "#8EE6DA"             # --mint    the highlight colour (~5–10%)
  accent-job: "emphasis"        # marker-pen highlight on key phrases (<mark>) + the rotated stamp badge
  text-primary: "#0F2440"       # --navy
  text-secondary: "#4A5F7A"     # --muted   captions, sources, inactive timeline text
  text-on-secondary: "#FFFFFF"  # white on blue
  text-on-accent: "#0F2440"     # navy on mint
  working-only: "#FFB020"       # --amber   ONLY for [TBC] placeholders; never in a finished slide
  temperature: "cool"           # ice / cold water / sport — matches the product promise

  contrast-checked:             # WCAG ratios, computed
    navy-on-bg: 14.0
    navy-on-mint: 10.8
    muted-on-bg: 5.9
    muted-on-white: 6.5
    white-on-blue: 4.8
    blue-dark-on-white: 6.7
    blue-on-bg: 4.3             # fine for big numbers/headings; for small text use navy or blue-dark

  guidelines:
    - Prefer flat surfaces. Our existing soft touches are part of the theme and stay:
      the mint marker highlight (hard-stop linear-gradient) and the soft radial glow behind 3D models.
    - Pure white is fine here (cards and text on blue); it is part of the look. Avoid pure black; use navy.
    - Aim for one accent idea per slide: mint marks the one or two phrases you want remembered.

# ─── P2: TYPOGRAPHY ───
typography:
  display:
    fontFamily: "Bricolage Grotesque"   # --hf, weights 600 / 800 (Google Fonts)
    fontWeight: 800
    letterSpacing: -0.02em               # already set on h1–h3: our "tight-tracking" move
    textTransform: none
    sizes-in-deck:                       # base font-size is 36px; em values from index.html
      title-h1: 144px (4em)
      panel-h2: 104px (2.9em)
      band-h2: 72px (2em), up to 2 lines; band is 200px tall, content starts at 240px
      big-number (.big): 94px (2.6em)
      stat-number (.stats): 83px (2.3em)
      h3 (card headings): 38px (1.05em), weight 600
  body:
    fontFamily: "Rethink Sans"           # --bf, weights 400 / 600 / 700
    fontSize: 36px                        # deck base; line-height ~1.3
    small: 29px (.small, 0.8em)
    table: 26px (0.72em)
    caption/source: 22px (.src / small, 0.6em), colour muted
  labels:
    style: Rethink Sans 700, UPPERCASE, letter-spacing .08–.12em
    used-for: footer, table headers, badge, placeholder boxes
  guidelines:
    - Two families only (Bricolage for display, Rethink for everything else).
    - Weight contrast does the hierarchy: 800 headings, 400 body, 600/700 for bold and labels.
    - The original spec's 18–24px body size is too small for our room; keep the deck's 36px base
      and only drop to `.small` when a slide genuinely needs more room.
    - Aim for ≤ ~5 lines per text block; if it is more, consider splitting or moving detail to notes/annex.
  signature-moves: ["tight-tracking", "numbered-headings"]   # "04 —" number + white dash

# ─── P3: ACCENT JOB ───
accent:
  color: "{colors.accent}"   # mint
  job: emphasis
  # Mint highlights the takeaway phrase (`<mark>…</mark>` in slides.md) and the stamp badge ("Venture ready").
  # Blue is NOT the accent here — it is the structural secondary colour (bands, panels, numbers, bold text).
  usage: aim for 1–2 mint elements per slide; use it where it carries the message.

# ─── P4: SIGNATURE MOTIF ───
motif:
  type: "shape-language + decorative"
  elements:
    - blue structural block: top band (band), left panel (panel ~1/3 width), wide left block (title ~45%)
    - numbered headings: "04" in Bricolage 800 + short white dash, inside the blue block
    - doodle bottle: small tilted bottle drawing, top-right of band slides (`nodoodle` hides it)
    - card shape, one style for the whole deck (switch: `<!-- cards: rounded|crystal -->` at the top of slides.md, `?cards=crystal`, or key K):
        rounded = 14–18px corners (default); crystal = 26px cut corners echoing the jacket's facets,
        octagon badge and diamond page dots
    - footer: "BIANGBIANG · MILESTONE 3", page dots (current dot blue), page number "05 / 18"
    - rotated mint stamp badge (`<span class="badge">`) for one bold claim, used sparingly
  guidelines:
    - The blue block, numbered heading and footer already appear on every slide; that is enough continuity.
    - The doodle bottle may stay identical from slide to slide. Hide it (`nodoodle`) when it collides with content.
    - Decoration should never compete with content.

# ─── P5: CHARTS, TABLES, NUMBERS ───
charts:
  style: flat; faint or no gridlines; label data directly where possible
  key-point: highlight the data point that makes the argument in blue (or mint behind it); others in pale/muted
  tables (as styled in index.html):
    header: blue fill, white UPPERCASE labels, letter-spaced
    rows: white, thin pale rules, alternating #F3F8FF tint, rounded outer corners
    guideline: keep to ~6 rows on a main slide; longer tables go to the annex
  hero-metrics:
    block: "::: stats" tiles (number first, label below) or a single `.big` number in a card
    guideline: the number should be the thing the eye hits first; label in body weight below
  comparison:
    guideline: prefer layouts that make the chosen option visibly stronger (wider column, blue card, highlight);
               keep it neutral when you are honestly presenting options for a decision.

# ─── P6: THINGS TO GENERALLY AVOID ───
# Defaults, not bans. Break one when the content clearly benefits, and know why.
avoid-by-default:
  - centred-everything            # our layouts are left-aligned; keep it that way
  - long bullet lists as the only structure (a short list inside a card or column is fine)
  - walls of text (> ~5 lines per block) — move detail to speaker notes or annex
  - icon rows of identical tiny icons
  - clip-art and generic stock illustrations (prefer our photos, renders and 3D models)
  - drop shadows on text
  - new colours outside the palette
  - more than ~6 separate visual elements on one slide
  - the same slide layout 3+ times in a row, unless those slides belong to one rubric section that spans several slides (e.g. Prototype 03–06, the 09 timeline steps, Sales 10–13). Even then, vary the blocks inside (chart, picture, cards, table)
  - equal-width card grids (prefer `w3-2` / `w2-1`, `card win`, `stats hero`)
  - text-only slides when a picture, chart or diagram could carry the point
  - a closing slide that only says "Thank you" — end with the ask (pre-order, next step)

# ─── SPACING & LAYOUT (as in index.html) ───
spacing:
  content-margins: 80px left/right; content starts 240px from top on band slides (below the 200px band);
                   band headline keeps 300px clear on the right for the doodle bottle
  bottom: 100px reserved for the footer
  gutters: 32px between columns, 22px between stacked blocks, 26px between stat tiles
  card-padding: 22px 26px
  guideline: aim for at least ~20% empty space in the content area; if a slide needs `.small` and still feels full, move detail to the Annex or split it.

images:
  corners: follow the card-style switch (rounded or crystal), same everywhere; full-bleed pictures have none
  background: white behind product images (object-fit: contain)
  guidelines:
    - Prefer real prototype photos and our renders/3D models over illustrations.
    - Keep one treatment across the deck (full colour, rounded corners).
```

---

## Layouts we already have (use these before inventing new ones)

All are chosen in `m3-deck/slides.md`; see `m3-deck/SYNTAX.md` and `m3-deck/examples.md`.

| Need | Our layout / block | Notes |
|---|---|---|
| Cover | `class="title nodoodle"` | Wide blue block left (~45%) with title, right side free for a 3D model or photo. Already a "split zone" cover. |
| Section / annex divider | `class="title nodoodle annex"` | Use the blue block alone with a big title; little or no body text. |
| Standard content | `class="band"` | Blue band on top with number + headline; content below. The workhorse. |
| Problem / key statement | `class="panel"` | Blue left panel (~1/3) holds the headline and one sentence; content on the right. An asymmetric "offset grid". |
| Asymmetric two-column | `::: cols w2-1` / `::: cols w1-2` | 2:1 split. Prefer this over 50/50 when one side is clearly the main point. |
| Cards | `::: cols cards`, `::: card`, `::: card side` | Equal cards are fine for parallel items; make one dominant (`w2-1`, or a `card side`) when one matters most. |
| Hero numbers | `::: stats`, `.big` | Up to 3 tiles reads well. |
| Image or 3D focus | `::: fit` (+ `<model-viewer>`) | Let the image be the entry point; keep text short beside it. |
| Process / plan | `::: timeline` + `data-auto-animate` | Current step in blue; reads left to right. |
| Storyboard | `::: board` | 3 per row. |
| Step-by-step reveal | `::: build` | Helpful for live talks; the slide must still read fully in the PDF. |
| Table | Markdown table | Styled automatically. |
| 60/40 two-column | `::: cols w3-2` / `w2-3` | Default for "one side matters more"; softer than 2:1. |
| One dominant card / chosen option | `::: card win` | Blue card, white text. One per slide. |
| One hero number | `::: stats hero` | First tile double width, bigger number. |
| Customer quote | `::: quote` | Open space, mint quote mark; quote then attribution. |
| Big picture moment | `class="bleed"` + `::: fit` | Picture/model fills the slide, title in a bottom blue bar. Good pattern break after several band slides. |

If a slide truly needs a new layout, add one class to `index.html` that reuses the tokens above, and tell the person building the deck.

---

## Composition guidelines (aim for these; they are not rules)

- **One clear entry point.** The eye should land on one thing first: the headline, a big number, or the product image.
- **Headline says the takeaway** when you can, keeping the rubric section word in it: "Buyers asked for smaller, cheaper, less hassle" reads better than "What buyers asked us to change". Keep a plain topic heading when the fact is still [TBC] (never put [TBC] in a headline), and on panel slides, where the sentence in the blue panel already carries the takeaway. Annex headings stay plain topics.
- **One idea per slide** where possible. Two ideas usually means two slides, or one goes to the annex.
- **Left-aligned and a little asymmetric.** Our blue blocks already provide asymmetry; inside the content area, prefer 2:1 columns over 1:1 when one side matters more.
- **Breathing room.** Aim for at least ~20% empty space in the content area. Dense rubric detail goes to the Annex.
- **Show, don't list.** Prefer a picture, chart or diagram over a bullet list whenever the point can be seen: numbers → chart or hero number, priorities → matrix, process → flow diagram, plan → Gantt, before/after → two pictures. Charts live in `assets/` and are generated by `design/make-charts.py` so numbers can be updated in one place.
- **Group what belongs together.** Space inside a card should be smaller than space between cards.
- **Vary the rhythm.** Avoid 3+ identical slide layouts in a row unless one section spans those slides; mix band, panel and bleed, and dense and light slides.
- **Charts and data argue a point.** Say in the headline or a short note what the audience should see.
- **Comparisons can take a side** when we have chosen (e.g. why the jacket beat the sticks). Stay neutral when asking for a decision.
- **Closing slide drives action.** End with next steps and the ask (pre-order: S$5 deposit + QR), then questions.
- **Mint marks one phrase per slide at most**: the number or finding you want the grader to remember (`<mark>…</mark>`).

---

## Quick self-check per slide (guidance)

- Is there one obvious thing to look at first?
- Does it still look like *this* deck (blue block, numbered heading, footer, rounded white cards)?
- Is the text readable from the back (no content smaller than `.small`)?
- Does all text meet contrast (see `contrast-checked`)?
- Does it read correctly as a static PDF with all reveals shown?
- Any `[TBC]` left?
- Is the layout different from the previous two slides (or part of the same multi-slide section)?
- Roughly 20% empty space? Cards unequal where one matters more?
- Could a picture, chart or diagram replace some of the text?
