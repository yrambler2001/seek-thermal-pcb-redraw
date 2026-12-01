# Sensor boards steps 1-2: re-review rr12b of the fixes on S304_half, S206_half (2026-12-02)

Opus; ~381k tokens, 180 tool calls. The re-reviewer's report (saved by the orchestrator); the same text in both boards'
`reviews/`. Positions in mil in the drawn frame (each layer's field applied). Scripts in `work\S304_half\rr12b\`,
`work\S206_half\rr12b\`; crops in `work\<board>\views\rr12b\`.

S304_half: the fixes hold, two doubtful details (the top-right corner, H1's centre). S206_half: two wrong items (the
outline ~2.5 mil too small; the H1 hole too big), the x-scale decision doubtful; the shear fix and `canvas_B` fine.

## S304_half (`--work r12s304h`)
| Fix | Verdict | Numbers | Crop |
|---|---|---|---|
| x scale (`canvas` dx u 3.6113), flash row | ok | Top row (y 456-477) centre pitch B.Mask 31.47, B.Cu 31.58; left-edge pitch 31.50 / 31.64, right-edge 31.44 / 31.52; bottom row lands 3-4 31.39-31.54. Mean of the centre pitches 31.53 (0.8007 mm, +0.08 %); the +-0.2 % spread is method noise. | - |
| Right edge 724.73 | ok | Board edge on the intact stretches: F.Mask@Unmasked 724.8-725.4 (y 165-210), 724.7-725.1 (y 420-525); F.Mask@ShutterUnmasked 724.7-725.0; B.Mask@PartsUnmasked 724.9-725.2, 724.4-725.0: ~724.9 (+0.2). The notch at y 225-345 and the tab bump at y 345-405 rightly ignored. | - |
| Right corners, R 78.74 | TR **doubtful**, BR ok | TR at 45 deg: r 80.2 (F.Mask@Unmasked), 79.8 (B.Mask@PartsUnmasked), edges beside it 0.2-0.45 out: the corner 0.8-1.1 outside the drawn arc (this corner alone R ~76.5-77.5). BR 78.65 at 45 deg (B.Mask@PartsUnmasked); F 78.4-79.5. Free fits on B.Mask@PartsUnmasked r 77.5-77.9 at all four corners: one R ~77.8 would fit every corner (moves the diagonal 0.4). | TR_F, TR_Bp |
| H1 59.1 / 64.0 at (127.81, 80.37) | sizes ok, centre **doubtful** | B.Cu ring (clean sectors 130-340 deg): wall d 58.5 (rms 0.42), outer d 63.4 (rms 0.20); B.Mask 57.7 / 63.1. Hole centre (drill frame): B.Cu@Unmasked (127.5-127.8, 79.9-80.0), B.Mask@Unmasked (127.1, 79.6): the drawn y 0.4-0.8 too far down. The B ring in the design frame (`canvas_B`) at (126.6-127.0, 78.9-79.1), ~1.5 off the drawn pad (TH1 / TH2 pads follow their rings; this pad follows the drill). | H1_Bring |
| H2 NPTH 66.9 at (650.10, 564.55) | ok | Six drill-frame fits: mean (649.7, 564.45), spread +-0.7, d 64.3-69.5 (mean 66.4); on B.Mask@Unmasked concentric with the drawn circle. | - |
| `canvas_B` + (0.68, 0.63) | ok | TH1 F (117.75, 237.16), B.Cu (117.86, 237.10), B.Mask (117.75, 237.31): B-F (+0.11, -0.06) / (0.00, +0.15). TH2 F (78.95, 551.51), B.Cu (78.57, 551.14), B.Mask (78.55, 551.55): (-0.38, -0.37) / (-0.40, +0.04). 16 via pads: B-F mean (+0.01, +0.25), sd (0.19, 0.17). Via drills agree F to B. | - |

## S206_half (`--work r12s206h`)
| Fix | Verdict | Numbers | Crop |
|---|---|---|---|
| Shear (rotation -0.0264 deg, dx = -0.85 v - 5.47 u v) | ok | Slopes in the drawn frame (x1e-3, dx/dy for verticals): F.Cu boundary x 192.8 -1.76 +- 0.22; via column x 164 B.Cu -1.28 +- 0.50, F.Cu -0.85 +- 0.89; pour edge x 662.5 -0.28 +- 0.23; P3 land ends x 706.3 B.Cu -1.36 +- 1.0, B.Mask -0.68 +- 0.63; P3 land centres -0.43 / -1.00. Horizontal edges (B.Cu, x 296-505): +0.71, +0.87, -1.35. All within +-0.1 deg (before +0.14..+0.34). A small residual lean (-1.3..-1.8e-3) on the left. | - |
| x term 0 | **doubtful (objection)** | The flash's 0.8 mm rows read 31.47-31.65 in the drawn frame, median 31.575 (+0.24 %); measure.py rect mean 31.54. With the field off the same rows read median 31.50. The u v term shrinks the photo's x scale by 0.26-0.33 % at the flash's y (455-611), so "no x term" holds only in the raw frame. To read 0.800 mm in the drawn frame dx needs c1 ~ +1.2..+2.4 (up to 1.75 mil at x 730). | flash_row |
| Outline 729.70 x 644.07 | **wrong** (left / right), doubtful (top / bottom) | Right edge (where the background starts), intact stretches: F.Mask@Unmasked 731.1-731.4 (y 90-180), 730.3-731.3 (y 435-555); F.Mask@ShutterUnmasked 731.05; B.Mask@PartsUnmasked 730.9-731.05, 730.2-730.5. Left: F -0.4..-0.9, B.Mask@PartsUnmasked -1.1..-1.9. The board is ~732.2 wide; both drawn edges 0.8-1.5 inside. On the component side the mask stops ~2.5 short of the edge (mask edge at +0.5 / 728.3-728.6, then bare laminate): **the drawn edges match the mean of F's board edge and B's mask edge**. Top / bottom: the faces disagree by ~1.5 (top F -1.0..-1.7 at x 515-640, B -2.4..-3.1; bottom F 645.0-645.6 at x 90-215 and 643.2-644.9 at x 515-640, B 643.1-644.0): height ~646.1. The bottom filing step (x 230-500) rightly ignored. Corners (F, r from the drawn centres): TR 79.5-79.7, BR 79.0-79.3, BL 79.7-80.8 (0.7-2.5 out, following the edges); TL burnt. BR's own radius now 78.0-78.4: one R holds (the old R 89.3 is gone). | right_edge_F / _Bp, left_edge_F / _Bp, TR_corner_F |
| H1 63.4 / 64.1 at (125.79, 82.52) | **hole wrong**; pad and centre ok | B.Cu copper ring (clean sectors 130-350 deg): inner edge (the plated wall) d 58.6 (rms 0.46), outer d 64.1 (rms 0.36), centre (125.76, 82.91); B.Mask inner 58.7; X-ray clear opening 59.7-60.2. The drawn 63.4 is the ring's OUTER edge (a 0.35 annulus covering the whole ring). Same hole type as S304_half's H1 (59.1 / 64.0) and TH1 / TH2 here (hole = ring inner edge): a hole of ~59 (58.6-60.2). | H1_hole |
| H2 NPTH 65.7 at (652.26, 565.11) | size ok, centre **doubtful** | F.Cu (653.88, 566.29) d 67.1 (rms 0.53); B.Mask@Unmasked (652.94, 564.90) d 64.3 (rms 1.2); B.Mask via `canvas_B` (652.97, 564.94). The faces disagree by (0.9, 1.4) here although the vias agree F to B within 0.2 (a burr on the sensor-side rim may bias F). The drawn centre 0.7 from B's fit, 1.25 from the faces' mean. | H2_F |
| `canvas_B` + (0.48, 0.61) | ok | TH1 F (116.37, 239.59), B.Cu (116.63, 239.75), B.Mask (116.48, 239.92): B-F (+0.26, +0.16) / (+0.11, +0.33). TH2 F (76.79, 553.69), B.Cu (76.89, 553.89), B.Mask (76.90, 554.02): (+0.10, +0.20) / (+0.11, +0.33). 13 vias (F mask-opening disc vs B pad) (+0.01, +0.22), sd (0.15, 0.27). Drill holes agree F to B. | - |

Note: with c1 ~+2.4 the measured board width would drop to ~730.4 (much of the left / right gap); the height gap (~2)
would remain.

## Orchestrator's routing (2026-12-02)
- S304_half: accepted as is (TR corner 0.8-1.1, H1's centre 0.4-0.8: zoom-level).
- S206_half to the drafter: refit the `canvas` field so that both the vertical lines run vertical AND the designed
  pitches read true in the drawn frame (P3 0.4 mm along y, the flash's 0.8 mm along x); the outline on the BOARD edge
  (laminate) of both faces, never a mask edge (the user's 1a: outermost intact level); H1's hole at the plated wall
  (~59); H2 at the faces' mean.
