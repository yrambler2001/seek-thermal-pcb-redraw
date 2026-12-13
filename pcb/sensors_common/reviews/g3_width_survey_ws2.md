# G3 width and rules survey ws2: S206_half (PCB1830 REV2) and S304_half (PCB1887 REV3), 2026-12-02

Agent ws2 (Opus), report only: nothing in the board files changed, nothing drawn, no git. Brief `S_g3w_common.md`
(scratchpad) + the ws2 points. Scripts in `work/sensors/g3w/ws2/` (they only batch `tools/measure.py` or sample the photo
along lines / rays / circles at points I chose; nothing traces copper):
`cuts.py` (measure.py cut batches; specs `s206B*.txt`, `s304B*.txt`, `mw.txt`, `lands*.txt`, `tbar.txt`, `tr.txt`, `v304.txt`),
`pw.py` (one profile with a chosen colour expression: core / all plateaus / highlight-pair mode; specs `s206F.txt`,
`s304F.txt`, `bm206.txt`, `pbF.txt`, `t*.txt`), `ray.py` (ring diameters, circle fits over rays), `relief.py` (spokes and
gaps on a circle round a via / hole), `pb.py` (pour pull-back: measure.py edgeline batches; specs `pb206.txt`,
`pb304.txt`), `corner.py` (corner arcs), `prof.py` (raw colour profiles), `crops.py` + `crop_specs.py` (the crops).
Builds read: `--work s2` (labels in my own look-up crops only).

Conventions. All values mil. **raw** = as read on that photo. **design = raw + offset** for copper widths; **gaps:
design = raw - offset**; a pour edge moves by offset / 2 (<= 0.25 here: ignored). "mid level" = the 50 % level between
the copper and the laminate levels of that spot (measure.py's local Otsu on the sanded photos). Groups are the agreed
readings' (`<board>/netlist/agreed/`).

Two methods were needed for the copper seen through the mask; both are calibrated on rings read the same way:
- **S206_half (green mask, copper yellow):** the copper **core** in r - b (yellowness) at its mid level. The mask's rim (a
  white highlight next to the copper edge, on one side of a trace only, from the lighting) is not copper and is excluded.
- **S304_half (blue mask, copper teal):** every copper edge shows **two highlight lines** (the mask curving over the
  edge: one line outside, one inside); the edge = **their midpoint (pair-mid)**. The "edge line" alone (outer highlight)
  reads 1.3 too wide per ring diameter, the teal core 0.9 too narrow (vias.yaml / g3m304); the pair-mid lies between.

---------------------------------------------------------------------------------------------------------------------

## S206_half

### 1. Per-photo offsets

| Photo / method | Feature | raw | decided | offset |
|---|---|---|---|---|
| B.Cu (sanded), gray mid level | via rings, 11 free (ray fits, 19-28 rays each) | 17.65 (17.34-17.75; vias.yaml 17.71) | 17.4 | **-0.25** |
| B.Cu | TP1 round land (B's type TP_D17.3) | 17.67-17.71 (step 3) | 17.3 | -0.4 |
| B.Cu | P3 right row, 12 free lands (decided 7.25 = the four boards' raw mean) | 6.2-9.7 per land (sanding scratches split / widen them) | 7.25 | not usable |
| F.Cu, core r - b (copper under the mask) | rings with the pad edge under the mask (V014 V019 V023 V039 V041) | 17.43 (17.32-17.53) | 17.4 | **-0.03 (0)** |
| F.Cu, bare gold in mask openings | rings V006 V034 V035 V042-V047 V049 (r - b / gray) | 16.77 / 16.9 (vias.yaml 17.00) | 17.4 | +0.4..+0.6 |
| F.Cu bare gold | bond lands 3.46 wide | = the type (measured on this photo) | 3.46 | no check |
| B.Mask (unsanded), core r - b | the 11 free rings | 16.99 | 17.4 | +0.41 (comparison only) |

- **The faces agree after these offsets**: thin traces F 2.49 raw -> 2.46, B 2.75 raw -> 2.50.
- **"~1 mil wider through the mask": settled - it is the mask's rim, not copper.** The same B traces on both B photos
  (`bm206.txt`, crop `S206_half_mask_vs_sanded.png`):

| Trace (x 400 unless said) | B.Cu sanded | B.Mask core (r - b) | B.Mask with the rim |
|---|---|---|---|
| B10 y 261.4 | 2.55 | 2.40 | 3.94 |
| B11 y 283.7 | 2.58 | 2.22 | 4.12 |
| B12 y 303.2 | 2.38 | 2.32 | 4.38 |
| B13 y 327.0 | 2.78 | 2.25 | 4.11 |
| B18 y 342.3 | 2.64 | 2.46 | 3.60 |
| B28 (300, 517.8) | 2.96 | 2.40 | 3.96 |
| B10 vertical (183.1, 400) | 3.15 | 2.46 | - |
| B12 vertical (194.9, 375) | 2.92 | 2.61 | 3.91 |
| mean of 8 thin | 2.75 | 2.39 (-0.36) | 4.0 (+1.3) |
| B4 wide (625 / 600, 150.7) | 9.11 / 8.78 | 8.44 / 8.40 | 10.75 / 10.40 |
| rings (11) | 17.65 | 16.99 | 19.07 |

  The copper under the mask reads the same as or 0.3-0.7 narrower than the sanded top (traces -0.36, wide -0.5, rings
  -0.66); only the rim adds the ~1.3-1.6. So the sanded face does not under-read: B is measured on the sanded photo with
  its own ring offset, and through-mask photos use the core with their own ring offset.
- **Direction**: on B.Cu vertical traces read 0.2 wider than horizontal ones (2.90, n 13 vs 2.70, n 37); the rings
  average both, so do the class means below.
- **Two offset sets** (the choice is section 6's):
  - **(a) ring-based** (as asked): B.Cu -0.25, F core 0, F bare +0.5.
  - **(b) sister / class-based (recommended)**: B.Cu +0.25, F core +0.5 (F bare +0.5 unchanged). Reason in section 6: the
    two sisters' classes have the same spacing and the S206_half B photo reads all copper (traces and relief spokes)
    0.2-0.3 narrower than S304_half's. Consequence for the orchestrator: with (b) S206_half's via ring reads **17.9**
    on both faces (B 17.65 + 0.25, F core 17.43 + 0.5), not the decided 17.4 (= the mean of the bare-gold F 17.04 and the
    sanded B 17.71; bare gold reads ~0.6 smaller than the same pad under the mask). S304_half's convention (ring = the
    sanded B ring) would give 17.7. No via centre moves; only `dia`.

### 2. Width classes

Design under (a) / (b). Spots in `s206B.txt`, `s206B_scan.txt`, `mw.txt`, `s206F.txt`, `t2.txt` (x 276 profile).

| Face | Class | Groups (spots) | raw mean +- sd (range), n | design (a) | design (b) |
|---|---|---|---|---|---|
| B.Cu | thin | B10 B11 B12 B13 (R3 -> the fan vias), B18, B23, B24 (MCLK), B28 (U3.1-U4.4), B14 / B17 (R3 -> P3) | 2.75 +- 0.22 (2.31-3.35), 50 | 2.50 | 3.00 |
| B.Cu | mid | B30 (V046 -> R6.2 loop, U3_VCC) 6.65-7.20; B9 C9.1-C10.1 link 7.41, C10.1 -> V045 6.80 / 7.33 | 6.84 +- 0.21 (6.65-7.41), 11 | 6.59 | 7.09 |
| B.Cu | R2.8's run (B9, x 64.6, y 470-490) | 6.33 6.39 6.45 6.49 | 6.42, 4 | 6.17 | 6.67 |
| B.Cu | wide | B4 U2.4 -> V007 loop (VIN) 8.69-9.32; B6 R2.6-C4.1 8.36-8.52; B7 R2.7-C7.1 8.81 / 9.21; B8 strip + V041 neck 8.39-8.65 | 8.72 +- 0.30 (8.36-9.32), 16 | 8.47 | 8.97 |
| F.Cu | thin (signals) | F4-F11 (fan), F5's run y 145.9, diagonals | 2.49 +- 0.14 (2.21-2.76), 27 | 2.46 | 2.99 |
| F.Cu | **supply** | F2 V011-U5.16 (CAM_VCC16) 3.03-3.59, F3 V012-U5.14 (CAM_VCC14) 3.16-3.26, F12 V031-U5.2 (CAM_VCC2) 3.44 | 3.29 +- 0.20 (3.03-3.59), 8 | 3.26 | 3.79 |
| F.Cu | V036 -> die-attach pad (GND, x 382) | (382.5, 425 / 432) | 6.41 / 6.31 (r - b; gray 6.06) | 6.3 | 6.9 |

- Round values: (a) **2.5 / 3.3 / 6.5 / 8.5 mil** (fit 0.0 / 0.04 / 0.09 / 0.03); (b) **3 / 3.8 / 7 / 9 mil** (fit 0.0 /
  0.0 / 0.09 / 0.03; metric 0.075 / 0.1 / 0.18 / 0.23 mm fit 0.05 / 0.15 / 0.0 / 0.09).
- **The F supplies are a class of their own**: 0.8 above the signals on the same photo, same method (also visible at 1x,
  crop `S206_half_F_fan.png`). S304_half's F supplies are plain thin.
- **Own width candidates**: R2.8's run 6.42 raw (0.42 under the mid class, constant over 4 spots; it is R2.8's land
  continued downward): mid or own (6.2 / 6.7). V036's trace: mid.
- **Neck-downs**: none. F signals at x 276 (by the bond lands) 2.49-2.76 = their runs' 2.28-2.62; the B traces into
  P3 / R3 / U3 lands show no step. B15 / B16 read 3.57 / 3.18 at bends (not used).
- P3's corner-tab T-bars (pour B1): MP-P3.2 7.96, P3.24-MP 7.97, V009-MP 8.59 (flare): pour bars, not tracks.

### 3. Gaps (smallest corrected; raw in brackets)

| Face | Pair | raw | (a) | (b) |
|---|---|---|---|---|
| B.Cu | trace - pour | 6.25 (5.95-6.81, n 39) | 6.50 | 6.00 |
| B.Cu | land - pour (U3 / R6 / R7 / C8.1 frames; pour fingers between U3's lands) | 6.1 (5.24-6.80, n 13) | 6.35 | 5.85 |
| B.Cu | TP1 round clearance | 6.6-7.3 | - | - |
| B.Cu | TH1 / TH2 - pour (full clearance ring, pad r 30.4) | 6.40 / 6.44 | 6.65 | 6.15 |
| B.Cu | via ring (other net) - pour | 7.0 (6.56-7.77, n 8) | 7.25 | 6.75 |
| B.Cu | trace - trace / channel minimum | 5.65 (U2 loop channel), B24 - its neighbour 6.0 | 5.90 | 5.40 |
| B.Cu | trace - ring | not below trace - pour (the fan vias sit in pour channels) | | |
| F.Cu | trace - trace (r - b cores) | 5.59 (diagonals); at the lands 5.94-7.07 | 5.6 | 5.1 |
| F.Cu | trace - ring | >= 6.46 (V022 to the next fan trace) | 6.5 | 6.0 |
| F.Cu | via ring - pour (left pour, under the mask, r - b) | 7.1 (6.92-7.28, n 5) | 7.1 | 6.6 |

### 4. Pour rules

Pull-back (raw; `pb.py`: measure.py edgeline fits over 25-95 points per stretch, sd 0.03-0.35):

| Side | B.Cu | F.Cu | note |
|---|---|---|---|
| left | 14.66 (14.53 / 14.79 / 14.65 at y 90-210 / 280-460 / 480-560) | 14.52 (14.25 / 14.73 / 14.58) | |
| right | 17.97 (17.84 / 18.09) | 17.70 (17.66 / 17.74) | B: no pour beside P3's right row (y ~205-470) |
| top | 16.58 (16.65 / 16.50) | 16.37 (16.46 / 16.46 / 16.18; bare-gold band) | B: the potting circle cuts the band |
| bottom | 16.95 (16.87 / 17.12 / 16.86) | 17.12 (17.38 / 16.85) | F: no pour at x ~298-497 |

- **The artwork sits off the routed outline**: left + right 32.4-32.6, top + bottom 33.4-33.6 on both faces: the copper
  is 1.6 left of and 0.25 above the outline's centre. One pull-back (16.2 in x, 16.8 in y; 16.5 overall) would put the
  left / right pour edges 1.6 off the photo: **per side** (as the zones rule already says).
- **Corner arcs** (B.Cu, rays from the outline's corner centres): radius TL 62.2, TR 60.8, BR 60.3, BL 62.9 = pull-back
  16.3 / 17.7 / 18.2 / 15.6: arcs concentric with the outline's, each ~ its two sides' mean (+0.3). (The F corners
  read the board edge band; by eye they follow the same arcs.)
- **Via reliefs**: B.Cu **4 orthogonal spokes (N / E / S / W)**, 3 or 2 where a side is open or joined by a link;
  spoke 6.71 +- 0.25 (6.30-7.22, n 23), gap ring edge -> pour edge 9.94 +- 0.20 (n 15), relief outer d ~37.8. F.Cu bare
  gold (top / right bands: V001 V002 V010 V038): spoke 6.97 (n 14), gap 9.63 (n 12). F x 165 column (V015 V020 V025
  V030 V033 V040 V048, under the mask): E / W spokes only, 6.07-6.95 (r - b, mean 6.4), in a vertical slot (N / S open
  16-17); V040 / V048 add N spokes 6.95. Design: spoke (a) 6.5 / (b) 7.0; gap (a) 10.2 / (b) 9.7.
- **Lands**: no KiCad-style reliefs. GND lands join by bars and links of mid / wide width (C1.2-C2.2 bar ~9-11, C?.2 to
  the x 165 vias 15-18 wide, R7.2 solid along its top + a diagonal bar to U4.3, U4.3 solid on its right side): drawn as
  pour outline + explicit joins per land. **P3**: the corner tabs and P3.2 / P3.24 joined to V009 / the bottom GND via by
  T-bars ~8.0. **TH1 / TH2**: not joined on the outer faces (full clearance, gap 6.4).
- One rule per layer and object type: vias yes (spokes ~7, gap ~10); lands and P3 no (per land, as drawn); TH one
  clearance; pull-back per side.
- **Narrowest pour parts**: B bottom band (x 330, y 623) 11.75; strip between B18 and B23 16.5; B8 strip 8.4-8.7 (wide
  class); the method survey's GND finger y ~527 12.3; F V004's single spoke (read 9.68 here incl. its flare). Min width
  for the zones: below the spokes (~6).
- Keep-outs not re-measured (method survey: B potting circle d ~235; my rough ray fit d 244, centre (361, 137), rms 3.9;
  the F die window).

### 5. Thin necks and slivers

None narrower than the thin class. Checked: the B U2 cluster (a cut at y 140, x 600-620 gives 0.2-2 plateaus: sanding
pits / residue in a dark gap, not copper; the S304_half U2 area shows the same artwork), the B pour fingers between U3's
lands (6.1-6.8), the bottom band, the F pour round the x 165 column. Nothing for the user from S206_half.

---------------------------------------------------------------------------------------------------------------------

## S304_half

### 1. Per-photo offsets

| Photo / method | Feature | raw | decided | offset |
|---|---|---|---|---|
| B.Cu (sanded), gray mid level | via rings, 22 (ray fits) | 15.59 (15.13-16.23; vias.yaml 15.66, n 53) | 15.7 | **+0.1** |
| B.Cu | P3 right row (outer ends free) | 6.5-9.0 per land | 7.25 | not usable |
| F.Cu, pair-mid (copper under the mask) | rings of the left pour + the fan (V013-V050, V032-V056), 16 | 15.89 (15.78-16.16) | 15.7 | **-0.2** |
| F.Cu, pair-mid | rings of the right island (V016-V047, x 527-558), 9 | 15.43 (15.11-15.61) | 15.7 | +0.27 (no traces there; not used) |
| F.Cu, edge line / teal annulus | rings (vias.yaml, g3m304) | 17.03 / 14.78 | 15.7 | -1.33 / +0.92 |
| F.Cu bare (cream openings) | bond lands (C's 12.4 x 4.18) | 12.5 x 4.11 (step 3) | 4.18 | ~0 |

- **The faces agree**: thin F 3.37 raw -> 3.17, B 2.95 raw -> 3.05 (0.12 apart). With the edge line alone a thin F trace
  reads 4.7 (the "~1 mil wider through the mask" again: the outer highlight); with the teal core 2.0.
- **B.Mask** shows the same pattern: on B trace (330, 387) the highlights sit at 385.5 and 388.05 / 389.55 -> edges 385.5
  / 388.8, the sanded edges 385.67 / 388.99: the pair-mid is the copper edge on the unsanded side too.
- Direction: B vertical thin 3.05 (n 11) vs horizontal 2.93 (n 41): +0.1 only.
- Proposed offsets: **B.Cu +0.1, F.Cu (pair-mid) -0.2, F bare 0.**

### 2. Width classes

| Face | Class | Groups (spots) | raw mean +- sd (range), n | design |
|---|---|---|---|---|
| B.Cu | thin | the fan bus to L1-L3 / P3 (x 280 / 330 / 400 bundles), the nested P3 bus (x 600 / 560, verticals x 620-665), U3.1-U4.4, B56 | 2.95 +- 0.22 (2.47-3.48), 52 | 3.05 |
| B.Cu | **CAM_VCC2** X1.1 -> V050 (y 105, the diagonal, x 182.3, y 441) | 4.42-4.78 | 4.65 +- 0.12, 10 | 4.75 |
| B.Cu | mid | R2.8's run (x 65.6) | 6.84 / 6.85 / 7.23, 3 | 7.07 |
| B.Cu | wide | V032-R2.5 (CAM_VCC21) 8.65-8.97, V044-C4.1 (CAM_VCC19) 8.78, U2.4 loop (VIN) 8.84-9.03 | 8.87 +- 0.11 (8.65-9.03), 9 | 8.97 |
| F.Cu | thin (all fan traces incl. the supplies F3 3.30, F18 3.34) | F4-F18, horizontal (x 240 / 248) and both diagonal bundles | 3.37 +- 0.08 (3.26-3.56), 15 | 3.17 |

- Round values: **3 / 0.12 mm (4.72) / 7 / 9 mil** (fit 0.1 / 0.03 / 0.07 / 0.03); all metric 0.08 / 0.12 / 0.18 /
  0.23 mm (3.15 / 4.72 / 7.09 / 9.06) fits as well. C (the 304 family's main board) used 3 / 9 mil.
- Own width: CAM_VCC2 (one trace, constant along ~600 mil; method survey "mid 4.4-4.7").
- No neck-down at the bond lands (x 240 / 248 and the diagonals read alike).
- P3 tab T-bars 8.36 / 8.32 (V011-MP 9.59, flare): pour bars.

### 3. Gaps (corrected; raw in brackets)

| Face | Pair | raw | design |
|---|---|---|---|
| B.Cu | trace - pour | 6.07 (5.82-6.48, n 12) | 5.97 |
| B.Cu | land - pour (U3.5 / U3.6 / U3.7, C13.1) | 6.0 (5.49-6.68) | 5.9 |
| B.Cu | TP1 round clearance | 7.75-7.94 | - |
| B.Cu | TH1 / TH2 - pour | 5.95 / 6.32 | 6.0 |
| B.Cu | via ring (other net) - pour | 6.09 (5.67-6.50, n 10) | 6.0 |
| B.Cu | trace - trace (nested bus) | 6.69 (7.1-9.6 elsewhere) | 6.6 |
| B.Cu | trace - ring (V020 to the nested trace) | 5.82 | 5.7 |
| F.Cu | trace - trace (pair-mid) | 5.99-6.13 | 6.2 |

### 4. Pour rules

| Side | B.Cu | F.Cu | note |
|---|---|---|---|
| left | 15.98 (16.08 / 15.90 / 15.97) | 15.7 pair-mid (15.35-15.95, y 200-500); the edge line alone 13.05-14.05 | the method surveys' F 13.2-14.2 was the edge line |
| right | 14.34 (14.35 / 14.33) | 14.08 bare (14.04-14.11); 13.55 pair-mid in the masked top-right | B: no pour beside P3's right row |
| top | 13.2 (13.30 / 13.13) | 12.59 bare (12.56-12.62); 12.3 pair-mid (x 620) | |
| bottom | 17.62 (17.74 / 17.70 / 17.41) | 17.50 (17.40-17.62) | |

- The artwork sits 0.85 right of and 2.2 above the outline's centre (left + right 29.8-30.3, top + bottom 30.1-30.8);
  mean pull-back 15.2: **per side**.
- Corner arcs (B.Cu): TL r 63.8 (pull-back 14.9), TR 66.1 (12.6), BL 61.0 (17.7), BR unreadable (H2's blob; two rays
  63.0-63.4 -> ~15.5): concentric, each corner ~ its sides' mean (TR ~ the top's).
- **Via reliefs**: B.Cu 4 orthogonal spokes (3 / 2 where a side is open or a spoke merges with a land / link), spoke
  7.02 +- 0.25 (6.58-7.62, n 30), gap 9.48 +- 0.34 (n 22), relief outer d ~34.6 -> design spoke 7.1, gap 9.4. F.Cu
  bare (V001 V002 V012 V052 V067 V068): spoke 6.89 (n 18), gap 9.00 (n 15). F under the mask (V003 V005 V023 V033 V046
  V057): 4 spokes by eye ("rounded-triangle petals"); at the gray level only the highlights show (edge line to edge
  line 5.9-7.3).
- **Lands**: as S206_half (the U2 area is the same artwork; bars / links, no standard reliefs). **P3** tabs: T-bars 8.3.
  **TH1 / TH2**: not joined, gap 6.1.
- Narrowest pour parts: the F pour fingers between the fan vias V013 / V018 / V021 ~9.5 (pair-mid); nothing under the
  spokes.
- Keep-outs not re-measured (method survey: the round F area R ~245; the B potting area).

### 5. Thin necks and slivers

None narrower than the thin class (checked: the F pour fingers into the fan, the B U2 cluster's pits = residue, the
nested-bus channels).

---------------------------------------------------------------------------------------------------------------------

## 6. Sister comparison

| Item (raw, same method on both) | S206_half | S304_half | |
|---|---|---|---|
| B thin | 2.75 | 2.95 | 0.20 |
| B mid - thin | 6.84 - 2.75 = **4.09** | 6.97 - 2.95 = **4.02** | same |
| B wide - thin | 8.72 - 2.75 = **5.97** | 8.87 - 2.95 = **5.92** | same |
| B relief spokes | 6.71 | 7.02 | 0.31 |
| F bare relief spokes | 6.97 | 6.89 | 0.08 |
| B trace - pour | 6.25 | 6.07 | 0.18 |
| design thin / mid / wide with each board's ring offsets | 2.50 / 6.59 / 8.47 | 3.05 / 7.07 / 8.97 | 0.5 |

- **Widths: shared.** The two B photos give the same class spacing (4.0 and 6.0: the spacing of 3 / 7 / 9 mil) and the
  S206_half B photo reads every copper feature 0.2-0.3 narrower (traces, spokes; the gaps correspondingly wider), while
  the bare-copper F spokes agree. The 0.5 left between the ring-calibrated classes is that photo difference plus the
  two boards' ring conventions (S206_half: mean of a bare-gold F and the sanded B; S304_half: the sanded B).
  **Recommended: thin 3 / mid 7 / wide 9 mil on both sisters, relief spoke 7 (= the mid class)**, with S206_half's
  offsets B +0.25, F core +0.5 (set (b)); board-own: **S206_half F supplies ~3.8 (0.1 mm = 3.94)** and **S304_half
  CAM_VCC2 0.12 mm (4.72)**. The alternative (each board strictly by its decided ring): S206_half 2.5 / 3.3 / 6.5 /
  8.5, S304_half 3 / 4.7 / 7 / 9.
- **Rules**: shared within the noise: pour clearance to traces / lands / TH ~6 (S206_half 5.85-6.15 (b), S304_half
  5.9-6.0), via relief style (4 orthogonal spokes ~7). Per board: other-net via clearance 6.75 (b) / 6.0, relief gap
  9.7 (b) / 9.4, F trace-trace 5.1 (b) / 6.2 (the fans differ: 18 lands at 0.233 mm vs 23 at 0.24 mm), pull-back
  (S206_half 14.7 / 18.0 / 16.6 / 17.0 vs S304_half 15.9 / 14.2 / 12.9 / 17.6, left / right / top / bottom; both
  artworks sit off their outlines differently), S206_half's F supply class.

## 7. Proposal tables

**S206_half** (recommended set (b); (a) in brackets)

| Layer | Offset | Classes, design mil (mm) | Clearances | Pour pull-back | Reliefs | Own widths |
|---|---|---|---|---|---|---|
| F.Cu | core (r - b) under the mask +0.5 (0); bare gold +0.5 | thin 3 (0.076) [2.5]; supply 3.8 -> 3.94 (0.1) [3.3]; mid 7 (0.178) for V036's trace | trace-trace 5.1 [5.6]; trace-ring 6.0 [6.5]; via-pour 6.6 [7.1] | L 14.5, R 17.7, T 16.4, B 17.1; corners concentric | bare vias 4 spokes 7.0 / gap ~9.6; x 165 column E / W spokes ~6.9 [6.4] in a N / S open slot | F2 / F3 / F12 supply class |
| B.Cu | +0.25 (-0.25) | thin 3 (0.076) [2.5]; mid 7 (0.178) [6.5]; wide 9 (0.229) [8.5] | trace-pour 6.0 [6.5]; land-pour 5.85 [6.35]; TH 6.15 [6.65]; via-pour 6.75 [7.25]; trace-trace 5.4 [5.9] | L 14.7, R 18.0, T 16.6, B 17.0; arcs TL 16.3 / TR 17.7 / BR 18.2 / BL 15.6 | vias 4 orthogonal spokes 7.0 [6.5], gap 9.7 [10.2]; lands by bars / links; P3 tabs T-bars ~8; TH clearance only | R2.8's run 6.7 [6.2] (or mid) |

**S304_half**

| Layer | Offset | Classes, design mil (mm) | Clearances | Pour pull-back | Reliefs | Own widths |
|---|---|---|---|---|---|---|
| F.Cu | pair-mid -0.2; bare 0 | thin 3 (0.076) incl. the supplies | trace-trace 6.2 | L 15.7, R 14.1 (bare) / 13.6 (masked), T 12.6 / 12.3, B 17.5 | vias 4 spokes 6.9 / gap 9.0 (bare) | - |
| B.Cu | +0.1 | thin 3 (0.076); mid 7 (0.178); wide 9 (0.229) | trace-pour 5.97; land-pour 5.9; TH 6.0; via-pour 6.0; trace-trace 6.6; trace-ring 5.7 | L 16.0, R 14.3, T 13.2, B 17.6; arcs TL 14.9 / TR 12.6 / BL 17.7 / BR ~15.5 | vias 4 orthogonal spokes 7.1, gap 9.4; lands by bars / links; P3 tabs T-bars 8.3; TH clearance only | CAM_VCC2 4.72 (0.12 mm) |

**Points the user must decide**
1. Shared 3 / 7 / 9 mil for the sisters (recommended) or each board by its own rings (S206_half 2.5 / 3.3 / 6.5 / 8.5).
2. S206_half's F supply traces (F2 / F3 / F12): a class of their own (~3.8 -> 0.1 mm) or thin.
3. S206_half R2.8's run (6.4 raw): mid or own width.
4. Pull-back per side (faithful: both artworks sit 1-2 mil off their outlines) or one value per board.
5. For the orchestrator (not the user): S206_half's via `dia` 17.4 vs 17.9 under set (b) (17.7 by S304_half's
   convention); P3's tab T-bars and the lands' bars as pour joins, not tracks.

## Crops (`work/sensors/views/g3w/`)

| File | Caption |
|---|---|
| `S206_half_classes.png` | B.Cu left (R2 / caps / C9-C10) and the U2 loop: thin 2.8-3.2, mid 6.8-7.4, R2.8's run 6.3-6.5, wide 8.4-9.3 (raw, labelled) |
| `S206_half_F_fan.png` | F.Cu fan through the mask (r - b core): signals 2.5-2.8, supplies F2 / F3 / F12 3.0-3.4 |
| `S206_half_pour_relief.png` | B.Cu and F.Cu top-right: pull-back right / top, corner arc, V010 / V009 / V001 reliefs, P3 tab T-bar |
| `S206_half_mask_vs_sanded.png` | the same five thin B traces sanded (2.4-2.8) vs under the mask (core 2.2-2.5, with the rim 3.6-4.4) |
| `S304_half_classes.png` | B.Cu left (wide 8.8-9.0, R2.8 run 6.8, CAM_VCC2 4.6-4.8, thin 2.8) and the U2 loop / nested bus |
| `S304_half_F_fan.png` | F.Cu fan: pair-mid widths 3.3-3.6, one trace enlarged with its two highlight pairs |
| `S304_half_pour_edge.png` | pull-back: F left (pair-mid 15.8 vs the edge line 13.7), B left 16.0, F right masked 13.5 / bare 14.0 |
| `S304_half_relief.png` | V002 reliefs on B (spokes 7.0-7.4, gap 9.2-10.1) and F (bare: 6.7-7.0, gap 8.7), P3's corner-tab T-bar 8.4 |
