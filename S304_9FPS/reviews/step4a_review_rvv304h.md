# Step 4a via review rvv304h, S304_half (2026-12-02)

Brief: the orchestrator's `S_rv4_common.md` + `S_rv4_rvv304h.md` (scratchpad). Review as given by the agent (saved by
the orchestrator). Build `--work v4a`; scripts and PNGs `work\S304_half\views\rvv304h\`.

All 68 drawn vias are real; none missing, none twice; all within 0.5 of the photo except V052 (0.65 on F). One type, dia
15.80 / drill 6.10. No change suggested except possibly V052.

| Severity | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|
| doubtful | V052 (685.22, 433.31), thermal via in the cream pour on F | F ring from two diagonal profiles (`cut F.Cu --angle 45/135 --len 14`): (-0.30, -0.57), 0.65 off; F hole (`circle`) (+0.07, -0.42); B ring (`circle`) (0.00, +0.11); B diagonals (+0.19, -0.13) | as given | keep (noise; the faces disagree ~0.5); if F decides, y -0.5 to 432.8 |
| ok (note) | V023 (42.98, 286.99), thermal | F rim (8 profiles) (+0.12, +0.43); F hole (0.00, +0.01); B `circle` and diagonals ~1.0 lower (+0.05, +1.05): B's lower-right pocket sits further out | as given | keep (F ring decides) |
| ok | B fits > 0.5 off: V008 1.76, V023 1.05, V001 0.81, V045 0.69, V002 0.61, V062 0.54, V041 0.50 | V008's ring merges with X1.3's copper under the potting; V001 / V002 thermal spokes; V045 / V062 / V041 necks or pour pockets. F rims 0.08-0.23 (V023 0.44). At 16x on B centred (`sheet_B_q.png`) | as given | none |
| ok | F `circle` fits > 0.5 off on 19 vias (V037 3.76, V050 1.62, V043 1.60, ...) | landed on the neck or the inner annulus (the hole edge through the mask); the outer rim's profiles give at most 0.44 for all | as given | none |
| ok | specks near U2 / R5 / C8 on B, ~(653.6, 85), (620, 68) | ~2 mil, red or dark, no ring, no barrel: debris. V003-V007 measure 0.01-0.13 on F, 0.33-0.42 on B | not drawn | none |
| ok | X1: the hand-made wire loop over X1.4 (325, 150) | bare laminate inside the loop on B; elongated core on the X-ray (~322-330, 140-165), not round; plain pour on F: no via. V008 / V009 / V001 have barrels and are drawn | not drawn | none |
| ok | under the die | B shows only traces and L2's lands; the X-ray four dark bars ~6 x 15 at ~(395, 290), (370, 320), (425, 320), (395, 345), elongated, in a cross, no B ring: not vias | none | none |
| doubtful (type) | the drill, all 68 | F hole 6.0-6.5 in the cream areas (V001, V002, V012, V052, V067, V068; `circle` radius 3.02-3.23), 6.8-7.2 in the blue areas (mask-edge blur); B 3.9-6.6 (sanding smear); X-ray blobs include the pads | 6.10 | keep 6.10 (inside the spread) |
| ok (note) | the sensor side, ~half the vias | two hole looks on F: open dark, or filled with a small bright centre; B rings and barrels the same | - | mask / plugging for step 7 |

**Position statistics** (|ring centre - drawn|, mil)
- F.Cu, all 68: 62 by the outer bright rim (8 profiles per via, `measure.py cut F.Cu --angle 0..157.5 --len 12 --at`,
  least-squares centre): median 0.09, max 0.44 (V023); 6 cream-area thermal vias by 45 / 135 profiles: V001 0.08, V002
  0.23, V012 0.35, V052 0.65, V067 0.10, V068 0.45. Overall median ~0.10, max 0.65; one over 0.5 (V052).
- B.Cu: `circle B.Cu --rmax 12 --at` on 60 rings (8 locked on a neck or pour: V003, V009, V010, V014, V031, V043, V046,
  V054): median 0.29, max 1.76; seven over 0.5, all explained above. B drills ~(-0.6, -0.6) from the rings = the faces'
  artwork offset: the drills agree with F.

**Type**: one type (dia 15.80, drill 6.10); B ring 15.7 (median of 47 clean fits, 15.1-16.4). Thermal vias on F:
V001, V002, V003, V005, V012, V023, V033, V046, V052, V057, V067, V068; on B (spokes / pockets): V002, V003, V005, V012,
V023, V033, V046, V052, V054, V057, V062, V068. Positions from whichever face shows the ring best: ok except V052.

**Completeness: complete.** Nine 250 x 220 tiles at zoom 4 on F.Cu and B.Cu, with and without overlay, plus 16x via
sheets. Every via has a ring on both faces: no blind / buried candidates; pours, lands, the potting and the die area
hide no further vias. X-ray: all 68 barrels on drawn vias, 0.1-2.7 off (X-ray warp, mean 0.7, max 2.1; the largest on
thermal vias where the blob includes the spokes); TH1 / TH2 / H1 / H2 the rest; none left over. Numbers: 70 dots = 68
vias + TH1 (14) + TH2 (15); none on a land without a via; the "16" dot sits ~12 left of V042 with no other via under
it: V042's. P3's right-hand vias (V012, V022, V025, V029, V031, V036, V052) have necks to the lands on B; all 0.01-0.36
except V052 (F 0.65).

PNGs (`work\S304_half\views\rvv304h\`): `ov_{F.Cu,B.Cu,XRay,B.Numbers}.png`, `ov_XRay_fcu.png`, `sheet_F_all.png`,
`sheet_F_q.png`, `sheet_B_q.png`, `tile_0_125_110.png` .. `tile_8_600_534.png`, `spots1.png` (U2 area on B and X-ray,
X1's X-ray, under the die), `spots2.png` (left-side X-ray, the numbers dots on the P3 cluster); scripts `rings2.py`,
`rim.py`, `stats.py`, `sheet.py`, `tiles.py`, `combo.py`, data `edges_*.json`, `rim_F.Cu.json`.

## The orchestrator (2026-12-02)
- V052: kept (0.65 on F against 0.1 on B: the faces disagree; noise, not visible at 1x).
- The drill: with the pooled sizes after all five reviews (6.10 inside the spread).
