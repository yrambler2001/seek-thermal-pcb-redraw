# G3 width and rules survey ws1: S206_full (PCB2435) and S304_full (PCB2436), step 5a, 2026-12-02

Agent ws1 (Opus), report only: no board file changed, nothing drawn, nothing committed. Brief `S_g3w_common.md`
(scratchpad) + the ws1 points. Scripts `work/sensors/g3w/ws1/` (`wm.py` = measure.py's own profile / Otsu code called
in-process; `spots.py` narrowest-direction widths / gaps at chosen points, `fcal.py` / `bmcal.py` same-trace
calibrations, `rings.py` / `ringstat.py` ring and clearance circles at every via, `pb.py` pull-backs, `spokes.py`,
`crops.py`; the spot lists `spots_*.txt`, `spec_*.txt` and outputs `out_*.txt`, `rings_*.json` beside them). Crops
`work/sensors/views/g3w/` (list at the end). All values mil; **raw** = as read on the photo (Otsu of a +-4-6 mil window
unless a threshold is named), **design** = raw + the photo's offset (for gaps: corrected per edge, values given).
Every point was chosen by eye on crops; no copper was traced by a script.

## Method in one paragraph

Widths are the narrowest cut through the chosen point (measure.py `width` without `--angle`, +-5-6 mil window) on
straight runs; gaps the dark plateau through a point in the gap. The offsets are calibrated on **the same feature seen
two ways**: (a) the F.Cu fan traces run on, bare, into the bond lands' mask window (S206_full x 270-281, S304_full x
264-270): the same trace masked and bare, a few mil apart; (b) the F pour's outer edge is bare (gold / cream mask
opening) on part of a side and masked on the rest of the same straight edge; (c) the TH1 / TH2 pads are bare gold on
F and sanded on B; (d) B.Mask (the unsanded component side) against B.Cu (sanded) on the same traces and edges;
(e) the via rings (vias.yaml sizes, themselves the sanded B ring). Bare gold reads like the sanded face (TH pads
+0.22 / -0.13 / +0.26; pour edge 21.95 vs 21.9 and 19.55 vs 19.55), so **bare F features and B.Cu need no offset**;
the masked readings do.

**Settled: "a trace reads ~1 mil wider through the mask".** The mask's white rim (the meniscus) lies *outside* the
copper edge (profiles: the sanded edge of the same B trace sits at the inner side of the B.Mask rim). On the **green**
mask (S206_full) at Otsu a masked F trace reads **+0.85** (0.61..1.02; 5 traces, 17 masked / 20 bare spots) wider than
its bare tail; B.Mask vs B.Cu is erratic at Otsu (-0.06 where the rim's dark line splits it off, +1.0..1.24 where it
merges). On the **blue** mask (S304_full) Otsu cannot read a masked trace at all (the teal copper body, ~115 grey, is
below Otsu: it returns one highlight, 1.0-1.5); the envelope at a fixed thr 95 reads **+2.33** (2.15..2.47; 8 traces,
44 masked / 32 bare spots), B.Mask's envelope +2.18 the same. So "~1 mil" holds only for the green mask at Otsu; the
rings are not a trace calibration on either board (S206_full ring +0.37-0.42, S304_full +1.0 Otsu / +1.75 thr 95). A
masked **pour edge** reads into the gap by the rim: +1.1 (S206_full F, green vs gold top edge), +1.4 (S304_full F, teal
vs cream top edge), +0.85-0.9 (B.Mask vs B.Cu, both boards).

---

## S206_full (PCB2435 REV3; + A = B)

### 1. Per-photo offsets

| Photo | Feature (decided size) | Raw (n) | Offset | Use |
|---|---|---|---|---|
| B.Cu (sanded) | via ring S 15.1 / L 18.6 | 15.01 (14.81-15.40, n 17) / 18.17 (n 1; relief-lens rings 18.5-18.75, n 5) | +0.09 / ~0 | **traces +0.09** (rings and TH pads agree; the sanded face is the reference of vias.yaml) |
| B.Cu | TH pads 60.5 (frame) | 60.46 / 60.32 | ~+0.1 | - |
| F.Cu masked (Otsu) | the same fan traces bare in the window | masked 3.73 / bare 2.85 (per trace +0.61..+1.02) | **-0.85** | **masked F traces and spokes** |
| F.Cu masked (Otsu) | via ring S 15.1 | 15.52 (14.97-16.24, n 23); F - B paired +0.37 (n 9) | -0.42 | rings / via positions only |
| F.Cu masked | pour edge (same straight edge bare vs masked) | top 20.83 masked / 21.95 bare | **+1.1 outward** (pull-backs and pour gaps on masked F) | masked pour edges |
| F.Cu bare (gold) | TH1 pad 60.5; bond lands (3.84, decided bare) | 60.54 | 0 | bare tails, lands, gold pour edges |
| B.Mask (Otsu) | ring S 15.1 / same traces as B.Cu | 15.34 (n 4) / trace -0.06 or +1.0-1.24 | - | not used for widths (erratic) |

### 2. Width classes (straight runs; design = raw + offset)

| Face | Class | Spots / groups | Raw | Design | Proposal |
|---|---|---|---|---|---|
| B.Cu | thin | 38 / 13 (R3 fan B10-B13, R3 -> J1 B14 B15 B17 B19, J1 -> P3 B14-B22) | 2.59 (2.16-2.94, sd 0.17); R3 fan 2.55, J1 -> P3 2.63 | 2.68 | **0.07 mm (2.76)**, fits -0.08 |
| F.Cu | thin | bare tails 34 / 7 traces (F3-F7, F12, F13); masked 22 / 7 (F2, F4-F8, F12) | bare 2.85 (2.49-3.07); masked 3.73 (2.74-4.33) | 2.85 / 2.88 | **0.07 mm (2.76)**, fits +0.1 |
| B.Cu | wide | 11 / 3 (U2's U-trace B3, the CAM_VCC21 / 2 rails B5, B7) | 8.60 (8.30-9.06, sd 0.20) | 8.69 | **0.22 mm (8.66)**, fits +0.03 |
| F.Cu | wide | none (F's wide copper is pour) | - | - | - |
| B.Cu | spoke (vias, P3.2 / P3.24, J1.1 / J1.12, V014's single W spoke) | 30 via spokes / 8 vias + 5 pad spokes | 4.38 (4.02-5.40); pads 3.88-4.50 | 4.47 | **0.11 mm (4.33)**, fits +0.14 |
| F.Cu | spoke (masked) | 36 / 10 vias | 5.70 | 4.85 | 0.11 mm (reads +0.5: the rim on both spoke edges) |

- **Not B's set**: B's 0.11 / 0.19 / 0.25 mm does not fit (thin reads 2.6-2.9, not 4.3; no 0.19 class; wide 8.7 not
  9.8). The spokes happen to be 0.11 mm.
- **Own width**: the short strip C9.1 - V003 - U2.1 (B2, x 577-586, y 64-84): 9.17 / 10.37 / 10.27 / 9.28 raw
  (median 9.8) = 0.25 mm (9.84) own width, or an area for step 6 (it runs ring to land, ~20 long). No other trace is
  outside the classes.
- **No neck-down at the die**: the fan's bare tails (2.85) equal the masked runs corrected (2.88); the traces widen
  only in the last ~3 mil into the lands (3.0 at 278, 3.5 at 279.5, land 3.84). B's 0.1 mm neck-down does not apply.
- The R3 fan reads 0.08 narrower than the J1 -> P3 traces: one class.

### 3. Gaps (smallest, design)

| Face | Pair | Raw (n) | Design | Where |
|---|---|---|---|---|
| B.Cu | trace - trace | >= 11 (J1 -> P3 11.0-13.1; R3 fan ~17) | >= 11 | no tight pair on this board |
| B.Cu | trace - via ring | 6.20-6.93 (n 6) | **6.2** | V015-B15, V023-B18 / B20, V031 / V037-B22, V011-B14 |
| B.Cu | trace - land | not tight (traces leave lands end-on; >= ~10) | - | - |
| B.Cu | pour - trace | 8.13-8.92 (n 6) | **8.4** (min 8.1) | R3 fan's outer traces |
| B.Cu | pour - land | 7.3, 7.85 (C1.1, C5.1 to the GND strip) | **7.6** (min 7.3) | left cap column |
| B.Cu | pour - via ring (other net) | S 9.46-9.64 (n 6) / L 8.82 (n 1) | **S 9.5 / L 8.8** | V010, V043, V044, V054-V056 / V057 |
| B.Cu | pour - TH pad | 8.75 / 8.85 | 8.8 | TH1 / TH2 (clearance d 78.0) |
| F.Cu | trace - trace | bare tails: pitch 9.02 - 2.85 | **6.2** | at the bond lands; masked runs 5.1 raw -> ~6.0 |
| F.Cu | land - pour (die strip) | 10.9 (bare, n 5) | 10.9 | bond land ends 294.0 -> the gold strip at ~305 |
| F.Cu | pour - via ring S | 8.12 (7.95-8.47, n 13) | **9.4** (+0.21 ring, +1.1 rim) | = B |

### 4. Pour rules

- **Pull-back** (B.Cu sanded, gradient / threshold crossing, clean positions): **top 21.9** (21.7-22.15, n 5), **left
  22.2** (22.15-22.6, n 5), **right 24.55** (23.75-24.9, n 5), **bottom 24.6** (24.05-24.75, n 5). F.Cu: the bare gold
  parts read top 21.95, bottom 24.2, right 24.4-24.6 (= B); the masked green parts read 20.8 / 23.8 / 22.2-22.9 and
  agree after +1.1 (+-0.4). **One pull-back per side, the same on both faces.**
- **Corner arcs**: R **56.6** (B TL 56.56 centre (78.49, 78.32); B BR 56.81; F BR bare 56.47), tangent to the side lines
  (not concentric with the outline's R 80.03 corners).
- **Via reliefs, both faces**: 4 spokes N / E / S / W where copper lies beyond (the x 175 column E / W only, as the
  method survey), spoke 0.11 mm; relief outer d **L 39.7** (39.21-39.85, n 5) / **S 37.6** (37.53-37.84, n 3) ->
  gap L 10.55 / S 11.25 (F masked 37.5 / 35.85 +2.2 = 39.7 / 38.05: = B). Solid: the 9 unnumbered vias, H1-H3.
- **The original's clearances are hole-based**: isolated d = drill + 27.9 (S 6.0 -> 33.9, L 7.9 -> 35.8), relief
  d = drill + 31.7 (S 37.6, L 39.7). With rings S 15.1 / L 18.6 that is clearance S 9.4 / L 8.6 and relief gap
  S 11.25 / L 10.55: **one rule per via type** (KiCad: custom rules by via drill), or one value per layer if the user
  prefers (then L vias come out 0.8 wide / 0.7 tight).
- **Pads**: R5.1 4 corner gaps (method survey); P3.2 / P3.24 / J1.1 / J1.12 single spokes of the spoke class; the cap
  pads 2 joined to the GND strip by necks.
- **Pour minimum width**: the GND strip x ~134.5 is 1.5-2.2 (section 5); otherwise the pour's necks are >= 4.

### 5. Thin necks and slivers (to the user; crop `S206_full_necks.png`)

| Id | Layer | Where | Raw | Design | What |
|---|---|---|---|---|---|
| N206-1 | B.Cu | GND strip x ~134.5, y 300-520, between the cap columns, side links to C*.2 | 1.50-2.22 (median ~1.9, n 9 clean) | ~2.0 | a pour strip narrower than the thin class (B's N1 kind) |
| N206-2 | B.Cu | no-net fleck at (96.5, 428.5) beside R2 | 2.2 x 4.5 | - | copper island, joins nothing (residue or design) |
| N206-3 | F.Cu | pour tip into V015 / V022's merged clearance, (549-553, 336-340) | 1.2-1.8 masked | ~0.4-1.0 | a hairline pour tip (rule-made between clearances) |
| N206-4 | B.Cu | dead-end pour stub beside U2.3, x 622-628, y 103-143 | 4.7-6.1 | same | pour finger touching nothing (above thin; listed as odd) |

---

## S304_full (PCB2436 REV3; + A = C)

### 1. Per-photo offsets

| Photo | Feature (decided size) | Raw (n) | Offset | Use |
|---|---|---|---|---|
| B.Cu (sanded) | via ring S 15.5 / L 18.5 | 15.53 (15.09-15.85, n 21) / 18.56 (n 4) | -0.03 / -0.06 | **traces -0.03 (~0)** |
| B.Cu | TH pads (61.0 / 60.4) | 61.03 / 60.44 | 0 | - |
| F.Cu masked (thr 95 envelope) | the same fan traces bare in the window | env 5.31 / bare 2.96 (per trace +2.15..+2.47) | **-2.33** | **masked F traces and spokes, read at thr 95** |
| F.Cu masked (Otsu) | traces | 1.0-1.5 (one highlight) | not usable | - |
| F.Cu masked | via ring S 15.5 | Otsu 16.73 (n 14) / thr 95 17.25 (n 30); F - B paired +1.00 | -1.23 / -1.75 | rings only |
| F.Cu masked | pour edge (top: teal vs cream, same line) | 18.15 / 19.55 | **+1.4 outward** | masked pour edges |
| F.Cu bare (cream / gold) | TH pads; bond lands (4.26, decided bare) | 60.90 / 60.70 | 0 | bare tails, lands, cream pour edges |
| B.Mask | traces (env thr 90) / rings | +2.18 (1.30-2.64, n 10) / +0.52 | - | confirms F's blue-mask bias |

### 2. Width classes

| Face | Class | Spots / groups | Raw | Design | Proposal |
|---|---|---|---|---|---|
| B.Cu | thin | 72 / 29 (fan B6, B8-B19; B7; TP chains, P3 field verticals, top bundle, bottom U-traces, comb) | 2.60 (2.11-3.15, sd 0.23); fan to L1-L3 2.46, the rest 2.73 | 2.57 (fan 2.43, rest 2.70) | **0.07 mm (2.76)**, fits -0.19 (fan -0.33, rest -0.06) |
| F.Cu | thin | bare tails 32 / 8 traces; masked 44 / 8 | bare 2.96; env 5.31 | 2.96 / 2.98 | **0.07 mm**, fits +0.2 |
| B.Cu | wide | 8 / 2 (R2.8 -> V058 B43; U2.4 -> TP6 B5) | 8.63 (8.53-9.03) | 8.60 | **0.22 mm (8.66)**, fits -0.06 |
| B.Cu | own | 6 / 1 (B41, V034 -> R2.6, x 88-95) | 6.65 (6.49-7.05) | 6.62 | **0.17 mm (6.69) own width** |
| B.Cu | spoke | 14 / 4 vias | 4.47 (4.17-5.50) | 4.44 | **0.11 mm (4.33)** |
| F.Cu | spoke (env thr 95) | 12 / 6 vias | 6.95 | 4.62 | 0.11 mm |

- **No mid class**: the method survey's "mid 2.9-3.8" were diagonal runs cut vertically (L3 -> P3 U-traces 3.32 /
  3.78 at x 600 = 2.35 / 2.67 across) and TP3's flare (4.48; the trace beyond reads 2.74). R1.2 -> TP3's neck 2.66-2.71
  and the GND comb's P3.4 -> P3.6 link 2.44-2.59 are **thin** (plain thin tracks, as the G3 page settled).
- **C's 3 / 9 mil**: 3 is 0.43 above the B fan and 0.02-0.27 above the rest; 9 is 0.4 above the wide traces. It fits
  worse than 0.07 / 0.22 mm on every face.
- The fan to L1-L3 reads 0.27 narrower than the board's other thin traces (no step along any trace; the fan crosses
  the middle of the sanded face): one class, noted.
- **Own widths**: B41 (6.7); the short strip C9.1 - V005 - U2.1 (B3, x 580-593): 9.11-10.20 raw (y 64-72; 11.5-15.7
  into C9.1) ~ 0.25 mm own width or an area, as S206_full's B2.
- **No neck-down at the die** (bare tails 2.96 = masked corrected 2.98; widening into the lands from x ~267.5).

### 3. Gaps (smallest, design ~ raw)

| Face | Pair | Raw (n) | Design | Where |
|---|---|---|---|---|
| B.Cu | trace - trace | 4.69-4.97 (n 4); 5.4-5.8 (n 3); bundle 7.0-7.2 | **4.7** | P3 field: the comb's x 621.9 vs B23's x 629.6; x 627.9 / 635.6 at y 230 |
| B.Cu | trace - land | 4.77 / 4.87 | **4.8** | the comb trace x 621.9 vs P3.8 / P3.12's right ends |
| B.Cu | trace - via ring | 5.10; 7.07 / 8.05 | **5.1** | V023 vs B7 (TP3 -> P3.8) |
| B.Cu | pour - trace | 7.88-8.08 (n 4); 5.92 / 6.91 (one tapering channel) | **7.9** (min 5.9) | fan's outer traces; B6 (V012 -> R1.1) under the pour bar |
| B.Cu | pour - land | 7.65 / 7.85 | **7.75** | C1.1 / C5.1 to the GND strip |
| B.Cu | pour - via ring S | 8.30-8.47 (n 4); 9.2-9.3 (V057, V010) | **8.4** | V013, V033, V056, V062 |
| B.Cu | pour - TH pad | 7.6 / 8.7 | 7.6-8.7 | TH2 / TH1 |
| F.Cu | trace - trace | bare tails: pitch 9.45 - 2.96 | **6.5** | at the bond lands (masked fan pitch >= 9.4) |
| F.Cu | land - pour (die strip) | 8.5 (bare) | 8.5 | land ends 284.0 -> the 6-wide strip at 292.6 |
| F.Cu | pour - via ring S | Otsu 7.16 (n 3) / thr 95 6.72 (n 6) | ~8.4-9.2 (rim and ring corrections uncertain) | B's 8.4 applies |

### 4. Pour rules

- **Pull-back** (B.Cu): **top 19.55** (19.3-19.75, n 9), **left 26.0** (25.4-26.7, n 6), **right 23.6** (22.8 at
  y 120-170 .. 24.05 at y 450-560, n 5), **bottom 26.15** (26.9 at x 250 .. 25.65 at x 600, n 8; a 0.2 deg tilt).
  F.Cu bare cream parts: top 19.5-19.65, right 23.1-23.35, bottom 25.8-26.1 (= B); masked teal parts agree after +1.4.
  **One pull-back per side, the same on both faces.**
- **Corner arcs**: R **~56** (B TL 55.78 centre (81.75, 75.62), F BR bare 56.50), tangent to the sides.
- **Via reliefs**: 4 spokes N / E / S / W (3 where a side has no copper: V021 E / S / N), spoke 0.11 mm; relief outer d
  **L 39.5** (39.02-39.78, n 3) / **S 37.7** (n 1) -> gap L 10.5 / S 11.1. Hole-based again: relief d = drill + 30.9
  (S 6.9, L 8.6); isolated d = drill + 25.4 (S 32.3) -> clearance S 8.4.
- Field vias solid (V001-V003, V060 / V063 / V065 / V066); P3.MP tabs merged with their vias; cap pads 2 joined to the
  GND strip (x ~130) by side necks; TP2 / TP17 keyholes to TH2 / TH1.
- **Pour minimum width**: the GND strip x ~130: 2.85-3.49 (median 3.2); the U2.2 neck 1.0-1.7 (section 5).

### 5. Thin necks and slivers (crop `S304_full_necks.png`)

| Id | Layer | Where | Raw | Design | What |
|---|---|---|---|---|---|
| N304-1 | B.Cu | U2.2 to the band below it, (618-620, 83-84) | 1.0-1.7 (wmin 1.34) | ~1.3 | a hairline copper neck between two clearances (U2.2 is joined to U2.5 anyway) |
| N304-2 | B.Cu | GND strip x ~129.8, y 315-485, side spokes to C*.2 | 2.85-3.49 (median 3.2, n 11) | 3.2 | a pour strip at about the thin class (B's N1 kind) |
| N304-3 | F.Cu | pour tongue neck at (559.5, 322) between two clearances | env 5.4-6.0 | ~3.1 | rule-made pour neck |
| (thin) | B.Cu | comb link P3.4 -> P3.6 (573.6, 249-255) | 2.44-2.59 | 2.5 | a plain thin track (settled) |
| (thin) | B.Cu | R1.2 -> TP3 (425.5-427, 167.8) | 2.66-2.71 | 2.7 | a very short thin link |

---

## 6. Sister comparison (S206_full PCB2435 / S304_full PCB2436)

**Shared (within the noise):**
- **Width classes**: thin 2.68 / 2.57 (B), 2.85 / 2.96 (F) -> both **0.07 mm**; wide 8.69 / 8.60 -> both **0.22 mm**;
  spokes 4.47 / 4.44 -> both **0.11 mm**; the U2 strip 9.8 / 9.7 -> both ~0.25 mm own width. No neck-down at either die.
- **The pour outline is one shape**: outline minus the per-side pull-backs = **681.8 x 600.2** (S206_full) and **683.1 x
  600.7** (S304_full), corner R 56.6 / ~56. The boards were routed around it differently (S304_full's outline is 4.1
  wider and 3 mil off-centre in y), so the per-side pull-backs differ (T/L/R/B 21.9/22.2/24.55/24.6 vs
  19.55/26.0/23.6/26.15) while the copper rectangle is the same (~0.6 mm, 23.6 mil, inside a CAD outline the size of
  S206_full's).
- **Relief gaps**: S 11.25 / 11.1, L 10.55 / 10.5 (relief d = drill + 31.7 / 30.9); 4 orthogonal spokes; solid field
  vias; the same pad treatment (cap pads 2 on a GND strip with side links, P3.MP tabs on vias, single spokes on lands).
- **Pour - land**: 7.6 / 7.75.
- **Both faces follow one rule set per board**: F (bare readings or corrected masked) = B for widths, pull-backs,
  reliefs and via clearance (S206_full F via clearance 9.4 vs B 9.5; relief d 39.7 / 38.05 vs 39.7 / 37.6).

**Per board:**
- **Isolated via clearance**: S206_full S 9.5 / L 8.8 vs S304_full S 8.4 (the via types differ too: S206_full drills
  6.0 / 7.9 vs 6.9 / 8.6; hole-based isolated d = drill + 27.9 vs + 25.4).
- **Pour - trace**: 8.4 (min 8.1) vs 7.9 (min 5.9 at one tapering channel).
- **Trace - trace / land / ring**: S304_full has tight pairs (4.7 / 4.8 / 5.1) in its P3 field; S206_full has none
  (>= 11 / ~10 / 6.2).
- **Own widths**: S304_full B41 6.7 (S206_full's same rail B5 is wide, 8.7).
- **The GND strip** by the cap columns: 1.5-2.2 (S206_full) vs ~3.2 (S304_full).
- F masks differ (green vs blue): offsets -0.85 at Otsu vs -2.33 at thr 95.

## Proposal tables

### S206_full

| Layer | Offset (raw -> design) | Classes (design) | Clearances (design) | Pour pull-back | Reliefs | Own widths |
|---|---|---|---|---|---|---|
| F.Cu | traces / spokes -0.85 (Otsu, masked); bare 0; masked pour edges +1.1 out; rings -0.42 | thin **2.76 (0.07 mm)**; spokes 4.33 (0.11 mm) | trace-trace 6.2; land-pour (die strip) 10.9; pour-via S 9.4 (as B) | T 21.9 / L 22.2 / R 24.55 / B 24.6 (as B), R 56.6 | 4 spokes N/E/S/W 4.33; relief d S 37.6 / L 39.7 (gap 11.25 / 10.55); 9 field vias + H1-H3 solid | - |
| B.Cu | +0.09 (sanded) | thin **2.76 (0.07 mm)**; wide **8.66 (0.22 mm)**; spokes **4.33 (0.11 mm)** | trace-ring 6.2; trace-trace >= 11; pour-trace 8.4; pour-land 7.6; pour-via S 9.5 / L 8.8 (= drill + 27.9 isolated); pour-TH 8.8 | T 21.9 / L 22.2 / R 24.55 / B 24.6, R 56.6 tangent | as F; R5.1 4 corner gaps; P3.2 / P3.24 / J1.1 / J1.12 single spokes | B2 strip C9.1-V003-U2.1 9.84 (0.25 mm) or area; GND strip x 134.5 ~2.0 (pour, N206-1) |

### S304_full

| Layer | Offset (raw -> design) | Classes (design) | Clearances (design) | Pour pull-back | Reliefs | Own widths |
|---|---|---|---|---|---|---|
| F.Cu | traces / spokes -2.33 (envelope at thr 95, masked; Otsu unusable); bare 0; masked pour edges +1.4 out; rings -1.75 (thr 95) / -1.23 (Otsu) | thin **2.76 (0.07 mm)**; spokes 4.33 | trace-trace 6.5; land-pour (die strip) 8.5; pour-via ~8.4 (as B) | T 19.55 / L 26.0 / R 23.6 / B 26.15 (as B), R ~56 | 4 orthogonal spokes 4.33; relief d S 37.7 / L 39.5 (gap 11.1 / 10.5); field vias solid | - |
| B.Cu | -0.03 (~0, sanded) | thin **2.76 (0.07 mm)**; wide **8.66 (0.22 mm)**; spokes **4.33 (0.11 mm)** | trace-trace 4.7; trace-land 4.8; trace-ring 5.1; pour-trace 7.9 (min 5.9); pour-land 7.75; pour-via S 8.4 (= drill + 25.4); pour-TH 7.6-8.7 | T 19.55 / L 26.0 / R 23.6 (22.8-24.05 tilt) / B 26.15 (26.9-25.65 tilt), R ~56 tangent | as F (3 spokes where a side is bare); P3.MP on vias; TP2 / TP17 keyholes | B41 **6.69 (0.17 mm)**; B3 strip C9.1-V005-U2.1 ~9.84 or area; GND strip x 130 3.2 (pour, N304-2) |

## Points the user must decide

1. **The classes**: 0.07 / 0.22 mm (+ 0.11 mm spokes) on both sisters (fits every face within 0.33), instead of the
   main boards' sets (B's 0.11 / 0.19 / 0.25 mm: thin 1.6 too wide; C's 3 / 9 mil: 0.2-0.4 too wide).
2. **Pour outline**: per side as measured (faithful to each routed board) or one shared rounded rectangle (~682.5 x
   600.5, R 56.5, i.e. 0.6 mm inside a CAD outline) placed per board.
3. **Via clearances per via type** (the original is hole-based: S and L vias get different isolated and relief gaps)
   via KiCad custom rules, or one value per layer (L vias then 0.7-0.8 off).
4. **Pour - object clearances per object type** (land 7.6-7.75 < trace 7.9-8.4 < via 8.4-9.5 on both boards), as A's
   rules.yaml did, or one zone clearance.
5. **The necks**: N206-1 / N304-2 GND strips at the photo width (B's N1 precedent: faithful pour strips) or widened;
   N304-1 (1.3 neck) and N206-3 (F hairline tip) faithful (the zone min_width below them) or dropped; N206-2 the no-net
   fleck kept as a no-net island (C's islands) or dropped as residue; N206-4 the pour stub.
6. **The U2 strips** (both boards, ~9.8): an own-width track (0.25 mm) or a small zone.

## Crops (`work/sensors/views/g3w/`)

| File | Caption |
|---|---|
| `S206_full_classes.png` | B.Cu thin (R3 fan, 2.2-2.7 raw), wide (U2's U-trace 8.5-8.6), V014's single spoke 4.4, pour-trace 8.3-8.8 |
| `S206_full_Fcal.png` | F.Cu: the same fan traces masked (3.7-4.05) and bare in the window (2.86-2.87); V055 through the mask (ring +0.4, the pour edge's rim ~1 in) |
| `S206_full_pour.png` | B.Cu top-left pull-back (top 21.9, left 22.2) and the R 56.6 arc; F.Cu top edge masked 20.8 vs bare 21.95 |
| `S206_full_relief.png` | B.Cu V050 L relief (d 39.7, spokes 4.0-4.4), V055 S isolated clearance (d 33.9), C1.1 to the GND strip 7.85 |
| `S206_full_necks.png` | N206-1 GND strip 1.5-2.2, N206-2 no-net fleck, N206-3 F pour tip, N206-4 pour stub by U2.3 |
| `S304_full_classes.png` | B.Cu thin fan (2.1-2.8), B41 own 6.7, B43 wide 8.5, B5 diagonal 8.7-9.0 |
| `S304_full_Fcal.png` | F.Cu: thr-95 envelope 5.1-5.2 masked vs bare tails 2.92-2.94; the highlight "tube" |
| `S304_full_pour.png` | B.Cu top-left pull-back (19.55 / 26.0) and R 55.8; F.Cu bottom-right bare cream field R 56.5, 23.3 / 25.9 |
| `S304_full_gaps.png` | P3 field trace-trace 4.7-4.8 and land-trace 4.8-4.9; V064 L relief (d 39.5); V023 vs B7 trace-ring 5.1 |
| `S304_full_necks.png` | N304-1 U2.2 neck 1.0-1.7, N304-2 GND strip ~3.2, N304-3 F tongue neck, the comb link (thin 2.4) |
