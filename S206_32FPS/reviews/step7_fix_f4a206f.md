# S206_full step 7: fixer f4a206f (2026-12-03; review r4a206f W1, D2, D3 and the C4 / C6 note)

Saved by the orchestrator from the fixer's final message. Private build `f4a206f`: no PROBLEM line, readback 0
differences; DRC the same 231 items (199 solder_mask_bridge, all from the F window GMT01; 14 text_height and 14
text_thickness from the added labels; 4 via_dangling); no new type, no B-side bridge. Not applied (the orchestrator): D1
(the F fab shift stays 0).

## 1. W1, TH1 / TH2 openings: applied
`footprints/MH_PTH_41_61.yaml` `mask: 0 -> 2.9` (openings 66.3 across on both faces). 72-ray radial profiles and circle
fits: rim centre d B 66.80 / 67.71, F 67.44 / 66.99 (3.37 outside the pad edge); the rim's inner side d 65.9-67.1 (2.95
outside). The same method on the 0402s: their drawn 2.6 sits 0.46 inside the rim centre and 0.10 inside the rim's inner
side; that convention on the holes gives 2.91 / 2.85 -> 2.9. On F the openings still sit ~1.6-2.1 left of the pads (D1,
not applied).

## 2. D2, P3 and J1 openings: applied with the new `[x, y]` form
- **P3** `mask: 2.1 -> [1.45, 3.25]` (the land's own x = its 7.25 width = the board's y; its y = the 37.55 length = the
  board's x). Sides 1.45 (median of 28 lands, 1.16-1.70); ends 3.20 on the left row (10 inner + 9 outer ends), 3.28 on
  the right row (8 + 7) -> 3.25. The web between neighbouring openings 5.6 (was 4.3; the photo 5.3 between the rims'
  inner sides).
- **J1** `mask: 2.0 -> [3.0, 1.6]` (the land's x = its 38.4 length, y = its 10.7 width). Sides 1.62 (11 contacts); ends
  2.96 (median of 7 contacts with clean edges at both ends, 2.77-3.01). Web 5.8 (was 5.0). On the part, not 12
  `mask_pads` entries; the tabs keep `mask_pads {13: 2.8, 14: 2.8}` (readings 2.2-3.3 spoiled by merged edges).
- The build draws 40 `mask xy` openings at the intended sizes: P3 44.05 x 10.15, J1 44.4 x 13.9.
- Doubtful, not drawn: J1's photo openings sit off-centre by about -1.15 to -1.73 in x against the fab shift of -0.6 (at
  12x the drawn left ends ~1 short, the right ends ~1 long). At J1.7 the right end reaches ~1.3 over the masked ring of
  V022, on J1.7's own net (FPA_EN): no bridge.

## 3. D3, "REV 3": applied as two texts (as S304_full)
GSB02 "REV3" -> "REV": w 43.02 -> 39.37, at y 336.76 -> 311.94 (drawn ink y 262.95-366.56 vs printed 262.7-366.8). New
GSB05 "3": at (252.18, 399.68), w 32.0 (drawn ink y 385.04-412.82 vs printed 385.1-412.8; w 32.0 is KiCad's narrowest
width for stroke 8.0, so this "3" is the printed length instead of 0.25 shorter at each end: within noise).

## 4. The added designators C4 / C6: applied
C4 y 412.80 -> 407.1, C6 483.55 -> 478.1 (x unchanged), beside C4.1 / C6.1, 6.7 / 5.4 from the neighbouring labels. The
via holes (6 wide) cannot be fully clear of the ink (1.7 between the letters): they now sit in the C's open side; ink
over each hole ~18 -> 6.2 (C4) / 6.6 (C6) mil^2 (C2 already 9.9).

## maskcheck at the changed spots (before = r4a206f, after = f4a206f; mil^2)
| Spot | WHITE | OPEN+ | SILK+ |
|---|---|---|---|
| P3 | 731 -> 701 | 4253 -> 1846 | 72 -> 72 |
| J1 | 524 -> 455 | 3069 -> 1616 | 11 -> 11 |
| REV 3 | 767 -> 627 | 0 -> 0 | 560 -> 289 |
| C4 / C6 | 30 -> 27 | 130 -> 130 | 372 -> 320 |
| TH1 / TH2 | down 19-50 each | new rings 74-420 | 0 |

The new OPEN+ rings at TH1 / TH2 (~3 thick) are the dark bare-laminate band inside each opening, which the B / F colour
rule counts as mask (as along every B opening); on F also the D1 crescent.

Check crops in `work/S206_full/views/f4a206f/`: `B_TH1.png`, `B_TH2.png`, `F_TH1.png`, `F_TH2.png`, `B_P3_top.png`,
`B_P3_bot.png`, `P3_78_after.png`, `B_J1_top.png`, `B_J1_bot.png`, `J1_mid_after.png`, `B_REV3.png`, `B_C4C6.png`,
`mc_F_40_515.png`, `mc_F_80_200.png`, `mc_B_40_515.png`.
