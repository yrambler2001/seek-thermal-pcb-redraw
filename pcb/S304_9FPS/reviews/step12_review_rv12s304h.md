# Board S304_half steps 1-2: review rv12s304h (2026-12-02)

Opus; ~409k tokens, 182 tool calls. The reviewer's final report (saved by the orchestrator).

The drafter's frame, outline and three of the four holes hold up. Six things need action: the x scale is not 0, the
top-left hole H1 is mis-sized and about 1 mil off-centre, H2 sits on the 0.7-mil limit, and the numbers photo drifts
near the board edges. No files outside the reviewer's folders changed; no git, no draw.py; no drafter notes read.
Positions in the drafter's frame (321.21 px/mm, ~8.159 px/mil). Scripts in `work\S304_half\rv12s304h\`, crops in
`work\S304_half\views\rv12s304h\`.

## Findings

| # | Class | Place | Measured (method) | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | wrong (amount uncertain) | frame: x field | One designed pitch along x: the SPI flash MX25 8-USON (4 x 3 mm) row, 4 lands at 0.8 mm, y 452-482. B.Mask profile fit 257.80 px (residuals <= 0.65 px): **322.25 px/mm = +0.32 % over the frame** (+0.30 % over P3's y). Land edges at y 458 / 465 / 472 give 31.58 / 31.52 / 31.69 mil per 0.8 mm. B.Cu (rougher edges) 258.5 px. Scan x/y +0.10 %. Both say x is larger than y. | `canvas` dx = 0 | dx c1 about +3.2 (USON row) or at least +1.0 (scan). Width 725.0 / 726.6 instead of 727.35; H2's x moves -1.9 / -0.6. |
| 2 | wrong | H1 drill | Hole d **59.1**: B.Cu 59.06 / 59.19, B.Mask 59.11 / 59.17 (circle fit on the inside of the copper ring, rms 0.5) | 57.6 | Drill 59.1 (1.50 mm) |
| 3 | wrong | H1 pad | Copper ring outer edge d **63.6** (B.Cu, clean circle, rms 0.30), 65.2 (B.Mask, damaged) | 66.6 | Pad about 64 |
| 4 | wrong (small) | H1 centre | Hole centre **(128.25, 80.45)**: B.Cu (128.36, 80.06) / (128.43, 80.30), B.Mask (128.11, 80.63) / (128.07, 80.59) | (127.5, 81.02); 0.95 off | Move to the hole centre |
| 5 | doubtful (at the limit) | H2 centre / drill | Hole centre **(652.5, 564.55)**: F.Cu (652.54, 564.44), F.Mask@Shutter (652.37, 564.50), B.Mask (652.60, 564.67). Drill d 67.15 / 67.39 / 68.12, ~67.5 (rough wall, rms 1.4-1.7) | (652.82, 565.21), 66.9; 0.73 off | Centre (652.5, 564.5); drill can stay |
| 6 | wrong (no effect on reading numbers) | B.Numbers warp, board edges | Inside the board 8-50 um from B.Cu; near the edges 75-146 um: TL pour edge x 17 -2.7 mil (69 um), H1 ring (-1.2, -1.9) 58 um, TR (675, 185) 129 um, (605, 45) 88 um, left (45, 465) 146 um, (45, 535) 102 um, BR (675, 535) 93 um | - | Add corner points if positions are ever read from this photo; fine for reading numbers |
| 7 | doubtful | TL corner, F side | At 45 deg the F.Mask@Unmasked edge is +1.7 outside the arc; B.Mask@PartsUnmasked -0.6 | R 78.74 | Keep: the sides disagree in opposite directions (scraped F corner) |
| 8 | minor | inputs.yaml XRay | In the warped X-ray copper is **bright**; copper-free areas and air are black | label `copper: dark` | Fix the label (no tool reads it) |
| 9 | note | TH1 / TH2 pads | B-side copper (+0.5..0.8, +0.25..0.8) from the F-side copper; hole centres agree between faces within 0.2: a layer offset at the fab | on the F pads | One convention for vias in step 4 |
| 10 | tool (cosmetic) | H2 (NPTH) | view.py's auto overlay draws no drill circle for it; items.py prints `bbox ?` | - | none |

Everything else **ok**: the frame's y scale and rotation; the outline (all four edges within 0.5 of the drawing; one
R 78.74 fits all four corners); TH1 / TH2; H1 plated, H2 unplated; no other holes besides vias (dark-hole search d
14-80 on F.Cu and B.Mask finds only the four); X-ray registration within 30 um; every green dot on its via.

## Frame fit
- **P3: 2 x 14** confirmed. B.Mask pitch 128.52 / 128.53 px (left / right column; rms 0.48 / 0.31): **321.31 / 321.33
  px/mm**; edge crossings down x 700: 15.752 mil per pitch (321.29); B.Cu (ragged) 128.43-128.78 px (321.1-322.0).
- **Rotation:** the right column's rows -0.50 px from the left's over 765 px (-0.038 deg); the right column's land ends
  +0.041 deg (B.Mask) / -0.024 (B.Cu): consistent with the drawn -0.05.
- **0.5 mm arrays (along y), B.Mask:** 321.12, 321.50, 320.98, 322.10, 321.26 (one corrupted run excluded); mean
  321.4. y = 321.3 +- 0.1 vs the frame's 321.21 (+0.03 %, < 0.2 mil over the board): ok.
- **Die bond fingers (F.Cu):** 23 at 76.98 px (rms 0.6): 9.426 mil = 0.2394 mm in the frame (exactly 0.24 mm would mean
  320.75 px/mm; P3 and the arrays disagree, so the fingers are no exact 0.24 mm reference).
- **x:** only the USON row (finding 1); round features read x/y +1-2.5 % (lighting, not scale).

## Registrations
- **Via drill centres, 24 vias** (circle fits, offsets from B.Cu): F.Cu mean 6 / max 14 um; B.Mask 6 / 25; **XRay 15 /
  30** (limit 80), corners included.
- **B.Numbers vs B.Cu:** 13 land centres 14-45 um; phase correlation of 66 patches median 30 um, 12 patches over 50 um,
  all at the board edges (finding 6).
- **Green dots:** 44 measured (d 33 mil); every listed via inside its dot; dot-to-via offsets 8-264 um, median 79 (the
  user's hand placement plus warp). Mirrored on the warped top view (read them on IMG_9526). Overlapping clusters at
  (200-240, 250-420), (530-560, 270-380), (640-660, 280-350): tight but readable.
- **X-ray choice right:** the other two (c263..., ded8...) are turned ~15 deg and show the same; all three with the
  four holes empty.

## Edges (profiles every 5 mil; mil, drawn in brackets)
- **Left (0):** F.Mask@Unmasked -0.72 (y 90-235) / -0.44 (y 405-545); B.Mask@Unmasked -0.15 / +0.43;
  B.Mask@PartsUnmasked -0.11 / +0.26; a tab remnant at y 240-400 out to ~-6..-8 (straight is right).
- **Right (727.35):** F 727.13 / 727.36; B.Mask@Parts 727.73 / 727.82; B.Mask 727.76 / 727.81: ~727.6, ok.
- **Top (0):** F 0.01 / 0.15 / -0.24; B.Mask@Parts +0.41 at the right part; a ~4 mil burr outward on F at x 290-455
  (straight is right).
- **Bottom (643.68):** F 643.08 (x 90-320); B.Mask@Parts 643.35; by eye at x 200 / 450: 643.5-643.7. ok.
- **Corners** (arc middle minus 78.74): B.Mask@Parts TL -0.60, TR +0.72, BR +0.37, BL +0.31; F.Mask@Unmasked TL +1.69,
  TR +0.74, BR +0.17, BL -0.02; free fits r 76.9-78.7. One radius fits (a best radius ~77.7 would move the arc middle
  only 0.4).

## Holes
- **TH1** (drawn (118.09, 237.13), drill 42.6 / pad 60.9): F pad (118.18, 237.16) d 61.33; B.Cu pad (118.96, 237.76) d
  60.84; B.Mask pad d 61.05; hole d F 42.72, B.Cu 42.20, B.Mask 42.14. ok.
- **TH2** (drawn (79.0, 551.49)): F pad (79.03, 551.50) d 61.23; B.Cu pad d 61.01; B.Mask pad d 61.35; hole d 43.09 /
  42.39 / 42.42. ok. TH1 / TH2 carry the shutter coil's two pins, soldered on the component side.
- **H1 plated:** a copper ring at the hole wall on B.Cu, the X-ray's copper ring at r 28-34, torn barrel copper on F.
  **No larger original pad or mask opening:** the gold ring of d ~106 on the parts photo (outer edge on r 53 all round)
  is the shutter post's eyelet flange, staked on the component side; B.Mask without parts shows no round opening there
  (copper exposed and torn in an irregular blob, x 60-200, y 10-160); B.Cu misses copper in the same blob; the X-ray
  shows no ring at r 53: damage, not design.
- **H2 unplated:** no copper at the wall on F or B, no barrel ring in the X-ray; copper keep-out d 90.2 (F.Cu), 90.1
  (X-ray), 88.0 (B.Cu, east half), centre (652.0, 563.9) (a pour clearance for step 6); eyelet head ~d 100 on the parts
  photo.

## Crops (`work\S304_half\views\rv12s304h\`; finding crops: photo | drawing | cross)
Frame: `F_USON_BMask.png`, `p3_BMask.png`, `p3_BCu_wide.png`, `fingers_FCu.png`. H1: `F_H1_BCu.png`, `F_H1_BMask.png`,
`strip_H1zoom.png`, `H1_r53_all.png`, `strip_H1a.png`, `strip_H1b.png`. H2: `F_H2_FCu.png`, `strip_H2a.png`,
`strip_H2b.png`. TH1 / TH2: `TH1_FCu.png`, `TH1_BCu.png`, `TH1_BMask.png`, `TH2_*.png`, `strip_TH12parts.png`,
`strip_TH2parts.png`. Numbers: `F_Numbers_TL.png`, `F_Numbers_TR.png`, `F_Numbers_BR.png`, `strip_regH1.png`,
`ov_BNumbers.png`. Outline: `strip_top.png`, `eL_all.png`, `strip_L150.png`, `strip_L480.png`, `strip_T180.png`,
`strip_T370.png`, `strip_B200.png`, `strip_B450.png`, `corners_top.png`, `corners_bot.png`, `strip_cTL.png`,
`strip_cTR.png`. X-ray: `ov_XRay.png`, `xrays_src.png`.

## Orchestrator's routing (2026-12-02)
1: the designed pitch wins (the rule): the USON row's +0.32 %, pending step 3's identification of the flash (a
0.8 mm-pitch 8-USON 4 x 3; if not, the scan's +0.10 %). 2-5, 8 and 9 (the `canvas_B` rule) to the drafter. 6, 7 accepted.
10: a tool follow-up (view.py's drill circle for an NPTH, items.py's bbox), not now.

## Fix (drafter r12s304h, 2026-12-02; 15 tool calls)
- **x field**: the flash row (MX25 8-USON, 4 lands at 0.8 mm along x) re-measured: 8 readings 321.52-323.67 px/mm
  (B.Mask y 452-482: centres 1-3 321.52, left edges 322.38, all 4 centres 322.78; B.Cu: 322.17 / 323.67 / 323.43; B.Cu
  y 584-600: 322.36 / 322.13; land 4's right edge carries a trace, unused). s_x = **322.37** (median; the reviewer
  322.25): +0.36 % over y. `canvas` dx u-coefficient **3.6113** (rests on the flash being a 0.8 mm-pitch 8-USON; else
  the scan's +0.10 %: 0.97). Outline **724.73 x 643.68 mil** (18.408 x 16.349 mm; was 727.35), R 78.74 unchanged.
  TH1 (117.67, 237.13), TH2 (78.72, 551.49).
- **H1**: footprint `MH_PTH_59.1_64.0` (replaces `MH_PTH_57.6_66.6`): drill 59.1 (B.Cu fit 58.97), pad 64.0 (ring fit
  64.51; reviewer 63.6); at the hole centre (127.81, 80.37) (the B ring through canvas_B would land 0.8 away inside the
  damaged area). **DRC 1**: H1's annular ring 2.45 mil < KiCad's default 4 (the original's measured ring): step 8.
- **H2**: at its hole centre (650.10, 564.55); drill 66.9 kept (fits 65.82-69.41, mean 67.6, rough wall).
- **X-ray label**: copper bright, copper-free areas and air black.
- **`canvas_B`** = `canvas` + (+0.68, +0.63) mil (median of TH1 (+0.94, +0.62), TH2 (+0.56, +0.28) and 6 free via
  rings; scatter 0.37; a linear term leaves 0.36): B.Cu, B.Mask, B.Mask@Parts, B.Numbers on it; the X-ray, the sensor
  side and *@Unmasked on `canvas`. Check: F rings within 0.05 of the drawn pads, B rings within 0.35 (`fx_check.png`).
- Build: readback 0; DRC 1 (H1's ring, step 8), 0 unconnected.
