<!-- cards: rounded -->
<!-- ↑ card style for the whole deck: rounded or crystal. Press K while presenting to flip. -->

<!--
HOW TO EDIT (save, then press F5 in the browser)
- A line with only --- starts a new slide.
- First line of a slide sets its layout with a comment like the ones below (slide colon class equals band)
  Layouts: band (blue strip on top), panel (blue left panel), title. Add annex for annex slides, nodoodle hides the bottle.
- Heading "## 04 — Title" puts 04 in the number spot. Same number on several slides = one page.
- Blocks:  ::: cols (columns, split with |||)   ::: cols cards (white columns)   ::: card
           ::: stats (number tiles, split with |||)   ::: build (items appear one by one)
           ::: board (storyboard grid, split with |||)   ::: fit (image fills the space)   ::: ph-box (empty picture box)
           New: cols w3-2 (60/40)  card win (blue, chosen)  stats hero (one big number)  quote  slide class "bleed" (full picture)
           Close every block with a line :::
- [TBC: ...] shows as an orange box. Replace it with the real fact before presenting.
- Lines starting with Note: are speaker notes (press S).
- Images go in assets/ and are written as ![](assets/name.png)
-->

<!-- .slide: class="title nodoodle" -->
### Milestone 3 · Deliver & sell
# Cool Anywhere
A cooling jacket that keeps sports water cold for hours, on the bottle you already own.

Team BiangBiang · Monday 7 pm<br>[TBC: team member names]

::: fit
<model-viewer src="assets/v10-final-assembled-65.glb" alt="CoolAnywhere jacket, v10" auto-rotate rotation-per-second="25deg" camera-controls disable-zoom shadow-intensity="1" exposure="1.1" camera-orbit="30deg 70deg auto"></model-viewer>
<span class="badge" style="right:40px;top:30px">Venture ready</span>
:::

Note: Opening line: "Last time you asked whether this could work. Today: it's printed, it's sold, and here's how we make 50."

---

<!-- .slide: class="panel" -->
## 01 — The problem
Sports players' water goes warm in the first hour, and refills come out warm too.

::: stats hero
<p>16 / 21</p>

lose their preferred temperature within 1 hour
|||
<p>13 / 21</p>

have no dispenser, or a far one
:::

::: card side
How might we keep drinking water **refreshingly cool** for sports players through **multi-hour sessions and refills**, without relying on venue dispensers?
:::

<p class="src">Round 1 survey, n = 21 sports players, plus 4 interviews. Also: 18 of 21 paid S$30 or less for their bottle (price limit, slide 08). Full ranking: A3.</p>

---

<!-- .slide: class="band" -->
## 02 — Since Milestone 2: lighter, cheaper, printed

::: cols w1-2
::: fit
![Milestone 2 paper prototype](assets/v1.4-paper-proto.jpg)
:::
|||
| We heard | So we |
|---|---|
| Professor: "can it really work?" | Built a **printed works-like prototype**, not paper |
| <mark>"Too heavy or bulky"</mark>: #1 reason not to buy (4 of 4) | Dropped the bundled bottle; fits **the buyer's own 500 mL** |
| Price named: **S$10–30** (V1.4 was S$39) | Jacket only; "light & compact" moved from need #6 to **#4** |
| 5 of 9: pre-freezing is the biggest hassle | Hands-free swing flaps; spare set as add-on |

<p class="src">Left: Milestone 2 paper prototype (V1.4, S$39 with bottle). Round 3 survey, n = 9. We tried cooling sticks before going back to a jacket (slide 09).</p>
:::

Note: Source: R3 survey (9 responses), needs ranking v2, M2 feedback log.

---

<!-- .slide: class="band" -->
## 03 — A printed alpha that fits your own bottle

::: cols w2-1
::: cols
<model-viewer src="assets/v10-final-assembled-65.glb" alt="Assembled jacket" auto-rotate camera-controls disable-zoom shadow-intensity="1" camera-orbit="20deg 75deg auto"></model-viewer>
|||
<model-viewer src="assets/v10-final-exploded.glb" alt="Exploded jacket" auto-rotate camera-controls disable-zoom shadow-intensity="1" camera-orbit="20deg 75deg auto"></model-viewer>
:::
|||
::: card
### Working alpha
- **Faceted shell** with air pockets + 6 mm foam
- **6 freezable cartridges** on a hinged chain, hugging the bottle
- **Core + cap** that lock with a twist
- Fits **65 mm bottles** (slim) or 65–80 mm (resizable)

<p class="src">Left: assembled. Right: exploded. Drag to turn.<br>Prototype built: [TBC: full-size v14 65 jacket / half-scale mini v4.9 / both + photos]</p>
:::
:::

Note: Pass the printed prototype around here.

---

<!-- .slide: class="band" -->
## 04 — Prototype decisions: colder, lighter, simpler

::: cols w3-2 small
::: card win
### Technical: can it really work?
- Speed is set by **contact**: <mark>0.5 mm of air nearly doubles the time</mark>
- **Leaf springs** press each cartridge onto the bottle
- Cartridge **thickness sets hold time**: 19.6 mm gives ≈ 5.7 h (slide 05)
:::
|||
::: card
### Material
**PETG** cartridges: food-safe, tough when frozen · **PLA** shell: light · **Salt-water gel**: freezes colder than water, can't slosh or leak
:::
::: card
### Interaction
Freeze overnight → twist cap, drop cartridges in → push bottle in, **flaps swing shut** → slide 2 bolts to carry
:::
::: card
### Aesthetic
14-sided **"crystal"** facets · **off-white** reflects sun (black ≈ half the cold time) · **ice-blue** cartridges say "cold"
:::
:::

<p class="src">Colour and facet options: A10. Mechanisms: swing-top bin lid, bayonet mount, snap pins.</p>

---

<!-- .slide: class="band" -->
## 05 — Every key dimension has a reason

::: cols w1-2
::: fit
![Section and top views](assets/v10-final.png)
:::
|||
| Dimension | Value | Why |
|---|---|---|
| Hole for the bottle | **67 mm** | 65 mm bottle + 1 mm each side |
| Cartridge height | **142 mm** | Straight part of the bottle is 140–146 mm |
| Cartridge depth | **19.6 mm** | Gives ≈ 5.7 h ≤ 15 °C (model); 15 mm drops to 3.6 h |
| Face toward bottle | **1.2 mm + 3 ribs** | Thin for heat flow; ribs stop it bulging when frozen |
| Facet skin | **0.8 mm** | Two print lines; traps air as insulation |
| Pin hole | **4.3 mm for a 4.0 mm pin** | 0.15 mm play: fixed the wobble of the first prints |
| Width across corners | **141.6 mm** | Slim 65 mm version, after "too bulky" feedback |
| Cap lock | **1/14 turn** | Facets only line up when locked: a visible check |
:::

---

<!-- .slide: class="band" -->
## 06 — Does it work? Model vs measured

::: cols w3-2
::: fit
![Minutes to reach 15 °C: model vs measured](assets/chart-cooling-time.svg)
:::
|||
::: card
### Thermometer test
| Minute | Jacket °C | No jacket °C |
|---|---|---|
| 0 | [TBC] | [TBC] |
| 5 | [TBC] | [TBC] |
| 10 | [TBC] | [TBC] |
| 15 | [TBC] | [TBC] |
| 20 | [TBC] | [TBC] |

**Result:** [TBC: reached __ °C in __ min; model was __% off because __]
:::
:::

<p class="src">Model (500 mL, 30 °C water, 32 °C outside) also predicts ≈ 5.7 h at or below 15 °C (≈ 4.7 h with pad + salt); cross-checked by a Python simulation (A8). After the test, put the measured minutes in design/make-charts.py and run it.</p>

---

<!-- .slide: class="panel" -->
## 07 — Who bought
Real customers, real money, every one asked "what would you change?"

::: stats hero
<p>[TBC: n]</p>

paid customers (goal 5)
|||
<p>[TBC: S$]</p>

collected via PayNow
:::

| Buyer | Paid | Found us via | "What would you change?" |
|---|---|---|---|
| B1 | [TBC] | [TBC] | [TBC] |
| B2 | [TBC] | [TBC] | [TBC] |
| B3 | [TBC] | [TBC] | [TBC] |
| B4 | [TBC] | [TBC] | [TBC] |
| B5 | [TBC] | [TBC] | [TBC] |

<p class="src">3 deposits were paid by 23 Nov. Payment screenshots: A7. Full log: A6.</p>

---

<!-- .slide: class="band" -->
## 08 — Buyers asked for smaller, cheaper, less hassle

::: cols w3-2
::: fit
![Buyer requests on impact and effort](assets/chart-priority-matrix.svg)
:::
|||
| # | What we did |
|---|---|
| 3 | Hands-free swing flaps; spare set as add-on |
| 1 | Slim 65 mm version (141.6 mm wide), no bundled bottle |
| 2 | Jacket only, at [TBC price] |
| 4 | Twist-lock cap + 2 sliding bolts |
| 5 | Sealed PETG cartridges; nothing touches the drink |

<p class="src">In priority order. Who asked what: A6. [TBC: add any new buyer request to design/make-charts.py and re-run it]</p>
:::

---

<!-- .slide: class="band" data-auto-animate -->
## 09 — Each version fixed what testing showed

::: timeline
1. **V1.4 · 2 Nov** bottle + jacket + 4 packs, S$39
2. Sticks · 16–24 Nov
3. Jacket v10 · 25–27 Nov
4. v14 · 27–28 Nov
5. Mini v4.9 · 28 Nov
:::

::: cols
![V1.4 design](assets/v1.4-design.jpeg)
|||
::: card
**Why it changed:** Round 3 said too heavy, too bulky, too expensive at S$39.

**Test:** pre-order survey, 9 people.
:::
:::

---

<!-- .slide: class="band" data-auto-animate -->
## 09 — Each version fixed what testing showed

::: timeline
1. V1.4 · 2 Nov
2. **Sticks · 16–24 Nov** steel sticks in the drink
3. Jacket v10 · 25–27 Nov
4. v14 · 27–28 Nov
5. Mini v4.9 · 28 Nov
:::

::: cols w3-2
::: fit
![Sticks vs jacket: hours at or below 15 °C](assets/chart-sticks-vs-jacket.svg)
:::
|||
::: card
**Idea:** 2 water-filled steel sticks per 500 mL, swapped at each refill. Small and light.

**Dropped because:** <mark>far shorter cold time</mark>; a stick in the drink felt unsafe to part of the team; steel parts cost too much.
:::
:::

---

<!-- .slide: class="band" data-auto-animate -->
## 09 — Each version fixed what testing showed

::: timeline
1. V1.4 · 2 Nov
2. Sticks · 16–24 Nov
3. **Jacket v10 · 25–27 Nov** hinged chain in a crystal sleeve
4. v14 · 27–28 Nov
5. Mini v4.9 · 28 Nov
:::

::: cols
![v10](assets/v10-sleeve-3d.png)
|||
::: card
**Change:** jacket around the buyer's own bottle, 6 cartridges on a hinged chain, faceted shell.

**Why:** keeps the long hold time, drops the extra bottle, nothing touches the drink.
:::
:::

---

<!-- .slide: class="band" data-auto-animate -->
## 09 — Each version fixed what testing showed

::: timeline
1. V1.4 · 2 Nov
2. Sticks · 16–24 Nov
3. Jacket v10 · 25–27 Nov
4. **v14 · 27–28 Nov** fixes from the first prints
5. Mini v4.9 · 28 Nov
:::

| What the print showed | Fix |
|---|---|
| Cartridges wobbled on the clips | Round holes, 0.15 mm play, deeper 0.3 mm catch |
| Core jammed on the shell thread | More thread clearance (v14.8) |
| Snap pins strung badly | Flat-topped holes that bridge cleanly |
| Cooling too slow for 15 min | Thinner 1.2 mm face + ribs, salt-water fill |
| "Too bulky" | Slim 65 mm-only version |

---

<!-- .slide: class="band" data-auto-animate -->
## 09 — Each version fixed what testing showed

::: timeline
1. V1.4 · 2 Nov
2. Sticks · 16–24 Nov
3. Jacket v10 · 25–27 Nov
4. v14 · 27–28 Nov
5. **Mini v4.9 · 28 Nov** hands-free top
:::

::: cols
::: card
**Change:** half-scale model to test a new top before reprinting full size: swing flaps held shut by magnets, twist-lock cap, sliding bolts.

**Why:** answers "less hassle" and "pops open". Cheaper to learn at half scale.
:::
|||
::: ph-box
[TBC: photo of the mini print]
:::
:::

---

<!-- .slide: class="panel" -->
## 10 — Who we sell to, and where
Outdoor and court sports players in Singapore who bring their own steel bottle.

::: cols w3-2
::: card
### Target customer
- Plays a few times a week (16 of 21)
- Sessions of 1–3 h, drinks 1 L or more (16 of 21)
- Office worker or student; already owns a 500 mL steel bottle
- Wants cold water, won't pay more than S$30
:::
|||
::: card side
### Channel
- **Live:** [TBC: Instagram @...]
- **Order + pay:** Google Form, PayNow
- **Reach:** sports clubs, friends, then the Gala
- **Hand-over:** in person
:::
:::

---

<!-- .slide: class="panel" -->
## 11 — Storyboard and video
Six frames, one story: warm water at hour 1, still cold at hour 3.

[TBC: draft video link or QR, max 60 s]

::: board
<p>1</p>

Hot court, 1 h in: the water is already warm.
|||
<p>2</p>

Night before: cartridges go in the freezer.
|||
<p>3</p>

Morning: twist the cap, drop the cartridges in.
|||
<p>4</p>

Push the bottle in; the flaps close behind it.
|||
<p>5</p>

Hour 3: water still ice-cool. Refill, drop back in.
|||
<p>6</p>

"Get yours": scan the QR, pay by PayNow.
:::

<p class="src">[TBC: swap the text frames for sketches or video stills when ready]</p>

---

<!-- .slide: class="band" -->
## 12 — Mood board, diagram, poster

::: cols
::: ph-box
[TBC: mood board image]
:::
|||
::: fit
![Product diagram](assets/cartridge-sleeve-diagram.png)
:::
|||
::: ph-box
[TBC: promo poster]
:::
:::

<p class="src">Brand words: [TBC: 3 words]. Colours: off-white, ice-blue, brushed steel (A10).</p>

---

<!-- .slide: class="band" -->
## 13 — Our live channel

::: stats hero
<p>[TBC]</p>

pre-orders traced to a post
|||
<p>[TBC]</p>

reach / views
|||
<p>[TBC]</p>

enquiries (DMs, comments)
:::

::: cols w3-2
::: ph-box
[TBC: screenshot of profile + insights]
:::
|||
::: card small
### Data → acquisition plan
::: build
1. [TBC: which post brought the most enquiries, and why]
2. [TBC: what we'll post more of before the Gala]
3. [TBC: target: __ more sales by __ via __]
:::
:::
:::

<p class="src">[TBC] posts since [TBC date].</p>

---

<!-- .slide: class="band" -->
## 14 — 5–50 units: printed in-house, snap-fit, no glue

::: cols w3-2 small
::: card win
### DFMA: built to print and snap together
- **26 printed parts** per jacket (v13.12) → [TBC: count after merging]
- One fastener type: **printed snap pins**, no screws or glue
- No supports on the shell, all overhangs ≤ 45°
- Everything prints first, then assembles top-down
:::
|||
::: card
### Make or buy
**Print:** shell, cap, core (PLA) · cartridges (PETG) · clips, pins, bolts

**Buy:** foam sheet, magnets, salt + gel powder
:::
::: card
### Sourcing
Printing on the school Bambu X1E. Foam, magnets, filament from Shopee, 3–7 days. Suppliers scored on the 6 Week 10 criteria: [TBC: A3]
:::
:::

<p class="src">Full BOM: A3. Architecture schematic: A2.</p>

---

<!-- .slide: class="band" -->
## 15 — Quality, schedule, risk: printer time is the bottleneck

::: cols w3-2 small
::: fit
![Plan to the Gala](assets/gantt.png)
:::
|||
::: card win
**Critical path:** printer time, about <mark>20 h per jacket</mark>: 5 units ≈ 100 printer-hours.

**Top risks:** printer time (batch prints, [TBC: second printer]) · cooling below the promise (promise measured numbers only).
:::
::: card
### Quality check, every unit
- No leak after 1 h upside down
- Cap locks and facets line up
- Bottle slides in and out freely
- 1 m drop test, first unit of each batch
:::
:::

<p class="src">Fulfilment: hand-over in person, PayNow balance on collection. Responsible materials: nothing touches the drink but the bottle wall; reusable; no battery; non-toxic salt-gel. Full risk register: A5.</p>

---

<!-- .slide: class="panel" -->
## 16 — Unit economics
Goal: at least 50% margin per jacket, at S$30 or less.

::: stats hero
<p>[TBC] %</p>

gross margin at S$[TBC] (goal ≥ 50%)
|||
<p>[TBC]</p>

units to break even
:::

::: card small
### Cost per jacket (S$)
| Layer | S$ |
|---|---|
| Parts (filament, foam, magnets, fill) | [TBC] |
| Making (scrap 10%, printer time) | [TBC] |
| Packaging (pouch, label) | [TBC] |
| Payment fee (PayNow) | 0.00 |
| **Unit cost** | **[TBC]** |

**Contribution** per sale = price − unit cost − selling costs = [TBC] · **Payment:** PayNow deposit, balance on hand-over
:::

<p class="src">25 Nov check on an earlier, smaller sleeve: S$12.20 parts → S$25 price (51% margin). The current jacket is bigger; the rough jacket-vs-sticks figure was about S$35 in parts.</p>

---

<!-- .slide: class="band" -->
## 17 — AI use: every output checked by printing or raw data

![How we used and checked AI](assets/diagram-ai-check.svg)

::: cols w3-2
::: card
### How we checked it
- Every CAD change: clash check, then **printed**: <mark>found real errors</mark> (thread, hinge, wobble)
- Survey numbers checked against the raw sheets
- 2 of 3 Round 2 transcripts matched a simulated script, so we don't count them
:::
|||
::: card side
### Ethics
**Authorship:** the team decided and tested · **Privacy:** names and phones removed · **Bias:** small samples, labelled · **Safety:** food contact via the bottle only · **Environment:** reusable, no battery
:::
:::

---

<!-- .slide: class="panel" -->
## 18 — Next, to the Gala
Pre-order now: a S$5 deposit holds yours.

[TBC: QR code to the pre-order form]

::: stats hero
<p>01</p>

Thermometer test on the full-size jacket; update every claim to measured. [TBC: owner, date]
|||
<p>02</p>

Print and deliver [TBC] units to paid buyers by 11 Dec.
|||
<p>03</p>

Reach [TBC] sales at the Gala; post daily until then.
:::

---

<!-- .slide: class="title nodoodle annex" -->
# Annex
A1 Prototyping Canvas · A2 Architecture schematic · A3 BOM + supplier scores · A4 Gantt · A5 Risk register · A6 Feedback log · A7 Payment proof · A8 Cooling model · A9 Print plan · A10 Design options

---

<!-- .slide: class="band annex nodoodle" -->
## A1 — Prototyping Canvas

::: cols cards
### Critical assumption
The jacket cools a 500 mL bottle to 15 °C in about 15 min and keeps it there for 3 h.
|||
### Test
Thermometer readings at 0–20 min, jacket vs no jacket, same water and room.
|||
### Pass if
≤ 15 °C within 15 min (needs ranking v2, need 2). [TBC: result]
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A2 — Architecture schematic

::: cols
::: fit
![Section](assets/spec-A-section.png)
:::
|||
::: card
**Chunks:** Shell (shell, cap, core) · Cooling (cartridges, fill, plugs) · Holding (clips, pins, springs) · Insulation (foam) · Lock (magnets, bolts)

**Interfaces:** bottle ↔ cartridge face (contact sets speed) · cartridge ↔ clip (snap pin) · cap ↔ core (twist-lock) · flaps ↔ bottle neck (magnets)
:::
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A3 — BOM and supplier scores

| Part | Qty | Make/buy | Material | Unit S$ | Source | MOQ / lead time |
|---|---|---|---|---|---|---|
| Shell, cap, core | 1 each | Make | PLA | [TBC] | School X1E | – |
| Cartridge + fill plug | 6 | Make | PETG | [TBC] | School X1E | – |
| Clips, pins | 6 + 5 | Make | PLA/PETG | [TBC] | School X1E | – |
| Foam sheet 6 mm | 1 | Buy | EVA/PE foam | [TBC] | Shopee | [TBC] |
| Magnets 5 × 2 mm | [TBC] | Buy | NdFeB | [TBC] | Shopee | [TBC] |
| Salt + gel powder | 70 mL × 6 | Buy | NaCl, SAP | [TBC] | [TBC] | [TBC] |
| Pouch + label | 1 | Buy | [TBC] | [TBC] | [TBC] | [TBC] |

Supplier scorecard (quality 30%, cost 25%, lead time 15%, MOQ 10%, communication 10%, reliability 10%): [TBC]

---

<!-- .slide: class="band annex nodoodle" -->
## A4 — WBS and Gantt

::: fit
![Plan to the Gala](assets/gantt.png)
:::

<p class="src">[TBC: fill in an owner for each bar]</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A5 — Risk register

| Risk | Likelihood | Impact | Owner | Mitigation |
|---|---|---|---|---|
| Printer time runs out | High | High | [TBC] | Batch cartridges; book slots early |
| Cooling misses 15 °C in 15 min | Med | High | [TBC] | Thermal pad, salt fill; promise measured numbers only |
| Cartridge leaks | Low | High | [TBC] | Upside-down leak test on every unit |
| Unit cost over the price limit | Med | Med | [TBC] | Weekly BOM review; slim version uses less filament |
| Depositor wants the old design | Med | Low | [TBC] | Message with new design; refund if they ask |

---

<!-- .slide: class="band annex nodoodle" -->
## A6 — Raw feedback log

| Date | Buyer / respondent | Said | Action |
|---|---|---|---|
| [TBC] | [TBC] | [TBC] | [TBC] |
| [TBC] | [TBC] | [TBC] | [TBC] |
| [TBC] | [TBC] | [TBC] | [TBC] |

---

<!-- .slide: class="band annex nodoodle" -->
## A7 — Proof of payment

::: cols
::: ph-box
[TBC: PayNow 1]
:::
|||
::: ph-box
[TBC: PayNow 2]
:::
|||
::: ph-box
[TBC: PayNow 3]
:::
|||
::: ph-box
[TBC: PayNow 4]
:::
|||
::: ph-box
[TBC: PayNow 5]
:::
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A8 — Cooling model

::: cols cards
### Inputs
500 mL water at 30 °C, 32 °C outside, target 15 °C, 6 cartridges of ≈ 70 mL salt-gel.
|||
### Results
| Bottle | Reaches 15 °C |
|---|---|
| 65 mm | 29 min |
| 70 mm | 31 min |
| 75 mm | 43 min |
| 80 mm | 67 min |
|||
### Jacket vs sticks
Sticks: small and light, hold ≈ 75 min. Jacket: holds > 5 h, nothing in the drink.

<p class="src">cooling-check-v12.xlsx, jacket-design-calculation.xlsx</p>
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A9 — Print plan

| Job | Material | Plate | Est. hours |
|---|---|---|---|
| J1 | PLA | Core | 3 |
| J2 | PLA | Cap | 3 |
| J3 | PLA | Outer shell | 4.5 |
| J4 | PLA | 6 clips + 5 pins | 2 |
| J5 | PETG | 3 cartridges + 6 plugs | 4.1 (sliced) |
| J6 | PETG | 3 cartridges | 3.8 (sliced) |
| | | **Total per jacket** | **≈ 20.4 h** |

<p class="src">print-plan-v13.12.xlsx. 0.2 mm layers, no supports on shell parts, Bambu X1E.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A10 — Colour and facet options

::: cols
::: fit
![Colour options](assets/sleeve-colour-options.png)
:::
|||
::: fit
![Facet options](assets/faceted-sleeve-options.png)
:::
:::
