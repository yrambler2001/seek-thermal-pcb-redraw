# Board B step 4a: research r4v, the via survey (2026-11-30)

Opus; ~315k tokens, 120 tool calls. The agent's final report, saved by the orchestrator. Scripts, PNGs and the starting
list `candidates.yaml` under `work\B\views\r4v\`; no project file changed.

**138 vias, all through.** No blind or buried via; no via in a U2 ball land, J1 pad or test land; misses ~0.

## 1. Candidate counts (`measure.py B holes LAYER box --dmin 4 --dmax 14`)

Boxes 4 columns x 2 rows (x 0 / 346 / 692 / 1038 / 1384, y 0 / 236 / 472, 12 mil overlap), counted by blob centre.

| layer | x0 y0 | x1 y0 | x2 y0 | x3 y0 | x0 y1 | x1 y1 | x2 y1 | x3 y1 | total |
|---|---|---|---|---|---|---|---|---|---|
| F.Cu | 7 | 29 | 28 | 23 | 14 | 15 | 36 | 23 | 175 |
| In1.Cu | 4 | 17 | 21 | 11 | 7 | 9 | 21 | 12 | 102 |
| In2.Cu | 0 | 7 | 8 | 4 | 1 | 2 | 1 | 5 | 28 |
| In3.Cu | 2 | 2 | 4 | 7 | 5 | 0 | 0 | 1 | 21 |
| In4.Cu | 7 | 14 | 19 | 7 | 8 | 10 | 13 | 10 | 88 |
| B.Cu | 7 | 23 | 25 | 16 | 14 | 15 | 34 | 17 | 151 |
| **real vias** | 6 | 20 | 25 | 16 | 13 | 13 | 28 | 17 | **138** |

- F.Cu / B.Cu reliable (F 137 of 138, B all 138). False blobs (38 F, 13 B) all d ~12.5-13.8 with rms ~9-12 px (a
  filter rms < 6 px and d < 11 separates them): relief gaps between spokes, gaps between lands, two pits on F.Cu at
  (514.9, 207.4) and (1131.1, 358.3).
- In1 / In4 partly reliable (~113 / ~105 found; a via joined to the plane shows only a smeared dot). In2 / In3 not
  usable for counting (28 / 19).
- Larger holes (`--dmin 14 --dmax 70`): only H1-H13 and TH1 / TH2 are real (the rest merged anti-pads, specks in the
  big bores, junk). F.Cu also has three L-shaped copper-free marks around U3 at (130.7, 211.8), (130.4, 383.3),
  (275.6, 383.7): not holes; for steps 6 / 7.

## 2. Cross-match and blind / buried check

- `match.py` (4 mil tolerance): 198 clusters, all looked at on all six layers (`sheet_00.png` .. `sheet_16.png`):
  137 F + B pairs = through vias (barrel visible on In1-In4); (58.2, 330.7) through (F's blob finder missed its
  irregular hole, `s_58_331.png`); 5 inner-only blobs = offset fits of known vias (In4 (726.8, 133.0), In1 (855.4,
  416.5), (1020.6, 303.0), (1085.3, 305.4), (1096.7, 124.6)); 55 not vias (3 F + B pairs at (67.0, 245.3), (454.9,
  96.9), (883.7, 427.7), 35 F-only, 10 B-only, 7 inner-only).
- Capped / blind / buried check (a dark centre ringed by copper, every layer): In1, In4, B.Cu no unmatched peak as
  strong as the weakest 10 % of known vias; F.Cu two (a pit, a gap between traces: `f_diag.png`, `f_row410.png`);
  In2 / In3 top 12 peaks each (`rd_in2.png`, `rd_in3.png`) none a via; 11 unmatched peaks coinciding across two
  layers (`coinc.png`) none a via.

## 3. Misses

By eye with every found via marked: U2's fan-out on B.Cu / In4 / In3 (`t_u2_B.png`, `t_u2_In4.png`, `t_u2_In3.png`,
33 vias), U3's side on F.Cu (`t_u3_F_top.png`, `t_u3_F_bot.png`, 25), the east end on B.Cu (`t_east_B.png`, 36). No
unmarked hole or barrel: **miss estimate ~0**.

## 4. Types and sizes (all 138 measured: `circle --rmax 14` and `cut` at 0 / 45 / 90 / 135 deg)

- **One drill size.** Finished hole F median 7.07 (IQR 6.68-7.58), B 7.08 (6.83-7.31); continuous, not two groups as
  on C; F / B sizes barely correlate (r 0.36). F holes read larger near the bottom edge (y > 360: mean 7.88 vs 6.9-7.1;
  photo / grinding). Inner barrel outer d In1 9.55, In2 9.35, In3 9.39, In4 9.29 (8.8-10.0); hole on the inner layers
  ~5.8. The large-ring vias have the same barrels (9.1-9.8): same drill.
- **Two ring artworks:**

| type | count | ring F | ring B |
|---|---|---|---|
| N (normal) | 127 | median 15.52, IQR 15.22-15.71, n 114 | median 15.47, IQR 15.21-15.71, n 121 |
| L (large) | 11 | median 17.73, IQR 17.54-17.88, range 16.87-18.21, n 10 | median 17.40, range 17.08-17.54 (5 free) |

  Plain circle fits on the free normal rings agree within 0.3 (F 15.65, B 15.35). Large-ring vias: 5 free at (1100.0,
  228.3), (1100.3, 204.8), (1203.6, 390.8), (1218.8, 209.0), (1227.2, 391.7) (`big_F.png`, `big_B.png`); 6 inside the
  B.Cu contact lands J3, J4, J5, J7, J8, J9 (on F.Cu their rings sit in thermal reliefs, 17.4-17.8; J5 16.87, doubtful,
  stain). C's large type ~18.5; here ~17.6.
- **Drill vs ring** (cuts, ~80 each): F ring - drill (+0.90, -0.99); B ring - drill (+0.95, +0.30); B drill - F drill
  (-0.04, -0.21), n 115 (drills aligned). So B's ring artwork reads ~+1.1 in y against F's in the current frame (B - F
  = +0.01, +1.08); C had (+0.27, -1.49).
- **Inner layers** (`eight.png`): In1 / In4 (planes): joined to the plane or a round anti-pad with no pad (barrel only);
  anti-pad d In1 24.41 (IQR 24.26-24.57, n 50), In4 24.24 (24.08-24.53, n 68); joined ~55 on In1, ~42 on In4, most
  solid; four-spoke reliefs on In4 at (637.0, 193.2), (779.2, 195.2), on In1 at (1316.8, 259.0); anti-pad centre -
  drill In1 (-0.29, -0.08), In4 (+2.02, +0.79); close pairs merge into keyhole anti-pads (e.g. (1100, 205) with
  (1100, 228)). In2 / In3: a pad only where a trace joins, d ~19 (cuts 18.7-19.35, n 5), else the bare barrel (~9.4);
  some sit in pours.

| via | In1 | In2 | In3 | In4 |
|---|---|---|---|---|
| a (57.2, 236.2) | joined solid | barrel | barrel | edge of the plane, barrel |
| b (106.7, 236.0) | anti-pad 24.4 | pad 19.3 + trace | barrel | anti-pad 24.5 |
| c (470.9, 134.1) | anti-pad 24.7 | pad 18.7 + trace | barrel | anti-pad 24.3 |
| d (557.9, 133.1) | anti-pad | barrel | pad 18.8 + trace | anti-pad |
| e (605.7, 70.6) | anti-pad | pad 19.1 | pad ~19 | anti-pad |
| f (637.0, 193.2) | anti-pad | barrel | barrel | 4 spokes |
| g (1100.3, 204.8), L | anti-pad 24.4 (keyhole) | barrel | barrel | anti-pad 24.4 (keyhole) |
| h (1316.8, 259.0) | spokes | barrel | pad + trace | anti-pad |

(h: F ring in a relief, B ring in the U4 pour.)

## 5. Special places

- Vias in lands: J3, J4, J5, J7, J8, J9 each hold one large-ring through via, centred in its land within ~1 mil (with
  the B ring offset). None in U2's ball lands, J1's pads, TP1-TP4, TP7-TP9 or U5's lands. U4: the via at (1316.6,
  259.3), hole F 8.4 / B 8.0, ~9 below the drawn exposed pad (bottom y 250.0), in the same B.Cu copper; a second via at
  (1341.6, 260.3) in the same copper.
- TH1 (`th_h45.png`, `hz_inner.png`): no pad on any inner layer; In1 an irregular plane cut-out, In2 / In3 the bore
  only, In4 an anti-pad ~59.
- TH2: In1 / In4 anti-pads ~59.5, In2 bore only, **In3 pad d ~62** (61.8 / 62.2) with a trace leaving up-right; F / B
  ring ~59.8 (C's large pad was on In2).
- H1-H3 (`h123.png`): In1 / In4 anti-pads ~80-82 around a bore ~65, In2 / In3 bore only, joined nowhere.
- H4 / H5: In1 / In4 anti-pads ~58-62, In2 / In3 bore only; F / B ring ~53.9 with a 7-8 gap to the pour: no net.
- Round on one face only: the two F.Cu pits, the fiducials; nothing via-like.

## 6. Recommended drafting split (full-height strips, boundaries in gaps between vias)

| area | x range | vias | notes |
|---|---|---|---|
| W | 0-546 | 33 | J3 / J4 / J5 large-ring vias; (58.2, 330.7) with a poor F hole |
| CW | 546-746 | 33 | U2 west fan-out |
| CE | 746-1003 | 36 | U2 east, J2 / X1 area |
| E | 1003-1384 | 36 | the 5 free large-ring vias, J7 / J8 / J9, U4's two vias, the row of 4 vias between the C10 / C9 / C8 / C6 lands at y ~301.5 |

`candidates.yaml` (138 lines): at (F drill centre), layers, blobs, d_F, d_B, ring_F / ring_B where free, ringF_at (69
lines), type N / L, land, area; ring readings outside 14-18.6 (cut artefacts) and the land-width readings in J5 / J7 /
J9 left out. Main scripts: `run_holes.py`, `match.py`, `sheet.py`, `ringcut_all.py`, `circ_all.py`,
`inner_stats.py`, `ringdet2.py`.
