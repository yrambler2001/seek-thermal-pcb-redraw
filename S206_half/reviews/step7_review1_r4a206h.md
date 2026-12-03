# S206_half step 7 review 1 (reviewer r4a206h): solder mask of both faces, silkscreen, Fab marks

Frozen build `--work r4a206h`. Seen: the photos (F.Mask = F.Cu, B.Mask, B.Cu, B.Mask@Parts) and the drawing only
(`view.py`, `items.py`, `maskcheck.py`, `measure.py`, the build's readback). Crops in `work/S206_half/views/r4a206h/`.
Helper scripts (profile batches at chosen points, nothing that decides) in the session scratchpad under `r4a206h/`.
Fab shift as frame.yaml: F mask (0, 0), B mask (-0.25, -0.25), silk 0. Coordinates in mil, board frame.

**Result: 2 wrong (both B: P3's land openings, the missing UL mark on B.Fab), 2 doubtful, the rest ok.**

## Wrong

### W1 -- B.Mask, P3 (all 28 lands incl. the 4 MP): the openings are ~1.3 too short at both land ends

- Photo: along P3's land axis (x) the opening (bare dark laminate band inside the thin light rim) runs ~1.3-1.7
  beyond the drawn opening at **both** ends of every land, on both columns (crops `b_P3lr.png`, `b_P3top.png`,
  `b_P3bot.png`, `b_P3_9.png`, `b_P3mid.png`). Across the land (y) the drawn opening sits on the rim.
- Measured (`landexp.py`: 5 profiles per free side, the opening edge taken as on the 0402s = the rim's inner side;
  per axis the mean of both sides, so the fab shift cancels; the drawn land 37.55 x 7.25, whose ends agree with B.Cu
  (-0.4..+1.0) and with the tin edge (-0.3..-0.4)):
  - along x (both ends free, 20 lands): expansion median **2.77** (rim inner side; most 2.67-2.98; four low readings
    0.7-1.8 where tin residue or a trace spoils one end); S channel crossing 115 (A's survey criterion) ~2.4;
  - across y (24 lands): median **1.44** (S115 ~1.15);
  - `measure.py edges B.Mask 660 Y 714 Y --ch s --thr 115` at y 295.61 / 311.36 / 327.10 (right column): opening
    665.95..708.25, 665.90..708.22, 665.92..708.69 (land 668.38..705.93) -> 2.3-2.8 per end by S115.
- Drawing: one margin 1.5 on all sides -> opening 40.55 x 10.25. The long sides are right (1.44 measured); the
  ends are 1.27 short each (more than ~1 mil, on every land).
- **Change**: P3's land openings (B.Mask, all 28 lands, centred on each land) **43.1 x 10.25** = expansion **2.77
  along the land's long axis, 1.5 across**. KiCad's pad mask margin is one value, so in P3's own footprint
  (`DF40C_24DP_P0.4__P3`, component view): keep the pads' margin 1.5 (or 0) and add one filled F.Mask rectangle
  43.1 x 10.25 per land centre (the footprint flips it to B.Mask), or an equivalent custom-shape mask; the fixer
  chooses. (For information: 1.10 x 0.26 mm = 43.3 x 10.24 fits the measurement within ~0.1.)

### W2 -- B.Fab, the UL mark is missing (it is visible on the photo taken before the scorch)

- Photo: on B.Mask the place left of the "94V-0" column is under H1's scorch, but **B.Mask@Parts** (the same board
  before the scorch, on `canvas_B` like B.Mask; the drawn 94V-0 / date-code / triangle outlines sit on its print,
  crop `parts_fab.png`) shows a printed block mark at **x ~180-214, y ~13-67**: a rounded block 34 x 54 with a
  notch on its right side (x ~203-214, y ~20-35) and a thin diagonal line from ~(182, 44) to ~(201, 51) across it
  -- the UL recognised-component logo as far as the ink shows (crops `UL_m.png` left = B.Mask@Parts, right = B.Mask
  scorched; `parts_H1.png`).
- Measured: `measure.py edges B.Mask@Parts 170 Y 220 Y --ch s --thr 70` at y 20 / 30 / 50 / 60: ink x 178.3-214.6 /
  177.8-214.6 / 178.0-215.0 / 184.4-214.8 (the notch at y 20: 204.3-210.8); `edges ... X 5 X 75` at x 185 / 195 / 208:
  ink y 11.8-60.2 / 14.3-63.7 / 21.0-67.0 (with the notch 16.5-17.7 at x 208).
- Drawing: B.Fab has 94V-0, the date code, the second column and the triangle; no UL mark (the drafter's note
  "probably under H1's scorch" -- it is, but the earlier photo shows it).
- **Change**: add the UL mark on **B.Fab** at its printed place: e.g. a filled polygon (or a "UL" text) covering
  ~x 180-214, y 13-67 (centre ~(197, 40)), with the notch at the right top; rough shape is enough (Fab marks are
  checked only for place and size).

## Doubtful

- **D1 -- C8 (650.45, 38.25) and C9 (143.15, 603.4) strings**: both labels are blobs of spread ink on B.Mask and on
  B.Mask@Parts alike (crops `rd_m.png`, `pp_C89.png`); C9's first glyph reads as a "C", the second could be 9 / 6 / 8,
  C8's are unreadable. Their ink boxes match the drawn ones (C9 x 132.95-151.95 vs drawn 132.70-152.05, y 589.15-617.40
  vs 589.15-617.65; C8 x 639.0-659.25 vs 640.0-659.35, y 24.85-52.10 vs 24.35-52.15). The names from step 3 cannot be
  checked from the photos: no change.
- **D2 -- whose marks the two printed dots are, and where they live**: the dot at (388.03, 480.64) (drawn d 6.42;
  ink d 7.31, centre (387.86, 480.41), `measure.py circle B.Mask 388.03 480.64 --ch s --thr 85`) is real print (round,
  crop `dots.png`), 23 left / 15 above U4.1: most likely U4's pin-1 mark (R7 has no polarity). U3's dot at (196.4,
  469.6) (drawn d 12.17; ink d 13.09) sits on U3.1's row: U3's pin-1 mark. Both are drawn right as board silk graphics
  (GSB04 / GSB05); DRAFTING puts pin-1 dots into the part's footprint, but U3 / U4 use shared land types: the
  orchestrator decides where they live. No geometry change.

## Checked and found right (ok)

### Land openings (point 1)

Which edge is the opening: across every free land side on B.Mask the profile runs tin (S ~0) -> dark bare laminate
(S 70-85, gray 80-92) -> a thin light rim (~0.6 wide, gray peak ~145) -> mask (S 150-160 over laminate). Already on
the rim's inner flank the saturation is the mask's (S 124-135, vs 70-85 for the laminate): the rim is the mask's sloped
edge, i.e. mask material. **The opening is inside the rim's inner side; the drafter's 2.4 is right**; the survey's
~2.9 is the rim's outer side (it counts the mask bevel as open). Board A's survey criterion (S rising through 115
from laminate to mask) gives 2.2-2.36 here, the same edge within 0.2.

Measured (`landexp.py` = 5 profiles per side on B.Mask + B.Cu, free sides only, relative to the drawn land edges,
outward +; per axis the mean of the two sides, the fab shift cancels):

| type | lands / axes | S115 | rim inner | rim peak | rim outer | drawn | verdict |
|---|---|---|---|---|---|---|---|
| 0402 19 x 19 | 14 parts (C1-C10, C13, R5-R7), 42 axes (98 free sides) | 2.21 (mean 2.36) | **2.43** (mean 2.41) | 2.69 | 3.03 | 2.4 | ok |
| USON8 (U3) | 8 lands, 13 axes | ~2.3 | ~2.6 (x 2.3-2.8, y 1.6-2.8) | ~2.9 | ~3.1 | 2.4 | ok (0.2) |
| SC70-5 (U4) | 5 lands, 10 axes | ~2.6 | x ~2.95, y ~2.3 | | | 2.4 | ok (x 0.55, below ~1) |
| P3 | 28 lands | x 2.4 / y 1.15 | **x 2.77 / y 1.44** | | | 1.5 | y ok, x **W1** |
| TP1 d 17.25 | 1 | d 22.91 -> 2.83 | ~2.85 | d ~23.9 -> 3.3 | d 24.69 -> 3.7 | 3.15 (d 23.55) | ok (0.3; by the 0402 criterion ~2.85) |

- C3 / R5 / C8 (U2's group) give low readings (0.4-1.3): solder residue spreads the tin to the mask edge there; their
  drawn openings sit on the visible mask edge (crop `b_C3R5.png`): ok.
- TH1 / TH2 on B: `ringopen.py` (36 rays, S 120): opening d 65.87 / 65.37, centre on the photo (+0.27, +0.21) /
  (+0.11, -0.26) from the pad = the B fab shift within ~0.5; drawn d 65.73 (2.4): ok.
- Crops: `b_C1.png`, `b_C13.png` (the orange outline runs on the rim's inner side), `b_TP1.png`, `b_U3top.png`.

### F window (point 2) and its islands

Measured by hue (teal mask h ~80 vs olive laminate h ~37, threshold 60; `hedge.py`, 9 profiles per side) and by
`measure.py edges F.Mask ... --ch h --thr 60` / `--ch s`; photo - drawn, median per side:

- Fan edge x 278.28: 278.2-278.7 at y 230-380 (7 cuts, mean ~278.5); x 281.34 above: 281.40-281.51 at y 180-218; the
  step at y 222.0 (drawn 221.7); bottom chamfer to (284.33, 392.6) and x 284.33: +0.09. ok (crop `f_fan_m.png`).
- Islands: V003 -0.32 / +0.16 / +0.15 (L / B / R; its top meets the gold: visually 0.3-0.9 inside the drawn,
  crop `f_V003.png`); V009 -0.16 / +0.12 / -0.19 / +0.11; C-shape (V024 / V027) all 8 sides -0.20..+0.16; bar
  (V018 / V029) -0.13 / +0.14 / -0.07 / +0.16; V037 -0.15 / +0.16 / -0.11 / +0.19. The islands read ~0.15 per side
  larger than drawn by this threshold: noise. ok (crop `f_right_m.png`).
- V005 / V007 notch (609.09-712.86, 103.5-155.1): -0.18 / -0.32 / +0.36: ok. The masked block round V006 / V008
  (297-387 x 110-159 with the diagonal tongue): -0.17 / +0.10 / +0.12, the tongue's diagonal and y 193.4 (S edges
  193.0-193.6 at x 30-210): ok (crop `f_tl_m.png`).
- Bottom part: x 401.86 +0.05 / +0.19, y 481.25 -0.22, x 510.48 +0.09, y 397.8 -0.63 (spread), x 368.22 -0.07,
  y 425.63 -0.11: ok. The light-green triangle left of x 510.5 at y 605-628 is masked copper, not open (crop
  `f_botz.png`): ok.
- Outer sides and corner arcs (top y ~16, left x 14.3, right x 712.9, bottom y 629.3, the arcs): on the photo's
  gold edges (crops `f_corners.png`). The top-edge WHITE at x 152-242, y 1-16 is abraded mask at the board edge
  (crop `f_topedge.png`); the left-edge WHITE strips are the shine along the pour edge under the mask
  (`f_leftedge.png`): not openings.
- Vias: the five vias inside the window (V001, V002, V004, V010, V038) are open (cream rings, crop `fv_m.png`); every
  via in an island / the masked areas is tented (khaki ring through the mask, e.g. V006).
- Die region: the OPEN+ along the die's top edge (y 212-217) and the specks on the die are the die body / its fillet
  (not judged).
- maskcheck F (`mc_F.png`): OPEN+ 3112 / WHITE 8706 mil^2, all explained above or at the scorched H2 (not judged).

### TH1 / TH2 F ring openings, corners (point 3)

- `ringopen.py F.Mask` (36 rays; pad edge by gray, mask start by S 120): TH2 opening centre (+1.04, +0.61) from the
  drawn pad, d 65.57 (pad reads d 61.31 at (+0.18, -0.01)); TH1 (+0.72, +0.62), d 65.06 (pad d 61.21 at (-0.10,
  -0.04)). So the F ring openings sit ~(+0.9, +0.6) off their pads (both alike; not the fab shift: the F window's
  opposite sides show no shift). Drawn centred, d 65.73 (2.4): by the decided rule (openings centred on the lands)
  ok; the size fits (2.1-2.3 from the drawn pad).
- Square drawn corners vs the photo's r ~1-3 (R3 / R2 / U2 windows, the F islands): under 1 mil off at the corner
  point, not visible at 1x: ok.

### B windows (DRC solder_mask_bridge)

S rising through 115 at 9 profiles per side (`winedge.py`), photo - drawn (after the fab shift):
- R3 window (461.17-524.99 x 251.79-335.13): L -0.23, R +0.02, T +0.08, B -0.38: ok (`b_R3win.png`).
- R2 window (16.83-80.19 x 375.25-458.95): +0.29 / -0.53 / -0.68 / -0.75 (solder residue across it): ok (`b_R2win.png`).
- U2 window (573.2-618.7 x 64.55-128.55): +0.24 / +0.70 / +0.27 / +0.05: ok (`b_U2win.png`).
- The 199 solder_mask_bridge items come from the F window and these three windows, each as the photo shows.

### Silk (point 4)

- All 22 printed designators present (P3, U2, U3, U4, TP1, R1-R3, R5-R7, C1-C10, C13), B.SilkS, mirrored, rot 90;
  X1 / C11 hidden (no print under the dome). Ink boxes (`inkbox.py`: photo ink S <= 70, V >= 222, h >= 70, the
  components that touch the drawn glyphs) vs drawn: across (the text height, x) R2, R3, C9, C10, C13, R7, R6, C7, C5,
  C2, C1, R1, TP1, P3 within -0.6..+0.75, C8 -1.0 and U4 +1.25 at one side only (blurred blob / the "4" glyph
  differs, crop `lbl_m3.png`);
  along (y) the label ends within +-0.3 where the ink stands alone (C7's top re-measured with `measure.py edges
  B.Mask X 425 X 440 --ch s --thr 75`: 431.0-432.5 vs drawn 431.25; P3's +3.3 is the mask rim below the "3"); C3, R5,
  U2, U3, C4, C6 merge with nearby ink in that test and were checked on crops (`lbl_m1.png`, `lbl_m2.png`) and by
  maskcheck (`--top 3000 --min-area 2`: SILK+ 0-9 mil^2 per label except TP1 41 / R1 31 / C13 24 / R7 20 / C10 66 in
  2-4 mil specks at glyph ends; the WHITE inside the strokes is the original's bolder stroke, capped by KiCad): ok.
  Heights: drawn ink 19.35 across, printed (by this ink class) 18.75-19.5 (U4 18.5); the rule drawn = ink - 0.5 would
  give ~18.7: 0.3-0.6 apart, below ~1 mil: ok.
- **"REV 2" with a space is right**: the printed "2" sits 26 mil after the V's end (ink 346.5 -> 372.5) while the
  other letters are 2-5 apart; the drawn "2" (373.22-399.36) is on the printed one (372.5-399.25). "REV2" would put
  it ~15 earlier. (crop `b_REV.png`, `b_pcbtext.png`)
- "PCB1830" (GSB01) and "206" (GSB03): ends within 0.3-0.5 of the ink; "206" is a blockier font on the original (the
  KiCad glyphs differ by up to ~5 at the "6" stem and the "0" corners; decided font); the "6"'s bowl is under the H2
  scorch on B.Mask, and B.Mask@Parts shows it where the drawn bowl is (crop `parts_206.png`).
- Dots: see D2 (drawn d = ink d - 0.9; centres within 0.25).
- Silk keeps off every opening (closest: R2 label 5.8 from the R2 window, P3 label 5 from P3.MP's opening, U2 label
  4 from the U2 window, TP1 label 3.5 from TP1's opening).
- The sensor side: no silk on the photo, none drawn: ok.

### Fab marks

- B.Fab: "94V-0", the date-code column, the second column and the triangle at their printed places and sizes
  (crops `fab_m.png`, `parts_fab.png`): ok. UL: W2. F.Fab: the reference texts of U5, H1, H2, TH1, TH2 (not printed).

### Not judged (decided)

The potting circle (X1, C11, R1 land openings only: the large OPEN+ there), H1 / H2 under the scorch, the bare strip
at the board edge, the black die body, the fab mask registration (frame.yaml).

## DRC (build r4a206h)

224 items, 0 unconnected (EX01 excluded): annular_width 1 (H1), track_dangling 2 (lands 13 / 15), text_height 22
(the designators, step 8), solder_mask_bridge 199 (the F window and B's R3 / R2 / U2 windows, all as on the photo).
Nothing new from step 7 beyond these.
