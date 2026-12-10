# Board C step 4a: via drafter ve, area E (x >= 997) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common via drafter brief + area E. Opus.

**38 vias** in `C/decisions/vias/east.yaml` (VE001-VE038): 29 L, 6 S, 3 R. All through, none in a land; no `net` /
`span`; provisional drill / dia as the brief.

**Type statistics, area E** (`measure.py circle`, median (range, n)):

| type | hole F | hole B | ring F | ring B |
|---|---|---|---|---|
| L | 8.27 (7.32-8.78, 29) | 7.72 (7.18-8.21, 29) | 16.20 (15.81-16.40, 15 free) | 16.22 (16.12-16.71, 10) |
| S | 6.67 (6.54-6.89, 6) | 6.22 (5.32-6.80, 6) | 16.26 (16.20-16.43, 5) | 16.24 (16.01-16.47, 6) |
| R | 8.33 (8.12-8.65, 3) | 7.39 (7.31-8.10, 3) | 18.42 (18.32-18.47, 3) | 18.63 (18.46-18.74, 3) |

- No S via free all round on F.Cu (S ring F from free arcs only); n >= 8 not reachable for S / R (6 / 3 in the area).
- L holes read smaller on F in the lower half (y > 250: 7.3-8.1) than in the upper (8.2-8.8); B 7.2-8.2 everywhere.
- Inner barrels (outer edge, In4 or In1): L 10.2-11.1 (n 23), R 10.45-10.83, S 8.74-9.22.

**Offsets:** F ring - F drill (18 free vias) median (+0.90, +0.26), locally varying (dx 0.29..1.25, dy -0.35..+0.93;
the row at y ~307 dy +0.65..+0.93; VE005 (+1.5, +1.1)). B ring - F ring (9 vias free on both: VE001, 003, 004, 015,
016, 017, 022, 028, 031) median (-0.02, -1.48), dx -0.54..+0.49, dy -1.83..-1.19 (y as r4v; x ~0.3 below r4v's
+0.27).

**Positions:**
- Free rings (17): `measure.py circle F.Cu --rmax 14` all round.
- Rings touching traces / pour and thermal-relief vias (20): the same circle fit with rays only where the ring edge is
  free (`work\C\views\ve\ringfit.py`, importing measure.py's own profile / threshold / robust-fit functions; each note
  names its angle windows). In relief gaps the ring reads d 16.5-16.8 (the gap's inner edge); centres cross-checked
  against the relief-gap centroids (`measure.py holes`): VE006, 010, 011, 014 within 0.15, VE005 (two gaps) 0.13.
  Exception VE019 (1309.2, 265.3): smaller, wider-spaced gaps put x 0.6 right; the ring fit kept.
- From B.Cu: only **VE036 (1216.6, 411.4)** (small via, F ring merged into U1's copper column): B ring (1216.72,
  410.05) + local F-B offset (-0.17, +1.37), the mean over (1216.4, 384.3), (1191.3, 384.3), (1191.3, 412.2), (1196.4,
  281.3), (1240.8, 351.2) (the first three only partly free on F, side-arc fits). Check: F drill + local drill-to-ring
  offset gives (1216.49, 411.38).
- From the drill alone: none. U1's vias VE032 / VE033 / VE035: F side-arc fits agree with B + offset within 0.16 in y,
  0.2-0.3 in x.

**"?" vias:** VE026 (1120.1, 307.6) -> L (holes F 7.90 / B 7.34 by circle; the survey's B 5.27 a spoiled reading; In1
barrel 11.1, the large via beside it 10.86). VE038 (1135.4, 427.4) -> S (F 6.89 / B 5.32; In4 barrel 8.74). VE021
(1120.2, 281.5) -> L (F hole small 7.32; B 8.14, In4 barrel 10.82). Small-via count: six in E; r4v's seventh (882.1,
105.7) is in CE (the task message said seven).

**Added / rejected:** none added (whole strip scanned on F.Cu and B.Cu, 6 tiles each; every candidate has its hole on
both faces), none rejected. Not vias: the hole-less round land at ~(1210, 80) on both faces (fiducial-like), relief
gaps, small pits beside the mounting-hole ring on B.Cu at ~(1265, 395). **Pour pocket (1200.9, 397.7):** In2 / In3 show
exactly four vias in it (VE032, VE033, VE035, VE036); VE032 / VE035 isolated in the gap, VE033 / VE036 join the pour
by relief spokes.

**Doubtful:** VE036 (from B, ±0.3); VE005 (1040.2, 106.1) drill (-1.5, -1.1) from the ring (ring fit and gap
centroids agree: position trusted); VE019 (1309.2, 265.3) / VE020 (1336.8, 265.2) merged reliefs with only N / S
spokes (VE020 ring d 15.87 on two side arcs); VE013 (1267.6, 177.4) / VE012 (1244.2, 177.6) merged reliefs, F windows
only (B unusable); VE028 (1240.8, 351.2) F ring small 15.81 vs B 16.71 (beside a trace); VE030 (1035.3, 373.6) a
light speck inside the F hole.

PNGs (`work\C\views\ve\`): chk_r1..chk_r6.png (F / B side by side, every via marked), t_FCu_*.png / t_BCu_*.png (scan
tiles), zF_a / zF_b / zF_c.png, zB_a.png, zIn_24_38.png, zIn1_24_38.png (inner barrels of the "?" vias),
pocket_In2_In3.png. Scripts circ.py, ringfit.py, mont.py, tiles.py, check.py, stats.py, gen.py + JSON there.

Agent usage: ~245k tokens, 75 tool calls, ~13 min.
