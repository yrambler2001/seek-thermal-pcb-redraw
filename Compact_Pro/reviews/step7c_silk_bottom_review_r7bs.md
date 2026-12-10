# Step 7c review: bottom silkscreen (B.SilkS + the bottom parts' marks), reviewer r7bs (2026-11-29)

Build reviewed: the private build `r7x`. I used only the photos, `view.py`, `items.py`, `measure.py` and `maskcheck.py` (no decision files, no drafters' reports).
Crops are in `work\C\views\r7bs\`.

**Conventions.** Photo coordinates come from `measure.py` / `view.py`, with the photo registration applied. The bottom silk sits at the fab shift (-0.51, -0.33) from the copper, so **design = photo + (0.51, 0.33)**. All drawn boxes below come from `items.py --kind label` (design) or are moved into photo coordinates by that shift, as noted.

**How I measured.** I used profiles from `measure.py` (`profile`, a band of +-2 px) along lines I chose across each text. Helper batches are in `scratchpad\r7bs\` (`strokematch.py`, `lines.py`, `drawnline.py`). I also used single `measure.py edges / cut / circle / level` calls. Edges are at the label's local Otsu threshold (the 50 % point, ~155-175 grey). Many texts touch mask over copper, which is cream / olive and reads 150-200 grey, so there I also required V >= 215. Printed ink reads V 228-254; mask over copper reads V 158-191. With that rule, an edge sits ~0.3 mil further inside the ink.

**Two traps.**
- Per-line stroke matching is unreliable once a text is more than ~4 mil off. The strokes then pair with their neighbours. C10, TP8 and C19 first looked fine for this reason. Every finding below was therefore checked on a bare crop and on single cuts.
- Glyph shapes differ from KiCad's. The original's "1" has no base serif and its stem sits at the outer edge of its cell, and its "U" and "4" are wider. Inner strokes can sit 2-3 mil from KiCad's while the ink box agrees. I counted that as letter shape (noise), not position.

## Findings

### W1. L5 is printed horizontally (rot 0, mirrored like every other bottom designator), not vertically

- **Place:** (414, 154).
- **Photo:** all three photos show one horizontal "L5" about 16 tall and 21 long:
  - `B.Mask@4Bottom2` (crop `l5_B_Mask_4Bottom2.png`) and `B.Mask` (`l5_B_Mask.png`): the mirrored "5" sits at the left (its bowl's counter at ~(410, 157)). The mirrored "L" sits at the right: its stem at x ~420-424.4 and its foot along y ~157-161.6 pointing left. The stem's top is cut back round the tented via at (421, 145).
  - The intact-board photo `uploads\aligned\pcb2\back\..._01_back.jpg` (crop `pcb2_L5L2.png`, seen from the bottom) reads a plain upright "L5" left to right.
  - The user's B.Notes label is also horizontal.
- **Printed ink box** (B.Mask, photo; `measure.py edges` at y 147 / 155 / 158 / 160 and x 406-422.5, grey ~155 plus the V check): x 402.6-403.4 .. 424.4-424.7, y 145.6-146.3 .. 161.1-161.6. In design: **x ~403.5..425.1, y ~146.3..161.9, centre ~(414.3, 154.1)**. B.Mask@4Bottom2 gives the same within 0.3.
- **Drawing:** rot 270, ink box x 404.26..420.36, y 143.08..166.58 (size [13, 15.3]).
- **maskcheck --box:** WHITE 93 mil^2, cu 0 %, at x 407-424.6 / y 146.6-162.6. This is the printed L5 that the drawing does not cover.
- **Fix:** rot 0, mirrored, the bottom designator class. Put the ink box at the design box above (`at` = ink-box centre + (0, 0.046 h)). Set w so that the ink is ~21.5 long; with KiCad's narrow "L" that is about w 13.5-14.

### W2. L2 is also printed horizontally (rot 0), not vertically

- **Place:** (414, 248).
- **Photo:** the same evidence as W1 (crops `l2_B_Mask.png`, `l2_B_Mask_4Bottom2.png`, `pcb2_L5L2.png`, which reads an upright "L2"). The mirrored "2" sits at the left. The L's stem sits at the right, x ~420-424.2, with its top cut back round the via at (421, 240). The 2's base and the L's foot merge along y ~251-255.7.
- **Printed ink box** (photo; `edges` at y 242 / 245 / 248 / 252 / 254 and x 406-422.5): x 402.7-404.0 .. 424.0-424.4, y 240.5 .. 255.6-255.7. In design: **x ~403.6..424.8, y ~240.9..256.0, centre ~(414.2, 248.4)**.
- **Drawing:** rot 270, ink box x 403.76..419.86, y 237.08..260.58.
- **maskcheck --box:** WHITE 43 + 24 mil^2, cu 0 %.
- **Fix:** as W1; the ink is ~20.7 long, about w 13.

### W3. TP8 is drawn ~4.3 mil too high

- **Place:** (1218, 210). Crop `tp8_bare.png`.
- **Photo** (`measure.py edges` grey, x 1203 / 1216 / 1222 / 1229.5 / 1232; y 208 / 216): the ink top is at 206.0-206.2, the bottom at 221.0-221.8 (photo). In design that is **y ~206.4..221.8, centre 214.1**. x is at 1202.2 (1200.7 at the lower bowl of the 8) .. 1233.9, which agrees with the drawing.
- **Drawing:** y 201.78..217.88 (centre 209.83).
- **maskcheck:** SILK+ 35 + 29 + 15 mil^2 along y 201.6-208.6. This is the drawn top running over the mask.
- **Fix:** move it down ~4.3.

### W4. C10 is drawn too short and too far right

- **Place:** (995, 286). Crop `r3c10_bare.png`.
- **Photo:** the printed mirrored "0" runs from x 976.6 to ~987, with its counter at 981.5-983.2. The "1" runs ~988-994 and the "C" ~995-1009.1. Measured with `lines.py C10`, y 282 / 286 / 290, photo: left edge 976.56-977.4, right 1009.08. In design: **x ~977.1..1009.6 (32.5 long), centre ~993.4**. y agrees.
- **Drawing:** x 983.08..1010.88 (27.8 long, centre 997.0), size [13.60, 10.02], thick 2.50. The drawn "0" lies on the printed "1".
- **maskcheck:** WHITE 53 mil^2 at x 979-984 (the printed 0, not covered). SILK+ 30 mil^2 at x 993-999.6 (the drawn 1 over mask).
- **Fix:** ink box x ~977.1..1009.6. That needs about w 11.7, the class thickness, and a shift of ~-3.6.

### W5. TP7 is drawn ~2 mil right and ~1.4 too long

- **Place:** (1137, 299). Crop `tp7_bare.png`.
- **Photo** (`edges` grey 165 / V 215, y 292.5 / 294): the top bars run 1119.8-1120.2 .. 1152.4-1152.6. The T stem is at 1144.5-1148.9 and the P stem at 1137.3-1141.4 (y 300 / 304). Vertical cuts give y 290.65-290.9 .. 306.5-306.7, which agrees with the drawing. In design: **x ~1120.5..1153.1, centre 1136.8**.
- **Drawing:** x 1122.06..1155.56 (centre 1138.8). The drawn T stem (1148.5-1151.6 photo) lies on the mask beside the printed stem.
- **maskcheck:** WHITE 58 mil^2 (x 1126-1140). SILK+ 27 + 22 mil^2 (the drawn P and T stems).
- **Fix:** shift ~-2.0 and shorten to ~32.1 (w ~11.75).

### W6. C4 is drawn ~2.5 mil right

- **Place:** (280, 298). Crop `c4_bare.png`.
- **Photo:** the C's back is at x 284.2-289.8 (y 297.5 / 300). The drawn back is at 288.8-292.3. The outer ink box runs ~266..290 (photo); `strokematch` gives left -2.57, right -2.46 (photo - drawn), and y agrees (-0.03).
- **maskcheck:** WHITE 34 + 32 mil^2 and SILK+ 20 + 14 + 11 mil^2 along the C's back.
- **Fix:** shift ~-2.5 in x. The ink box in design becomes ~266.7..290.3.

### W7. C6 is drawn ~2.2 mil right

- **Place:** (1100, 285).
- **Photo** (`lines.py C6`, y 285): the 6 runs 1085.5..1096.7 and the C's back 1104.1..1108.9 (photo). The drawn ones are at 1087.8..1098.1 and 1108.0..1111.1. `strokematch` gives left -2.08, right -2.24; y agrees.
- **maskcheck:** WHITE 24 mil^2 at x 1084-1089 (cu 34 %) and SILK+ 18 mil^2 at the drawn C's back.
- **Fix:** shift ~-2.2 in x.

### W8. R4 is drawn ~2.3 mil right

- **Place:** (439, 410).
- **Photo** (`lines.py R4`, y 412.5): ink 425.47..441.3 and 443.4..448.1 (photo), against drawn 427.25..438.3 and 442.9..450.75. `strokematch` gives left -1.98, right -2.69; y +0.4.
- **maskcheck:** WHITE 45 mil^2, cu 0 %, at x 426-433. SILK+ 19 + 14 + 10 + 10 mil^2.
- **Fix:** shift ~-2.3 in x.

### W9. C19 is drawn ~2.5 right, ~1.6 low and ~3 too long

- **Place:** (868, 428). Crop `c19_bare.png`.
- **Photo:** `edges` at fixed threshold 185 (the surroundings are bright olive mask over copper; levels ~128 / 210). The 9 starts at 849.5-850.6, the C's back ends at 880.8 (y 426), the top is at 417.6-418.1 and the bottom at 433.2-433.9 (x 855 / 864 / 873 / 878). In design: **x ~850.5..881.6, y ~418.2..434.2, centre ~(866.1, 426.2)**.
- **Drawing:** x 851.86..885.36, y 419.78..435.88, centre (868.6, 427.8).
- **maskcheck:** SILK+ 46 mil^2 at x 863-871 (partly the "1" glyph) and 13 mil^2 at the C's back.
- **Fix:** move to the box above. Make it shorter by ~3: ink ~30.5, which is roughly w 11.

### W10. R11 is drawn ~2.3 mil too high and ~1.4 mil too far left

- **Place:** (1161, 95).
- **Photo** (`lines.py R11`, grey 174.5 plus V 215):
  - The ink top is at 89.0-89.3 and the bottom at 104.45-104.5 (x 1152 / 1170 / 1175). The drawn box runs 86.45..102.55 (photo).
  - In x, the R's right edge is 1177.1 against 1175.75 drawn, and the two "1" stems sit +2.5 / +1.3 from KiCad's.
- **maskcheck:** SILK+ 33 + 27 + 19 + 15 mil^2 (drawn tops and the first 1). WHITE 20 mil^2 below the drawn bottom.
- **Fix:** shift ~(+1.4, +2.3).

### W11. R3 is drawn ~1.6 mil too high

- **Place:** (964, 287). Crop `r3c10_bare.png`.
- **Photo:** the bottom is at 296.0-296.55 (photo; x 955 / 962 / 974) against 294.7 drawn. The top merges with a bright trace reflection along y 278-281; the printed top is ~280.1-281.9. `strokematch` gives top +1.93, bottom +1.49. x agrees (-0.3).
- **maskcheck:** WHITE 94 mil^2 at y 280.4-296.9, which reaches below the drawn bottom.
- **Fix:** shift ~+1.6 in y.

### W12. C16 is drawn ~1.5 mil too high

- **Place:** (184, 321).
- **Photo** (`edges` threshold 175, x 172 / 184 / 194): the top is at 314.2-314.9 (photo) against 312.85 drawn, and the bottom at 330.7-333 against 328.95. `strokematch` gives top +1.53, bottom +1.40; x agrees.
- **Fix:** shift ~+1.5 in y.

### W13. U6 is drawn too short and its glyphs sit ~3.5 mil right of the print

- **Place:** (1001, 129). Crop `u6_bare.png`.
- **Photo** (`edges` threshold 175, y 121-136):
  - The ink runs from 989.9 to 1011.4 (photo). Its left end is the straight edge of U6's mask window, so the printed "6" is clipped by the window there.
  - The U's interior slot is at 1003.2..1006.7 (photo). The drawn one is at 1006.6..1010.1.
  - The counter of the "6" is at 993.1..994.0. The drawn one is at ~996-999.
- **Drawing:** x 993.25..1012.75 (photo), size [13.42, 10.71], thick 2.68. The drawn U's left leg lies on the printed U's interior.
- **maskcheck:** SILK+ 33 mil^2 (x 1004-1007) and 19 mil^2.
- **Fix:** ink box in design ~990.4..1011.9 (left end at the window edge; the original's 6 continues under the window and was clipped), about w 12, the class thickness. y agrees within ~0.8.

### W14. L3, L4 and L8 are drawn ~3 mil too long, with w 14.8-15.3

The printed "L" texts are no longer than the other two-character texts (~20-21). KiCad's narrow "L" does not need a wider w to reach the printed length.

- **L3**
  - Place: (1047, 173). Crop `l3_bare.png`.
  - Photo (`lines.py L3`, `edges`): the printed 3's round back is at 1037.5-1038.1 (photo) against 1035.25 drawn. The L stem matches (1058.2-1058.5 against 1058.75). Printed in design: **x ~1038.2..1059.1**.
  - Drawing: x 1035.76..1059.26, w 15.3.
  - maskcheck: SILK+ 42 mil^2 at x 1035-1040.
  - Fix: w ~13.0, left end +2.4.
- **L4**
  - Place: (1205, 313).
  - Photo (`lines.py L4`, y 307-319): the printed L stem is at 1208.4..1213.5 (photo) against drawn 1213.45..1216.55. The 4 matches (crossbar 1193.21..1205.64 against 1193.19..1205.11). Printed in design: **x ~1193.7..1213.8**.
  - Drawing: x 1193.56..1217.06, w 14.79.
  - maskcheck: SILK+ 31 mil^2 on the drawn stem and WHITE 92 mil^2 (cu 57 %) on the printed one.
  - Fix: w ~12.0, right end -3.3.
- **L8**
  - Place: (1217, 285).
  - Photo (`lines.py L8`, y 280-290): the printed L stem is at 1220.6..1225.07 (photo) against drawn 1224.65..1227.75. The 8 matches (1205.4..1215.3 against 1205.4..1215.7). Printed in design: **x ~1205.3..1225.6**. The bright area at x >= 1227.5 is an opening (S ~30), not ink.
  - y: `strokematch` gives top +1.30, bottom +0.84.
  - Drawing: x 1205.26..1228.26, w 14.93.
  - maskcheck: WHITE 44 mil^2 on the printed stem and SILK+ 14 mil^2 on the drawn one.
  - Fix: w ~12.5, right end -2.7, and ~+1 in y.

### W15. TP2 is drawn ~1.3 mil too high

- **Place:** (292, 314).
- **Photo** (`edges` threshold 175, x 294 / 303): the top is at 307.5 (photo) against 305.65 drawn, and the bottom at 322.0-322.9 against 321.75. `strokematch` gives top +2.03, bottom +1.18; x agrees.
- **maskcheck:** SILK+ 21 + 16 + 16 mil^2 along the drawn top (y 305.8-308.8).
- **Fix:** shift ~+1.3 in y.

### Doubtful

- **D1. TP1 (292, 383): maybe ~1.5 mil left.**
  - `strokematch` gives left -1.77, right -1.39 in x; y agrees (`edges`: 375.0..390.5 against 374.74..390.84).
  - The left edge is the "1" glyph. The right edge (the T's top bar) is the cleaner evidence: -1.4.
  - Look again when fixing.
- **D2. R19 (1113, 226): maybe ~1 mil low.**
  - `strokematch` gives y -0.93.
  - `edges` at threshold 175 reads the printed bottom at ~231 against 233.95 drawn (photo), but bright olive mask surrounds it.
  - maskcheck: SILK+ 19 + 17 mil^2 along the drawn bottom.
- **D3. U4's dot: drawn d 6.5, printed d ~5.**
  - Printed (photo, `edges` grey): x ~1231.5..1236.3, y 259.8..265.4. Its top-left merges with the U's leg by ink spread; there is a gap of ~1 at y 265.
  - The centre agrees within ~0.7.
  - It is a printed dot of its own; d ~4.7-5 would match.
- **D4. J1 (921, 393).** The J is hidden by the cut-back round the via at (924.5, 390). The printed "1" stem is at 911.5..916.0 (photo) against drawn 913.8..917.2 (`lines.py J1`). This is partly the "1" glyph; the position cannot be judged better than ~1.5.
- **D5. The "1" glyph (letter shape, for information only).**
  - KiCad's "1" has a base serif and a centred stem. The original's "1" has no base, and its stem sits at the outer edge of its cell.
  - So the drawn "1" stems sit 1.5-3 mil from the printed ones, and maskcheck shows SILK+ 15-30 mil^2 at the drawn bases: C11, C15, C17, C18, C19, C21, L1, R1, TP1, X1.
  - Not a position error. Changing it would need a different font or hand-drawn glyphs.

## Checked and found right

| Item | Result |
|---|---|
| Strings, mirroring, direction | All 49 printed designators read as drawn (mirrored, rot 0), **except L5 / L2** (W1 / W2): read on bare crops and `B.Mask@4Bottom2`. TP6's label (`GSB01`) reads "TP6" mirrored. |
| Hidden ones | TP9, FID4, FID5, FID6: nothing printed near them on either photo. Whole-side maskcheck: no WHITE blob with cu <= 25 % and >= 15 mil^2 away from the labels, except board-edge / background strips (x 0-4, x 1366-1372, y 0-1.2), edge glints at the left end ((85, 6), (100, 33.5), (51, 68.5)) and thin trace reflections ((440.8, 209), (340, 23.5), (223.6, 23.1), (491, 209)). No unlisted printed mark. |
| Positions within ~1 mil | Ink edges against the drawn ink box (`strokematch` grey, then grey + V215; bare-crop checks): TP5, TP4, TP3 (y +0.8), R2, C15, C3, C17, C5, C2, R8, R1, R5, R9, C11, C24 (x -0.8), C26, C8, C9, C18, C21, C20, X1, U4 (the box; its printed U is wider, letter shape), C23, R24 (`edges`: top -0.8 / bottom +0.4), C1, L1, R10, U2 (top +0.15, x +0.3 / -0.4; its bottom merges with the corner mark as printed), TP6 (all four edges within 0.4). |
| Size class | Well-placed texts print 16.0-16.2 tall at the 50 % edge (R10, C20, R9, C11, TP6, C8, C9), against 16.1 drawn. Within noise. |
| TP6's label | "TP6", mirrored, ink box x 130.13..164.61, y 189.98..206.22 against drawn 130.26..164.14, 190.02..206.12 (design): right. TP6 has no land; label only, as decided. |
| U2 body outline | All four sides on the photo (`edges`, saturation threshold 55, plus grey) in photo coordinates against the drawing + shift: top ink 20.3-20.9 .. 25.8-26.1 (drawn 20.56..25.56); right 899.8-900.0 .. 904.8-905.1 (899.72..904.72); bottom 374.0-374.9 .. 379.1-379.6 (374.55..379.55); left ~545.3 .. ~550.5 (545.07..550.07); width 5.0-5.5. The ~9 width that a grey cut gives along the top side is the pour edge's glow below the line (saturation shows ink only to ~26); w 5.0 is right. |
| U2 pin-1 mark (A1 corner) | Agree. The heavier ink is printed: top arm x 872.9..907.8, y 17.8..28.7 (drawn + shift 872.55..907.12 / 18.16..27.96); right arm x 897.0..907.2-907.9 down to y ~54-56 (drawn 897.32..907.12 to 56.95). Both photos show it (`u2corner_bare2.png`, `u2corner_4b2.png`). |
| X1 dot | A printed dot of its own: `measure.py circle` gives centre (986.80, 49.63) photo, d 7.46 (rms 1.1 px), against drawn (986.64, 49.53) d 6.96. Right. |
| U6 dot | Its own dot (gap ~0.9 to the U's leg at y 121): centre (1015.07, 122.65), d 9.80, against drawn (1014.90, 122.20) d 9.8. Right; d 9.3 would follow the -0.5 rule, which is noise. |
| J1 dot | Its own dot (gap ~1.5 to the J at y 390): x 931.5..937.5, y 387.9..395.2 (photo), against drawn 930.45..937.95 / 387.85..395.35. Right. |
| maskcheck, per text (`--box` drawn ink box +- 4) | SILK+ / WHITE >= 10 mil^2 judged: the large ones are the findings above. The rest are photo effects:<br>- WHITE inside counters and between strokes (the original's strokes are 4.5-5.4 wide against KiCad's capped 3.1), e.g. C20 38 / 29 / 22, R9 54, R10 41 / 31, C9 34, C23 46, U2 67.<br>- WHITE with high cu (land openings next to texts).<br>- SILK+ where the ink over copper reads more saturated than S 54: TP4's 38 / 17 / 14 / 14 at y 172-178 (ink there reads S ~54), R2 23, C17 19, the U2 bottom side 21 / 17 at x 637-656 (`u2bottom_bare.png`: the line is continuous).<br>- Ink cut back round tented vias: R1, J1, TP8, C23, R24, C1, L5 / L2's L stems.<br>- The "1" bases (D5). |

## Orchestrator's routing (2026-11-29)

All W findings adopted, in three parallel fixer batches on `labels/bottom.yaml` (Edit tool, one entry per Edit):
**f7b1** W1 / W2 (L5 / L2 read horizontally: rot 0, as the pcb2 back photo shows), W3 TP8, W4 C10, W13 U6; **f7b2** W5
TP7, W6 C4, W7 C6, W8 R4, W9 C19 (+ check D1 TP1, D2 R19); **f7b3** W10 R11, W11 R3, W12 C16, W14 L3 / L4 / L8, W15 TP2
(+ check D3 U4's dot). D4 (J1's J hidden by the via cut-back) and D5 (the original's 1 without a base serif: letter
shape) accepted.
