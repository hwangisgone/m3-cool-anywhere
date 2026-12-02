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
- What is still missing, and the file names to use, is in TODO.md
-->

<!-- .slide: class="title nodoodle" -->
### Milestone 3 · Deliver & sell
# Cool Anywhere
A freezable jacket that keeps sports water cold, with our bottle or your own.

Team BiangBiang · Monday 7 pm<br>
Cai Hua<br>
Nguyen Tuyet Trang<br>
James Kolenchery Rappel<br>
Nguyen Khanh Truong<br>
Tran Hai Anh<br>
Dang Viet Hoang<br>

::: fit
<model-viewer src="assets/v8-final-assembled.glb" alt="CoolAnywhere jacket, v8" auto-rotate rotation-per-second="25deg" camera-controls disable-zoom shadow-intensity="1" exposure="1.1" camera-orbit="30deg 70deg 150%"></model-viewer>
<span class="badge" style="right:40px;top:30px">4 paid deposits</span>
:::

Note: Opening line: "Last time you asked whether this could work. Today it's printed, measured, and four people have paid a deposit."

---

<!-- .slide: class="panel" -->
## 01 — The problem, and what changed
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
:::

| Since Milestone 2 we heard | So we |
|---|---|
| Main worry: technical feasibility | Built a **printed prototype** and measured it |
| <mark>Too heavy or bulky</mark>: #1 reason not to buy | Slim 65 mm jacket; weight target ≤ 700 g |
| Price named: **S$10–30** | **S$29** jacket only, S$39 with bottle |
| Pre-freezing is the biggest hassle (5 of 9) | Cartridge chain lies flat in the freezer |
| A buyer doesn't want sticks in the drink | Dropped the sticks; cartridges stay outside |

<p class="src">Stats: Round 1 survey, 21 sports players. Reasons, price, hassle: Round 3 pre-order survey, 9 people. V1 was S$49, pre-order S$39.</p>

Note: Also tested cooling gel and an ice bag to learn what keeps water cold, and many prints failed on the way (annex A10).

---

<!-- .slide: class="band" -->
## 02 — Prototype: v8, a printed jacket that opens at the top

::: cols w2-3
::: fit
<model-viewer src="assets/v8-final-assembled.glb" alt="Assembled v8 jacket" auto-rotate camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 65deg auto"></model-viewer>
:::
|||
::: card win small
### Technical
6 frozen cartridges, pressed onto the bottle by leaf springs. Foam against the outer shell keeps the cold in.
:::
::: card small
### Interaction
Freeze overnight → swing the half domes open → cartridges and bottle in → close by hand → slide the gem knob to lock → carry
:::
::: card small
### Material
**PETG** cartridges: tough when frozen · **PLA** shell and clips: light, fast to print · **Water gel**: can't slosh
:::
::: card small
### Aesthetic
**Crystal** facets · **off-white** reflects the sun · **ice-blue** cartridges say "cold"
:::
:::

Note: Pass the printed prototype around. Unlocked, pulling the bottle up pushes the halves about 9 degrees apart; they close by hand, no spring. Locked, lifting the bottle lifts the whole jacket.

---

<!-- .slide: class="band" -->
## 03 — Prototype: every key dimension has a reason

::: cols w1-2
::: fit
<model-viewer src="assets/v8-final-exploded.glb" alt="Exploded v8 jacket" auto-rotate camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 75deg auto"></model-viewer>
:::
|||
| Dimension | Value | Why |
|---|---|---|
| Hole for the bottle | **67 mm** | 65 mm bottle + 1 mm each side |
| Cartridge height | **142 mm** | Straight part of the bottle is 140–146 mm |
| Cartridge depth | **19.6 mm** | Model: ≈ 5.7 h at or below 15 °C; 15 mm gives 3.6 h |
| Face toward bottle | **1.2 mm + 3 ribs** | Thin for heat flow; ribs stop it bulging when frozen |
| Facet skin | **0.8 mm** | Two print lines; traps air as insulation |
| Pin hole | **4.3 mm for a 4.0 mm pin** | 0.15 mm play: fixed the wobble of the first prints |
| Width across corners | **141.6 mm** | Slim 65 mm version, after "too bulky" feedback |
| Half domes open | **about 9° apart** | Enough for the bottle to come out |
:::

<p class="src">3D model: v8 shell, 6 cartridges and the two half domes. Hinge, lock and clips not shown.</p>

---

<!-- .slide: class="band" -->
## 04 — Does it work? Measured: 15.5 °C in 20 minutes

::: cols w3-2
::: fit
![Water temperature, measured and model](assets/chart-cooling-time.svg)
:::
|||
::: card win small
### Close to the model
Water dropped **13.1 °C in 20 min**; the model said 14.0 °C, with one more cartridge and a warmer start.
:::
::: card small
### What we learned
- <mark>Swirl it:</mark> unswirled, the top stays at 24–25 °C
- It missed our goal of 15 °C in 15 min (18.8 °C)
- Hours of cold are still a **model**: ≈ 5.7 h
:::
::: ph-box
[TBC: testing photo]
:::
:::

<p class="src">Measured 30 Nov, v8, 500 mL bottle, 5 filled cartridges, water swirled. Model: 30 °C water, 32 °C outside. Larger gap mid-test: 2.7 °C at 10 min. Detail: A8.</p>

---

<!-- .slide: class="panel" -->
## 05 — Four buyers, four changes
Real deposits, and every buyer was asked "what would you change?"

::: stats hero
<p>4</p>

paid deposits of S$5 (goal 5: one more to go)
|||
<p>S$20</p>

collected by PayNow
:::

| # | Buyer asked | What we changed |
|---|---|---|
| 1 | **B3:** might be too bulky | Slim 65 mm jacket (141.6 mm wide) |
| 2 | **B1:** don't twist the cap every time | Two half domes swing open, no cap |
| 3 | **B2:** fears leaking | Sealed cartridges; leak test on every unit |
| 4 | **B4:** nothing put in the drink | Dropped the sticks for a jacket |
| 5 | **Survey:** price | Jacket-only option at S$29 |

<p class="src">In priority order (impact × ease). All four deposits are for the S$39 jacket + bottle. Survey: Round 3, 9 people. Feedback log: A6. Payment proof: A7.</p>

---

<!-- .slide: class="band" -->
## 06 — Iteration: each version fixed a real problem

::: cols w2-1
| Version | Problem found | What we did |
|---|---|---|
| **v1** · 2 Nov | Water warm in an hour | Bottle, jacket and packs as one set |
| **Detour** · 16–24 Nov | v1 too heavy, bulky, expensive | Steel sticks; dropped: felt unsafe, short cold time |
| **v2–v3** | Sticks in the drink | Jacket around the bottle; first crystal look |
| **v4** | Loose cartridges, gaps | Hinged chain, leaf springs, first full CAD |
| **v5–v6** | Hard to print and assemble | Snap-on clips, looser thread, reshaped hinge |
| **v7** · 27–28 Nov | Slow cooling, wobble, bulky | Thin face + ribs, snug holes, slim; mini to test tops |
| **v8** · by 1 Dec | Flaps fell through, cap misaligned, core came out | <mark>Hinged half domes</mark>, gem lock, one-piece core and shell |
|||
::: fit
![v1 design](assets/v1.4-design.jpeg)
:::
:::

<p class="src">Right: v1. A resizable version (wider opening, handle, no lock) is still being developed. Earlier prints: A10.</p>

---

<!-- .slide: class="band" -->
## 07 — Sales: who we sell to, and where

::: cols w2-3
::: card small
### Target customer
- Outdoor and court sports players in Singapore
- A few times a week (16 of 21), 1–3 h sessions
- Drinks 1 L or more (16 of 21)
- Office worker or student; paid S$30 or less for a bottle (18 of 21)
:::
::: card win small
### Channel
**TikTok + Facebook**, posting since 30 Nov. Order by Google Form, PayNow deposit, hand-over in person.
:::
|||
::: stats
<p>[TBC]</p>

reach / views
|||
<p>[TBC]</p>

enquiries
|||
<p>[TBC]</p>

pre-orders from posts
:::
::: ph-box
[TBC: channel screenshots]
:::
::: card small
### Data → acquisition plan
1. [TBC: best post, and why]
2. [TBC: what we post more of]
3. [TBC: sales target and how]
:::
:::

---

<!-- .slide: class="band" -->
## 08 — Promo: ice-cold, crystal, anywhere

::: board
<p>1</p>

Hot court, 1 h in: the water is already warm.
|||
<p>2</p>

Night before: cartridges go in the freezer.
|||
<p>3</p>

Morning: swing the top open, drop the cartridges in.
|||
<p>4</p>

Bottle in, close the halves, slide the knob to lock.
|||
<p>5</p>

Mid-game: refill, drop it back in, swirl.
|||
<p>6</p>

"Get yours": scan the QR, pay by PayNow.
:::

::: cols
::: ph-box
[TBC: draft video]
:::
|||
::: ph-box
[TBC: mood board]
:::
|||
::: ph-box
[TBC: product diagram]
:::
|||
::: ph-box
[TBC: promo poster]
:::
:::

---

<!-- .slide: class="band" -->
## 09 — Making 5–50 units: printer time is the limit

::: cols small
::: card win
### DFMA
- **7 plates, 21.5 h, 512 g** per jacket
- One fastener type: printed snap pins, no screws or glue
- No supports on the shell
- 5 jackets ≈ **107 printer-hours**
:::
|||
::: card
### Make, buy, materials
**Print:** shell, top, cartridges, clips

**Buy:** foam, gel powder, bottle

Shopee, 2–5 days: we put <mark>lead time first</mark>

Reusable, no battery, non-toxic gel
:::
|||
::: card
### Quality and risks
- Every unit: 1 h leak test, lock check
- 1 m drop test per batch
- **Printer time:** two printers
- **Cooling:** promise only what we measured
:::
:::

![Plan to the Gala](assets/gantt.svg)

<p class="src">Print times are sliced estimates (A9). BOM and supplier choice: A3. Risk register: A5.</p>

Note: At about 3 jackets a week we can make the four paid units and little more before the Gala. Fulfilment: in person, PayNow balance on collection.

---

<!-- .slide: class="band" -->
## 10 — Unit economics: above 50% margin, before gel powder

::: cols
::: fit
![Jacket unit cost breakdown](assets/chart-unit-cost.svg)
:::
|||
| | Jacket only | Jacket + bottle |
|---|---|---|
| **Price** | **S$29** | **S$39** |
| Unit cost | S$13.12 | S$18.57 |
| Profit per unit | S$15.88 | S$20.43 |
| **Gross margin** | **54.8%** | **52.4%** |
| 50% margin needs cost under | S$14.50 | S$19.50 |

::: card small
- <mark>Every unit breaks even on its own</mark>: price covers the unit cost
- **Payment:** PayNow, no fee; S$5 deposit, balance on hand-over
- **Not priced yet:** gel powder; packaging is an estimate
:::
:::

<p class="src">Model costs from sliced grams and Shopee prices, not receipts. Printer time and student labour not costed. Bottle: S$5.45. The survey named S$10–30; S$39 includes the bottle. Prototyping spend: A12.</p>

---

<!-- .slide: class="band" -->
## 11 — AI use: every output checked by printing or raw data

::: cols w3-2
::: card win small
### How we checked it
- Every CAD change: clash check, then **printed and tested**
- Real AI errors found: thread clearance, blocked pin hole, hinge range, wobble
- Survey numbers checked against the raw sheets
- 2 of 3 Round 2 interviews matched a simulated script, so we don't count them
:::
::: card small
### Where we used it
**Claude:** transcripts, thermal model, OpenSCAD CAD, plans, slides

**ChatGPT:** concept images and renders
:::
|||
::: card side small
### Ethics
- **Authorship:** the team decided and tested
- **Privacy:** names and phones removed
- **Bias:** small samples, always labelled
- **Safety:** nothing touches the drink but the bottle
- **Environment:** reusable, no battery
:::
:::

---

<!-- .slide: class="panel" -->
## 12 — Next, to the Gala
Pre-order now: a S$5 deposit holds yours.

::: stats hero
<p>1</p>

more paid order to reach our goal of 5
|||
<p>4</p>

jackets to print and deliver to paid buyers before the Gala
:::

::: cols w3-2
::: card
### Before 14–18 Dec
1. Print, check and hand over the four paid jackets
2. Finish the resizable version
3. Sell S$29 and S$39 at the Gala
:::
|||
::: ph-box
[TBC: QR to pre-order form]
:::
:::

Note: Then questions.

---

<!-- .slide: class="title nodoodle annex" -->
# Annex
A1 Prototyping Canvas · A2 Architecture schematic · A3 BOM + supplier choice · A4 Gantt · A5 Risk register · A6 Feedback log · A7 Payment proof · A8 Cooling model · A9 Print plan · A10 Prototype wall · A11 Colour and facet options · A12 Prototyping spend

---

<!-- .slide: class="band annex nodoodle" -->
## A1 — Prototyping Canvas

::: cols cards
### Critical assumption
The jacket cools a 500 mL bottle to 15 °C in about 15 min and keeps it there for 3 h.
|||
### Test
Thermometer readings at 0–20 min, 5 filled cartridges, water swirled (30 Nov).
|||
### Result
**Not met at 15 min:** 18.8 °C, then 15.5 °C at 20 min. Goal was ≤ 15 °C within 15 min. The 3 h hold has not been measured.
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A2 — Architecture schematic

::: cols
::: fit
<model-viewer src="assets/v8-final-exploded.glb" alt="Exploded v8 jacket" camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 75deg auto"></model-viewer>
:::
|||
::: card
**Chunks:** Shell (shell with core, two half domes) · Cooling (cartridges, gel, plugs) · Holding (clips, pins, springs) · Insulation (foam) · Lock (hinge pins, knob, slider, post)

**Interfaces:** bottle ↔ cartridge face (contact sets speed) · cartridge ↔ clip (snap pin) · half domes ↔ shell (two hinge pins) · knob ↔ lock post on the shell
:::
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A3 — BOM and supplier choice

| Part | Qty per jacket | Make/buy | S$ | Source | MOQ | Lead time |
|---|---|---|---|---|---|---|
| PETG: cartridges, plugs | 240.4 g | Make | 3.92 | Shopee, 16.30/kg | 1 kg | 2 days |
| PLA: shell, top, clips, small parts | 271.2 g | Make | 4.53 | Shopee, 16.70/kg | 1 kg | 2 days |
| Scrap 10% on prints | | | 0.84 | | | |
| Insulation foam sheet | 1 | Buy | 2.83 | Shopee | [TBC] | 5 days |
| Gel powder | 2 packs | Buy | [TBC] | Taobao | 50 packs | [TBC] |
| Packaging (estimate) | 1 | Buy | 1.00 | [TBC] | [TBC] | [TBC] |
| 500 mL aluminium bottle (S$39 option) | 1 | Buy | 5.45 | Shopee | 1 | 3 days |

**Why Shopee:** the Gala date is fixed. Taobao and Pinduoduo filament is cheaper by up to S$9 per kg but takes 7–25 days.

---

<!-- .slide: class="band annex nodoodle" -->
## A4 — WBS and Gantt

![Plan to the Gala](assets/gantt.svg)

::: card
**Critical path:** order parts (2–3 Dec) → print (4–13 Dec) → assemble, check, deliver → Gala (14–18 Dec)

**Owners:** [TBC: order / print / assemble and check / deliver / Gala]
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A5 — Risk register

| Risk | Likelihood | Impact | Owner | Mitigation |
|---|---|---|---|---|
| Printer time runs out | High | High | [TBC] | Two printers; batch cartridges; book slots early |
| Cooling misses the target | Med | High | [TBC] | Promise measured numbers only; "swirl" in the instructions |
| Cartridge leaks | Low | High | [TBC] | 1 h upside-down leak test on every unit |
| Unit cost over the price limit | Med | Med | [TBC] | Weekly BOM review; price the gel powder first |
| Depositor wants the old design | Med | Low | [TBC] | Message with new design; refund if they ask |

---

<!-- .slide: class="band annex nodoodle" -->
## A6 — Feedback log

| Who | Saw | Said | Action |
|---|---|---|---|
| B1, paid S$5 | v4 | Doesn't want to twist the cap every time | Hinged half domes, no cap |
| B2, paid S$5 | [TBC] | Fears leaking | Sealed cartridges, fill plug, leak test |
| B3, paid S$5 | v7 | Might be too bulky | Slim 65 mm version |
| B4, paid S$5 | Sticks | Doesn't want anything put in the drink | Jacket outside the bottle |
| Round 3 survey, 9 people | v1 | Too heavy or bulky: top reason not to buy; pre-freezing the biggest hassle (5 of 9) | Slim jacket; chain lies flat in the freezer |
| One customer | – | Wants to use their own bigger bottle | Resizable version, in development |

<p class="src">Buyers anonymised. All four deposits are for the S$39 jacket + bottle.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A7 — Proof of payment

::: cols
::: ph-box
[TBC: PayNow B1]
:::
|||
::: ph-box
[TBC: PayNow B2]
:::
|||
::: ph-box
[TBC: PayNow B3]
:::
|||
::: ph-box
[TBC: PayNow B4]
:::
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A8 — Cooling: measured and model

::: cols w3-2
| Minute | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| **Measured, swirled** (°C) | 28.6 | 24.5 | 22.5 | 18.8 | 15.5 |
| Model, swirled (°C) | 30.0 | 25.0 | 21.2 | 18.3 | 16.0 |
| Model, still (°C) | 30.0 | 26.0 | 22.8 | 20.2 | 18.0 |

::: card small
**Read it fairly:** the model starts 1.4 °C warmer and uses 6 cartridges, the test used 5. Drop from the start: 6.1 °C measured vs 8.8 °C model at 10 min; 13.1 vs 14.0 at 20 min. No no-jacket control was run.
:::
|||
| Bottle (model, still) | Reaches 15 °C |
|---|---|
| 65 mm | 29 min |
| 70 mm | 31 min |
| 75 mm | 43 min |
| 80 mm | 67 min |

::: card small
**Contact sets speed:** 0.5 mm of air nearly doubles the time (model).

**Sticks vs jacket (model):** ≈ 75 min vs over 5 h.
:::
:::

<p class="src">Model: 500 mL, 32 °C outside. Cross-checked by a separate Python simulation. Files: cooling-check-v12.xlsx, jacket-design-calculation.xlsx. Room temperature in the test: [TBC]</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A9 — Print plan

| Part | Qty | Material | Filament (g) | Print time |
|---|---|---|---|---|
| Cartridge | 4 | PETG | 155.47 | 7 h 46 m |
| Cartridge with tab | 2 | PETG | 78.69 | 4 h 23 m |
| Fill plug | 6 | PETG | 6.27 | 40 m |
| Shell | 1 | PLA | 147.86 | 4 h 00 m |
| Top (two half domes) | 1 | PLA | 78.02 | 2 h 32 m |
| Clip + pin | 6 sets | PLA | 27.44 | 1 h 11 m |
| Other small parts | 1 plate | PLA | 17.89 | 57 m |
| **Total per jacket** | 7 plates | | **511.6** | **21 h 29 m** |

<p class="src">Sliced values for v8, one jacket.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A10 — Prototype wall

::: cols
::: fit
![v1 design](assets/v1.4-design.jpeg)
:::
|||
::: fit
![v1 paper prototype](assets/v1.4-paper-proto.jpg)
:::
|||
::: fit
![v4 sleeve render](assets/v10-sleeve-3d.png)
:::
|||
::: ph-box
[TBC: failed prints and mini]
:::
:::

<p class="src">Left to right: v1 design, v1 paper prototype, v4 render (named "v10" in the picture), failed prints.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A11 — Colour and facet options

::: cols
::: fit
![Colour options](assets/sleeve-colour-options.png)
:::
|||
::: fit
![Facet options](assets/faceted-sleeve-options.png)
:::
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A12 — Prototyping spend

::: cols w3-2
| Item | S$ |
|---|---|
| PETG filament | 20.90 |
| MicroSD card (KIOXIA) | 26.00 |
| MicroSD card | 12.99 |
| Temperature display, bottle, ziplock bag, ice powder pack, insulation sheet | [TBC] |
| **Total of priced items** | **59.89** |
|||
::: card win
Spent once on testing, not in the unit cost. The priced items are recovered after **4 jackets** at S$29 (S$15.88 profit each).
:::
:::
