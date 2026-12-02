# G3 5a width and rules survey, S304_full_27 (PCB5103 REV1, + D = C) -- agent ws3 (2026-12-02)

Report only: nothing in the board files was changed, drawn or committed. Brief: `S_g3w_common.md` + the ws3 points.
Scripts (they only batch `tools/measure.py` / `tools/view.py` at points I chose, or sample the photo along lines /
sectors I chose; no tracing): `work/sensors/g3w/ws3/` (`mw.py` widths, `gaps.py` gap lists along a line, `hprof.py`
highlight-line profiles, `fmeas.py` trace widths on the highlight lines, `ringcal.py` via-ring sectors, `cal.py`
B.Mask vs B.Cu calibration, `corner.py` pour corner arcs, `pb.py` pull-back (g3m304's, copied), `tiles.py` crops; the
spec files `*.txt` beside them). Crops: `work/sensors/views/g3w/S304_full_27_*.png` (list at the end).

All numbers mil. "raw" = as read on the photo; "design" = raw + the photo's offset (sec. 1). B.Cu = the sanded
component side (7_..._Sanded, `canvas_B`); F.Cu = the sensor side through its mask (4_Top_No_Shutter, `canvas`), read on
its highlight lines; B.Mask = the unsanded component side (6_Bottom_No_Components) used as the calibration of the
through-mask reading on the same copper. Group ids from `S304_full_27/netlist/agreed/`.

Checked against g3m304's starting points: B thin 3.4-3.8 (median 3.6, maybe 0.09 mm) **confirmed** (3.62, n 44);
supply ~5.3 **confirmed** (5.36, n 16); F "~4-5 between highlight pairs" **confirmed** (strong pair 4.69 / single-line
pair 4.16) and corrected to ~3.45 design; "F inner edge line -1.3 vs B" is the line's inner *edge*: the line *peaks*
sit at the copper edge (sec. 1); pull-back 8-10 **confirmed** (8.3-11.0 per side and layer); vias solid **confirmed**
on both faces; trace-pour ~7 **confirmed** (6.6-7.0). New: a **mid width 0.11 mm** (the three VCC fan traces on F and
CAM_VCC2's B legs), a +2V8 link of ~7.3, the +2V8 "arch" is a comb (bar + land-width stubs), one-spoke pad reliefs
6.3 / gap 8.8, the land 18 / 20 tails ~3.5 at their root.

---------------------------------------------------------------------------------------------------------------------

## 1. Per-photo offsets

| Photo (rule) | Feature (n) | Raw | Decided | Offset |
|---|---|---|---|---|
| B.Cu, Otsu (levels ~80 / 233, thr 154-164) | via rings, clean free B pads (12, fx4a, vias.yaml) | 15.84 (15.49-16.01) | 15.8 | 0 |
| | via rings, my E+W / N+S sector sums (21) | 15.81 / 15.93 (medians) | 15.8 | 0 |
| | P3 land width (28, one cut each) | 8.54 (7.62-9.62; rows 8.69 / 8.39) | 8.5 | 0 |
| | array land width U1 / U2 / L3 (20) | 9.9 / 10.4 (9.06-11.47) | 10.45 (D's type) | (+0.45) |
| | 0402 land across (8) | 21.9 (21.15-23.9) | 22.4 (D's type) | (+0.5) |
| B.Mask, highlight peaks (gray, 0.2-mil Gaussian, prominence >= 20) | 28 B traces of known B.Cu width | strong line pair +1.02 (median; mean +0.99, sd 0.33); inner pair -0.07 (sd 0.46: vertical +0.2, horizontal -0.5) | B.Cu | strong -1.0 |
| | via rings, strong lines, B.Mask - B.Cu per via (19 E+W / 15 N+S) | +0.7 / +1.0 | | |
| F.Cu, highlight peaks (as B.Mask) | 18 isolated via pads, per sector: E (copper W of the edge) a double line | inner 7.99 / outer 9.84 (medians; spacing 1.78) | r 7.9 | |
| | W (8 with a line; weak, p13-37) | 7.88 | | |
| | sums: E inner + W (8) / E outer + W (7) / N + S strongest (17) | 15.43 / 17.24 / 16.44 | 15.8 | +0.4 / -1.4 / -0.6 |
| | diagonals: SE inner + NW / SE outer + NW | ~15.8 / ~17.7 | 15.8 | 0 / -1.9 |
| F.Cu bare, Otsu (levels ~105-125 / 250) | the 13 vertical signal traces' bare ends in the bond window, y 263.3 (0.6 below the mask edge) | 3.44 +- 0.08 (3.31-3.64) | (the trace) | an upper bound: the land funnel starts at the window edge (3.83 at y 263.8, 4.25 at 264.3, 5.5 at 266) |
| | bond lands (bare) | 5.63 | 5.63 (the type, read on F) | 0 |

- **B.Cu: offset 0.** The rings and the P3 lands are this board's own artwork and read at their decided sizes; the
  arrays / 0402 are board D's land types (accepted at step 3 within the ~0.5 rule), not a reading offset. Gaps on B.Cu:
  raw = design.
- **"A trace reads ~1 mil wider through the mask" -- settled:** on the same 28 B traces the **strong (outer) highlight
  pair reads +1.0 (sd 0.33)** wider than the sanded copper (B.Mask vs B.Cu; `cal.py`, crop `_Fcal` bottom row). The
  lines are not at the copper edge on the lit side: a copper edge facing the light shows two lines, one at the edge and
  one ~1.6 (traces) / 1.8 (rings) outside it on the laminate; the other side shows one line at the edge. Which side is
  lit differs per photo (F: the E / SE-facing edges, B.Mask: mostly W).
- **F.Cu trace offsets (proposed), from the F rings, checked on the bare trace ends:** vertical runs (most of the fan):
  **inner pair (the W line and the first E line) + 0.4**, or **strong pair (W line, E outer line) - 1.3**; horizontal
  runs (single lines both sides): **pair - 0.6**; diagonal NE-SW runs: NW line (weak) to SE inner line **+ 0**, strong
  pair - 1.9. The inner rule and the strong rule agree within 0.25 on the fan (3.52 / 3.29-3.39 design), the bare ends
  bound them from above (3.44). Centreline (for the drafters): vertical runs = **inner-pair middle + 0.28 (+x)** (=
  strong-pair middle - 0.52), from the bare-end centres of F4-F9 (scatter 0.1); horizontal runs = the line pair's middle
  (F15: 230.7-230.85, the reader's copper 228-233.5 centred 230.75).
- Gaps on F.Cu: line-to-line + the two lines' offsets; for the pour edges the copper-side line of a double line is the
  edge (as the E inner line on the rings).

## 2. Width classes

**B.Cu (raw = design).**

| Class | Spots (group: raw) | Mean / spread | Proposed |
|---|---|---|---|
| thin | fan bundle y 300 B9-B18: 3.34 3.44 3.27 3.41 3.63 3.61 3.87 3.87 3.52 3.76; y 330 B9-B14: 3.61 3.49 3.68 3.51 3.61 3.59; y 440 B9-B12: 3.34 3.60 3.77 3.65; L3 -> P3 B29-B32: x 440 3.60 3.81 3.44 3.82, x 480 3.86 3.83 3.56 3.85, y 505 3.88 3.97 3.69 3.61; T_U14 B24: 3.66 3.39 3.58 3.41; B21 3.52, B22 3.57, B23 3.54, B26 4.08 (one spot; 3.17 at x 448); R1.2-P3.8 B8: 3.44 3.47 3.60 3.44 | **3.62, sd 0.18, n 44** (3.27-4.08) | **0.09 mm (3.54)**: -0.08 from the mean; 3.5 mil would be -0.12 |
| supply | B4 R2.6 leg 5.39 5.41, C5.2-C4.2 5.40 5.07, C4.2-V019 (x 424) 5.45 5.61; B5 R2.5 leg (y 164.7) 5.30 5.16 5.66, its diagonal to C2.1 5.47 5.13 5.84; B3 R2.7-C6.2 diagonal 5.26 4.97 5.18 5.38 | **5.36, sd 0.22, n 16** | **0.14 mm (5.51)**: +0.15 (0.13 mm 5.12 would be -0.24) |
| mid | B3 (CAM_VCC2) C6.2-C7.2 link 4.30 4.46 4.33 4.33 4.30, C7.2-V015 4.29 4.40 4.28 | **4.34, sd 0.06, n 8** | **0.11 mm (4.33)** (with F's three VCC traces below) |
| own | +2V8 link V049-P3.22 (B42): 7.10 7.16 7.66 7.39 (a ~17-mil ring-to-land link, parallel edges) | 7.33, n 4 | own width 7.3, or 0.19 mm (7.48; = board D's mid 7.4) |

- Short links read thin by their narrowest reading: R1.1-V014 neck (B7) 3.76, V042-P3.18 (FLAG-) 3.27, V047-P3.20
  (FLAG+) 3.45, V048-P3.15 3.24, U2.4-V059 3.25. FLAG+/- are thin on this board.
- Wide minus thin on B.Cu, offset-free: supply - thin 1.74 (0.14 - 0.09 mm = 1.97), mid - thin 0.72 (0.79): the
  metric set 0.09 / 0.11 / 0.14 fits within the noise; no wide class (no plain trace above 5.9 except the +2V8 link).
- **Not tracks (areas / zones):** the **R2 "arch" is a +2V8 comb**: a bar y 47.5-61.3 (13.5 / 13.6 tall, x 272-323) with
  V001's ring bulging above it (to y 43.0), and four stubs of the land width (9.0-9.7 at y 66-74) from the bar down to
  R2.1-R2.4 (the lands run on up to the bar); slots 10.1-10.4 between the stubs (same net: part of the outline, not
  clearance); GND gap round it 6.8-7.3 (`_necks`). Draw as one +2V8 zone with a traced outline, or as tracks (bar
  0.35 mm + land-width stubs): to the user. The **GND piece C5.1-V002-V003-C4.1** (B6, not joined to B1 on B.Cu): an area
  7.1-15.6 wide (x 290 8.2, x 305 15.6, x 317 14.3, x 345 7.1): a zone. C2.1-V017-C1.1 (B5): land / ring merges
  (5.9-7.0), no track.
- No neck-down near any land (B has no die).

**F.Cu (design = raw + the rule's offset, sec. 1).**

| Class | Spots (group: raw, rule) | Design | Proposed |
|---|---|---|---|
| thin | fan, vertical runs y 245-261: F4 2.96 / 2.97, F5 3.11 / 3.03 / 3.02, F6 3.15 / 3.14 / 3.04 / 3.05, F7 3.23 / 3.20, F8 3.52 / 3.21 / 3.25, F9 3.16 / 3.12, F10 3.01, F11 3.07 (inner pair; n 18, mean 3.12 sd 0.13); strong pair 4.59-4.78 (n 17, mean 4.69 sd 0.05) | inner + 0.4 = 3.52; strong - 1.3 / -1.4 = 3.39 / 3.29 | **0.09 mm (3.54)** as B |
| | F15 (V014's run, horizontal) x 430-515: 4.05 4.37 4.48 3.98 3.87 3.94 4.21 4.51 4.26 3.94 (single-line pair; n 10, mean 4.16 sd 0.23) | - 0.6 = 3.56 | thin |
| | bare ends at the window, y 263.3 (13 signal traces) | <= 3.44 | thin |
| mid | F2 (U3.2-V015, CAM_VCC2) y 256 / 259: inner 4.07 / 3.80, strong 5.93 / 5.69; F17 (U3.21-V017, CAM_VCC21) diagonal: NW-line to SE-inner 4.33 / 4.06, strong 6.66 / 5.99; F16 (U3.19-V019, CAM_VCC19): no NW line on its short diagonal, bare end 4.13 / 4.37 (y 263.3 / 263.8) vs the signals' 3.44 / 3.83 (F2's 3.96 / 4.16) | F2 4.2-4.6, F17 4.1-4.8, F16 ~+0.7 over thin like F2 | **0.11 mm (4.33)** (with B's CAM_VCC2 legs) |

- F and B thin agree within the noise (F 3.3-3.56, best ~3.45; B 3.62): one thin class for both outer faces.
- **No neck-down at the die**: the fan traces read the same from y 245 to 261 (F5 3.11 / 3.03 / 3.02, F6 3.15 / 3.14 /
  3.04 / 3.05 inner); the widening at the lands (bare 3.44 -> 5.5 over y 263.3-266) is the lands' funnel (teardrop /
  land shape, not a track).
- **Lands 18 / 20 tails (for S2 3a)**, bare, Otsu: land 18 3.56 / 3.10 / 2.72 / 2.42 / 2.25 / 1.95 at y 280.5 / 281.0 /
  281.5 / 282.0 / 282.5 / 283.0; land 20 3.39 / 3.10 / (bond wire 281.5-282.5) / 2.13 at 283.0; gone by 283.5. The
  root, 0.7-1.2 past the land end (279.8), reads **3.1-3.6**; the taper below is the die-attach fillet / the die edge's
  shadow covering the copper (the other lands end square at 279.8). Proposal: the supposed joins as **thin-class
  tracks (0.09 mm)** from the land end into the supposed pour (C's bridges were C's thin 3, S304_full's ~4). **Land 1
  shows the same tail** (3.63 / 3.11 / 2.78 / 2.63 / 2.16 at y 280.5-282.5) besides its W spoke: it could join the
  supposed pour the same way (not asked by S2 3a; for the user).
- Own widths: none on F.

## 3. Gaps (design)

| Layer | Pair | Smallest | Typical / spots |
|---|---|---|---|
| B.Cu | trace-trace | **3.94** (B15-B16 y 300) | bundle 3.94-4.55 (B13-B17 y 300), 4.34 (y 330); L3 -> P3 bundle 3.97-5.09 (x 440 / 480 / y 505) |
| B.Cu | trace-via ring | **4.10** (B11 - V011, y 232) | fan 4.2-4.5 |
| B.Cu | trace-land | **4.4** (B29 under L3.5) | |
| B.Cu | pour-trace | 6.64 | B9 W 7.01 / 6.74, B32 S 6.82 / 6.64 (mean 6.80) |
| B.Cu | pour-land (other net) | 6.60 | P3 right ends 6.60-7.44 (mean 7.05, n 6), R1 7.27-7.81, L3 lower lands - band 6.76-7.28 (L3.3 / L3.4 upper 5.99 / 5.57: their ends sit 1-1.6 lower, the band's edge is straight) |
| B.Cu | pour-via ring (other net) | 6.48 | V014 6.93 / 6.93 / 7.12, V015 6.88 / 6.48, V019 7.49 |
| B.Cu | pour-TH pad | 6.93 | TH1 pad r 30.34 / edge 37.40, TH2 30.67 / 37.60 |
| B.Cu | all pour clearances | | **7.03, sd 0.31, n 25** (6.48-7.81) |
| F.Cu | trace-trace (fan, at the lands) | ~5.85 | pitch 9.30-9.60 (F4-F11 centres) - 3.45 |
| F.Cu | bond land - land | 3.82 | the type (0.24 mm pitch - 5.63; step 3's known DRC 22) |
| F.Cu | pour-trace | ~6.45 | F15 channel: lines 5.85 N / 6.15 S + 0.6 -> 6.45 / 6.75 |
| F.Cu | pour-via ring | ~6.4 | the 18 isolated vias' clearance: E line + W copper-side line 30.35 (d), N + S 29.2 - 0.6 = 28.6 -> gap 7.2 E-W / 6.4 N-S, mean 6.8 |
| F.Cu | pour-TH pad | ~7.0 | TH1 / TH2: pad (bare) to the clearance lines r 36.0-38.7 (copper side ~37.5) |

- **Pour clearance: one rule for both faces, 0.18 mm (7.09)** (B 7.03 +- 0.31, F ~6.8 +- 0.4; per object type the means
  differ by <= 0.25: trace 6.8, land 7.05, via 6.97, TH 7.0 on B).
- **Track clearance: 0.1 mm (3.94)** = B's smallest trace-trace; trace-via 4.10, trace-land 4.4.

## 4. Pour rules

- **One GND pour per face** (F1: the whole sensor side; B1: round the board) plus own pieces on B: the +2V8 comb, the
  GND piece B6, the island P3.24 / P3.MP / V058, the three no-net islands (as read; C kept its own).
- **Pull-back (design frame; B.Cu on `canvas_B`, F.Cu on `canvas`), side means and spreads:**

| Layer | top | bottom | left | right | corners (concentric arcs) |
|---|---|---|---|---|---|
| B.Cu (Otsu) | **10.0** (10.9 at x 90 -> 8.6 at x 555, n 9) | **9.8** (10.4 -> 8.8, n 10) | **8.7** (9.2 at y 90 -> 8.4, n 10) | **8.85** (8.6-9.1, n 14) | r 67.6 / 69.5 / 70.1 / 68.9 (TL / TR / BR / BL) = pull-back 10.4 / 8.45 / 7.9 / 9.05 |
| F.Cu (copper-side line) | **10.7** (11.0 at x 100-220 -> 10.5 at x 470-530; the laminate-side line 8.4-8.9) | **9.8** (9.4-10.1; laminate-side line 7.5-8.3) | **8.3** (one line, 8.0-8.8, n 8) | **10.6** (10.5-11.4; teal onset ~10.4; laminate-side line 7.0-7.6) | lines at r ~69-71 (pull-back ~7-9) |

  The B.Cu top / bottom tilt (both ~2 mil smaller on the right) is the B photo's edge tilt (frame.yaml: B.Cu's top edge
  line reads -0.237 deg vs the frame's -0.073), not design; F shows only 0.5. The corner arcs are **concentric with the
  board's R 77.97 corners** (radius constant within +-0.8 over 80 deg of arc; the B.Cu@Unmasked stack gives the same
  radii within 0.25 after the `canvas_B` offset, so the photo's cut at the bottom corners does not bias them). g3m304's
  X-ray plane edge 9.6 / 10.2 / 7.3 / 8.4 is in the same range.
  Proposal: per side and layer as measured (DRAFTING's rule: straight edges parallel to the outline at the side mean;
  arcs r = 77.97 - pull-back), **or one value 0.24 mm (9.45)** for every side of both faces (every side mean within
  1.3 of it) -- for the user.
- **Reliefs:**
  - **Vias: solid** on both faces (the 3 x 7 grid V020-V062, V054-V058; V002 / V003 in the GND piece B6; B.Cu rings and
    F dimples with no gap); corner holes H3-H5: their lands **solid** in the pour on both faces.
  - **B.Cu pads: one spoke**, on the side facing the pour: C6.1 / C7.1 W, C2.2 / C1.2 E; **spoke 6.28** (6.40 / 6.18 /
    6.28 / 6.27, across the middle of the gap) -> **0.16 mm (6.30)**; **relief gap 8.80, sd 0.42, n 9** (8.6-9.3, one
    7.75 at a pocket's rounded end) -> **0.22 mm (8.66)**; the pockets have rounded corners (KiCad's).
  - **P3 GND lands (P3.2, P3.7, P3.MP x 4, P3.24): solid** (the land end merges with the pour / the V058 island at full
    width; `_reliefs`). The GND piece B6 joins C5.1 / C4.1 solid.
  - **F.Cu: U3.1 one W spoke**, lines 6.6 (inner) / 8.3 (outer) apart -> ~7 +- 0.6: the same 0.16 mm rule fits.
  - One rule per layer and object type covers everything: vias solid, holes' lands solid, connector lands solid, small
    SMD pads one spoke 0.16 mm toward the pour with gap 0.22 mm (both faces).
- **Narrowest pour necks:** B.Cu none below ~5 except rounded finger tips (e.g. the finger x 366-388, y 150-155 between
  TH2's and B5's clearances: 4.96 at x 384, 3.0 only at its rounded tip); the band between the L3 rows 7.45 (V054 / V055
  on it); B6 7.1. F.Cu: the finger between V041's and V048's clearances (sec. 5). Proposed min width: 3 (keeps the F
  finger at its photo width) or above 3.3 (it vanishes): with the user's B choice (faithful slivers at photo width) min
  width 3.

## 5. Thin necks and slivers (narrower than the thin class, not plain traces)

| Id | Where | Raw | Design | Note |
|---|---|---|---|---|
| N1 | F.Cu pour finger between the V041 and V048 clearances, (552-575, 423-428) | lines 3.6 (x 562) / 4.3 (x 566) / 3.9 (x 570) | ~3.0-3.7 (lines - 0.6) | tapers to a point at x ~552 where the clearances of V042 / V047 / V048 / V041 merge; a by-product of the via clearances (KiCad's fill makes it if the vias and the 0.18 rule match) |
| N2 | F.Cu lands 18 / 20 tails under the die edge (y 280-283.3) | 3.6 -> 2.0 | root 3.1-3.6 | the S2 3a joins; the taper is cover (sec. 2) |
| -- | B.Cu finger tip at (387, 153) | 3.0 | 3.0 | only the rounded end of a 5-wide finger: not a neck |

No B.Cu hairlines or slivers like B's N2-N7 were seen at 1x. Crop `_necks`.

## 6. Comparison (no sister)

- **S304_full (g3m304, same family on paper): nothing shared.** Its B thin 2.5 raw (here 3.6), wide 7.0-9.4 (here a
  supply 5.4), 4 spokes 4.2-5.4 at 0 / 90 with gap ~10-11 (here 1 spoke 6.3, gap 8.8), field vias with spokes (here
  solid), pull-back 19.5 / 25 (here 8-11), trace-pour 8-10 (here 7). A different artwork / fab.
- **C (DRAFTING "Width classes, board C"): not shared** either: thin 3 / wide 9 (here 3.54 / 5.51 + 4.33), offsets F
  +0.2 / B -0.1 on sanded faces (here F is masked). C's U3.18 / U3.20 bridges are C's thin (3); here the tails' root is
  this board's thin (3.5).
- **D (the mating main board) is the closest match**: thin 3.5 (here 3.54), mid 7.4 (here the +2V8 link 7.33), via ring
  15.82 (here 15.8), pad reliefs gap 9.0 / spoke 6.0 (here 8.8 / 6.3, one spoke instead of 0 / 90), GND vias solid
  (same); but D's pour clearance is 7.7 (pads / tracks) / 8.8 (vias), here 7.0 for all.

## Proposal table (S304_full_27)

| Layer | Offset | Classes (design) | Clearances | Pour pull-back | Reliefs | Own widths / areas |
|---|---|---|---|---|---|---|
| F.Cu | read on the highlight lines: vertical inner pair +0.4 (strong pair -1.3), horizontal pair -0.6, diagonal NW-to-SE-inner 0; centre = inner-pair middle +0.28 x | **thin 3.54 (0.09 mm)**: the 13 signal fan traces + F15; **mid 4.33 (0.11 mm)**: F2, F16, F17 (U3.2 / 19 / 21 -> V015 / V019 / V017) | pour 7.09 (0.18 mm) to tracks / vias / TH; tracks 3.94 (0.1 mm) | top 10.7, bottom 9.8, left 8.3, right 10.6 (or one 9.45 = 0.24 mm); arcs concentric r = 77.97 - pull-back | vias solid; H3-H5 lands solid; U3.1 one W spoke 6.30 (0.16 mm), gap 8.66 (0.22 mm) | supposed: the pour under the die (its edge by the 0.18 rule at y ~286.9) + thin tracks from lands 18 / 20 (and maybe 1) |
| B.Cu | 0 | **thin 3.54 (0.09 mm)**: every signal trace incl. FLAG+/-; **mid 4.33 (0.11 mm)**: CAM_VCC2 C6.2-C7.2-V015; **supply 5.51 (0.14 mm)**: R2.5-C2.1, R2.6-C5.2-C4.2-V019, R2.7-C6.2 | pour 7.09 (0.18 mm) to tracks / lands / vias / TH; tracks 3.94 (0.1 mm) | top 10.0, bottom 9.8, left 8.7, right 8.85 (or one 9.45); arcs concentric | vias solid; P3 GND lands solid; H3-H5 solid; C6.1 / C7.1 / C1.2 / C2.2 one spoke 6.30 (0.16 mm) toward the pour, gap 8.66 (0.22 mm) | +2V8 link V049-P3.22 7.3 (or 0.19 mm 7.48); +2V8 comb (R2 bar 13.6 + land-width stubs + V001): zone or tracks; GND piece B6: zone |

**Points for the user:** (1) metric classes 0.09 / 0.11 / 0.14 mm on both faces (or own widths); (2) pull-back per side
or one 0.24 mm; (3) the R2 comb as a zone or as tracks (bar 0.35 mm + stubs); (4) the +2V8 link at its own 7.3 or
0.19 mm; (5) the F finger N1 kept at photo width (min width 3) or let it vanish; (6) land 1's tail joined like 18 / 20
or not; (7) the F reading rule (inner pair + 0.4) for the S3a reviewers' width checks on F.

## Crops (`work/sensors/views/g3w/`)

- `S304_full_27_classes.png` -- B.Cu: the supply traces (R2 -> caps -> vias) with their readings and the CAM_VCC2 mid
  legs; the thin fan bundle (y 300) with two gaps; the L3 -> P3 traces, a pour gap and the +2V8 link V049-P3.22.
- `S304_full_27_Fcal.png` -- F.Cu: the fan at the mask window (highlight pairs vs the bare trace ends), a via pad's
  lines per sector; B.Cu vs B.Mask on the same traces (the +1.0 strong pair); F15's single lines and channel.
- `S304_full_27_pours.png` -- pull-back and the concentric corner arc at TL on B.Cu and F.Cu (F's two lines), B.Cu BR,
  F.Cu's right edge (copper to ~631, the laminate-side line at 634).
- `S304_full_27_reliefs.png` -- one-spoke pads C6.1 / C7.1 (W) and C2.2 / C1.2 (E) with spoke and gap, P3.MP / P3.2
  solid, U3.1's F spoke, the solid grid vias on both faces, TH2's clearance.
- `S304_full_27_necks.png` -- lands 18 / 20 tails with their widths, the F pour finger N1, the +2V8 R2 comb (bar,
  stubs, slots, GND gap), the GND piece B6.
