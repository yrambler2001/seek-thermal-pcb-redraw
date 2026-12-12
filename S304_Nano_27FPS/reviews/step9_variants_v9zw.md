# S304_full_27 step 9: west-half tracks / vias / U3's lands / ring flats, variant drafter v9zw (2026-12-03)

Opus. The west half (x < 450: the die fan, U1, L3) of the JLCPCB and PCBWay sets at 4 / 4 mil. Files (new):
`S304_full_27/decisions/variants/jlcpcb.tracks_w.yaml`, `pcbway.tracks_w.yaml`. Global files: notes only (below).
Private builds `v9zwj` (JLCPCB), `v9zwp` (PCBWay), both with every part file present (v9ze's `tracks_e`, v9zz's
`zones` / `mask`, mine). Helpers in `work/sensors/g5v/v9zw/`: `geo.py` (gap / hole / ring check on a readback with
candidate paths), `push.py` (`Solver4`: leg nudges with the corners sliding along the neighbouring legs), `corr.py`
(TF012's corridor), `dent2.py` (TF014's dent), `design.py` (the whole design per fab), `mkyaml.py` (writes the part
files with the measured numbers in each note). Units mil, board frame (x right, y down).

## Result

| Build | Readback | DRC |
|---|---|---|
| `v9zwj` JLCPCB | 0 differences | **0 violations, 0 unconnected**, 3 excluded (EXF01-03, as decided) |
| `v9zwp` PCBWay | 0 differences | **0 violations, 0 unconnected**, 3 excluded (EXF01-03) |

No PROBLEM line. Probe (g5zj / g5zp) for comparison: 175 / 180 items. Nothing is left for the other drafters: their
items were already gone on my baseline builds with their part files (127 / 134 items, all mine).

- `trackcheck.py` F.Cu / B.Cu on both builds: 17 / 42 groups joined, 0 open. The one F.Cu "extra join" (U3.1 / 18 / 20
  with the pour) is the faithful design's own: the same on the faithful probe g5zf.
- Fill vs the faithful probe g5zf (`fillcmp.py`, mil^2; all layers, so v9zz's pours are in it):
  - JLCPCB: B.Cu -200, F.Cu +30, In1 +372, In2 +19. The probe had -366 / -398 / -6,518.
  - PCBWay: B.Cu -1,770, F.Cu -1,050, In1 -1,275, In2 +19. The probe had -2,022 / -1,520 / -8,174.
  - F.Cu teardrops +16.5 (the probe: -217). U3's funnels at lands 14-17 / 21 and V013's teardrop are back.
- Smallest west gaps after the change:
  - tracks / pads / vias >= 4.03, the U3 lands 4.02, track to the pad zones 4.02 (the re-added rules at 4).
  - JLCPCB hole to track >= 7.90.
  - JLCPCB hole to pad zone: KiCad's fill keeps 7.89 (PZx_V005 / PZx_V018 toward V009's / V012's holes; shallow extra
    flats, as the survey said).

## What I changed (both fabs unless marked)

**U3's 23 bond lands** 5.63 -> 5.43 wide (`pads`, B's q1a), centre and length kept: the land gaps 3.82 -> 4.02.
`clear_U3_lands` is dropped (`drop_rules`). The in-land ends of the fan traces:
- TF011 and TF012 are centred in lands 14 / 15 (3.58 -> 4.73 / 4.64 to the next land).
- TF014's end is 0.07 left, TF016's 0.1 left. TF013 is unchanged.

**Track gaps after the widening (C's 1a / D's "nudge all")**: 25 tracks in each set.

*B.Cu die fan, TB006 and TB011-TB021.* Found by the relaxation solver: each leg moved sideways, its corners sliding
along the neighbouring legs, so every leg keeps its direction. Moves 0.02-1.0 (JLCPCB) and 0.02-1.2 (PCBWay); TB021's
diagonal moves 1.38 / 1.69 (V019).
- TB016/TB017 3.82, TB017/TB018 3.85, TB019/TB020 3.88, TB015/TB016 3.94, TB014/TB015 3.97, TB013/TB014 4.00:
  all -> 4.03.
- TB020/TB021 3.57 -> 4.03; U1.8/TB020 3.82 -> 4.03; TB011/TB012 3.89 -> 4.03; TB006/V017 3.98 -> 4.03.
- **TB020 / V013 3.90**: TB020's first leg leaves V008's centre, so it cannot slide. V013's round B ring is
  15.8 -> 15.5 instead (ring 4.75, gap 4.05), D's VL036 / B's VCW005 pattern.

*TB012 between V011 and V012.* No vertical fits there: JLCPCB's two holes and PCBWay's two grown rings are 0.61 /
0.91 too close for any x. So the run gets one short skewed segment square to the two vias' centre line, 13.13 from
both centres. The upper vertical moves left 0.55 (JLCPCB) / 0.70 (PCBWay).

*The L3 bus.* All west vertices only:
- TB033/TB032 3.61 -> 4.03: TB033's legs 1 / 3 / 4, up to 0.35.
- L3.7/TB033 3.89 -> 4.03.
- L3.5/TB031 3.93 -> 4.04: TB031's first leg 0.11.

*F.Cu die fan.* This needed more than parallel nudges; see "New: the F fan's land entry".
- TF009 / TF010 / TF011's verticals: -0.25 / -0.07 / +0.06 (JLCPCB), -0.1 / +0.09 / +0.22 (PCBWay).
  - TF009/TF010 3.85 and TF010/TF011 3.90 -> 4.03.
  - TF011 is limited by V016: the JLCPCB hole on TF009, the PCBWay grown ring.
- TF011's bend into its land: a 22.5-degree chamfer.
- TF012: upper vertical 0.13 left (TF012/TF013 3.90 -> 4.03), then one 22.5-degree run into land 15.
  TF011/TF012 3.50 -> 4.08 (JLCPCB) / 4.15 (PCBWay).
- TF013's bend into land 16: a 2-mil 22.5-degree chamfer; its diagonal is kept. TF013/TF014 3.78 -> 4.03.
- TF014's diagonal dented past V019, at most 0.71 (JLCPCB) / 0.85 (PCBWay). Its lower part is 0.25 further from
  TF013.

**JLCPCB only: hole to copper 0.2 mm (D's "nudge all")**. 8 west pairs:
- TF004/V011 6.15 -> 7.90: the largest move, 1.75. As TB012: a skewed segment through the V011 / V012 gap, the SE jog
  off V011.
- TB017/V016 6.95 -> 7.91: the SE jog and the vertical, about 1.0, with the chain to TB018 / TB019.
- TF014/V019 7.23 -> 7.90 (the dent).
- TF006/V009 7.35 -> 7.91 (0.56). TB012/V011 7.35 and TB012/V012 7.85 -> 7.90 (the skew).
- TB021/V019 7.41 -> 7.91 (1.38). TF007/V016 7.48 -> 7.91 (0.43; its end stays in U3.10).

**JLCPCB only: two flatted via pads shrunk by the shortfall** (D's VL036; the survey's proposal). The track cannot move
there without wrecking the fan's chain:
- V013 F.Cu 14.4 -> 13.8 (ring 3.9): TF012 3.74 -> 4.04.
- V017 F.Cu 14.5 -> 13.9 (ring 3.95): TF014's long horizontal run 3.73 -> 4.03.
- Both above JLCPCB's 1.97. Their pad zones keep 4 to the track through the re-added rules.

**PCBWay only: every ring flat in this half grown to a 4-mil ring** (G5 4a). Pad 14.05 = ring 4.025, on 16 via layers:

| Layer | Vias (ring before) |
|---|---|
| F.Cu | V011 2.00, V009 2.25, V006 2.60, V012 3.05, V016 3.10, V005 3.45, V019 3.50, V018 3.70 |
| B.Cu | V016 2.35, V054 2.95, V055 3.00, V009 3.15, V011 3.25, V019 3.30, V012 3.55, V006 3.80 |

- The pad zones stay. Where a pad-zone rule cut deeper than the new pad, the pad is now the outline (flats <= 0.5
  shallower). The rules needed no change except the seven below 4 (all re-added at 4).
- Neighbour pads made smaller so the grown pads keep 4:
  - V005 B 14.3 -> 14.2 (V011 4.005 -> 4.056);
  - V018 B 14.8 -> 14.45 (V012 3.875 -> 4.05);
  - V013 B 15.8 -> 15.5 (TB020, as JLCPCB).
- Tracks moved for the rings (all at 4.03 after), largest first:
  - TF004 / V011 2.12;
  - TB017 / V016 2.92;
  - TF014 / V019 3.21;
  - TF006 / V009 3.33;
  - TB012 / V011 3.33;
  - TB021 / V019 3.38;
  - TF007 / V016 3.46;
  - TB012 / V012 3.83;
  - TF009 / V016 3.92.
- Largest moves: TF004 1.91, TB021 1.69, TB017 1.18.
- TF014/V017 3.73: TF014's horizontal run moves 0.3 up (V017 F 14.5 kept). It runs on east of x 450, so its east
  vertex slides along V014's stub to (522.92, 230.52). v9ze has no TF014 entry.
- PCBWay's hole rule (7 mil) is met by the same moves (>= 7.9 everywhere in this half).
- V054 / V055 (GND, in the pour) grown with no neighbour to move (L3's corners 4.15+ away).

**Ring-flat rules below 4** (D's answer, re-added per rule). Each one is dropped and re-added at 4 with the same
condition as `jlc_w_<id>` / `pw_w_<id>`:
- RWB02 / RWF02: pad zone to pad zone, board-wide;
- RWB28 (PZB_V017), RWF22 (PZF_V013), RWF26 (PZF_V017), RWF29 (PZF_V019): catch-alls;
- RWF24: PZF_V016 to CAM_DATA2, not a via.
- Checked for last-match-wins: no later rule names these pad zones, and RWF25 (the Via branch) is disjoint from
  RWF24.
- My add_rules load after v9ze's (`tracks_e`) and before v9zz's (`zones`). v9zz's rules name only pours / In1.

## New: the F fan's land entry (no 45-degree layout fits)

Between TF011's bend and TF013's bend TF012 needs 2 x 8.03 = 16.06 of centreline room. The original has 15.84, with
TF012 3.50 from TF011. TF011's bend cannot move further up-left:
- TF009's vertical is held by V016: the JLCPCB hole (7.874) or the PCBWay grown ring.
- TF010 and TF011 follow it at 8.03 each, verticals and 45-degree jogs alike.
- At 4.03 the best 45-degree layout leaves 15.87 (JLCPCB) / 15.83 (PCBWay). With zero margin JLCPCB just fits; PCBWay
  does not.

TF013's bend cannot go down-right either: TF014's lower part would then come within 4 of U3.18's corner. So:
- TF011's bend is cut by a 22.5-degree chamfer, tangent to the 8.03 circle round TF010's bend.
- TF013's bend gets a 2-mil 22.5-degree chamfer.
- TF012 runs one 22.5-degree segment through the gap into land 15's centre.

TF014 is caught between V010 (round, above it) and V019 (below it, 9 mil apart along the run), with TF013 under its
lower part. No straight 45-degree line keeps 4 from all three, so its diagonal gets a shallow dent past V019:
- 0.7-0.85 deep, segments 10-13 degrees off 45;
- found by search, `dent2.py`.

The same kind of shape is used where a vertical cannot pass between two vias (TF004, TB012).
- All of it is a nudge of < 2 mil. At 1x the drawing still follows the photo's traces: crops `c_fan_F_j` / `c_fan_F_p`.
- The new segments are off-45; `draw.py` prints no note for variant paths.

## Overlaps with the other drafters (for the orchestrator)

- **TB031 / TB032 / TB033** (the brief's merge rule): my entries take v9ze's path from its `tracks_e` file and change
  only vertices west of x 450.
  - TB031: the first two vertices. TB032: the first three. TB033: the first five.
  - Every east vertex is as v9ze drew it, checked vertex by vertex.
  - Each note says it supersedes v9ze's entry.
  - v9ze's TB022 / TB025 / TB030 are untouched; my design used them as fixed.
- **TF014** (PCBWay): its long horizontal run crosses x 450. Its east vertex moves 0.3 along V014's stub; no v9ze entry.
- **RWB02 / RWF02**: re-added board-wide at 4 here. v9ze re-adds RE26 / RE40 for the east pad zones only. Same values,
  no conflict.
- v9zz's JLCPCB land openings: my moves take tracks away from U1.8 / L3.5 / L3.7, never toward a land opening. The
  final builds include v9zz's latest `mask` file (21:22): DRC 0.

## Global files (Edit tool, one entry per Edit)

- `jlcpcb.yaml` `via_drill` note: the probe's 1.6-mm thickness table replaced by the chosen 1.0 mm (6.6 : 1; the
  0.1 / 0.2 mm via option not needed). The entry sets 0 holes: a guard only; the orchestrator may drop it.
- `pcbway.yaml`:
  - `via_drill` note: at 1.0 mm the 0.152 mm holes are PCBWay's normal class (6.6 : 1), so C's 8a is not needed. The
    entry sets 0 holes: a guard only.
  - `rules.min_hole` note: "medium / high class by the thickness" -> normal at 1.0 mm.
  - The header comment and the top `note`: "via holes / rings medium (C's 8a / 9a)" -> rings medium (C's 9a), holes
    normal at 1.0 mm.

## Left as is

- U3's funnel teardrops and TF004's V004 teardrop are KiCad's (B's q4a), within a few mil^2. The lost probe teardrops
  are back.
- JLCPCB pad-zone flats cut 0.0-0.5 deeper by KiCad's 0.2-mm hole clearance toward V009's / V012's holes (zoom-level,
  the survey's note).
- PCBWay's grown rings show at the flats as round 14.05 pads instead of the original's trimmed flats (G5 4a).

## Crops (`work/S304_full_27/views/v9zw/`, photo | variant drawing, cross on the spot)

| Crop | Shows |
|---|---|
| `c_fan_F_j.png`, `c_fan_F_p.png` | the F fan TF009-TF016: TF011 / TF013 chamfers, TF012's 22.5-degree run, TF014's dent, the centred ends |
| `c_TF004_F_j.png`, `c_TF004_F_p.png` | TF004's skewed run between V011 and V012 (PCBWay: V011 / V012 grown) |
| `c_TB012_B_j.png`, `c_TB012_B_p.png` | TB012's skewed run between V011 and V012 on B.Cu |
| `c_TB017_B_j.png`, `c_TB017_B_p.png` | TB017 off V016's hole / grown ring, the chain TB016-TB019 |
| `c_TB021_B_p.png` | TB021's diagonal off V019's grown ring, TB020 / TB021 at U1.8 |
| `c_ringV011_F_p.png`, `c_ringV016_B_p.png` | PCBWay's grown rings V011 F (ring 2.0 -> 4.025), V016 B (2.35 -> 4.025) |
| `c_L3_B_j.png` | the L3 bus: TB031 / TB032 / TB033's west legs |
| `c_U1_B_j.png` | TB020 at U1.8 |
