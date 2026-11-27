# Board C step 3: refixer f6 (L3.8 outer end, L3 inner ends, U1 column widths) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common fixer brief + rr3's L3 findings and rr1's U1
width point (three independent readings).

Summary: all three changed; both disputed differences hold on every photo. Private build (`draw.py C --work f6
--drc`): no PROBLEM lines, readback 0, DRC unchanged at 2 (the U1.5-U1.2 GND join 4.83, H5's edge). Measured with
horizontal profiles every 0.5-1 mil (`work\C\views\f6\endprof.py`, measure.py-style, Otsu, report-only).

## 1. L3.8 outer (left) end: changed
- B.Cu: a free rounded end, tip 1012.67 (median of 9 profiles, y 190.2-194.2; middle profiles 1012.57-1012.71);
  B.Mask 1012.84, B.Mask@4Bottom2 1012.57.
- Drawn now: pad 8's outer end at pad x +10.2 (was +12.3) = board 1012.65; pad 8 22.93 long; anchor and row
  unchanged (before, 2.1 mil of land over bare laminate). The other seven outer ends run into traces: unchanged.

## 2. L3 inner ends by bar type: the difference holds, changed
- Inner tips on B.Cu: corner (L-shaped) bars L3.8 1035.67, L3.5 1035.90, L3.1 1052.46, L3.4 1052.16; middle bars
  L3.7 1034.82, L3.6 1034.67, L3.2 1052.93, L3.3 1052.79.
- Gaps between the inner tips, rows 1-4: B.Cu 16.79 / 18.11 / 18.12 / 16.26; B.Mask 17.56 / 19.16 / 18.93 / 16.97;
  B.Mask@4Bottom2 17.41 / 19.15 / 18.90 / 17.05: the corner bars reach ~0.78 per side further into the gap on all
  three photos; the feet's inner sides sit flush with the bar tips (one straight inner end per corner land).
- Gap midpoints 1044.05 (corner) / 1043.80 (middle) on B.Cu, ~1043.55 both on the masks: symmetric about the part
  centre 1043.85 within the noise.
- Drawn (sizes from B.Cu only): corner bars inner ends +-8.27 (gap 16.54, board 1035.58 / 1052.12), length 25.03,
  the 5.9-wide feet move with the inner end, anchors at +-21.0; middle bars inner ends +-9.05 (gap 18.1), rect 24.25
  x 7.4 at +-21.175. Outer ends, rows and `at` unchanged. Largest inner-end move 0.43; every inner end within 0.34 of
  its tip (was up to 0.75).

## 3. U1 land column widths: the difference holds, changed
- F.Cu side edges (free stretches; Otsu, fixed 135 in brackets): U1.4 1184.79-1197.66 = 12.87 (12.94); U1.1
  1184.55-1197.51 = 12.96 (13.05); U1.3 1211.09-1222.65 = 11.56 (11.62); U1.2 1211.07-1222.62 = 11.55 (11.59): the left
  column ~1.37 wider (agrees with r3t, f1, rr1).
- Drawn: left column (U1.1, U1.4) 12.95, right (U1.2, U1.3) 11.6. Column centres measured 1191.13 / 1216.86 (+0.19 /
  -0.14 from drawn, below the noise): drawn centres 1190.94 / 1217.0 and the 26.06 spacing kept.
- Chamfer lines stay on f1's measured lines (x-y 830.45, x+y 1531.09, x-y 876.85, U1.2 x+y 1577.49); legs 6.975 (left)
  / 6.3 (right). Gaps to the diamond unchanged 5.78 / 5.13 / 5.48 (U1.4 / U1.3 / U1.1). Largest side-edge move 0.475;
  every side edge within 0.33 of the photo (was up to 0.72).

## Files changed
- `C/decisions/footprints/QFN8_2.5x1.2_P0.5_BE.yaml`: description, FIXER f6 note, all 8 pads, a pad-8 note; f5's
  "L3.8 ... not modelled (decided)" marked superseded.
- `C/decisions/footprints/X2SON4_1x1_P0.65.yaml`: FIXER f6 note, outlines and notes of pads 1-4 (pad 5 untouched).
- No `at` moved: parts files untouched.

## DRC (L3, U1)
U1.5-U1.2 4.83 (known GND join). Nothing on L3 (gaps across the columns 16.54 / 18.1 / 18.1 / 16.54, between rows
11.6 / 12.6).

## Doubtful
- The corner / middle difference is uneven between the columns on B.Cu (1.04 left, 0.55 right; masks 0.94 / 0.84);
  drawn symmetric: up to 0.34 left at L3.1's inner tip ~(1052.3, 192) and L3.5's ~(1035.8, 251).
- U1.4's / U1.3's inner side edges are free only ~4 mil (y 329-333, between the notch's rounded top and the chamfer);
  readings drift +-0.4: medians.
- The mask photos read every L3 gap ~1 mil wider than B.Cu and the left column ~0.8 further left: pattern only, never
  sizes.

## PNGs (`work\C\views\f6\`)
L3 before l3_before.png, l3_bare.png, l3_8_left.png, l3_1_right.png; after l3_after.png, l3_after_inner.png,
l3_8_after.png, l3_after_bmask.png; U1 u1_before.png, u1_bare.png, u1_after.png.

Agent usage: ~200k tokens, 57 tool calls, ~9 min.
