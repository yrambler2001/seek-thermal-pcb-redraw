# Board C step 4a: research r4v, the via survey -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common step-4a research brief + the r4v task (count,
types, blind / buried, drafting split). Opus, report only; candidate list `work\C\views\r4v\candidates.yaml` (137
lines; its `at` = the F.Cu DRILL centre, the F ring centre is ~`at` + (0.9, 0.0)).

**Result: 137 vias, all through.** No blind or buried via, no via inside a land.

## 1. Counts (`measure.py C holes`, boxes 343 x 236, 8 mil overlap, duplicates removed)

Raw blob counts d 4-14 (columns x 0-343 / 343-686 / 686-1029 / 1029-1372; top row y < 236, bottom row y >= 236):

| layer | total | top row | bottom row |
|---|---|---|---|
| F.Cu | 181 | 2 / 20 / 29 / 35 | 9 / 25 / 38 / 23 |
| In1.Cu | 28 | 0 / 1 / 7 / 5 | 0 / 1 / 7 / 7 |
| In2.Cu | 81 | 0 / 7 / 10 / 19 | 4 / 7 / 21 / 13 |
| In3.Cu | 55 | 1 / 6 / 6 / 11 | 4 / 5 / 15 / 7 |
| In4.Cu | 69 | 0 / 6 / 11 / 10 | 1 / 11 / 18 / 12 |
| B.Cu | 147 | 2 / 17 / 26 / 19 | 7 / 24 / 32 / 20 |
| **vias (F and B paired)** | **137** | 2 / 17 / 26 / 16 | 5 / 23 / 29 / 19 |

- F.Cu and B.Cu reliable: 137 F blobs (d 4.5-10) and 137 B blobs pair one-to-one within 4 mil; no hole on one face
  only; F / B hole centres agree (median (-0.08, 0.00), IQR ±0.2, max 2.1). The other F blobs are not vias: 44 of d
  ~12 are the four gaps of thermal reliefs (~13 from a via); the rest laminate pockets and U3's etched corner marks
  (100.7, 191.6), (100.8, 416.6), (323.2, 410.5), (327.4, 187.2).
- Inner layers unreliable for the blob finder (light-filled holes; it catches relief gaps or whole anti-pads): the via
  found on In4 for 71 %, In1 58 %, In2 29 %, In3 21 %.
- Large holes (`--dmin 14 --dmax 70`): only H1-H5, TH1, TH2. Others are In1 / In4 anti-pads (d 23-28), merged pour
  gaps on In2 / In3 (d 46 at (1200.9, 397.7) = a pour pocket round 4 vias), laminate pockets between lands.

## 2. Cross-match and blind / buried check

- Blob-finder layer patterns: F14B 35, F4B 20, FB 18, F124B 11, F24B 10, F134B 9, F1234B 9, F1B 7, F13B 5, F2B 5, 8 others.
- The 18 "FB only" vias on all six layers by eye (`chk_FB_1..3.png`): every one through (barrel, pad, relief spokes or
  anti-pad on every inner layer; only the light-filled hole missed).
- The 16 inner-only blob spots, among them (417, 229), (525.5, 153.5), (723.9, 238.5), (907.3, 242.6), (1094.4, 224.3),
  (1247, 164), (1026 / 1061, 308), (335.2, 412.6), (1150.3, 368.2) (`chk_inner_1/2.png`): relief gaps or merged
  anti-pads of neighbouring through vias; none has a hole of its own.
- Whole-board In2 / In3 with all 137 vias marked (`tile_In2_all.png`, `tile_In3_all.png`): every via feature on a mark.
- **No blind or buried candidate (high confidence).** Remaining risk: a filled, capped microvia inside a land (no hole
  would show); no dimple or inner capture pad points to one.

## 3. Misses

Both outer layers checked over the whole board with every candidate marked (F: `tile_F_leftend / _mid / _right`; B:
`tile_B_leftend / _left / _U2 / _U2south / _east`): every visible via hole marked. **Estimated misses 0 (at most 1-2
under stains).** No via inside a land (`items.py` pads against the 137 holes: 0 hits). U2 fans out with dog-bones
between the balls; J1, TP1-TP5 and U4's EP have none (the nearest via to the EP, (1308.8, 265.2), is outside it).

## 4. Via types (`measure.py circle`: 17 free vias on F and B, quiet fits on all 137, In4 barrel / anti-pad on 16)

| | hole F | hole B | ring F | ring B | In4 barrel | In4 anti-pad | count |
|---|---|---|---|---|---|---|---|
| small drill | 6.4 (6.0-7.4) | 5.9 (5.3-7.0) | ≈16.2 | ≈16.4 | 8.9 (8.75-9.06, n 8) | 25.3 (25.0-27.0, n 6) | 29 (+~3 of the "?") |
| large drill | 8.4 (7.7-8.9) | 7.8 (7.2-8.8) | ≈16.2 | ≈16.4 | 10.6 (10.3-10.9, n 8) | 27.4 (27.2-27.7, n 5) | 96 (+~6 of the "?") |
| large ring | 8.1-8.6 | 7.3-8.0 | 18.3-18.5 | 18.4-18.6 | ~10.4-10.8 | ~27.4 | 3 |

- Ring outer d (15 standard free vias): F median 16.20 (IQR 16.11-16.28, range 15.95-16.51); B 16.34 (16.26-16.46);
  the 130 quiet fits agree (F 16.20, B 16.40).
- **Two drill sizes, same ring**: the F hole histogram is bimodal (gap at 7.0-7.5); the inner barrels differ the same
  way (8.9 / 10.6); anti-pad ≈ barrel + 16.5 for both -> two drill tools. Small-drill vias sit on the U3 side (x
  40-530: 23 of the 27 vias there) plus a group by U1 / J1: (1134.6, 404.8 / 426.6), (1190.5, 384.0), (1190.7, 412.2),
  (1216.0, 383.9), (1215.9, 411.1), and (882.1, 105.7).
- **Large ring** (power vias?): (1093.1, 210.8), (1093.5, 234.8), (1211.9, 214.0); clean circles on both faces.
- **9 vias "?"**: F and B hole sizes disagree by > 1.5 (one face's blob spoiled); their In4 barrel would settle the
  type. One, (722.8, 231.0), also has F / B hole centres 2.3 apart: look at it.
- Drill against ring centre: on F the drill sits (-0.89, -0.06) from the ring (dx IQR -0.93..-0.64); on B (-1.02,
  +1.31). B ring - F ring = (+0.27, -1.49) (dx -0.22..0.63, dy -1.83..-1.11), as at the mounting holes; the drills
  agree between faces, so the B artwork is offset from F.

Inner layers at sample vias (six-layer crops; sizes from `circle` / `cut`):
- (339.9, 189.4) small: In1 relief 4 spokes, In2 joined to a pour, In3 relief, In4 barrel in an anti-pad.
- (341.6, 392.9) small: relief / joined / joined / anti-pad.
- (357.6, 369.9), (381.5, 370.2) small: barrel in an anti-pad on all four.
- (1009, 346.5): relief on In1, In2, In3; anti-pad on In4.
- (1034.8, 373.1) large: barrel in an anti-pad on all four.
- (1085.3, 375.5) large: In1 anti-pad 27.3, In2 barrel only, In3 pad d 17.0 with a trace, In4 anti-pad 27.7.
- (1243.2, 177.6): In1 relief, In2 pad with traces, In3 pad 16.9, In4 anti-pad.
- (1212.6, 214.4) large ring: In1 anti-pad, In2 / In3 pads with traces, In4 anti-pad.
- (1190.5 / 1190.7, 384 / 412): In1 anti-pad, In4 relief; (1216, 384 / 411): the reverse.
- So In1 / In4 are planes with 4-spoke reliefs or anti-pads; In2 / In3 pours also use reliefs. Joined inner pads d
  ~17 (16.9-18.2, 3 fits); unconnected vias show the barrel only.

## 5. Special places

- **TH1 / TH2** (`chk_TH.png`; cuts at 0 / 90 deg, approximate, resin-filled holes): outer F hole 42.2 / 41.9, ring
  61.5 / 61.5; B hole 41.0 / 40.7, ring 60.6 / 60.5. TH1: In1 / In4 barrel (~43) in an anti-pad ~57; In2 pad ~42 and
  In3 pad ~44, each in an anti-pad ~74 in a pour. TH2: In1 / In4 barrel in an anti-pad ~56-58; **In2 a large pad ~62**
  in an anti-pad ~75; In3 barrel only in an anti-pad ~75. Neither joins a plane or pour; whether a trace leaves TH2's
  In2 pad is for the 4b reading.
- Round via-like features on one face only: FID1-FID6, the TP lands, FID2 (558, 420) are lands without holes; d
  ~15-16 blobs on F at y ~50 and on B round R2 / J1 / U2 are laminate pockets. None is a via.

## 6. Recommended drafting split (full-height strips, every boundary >= 12 mil from any via, `final.py`)

| area | x range | vias | contents |
|---|---|---|---|
| W | 0-545 | 27 | U3 side, left end, near TH1 / TH2; 23 small, 2 large, 2 "?" |
| CW | 545-740 | 37 | U2 west columns (566-724) |
| CE | 740-997 | 35 | U2 east columns (756-882), X1 / J2 / R3 |
| E | 997-1372 | 38 | U6, L3, J1, U1, U4; the 3 large-ring and 7 small-drill vias here |

One fresh reviewer per area, each also checking 15 mil past its boundaries (a via counted twice or missed); W is
light, its reviewer could also take TH1 / TH2.

Still open: the type of the 9 "?" vias; two drill sizes as two via types (the agent's reading) and the 3 large-ring
vias as a third; TH2's In2 pad.

Files (`work\C\views\r4v\`): candidates.yaml; chk_FB_1..3.png, chk_inner_1/2.png, chk_types.png, chk_TH.png,
six_big_1201_398.png, six_23_1000_355.png; tile_F_leftend / _mid / _right.png; tile_B_leftend / _left / _U2 /
_U2south / _east.png; tile_In2_all.png, tile_In3_all.png.

Agent usage: ~248k tokens, 72 tool calls, ~21 min.
