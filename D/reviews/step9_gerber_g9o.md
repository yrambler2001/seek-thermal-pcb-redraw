# Step 9 review g9o: board D fab files, outer copper (F.Cu / B.Cu) vs the photos

Independent reviewer g9o (2026-11-25): photos, fab files, gerbcheck results and the faithful build only. Saved by the
orchestrator; the orchestrator's decisions are at the end.

**Result:** nothing differs at 1x, and the plotting did not lose or change any kind of feature. Teardrops, flat via rings, relief cut-outs, the pours, the edge pull-back and P1's lands are all in the Gerbers. All the differences I found are under 4.5 mil and cosmetic. Most of them come from design choices made in earlier steps (relief keep-out radius, KiCad's clearance corners, some outline corners and junctions). The largest blob (387 mil²) is the F.Cu photo's fault, not the file's.

Crops are in `work\D\views\g9o\`. Helper scripts and the full blob lists (`zc_*.txt`, `cls_*.txt`, `relief_corners.txt`) are in the session scratchpad `g9o\`.

## What I checked
| Item | How |
|---|---|
| Fab file = design | gerbcheck log: F.Cu / B.Cu equal the design apart from slivers; aperture and region lists of the .gtl / .gbl files |
| Fab vs photo, everything | `zonecheck --gerber` myself, every blob of 2 mil² or more (F.Cu: 77 MISSING / 303 EXTRA; B.Cu: 81 / 298); each blob tagged by the nearest feature; contact sheets of every blob ≥ 2.5 thick or ≥ 10 mil²; whole-layer views |
| Teardrops | 207 (F.Cu) / 161 (B.Cu) regions in the files; every track end in a via or land checked for a teardrop; the junction blobs looked at on crops |
| Flat via rings | 32 F.Cu / 38 B.Cu vias: smaller via plus a ring zone (PZF_ / PZB_) |
| Pours and reliefs | relief keep-out corner radius measured at 61 corners (measure.py edges along each corner's bisector); land clearance at sides and diagonals |
| Edge pull-back | measure.py edgeline along the left, right and top sides, the chamfer and both notches, both layers |
| P1, U2, J1, J3 | measure.py cut / circle / edges; the F.Mask photo for P1's end pads |

## Findings

**W1 — Relief cut-outs on F.Cu: corners too round (systematic).**
- **Where:** relief keep-outs JF001–JF005 (x 42–80 and 100–138, y 102–308), JF008–JF010, JF032, JF033; on B.Cu, JB004.
- **Measured:** they are drawn with corner radius 9.0. The photo's pour edge sits on average 2.3 mil further out along each corner's bisector:
  - JF001–JF005 and JF008–JF010: +1.5 to +3.9 mil, so the photo's corner radius is about 0.5–4.
  - JB004: +2.1 to +2.5.
  - zonecheck EXTRA blobs at these corners are 10–23 mil², 2.1–3.6 thick, e.g. (102.0, 307.1) 22.7 mil² / 3.6 thick, (96.4, 304.9), (137.0, 305.5), (85.2, 221.0), (567.3, 391.2).
- **The opposite case:** a few photo corners are rounder than drawn. JF007 (the pocket at x 591–607, y 296–310) has a photo radius of 12–14.5 (MISSING (602.7, 306.2) 17.8 mil², 2.1 thick). JB012 reads 11.4–12.6 (−1.0 to −1.5).
- **Not the cause:** the keep-outs' outer extents are right (JF002 drawn x 42.4–80.4, photo 42.6–80.2).
- **Verdict:** real and cosmetic; the original's relief gaps are near-square rectangles.
- **Fix:** set the corner radius per keep-out: about 2 for JF001–JF005, JF008–JF010, JF032, JF033 and JB004; about 13 for JF007 and JB012. Or accept.
- **Crops:** `p_f_JF002.png`, `f_136_271.png`, `sheet_F_a.png`, `sheet_F_b.png`.

**W2 — Pour clearance around other-net lands: KiCad rounds the corners, the original has near-square corners (systematic).**
- **Example, B.Cu C19.2 (RESET_N inside GND):**
  - At the sides, the photo gap is 7.8–8.1; the file's is 7.7.
  - Along the corner diagonals, the photo gap is 9.7–10.2; the file's is 7.8. That is 2.0–2.4 mil of extra copper per corner (photo corner radius about 3).
  - zonecheck: (262.5, 405.2) 13.6 mil², 2.5 thick; (293.4, 405.5); (262.2, 372.9).
- **Elsewhere:** the same pattern at about 20–30 corners per layer, each 2.0–2.8 thick and 8–15 mil². Examples: F.Cu (435.7, 498.1), (436.3, 488.6); B.Cu (471.6, 695.6), (503.8, 735.6), (605.9, 691.7).
- **Verdict:** real, cosmetic. The file's gap still meets the clearance rule.
- **Fix:** none practical. KiCad's zone fill always rounds clearance corners; only square keep-outs around each land would change it. Accept.
- **Crops:** `b_278_392.png`, `p_f_436_495.png`, `sheet_B_a.png`, `sheet_B_b.png`.

**W3 — B.Cu pour ZB01: sharp corners at both ends of the top-left chamfer, rounded on the photo.**
- **Lower-left end** (file vertex at (10.3, 113.2)): the photo edge measured with horizontal profiles (file in brackets):

  | y | 107.2 | 110.5 | 113.7 | 116.9 | 120.2 | 123.4 | 126.6 | 129.9 | 133.1 | 136.3 |
  |---|---|---|---|---|---|---|---|---|---|---|
  | photo x | 17.4 | 15.8 | 14.5 | 13.9 | 12.6 | 12.3 | 11.6 | 11.1 | 10.6 | 10.3 |
  | file x | 16.3 | 13.0 | 10.3 | 10.3 | 10.3 | 10.3 | 10.3 | 10.3 | 10.3 | 10.3 |

  The file has up to 4.2 mil too much copper. EXTRA (12.6, 117.0) 57.7 mil², 4.5 thick: the largest real blob on B.Cu.
- **Upper end** (near (113, 12)): photo y 16.0 / 15.0 / 13.6 / 12.3 / 11.3 at x 108.3 / 110.5 / 112.6 / 114.8 / 116.9; file 15.2 / 13.0 / 11.3 / 10.4 / 10.3. Up to 2.3 mil (EXTRA (113.0, 12.6) 17.4 mil²).
- **F.Cu** at both places matches (the photo corner is sharp there too).
- **Verdict:** real.
- **Fix:** replace the ZB01 vertices with the measured points above.
- **Crops:** `p_b12_117.png`, `p_b_113_13.png`, `p_f12_117.png`.

**W4 — Via-to-land necks narrower than the photo.**
- **VL072 to FB3.1 on B.Cu:** the photo neck spans y 716.0–735.9 at x 162, 716.2–734.6 at x 163.5 and 716.2–733.2 at x 165. The file's 9.4 track plus teardrops stops about 5 mil short at the bottom: MISSING (163.7, 732.2) 22.4 mil², 4.0 thick.
- **Same via to C1.1 on F.Cu:** MISSING (162.5, 732.7) 6.5 mil², 2.1 thick.
- **Smaller ones on B.Cu:** VU056 to R25.1, MISSING (46.8, 290.4) 2.2 thick; VL071, MISSING (502.3, 703.4) 2.5 thick.
- **Verdict:** real; the teardrop does not fill the whole neck.
- **Fix:** a small VIN zone on B.Cu along the measured neck, from about (161, 716) to (166.5, 715.5), around the ring, to (166.5, 731.9) and (162, 735.9). Or accept.
- **Crop:** `p_b163_732.png`.

**W5 — R3.6 and R3.7 trace entries on B.Cu.**
- **Photo:** each trace ends in a short horizontal stub on the land's centre line, then turns 45°.
  - Copper at x 598.5 / 600 / 601.5 spans y 409.0–413.2 / 409.7–413.4 / 409.8–413.5 for R3.6, and 429.1–433.3 / 429.5–432.9 / 429.6–433.4 for R3.7.
  - The 45° part matches the file: x−y measured 190.0–190.4 and 170.8–171.1, drawn 190.05 and 170.92.
- **File:** the diagonal runs straight to the land's top-right corner, ending at (597.0, 406.95) and (597.0, 426.08). Its round end and teardrop stick out above the land: EXTRA (598.5, 407.5) 14.3 mil² / 2.5 thick and (598.9, 427.2) 19.2 / 3.2. Copper is missing under the trace: (598.8, 412.3) 4.4 mil² and (598.9, 431.9) 7.1 mil² / 2.5 thick.
- **Verdict:** real.
- **Fix:**
  - TBM003/1: [R3.6, (601.10, 411.05), (627.19, 437.14)]
  - TBM004/1: [R3.7, (601.73, 430.81), (613.60, 442.68)]
- **Crops:** `p_b_R36.png`, `p_b599_417.png`.

**W6 — The original's flare is on one side of the junction; KiCad's teardrop is symmetric (or absent).**
- **U2.H1, F.Cu:** the photo flare is on the upper-right: MISSING (412.5, 412.7) 2.5 thick. The file's teardrop lies over laminate on the lower-left: EXTRA (409.0, 414.8) 14.9 mil², 2.8 thick. The trace axis itself is right (x−y photo −4.6 to −5.0, drawn −4.70).
- **VU047, F.Cu:** MISSING (577.1, 237.0) 2.0 thick and EXTRA (573.2, 239.3) 2.5 thick.
- **FB1.2 with TFS001/1, F.Cu** (7.4 mil track, no teardrop): along the run the photo axis is x+y 800.75–801.2 (drawn 800.83). At the land the photo trace widens to 10–12 mil on its right side: MISSING (206.9, 601.2) 2.2 thick, EXTRA (197.0, 600.3) 2.5 thick.
- **FB3.2, B.Cu:** EXTRA (137.7, 695.4) 20.1 mil², 2.8 thick.
- **Verdict:** real, at most 2.8 mil.
- **Fix:** accept, or turn the teardrop off at these junctions and add a small fillet zone.
- **Crops:** `f_U2H1.png`, `f_U2H1_bare.png`, `p_f_VU047.png`, `p_f_FB12.png`, `p_b_FB32.png`.

**W7 — Local pour-edge shapes, 2.1–3.2 mil.**

| Spot | Blob | What the photo shows |
|---|---|---|
| B.Cu (277.4, 152.0), at U5.4 / SPIFI_SIO3 | EXTRA 33.4 mil², 3.2 thick | a bump in the gap |
| B.Cu (547.2, 65.1) | EXTRA 20.8 mil², 2.7 thick | a square step where the file has a V |
| B.Cu (515.1, 725.4), near U1.4 | MISSING 22.2 mil², 2.2 thick | at y 726 the GND copper reaches x 516.2; file 512 |
| B.Cu (314.3, 157.6), VU026 clearance | MISSING 14.6 mil², 2.8 thick | the gap is not round: fitted r 16.1, rms 0.35 |
| B.Cu (107.4, 223.2) and (71.4, 221.9) | MISSING, 1.6–2.5 thick | — |
| F.Cu (133.1, 657.1) and (166.9, 657.5), R24.1 relief | MISSING 16.4 / 14.9 mil², 1.8 thick | the relief slots' ends are rounder |

Real, cosmetic; fixing is optional.

**A1 — Artefact: P1.S4 and P1.S3 on the F.Cu photo.**
- **Blobs:** EXTRA (176.6, 937.9) 387.6 mil², 8.0 thick, and (457.9, 945.6) 82.2 mil², 2.5 thick. Also (207.8, 945.5) 13.7 mil² at the end of P1.B12.
- **Why it is an artefact:** on 4TopNoMask the outer strip of these pads shows a grey-green film, not bare laminate. Two other photos show the copper as drawn:
  - The mask photo shows silver inside the opening out to x 163.9 / y 946.2 (S4) and x 475.3 / y 946.4 (S3).
  - On B.Cu, the matching pads S1 / S2 measure left 163.0, right 476.0 and bottom 947.5–947.65.
  - The drawn L-shape is at 162.8–163 / 476.4 / 946.5–947.4.
- **The fab files are right; no fix.**
- **Crops:** `f_P1S4.png`, `f_P1S4_bare.png`, `fm_P1S4.png`, `b_P1S1.png`, `f_P1S3.png`, `fm_P1S3.png`.

## Minor (zoom-only, 1.5 mil or less, or etching)
- **Edge pull-back**, photo vs file:

  | Side | F.Cu photo / file | B.Cu photo / file |
  |---|---|---|
  | left | 9.96 / 10.5 | 10.14 / 10.3 |
  | right | 10.7 / 10.4 | 9.32 / 10.1 |
  | top | 10.9 / 10.6 | 10.99 / 10.3 |
  | chamfer (x+y) | 123.7 / 123.8 | 123.9 / 123.45 |
  | notches | equal within 0.3 | equal within 0.3 |

  Everything is within 0.8 mil.
- **Land corners:** rectangular lands have sharp corners in the file and etch-rounded corners on the photo. That gives 95 (F.Cu) and 113 (B.Cu) small EXTRA blobs, each 2.5 thick or less and 2–7 mil². Etching; no fix.
- **B.Cu reliefs JB007 and JB012:** the photo corners are rounder, by −0.1 to −1.5.
- **Small one-sided flares:** VL009 (176.7, 385.8), VL015 (176.5, 417.4), B.Cu VL036 (375.1, 533.4): 1.6–2.0 thick.
- **GND neck TGB021/1 (B.Cu, w 2.5):** the photo reads 2.4–2.9 wide, centred about 0.9 mil lower.
- **P1 fingers:** within 0.6 of the drawn centres; widths 12.5–14.1 against 13.1 drawn. The GND fingers read up to 1.3 wider than their drawn 12.3.
- **U1.5 diamond:** the vertices are etch-rounded (blobs 2.0 thick or less).
- **Flat-ring zones:** drawn as 28-sided polygons, at most 0.05 mil off a circle. The one larger blob is VU007 on F.Cu, EXTRA (362.6, 103.4) 7.6 mil², 1.8 thick.

## What I found right
- **Fab files = design:** the F.Cu and B.Cu Gerbers equal the design. Lands, the custom shapes (P1's S pads, U1, the FB pads), via pads, tracks, the zone fills and the teardrop regions are all plotted.
- **Teardrops:** present, and they match the photo's flares within about 1.5 mil almost everywhere, including the U2 dogbones (`f_dogbone.png`). Thin-track ends without a teardrop are only:
  - ends inside large lands: J1.1 and J3.20;
  - VL077, where the photo shows no flare either.

  The wide 7.4 / 9.4 joins also have none, and the photo shows none there (VU004, VL074).
- **Flat rings:** the flats follow the photo (VU007, VU018, VU062).
- **U2:** ball diameter 16.8 in the file, photo median 16.9.
- **J1:** test lands read 34.95–35.5 on the photo against 35.12 drawn, centres within 0.4; J1.1's chamfered land matches.
- **J3:** all 24 lands read 8.1–9.4 wide against 8.55 drawn, centres within 0.5.
- **P1:** all fingers in place; the end pads are confirmed by the mask photo and the B.Cu twins.
- **Copper to edge:** P1's end pads are 3.85–5.5 mil from the tip arcs, as in the original. Pours are 9.1 or more, tracks 9.6 or more.
- **Pours:** the relief extents and spokes, the no-net islands (ZF02, ZB02, ZB03) and the pour outlines along the sides all match.

## Orchestrator's decisions (2026-11-25)
- W1 (relief keep-out corners r 9 vs the photo's ~2, 1.5-3.9 mil at the corners), W2 (KiCad's rounded clearance
  corners round other-net lands), W6 (KiCad's symmetric teardrops vs the original's one-sided flares), W7 (local pour
  shapes 2.1-3.2): **accepted**, zoom-only (the project's rule against over-polishing); the clearances hold.
- W3 (ZB01's sharp corners at the chamfer ends, rounded on the B.Cu photo): **not changed**: the user's step-8 review
  chose one designed pour shape on all six layers with this corner sharp ("needs to be notrounded (check In2 and
  F.cu photo)"); B.Cu's rounding is a per-layer photo difference.
- W4 (VL072 - FB3.1 neck on B.Cu ~5 mil short at its lower end, 22 mil^2) and W5 (R3.6 / R3.7 trace entries, 2.5-3.2
  mil): **accepted**, zoom-only; the joins are made and the tracks' 45-degree runs match the photo.
- A1: the photo's artefact (the grey film on 4TopNoMask's tip strip); the files are right.
