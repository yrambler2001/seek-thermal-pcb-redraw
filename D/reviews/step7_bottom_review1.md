# Board D step 7c: independent review of the bottom side (B.Mask / B.SilkS / B.Fab), reviewer r7b

Reviewed from the photos (B.Mask = 2Bottom, B.Cu, B.Notes not needed) and the drawing only (shared build `work\D`,
`view.py --overlay auto`, the readback's label / graphic geometry, `maskcheck.py`), plus the pcb4 back photo as a reading
aid (texts and the intact print only). No decision file, draft or survey report was opened.

Coordinates: board mil. "Photo" positions are as seen on B.Mask (registration applied); drawn ink / openings are compared
after the fab shift (silk (-0.36, +0.6), mask (-0.57, -0.21)), as `view.py` shows them. A design value = photo value
minus that shift.

How I measured: text and line edges with measure.py-style profiles on the blue channel (Otsu / thr 182; the 50 % point
between mask ~135 and ink ~235), batched at points I chose (helper scripts in the scratchpad `r7b\`), every number
checked on a `view.py` crop at zoom 14-30 (`work\D\views\r7b\lm*.png`, `L_*.png`), because shine lines along the trace
edges under the texts read as ink on single profiles. Mask edges on the S channel (opening S <= ~100-120, mask >= 150),
finish on V. At this 50 % level every printed text reads about 0.5-1.3 mil beyond the drawn ink on each side (the
decided class is "printed ink - 0.5" at the survey's higher threshold: R26 reads 27.6 tall at grey thr 195, 29.4 at the
50 % level), so what matters below is the centre and the difference against that normal spread.

## Findings

### W1 - R9's text is drawn too small (size class)  (R9 designator, ~(281, 111))

- Photo: printed ink box x 257.4 .. 304.5, y 99.6 .. 119.4-121.9. Top: the R's top bar at x 288-294 starts at y 99.3-100.3,
  the 9's top at x 270-272 at 99.6 (vertical runs every 2 mil, x 256-308, blue thr 182). Bottom: the 9's tail run
  117.4-122.3 (x 274-276), the R's stem 102.7-122.4 (x 302), the leg 98.2-119.3 (x 286); a trace-edge shine band
  120.4-122.4 (B.Cu trace edge at y 120.7, also present left and right of the text at x 256 / 308) lies right under the
  baseline, so the bottom is 119.4 .. 121.9. Printed height 20-22 at the 50 % level, i.e. ~18.5-20.5 at the class's
  convention. Left / right 257.4-257.9 / 304.2-304.8 (horizontal profiles y 105-116).
- pcb4 (intact sample, same crop as C24 / C25): R9's ink spans rows 102.3 .. 126.1 = 24 mil vs C24 29 mil, so R9 is ~80 %
  of the normal designator height, not ~57 %.
- Drawing: size [13.10, 27.49], t 3.27, ink 45.16 x 16.37 (x 258.62 .. 303.78, y 102.73 .. 119.10 with the shift): the
  drawn top is ~3 mil below the print's top; length and centre are right (print centre y ~109.5-110.8 vs drawn 110.9).
- Fix: R9 class h ~16, t 4.0 (ink ~20), w ~27 (keeps the length ~45.3: 1.523 w + t), `at` unchanged. (The decided
  "R9 smaller: h ~13.4" is what the photo contradicts; uncertainty of the bottom +-1.2 because of the shine band.)

### W2 - C12 is drawn ~3 mil too long at its left end  (C12 designator, ~(141, 231))

- Photo: the mirrored "2" (the left end in top view) starts at x 110.4-111.3 (horizontal runs y 234-242: 110.7, 110.7,
  111.0, 111.3; y 222 110.5; crop `L_C12_lz.png`; the light at x 105.7-108.5, y 224-226 is a diagonal trace-edge shine).
  Right end (the C) 174.4 (y 226-234: 174.77 / 174.35 / 174.36). Printed length 64.0, centre x 142.4. (VU040 lies under
  the "2"; its ring shows through the ink.)
- Drawing: size [21.75, 24.40], ink x 107.11 .. 174.09 (66.98 long), centre 140.6: the drawn "2" runs 3.3 mil past the
  print (other texts: print 0.5-1 beyond the drawn ends); the C end is right (+0.3).
- pcb4: C12 is clearly shorter than C19 / C24 (the original's "1" is narrow), length ~63.
- Fix: w 24.40 -> ~23.1 (drawn length ~62.6), `at` x 140.96 -> ~142.8 (y unchanged). Stroke stays 5.4 (25 % of 21.75).

### W3 - U6's pin-1 corner fill is printed, not drawn  (inner top-left corner of U6's box, ~(91, 359))

- Photo: inside the box's top-left corner (U6.A1's corner) the ink fills a triangle: horizontal runs (left line inner
  edge 88.0-88.5 elsewhere) y 358: to 94.7, 359: 93.2, 360: 91.0, 361: 90.0, 362: 89.7, 363: 89.3, 364: 88.9; vertical
  runs (top line inner edge 356.4-356.6 elsewhere) x 90: to 360.9, 92: 359.3, 94: 359.0, 95: 357.8. So legs ~7.5 along
  x and ~7 along y, hypotenuse (96, 357) - (89, 363.5) (crop `U6_corner.png`). The other inner corners are square
  (y 396: left line ends at 88.5). pcb4 shows the same fill in that corner. maskcheck WHITE (90.6, 358.3) 25.5 mil^2.
- Drawing: U6's box is the plain rectangle (85.44, 352.60) - (143.86, 399.79), w 5.4; nothing in the corner.
- Fix: a filled triangle in U6's footprint graphics (F.SilkS, footprint coords via `fplocal.py D U6`), board design
  corners ~(88.4, 356.0), (95.6, 356.0), (88.4, 363.0) (photo + (0.36, -0.6), 0.25 shrunk for the ink spread; it may
  overlap the line's inner half).

### W4 - U5.3: the finish runs out onto its trace (opening stub not drawn)  (~(259.5, 189))

- Photo: from U5.3's left opening edge (photo x ~261.8, where the drawn opening is) a tongue of white finish (V 255,
  S 0 at (259, 188.5)) runs along the trace leaving the land to x 257.2 (V >= 200 at y 188 from 257.22), y ~186.5 .. 191
  (crop `u53_left.png`); above and below it the brown laminate band of the normal opening ends at the drawn edge.
  maskcheck WHITE (259.9, 189.2) 26.6 mil^2, thick 4.8, cu 63 %. The pcb4 intact sample shows the same silver stub on
  that trace (`u5l_cmp.png`), so it is not a defect of the delayered sample.
- Drawing: U5.3's trimmed opening only (trim round VU025), no stub.
- Fix: a filled mask graphic on B.Mask (mask_bottom), design coords (photo + (0.57, 0.21)): x 257.8 .. 262.9,
  y 186.7 .. 191.2, round left end (r ~2.2), touching the land opening.

### D1 - C3.1: possible opening stub on its trace  (~(507, 84))

- pcb4 shows a silver stub ~9 mil long on the trace leaving C3.1 toward +x / down (between C3.1 and C3.2). On B.Mask the
  trace there (B.Cu y 79.0-82.7 at x 503, 82.4-90.3 at x 511) is under light, thin-looking mask (S 54-78, V 148-171) with
  a copper-coloured spot at ~(506-509, 83-86) (maskcheck WHITE (508.7, 83.7) 36.7 mil^2, cu 77 %) - not clean finish.
- If the user takes pcb4 as the evidence: a mask graphic along the trace from C3.1's opening edge (photo x 502.7) to
  ~510, ~4.5 wide (design: + (0.57, 0.21)). Otherwise no change.

### D2 - R5 is printed taller than the other designators  (R5, ~(238, 788))

- Photo: tops 772.3-773.3 (x 217-223, 241-247), bottoms 803.0-804.5 -> 31.8 tall at the 50 % level vs 28.4-30.6 for the
  others; the print exceeds the drawn box by ~2.3 at the top and ~2 at the bottom (others 0.5-1.3; crop `lmJ.png`).
  pcb4: R5 31.3 vs P1 29.1 in the same crop. Centre and length right (print 213.0 .. 260.6, centre y 788.4 vs drawn
  214.34 .. 260.32, 788.6).
- Drawing: the common class (h 21.75, t 5.4, ink 27.15).
- Fix (optional): R5 h ~24 (t 5.4, ink ~29.4), same `at` (centre). C23 / FB3 / R1 also read 1-1.5 taller than the
  typical print, which I take as ink spread (no change).

### D3 - small notes, no change proposed

- **P1 finger tops** A4 / A5 / A9 (drawn 888.85) read 888.9-889.5 (S thr 100-120) against 887.3-887.6 for the other short
  fingers (drawn 887.60); A1 / A12 tops read 877.3-877.4 (thr 100) vs drawn 876.85 - 0.21. Differences 0.3-0.9 and
  threshold-dependent: within tolerance.
- **U1 (mask-defined)**: the pin openings read 9.7-10.0 x 16.0-16.2 (V thr 200; e.g. U1.1 x 519.85 .. 529.8,
  y 665.7 .. ~681.9) vs drawn 8.9 x 15.45, i.e. expansion ~-1.2 vs decided -1.6 (0.3-0.45 per side larger). The diamond
  (-1.3) matches to 0.1 on all four sides (diagonal profiles: side crossings 530.93 / 545.68 / 545.80 / 531.19 vs drawn
  531.03 / 545.70 / 545.85 / 531.18).
- **U6 box line widths**: left / right lines print 5.9-6.1 (x 82.0-82.3 .. 87.9-88.2; 140.4-141.3 .. 146.3-146.7),
  top / bottom lines 7.1-7.4 (e.g. x 95-135: 396.4-396.8 .. 403.6-404.2); drawn w 5.4 on all four. Not visible at 1x.
- **Fab triangle (B.Fab)**: the print is ~1-1.5 larger than the drawn GFB03: left side at y 545 591.8 vs 593.4, top edge
  525.0-525.3 vs 526.6, apex 563.2 vs 561.65 (right side 612.7 vs 612.2). Documentation only.
- **R19 / C12.1 / U5.2 / U5.8 / C2.2 etc. opening sides**: single openings sit up to ~1.5 off their land (e.g. U5.2's
  mask meets the land's left edge, S 189 at 262-263 and the finish at 265.2, while its right side is 3.4 away; R19's
  bottom sides and C12.1's bottom right: the mask covers the trace neck right at the land edge). These are the fab's local
  mask registration (centred openings by decision) and are the OPEN+ blobs of maskcheck.

## Checks and results (found right)

| Item | What I did | Result |
|---|---|---|
| Designators present | 28 B.SilkS labels in the readback vs the list (+ P1) | all present, visible, strings right (FB3 = "FB3", the via VL068 sits in the F) |
| Side / mirror / rotation | glyph outlines vs the print on crops; pcb4 for reading | all mirrored on B.SilkS; R7 / R25 rot 90, U4 / FB3 rot 270 read as printed (glyph order R-7, R-2-5, 4-U, 3-B-F from the top); the others rot 0 |
| Positions (print - drawn, centre, after silk shift) | edges at 3-6 profiles per side + crops | C24 (0.0, -0.3); C25 (+0.1, 0.0); R8, C3 within 0.5; R26 (+0.05, -0.1); R25, R7 within ~0.5; R6 (-0.3, -0.5); C5 (-0.3, +0.3); U6 (-0.2, -); C19 (0, -0.2); R22 (-0.7, +0.4); U5 (-0.2, ~0); R3 (+0.8, -0.3); R4 (~+0.5, -0.3); R19 (+0.1, 0); C23 (+0.9, -0.3); U4 (+0.85, -0.3); R1 (-0.15, +0.2); FB3 (0, -0.1) along its length, centred across; J3 (+0.3, +0.1); C2 (-0.25, -0.2); U1, P1 right (their print "1" has no base bar: font); C14 within 0.5. R9 W1, C12 W2, R5 D2 |
| Height / stroke class | print heights at the 50 % level | 28.4-30.6 for the common class (drawn 27.15): consistent with "ink - 0.5" at the survey's threshold; C23 (t 4.77) and R19 (t 5.09) have the 25 %-capped thinner stroke of their narrow widths - not visible at 1x |
| U6 body box | line centres and widths | centres x 85.1 / 143.5, y 353.1 / 400.2 vs drawn 85.08 / 143.50 / 353.20 / 400.39; size right; line width see D3; corner fill W3 |
| U5 pin-1 dot | `measure.py circle` + profiles | print centre (281.85, 312.97) d ~12.5-12.7 (50 % level) vs drawn (281.75, 313.35) d 10.9: place right, size = class |
| Other printed silk | maskcheck WHITE blobs, pcb4 back photo | none missing besides W3 (the specks at (209.3, 313.7), (94.7, 52.3) are not on pcb4: photo defects) |
| Fab marks on B.Fab | edge profiles + `--overlay B.Fab` crops | "2433" x 196.8-197.4 .. 323.1, y ~470.5 .. ~521 vs drawn 197.3 .. 322.9, 470.2 .. 520.7; "XY-M4" glyphs within ~1 (crop `fab_xym4_top.png`); dot (588.14, 555.03) d 10.4 vs (588.33, 554.52) d 9.6; "94V-0" 447.0 .. 568.5, 575.6-577.4 .. 611.4 vs 447.1 .. 569.6, 576.0 .. 610.1; UL logo within ~1.2; triangle D3 |
| Land openings per type (S edge, thr 100-120, the fab shift removed) | 2-6 lands per type, 3 profiles per side | 0402 P39 (2.35): 2.0 (thr 100) .. 2.9 (thr 120), C19 / C23 / C24 / C3; P36 (2.5): mean 2.7 at thr 120 over 21 lands; FB3 (2.2): 2.37; U5 (2.35): x 2.2, y 2.4; R3 (2.2): 1.9-2.4, mean 2.2; U4 pins (2.05): 1.5-2.4, mean ~2.05; U4 EP (1.75, land 63.5): edges on the crop within ~0.5 (wavy bottom edge on the photo); J3 (2.0): sides ~1.95, ends ~2.6 (taller than wide, as the survey says); U6 (1.4): mask circles r 5.9-6.5 -> d 11.8-12.9 vs drawn 12.85; U1 see D3. No type off by more than ~0.5 |
| Trims round tented vias | crops of every place (montages `trim_m1..m5.png`) | all 22 trimmed lands / 25 land-via pairs: the photo stops the opening round the via where the drawing trims (C24.2/VU004, R9.1/VU005 (the "VU005 half" defect lies inside the trim circle), R9.2/VU006, C25.1/VU007, C25.2/VU003, R8.1/VU008, R25.1/VU056, R3.4/VL008, U5.3/VU025, U5.6/VU035 + VU036, U5.7/VU038 + VU055, U4.7/VL067, R1.1/VL059, FB3.1/VL072, J3.2/VL043, J3.5/VL065, J3.13/VL064, J3.24/VL042, C2.1/VL071, C2.2/VL063, C14.1/VL070, C14.2/VL066); near misses not trimmed in the drawing nor on the photo: R3.5/VL007 (8.5 from the corner), U6.A1/VL001 (9.1), J3.1/VL062 (9.4), C24.1/VU001 (10.1), U5.8/VU064 (11.4); VU016 inside U5.5's opening, not trimmed, as the photo shows. No place where the photo trims and the drawing does not, or the reverse |
| P1 finger openings | S profiles across all webs (y 900 / 920 / 935) and tops / bottoms of every finger | webs (thr 100): S1/A1 2.3 (drawn 2.41), A1/A2 3.7 (3.70), A-A webs 3.1-4.4, mean 3.7 (drawn 3.30: row-A expansion ~1.45 vs 1.65, within 0.5), A11/A12 3.3, A12/S2 ~2 (2.41); the whole row reads ~+0.6 in x (local mask registration); short-finger bottoms 943.3-943.97, mean 943.55 vs drawn 943.57; tops see D3; S1 / S2 tops 875.4 vs 875.3; S1 / S2 run out over the tongue sides and tip, A1 / A12 out to the tip (GMB01 / 02 / 13 / 14), the mask strip below the short fingers - all as drawn |
| maskcheck (`maskcheck.py D B`, whole side + crops) | every WHITE / OPEN+ / SILK+ blob >= ~15 mil^2 looked at | WHITE 1339 blobs (39 612 mil^2): the fab marks (by design; the 11 largest blobs, 260-1 430 mil^2 each), shine lines along trace and board edges (thick 2-2.5; the edge bevels at the notches (491.6, 838.6), (477.9, 846.1), (152.9, 842.8), (542.9, 781.2) and the board edges), ink spread and the original's letter shapes at every text, the copper-edge shine round U1's mask-defined lands, two specks; real: W3 (90.6, 358.3), W4 (259.9, 189.2), D1 (508.7, 83.7), and the R9 / C12 differences. OPEN+ 113 (985 mil^2): single-opening offsets of 1-1.5 (D3), largest C2.2 top (488.0, 667.7) 32 mil^2 (mask at the land's top edge, 3.4 at its bottom). SILK+ 167 (3 142 mil^2): KiCad stroke-font shapes (the "1"'s base bar and flag, the "4" diagonal, the "2" diagonals), largest U4 (29.5, 625.2) 82 mil^2; none from a misplaced text |

Crops: `work\D\views\r7b\` (lm*.png designator montages, L_*.png zooms, trim_m1..m5.png, p1_w / p1_e.png, fab_*.png,
U6_corner.png, u53_left.png, u5l_cmp.png, stubs2.png, p4_*.jpg pcb4 reading aid, mc_B.png maskcheck picture).

## In short

- W1 R9 drawn ~16.4 tall where the print is ~20-22 (pcb4: ~80 % of the other designators): class h ~16 / t 4.0.
- W2 C12 drawn 3 mil too long at its left ("2") end: w 24.40 -> ~23.1, at x +1.8.
- W3 U6's pin-1 corner fill (triangle, legs ~7.5) printed, not drawn: add to U6's footprint.
- W4 U5.3: finish stub on its trace (x 257.2 .. 262, y 186.5 .. 191), on both samples: add a B.Mask graphic.
- D1 C3.1 trace stub (pcb4 only clear); D2 R5 printed ~2 mil taller than the others; D3 small notes (P1 tops, U1 -1.2,
  U6 line widths, fab triangle, local opening offsets).
- Right: all other designators (place within ~1, strings, mirror, rotations), U5 dot, U6 box place, the fab marks, every
  land-opening type, all 22 trims and the 5 near misses, P1's finger openings.

## Orchestrator's decisions (2026-11-25)

- W1 (R9 size), W2 (C12's left end), W3 (U6's pin-1 triangle), W4 (U5.3's opening onto its trace): sent to d7b to
  re-measure and apply what it confirms; D1 (C3.1's stub) and D2 (R5's height) to check.
- D3: no change (P1's finger tops within the threshold spread; U1's pins -1.2 vs -1.6 within the noise; U6's box
  lines; the B.Fab triangle; the fab's local mask registration).
