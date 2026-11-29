# Step 7c review r7ts: board C top silkscreen (F.SilkS) and fab marks (F.Fab)

Reviewer `r7ts`, 2026-11-29. Drawing: private build `r7x` (`view.py` / `items.py` / `maskcheck.py --work r7x`, readback
of `work/C/drafts/r7x`). Photos: `F.Mask` (main), `F.Mask@1Top`, `F.Mask@3Top2` (worn ink), `F.Notes` (strings only).
Top silk taken as printed (fab shift 0). Not opened: the drafters' / surveyors' reports, the decision files.
Crops: `work/C/views/r7ts/` (named below).

**Method.** Printed ink boxes from `measure.py C edges F.Mask X1 Y1 X2 Y2 --thr T` along horizontal and vertical lines
I chose through every text (plus a small batch helper that only runs the same profiles, `scratchpad/r7ts/inkbox.py`),
`cut` (Otsu) through single strokes, `circle` for the dots, ray profiles for the ring (`scratchpad/r7ts/ringfit.py`).
Levels (`measure.py level`): mask over laminate 92-114, mask over copper 135-175, ink 205-239. Thresholds: 185 on the top
row (50 % is ~160, but at 160 the lighter mask rim above the land openings pulls the bottom edges down by ~1), 175-192 on
mask over copper; the threshold is given with every number. Drawn ink boxes from `items.py --kind label`.
Expected: drawn = printed - ~0.25 per side (ink spread 0.5).

## Findings: drawing errors

### W1 -- U1's designator sits ~2.4 mil left of the printed "U1" (1186, 395)
- Photo: printed "U" left stem x 1176.4..1181.2, inner slot 1181.2..1184.6, right stem 1184.6..1189.3, the "1" stem
  1192.9..1197.2 (`edges F.Mask 1168 Y 1202 Y --thr 190` at y 390 / 393 / 396 / 399; levels ink 231, slot 125, the pale
  strip left of the U 165-174 = mask over the GND pour, the same tone continues below the label at (1175, 415) 174).
  Ink box x **1176.5 .. 1197.3**, y 387.1 (the 1's top) .. 403.3 (U bottom, `edges` at x 1178-1187). The printed "1" has
  no base serif. Crops `U1dot_bare.png`, `U1dot_3top2.png`, `U1dot_ov.png`, `U1C7_ov.png`.
- Drawing: U1 at (1185.261, 396.424), size [12.53, 12.74], thick 3.00, ink x **1174.05 .. 1197.05**, y 388.03..403.56.
  The drawn U's left stem (1174-1177) lies on the pale pour strip, its right stem (1181.5-1184.5) over the printed U's
  dark slot; maskcheck: SILK+ (1176.0, 397.3) 33.4, (1183.0, 394.4) 26.4, (1192.1, 399.2) 32.9 and WHITE (1179.3, 390.8)
  66.1, (1185.9, 398.5) 29.2, (1196.7, 398.0) 10.6 mil^2.
- Fix: ink box x 1176.75..1197.05 (length 20.3), y unchanged: e.g. size [12.67, 11.45], thick 2.86 (the cap), at x
  ~1186.6 (ink centre 1186.9; the current text's ink centre sits +0.29 from `at`), y 396.42.

### W2 -- U1's pin-1 mark is printed but not drawn (1175, 384)
- Photo: an ink blob at the top-left of the U, separate from the label above y ~387: x **1172.3 .. 1177.5** (`cut F.Mask
  1176 382 --angle 0`, Otsu 162.5, levels 119/207: width 5.19, centre 1174.9), top **378.7** (`cut F.Mask 1174.5 386
  --angle 90 --thr 175`: 378.65..389.49), running down into the U's left stem at y ~384-389 (ink at y 386 x
  1172.5..1182.3, `cut --angle 0 --thr 175`). Gray 212-219 (ink); its saturation reads S 64, so maskcheck does not list it
  as WHITE. Same blob on 1Top / 3Top2; F.Notes has the user's red pin-1 mark on it (`U1_notes.png`). At 1x (`U1C7_bare.png`)
  it shows as a clear bump above-left of the "U".
- Drawing: nothing (the label's top is 388.0 and its box starts at x 1174.05; after W1 even less of the blob is covered).
- I do not agree that it merges into the label: ~9 mil of it (y 378.7-388) lies above the label's top.
- Fix (U1 footprint graphic, F.SilkS): the blob is elongated (5.2 wide, ~10.8 tall), so a short vertical line with round
  ends, w 4.7 (= 5.2 - 0.5), from (1174.9, 381.3) to (1174.9, 386.9) (ink x 1172.55..1177.25, y 378.95..389.25); or a
  filled circle d 4.7 at (1174.9, 381.6) if a dot is preferred (the lower half then stays uncovered). Drafter decides.

### W3 -- U5's designator sits ~3.2 mil right of the printed "U5" (615, 450)
- Photo (worn; the upper half lies on the pale pour and is partly gone, the lower half on laminate is clean): lower row
  ink x **603.3..603.7 -> 625.0..625.7** (y 452-455.5; 626.8 only at the bottom-right corner at the copper step;
  `edges F.Mask 598 Y 634 Y --thr 175`, levels 103/239), bottom 457.3..457.8 (x 607-621). Upper blob x 612.4..624.3/624.6
  at y 444-450 (`--thr 185`, levels 152/217): the U's right stem 612.4..615.4 and the 5's top bar 616.2..624.3; top 443.1
  (worn). The crossings at x 629.6-632 are the pour's right-edge reflection (vertical bright line in `U5_z_ov.png`), not
  ink; at x 626 / 627.5 there is no solid ink between y 443 and 457. Same on 3Top2 (`U5_3top2.png`). Printed length
  ~22.3, the same as U3's 23.3 within the "3"/"5" difference.
- Drawing: U5 at (617.456, 450.310), ink x **606.53 .. 628.98**, y 441.92..457.45: the drawn 5's bowl (x 626-629) lies on
  pale mask over copper, the printed U's lower-left corner (603.4-606.5) is not covered. maskcheck: WHITE (603.3, 451.2)
  54.4 (part of it the pour-edge reflection), (619.8, 453.4) 32.8; SILK+ (608.4, 445.4) 20.2, (625.2, 443.4) 18.2.
- Fix: move by about -3.2 in x: at (~614.25, 450.31), size unchanged (ink x ~603.3..625.8). y is right (bottom 457.45 vs
  printed 457.5).

### W4 -- J2's designator is 4.4 mil too short; the printed J's hook is not covered (880, 176)
- Photo: printed "J2" ink x **870.5 .. 890.0** (`edges F.Mask 866 Y 897 Y --thr 192` at y 180 / 181.5: 870.61 / 870.64 and
  889.98; F.Mask@1Top 870.45 / 870.63 .. 890.02), y **168.2 .. 184.2-184.7** (`edges` vertical at x 875-887, thr 180).
  The J has a top bar (x ~874-881 at y 169-171) and a wide hook to the left (x 870.5-875, y 177.5-184.5: gray 208-222 on
  every exposure, joined to the J's stem); compare the fab's "JK1", whose J hook also reaches ~8 mil left of the stem.
  Crops `L6J2_bare.png`, `L6J2_ov.png`, `J2_1top.png`.
- Drawing: J2 at (881.957, 176.564), size [13.23, 9.22], thick **2.30** (condensed), ink x **874.24 .. 889.25**, y
  168.18..183.71. Left edge 3.7 inside the print, bottom 0.6-0.9 short. maskcheck WHITE (875.7, 176.6) 40.2, (882.6,
  176.2) 44.8 mil^2.
- Fix: ink box x ~870.75..889.75 (length 19.0), y ~168.45..184.0: e.g. size [12.86, 10.7], thick 2.67, at x ~880.46
  (ink centre 880.25; current offset -0.21), y ~176.94. The pin-1 dot is right (below).

### W5 -- C14's designator is 3.1 mil too short and ~1 mil low (1216, 234)
- Photo: printed "C" x 1200.0..1213.2 (`edges --thr 185` y 233-236: 1200.00 / 1200.10; C's arms to 1213.2 at y 229 / 239
  by `cut --angle 0` Otsu 172.5-177.5), "1" stem 1216.9..1221.1 (centre 1219.0, width 4.2, `cut F.Mask 1222 Y --angle 0
  --len 14` at y 235-241, same on 1Top), "4" stem 1227.0..1231.2, crossbar to **1232.9** (y 235: 1222.55..1232.93). Ink
  x **1200.0 .. 1232.9**. Vertical: "1" 226.29..241.94, "4" 226.48..241.65 (`cut --angle 90`, Otsu 174.5-178.5): centre
  y **234.1**. Crops `C14_ov.png`, `C14_1top.png`, `L27C14_bare.png`.
- Drawing: C14 at (1215.561, 235.669), size [12.89, 10.58], thick 2.64, ink x **1200.89 .. 1230.71**, y 226.67..242.81
  (cap centre ~235.05). The drawn "1" stem (~1214.6-1217.6) sits 2.9 left of the printed one, the 4's crossbar ends 2.2
  short; the whole text is ~0.95 low. maskcheck SILK+ (1216.3, 237.7) 41.6 (gray 151 there: no ink), (1224.7, 237.0)
  21.1, (1224.9, 230.2) 18.5.
- Fix: ink x ~1200.25..1232.65 (length 32.4): size [12.56, 11.88], thick 2.97, at x ~1216.2 (ink centre 1216.45; current
  offset +0.24), y ~234.7.
- Same row: **L27** is 0.74 low as well (L stem at x 1164: printed 226.51..242.15, centre 234.33, `cut F.Mask 1164 234.5
  --angle 90`; drawn cap box 227.28..242.81, centre 235.05); below the ~1 mil limit, but if C14 is moved, L27 at y ~234.95
  keeps the row level. Its x is right (printed 1161.6..1191.8, drawn 1162.39..1191.11).

## Doubtful

### D1 -- the ring round VCW009 is drawn ~0.5-0.7 thinner than "printed - 0.5" (724.6, 104.3)
- Photo: on the clean sides (16 rays at 210-310 / 350 deg, `ringfit.py --thr 185`): inner circle centre (724.33, 104.15)
  r 17.29 (rms 0.12), outer circle centre (724.47, 104.25) r 22.27 (rms 0.20): **centre ~(724.4, 104.2), mid r 19.78, ink
  width 4.98**; Otsu cuts across the ring (`cut --len 6`, levels ~100/225) at 0 / 45 / 315 deg: 5.20 / 5.08 / 5.33.
  Elsewhere the ring merges with copper under the mask (top, bottom, left: not measurable). Crops `ring_bare.png`,
  `ring_ov.png`.
- Drawing: GST04 gr_circle centre (724.56, 104.29), r 19.68, **w 3.95** (ink 17.70..21.65). Centre and radius agree
  within 0.2 / 0.1. Width: the README's decided value is 4.07 (survey ink 4.57); by my numbers "ink - 0.5" would be
  ~4.5-4.7. At 1x the drawn ring (`ring_ov.png`) covers the printed one; not visible. Optional: w 4.07 (as decided) or 4.5.

## Checked and right

| Item | Photo (command, level) | Drawing | Verdict |
|---|---|---|---|
| Strings / direction / class, all 17 top designators | F.Notes and the prints read U1 U3 U5 J2 C7 C12 C13 C14 C22 C25 C27 R22 R25 R26 L6 L7 L27 | same strings, rot 0, not mirrored, ink h 15.53 (C14 16.14) | ok |
| C25 | x 631.19..665.02, y 4.98..21.33 (`inkbox` thr 185) | 631.55..664.66, 5.39..20.92 | ok |
| R25 | 705.82..739.41, 5.11..21.38 (185) | 706.17..739.04, 5.46..20.99 | ok |
| C12 | 786.61..820.44, 5.05..21.29 (185) | 787.01..820.05, 5.41..20.94 | ok |
| C27 | 850.67..884.44, 4.89..21.28 (185) | 851.03..884.07, 5.31..20.84 | ok |
| R22 | 948.01..981.26, 4.86..20.97 (185) | 948.38..980.92, 5.15..20.68 | ok |
| R26 (worn: 2 and 6 over the via) | 734.5..767.5/767.9, 62.4..78.1 (`edges` 175) | 734.90..767.15, 62.61..78.14 | ok, best reading |
| C22 (worn) | 612.4..645.0, 105.5..121.1 (180; 1Top the same) | 613.15..644.55, 105.24..120.77 | ok |
| L7 (worn: one blob over the via; L stem left 842.0, 7's slant 862.5 -> 857.3) | 842.0..862.6, 98.0..113.4 (175) | 842.35..862.35, 98.48..114.01 | ok, best reading |
| C13 (worn C over the via) | 841.0..874.35, 133.2..148.5 (170; 1Top the same) | 841.45..874.25, 133.58..149.11 | ok |
| L6 (worn) | 842.1..862.6, 168.6..184.5 (180) | 842.55..861.75, 168.99..184.52 | ok |
| L27 x | 1161.6..1191.8 (185) | 1162.39..1191.11 | ok (y: see W5) |
| C7 | 1150.05..1173.27, 428.1..443.45 (185) | 1149.25..1173.25, 428.19..443.72 | ok |
| U3 | 304.06..327.37, 427.14..442.09 (165) | 304.50..326.95, 426.02..441.55 | ok (the print's top looks clipped 1.8 below the opening at 425.3; the drawn top 426.02 will be clipped by step 9's mask subtraction) |
| Hidden: TH1 TH2 FID1-3 H1-H5 | nothing printed | references on F.Fab, none on F.SilkS | ok |
| Board text strings | "PN 714" / "Rev D" / "17 Apr 2017" | same, left-aligned gr_text | ok |
| "PN 714" | left 1006.14-1006.25, right 1076.27 (`edges` 165); strokes 6.63..25.43 / 6.82..25.31 / 7.04..25.36 (`cut` Otsu 168-177): cap 18.3-18.8, baseline ~25.4 | ink 1006.70..1075.99, 7.03..24.88 (h 14.74 w 12.52 t 3.13) | ok (baseline 0.5 high, length 69.3 vs 70.1) |
| "Rev D" | left 1006.51-1006.82, right 1062.23-1062.38 (182); baseline R 45.7 / e 45.8 / v 45.3 (D 46.35); top hidden in the pour-edge reflection at y 26-28 | ink 1007.24..1061.73, 27.66..45.53 (h 14.63 w 12.97 t 3.24) | ok |
| "17 Apr 2017" | left 1005.20 (the 1's flag), right 1140.64; top 48.55-49.0, baseline 67.7-67.8 (182); the p has a descender to ~72.0 | ink 1005.85..1139.95, 49.22..67.09, p to 71.84 (h 14.36 w 14.07 t 3.51) | ok (0.5-0.7 per side inside; KiCad's cap) |
| Board text inner glyphs | printed N wider (to 1033.6), printed v / D of "Rev D" ~3 right of KiCad's, p / r, 4, 1 without base serifs | KiCad stroke font, W per line | noise (letter shapes; line ends agree) |
| Ring round VCW009: centre, radius | centre ~(724.4, 104.2), mid r 19.78 | (724.56, 104.29), r 19.68 | ok (width: D1) |
| U5 pin-1 dot | centre (623.00, 432.77), d 11.80 (`circle` thr 185) / 11.96 (Otsu 172.5) | filled circle (622.99, 432.78) d 11.03 | ok |
| J2 pin-1 dot | centre (880.04-880.09, 192.64-192.67), d 12.21 (thr 190) / 12.40 (Otsu 170.5) | filled circle (880.11, 192.65) d 11.63 | ok |
| Other printed marks on the top | overview crops `ov_left.png` / `ov_right.png`, every WHITE blob with cu < 50 % looked at | -- | none missing except U1's dot (W2); N27WP is copper under the mask; no part outlines printed (U3 has none) |
| F.Fab UL logo | x 896.3..~950, y 89.4..~124-126 (`edges` 175; right side mixed with a trace reflection) | polygon 896.0..948.5, 89.4..125.3 | ok |
| F.Fab "JK1" | x 958.4..1016.4, y 96.8-97.6..122.4-124.5 (175) | 958.75..1016.00, 97.25..123.50 | ok (printed K wider, printed 1 without base serif: letter shapes) |
| F.Fab triangle | base 123.45, apex 94.6; left edge 1052.76 @110, 1048.22 @120; right 1071.99 @110, 1076.96 @120 | (1046.24, 123.3) (1078.45, 123.3) apex 94.8 (1060.61-1064.46): 1052.95 / 1047.9, 1071.92 / 1076.83 | ok (within 0.3) |
| F.Fab "94V-0" | x 893.6..978.7, y 131.1..152.65 (175) | 893.05..978.56, 130.66..152.65 | ok |
| F.Fab "3321" | x ~985.8..1068.44, y 125.4..154.9 (175) | 984.53..1068.10, 125.85..154.60 | ok (printed 1 without base serif) |

## maskcheck (`maskcheck.py C F --work r7x`, whole side and `--box` round every text; pictures `mc_F_all.png`, `mc_U1C7.png`, `mc_U5.png`, `mc_L27C14.png`, `mc_mid.png`, `mc_boardtext.png`)

- **Drawing errors**: U1 SILK+ 33.4 / 26.4 / 32.9, WHITE 66.1 / 29.2 / 10.6 (W1); U5 WHITE 54.4 / 32.8, SILK+ 20.2 /
  18.2 (W3); J2 WHITE 40.2 / 44.8 (W4); C14 SILK+ 41.6 / 21.1 / 18.5, WHITE 20.2 / 19.1 (W5). U1's dot (W2) is not listed:
  its ink reads S 64.
- **Photo effect, ink saturation** (gray 212-220 = ink, but S 55-60 > the tool's 54): SILK+ L27 (1170.2, 239.7) 78.9,
  (1185.6, 240.0) 14.7; C7 (1153.6, 435.4) 50.8, (1170.5, 431.4) 23.4; "Rev D" R / D tops (1012.5, 30.4) 30.1,
  (1055.1, 29.9) 20.6; p of "Apr" (1058.4, 65.7) 39.9 (partly the printed p's counter); L6 (859.5, 179.5) 27.5 (S 57 on a
  worn spot); C14 (1203.9, 239.4) 23.2.
- **KiCad letter shapes / capped stroke** (the original's bold letters fill KiCad's counters; KiCad's 1 has a base
  serif): SILK+ C12 (802.4, 18.3) 24.6, C13 (856.5, 147.5) 19.2, "Rev D" (1053.9, 36.6) 15.9, "2017" (1095.7, 57.9) 16.6 /
  (1116.9, 65.6) 16.2, "17" (1015.1, 65.7) 15.3, C22 (617.5, 107.3) 15.4; WHITE (cu 0 %) inside R22 51.6 / 43.2, R25 49.2 /
  37.9, C25 42.5 / 29.2 / 16.1, C27 39.8 / 28.6, C12 31.1 / 15.9 / 15.9, R26 36.4, C13 33.2 / 23.8, U3 58.6, "PN 714"
  (1031.7, 16.0) 57.9 (printed N 4 wider) / 20.2 / 16.7, "Apr" (1067.7, 60.0) 26.5.
- **Not silk**: copper-edge reflections under the mask (cu 79-100 %: round C22, R26, L7, C13, the traces left of U1 /
  C7, (968, 61), (839, 55)); the fab marks' area (929.0, 126.9) 906, (1064.5, 101.6), (1053.7, 115.9), (896.7, 138.2)
  (F.Fab, not printed in the drawing by the user's choice); the board's left end (2.4, 104.7) (mask, top-mask reviewer).

## Orchestrator's routing (2026-11-29)

W1-W5 (U1's designator 2.4 left, U1's pin-1 mark missing, U5's designator 3.2 right, J2's condensed and 4.4 short,
C14's 3.1 short / 1 low; with L27 levelled beside C14) -> **fixer `f7ts`** (one batch of five). D1 (the VCW009 circle's
line 3.95 vs the printed ink ~5.0-5.2): zoom-level, **accepted** as drawn.
