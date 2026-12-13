# Board S206_half step 9: pour / plane variant drafter v9shz (2026-12-03)

Opus. Files `S206_half/decisions/variants/jlcpcb.zones.yaml` and `pcbway.zones.yaml` (new, mine): in each 7 rules and 3
`zones` entries with notes, the same geometry in both fab sets; the JLCPCB file adds 1 `mask` entry (R6.2, 13a). The
global files `jlcpcb.yaml` / `pcbway.yaml` are not changed. Work list: the G5 survey
`sensors_common/reviews/g5_method_survey_g5m206.md` (S206_half sec. 4-5). Units mil, board frame.

## Builds (`--no-photos --drc`, with the tracks / mask drafter v9sht's part files present)

| Build | Readback | DRC (violations / unconnected / excluded) |
|---|---|---|
| v9shzf faithful (1.0 mm stack-up) | 0 | 0 / 0 / 1 (EX01) |
| v9shzj `--variant jlcpcb` (probe files only, before my files) | 0 | 16 / 0 / 1 (12 clearance, 3 hole_clearance, 1 annular_width: all v9sht's kinds) |
| v9shzj `--variant jlcpcb` (final) | 0, no PROBLEM | **0 / 0 / 1** |
| v9shzp `--variant pcbway` (final) | 0, no PROBLEM | **0 / 0 / 1** |

KiCad reports no connection_width item on this board (probe or final), so no width rule or exclusion is needed.
trackcheck on every layer of both final builds = the faithful build: F.Cu 13 groups joined, B.Cu 33 joined with the
faithful set's one extra join (B1 + iso3: H1 joined on B.Cu, the user's G4 6a), In1 / In2 no reading groups; 0 open,
0 loose. Zone pieces as faithful: ZF01 1, ZF02 1, ZJ01 1, ZB01 2, ZB04 1 (the probe: ZB01 5, ZB04 2).

## Fill against the faithful build (mil^2; the two fabs within 0.1)

| layer | probe lost | final lost | final gained |
|---|---|---|---|
| F.Cu | 0 | 0 | 0.1 |
| In1.Cu | 1,233.9 | 64.9 (91 crumbs) | 0.7 |
| B.Cu | 3,053.8 | 350.6 | 1,598.7 |
| total | 4,287.7 | 415.5 | 1,599.5 |

B.Cu by kind, probe -> final: pieces 3 (514) -> 0; necks 3 (289) -> 1 (68, not restorable, below); fingers 12 (997)
-> 0; pull-backs 11 (241) -> 0; edge 5 (661) -> 2 (22); tapers 13 (202) -> 11 (76); crumbs 245 (148) -> 342 (183).
The gain is the pour coming closer along the eased items (4-mil cells, nearest cause): U3_VCC tracks 693, the bottom side
345, U3_CS_N 258, CAM_DATA1 86, R6.2 70, +2V8 48, the ZB02 chord 32, ZB04 22, arc rounding 45.

## What changed (both fabs)

Every restored neck measured on the final builds (`chord.py`: the narrowest chord through the spot); the photo widths
raw (measure.py cuts, B.Cu reads +0.25 for design).

| item (probe) | pinching neighbours | entry | faithful -> fab sets | photo raw |
|---|---|---|---|---|
| pull-back along the 28 widened B.Cu tracks (~1,240) | the tracks 3.0 -> 4.0 | `*_pour_w4_B` pour 6.0 -> 5.5 for tracks < 4.13 | faithful edge kept | |
| pull-back along In1 TJ001-TJ004 (1,151 incl. the "fingers") | the tracks 3.0 -> 4.0 | `*_plane_w4_In1` 6.0 -> 5.5 | faithful edge kept | (X-ray) |
| B piece west of U4.4 (435.1, 559.5), 463 + 30 | strip y 548: TB048 (U3_VCC) / U4.4's clearance | `*_neck_U3_VCC` tracks 6.0 -> 4.97 | 3.03 -> 4.06 | 2.06-2.08 |
| its dead-end finger (429.8, 575) | U4.5's clearance / TB043 (U3_CS_N) | `*_neck_U3_CS_N` 5.5 -> 5.0 | 3.80 -> 4.30 | 3.41 |
| band y 527, x 230-322 + 45-deg leg (238 + 21) | TB043 (U3_CS_N) / TB023 (CAM_DATA1) | `*_neck_U3_CS_N`, `*_neck_CAM_DATA1` 5.5 -> 5.35 | 3.44 -> 4.09 | 2.97-3.04 |
| bottom band y 628, x 384-436 (160 at 4 mil; 516 in the probe) | TB043 / ZB01's straight bottom side | `*_neck_U3_CS_N` + ZB01 bottom side 629.37 -> 629.87 | 3.09 -> 4.09 | 2.81-3.01 |
| strip y 252 under the potting circle (196) | ZB02's circle / TB022 (CAM_DATA1) | ZB02 cut by a chord at y 249.95 + `*_neck_CAM_DATA1` | 2.82 -> 4.10 | 2.59-2.78 |
| strip y 438 carrying R7.2's N spoke (25 + 30) | R6.2's clearance / R7.2's pocket (joins JB26) | `*_neck_R6_2` 5.85 -> 5.05 | 3.26 -> 4.06 | 3.10-3.45 |
| ZB04's R7.2 - U4.3 link (ZB04 1 -> 2 pieces) | its own outline; the pockets JB26 / JB27 | ZB04 `pts`: 4.12 wide | 2.38 (leg) / 3.6-3.7 (runs) -> 4.12 | 2.13-2.18 (leg) |
| dead-end finger (96, 496), x 86-122 | C6.1's clearance / TB017 (U3_VCC) | `*_neck_U3_VCC` | 3.16 -> 4.19 | 2.70-3.17 |
| dead-end finger x 16, y 343-367 (87.5 incl. a hairline) | ZB01's left side / TB015 (+2V8) | `*_neck_2V8` 6.0 -> 5.08 | 3.17 -> 4.09 | 2.53-2.77 |

Notes on the choices:
- Pads were eased only where a pad is the sole pinching neighbour (R6.2): an eased land brings the GND pour inside
  JLCPCB's 0.09 mm from its opening (13a). For R6.2 the JLCPCB file therefore also shrinks R6.2's opening alone
  (`mask: {ref: R6, pads: [2], mask: 1.45}`; the 0402 type's 2.32 elsewhere): opening to pour 2.75 -> 3.60. My 13a check
  (`open13a.py`, every land opening to other-net copper) finds nothing below 3.54 in the final JLCPCB build. This entry
  is mask, the other drafter's kind: kept with its cause so v9sht's per-type 13a values are not pulled down by R6.2; the
  orchestrator may move it to `jlcpcb.mask.yaml`.
- The lowest eased pour-to-item value is 4.97 (U3_VCC tracks), the rest 5.0-5.5 (B kept >= 5.0; 4.97 is 0.03 below that
  habit, 0.97 above the fabs' 4).
- The bottom band takes 0.5 from the U3_CS_N rule (shared with the band y 527 and the finger at U4.5) and 0.5 from
  ZB01's straight bottom side (as B's ZBE03 outline 0.6 out); copper to the bottom edge 16.8 -> 16.3, the smallest
  copper to edge stays 14.25 (F) / 14.51 (B) (fabs 7.87 / 9.84).
- The left finger: moving ZB01's left side 0.9 out was built and dropped (821 mil^2 of new copper along the side and
  corners against ~50 for the +2V8 rule).
- ZB02 (potting circle): only its bottom 33 mil is cut flat (the pour reaches 1.15 further under the dome's edge there).
- ZB04: the two land pockets' keep-out corners (JB27 (462.81, 475.51), JB26 (467.64, 476.66); joins, not variant
  fields) leave a 45-deg corridor of 2.60 but 4.83 upright. The link keeps the photo's top run out of R7.2 and bottom
  run into U4.3 with their 45-deg legs and the flares, and passes between the corners upright (x 463.16-467.28,
  y 475.8-478.1), clear of both keep-outs, one piece (helper `zb04.py`).
- In1 (supposed): no piece was cut off in either fab (the anti-pads 13.05 / 15.85 exceed JLCPCB's 0.2 / 0.3 mm), so no
  anti-pad is eased; only the pull-back rule.

## Not restored (accepted, or needing a tool feature)

- **B.Cu strip x 625.2, y 78-97 (68 mil^2, faithful 2.62)** between U2.2's pocket (joins JB39; ZB01's hole 13 edge 0.23
  inside it) and R5.1's W pocket (joins JB21): no variant field reaches a join's pocket, and moving hole 13 alone gives
  2.85. A loop: the bar y 97-103 and the V004 - R5.1 diagonal stay joined (ZB01 2 pieces as faithful, 0 unconnected).
  Restorable with a variant `joins` field: JB21's W gap 9.0 -> 7.5 (strip 4.1 from hole 13's edge). Crop c09.
- **C8.2's W spoke ends 0.24 short of its land** (612.1, 38.9; 2 mil^2 lost): the spoke's last ~2 mil lies between
  C8.2's own NW pocket piece (y 36.49, JB22) and V004's pocket ring (JB02, r 18.64), 3.25-4.0 wide, so the 4-mil
  minimum trims its tip; a same-net (GND) slit 0.24 wide remains. C8.2 stays joined by its N / E / S spokes. A
  `joins` field would fix it (e.g. JB02's gap 9.7 -> 8.9, spoke tip 4.06). Crop c10.
- **The survey's "pinches at U2"** ((611.8-624.9, 37.4-64.7), (588.9-596.9, 420.2), (606.9, 95.5)): fill-only necks
  where the pour meets C8.2 / V004 / U2.5 / P3.MP; the land or via copper covers each (`necks.py --union`: the net's
  whole copper has no neck below 4 except the C8.2 slit above). Nothing to change.
- Tapers 11 (76 mil^2: e.g. (627.5, 42.8) 17.8 at C8.2 / V001, the tips at (106.7, 531.8), (87.4, 496.1), (262.7,
  384.6), the 4 tips at (582-622, 161-180)), edge slivers 2 (22: where the potting circle cuts the top band, (402.2,
  18.4) / (324.4, 18.7)), crumbs B 342 (183) / In1 91 (64): 4a / 5a.

## Left for others

- DRC: nothing (0 / 0 in both final builds with v9sht's files).
- Neither of my files has a `via_drill` entry. The global files' `via_drill: 0.15mm` changes no hole on S206_half
  (0 set; every via 0.201 mm, 5.0 : 1 at 1.0 mm): keep or drop in the global file (the orchestrator's call).
- The R6.2 `mask` entry (above): v9sht / the orchestrator to know of it.
- Tool: a variant `joins` field (gap / spoke per join entry) would restore the x 625 strip and C8.2's W spoke tip.

## Crops `work/S206_half/views/v9shz/` (photo + the JLCPCB drawing | fill faithful vs JLCPCB: kept grey, lost red, gained blue; a cross on the spot)

`c01_piece_U4.4_strip`, `c02_band_y527`, `c03_strip_y252_potting`, `c04_band_y628_bottom`, `c05_strip_y438_R6.2`,
`c06_ZB04_link`, `c07_finger_96_496`, `c08_finger_x16_left`, `c09_strip_x625_not_restored`, `c10_C8.2_W_spoke_slit`,
`c11_In1_pullback_TJ` (In1 on the raw X-ray).

Helpers `work/sensors/g5v/v9shz/`: `run.sh` (build + analyses), `zones.py` / `necks.py` (`--union`) / `geom.py` /
`plotdiff.py` (from the survey's g5m206 helpers), `chord.py` (narrowest chord and its pinching neighbours), `near.py`,
`edgedist.py`, `zb04.py`, `open13a.py`, `crops.py`; outputs `z_*.txt`, `nu_*.txt`, `build_*.log`.
