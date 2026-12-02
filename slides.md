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
           Labels on a 3D model: copy the hs buttons on slide 03 (r = text right, l = text left)
           Close every block with a line :::
- [TBC: ...] shows as an orange box. Replace it with the real fact before presenting.
- Lines starting with Note: are speaker notes (press S).
- Images go in assets/ and are written as ![](assets/name.png)
- Decoration: <span class="rubric">1 · Prototype</span> is the small label on top. Add it after the heading.
  <div class="decor bob pop" style="left:560px;bottom:115px;width:120px;rotate:-8deg"><img src="assets/decor/v10-jacket-doodle.svg" alt=""></div> is a free-placed doodle.
- Photos with the blue shadow: ::: fit hard-shadow
- Charts: <div class="chart" data-chart="cooling"></div>; the numbers are in charts.js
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
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-assembled.glb?v=3" alt="CoolAnywhere jacket, v8" auto-rotate rotation-per-second="25deg" camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 70deg 150%"></model-viewer>
<span class="badge" style="right:40px;top:30px">3 paid deposits</span>
:::

Note: Opening line: "Last time you asked whether this could work. Today it's printed, measured, and three people have paid a deposit."

---

<!-- .slide: class="panel" -->
## 01 — The problem, and what changed
Sports players' water goes warm in the first hour, and refills come out warm too.

<span class="rubric">0 · Problem</span>

<div class="decor bob pop" style="left:560px;bottom:115px;width:120px;rotate:-8deg"><img src="assets/decor/v10-jacket-doodle.svg" alt=""></div>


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
| Price named: **S$10–40** | **S$29** jacket only, **S$39** with bottle |

<p class="src">Stats: Round 1 survey, 21 sports players. Reasons, price, hassle: Round 3 pre-order survey, 9 people. V1 was S$49, pre-order S$39.</p>

Note: Also compared two cooling gels (T3), and many prints failed on the way (annex A10).

---

<!-- .slide: class="band" -->
## 02 — v8: a printed jacket that opens on top

<span class="rubric">1 · Prototype</span>

::: cols w1-2
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-assembled.glb?v=3" alt="Assembled v8 jacket" auto-rotate camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 65deg auto"></model-viewer>
:::
|||
::: fit hard-shadow
![Printed shell and cartridges](assets/testing/T4-fit-shell.jpg)
:::
|||
::: card win small
### Technical
Leaf springs press 6 cartridges on; foam keeps the cold in
:::
::: card small
### Interaction and system
Freeze → open the half domes → cartridges and bottle in → close, slide the knob → carry → refreeze
:::
::: card small
### Material
**PETG** cartridges: tough when frozen · **PLA** shell: fast to print · **Water gel, no salt**: gentler on the cartridges
:::
::: card small
### Aesthetic
**Crystal** facets · **off-white** reflects the sun · **ice-blue**: cold
:::
:::

<p class="src">Left: v8 model with the 500 mL bottle (colours and lines stylised), without clips. Right: printed shell and cartridges during the fit test (T4).</p>

Note: Say it plainly: buyers decided from pictures and renders; so far one buyer has tried the printed jacket, and found it heavy. Unlocked, pulling the bottle up pushes the halves about 9 degrees apart; they close by hand, no spring. Locked, lifting the bottle lifts the whole jacket, but only when the parts are glued (T5): say so if asked.

---

<!-- .slide: class="band" -->
## 03 — About 14 cm wide and 18 cm tall

<span class="rubric">1 · Prototype</span>

::: cols w2-3
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-assembled.glb?v=3" alt="v8 jacket with its size" camera-controls disable-zoom shadow-intensity="1" interaction-prompt="none" camera-orbit="0deg 78deg auto">
<button class="hs r" slot="hotspot-1" data-position="0.03 0.15 0.062" data-normal="0 0 1"><span>18 cm tall</span></button>
<button class="hs r" slot="hotspot-2" data-position="0.02 0.06 0.066" data-normal="0 0 1"><span>14 cm wide</span></button>
</model-viewer>
:::
|||
<div class="scale"><div><i class="a4"></i><b>A4 paper</b><span>21 × 30 cm</span></div><div><i class="jacket"></i><b>Jacket</b><span>14 × 18 cm</span></div><div><i class="bottle"></i><b>500 mL bottle</b><span>6.5 × 20.5 cm</span></div></div>
:::

<p class="src">Drawn to scale. Jacket size without the hinge; 3D colours and lines stylised. Every dimension and its reason: A18.</p>

---

<!-- .slide: class="band" -->
## 04 — Swirled: 14.3 °C in 15 minutes

<span class="rubric">2 · Testing and iteration</span>

::: cols w2-1
::: fit
<div class="chart" data-chart="cooling" role="img" aria-label="Water temperature by minute, measured and model"></div>
:::
|||
::: fit hard-shadow
![T1: water and cartridge temperature](assets/testing/T1-temperature.jpg)
:::
|||
::: card win
### <mark>Swirl it</mark>
**T1** swirled: 14.3 °C in **15 min**

**T2** not swirled: 15.5 °C in **30 min**
:::
::: card
Goal met: ≤ 15 °C in 15 min
:::
:::

<p class="src">Measured 30 Nov, v8, 5 cartridges. T2: only the end was read; the dotted line joins it to T1's start. Detail: A8. All tests: A14, A15.</p>

---

<!-- .slide: class="band" -->
## 04 — Still 7.8 °C after 8.5 hours

<span class="rubric">2 · Testing and iteration</span>

::: cols w2-1
::: fit
<div class="chart" data-chart="hold" role="img" aria-label="Water and body temperature over 8.5 hours"></div>
:::
|||
::: card win
### <mark>Goal was 3 hours</mark>
**T10:** every reading from 1.4 h to 8.5 h was **below 8 °C**
:::
::: card
Coldest: 3.9 °C at 3.5 h

Model said ≈ 5.7 h below 15 °C
:::
:::

<p class="src">Measured 8:00 to 16:31. Filled points: 6 readings. Small open points: every hour, interpolated in a straight line between readings. [TBC: room temperature] Readings: A19.</p>

---

<!-- .slide: class="band" -->
## 04 — What failed, and what changes

<span class="rubric">2 · Testing and iteration</span>

::: cols
::: fit hard-shadow
![T3: gel 1 at 6 minutes](assets/testing/T3-gel1.jpg)
:::
|||
::: fit hard-shadow
![T3: gel 2 at 18 minutes](assets/testing/T3-gel2.jpg)
:::
|||
::: fit hard-shadow
![T4: fitting the printed parts](assets/testing/T4-fit.jpg)
:::
:::

| Test | Found | Next |
|---|---|---|
| **T3** Two gels, 40 mL in about 180 mL of water | From 28 °C: blue gel 12.9 °C in 6 min, white gel 19.2 °C in 18 min | <mark>Blue gel chosen</mark> |
| **T5, T6** Lock, bottle in and out | Both work, but **only when glued** | Redesign the joints |
| **T7** Cartridges fitting | Bottle can't fit when cartridges are frozen with clip attached | Leave room for freezing |
| **T8** Leak | Leaks at the clip hole, probably a print problem | Redesign the hole, test again |

<p class="src">Left to right: T3 blue gel, T3 white gel, T4 fitting the parts. We redesign while the parts are on their way. All tests: A14, A15.</p>

---

<!-- .slide: class="panel" -->
## 05 — Buy-in

<span class="rubric">2 · Testing and iteration</span>

<div class="decor bob pop" style="left:560px;bottom:115px;width:120px;rotate:-8deg"><img src="assets/decor/v10-jacket-doodle.svg" alt=""></div>

::: card panel-card
#### What this doesn't tell us yet
- 9 survey answers, all from our round 1 list
- One buyer has tried the printed jacket: "heavy"
- 3 deposits out of our goal of 5
:::

<div class="hero-line"><div><h3><mark>3 deposits</mark></h3><h4>S$15 collected</h4></div><p>Pre-order price S$39, fixed deposit S$5</p></div>

::: cols
::: fit
![Payment 1, PayNow S$5](assets/payment-1.png)
:::
<p class="cap">PayNow · S$5</p>
|||
::: fit
![Payment 2, bank transfer 100,000 VND](assets/payment-2.png)
:::
<p class="cap">Bank transfer · ≈ S$5</p>
|||
::: fit
![Payment 3, PayNow S$5](assets/payment-3.jpeg)
:::
<p class="cap">PayNow · S$5</p>
:::

---

<!-- .slide: class="band" -->
## 05 — What they asked us to change

<span class="rubric">2 · Testing and iteration</span>

::: board roomy
<p>1 · Too bulky, heavy</p>

Slim 65 mm jacket; weigh it next (T11)
|||
<p>2 · Twisting the cap</p>

Half domes swing open
|||
<p>3 · Leaking</p>

Leak test found a leak: redesign (T8)
|||
<p>4 · Sticks in the drink</p>

Jacket around the bottle
|||
<p>5 · Price</p>

Jacket only at S$29
|||
<p>6 · Own bigger bottle</p>

Resizable version, in development
:::

<p class="src">In priority order (impact × ease). They saw images and renders; one buyer also tried the print. Who said what: A6, A7.</p>

---

<!-- .slide: class="band" -->
## 06 — v1 to v4: from a heavy set to a jacket

<span class="rubric">2 · Testing and iteration</span>

::: cols
::: fit
![v1 design](assets/v1.4-design.jpeg)
:::
::: card small
### v1
Steel bottle, hinged jacket and frozen packs, sold as one set

**Still wrong:** too heavy, bulky and expensive
:::
|||
::: fit
![v3 look](assets/versions/v3.png)
:::
::: card small
### v2–v3
Goes around your own bottle, opens on top; first crystal look

**Still wrong:** loose cartridges, gaps to the bottle
:::
|||
::: fit
![v4 model](assets/versions/v4.png)
:::
::: card small
### v4
6 cartridges on a hinged chain, pressed on by leaf springs

**Still wrong:** hard to print and to put together
:::
:::

<p class="src">Between v1 and v2: cooling sticks, dropped (felt unsafe, cold for far less time). Every problem and fix: A17.</p>

---

<!-- .slide: class="band" -->
## 06 — v5 to v8: print, test, fix, repeat

<span class="rubric">2 · Testing and iteration</span>

::: cols
::: fit cover
![v5 print: cartridge and clip](assets/versions/v5.jpg)
:::
::: card small
### v5
First print: clips snap on, taller cartridges

**Still wrong:** cap too tight, pins don't fit
:::
|||
::: fit cover
![v6 print: shell and screw cap](assets/versions/v6.jpg)
:::
::: card small
### v6
Looser thread, new hinge and pins

**Still wrong:** slow cooling, wobble, bulky
:::
|||
::: fit cover
<video src="assets/versions/v7-mini.mp4" poster="assets/versions/v7-mini.jpg" controls muted loop playsinline preload="metadata"></video>
:::
::: card small
### v7 + mini
Thin ribbed face, slim; half-size mini to test tops

**Still wrong:** flaps fall, cap misaligns
:::
|||
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-assembled.glb?v=3" alt="v8 model" auto-rotate interaction-prompt="none" disable-zoom shadow-intensity="1" camera-orbit="30deg 65deg auto"></model-viewer>
:::
::: card small win
### v8
Half domes, gem lock, one-piece core and shell

**Still wrong:** needs glue, leaks, frozen fit
:::
:::

<p class="src">v5–v7: photos of our prints. v8: 3D model (colours stylised). Every problem and fix: A17.</p>

---

<!-- .slide: class="band" -->
## 07 — Who we sell to, and where

<span class="rubric">3 · Sales and promo</span>

::: cols
::: card
### Customer
Court and outdoor sports players in Singapore, 1–3 h sessions, a few times a week (16 of 21)
:::
::: card win
### Channel
**TikTok + Facebook**

Google Form, S$5 deposit, hand-over in person
:::
|||
::: fit hard-shadow
![TikTok video numbers on 2 Dec](assets/social/crop-tiktok-metrics.jpg)
:::
|||
::: stats
<p>407</p>

video views
|||
<p>9</p>

comments
:::
::: card
### Data → plan
1. <mark>Post video:</mark> pictures got 0 views
2. Cut 60 s to 15–45 s
3. Message commenters the form

<mark>0 pre-orders from posts</mark> so far
:::
:::

<p class="src">Screenshots 2 Dec, 1 pm; engagement includes our own replies. Survey: Round 1, 21 players. Plan: A13. Evidence: A16.</p>

---

<!-- .slide: class="band" -->
## 07 — What we sell

<span class="rubric">3 · Sales and promo</span>

::: cols w1-2
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-exploded.glb?v=3" alt="Jacket and spare cartridges" auto-rotate camera-controls disable-zoom shadow-intensity="1" camera-orbit="20deg 75deg auto"></model-viewer>
:::
|||
::: stats
<p>S$29</p>

Jacket, for your own 65 mm bottle
|||
<p>S$39</p>

Jacket + our 500 mL bottle
:::
::: stats
<p>Spare set</p>

6 extra cartridges for the next session: planned, price to set
|||
<p>Free</p>

Replacement if a cartridge leaks
:::
:::

<p class="src">A spare set costs us about S$4.45 (PETG, scrap, gel), so about S$9 would keep 50%. The resizable version is still being developed.</p>

Note: All three deposits are for the S$39 set. The leak itself is being designed out (T8).

---

<!-- .slide: class="band" -->
## 08 — Ice-cold, crystal, anywhere

<span class="rubric">3 · Sales and promo</span>

::: board
<p>1 · 0–5 s</p>

Hot court, 1 h in: the water is already warm.
|||
<p>2 · 5–10 s</p>

Night before: cartridges go in the freezer.
|||
<p>3 · 10–15 s</p>

Cartridges and bottle in, close the halves, slide the knob to lock.
|||
<p>4 · 15–20 s</p>

Service: hand-over in person; used cartridges go back in the freezer.
|||
<p>5 · 20–25 s</p>

Proof: refill, swirl. Measured 28.6 → 14.3 °C in 15 min.
|||
<p>6 · 25–30 s</p>

"Get yours": scan the QR, pay by PayNow.
:::

::: cols
::: fit
<video src="assets/social/promotional_video.mp4" poster="assets/social/video-still.jpg" controls playsinline preload="metadata"></video>
:::
|||
::: ph-box
[TBC: mood board]
:::
|||
::: fit
![Functional diagram](assets/product-diagram.png)
:::
|||
::: fit
![Promo poster](assets/poster.png)
:::
:::

<p class="src">Video draft, 60 s. Video, diagram and poster show an earlier concept jacket, not v8. Storyboard times: planned 30 s cut.</p>

---

<!-- .slide: class="band" -->
## 09 — Making 5–50 units: printer time limits

<span class="rubric">4 · Manufacturing</span>

::: cols
::: card win
### Make
- **21.5 h** and 512 g per jacket
- Printed snap pins; v8 needs glue (T5)
- 5 jackets: **107 printer-hours**
:::
|||
::: card
### Buy
- Foam, gel powder, bottle
- <mark>Lead time first:</mark> 2–5 days
- Reusable, no battery
:::
|||
::: card
### Check
- Every unit: T5, T6, T8
- Each batch: 1 m drop (T9)
- **Redesign now:** leak, glue, frozen fit
:::
:::

<div class="chart gantt" data-chart="gantt" role="img" aria-label="Plan to the Gala, 2 to 18 December"></div>

<p class="src">Print times are sliced estimates (A9). BOM and supplier choice: A3. Risk register: A5.</p>

Note: At about 3 jackets a week we can make the three paid units and one or two more before the Gala. Gel powder is in stock. Risks: printer time (two printers), cooling (promise only what we measured). Fulfilment: in person, PayNow balance on collection.

---

<!-- .slide: class="band" -->
## 10 — Above 50% margin on both options

<span class="rubric">5 · Unit economics</span>

::: cols
::: fit
<div class="chart" data-chart="cost" role="img" aria-label="Jacket unit cost breakdown, S$11.00"></div>
:::
|||
| | Jacket only | Jacket + bottle |
|---|---|---|
| **Price** | **S$29** | **S$39** |
| Unit cost | S$11.00 | S$16.45 |
| Profit per unit | S$18.00 | S$22.55 |
| **Gross margin** | **62.1%** | **57.8%** |

::: card
<mark>Every unit breaks even on its own</mark>
:::
:::

<p class="src">Bottle: S$5.45. Cost breakdown: A3.</p>

Note: Payment by PayNow, no fee: S$5 deposit, balance on hand-over. Fixed cost S$146.45 (prototyping + poster estimate) is back after 9 jackets or 7 sets (A12). Even with 30% scrap the jacket margin is 56.2%.

---

<!-- .slide: class="band" -->
## 11 — AI use: checked by printing or raw data

<span class="rubric">6 · AI and ethics</span>

::: cols w3-2
::: card win
### How we checked it
- Every CAD change: clash check, then **printed and tested**
- Surveys checked against the raw sheets
- 2 of 3 Round 2 interviews matched a simulated script: not counted
:::
::: card small
### Where we used it
**Claude:** transcripts, thermal model, CAD, plans, slides · **ChatGPT:** concept images · **Promo:** [TBC: which AI tool]
:::
|||
::: card side
### Ethics
- **Authorship:** we decide and test
- **Privacy:** names removed
- **Bias:** small samples, one hands-on user
- **Safety:** only the bottle touches the drink
- **Environment:** reusable; failed prints are waste
:::
:::

Note: Real AI errors found: thread clearance, blocked pin hole, hinge range, wobble. Each jacket takes 21.5 printer-hours.

---

<!-- .slide: class="panel" -->
## 12 — Next, to the Gala
Pre-order now: a S$5 deposit holds yours.

<span class="rubric">7 · Next</span>

<div class="decor bob pop" style="left:560px;bottom:115px;width:120px;rotate:-8deg"><img src="assets/decor/v10-jacket-doodle.svg" alt=""></div>

::: stats hero
<p>2</p>

more paid orders to reach our goal of 5
|||
<p>3</p>

paid jackets to deliver
:::

::: cols w3-2
::: card
### Before 14–18 Dec
1. Fix the joints, the leak and the frozen fit
2. Print, check and hand over the three paid jackets
3. Sell S$29 and S$39 at the Gala
:::
|||
::: fit
![QR code to the pre-order form](assets/qr-preorder.jpg)
:::
:::

Note: Then questions.

---

<!-- .slide: class="title nodoodle annex" -->
# Annex
A1 Prototyping Canvas · A2 Architecture schematic · A3 BOM + supplier choice · A4 Gantt · A5 Risk register · A6 Feedback log · A7 Change requests · A8 Cooling model · A9 Print plan · A10 Prototype wall · A11 Colour and facet options · A12 Break-even and fixed costs · A13 Sales plan · A14 Tests done · A15 Tests still to do · A16 Channel evidence · A17 Version history · A18 All dimensions · A19 Hold-time readings

<div class="decor bob pop" style="left:1080px;bottom:190px;width:85px;rotate:-14deg;--d:.4s"><img src="assets/decor/v10-cartridge.svg" alt=""></div>
<div class="decor bob pop" style="left:1190px;bottom:205px;width:50px;rotate:10deg;--d:1.2s"><img src="assets/decor/v10-cartridge.svg" alt=""></div>
<div class="decor bob pop" style="left:1290px;bottom:170px;width:130px;rotate:-6deg;--d:.8s"><img src="assets/decor/v10-jacket-doodle.svg" alt=""></div>
<div class="decor bob pop" style="left:1460px;bottom:200px;width:50px;rotate:-10deg;--d:1.6s"><img src="assets/decor/v10-cartridge.svg" alt=""></div>

---

<!-- .slide: class="band annex nodoodle" -->
## A1 — Prototyping Canvas

::: cols cards
### Critical assumption
The jacket cools a 500 mL bottle to 15 °C in about 15 min and keeps it there for 3 h.
|||
### Test (T1)
Thermometer readings, 5 filled cartridges, water swirled every 5 min (30 Nov).
|||
### Result
**Met, when swirled:** 14.3 °C in 15 min. Goal was ≤ 15 °C within 15 min. The 3 h hold is met too: 7.8 °C after 8.5 h (T10).
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A2 — Architecture schematic

::: cols
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-exploded.glb?v=3" alt="Exploded v8 jacket" camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 75deg auto"></model-viewer>
:::
|||
::: card
**Make:** shell, top, cartridges, clips, lock · **Buy:** foam, gel powder, bottle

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
| Insulation foam, 44 × 30 cm | 1 piece | Buy | 0.57 | Shopee, 4.53 per 120 × 100 cm | 1 m | 5 days |
| Gel powder | 2 packs | Buy | 0.14 | Taobao, 3.41 | 50 packs | In stock; 7 days to reorder |
| Packaging (estimate) | 1 | Buy | 1.00 | [TBC] | [TBC] | [TBC] |
| **Jacket unit cost** | | | **11.00** | | | |
| 500 mL aluminium bottle (S$39 option) | 1 | Buy | 5.45 | Shopee | 1 | 3 days |

::: card small
**Quotes (S$, + shipping):** PETG per kg: Shopee 16.30, 2 days · Taobao 10.10 + 2.66, 7 days · Pinduoduo 7.00, 25 days. PLA per kg: Shopee 16.70, 2 days · Taobao 15.60 + 2.66, 25 days · Pinduoduo 9.80, 7 days. Foam: Shopee 4.53 per 120 × 100 cm, 8 jackets · Taobao 1.46 + 1.20 per 40 × 100 cm, 2 jackets, 7 days. The Gala date is fixed, so we chose speed.
:::

<p class="src">Model costs from sliced grams and shop prices, not receipts. Foam: around a 14 cm jacket (44 cm) × 30 cm. Printer time, student labour and glue not costed.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A4 — WBS and Gantt

<div class="chart gantt" data-chart="gantt" role="img" aria-label="Plan to the Gala, 2 to 18 December"></div>

::: card
**Critical path:** order parts and redesign (2–3 Dec) → print (4–13 Dec) → assemble, check, deliver → Gala (14–18 Dec)

**Owners:** [TBC: order / print / assemble and check / deliver / Gala]
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A5 — Risk register

| Risk | Likelihood | Impact | Owner | Mitigation |
|---|---|---|---|---|
| Printer time runs out | High | High | [TBC] | Two printers; batch cartridges; book slots early |
| Cooling misses the target | Med | High | [TBC] | Promise measured numbers only; "swirl" in the instructions |
| Cartridge leaks: found at the clip hole (T8) | High | High | [TBC] | Redesign the hole; test every unit; replace leaking cartridges free |
| Parts fall apart without glue (T5, T6) | High | High | [TBC] | Redesign the joints; glue v8 until then |
| Frozen cartridges expand and don't fit (T7) | High | High | [TBC] | Leave room for freezing |
| Unit cost over the price limit | Med | Med | [TBC] | Weekly BOM review; get the real packaging price |
| Depositor wants the old design | Med | Low | [TBC] | Message with new design; refund if they ask |

---

<!-- .slide: class="band annex nodoodle" -->
## A6 — Feedback log

| Who | Saw | Said | Action |
|---|---|---|---|
| B1 | v4 images | Doesn't want to twist the cap every time | Hinged half domes, no cap |
| B2 | Images | Fears leaking | Fill plug, leak test; clip hole leaks, redesign (T8) |
| B3 | v7 images | Might be too bulky | Slim 65 mm version |
| B4 | Stick images | Doesn't want anything put in the drink | Jacket outside the bottle |
| Round 3 survey, 9 people | v1 images | Too heavy or bulky: top reason not to buy; pre-freezing the biggest hassle (5 of 9) | Slim jacket; chain lies flat in the freezer |
| One buyer | Printed jacket | "Heavy" | Weigh it (T11) |
| One customer | – | Wants to use their own bigger bottle | Resizable version, in development |

<p class="src">Anonymised: B1–B4 gave feedback, three people paid a S$5 deposit for the S$39 jacket + bottle. One buyer tried the printed jacket.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A7 — Change requests, prioritised

| # | Request | What we changed | Proof |
|---|---|---|---|
| 1 | **B3:** might be too bulky; one buyer who tried it: heavy | Slim 65 mm jacket, 141.6 mm wide; weigh it (T11) | A17, v7 |
| 2 | **B1:** don't twist the cap every time | Two half domes swing open, no cap | A17, v8 |
| 3 | **B2:** fears leaking | Fill plug; leak test found a leak at the clip hole, redesign | T8 |
| 4 | **B4:** nothing put in the drink | Dropped the sticks for a jacket | A17 |
| 5 | **Survey:** price | Jacket-only option at S$29 | 10 |
| 6 | **One customer:** own bigger bottle | Resizable version, in development | – |

<p class="src">Priority = impact × ease.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A8 — Cooling: measured and model

::: cols w3-2
| Minute | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| **T1 measured, swirled** (°C) | 28.6 | 24.5 | 20.3 | **14.3** | 10.4 | 7.0 | – |
| **T2 measured, still** (°C) | – | – | – | – | – | – | 15.5 |
| M1 model, swirled (°C) | 30.0 | 25.0 | 21.2 | 18.3 | 16.0 | – | – |
| M2 model, still (°C) | 30.0 | 26.0 | 22.8 | 20.2 | 18.0 | – | – |

::: card small
**Read it fairly:** swirled every 5 min. 14.3 °C is the thermometer in the photo; an earlier log read 22.5, 18.8 and 15.5 °C at 10, 15 and 20 min. The model starts 1.4 °C warmer and uses 6 cartridges, the test 5. The model said 23 min to 15 °C. **T2**, not swirled: 15.5 °C at 30 min; the model said 15 °C at 29. No no-jacket control was run.
:::
|||
| Bottle (model, still) | Reaches 15 °C |
|---|---|
| 65 mm | 29 min |
| 70 mm | 31 min |
| 75 mm | 43 min |
| 80 mm | 67 min |

::: card small
**Contact sets speed:** we measured about 1 mm of gap (T7); 0.5 mm of air nearly doubles the time (model).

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

<p class="src">Sliced values for v8, one jacket. Print rules: overhangs kept printable on everything but the clip; 0.8 mm facet skin is two print lines.</p>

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
## A12 — Break-even and fixed costs

::: cols w2-3
| Spent once | S$ |
|---|---|
| MicroSD cards (26.00 + 12.99) | 38.99 |
| PETG filament | 20.90 |
| USB quick cooling bottle | 17.90 |
| Steel double layer bottle | 9.94 |
| Temperature display × 3 | 8.17 |
| Ziplock bags × 4 | 7.53 |
| 500 mL aluminium bottle | 5.45 |
| Gel powder B (20 packs) | 3.26 |
| Self-sealing ice packs | 2.85 |
| Insulation sheet | 1.46 |
| Marketing (estimate): 5 A3 posters, 100 A5 flyers | 30.00 |
| **Total fixed cost** | **146.45** |
|||
| Scenario | Contribution | Margin | Break-even |
|---|---|---|---|
| **Jacket, S$29** | S$18.00 | 62.1% | **9 units** |
| Jacket + bottle, S$39 | S$22.55 | 57.8% | 7 units |
| Scrap 30%, S$29 | S$16.31 | 56.2% | 9 units |
| Lower price, S$25 | S$14.00 | 56.0% | 11 units |
| Shop keeps 40% of S$29 | S$6.40 | 36.8% | 23 units |

::: card win small
Contribution = price − unit cost − selling costs (S$0: PayNow, hand-over). Break-even = S$146.45 ÷ contribution, rounded up. Lowest price for 50%: S$22.00 jacket, S$32.90 set; the survey named S$10–30.

Through a shop we miss the 50% goal, so we sell direct. Posters about S$3 and 100 flyers about S$15, from online listings.
:::
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A13 — One-page sales plan

| Item | Our plan |
|---|---|
| **Customer** | Court and outdoor sports players in Singapore, 1–3 h sessions, drink 1 L or more |
| **Promise** | Cold sports water, without the dispenser |
| **Awareness** | TikTok @coolanywhere_biangbiang, Facebook Coolanywhere, sports clubs and friends, then the Gala |
| **Purchase** | Google Form pre-order |
| **Model** | Direct sale: S$29 jacket, S$39 with bottle, spare cartridges planned; leaking cartridge replaced free |
| **Payment, delivery** | PayNow or bank transfer: S$5 deposit, balance on hand-over in person, December; refund if they ask |
| **Posting rhythm** | [TBC: posts per week] |
| **Goal** | 5 paid orders at 50% margin or more; 3 so far |

---

<!-- .slide: class="band annex nodoodle" -->
## A14 — Tests done, by the team

| Code | Test | On | Pass line | Result |
|---|---|---|---|---|
| **T1** | Cool-down, swirled every 5 min | v8, 5 cartridges | ≤ 15 °C in 15 min | **Met:** 14.3 °C in 15 min |
| **T2** | Cool-down, not swirled | v8, 5 cartridges | ≤ 15 °C in 15 min | **Missed:** 15.5 °C at 30 min |
| **T3** | Two gels, 40 mL in about 180 mL of water | Blue gel, white gel | Colder, sooner | From 28 °C: blue 12.9 °C in 6 min; white 19.2 °C in 18 min → **blue** |
| **T4** | Parts fit | v5–v7, mini | No wobble, no jam | Wobble and jam → snug holes, clearance |
| **T5** | Locks, carried by the bottle | v8 | Jacket lifts too | **Only when glued:** parts fall apart → redesign |
| **T6** | Bottle slides in and out | v8 | Easy by hand | Easy, but parts fall off unless glued → redesign |
| **T7** | Cartridges fit on the core | v8, ruler | Touch the wall | About 1 mm gap; **frozen: don't fit**, they expand |
| **T8** | Leak, 1 h upside down | Cartridges | No leak | **Leaks** at the clip hole → redesign |
| **T9** | 1 m drop | First unit | Nothing breaks | Passed: survived |
| **T10** | Hours at or below 15 °C | 8.5 h, 6 reads | 3 h | **Met:** 7.8 °C at 8.5 h |
| **T12** | Target player uses the jacket | v8, 1 person | 4 of 5 in under 60 s | One buyer tried it: "heavy" |

<p class="src">Also modelled in Excel (A8): M1 swirled, M2 still, M3 hours cold, M4 sticks vs jacket, M5 bottle widths.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A15 — Tests still to do

| Code | Test | Pass line (proposed) | Why |
|---|---|---|---|
| **T11** | Weigh with and without frozen cartridges | ≤ 700 g | "Too heavy": #1 reason not to buy |
| **T12** | 2–4 more target players load, close and carry it unaided | 4 of 5 in under 60 s | Only one buyer has tried it |
| **T13** | Real 2 h session with one refill | ≤ 15 °C at hour 2 and after the refill | Proves the promise |

<p class="src">T5 to T8 are repeated after the redesign.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A16 — Channel evidence

::: cols
::: fit
![TikTok profile](assets/social/tiktok.jpg)
:::
|||
::: fit
![TikTok video numbers](assets/social/crop-tiktok-metrics.jpg)
:::
|||
::: fit
![Facebook page](assets/social/facebook.jpg)
:::
|||
::: card small
**TikTok video**, 1 Dec 9:31 am: 407 views, 9 likes, 10 comments, 1 share, 0 saves, 1 new follower. Watched 5.0 s of 60.1 s; 1.46% watched it all.

**TikTok profile:** 16 followers, 3 posts.

**Facebook post:** 13 views, 1 like.

**Change:** next post is a 15–45 s cut.
:::
:::

<p class="src">Screenshots taken 2 Dec 2026, about 1 pm.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A17 — Version history

| Version | Problem found | What we did |
|---|---|---|
| **v1** · 2 Nov | Water warm in an hour | Bottle, jacket and packs as one set |
| **Detour** · 16–24 Nov | v1 too heavy, bulky, expensive | Steel sticks; dropped: felt unsafe, short cold time |
| **v2–v3** | Sticks in the drink | Jacket around the bottle; first crystal look |
| **v4** | Loose cartridges, gaps | Hinged chain, leaf springs, first full CAD |
| **v5–v6** | Hard to print and assemble | Snap-on clips, looser thread, reshaped hinge |
| **v7** · 27–28 Nov | Slow cooling, wobble, bulky | Thin face + ribs, snug holes, slim; mini to test tops |
| **v8** · by 1 Dec | Flaps fell through, cap misaligned, core came out | <mark>Hinged half domes</mark>, gem lock, one-piece core and shell |

<p class="src">A resizable version (wider opening, handle, no lock) is still being developed. Earlier prints: A10.</p>

---

<!-- .slide: class="band annex nodoodle" -->
## A18 — All dimensions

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

---

<!-- .slide: class="band annex nodoodle" -->
## A19 — Hold-time readings (T10)

| Measured at | 8:00 | 9:24 | 10:24 | 11:27 | 14:31 | 16:31 |
|---|---|---|---|---|---|---|
| Hours | 0.0 | 1.4 | 2.4 | 3.5 | 6.5 | 8.5 |
| **Water** (°C) | 28.0 | 4.7 | 4.5 | 3.9 | 5.0 | 7.8 |
| **Body** (°C) | 28.0 | 4.5 | 4.6 | 3.6 | 4.5 | 9.0 |

| Interpolated, hour | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Water (°C) | 11.4 | 4.6 | 4.2 | 4.1 | 4.5 | 4.8 | 5.7 | 7.1 |
| Body (°C) | 11.2 | 4.6 | 4.0 | 3.8 | 4.1 | 4.3 | 5.6 | 7.8 |

<p class="src">Interpolated = a straight line between the two nearest readings, not measured. Hour 1 is probably too warm: nothing was read between 8:00 and 9:24, and water cools fastest at the start (T1).</p>
