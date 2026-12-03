# Board S206_half step 9: tracks / vias / pads / mask variant drafter v9sht (2026-12-03)

Opus. Part files (new, LF like this board's probe files): `S206_half/decisions/variants/jlcpcb.tracks.yaml` (6
`track_paths`, 19 `pads`, 1 `drop_rules`), `pcbway.tracks.yaml` (3 `track_paths`, 19 `pads`, 1 `drop_rules`),
`jlcpcb.mask.yaml` (7 `mask`), `pcbway.mask.yaml` (1 `mask`). The faithful set is untouched. Helpers in
`work/sensors/g5v/v9sht/` (`gen.py` writes the four files from `meas.json`; `check.py` / `spots.py` measure a build's
readback with shapely; `crops.sh`). Units mil, board frame.

## Both fabs

**U5's bond lands (the user's G5 answer 3a).** 18 `pads` entries on the land type `SENSOR_18P_P0.233_S206H`: every
land 3.46 -> 4.0 wide (0.088 -> 0.1016 mm), centred (`at` unchanged, 0.27 per side), lengths kept (12.47; lands 13 / 15
30.345 / 29.545). Land-to-land gap 5.71 -> 5.17 on all 17 gaps; nearest other-net copper 5.17, except land 12 to the GND
run TF003 4.77 (was 5.04: TF003's run lies 0.41 off land 13's centre, as drawn in the faithful set). The stitches and
the die model do not move. The fan tracks (4 wide since `min_track`) end on the land centres as before and now run into
lands of their own width (before they stood 0.27 past each side). The land type has no teardrops; the lands lie in
the sensor-side window (U5 mask 0), so their openings follow them with no web.

**The three F.Cu fan pairs (1a, nudged to 4.03 as C / D).** Measured on the probe: TF008 | TF009 3.927, TF005 | TF006
3.935, TF006 | TF007 3.951 on their diagonals, plus a fourth spot of the same pair the survey did not list: TF006's run
end (241.43, 321.12) over TF007's short run y 329.1, 3.98.
- TF005 (CAM_PCLK): NE diagonal x+y 551.33 -> 551.19 (0.10 perpendicular, away from TF006): 3.935 -> 4.034.
- TF007 (CAM_DATA0): NE diagonal x+y 573.80 -> 573.91 (0.08): 3.951 -> 4.031; its short run y 329.1 -> 329.15 (0.05
  down, toward the photo's 329.16): 3.98 -> 4.030; the stub out of V022 keeps its 45-degree line.
- TF008 (CAM_FRAME): first NE leg x+y 591.26 -> 591.11 (0.11): 3.927 -> 4.033; V022 4.83 -> 4.73 from it. TF009 stays
  on V026's centre; TF006 stays (it lies between TF005 and TF007: moving it cannot open both sides).
- Corners slide along the unchanged neighbouring runs. Side effect: KiCad fits the faithful set's two F.Cu via
  teardrops again (V017 on CAM_PCLK, V022 on CAM_DATA0; the probe had dropped them), each 4.03 from TF006: 146
  teardrop pieces as in the faithful set (the probe 144).

**H1's burnt plated ring (the user's S1a 2a, both fabs).** `pads` entry `MH_PTH_59_64` pad 1: d 64.1 -> 78.9 (ring 2.6
-> 10.0: PCBWay's normal plated ring; JLCPCB's 0.15 mm needs 70.7). `drop_rules: ring_H1` in both tracks files (the
faithful H1-only exception; B's q1a), so `jlc_pth_ring` / `pw_pth_ring` check H1 like TH1 / TH2. No copper changes:
the pad is flashed on F.Cu / B.Cu only, and the F / In1 / B fills round H1 equal the probe's (the pours already cover
r 29.45-39.45 solid). **Mask (my call):** `{ref: H1, mask: -5.0}` keeps H1's opening at the faithful d 68.9 on both
faces (78.9 - 10; readback 68.86); without it the board's 2.4 expansion would open d 83.7 round the bigger pad (more
bare GND pour on the component side). The F opening lies inside the sensor-side window anyway; the original's B opening
is hidden by the scorch. The outer 5 mil of the new ring lie under the mask.

## JLCPCB only

**The three supposed In2 tracks (1a with JLCPCB's inner hole-to-copper 0.2 mm = 7.874)**, each to 7.91 (a ~0.035
margin, as B's):
- TK001 (FLAG+): the run up V006's west x 287.0 -> 286.6 (the NE diagonal stays on the X-ray band x+y 415): V006's hole
  7.51 -> 7.91; the run y 110 stays 8.14.
- TK009 (CAM_DATA0): the descent x 257.1 -> 256.74 (both 45-degree legs keep their lines): V032's hole 7.55 -> 7.91;
  V031's In2 pad 6.01 -> 5.65.
- TK010 (CAM_PCLK): the descent x 284.0 -> 284.46 (the run out of V017 and the SE leg keep their lines): V032's hole
  7.45 -> 7.91; V034's In2 pad 7.26 -> 6.80.
- PCBWay keeps them where they are (its 7 is met: 7.45-7.55).

**13a: the 48 land openings < 0.09 mm (3.5433) from the GND pours**, shrunk per land type (one value per type /
part, as small as the limit needs: expansion = floor(expansion - (3.5433 - measured), 0.01)); all 48 now 3.55:

| entry | openings (before) | expansion |
|---|---|---|
| `fp: SMD0402_19x19_P1.0mm` | C1.1, C2.1, C3.2, C4.1-C10.1, C13.1, R5.2, R6.1, R6.2, R7.1 (15, 3.47) | 2.4 -> 2.32 |
| `fp: USON8_4x3_P0.8` (U3) | U3.1-U3.3, U3.5-U3.8 (7, 3.47) | 2.4 -> 2.32 |
| `fp: SC70-5_S` (U4) | U4.1, U4.4, U4.5 (3, 3.47) | 2.4 -> 2.32 |
| `ref: P3` | the 20 signal lands' ends (3.07) | [1.45, 2.8] -> [1.45, 2.32] (across kept: webs 5.60) |
| `ref: TP1` | TP1.1 (2.72) | 3.15 -> 2.32 |
| `fp: MH_PTH_42_61` (TH1 / TH2) | F openings (3.27 from ZF01) | 2.4 -> 2.12 (their B side 3.92 -> 4.20) |

One value per type means the unflagged lands of a type shrink too (0.08 on the 0402 / U3 / U4 GND ends, C11 / R1;
0.48 at the ends of P3.2 / 8 / 12 / 24 / MP): zoom-level. Per-pad entries (as B / C did) would leave them as drawn
if the orchestrator prefers that (15 + 7 + 3 entries instead of 3).

## Global files (Edit tool, one entry per Edit; 4 edits)

- `jlcpcb.yaml`: header comment "thickness provisional 1.6 mm: G5 decides" -> "thickness 1.0 mm: the user's G5 answer
  2b"; `via_drill` note: "(1.6 / 0.201 = 8.0)" -> 1.0 / 0.201 = 5.0, with why 0.15 mm stays the minimum (the 0.1 mm
  hole JLCPCB allows at <= 1.0 mm needs ENIG / OSP, and the sets also go out in HASL).
- `pcbway.yaml`: the same header comment; `via_drill` note: the 0.8-1.6 mm list -> 1.0 / 0.201 = 5.0, normal class.
- **For the orchestrator**: both `via_drill` entries change nothing at any thickness (0 holes set). They are not a 1.6-mm
  entry, so I kept them; they can be removed from the global files. Both global `note`s still say `ring_H1` is "kept
  from the faithful set"; it is now left out by `drop_rules` in my part files (and the "PROBE ONLY" header lines are
  out of date).

## Builds (`--no-photos --drc`, with v9shz's draft `jlcpcb.zones.yaml` present)

| check | JLCPCB `v9shtj` | PCBWay `v9shtp` |
|---|---|---|
| readback | 0 differences, no PROBLEM | 0, no PROBLEM |
| DRC | **0 / 0**, EX01 excluded (probe: 16 = 12 clearance, 3 hole clearance, 1 annular) | **0 / 0**, EX01 excluded (probe: 13) |
| trackcheck F / B | F 13 joined; B as the probe (32 joined; B1 in 4 pieces and the H1 / iso3 extra join, both as the probe) | the same |
| innercheck | 13 joined, 0 open, 0 EXTRA, 0 loose (as the probe) | the same |
| fills vs the probe | F equal; In1 +1,169, B +1,249 mil^2 gained, all along widened tracks (v9shz's draft rules), none at my items; In2 has no zone | the same |
| 13a (check.py) | 0 openings < 3.5433 (48 at 3.55) | (not a PCBWay rule) |
| mask webs < 4.2 | none | none |

## Left, and for the other drafter

- No DRC item is left for the pour drafter v9shz in these builds; B.Cu's GND pour still falls into 4 pieces at the
  4-mil zone minimum (trackcheck; the survey's ZB01 2 -> 5), theirs.
- 13a was measured with v9shz's draft (it changes only pour-to-thin-track clearances so far; P3.8's opening moved 5.52
  -> 5.39, still clear). If their final file eases a pour toward a land, `check.py v9shtj` (section 5) re-measures it in
  one call.
- Zoom-level: TF005's diagonal now 0.13 further from the photo's (x+y 551.37); the bond lands 0.27 per side wider than
  the photo's (3.40-3.46 read).

## Crops `work/S206_half/views/v9sht/` (photo | probe g5shj | v9shtj, a cross on the spot)

`c1_bond_lands.png` (U5's lands, F.Cu), `c2_fan_nudges.png` (the three fan spots, F.Cu), `c3_In2_V032.png` and
`c4_In2_V006.png` (In2 over the raw X-ray), `c5_H1_BCu.png` (H1: pad 78.9, opening 68.9), `c6_P3_BMask.png` and
`c7_C1_BMask.png` (13a openings, B.Mask).
