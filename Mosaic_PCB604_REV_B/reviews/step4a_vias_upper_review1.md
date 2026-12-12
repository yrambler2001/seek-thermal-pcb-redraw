# Step 4a review: vias of the upper half (y < 375) -- review 1

Reviewer (independent): photos + drawing only, via `view.py` (overlay on), `items.py`, `measure.py`. Not opened:
`A/decisions/`, other files in `A/reviews/`, the drafters' view folders. My views: `work\A\views\rvu\`.

## Result in short

| check | result |
|---|---|
| vias checked | **83** (VU001..VU083; the area holds no VL vias, VL001..VL008 start at y 381) |
| missing vias (hole on the photos, no drawn via) | **0** |
| extra vias (drawn, no via on the photos) | **0** |
| misplaced (> 0.6 mil from the F.Cu ring) | **0** (all 83 within 0.15 mil of the F.Cu ring centre) |
| > 0.6 mil from the B.Cu ring | 2 (VU051 0.60..0.72, VU076 0.64..0.68), same size as the F/B photo registration residual: **ok, no change** |
| blind / buried | **none**: all 83 show hole / barrel on all six layers |
| size ring d 16.5 / hole 6.3 | fair single values (F.Cu ring d 16.1, B.Cu ring d 16.9; hole d 6.1..6.3) |
| wrong findings | **none** |

Nothing in the via layer needs changing. One note for the tracks step (finding 9) and a few "ok, noted" items.

## What I did

1. **Tiles, all six copper layers**, overlay on with labels: 12 tiles of 162 x 130 mil at zoom 5 per layer
   (centres x 81/243/405/567, y 65/195/325; 72 images, `work\A\views\rvu\t_<layer>_<x>_<y>.png`).
2. **Hole search** `measure.py A holes LAYER 0 0 645 375` on all six layers, three size ranges (default 4..14,
   `--dmin 3 --dmax 10`, and `--dmin 20 --dmax 32` for anti-pads), every blob matched to the nearest drawn via
   (match = within 4 mil).
3. **Ring fit for every via** on F.Cu and B.Cu: `measure.py A circle F.Cu|B.Cu --at X,Y ... --rmax 13` (edge 2,
   light->dark, r ~8 = ring outer edge; edge 1 = drill hole). Failed / disturbed fits re-measured with
   `measure.py A edges` cross-sections (x and y through the via) or a circle with restricted rays.
4. **Per-via six-layer montage**: a 30 x 30 mil bare-photo crop (`view.py ... 30 --zoom 4 --overlay none`), centred
   on the drawn via, for each of the six layers, all 83 vias (`work\A\views\rvu\montage_none_0..5.png`; crops in
   `work\A\views\rvu\mont\`).
5. Zooms (10-12 px/mil) on every via whose fit was odd: `z_VU044_F.Cu`, `z_VU076_F.Cu/B.Cu`, `z_VU029_B.Cu`,
   `z_VU009_B.Cu`, `z_VU051_B.Cu`, `z_VU075_F.Cu`, `z_VU064_F.Cu`, `z_VU005_B.Cu`, `z_VU008_B.Cu`.

## Findings

### 1. Position against the F.Cu ring -- ok (83/83)
- Ring fit `circle F.Cu --rmax 13`, 81 vias with a clean fit: offset ring centre - drawn = dx mean +0.00 sd 0.04
  (min -0.05, max +0.17), dy mean +0.00 sd 0.03 (min -0.12, max +0.08). Largest: VU052 (+0.17, -0.12), but
  cross-sections give ring x 382.90..399.08, y 216.64..232.37 -> centre (390.99, 224.51), i.e. (-0.01, +0.01).
- VU044 (233.6, 193.3): circle fit fails (rms 22 px) because of a bright speck inside the hole (edges at y 192.28 /
  192.99). Cross-sections `edges F.Cu 219.6 193.3 247.6 193.3` and `... 233.6 179.3 233.6 207.3`: ring x
  225.61..241.62, y 185.46..201.43 -> centre (233.62, 193.45), d 16.0 / 16.0. Offset (+0.02, +0.15): ok.
- VU076 (534.3, 337.7): plain fit fails (dark irregular hole, trace to C10.1 on the right).
  `circle F.Cu 534.3 337.7 --rmax 13 --a0 40 --a1 320` -> ring centre (534.28, 337.64), d 15.74; cross-section
  y 329.74..345.47 -> y centre 337.60. Offset (-0.02, -0.06): ok.
- Drawing: all vias sit on the F.Cu ring. No change.

### 2. Position against the B.Cu ring -- ok (noise); VU051 and VU076 at 0.6..0.7
- `circle B.Cu --rmax 13`, 80 clean fits: dx mean -0.03 sd 0.20 (-0.42..+0.42), dy mean -0.03 sd 0.25
  (-0.60..+0.57); distance median 0.32, 90 % 0.45, max 0.60. A least-squares affine trend over the area is
  negligible (spans dx -0.14..+0.07, dy -0.09..+0.03), so the scatter is per-via, not a frame error.
- B.Cu fits re-measured: VU029 (fit failed, trace + pour) cross-sections ring x 516.75..533.51, y 122.49..139.18 ->
  (525.13, 130.84), offset (-0.07, -0.16); VU009 (rms 4.2, trace on the left) `circle B.Cu 585.3 64.6 --rmax 11`
  -> (585.06, 64.60), offset (-0.25, 0.00), cross-section y 56.15..72.75 -> 64.45.
- **VU051 (328.1, 224.3)**, B.Cu: fit (327.90, 224.87), offset (-0.20, +0.57) = 0.60; cross-sections
  `edges B.Cu 328.1 210 328.1 240` ring y 216.51..233.36 -> 224.93 (d 16.85), `edges B.Cu 315 224.3 342 224.3`
  ring x 319.31..336.21 -> 327.76 -> offset (-0.34, +0.63) = 0.72. F.Cu same x cut: 320.12..336.14 -> 328.13
  (the y cut runs into the BGA dogbone). Neighbours on B.Cu: VU050 dy +0.34, VU036 +0.35, VU052 0.00, VU065 +0.11.
- **VU076 (534.3, 337.7)**, B.Cu: `circle B.Cu --rmax 13 --a0 60 --a1 330` -> (534.60, 337.14), offset
  (+0.30, -0.56) = 0.64; cross-sections ring y 328.76..345.31 -> 337.03 (d 16.55), x 526.13..543.04 -> 534.58.
  Neighbours on B.Cu: VU069 dy -0.39, VU077 -0.33.
- Judgement: the drawn point is the F.Cu ring centre; B.Cu differs by up to 0.6-0.7 mil on 2 vias and < 0.55 on
  the other 81, which is the size of the stated layer registration residual (0.3-0.6) plus fab top/bottom
  registration. A through via has one position; moving these two to the F/B mean would shift them by ~0.3 mil,
  which is noise (evidence rule 6). **Suggested change: none.**

### 3. Ring size -- ok, fair single value (with a systematic F/B difference)
- F.Cu ring d (circle fit, 81 vias): median 16.10, mean 16.12, sd 0.18. Free-ish vias (>= 90 % rays, >= 64 rays,
  9 vias: VU007, 009, 016, 019, 022, 034, 042, 072, 081): median 16.21, sd 0.17.
- B.Cu ring d (80 vias): median 16.89, mean 16.90, sd 0.20. Free-ish (26 vias, e.g. VU002 16.76, VU010 16.89,
  VU037 16.98, VU050 16.70, VU082 16.69): median 16.81, sd 0.16.
- Cross-sections on free vias (`edges`, x / y): F.Cu VU081 16.17 / 15.49, VU009 16.47 / 16.18, VU007 16.08 /
  16.42, VU072 15.84 / 16.21, VU079 16.00 / 15.68; B.Cu VU010 16.84 / 16.77, VU037 17.09 / 16.99, VU002 17.18 /
  16.83, VU050 17.07 / 16.43, VU083 17.09 / 16.51.
- Brightness levels are alike on both photos (F.Cu thr ~159, dark 85-88 / light 226-233; B.Cu thr ~160, dark
  82-88 / light 231-236), so the 0.8 mil F/B difference is consistent (sd 0.1 per via in radius) and not a
  threshold artefact; it cannot be a scale error either (5 % would move positions by ~30 mil). It is probably a
  real outer-layer etch / plating difference. Drawn d 16.5 is the F/B midpoint, 0.4 from each layer.
- **Suggested change: none** (one via type, one pad size). Only if the orchestrator wants the outer copper exact:
  a KiCad padstack with front 16.1 / back 16.9 would match the photos better. Classified ok.
- On the overlay the cyan via circle sits on the photo ring edge on both layers (F.Cu slightly outside, B.Cu
  slightly inside); the difference shows only at zoom 10+.

### 4. Hole size -- ok
- `holes F.Cu 0 0 645 375 --dmin 3 --dmax 10`: 83 holes matched, d median 6.24 (clean blobs rms < 2.5 px: n 63,
  median 6.24). `holes B.Cu` same box: 79 matched, median 6.07 (clean: n 56, median 6.25).
- Circle fit edge 1: F.Cu median d 6.26, B.Cu 6.18. Drawn finished hole 6.3: fair.

### 5. Hole vs ring centre -- ok (as expected)
- Hole centre - ring centre (circle fits): F.Cu (+0.80, -1.10) sd (0.35, 0.41), n 78; B.Cu (+0.78, -0.40)
  sd (0.41, 0.50), n 77. Confirms "drill ~1 mil off the ring"; the ring is the right reference.
- Largest single drill offsets: VU002 F.Cu (+2.09, -1.34), B.Cu (+2.37, -0.64) (hole d 6.5; annular ring left
  ~2.4 mil on that side); VU013 F.Cu (+1.50, -1.94); VU049 F.Cu (+0.68, -2.04); VU048 F.Cu (+1.73, -0.74).
  Drawing: drill concentric with the ring at the ring centre. Correct for a design; no change.

### 6. VU075 (31.7, 341.8) -- ok (real via, F.Cu hole looks partly closed)
- F.Cu: ring centre (31.68, 341.78), d 15.92 (`circle F.Cu 31.7 341.8 --rmax 13`, rms 1.07 px), but the hole is
  only a small dark blob: `holes F.Cu 20 330 45 355 --dmin 2.5` -> (32.11, 340.80) d 3.72; circle edge 1 d 3.87.
  The default `holes` search (dmin 4) misses it.
- B.Cu: ring offset (+0.23, -0.33), hole d 5.84. In1 / In2 / In3 / In4: hole or barrel visible (montage 4). It is
  31.7 mil from the left edge, well inside the mouse-bite strip (x < ~20).
- Probably copper smeared into the hole by the grinding. Drawn as a normal via: right.

### 7. VU064 (303.8, 282.4), F.Cu -- ok (via ring merged with U2.E4)
- The via is not on the BGA diagonal grid like the other BGA vias; on F.Cu its ring touches ball pad U2.E4
  (312.25, 272.24): centre distance 13.2 mil, ring r 8.25 + pad r 6.86 = 15.1, so the drawn copper overlaps by
  ~1.9 mil. The photo (`z_VU064_F.Cu.png`) shows the ring and the E4 pad joined by continuous copper, and the ring
  fit is centred (offset -0.01, +0.03; B.Cu -0.41, +0.11). Drawing matches the photo; expect DRC to report the
  via touching U2.E4 until nets are assigned.

### 8. Close vias VU041 / VU046 -- ok (two vias)
- Centre distance 23.9 mil; their anti-pads merge on In4 (tile `t_In4.Cu_567_195`), but every layer shows two
  separate holes and two rings (montage 2). Not merged; correct.

### 9. Note for the tracks step (not a via change): B.Cu necks VU003..VU008 to the 0402 pads above
- On B.Cu each of VU003 (C24.2), VU004 (R9.1), VU005 (R9.2), VU006 (C25.2), VU007 (R8.1), VU008 (R8.2) is joined
  to the pad above it by a broad copper neck (`z_VU005_B.Cu.png`, `z_VU008_B.Cu.png`, montage 0 B.Cu column).
- Drawing: ring-to-pad bbox gap (via d 16.5, pad 19 x 19, from `items.py`): VU003 +0.42, VU004 -0.05, VU005
  -1.25, VU006 -0.28, VU007 +0.16, VU008 +1.16 mil. So VU003, VU007, VU008 do not touch their pad in the drawing
  although the photo shows them connected. The via positions are right (B.Cu ring offsets: VU003 -0.06/-0.30,
  VU007 -0.09/+0.39, VU008 +0.03/+0.05); the tracks step needs a short stub / neck on B.Cu for these six.

### 10. Things that are not vias -- ok (correctly not drawn)
- ~12 mil dark blobs (rms 9-12 px) about 12-14 mil from a via, found by `holes` on F.Cu / In2 / In3 / B.Cu: the
  thermal-relief gaps between spokes around VU001, VU012, VU025, VU031, VU048, VU054, VU057, VU063, VU068, VU071,
  VU073, VU078, VU081 (e.g. F.Cu (161.0, 34.0) and (179.8, 33.8) at VU001, F.Cu (36.9, 293.4) at VU068, B.Cu
  (444.7, 309.5) at VU073, B.Cu (400.6, 340.9) at VU081). Also (54..73, 372..373) on In2 / In3 / B.Cu: gaps
  around VL001 (lower half).
- In3 (461.2, 66.0) d 3.45, rms 4.2 px: a dark speck inside VU008's In3 pad, 5.3 mil from its centre; no hole on any
  other layer: pit / dirt.
- Anti-pad search on In1 / In4 (`--dmin 20 --dmax 32`): every unmatched blob is a group of thermal gaps
  (rms 18-51 px) or part of VU045's In4 anti-pad ((448.0, 196.9) d 15.1).
- Mouse-bite holes at the left / right edges (y ~279 and down, x < ~20 and > ~625): not drawn; correct.

## Completeness and blind / buried (counts)
- F.Cu: `holes --dmin 3 --dmax 10` 83 holes, 83 matched one-to-one, 0 unmatched. Default search: 85 blobs = 82
  vias + 3 thermal gaps (VU075's small hole missed, see 6).
- B.Cu: `--dmin 3 --dmax 10` 79 holes, all matched; the 4 not found (VU008, VU046, VU061, VU070) have a hole edge
  in the circle fit and a visible hole in the montage. Default search: 96 blobs = 78 vias + 18 thermal gaps.
- Rings: F.Cu and B.Cu ring present at all 83 drawn vias (81 / 80 clean circle fits, the rest by cross-sections
  or restricted fits).
- Inner layers: the montage shows the hole (plane-joined: dark hole in copper), the plated barrel (light ring in
  laminate, d ~9) or a hole inside an anti-pad at **every** one of the 83 vias on In1, In2, In3 and In4. No via
  stops at an inner layer: no blind or buried via in this area.
- Visual tile scan of all six layers: no hole or ring without a drawn via, no drawn via without a hole.

## Per-via ring centres (ring centre - drawn, mil) and ring diameters

Method: `measure.py A circle LAYER --at X,Y ... --rmax 13`, edge 2 (light->dark, r 6.5..10.5, rms < 3 px).
Marks: `x` = from `edges` cross-sections; `p` = circle with other options (VU076 F.Cu `--a0 40 --a1 320`;
VU009 B.Cu `--rmax 11`); `r` = fit with rms 3.7 px (trace / pour around the ring). Ring d on the pour / thermal
vias (VU001, VU012, VU031, VU048, VU068 on B.Cu: 17.1-17.5) is the thermal-gap edge, not a free ring.

| via | drawn (x, y) | F.Cu ring dx, dy | F.Cu ring d | B.Cu ring dx, dy | B.Cu ring d |
|---|---|---|---|---|---|
| VU001 | (170.4, 43.0) | +0.04, -0.01 | 16.58 | +0.34, +0.12 | 17.44 |
| VU002 | (563.1, 45.1) | -0.03, -0.05 | 16.45 | +0.18, -0.26 | 16.76 |
| VU003 | (232.6, 61.1) | -0.00, -0.05 | 16.02 | -0.06, -0.30 | 16.83 |
| VU004 | (265.1, 60.5) | +0.02, -0.00 | 15.84 | -0.09, +0.10 | 16.68 |
| VU005 | (304.3, 59.3) | -0.02, +0.04 | 16.07 | +0.08, +0.07 | 16.85 |
| VU006 | (390.0, 59.7) | -0.02, +0.01 | 16.12 | +0.09, +0.49 | 16.93 |
| VU007 | (422.5, 59.7) | -0.01, -0.00 | 16.22 | -0.09, +0.39 | 16.62 |
| VU008 | (461.9, 60.7) | +0.02, -0.04 | 16.06 | +0.03, +0.05 | 16.80 |
| VU009 | (585.3, 64.6) | +0.04, -0.04 | 16.34 | -0.25, -0.00 p | 16.73 |
| VU010 | (170.6, 68.0) | -0.05, +0.02 | 16.10 | -0.05, -0.03 | 16.89 |
| VU011 | (359.5, 67.0) | -0.01, -0.01 | 16.06 | -0.04, +0.41 | 16.75 |
| VU012 | (45.0, 86.5) | -0.05, +0.02 | 15.99 | -0.37, -0.38 | 17.23 |
| VU013 | (123.3, 86.3) | -0.01, -0.01 | 15.93 | +0.19, -0.26 | 17.01 |
| VU014 | (359.6, 98.4) | +0.00, -0.03 | 16.18 | -0.06, +0.36 | 16.86 |
| VU015 | (391.0, 98.6) | -0.01, -0.04 | 16.09 | +0.04, +0.03 | 16.88 |
| VU016 | (422.4, 98.5) | +0.01, +0.02 | 16.20 | +0.05, +0.01 | 16.82 |
| VU017 | (454.2, 98.2) | -0.04, +0.03 | 16.08 | -0.17, +0.09 | 16.74 |
| VU018 | (533.1, 97.2) | -0.02, +0.02 | 16.36 | -0.36, -0.13 | 16.98 |
| VU019 | (612.8, 105.9) | +0.02, +0.05 | 16.25 | -0.12, +0.21 | 16.63 |
| VU020 | (44.8, 123.9) | -0.03, +0.01 | 16.01 | +0.42, -0.15 | 16.77 |
| VU021 | (123.5, 123.4) | -0.03, +0.04 | 16.07 | +0.19, -0.02 | 17.00 |
| VU022 | (486.7, 127.9) | +0.03, +0.01 | 15.95 | -0.10, -0.15 r | 16.93 |
| VU023 | (170.6, 130.7) | -0.01, +0.03 | 16.22 | +0.17, -0.01 | 16.92 |
| VU024 | (202.3, 131.0) | +0.02, -0.00 | 15.96 | -0.20, -0.49 | 16.94 |
| VU025 | (233.9, 130.7) | +0.13, -0.03 | 16.75 | -0.16, -0.31 | 16.86 |
| VU026 | (328.1, 130.3) | -0.04, +0.00 | 16.23 | -0.15, -0.11 | 16.86 |
| VU027 | (390.9, 130.0) | +0.02, -0.02 | 16.15 | +0.17, +0.05 | 16.88 |
| VU028 | (454.0, 129.8) | +0.04, +0.05 | 16.25 | -0.12, +0.31 | 16.58 |
| VU029 | (525.2, 131.0) | +0.03, -0.04 | 16.12 | -0.07, -0.16 x | 16.70 |
| VU030 | (612.8, 132.7) | -0.03, +0.04 | 16.17 | -0.18, +0.27 | 16.49 |
| VU031 | (44.8, 160.7) | +0.02, -0.04 | 16.18 | +0.35, -0.40 | 17.14 |
| VU032 | (123.4, 160.2) | +0.04, -0.04 | 16.16 | +0.29, -0.33 | 17.04 |
| VU033 | (170.7, 162.2) | -0.03, +0.03 | 16.23 | +0.04, -0.25 | 17.08 |
| VU034 | (202.2, 162.2) | +0.01, +0.05 | 16.21 | +0.01, -0.33 | 16.82 |
| VU035 | (233.7, 162.0) | -0.03, +0.05 | 16.15 | -0.00, -0.07 | 16.81 |
| VU036 | (327.9, 162.5) | +0.04, -0.04 | 16.10 | +0.01, +0.35 | 16.92 |
| VU037 | (391.1, 161.5) | +0.04, +0.03 | 15.90 | -0.14, +0.28 | 16.98 |
| VU038 | (454.2, 161.2) | +0.05, +0.02 | 16.35 | -0.19, +0.33 | 16.96 |
| VU039 | (613.9, 160.5) | -0.00, -0.01 | 16.03 | -0.31, -0.10 | 16.42 |
| VU040 | (489.6, 174.3) | -0.01, +0.04 | 16.29 | -0.21, -0.24 | 16.77 |
| VU041 | (522.1, 171.2) | +0.03, +0.04 | 16.24 | +0.26, -0.18 | 17.03 |
| VU042 | (170.7, 193.7) | +0.01, +0.04 | 16.27 | +0.04, -0.28 | 16.80 |
| VU043 | (202.3, 193.6) | -0.02, -0.04 | 16.09 | +0.07, -0.04 | 16.90 |
| VU044 | (233.6, 193.3) | +0.02, +0.15 x | 16.00 | +0.05, +0.03 | 16.70 |
| VU045 | (454.2, 193.3) | +0.02, -0.04 | 16.52 | -0.36, -0.17 | 17.12 |
| VU046 | (533.9, 192.0) | +0.04, -0.01 | 16.29 | -0.00, -0.11 | 16.66 |
| VU047 | (611.8, 188.2) | -0.03, -0.01 | 16.24 | -0.29, -0.02 | 16.70 |
| VU048 | (44.8, 199.7) | -0.04, +0.01 | 15.76 | +0.24, -0.38 | 17.45 |
| VU049 | (123.7, 199.4) | -0.05, -0.03 | 15.88 | -0.08, -0.36 | 17.05 |
| VU050 | (296.7, 223.4) | -0.01, -0.01 | 16.01 | -0.25, +0.34 | 16.70 |
| VU051 | (328.1, 224.3) | +0.02, -0.04 | 16.09 | -0.20, +0.57 | 16.84 |
| VU052 | (391.0, 224.5) | +0.17, -0.12 | 16.19 | -0.01, +0.00 | 16.87 |
| VU053 | (454.3, 224.6) | +0.04, -0.01 | 16.25 | -0.23, -0.11 | 17.21 |
| VU054 | (142.5, 249.9) | +0.04, +0.01 | 15.97 | -0.17, -0.09 | 17.21 |
| VU055 | (534.9, 249.4) | -0.00, +0.05 | 16.39 | -0.26, -0.25 | 16.86 |
| VU056 | (613.4, 249.6) | +0.03, -0.04 | 16.03 | +0.03, -0.45 | 16.60 |
| VU057 | (172.9, 256.1) | -0.02, +0.01 | 16.12 | -0.20, +0.22 | 17.05 |
| VU058 | (359.7, 256.0) | +0.01, -0.03 | 16.08 | -0.05, +0.10 | 16.92 |
| VU059 | (391.2, 256.0) | +0.01, +0.03 | 15.96 | -0.08, -0.05 | 16.98 |
| VU060 | (454.2, 255.9) | -0.02, +0.01 | 16.18 | -0.14, +0.12 | 17.06 |
| VU061 | (583.1, 275.1) | -0.04, +0.00 | 15.98 | -0.10, -0.13 | 16.97 |
| VU062 | (234.1, 287.3) | -0.05, -0.01 | 16.04 | -0.42, +0.16 | 16.95 |
| VU063 | (265.3, 287.5) | +0.02, -0.02 | 16.12 | -0.16, -0.12 | 17.02 |
| VU064 | (303.8, 282.4) | -0.01, +0.03 | 16.04 | -0.41, +0.11 | 17.00 |
| VU065 | (328.2, 287.4) | -0.02, +0.03 | 16.20 | -0.25, +0.11 | 17.00 |
| VU066 | (358.8, 287.4) | -0.04, +0.04 | 16.05 | -0.05, -0.06 | 17.09 |
| VU067 | (484.5, 288.6) | -0.01, +0.02 | 16.19 | +0.24, -0.25 | 17.23 |
| VU068 | (46.0, 302.3) | -0.04, +0.02 | 16.08 | +0.41, +0.33 | 17.43 |
| VU069 | (534.8, 299.9) | -0.04, +0.05 | 16.21 | -0.21, -0.39 | 16.48 |
| VU070 | (613.6, 300.0) | +0.05, +0.03 | 15.61 | -0.27, -0.22 | 16.63 |
| VU071 | (202.4, 318.3) | -0.00, +0.05 | 16.52 | -0.21, +0.28 | 17.05 |
| VU072 | (359.6, 318.8) | -0.04, -0.04 | 16.09 | -0.04, +0.01 | 16.91 |
| VU073 | (453.9, 318.9) | +0.02, +0.04 | 16.12 | -0.02, -0.10 | 17.16 |
| VU074 | (485.4, 319.0) | -0.02, -0.02 | 16.04 | +0.23, -0.03 | 16.92 |
| VU075 | (31.7, 341.8) | -0.02, -0.02 | 15.92 | +0.23, -0.33 | 16.94 |
| VU076 | (534.3, 337.7) | -0.02, -0.06 p | 15.74 | +0.32, -0.60 | 16.81 |
| VU077 | (613.3, 337.8) | -0.02, +0.04 | 15.92 | +0.03, -0.33 | 16.71 |
| VU078 | (171.1, 349.8) | +0.00, +0.08 | 16.01 | -0.20, +0.38 | 16.67 |
| VU079 | (202.5, 350.0) | +0.04, -0.03 | 16.10 | -0.12, +0.24 | 16.67 |
| VU080 | (233.9, 350.0) | +0.02, +0.01 | 16.08 | -0.02, +0.14 | 16.80 |
| VU081 | (390.9, 350.5) | +0.03, -0.00 | 15.82 | +0.31, -0.31 | 17.01 |
| VU082 | (453.9, 350.5) | +0.00, -0.04 | 16.13 | +0.01, -0.04 | 16.69 |
| VU083 | (485.2, 350.6) | -0.01, +0.01 | 16.01 | +0.39, -0.09 | 16.72 |
