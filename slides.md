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
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-assembled.glb?v=6" alt="CoolAnywhere jacket, v8" auto-rotate rotation-per-second="25deg" camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 70deg 150%"></model-viewer>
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

have no access to a dispenser with cool water
:::

| Since Milestone 2 we heard | So we |
|---|---|
| Main worry: technical feasibility | Built a **printed prototype** and measured it |
| <mark>Too heavy or bulky</mark>: #1 reason not to buy | Slim 65 mm jacket; weight target ~ 700 g |
| Price named: **S$10–40** | **S$29** jacket only, **S$39** with bottle |

Note: Stats: Round 1 survey, 21 sports players. Reasons, price, hassle: Round 3 pre-order survey, 9 people. V1 was S$49, pre-order S$39. Also compared two cooling gels (T4), and many prints failed on the way (annex A10).

---

<!-- .slide: class="band" -->
## 02 — v8: a printed jacket that opens on top

<span class="rubric">1 · Prototype</span>

::: cols w1-2
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-assembled.glb?v=6" alt="Assembled v8 jacket" auto-rotate camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 65deg auto"></model-viewer>
:::
|||
::: fit cover hard-shadow
![Printed v8, open, with the bottle](assets/testing/v8_upclose.jpg)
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
**PETG** cartridges: tough when frozen

**PLA** shell: fast to print
:::
::: card small
### Aesthetic
**Crystal** facets

**off-white shell color** reflects the sun

**ice-blue cartridges color**: cold
:::
:::

Note: Left is the 3D model (colours, lines and top facets stylised, clips not shown), right the printed v8, open. Say it plainly: buyers decided from pictures and renders; so far one buyer has tried the printed jacket, and found it heavy. Unlocked, pulling the bottle up pushes the halves about 9 degrees apart; they close by hand, no spring. Locked, lifting the bottle lifts the whole jacket, but only when the parts are glued (T6): say so if asked.

---

<!-- .slide: class="band" -->
## 03 — Sizing

<span class="rubric">1 · Prototype</span>

::: cols w2-3
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-assembled.glb?v=6" alt="v8 jacket with its size" camera-controls disable-zoom shadow-intensity="1" interaction-prompt="none" camera-orbit="0deg 78deg auto">
<button class="hs r" slot="hotspot-1" data-position="0.03 0.15 0.062" data-normal="0 0 1"><span>18 cm tall</span></button>
<button class="hs r" slot="hotspot-2" data-position="0.02 0.06 0.066" data-normal="0 0 1"><span>14 cm wide</span></button>
</model-viewer>
:::
|||
<div class="scale"><div><i class="a4"></i><b>A4 paper</b><span>21 × 30 cm</span></div><div><i class="jacket"></i><b>Jacket</b><span>14 × 18 cm</span></div><div><i class="bottle"></i><b>500 mL bottle</b><span>6.5 × 20.5 cm</span></div></div>
:::

<p class="src">All dimensions: A18</p>

Note: Drawn to scale, jacket without the hinge. 3D colours, lines and top facets are stylised.

---

<!-- .slide: class="band" -->
## 03 — What each part does

<span class="rubric">1 · Prototype</span>

::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-parts.glb?v=1" alt="All parts of the v8 jacket" interaction-prompt="none" shadow-intensity="0" camera-orbit="0deg 78deg 2.2m" field-of-view="11.6deg" min-field-of-view="4deg" max-camera-orbit="auto auto 4m">
<button class="hs d" slot="hotspot-p1" data-position="-0.952 -0.047 0.000" data-normal="0 0 1" style="--dx:-32px;--len:60px"><span><b>Gem lock</b>lock the cap to carry</span></button>
<button class="hs u" slot="hotspot-p2" data-position="-0.936 0.070 0.000" data-normal="0 0 1" style="--dx:10px;--len:95px"><span><b>Hinge pins</b>let the halves swing</span></button>
<button class="hs d" slot="hotspot-p3" data-position="-0.897 -0.060 0.000" data-normal="0 0 1" style="--dx:95px;--len:130px"><span><b>Half domes</b>open on top for the bottle</span></button>
<button class="hs u" slot="hotspot-p4" data-position="-0.745 0.030 0.000" data-normal="0 0 1" style="--dx:0px;--len:130px"><span><b>Bottle</b>500 mL, aluminium</span></button>
<button class="hs d" slot="hotspot-p5" data-position="-0.620 -0.040 0.000" data-normal="0 0 1" style="--dx:-60px;--len:110px"><span><b>Fill plugs</b>seal the gel in</span></button>
<button class="hs u" slot="hotspot-p6" data-position="-0.526 0.050 0.000" data-normal="0 0 1" style="--dx:-40px;--len:110px"><span><b>6 cartridges</b>frozen gel cools the water</span></button>
<button class="hs d" slot="hotspot-p7" data-position="-0.420 -0.048 0.000" data-normal="0 0 1" style="--dx:-50px;--len:100px"><span><b>Clips + leaf springs</b>press cartridges onto the bottle</span></button>
<button class="hs u" slot="hotspot-p8" data-position="-0.387 0.048 0.000" data-normal="0 0 1" style="--dx:15px;--len:100px"><span><b>Clip pins</b>join the chain</span></button>
<button class="hs d" slot="hotspot-p9" data-position="-0.280 -0.066 0.000" data-normal="0 0 1" style="--dx:60px;--len:90px"><span><b>Crystal shell</b>one piece with the core</span></button>
<button class="hs u" slot="hotspot-p10" data-position="-0.100 0.064 0.000" data-normal="0 0 1" style="--dx:-20px;--len:95px"><span><b>Foam, 6 mm</b>keeps the cold in</span></button>
<button class="hs d" slot="hotspot-p11" data-position="-0.005 -0.060 0.000" data-normal="0 0 1" style="--dx:-30px;--len:95px"><span><b>Foam cover</b>closes the bottom</span></button>
</model-viewer>
:::

<p class="src">Architecture: A2</p>

Note: 3D colours and lines are stylised. Foam is drawn from its size (6 mm); every other jacket part is the real print file. Bottle shaped from a photo.

---

<!-- .slide: class="band" -->
## 04 — Swirled: 14.3 °C in 15 minutes

<span class="rubric">2 · Testing and iteration</span>

::: cols mid
::: card win
### What we test
**Test 1:** swirl the bottle every 5 min

**Test 2:** leave it still

Both: v8, 500 mL of water, 5 frozen cartridges
:::
|||
::: fit
<div class="chart" data-chart="cooling" role="img" aria-label="Water temperature by minute, tests 1 and 2 and the model"></div>
:::
|||
::: card goal
### Goal
≤ 15 °C in 15 min, swirled
<span class="badge">Goal met</span>
:::
::: fit hard-shadow
![Test 1: water and cartridge temperature](assets/testing/T1-temperature.jpg)
:::
:::

<p class="src">Readings: A8 · All tests: A14, A15</p>

Note: Test 2 missed the goal: 15.5 °C at 30 min. Only its end was read; the dotted line joins it to test 1's start.

---

<!-- .slide: class="band" -->
## 04 — Still 7.8 °C after 8 hours

<span class="rubric">2 · Testing and iteration</span>

::: cols mid
::: card win
### What we test
**Test 3:** leave the bottle in the jacket for 8 hours and watch the temperature
:::
|||
::: fit
<div class="chart" data-chart="hold" role="img" aria-label="Water temperature over 8 hours"></div>
:::
|||
::: card goal
### Goal
≤ 15 °C for 3 hours
<span class="badge">Goal met</span>
:::
:::

<p class="src">Readings: A19</p>

Note: The dashed first 30 minutes are test 1's curve. Times are rounded down to the whole hour.

---

<!-- .slide: class="band" -->
## 04 — What failed, and what changes

<span class="rubric">2 · Testing and iteration</span>

::: cols
::: fit hard-shadow
![T4: gel 1 at 6 minutes](assets/testing/T4-gel1.jpg)
:::
|||
::: fit hard-shadow
![T4: gel 2 at 18 minutes](assets/testing/T4-gel2.jpg)
:::
|||
::: fit hard-shadow
![T5: fitting the printed parts](assets/testing/T5-fit.jpg)
:::
:::

| Test | Found | Next |
|---|---|---|
| **T4** Two gels, 40 mL in about 180 mL of water | From 28 °C: blue gel 12.9 °C in 6 min, white gel 19.2 °C in 18 min | <mark>Blue gel chosen</mark> |
| **T6, T7** Lock, bottle in and out | Both work, but **only when glued** | Redesign the joints |
| **T8** Cartridges fitting | Bottle can't fit when cartridges are frozen with clip attached | Leave room for freezing |
| **T9** Leak | Leaks at the clip hole, probably a print problem | Redesign the hole, test again |

<p class="src">All tests: A14, A15</p>

Note: Left to right: T4 blue gel, T4 white gel, T5 fitting the parts. We redesign while the parts are on their way.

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
## 06 — v1 to v4: from a heavy set to a jacket

<span class="rubric">2 · Testing and iteration</span>

::: cols
::: fit
![v1 design](assets/v1.4-design.jpeg)
:::
::: card small
### v1
First iteration, only idea

Bottle, jacket and frozen packs as one set
:::
|||
::: fit
![v3 look](assets/versions/v3.png)
:::
::: card small
### v2–v3
**Asked:** lighter, cheaper, nothing in the drink

**Changed:** jacket around your own bottle
:::
|||
::: fit
![v4 model](assets/versions/v4.png)
:::
::: card small
### v4
**Problems:** loose cartridges, gaps to the bottle

**Changed:** hinged chain, pressed on by springs
:::
:::

<p class="src">Every problem and fix: A17 · Who asked what: A6, A7</p>

Note: Between v1 and v2: cooling sticks, dropped (felt unsafe, cold for far less time).

---

<!-- .slide: class="band" -->
## 06 — v5 to v8: print, test, fix, repeat

<span class="rubric">2 · Testing and iteration</span>

::: cols
::: fit cover
![v5 print: cartridge and clip](assets/versions/v5.jpg)
:::
::: card small
### v5: first 3D printed version
**Our test:** hard to put together

**Changed:** clips snap on, taller cartridges
:::
|||
::: fit cover
![v6 print: shell and screw cap](assets/versions/v6.jpg)
:::
::: card small
### v6
**Our test:** cap too tight, pins don't fit

**Changed:** looser thread, new hinge
:::
|||
::: fit cover
<video src="assets/versions/v7-mini.mp4" poster="assets/versions/v7-mini.jpg" controls muted loop playsinline preload="metadata"></video>
:::
::: card small
### v7 + mini
**Customer asked:** less bulky, easier to open

**Changed:** slimmer jacket, replaced twisting mechanism with hinge open for the cap
:::
|||
::: fit cover
![Printed v8, open](assets/testing/demo_vid.mp4)
:::
::: card small win
### v8
**Customer asked:** should be easy to carry

**Changed:** added a lock, will redesign to prevent leaking next
:::
:::

<p class="src">Every problem and fix: A17 · Who asked what: A6, A7</p>

Note: All photos are our prints. v8 still needs glue, leaks at the clip hole, and frozen cartridges don't fit.

---

<!-- .slide: class="band" -->
## 07 — Who we sell to, and where

<span class="rubric">3 · Sales and promo</span>

::: cols
::: card
### Customer
Court and outdoor sports players
:::
::: card win
### Channel
**TikTok + Facebook**

Google Form for pre-order deposit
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
<p>10</p>

comments
:::
::: card
### From data to plan
1. Pics have a lot less views, so we will post more videos
2. Cut 60 s to 15–45 s
3. DM people who commented

No pre-order from posting so far
:::
:::

<p class="src">Sales plan: A13 · Evidence: A16</p>

Note: Screenshots 2 Dec, 1 pm; comments include our own replies. Survey: Round 1, 21 players.

---

<!-- .slide: class="band" -->
## 07 — What we sell

<span class="rubric">3 · Sales and promo</span>

::: cols w1-2
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-exploded.glb?v=6" alt="Jacket and spare cartridges" auto-rotate camera-controls disable-zoom shadow-intensity="1" camera-orbit="20deg 75deg auto"></model-viewer>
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

Note: A spare set costs us about S$4.45 (PETG, scrap, gel), so about S$9 would keep 50%. The resizable version is still being developed. All three deposits are for the S$39 set. The leak itself is being designed out (T9).

---

<!-- .slide: class="band" -->
## 08 — Promotional materials

<span class="rubric">3 · Sales and promo</span>

::: cols
::: fit
<video src="assets/social/promotional_video.mp4" poster="assets/social/video-still.jpg" controls playsinline preload="metadata"></video>
:::
<p class="cap">Video</p>
::: fit
![Functional diagram](assets/product-diagram.png)
:::
<p class="cap">Functional diagram</p>
|||
::: fit
![Storyboard, six frames](assets/storyline.jpg)
:::
<p class="cap">Storyboard</p>
::: fit
![Promo poster](assets/poster.png)
:::
<p class="cap">Poster</p>
|||
::: fit
![Mood board](assets/moodboard.png)
:::
<p class="cap">Mood board</p>
:::

Note: The video is a 60 s draft. Video, storyboard, diagram and poster show an earlier concept jacket, not v8.

---

<!-- .slide: class="band" -->
## 09 — Making 5–50 units: printer time limits

<span class="rubric">4 · Manufacturing</span>

::: cols
::: card win
### Make
- **21.5 h** and 512 g per jacket
- Printed snap pins; v8 needs glue (T6)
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
- Every unit: T6, T7, T9
- Each batch: 1 m drop (T10)
- **Redesign now:** leak, glue, frozen fit
:::
:::

<div class="chart gantt" data-chart="gantt" role="img" aria-label="Plan to the Gala, 2 to 18 December"></div>

<p class="src">Print plan: A9 · BOM and suppliers: A3 · Risks: A5</p>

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
**Claude:** transcripts, calculate thermal model, 3D modeling with OpenSCAD, slides

**ChatGPT:** concept images

**Kling AI:** Demo video

**Google Flow:** Promotional video

**Gemini:** Note ideas
:::
|||
::: card side
### Ethics
- **Authorship:** AI generates ideas; our team selects, modifies, and tests before implementation

- **Privacy:** All PII, including team names, is manually removed before sharing with AI

- **Bias:** Surveyed 23 sport players, but a small sample and one hands-on user limit representation

- **Safety:** User safety and concerns come before AI suggestions; only the bottle touches drinking water

- **Environment:** Reusable design; smaller prototype models are used for testing to reduce 3D printing waste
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
**Met, when swirled:** 14.3 °C in 15 min. Goal was ≤ 15 °C within 15 min. The 3 h hold is met too: 7.8 °C after 8 h (T3).
:::

---

<!-- .slide: class="band annex nodoodle" -->
## A2 — Architecture schematic

::: cols
::: fit
<model-viewer environment-image="assets/studio.hdr" exposure="0.6" shadow-softness="0.8" src="assets/v8-final-exploded.glb?v=6" alt="Exploded v8 jacket" camera-controls disable-zoom shadow-intensity="1" camera-orbit="30deg 75deg auto"></model-viewer>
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
| Cartridge leaks: found at the clip hole (T9) | High | High | [TBC] | Redesign the hole; test every unit; replace leaking cartridges free |
| Parts fall apart without glue (T6, T7) | High | High | [TBC] | Redesign the joints; glue v8 until then |
| Frozen cartridges expand and don't fit (T8) | High | High | [TBC] | Leave room for freezing |
| Unit cost over the price limit | Med | Med | [TBC] | Weekly BOM review; get the real packaging price |
| Depositor wants the old design | Med | Low | [TBC] | Message with new design; refund if they ask |

---

<!-- .slide: class="band annex nodoodle" -->
## A6 — Feedback log

| Who | Saw | Said | Action |
|---|---|---|---|
| B1 | v4 images | Doesn't want to twist the cap every time | Hinged half domes, no cap |
| B2 | Images | Fears leaking | Fill plug, leak test; clip hole leaks, redesign (T9) |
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
| 3 | **B2:** fears leaking | Fill plug; leak test found a leak at the clip hole, redesign | T9 |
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
| **T1 measured, swirled** (°C) | 28.6 | 24.5 | 20.3 | **14.3** | 10.4 | 7.0 | 6.0 |
| **T2 measured, still** (°C) | – | – | – | – | – | – | 15.5 |
| M1 model, swirled (°C) | 30.0 | 25.0 | 21.2 | 18.3 | 16.0 | – | – |
| M2 model, still (°C) | 30.0 | 26.0 | 22.8 | 20.2 | 18.0 | – | – |

::: card small
**Read it fairly:** swirled every 5 min. 14.3 °C is the thermometer in the photo; T2 has only its end reading; an earlier log read 22.5, 18.8 and 15.5 °C at 10, 15 and 20 min. The model starts 1.4 °C warmer and uses 6 cartridges, the test 5. The model said 23 min to 15 °C. **T2**, not swirled: 15.5 °C at 30 min; the model said 15 °C at 29. No no-jacket control was run.
:::
|||
| Bottle (model, still) | Reaches 15 °C |
|---|---|
| 65 mm | 29 min |
| 70 mm | 31 min |
| 75 mm | 43 min |
| 80 mm | 67 min |

::: card small
**Contact sets speed:** we measured about 1 mm of gap (T8); 0.5 mm of air nearly doubles the time (model).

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
<p class="cap">v1 design</p>
|||
::: fit
![v4 render](assets/v10-sleeve-3d.png)
:::
<p class="cap">v4 render</p>
|||
::: fit
![v5 print](assets/versions/v5.jpg)
:::
<p class="cap">v5 print</p>
|||
::: fit
![v7 mini](assets/versions/v7-mini.jpg)
:::
<p class="cap">v7 mini</p>
:::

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
| **Payment, delivery** | PayNow or bank transfer: S$5 deposit, balance on deliver in person, December; refund if they ask |
| **Posting rhythm** | [TBC: posts per week] |
| **Goal** | 5 paid orders at 50% margin or more; 3 so far |

---

<!-- .slide: class="band annex nodoodle" -->
## A14 — Tests done, by the team

| Code | Test | On | Pass line | Result |
|---|---|---|---|---|
| **T1** | Cool-down, swirled every 5 min | v8, 5 cartridges | ≤ 15 °C in 15 min | **Met:** 14.3 °C in 15 min |
| **T2** | Cool-down, not swirled | v8, 5 cartridges | ≤ 15 °C in 15 min | **Missed:** 15.5 °C at 30 min |
| **T3** | Stays cold | 8 h | ≤ 15 °C for 3 h | **Met:** 7.8 °C at 8 h |
| **T4** | Two gels, 40 mL in about 180 mL of water | Blue gel, white gel | Colder, sooner | From 28 °C: blue 12.9 °C in 6 min; white 19.2 °C in 18 min → **blue** |
| **T5** | Parts fit | v5–v7, mini | No wobble, no jam | Wobble and jam → snug holes, clearance |
| **T6** | Locks, carried by the bottle | v8 | Jacket lifts too | **Only when glued:** parts fall apart → redesign |
| **T7** | Bottle slides in and out | v8 | Easy by hand | Easy, but parts fall off unless glued → redesign |
| **T8** | Cartridges fit on the core | v8, ruler | Touch the wall | About 1 mm gap; **frozen: don't fit**, they expand |
| **T9** | Leak, 1 h upside down | Cartridges | No leak | **Leaks** at the clip hole → redesign |
| **T10** | 1 m drop | First unit | Nothing breaks | Passed: survived |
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

<p class="src">T6 to T9 are repeated after the redesign.</p>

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
## A19 — Hold-time readings (T3)

| About hour | 0 | 1 | 2 | 3 | 6 | 8 |
|---|---|---|---|---|---|---|
| **Water** (°C) | 28.0 | 5.0 | 4.5 | 3.9 | 5.0 | 7.8 |

<p class="src">Times rounded down to the whole hour; hour 1 rounded from 4.7 °C.</p>
