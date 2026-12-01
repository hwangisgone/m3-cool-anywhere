<!--
HOW TO EDIT (save, then press F5 in the browser)
- A line with only --- starts a new slide.
- First line of a slide sets its layout with a comment like the ones below (slide colon class equals band)
  Layouts: band (blue strip on top), panel (blue left panel), title. Add annex for annex slides, nodoodle hides the bottle.
- Heading "## 04 — Title" puts 04 in the number spot. Same number on several slides = one page.
- Blocks:  ::: cols (columns, split with |||)   ::: cols cards (white columns)   ::: card
           ::: stats (number tiles, split with |||)   ::: build (items appear one by one)
           ::: board (storyboard grid, split with |||)   ::: fit (image fills the space)   ::: ph-box (empty picture box)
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

::: card side
How might we keep drinking water **refreshingly cool** for sports players through **multi-hour sessions and refills**, without relying on venue dispensers?
:::

::: stats
<p>16 / 21</p>

lose their preferred temperature within 1 hour
|||
<p>13 / 21</p>

have no dispenser, or a far one
|||
<p>18 / 21</p>

paid S$30 or less for their bottle
:::

<p class="src">Round 1 survey, n = 21 sports players, plus 4 interviews. Full ranking: A3.</p>

---

<!-- .slide: class="band" -->
## 02 — What changed since Milestone 2

::: cols
**What we heard**

::: build
- Professor: "can it really work?" (technical feasibility)
- Round 3, 9 people: **"too heavy or bulky"** was the #1 reason not to buy (4 of 4 who gave a reason)
- Everyone who named a price said **S$10–30**; V1.4 was S$39
- 5 of 9: remembering to pre-freeze packs is the biggest hassle
:::
|||
**What we did**

::: build
- Dropped the bundled 700 mL bottle: the jacket fits **the buyer's own 500 mL bottle**
- "Light & compact" moved from need **#6 to #4** (KPI ≤ 700 g, fits a side pocket)
- Built a **printed works-like prototype**, not paper
- Tried cooling sticks first, then went back to a jacket on evidence (slide 09)
:::
:::

Note: Source: R3 survey (9 responses), needs ranking v2, M2 feedback log.

---

<!-- .slide: class="band" -->
## 03 — What we built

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
## 04 — Prototype decisions

::: cols cards small
### Material
- **PETG** cartridges: food-safe, tough when frozen
- **PLA** shell: light, prints fast
- **Salt-water gel** fill: freezes colder than water, can't slosh or leak out
|||
### Interaction
- Freeze cartridges overnight
- Twist cap off, drop them in, twist on
- Push bottle in, **flaps swing shut** behind it
- Slide 2 bolts to lock for carrying
|||
### Technical
- Speed is set by **contact**: 0.5 mm of air nearly doubles the time
- **Leaf springs** press each cartridge onto the bottle
- Cartridge **thickness sets hold time**
|||
### Aesthetic
- 14-sided **"crystal"** facets
- **Off-white** shell reflects sun (black ≈ half the cold time)
- **Ice-blue** cartridges show "cold"
:::

<p class="src">Colour and facet options: A10. Mechanisms: swing-top bin lid, bayonet mount, snap pins.</p>

---

<!-- .slide: class="band" -->
## 05 — Why each dimension is what it is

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

::: cols
::: card
### Model (500 mL, 30 °C water, 32 °C outside)
| Case | Reaches 15 °C | Stays ≤ 15 °C |
|---|---|---|
| 65 mm bottle, still | 29 min | ≈ 5.7 h |
| Same, swirled | 23 min | |
| + thermal pad + 15% salt | ≈ 14 min | ≈ 4.7 h |

<p class="src">Spreadsheet model, cross-checked by a separate Python simulation (A8). Prediction, not a test.</p>
:::
|||
::: card
### Thermometer test
| Minute | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| With jacket (°C) | [TBC] | [TBC] | [TBC] | [TBC] | [TBC] |
| No jacket (°C) | [TBC] | [TBC] | [TBC] | [TBC] | [TBC] |

**Result:** [TBC: reached __ °C in __ min, model was __% off because __]
:::
:::

---

<!-- .slide: class="panel" -->
## 07 — Who bought
Real customers, real money, every one asked "what would you change?"

::: stats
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
## 08 — What buyers asked us to change

| # | Request | Heard from | Impact | Effort | What we did |
|---|---|---|---|---|---|
| 1 | Smaller, lighter | R3: 4 of 4 reasons not to buy; [TBC buyers] | High | Med | Slim 65 mm version (141.6 mm wide), no bundled bottle |
| 2 | Cheaper (≤ S$30) | R3: all who named a price | High | Med | Jacket only, at [TBC price] |
| 3 | Less hassle freezing and swapping | R3: 5 of 9 | High | Low | Hands-free swing flaps; spare set as add-on |
| 4 | Won't pop open if dropped | R3 | Med | Low | Twist-lock cap + 2 sliding bolts |
| 5 | No leaks into the drink | R3 | Med | Low | Sealed PETG cartridges; nothing touches the drink |
| 6 | [TBC: buyer request] | [TBC] | [TBC] | [TBC] | [TBC] |

<p class="src">Priority = impact × ease. R3 = Round 3 pre-order survey, n = 9.</p>

---

<!-- .slide: class="band" data-auto-animate -->
## 09 — How the design changed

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
## 09 — How the design changed

::: timeline
1. V1.4 · 2 Nov
2. **Sticks · 16–24 Nov** steel sticks in the drink
3. Jacket v10 · 25–27 Nov
4. v14 · 27–28 Nov
5. Mini v4.9 · 28 Nov
:::

::: card
**Idea:** 2 water-filled steel sticks per 500 mL, swapped at each refill. Small and light.

**Why we dropped it:** side-by-side model: sticks hold cold ≈ 75 min, a jacket > 5 h. Part of the team felt a stick in the drink is unsafe. Steel parts cost too much.

**Test:** jacket-vs-sticks comparison sheet (A8).
:::

---

<!-- .slide: class="band" data-auto-animate -->
## 09 — How the design changed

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
## 09 — How the design changed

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
## 09 — How the design changed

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

::: cols cards
### Target customer
- Plays a few times a week (16 of 21)
- Sessions of 1–3 h, drinks 1 L or more (16 of 21)
- Office worker or student; already owns a 500 mL steel bottle
- Wants cold water, won't pay more than S$30
|||
### Channel
- **Live:** [TBC: Instagram account @...]
- **Order + pay:** Google Form pre-order, PayNow
- **Reach:** teammates' sports clubs and friends, then the Gala
- **Hand-over:** in person on campus or at the court
:::

---

<!-- .slide: class="band" -->
## 11 — Storyboard and video

::: cols w2-1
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
|||
::: ph-box
[TBC: draft video link or QR, max 60 s]
:::
:::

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

::: stats
<p>[TBC]</p>

posts since [TBC date]
|||
<p>[TBC]</p>

reach / views
|||
<p>[TBC]</p>

enquiries (DMs, comments)
|||
<p>[TBC]</p>

pre-orders traced to a post
:::

::: cols
::: ph-box
[TBC: screenshot of profile + insights]
:::
|||
::: card
### What the data told us → acquisition plan
::: build
1. [TBC: which post brought the most enquiries, and why]
2. [TBC: what we'll post more of before the Gala]
3. [TBC: target: __ more sales by __ via __]
:::
:::
:::

---

<!-- .slide: class="band" -->
## 14 — Making 5–50 units

::: cols small
::: card
### Architecture: make or buy
| Chunk | Parts | Make / buy |
|---|---|---|
| Shell | Faceted shell, cap, core | Print (PLA) |
| Cooling | 6 cartridges + fill plugs, salt-gel | Print (PETG) + buy salt, gel powder |
| Holding | Clips, snap pins, leaf springs | Print |
| Insulation | 6 mm foam sheet + disc | Buy |
| Lock | Magnets 5 × 2 mm, bolts | Buy + print |

<p class="src">Full BOM: A3. Architecture schematic: A2.</p>
:::
|||
::: card
### DFMA
- **26 printed parts** per jacket (v13.12) → [TBC: count after merging]
- One fastener type: **printed snap pins**, no screws or glue
- No supports on the shell, all overhangs ≤ 45°
- Everything prints first, then assembles top-down

### Sourcing
- Printing in-house: school Bambu X1E
- Filament, foam, magnets: Shopee, 3–7 days
- Suppliers scored on the 6 Week 10 criteria (quality, cost, lead time, MOQ, communication, reliability): [TBC: A3]
:::
:::

---

<!-- .slide: class="band" -->
## 15 — Quality, delivery, schedule, risk

::: cols cards small
### Quality check, every unit
- Cartridge fill plug: no leak after 1 h upside down
- Cap locks and facets line up
- Bottle slides in and out freely
- 1 m drop test, first unit of each batch

### Responsible materials
- Nothing touches the drink but the bottle wall
- Reusable, no battery; salt-gel fill is non-toxic
|||
### Schedule to the Gala
| Week | Work |
|---|---|
| 12 · 30 Nov | M3, freeze final design, order foam + magnets |
| 13 · 7 Dec | Print + assemble [TBC] units, deliver to buyers |
| 14 · 14 Dec | Gala: sell from stock + take pre-orders |

**Critical path:** printer time, about **20 h per jacket** (estimate from the print plan): 5 units ≈ 100 printer-hours.
|||
### Risks
| Risk | Plan |
|---|---|
| Not enough printer time | Print cartridges in batches; [TBC: second printer] |
| Failed prints | 10% scrap in the cost |
| Cooling below the promise | Promise only measured numbers |
| Buyer gets an old design | Message each depositor with the new design first |

Fulfilment: hand-over in person, PayNow balance on collection.
:::

---

<!-- .slide: class="band" -->
## 16 — Unit economics

::: cols
::: card
### Cost per jacket (S$)
| Layer | S$ |
|---|---|
| Parts (filament, foam, magnets, fill) | [TBC] |
| Making (scrap 10%, printer time) | [TBC] |
| Packaging (pouch, label) | [TBC] |
| Payment fee (PayNow) | 0.00 |
| **Unit cost** | **[TBC]** |

<p class="src">25 Nov check on an earlier, smaller sleeve: S$12.20 parts → S$25 price (51% margin). The current jacket is bigger; the rough jacket-vs-sticks figure was about S$35 in parts.</p>
:::
|||
::: card
### Does one sale make money?
- **Price:** [TBC] (customers' limit: S$30)
- **Gross margin** = (price − unit cost) ÷ price = [TBC] (goal ≥ 50%)
- **Contribution** per sale = price − unit cost − selling costs = [TBC]
- **Break-even** = fixed costs [TBC: test prints, tools] ÷ contribution = [TBC] units
- At a lower price of [TBC]: break-even = [TBC] units
- **Payment:** PayNow deposit with the pre-order form, balance on hand-over
:::
:::

---

<!-- .slide: class="band" -->
## 17 — AI use and ethics

::: cols cards
### Where we used AI
- **Claude:** cleaned and translated interviews, cooling models, all OpenSCAD CAD and print settings, slide drafts
- **ChatGPT:** concept images and renders
|||
### How we checked it
- Rendered every CAD change with a clash check, then **printed it**: found real errors (thread, hinge, wobble)
- Survey numbers checked against the raw sheets
- Caught 2 of 3 Round 2 transcripts matching a simulated script, so we don't count them
|||
### Ethics
- **Authorship:** the team made every decision and test
- **Privacy:** survey names and phone numbers removed
- **Bias:** small sample (21 + 9), so labelled
- **Safety:** food contact via the bottle only
- **Environment:** reusable, no battery
:::

---

<!-- .slide: class="panel" -->
## 18 — Next, to the Gala
And then: questions.

::: stats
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

[TBC: Gantt image, Weeks 9–14, one owner per bar, critical path marked]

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
