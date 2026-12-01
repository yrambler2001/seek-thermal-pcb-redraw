# Step 5 review: B.Cu tracks, box x 470-600, y 0-473 (reviewer rbb, review 1)

Independent review of the B.Cu tracks in the frozen review build `rv5b` against the B.Cu photo (photos and drawing only:
`view.py`, `items.py`, `measure.py`, `trackcheck.py`). Widths are raw photo readings unless marked "design"
(design = raw + 0.2). "Offset" = photo centreline minus drawn centreline, across the track (`measure.py B cut B.Cu ...
--len 8-12`, cut across the track). Coordinates in mil.

## Summary

| class | count | what |
|---|---|---|
| wrong | 2 | the three VIN_LDO links C14.1-L27.1 (TBA023) and U1.3-C14.1 / U1.4-L27.1 (TBA021 / TBA022): a constant ~6.2 raw (6.4 design) run, drawn thin |
| doubtful | 1 | the link C11.2-VCW013 (TBB005): 7.33 design at the waist, its axis 0.8 above the drawn line and in line with the thin SHUTTER_A trace east of the via |
| ok | everything else | 56 segments in the box checked, ~260 cuts |

trackcheck (`trackcheck.py B B.Cu --work rv5b --box 470 0 600 473`): 13 groups joined, 3 open (pour groups only, see
"Undrawn copper"), **0 EXTRA JOIN, 0 loose**. No plain trace missing, no drawn track without copper under it.
Clearance: none listed in this box; nothing seen on the photo that would need one.

## Findings

### W1 (wrong, width class) -- C14.1 - L27.1, TBA023 (VIN_LDO), x 495.4, y 246-263

- **Photo:** between C14.1's bottom edge (~246.3) and L27.1's top edge (~263.0) the link is a straight run of constant
  width with parallel edges; it flares only in the last ~2 mil at each land. Cuts across it (angle 0, `--len 8`) every 1 mil:
  y 249 6.89, 250 6.38, 251 6.38, 252 6.25, 253 6.13, 254 6.18, 255 6.08, 256 6.16, 257 6.10, 258 6.30, 259 6.39,
  260 6.64, 261 8.85; centre x 495.39-495.52 all along. Mean of y 250-259: **6.24 raw = 6.44 design**.
- This is not a thin track with teardrops: a thin link with flares narrows to a V-shaped waist (e.g. the TH1 -> R9.1 neck
  in the same box, 12-mil gap: 9.5 / 7.4 / 6.4 / 7.5 / 11.7 at y 77 / 80 / 83 / 86 / 88), not to a flat 10-mil run. It is
  also clearly below mid (R2's legs read 7.12-7.54 raw) and above thin (raw 4.11 +- 0.28).
- **Drawing:** TBA023 w 4.33, C14.1 centre -> L27.1 centre (x 495.775-495.785); offset -0.35 (fine).
- **Suggested change:** TBA023 an own width: **`w: 6.4`** (mean design width of 10 cuts), or `w: 6.3` (0.16 mm) if the
  orchestrator prefers the round metric value that fits; path unchanged. DRAFTING.md names this link with "thin by its
  narrowest reading if its edges are straight flares, else an area": the photo shows neither, a constant run between the
  classes, so the orchestrator decides.

### W2 (wrong, width class) -- U1.3 - C14.1 (TBA021) and U1.4 - L27.1 (TBA022), VIN_LDO, x 466-487, y 241 / 266

Only x >= 466 checked (the U1 ends lie in the box west of mine).
- **Photo:** each link has a constant-width waist right after U1's land, then a long curved (concave) flare into C14.1 /
  L27.1, its centre drifting toward those lands' centres. Cuts every 1 mil (angle 90, `--len 8`):
  - TBA021 (y ~240.9): x 468 6.69, 469 6.39, 470 6.19, 471 6.30, 472 6.14, 473 6.24, 474 6.18, 475 6.25, 476 6.23,
    477 6.48, then 478 6.77, 480 7.38, 482 8.86, 484 10.10, 486 12.28; centre 240.74-240.89 at x 468-477 (drawn 240.945).
    Mean x 469-477: **6.27 raw = 6.47 design**.
  - TBA022 (y ~266.5): x 468 6.82, 469 6.45, 470 6.37, 471 6.19, 472 6.18, 473 6.08, 474 6.18, 475 6.23, then 476
    6.73, 478 7.56, 480 8.13, 482 9.18, 484 11.19; centre 266.07-266.42 at x 468-475 (drawn 266.535). Mean x 469-475:
    **6.24 raw = 6.44 design**.
- The same width as W1 (all three VIN_LDO links 6.44-6.47 design): one trace width with teardrops at the lands, not thin.
  The flares are curved, not straight, so DRAFTING's "thin if straight flares" case does not apply either.
- **Drawing:** TBA021 / TBA022 w 4.33; centrelines within 0.1-0.25 of the waist (fine).
- **Suggested change:** TBA021 and TBA022 the same own width as TBA023 (**`w: 6.4`**, or 6.3 = 0.16 mm); paths unchanged.
  The reviewer of the box west of x 470 may report the same.

### D1 (doubtful) -- link C11.2 - VCW013, TBB005 (SHUTTER_A), x 544-551, y ~131.5

- **Photo** (cuts angle 90, `--len 9`, every 0.5 mil): width 8.71 (x 545), 8.12, 7.63, 7.35, **7.13 (547)**, 7.16, 7.19,
  7.24, 7.37 (549), 7.61, 7.88, 8.14, 8.42 (551). Narrowest **7.13 raw = 7.33 design**, flat within 0.25 over x 546.5-549.5.
  Centre **131.50-131.59** at every cut x 545-549.5 (12 cuts); top edge 127.86-128.00, bottom edge 135.09-135.27.
- **Drawing:** TBB005 w 4.33 from C11.2's centre (535.115, 132.28) to VCW013's centre (558.6, 132.5): at the waist the
  drawn line is at 132.38-132.42, i.e. **0.8-0.9 below** the photo's link centre (segcheck: -0.82 / -0.67 at x 546.9 /
  550.1). The link is short (land edge 543.97 to ring edge 550.85), so centre-to-centre is allowed by the Ends rule (axis
  0.73 from C11.2's centre, 0.95 from VCW013's), but only just.
- **What points to a different reading:** the link's top edge (127.86-128.00) is exactly in line with the top edge of the
  thin SHUTTER_A trace that leaves VCW013 eastward (TBB006/2: centre 130.1 +- 0.1, raw 4.15-4.45 at x 579-604, top edge
  127.9-128.0), and the link is centred on neither land: C11.2's land reads centre y 132.41 (`measure.py rect`), VCW013's
  B.Cu ring (558.82, 132.73) (`circle`). The east trace itself passes 2.4 above VCW013's centre and shows a long
  teardrop skewed toward the via (x 563.7 11.91 / 566.8 8.20 / 569.9 6.33 / 573.0 5.44 / 576.1 4.81 / 579.2 4.21 raw,
  centre +2.4 -> +0.1). The simplest reading: **one thin trace at y 130.1 from inside C11.2 straight east to U2.D8,
  with VCW013 dropped on it 2.4 mil off-axis**; the copper below the trace in the link (to 135.1) is the teardrops of
  C11.2 and VCW013.
- **Width:** 7.33 design is at the thin / mid edge. Neighbours of the same kind in this box (land / ball to via across a
  ~6.7-mil gap, all flare): the A10 / B10 / C10 dogbones narrowest 6.30 / 6.14 / 6.28 raw (thin), the wide links 9.14-9.34
  raw; the F.Cu mid links read 7.9-8.4 raw. With the reading above the link is the thin trace plus teardrops: **thin, as
  drawn**.
- **Suggested change (orchestrator's choice):** TBB005 `path: [[535.115, 130.1], [558.6, 130.1]]`, w 4.33 (ends inside
  C11.2 on the axis, 2.2 above its centre; TBB006/1's stub (558.6, 130.1) -> VCW013 keeps the via joined). Otherwise keep
  TBB005 as drawn (thin, centre to centre, within the Ends rule). Not mid: the extra width is one-sided.

## Checked and right (ok)

Cuts per track (`segcheck`: a cut across the drawn line every ~3 mil, plus the fine cuts named); offsets are photo minus
drawing, widths raw.

**SHUTTER_B (TH1 -> R9.1 -> C11.1 -> east):**
- **TH1 -> R9.1 neck, TBB001** (brief's point): V-shaped waist, narrowest **6.42-6.48 raw (6.6-6.7 design) at y 82-84 ->
  thin** by the link rule. Axis at the waist 496.38 / 496.27 / 496.04 / 496.20 (y 82 / 84 / 86 / 88), drawn **496.3**:
  right. Above y ~79 the copper shifts right (+0.6 / +1.7 at y 80 / 77): TH1's flare. The end (496.3, 65.6) lies in TH1's
  copper (photo copper x ~493-506 at y 66) and 4.2 inside the drawn pad. 15 + 10 cuts.
- **R9.1 -> C11.1, TBB002:** thin run x 495.34-495.40 at y 110-120 (raw 4.31-4.85), drawn 495.65-495.70: offset -0.3
  (noise). The segment runs centre to centre, 0.26 deg off vertical; fine by the Ends rule. 11 + 11 cuts.
- **C11.1 -> east, TBB003/1-11** (to x 606): every segment within -0.19..+0.25 (raw 3.91-4.67); the corners at
  (495.745, 146.095), (499.35, 149.7), (508.05, 149.7), (515.65, 157.3), (515.65, 179.05), (521.25, 184.65), (566.93,
  184.65), (574.69, 176.89), (574.69, 167.78), (580.99, 161.48) sit where the photo bends; 0 / 45 / 90 as the photo shows.
  The run toward U2.D9 reads 4.09-4.51 up to x 604 (the part next to D9 is east of the box). ~40 cuts.

**SHUTTER_A:** **TH2 -> R8.2, TBB011:** raw 3.55-4.14 (x 509-516), offset -0.29..+0.12; the start (495.5, 381.3) is
inside TH2's ring, where the trace leaves the ring's flare (x ~500-505). 11 cuts. **VCW013 -> east, TBB006/2:** centre
130.1 +- 0.1 at x 579-604, raw 4.15-4.45 (the via side: D1). 15 cuts.

**P2_5, R9.2 -> U2.D10, TBB004/1-6:** all runs within -0.38..+0.20, raw 3.98-4.80 (one 4.80 at x 523.5 = R9.2's flare);
corners (518.38, 97.22) / (515.3, 100.3) / (515.3, 142.7) / (521.9, 149.3) right; no neck-down step before D10 (4.15-4.46
from x 524 to 570, then D10's flare from x ~573): thin all along. The run ends inside D10 (3.8 inside its edge) with a
45-degree stub to the centre (axis 3.16 off D10's centre). ~30 cuts.

**P1_17, R8.1 -> U2.H10, TBB012/1-5:** offsets -0.29..+0.19, raw 3.90-4.44; corners (546.745, 341.935), (558.7, 329.98),
(558.7, 302.92) right; no step before H10 (4.02-4.32 to x 580, flare from x 582): thin all along. ~30 cuts.

**USB0_RREF, R22.2 -> (U2.F3), TBB009/1-5:** offsets -0.32..+0.26, raw 3.86-4.61; corners right. ~25 cuts.

**CAM_DATA0, (VW026) -> (U2.K2), TBB013/2-4:** y 403.37 run offsets -0.17..+0.23 (raw 3.46-4.31; one 3.46 at x 505.2,
the cuts around it 3.76-3.97: local, thin); diagonal -0.26..+0.16 (raw 3.78-4.43); y 369.65 run -0.36..+0.01 (mean
-0.22, raw 4.17-4.51); corners (541.22, 403.37) and (574.94, 369.65) right. ~50 cuts.

**+2V8, TP9 -> west, TBA011:** offsets -0.12..+0.10, raw 4.06-4.27 (x 468-480); stub to TP9's centre fine. 10 cuts.

**Dogbones (thin, one segment ball centre -> via centre):** U2.A10 - VCW001 (TBB014, CAM_FRAME) narrowest 6.30 raw,
U2.B10 - VCW004 (TBB015, P2_9_P1_0) 6.14, U2.C10 - VCW008 (TBB016, VDD) 6.28 (all 6.3-6.5 design: thin); waist on the
drawn axis (offsets -0.37..+0.37). 7 + 10 cuts each.

**Wide links (w 9.84), narrowest reading raw -> design:**
- L27.2 - VW019, TBB010 (VIN): 9.26 -> 9.46 (y 285; 9.26-9.76 over y 284-288), centre 534.66-534.80, drawn ~535.0
  (-0.25).
- C27.2 - VCW017, TBB007 (VDD): 9.34 -> 9.54 (x 548-550), centre 167.30-167.43, drawn 167.47 (-0.1).
- C27.1 - VW008, TBA032 (GND): 9.30 -> 9.50 (x 481), centre 167.14-167.53, drawn 167.4.
- R22.1 - VW010, TBA033 (GND): 9.14 -> 9.34 (x 481), centre 202.11-202.62, drawn 202.46.
- R22.1 -> C14.2, TBA034 (GND trace): vertical x 515.05 raw 8.92-9.62 (offset -0.35..+0.12); the upper diagonal x-y
  305.6-306.0 (drawn 306.1); the lower diagonal raw 9.96 / 10.33; it flares into C14.2's whole left side (teardrop).
- VCW021 - U2.F10, TBB008 (VDD, the longer link): narrowest 9.76 raw (x 579) / 9.80 on the diagonal -> ~10.0 design:
  wide. The diagonal's centre x-y 366.5-367.4 at mid-length (drawn 367.09); the last run's centre 208.5-209.0 (drawn
  209.13). The first run's top edge (197.7-198.0) matches the drawn edge; its centre drifts 202.55 -> 204.05 from x 563
  to 570 because the bottom edge curves into the bend (flare): no change.

Pad / via positions that the tracks name were not re-measured (step 3 / 4a), except C11.2 and VCW013 for D1.

## Undrawn copper (for the zones step)

- **West GND pour, east edge** (x ~450-490, y ~55-115; inside the box x 470-490): joins VW002 (463.1, 47.2) and VW004
  (464.3, 105.6) just west of the box; a stepped east edge at x ~481-490, kept clear of TH1's neck and R9.1.
- **West pour finger above TH2** (x 440-484, y 321-330, pointed east end at ~(484, 322)): part of the pour wrapping TH2's
  west side; between TP9's trace (TBA011) and TH2's clearance.
- **South GND pour** along the bottom edge (y ~405-440, from x < 440 to beyond 600) with a round clearance around FID5
  (565.5, 418.9); east of x ~575 it rises to the piece holding **VCW029** (582.4, 385.9) and on to C26.1 (GND, x 613)
  (trackcheck: VCW029, C26.1 "no copper drawn").
- **VCW027's pour piece** (561.9, 350.3) running east at y ~340-367 (x 555 to beyond 600) with fingers between U2.K10 /
  K9; separated from VCW029's piece by the CAM_DATA0 run at y 369.65.
- Teardrop-sized copper that KiCad's teardrops should cover (not tracks): VCW013's east teardrop (~15 mil long, see D1),
  D10's flare on TBB004 (x 573-585, up to 13 wide), the GND trace's flare over C14.2's whole left side, the curved
  bottom edge of the VCW021 - F10 link, the U1 / C14 / L27 flares of W1 / W2.
