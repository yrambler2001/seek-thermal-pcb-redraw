# S206_full step 9: the fab sets' tracks / vias / pads / mask (variant drafter v9sft, 2026-12-03)

Drafter v9sft (Opus), brief `S_v9_common.md`, work list = the survey `sensors_common/reviews/g5_method_survey_g5m206.md`
(S206_full sections 4-5) and the user's G5 answers (1.0 mm, 3a bond lands kept). Units mil, board frame (y down).
The pour drafter v9sfz worked on the same board at the same time (`<fab>.zones.yaml`).

Files written (new): `S206_full/decisions/variants/jlcpcb.tracks.yaml`, `pcbway.tracks.yaml`, `jlcpcb.mask.yaml`,
`pcbway.mask.yaml` (empty list on purpose: it records the check). Global files edited (Edit tool, one entry per
Edit): see "Global files" below. Helpers `work/sensors/g5v/v9sft/` (`check.py`, `maskthin.py`, logs, `check_*.txt`).
Crops `work/S206_full/views/v9sft/`.

## What changed

| Item | Fab | Before (probe, 4 mil) | Change | After (measured on the build's readback) |
|---|---|---|---|---|
| TF008 (CAM_DATA0) / TF009 (CAM_FRAME), F.Cu fan at (250.4, 333.6) | both | 3.85 (faithful 5.09) | TF008's y 329.65 run 0.23 up to 329.42 (corner slid along its NE leg x+y 581.5); TF009's y 337.5 step 0.05 up to 337.45 | 4.03 (V025's teardrop, back in the fab sets: 4.02) |
| TF009 / TF010 (ARESET_N), the parallel NE legs at (258.3, 340.3) | both | 3.92 | each leg half: TF009 x+y 593.0 -> 592.92, TF010 604.2 -> 604.28 (tails stay on U3.8 / U3.7's centre lines) | 4.03 |
| TF010 / TF011 (U3_4) at (257.2, 349.5) | both | 3.97 | TF010's y 345.55 step 0.07 up to 345.48 (TF011's tail is fixed on U3.4's centre line) | 4.04 (TF010 / TF011's NE legs 4.03, unchanged) |
| V023's ring - P3.14 (MISO) joint at (572.4, 326.2), P3.14's only join | both | 3.43 (connection width) | TB028 goes on from V023's centre E along y 326.2 to x 575.0 inside P3.14 (D's rule: the only joint widened to 4) | 4.00 (the track's width); outside ring + land 0.14 mil^2 (two specks) |
| TK007 (CAM_VCC2, supposed In2) between the GND vias V020 / V028 | JLCPCB | 7.66 / 7.59 from their holes (< 0.2 mm = 7.874) | no 45-degree line fits between the two holes at 4 mil (25.24 across, 25.75 needed): the diagonal split at the column, NE half 0.25 SE (x+y 498.55), SW half 0.32 NW (x+y 497.75), joined by a 0.8 W jog on y 323.6 midway between the vias | 7.905 / 7.905; V016's In2 pad 5.85 (as before) |
| R2.5's B.Mask opening (no net) to TB008 (CAM_VCC16) | JLCPCB | 2.475 (land 5.075) | R2.5's own expansion 2.6 -> 1.53 (part entry `{ref: R2, pads: [5]}`; R3 shares the land type) | 3.545 (>= 3.5433) |

Track paths: 4 entries in `pcbway.tracks.yaml` (TF008, TF009, TF010, TB028), the same 4 + TK007 in
`jlcpcb.tracks.yaml`; 1 mask entry in `jlcpcb.mask.yaml`. Every moved run stays within the photo's own scatter except
TF008's run (0.23 above the photo's 329.57-329.9: the chain TF008 run / TF009 step / TF010 step has to sit 8.03 apart
from TF011's fixed tail, and TF009's step cannot move down). Nothing on the photo moves visibly at 1x (crop c1).

## Left as drawn, and why
- **The bond lands** (U3, 3.84 x 12.84): the user's G5 3a (kept where they meet the fabs' minimum).
- **PCBWay TK007**: 7.59 / 7.66 >= PCBWay's 7 mil hole to inner copper: the faithful path stays in that set.
- **Mask webs / stubs (12a)**: nothing below 4 in either set on either face (`maskthin.py`: mask = outline minus every
  opening, opened by 2.0 and by 2.2: 0 thin pieces in the faithful, JLCPCB and PCBWay builds). The survey's "B smallest
  4.18 between R2's openings" is not reproduced: the readback openings of R2's lands are 5.61-5.79 apart (it came from
  a different measure in the survey's `minima.py`); either way >= 4. No 5a sliver on S206_full.
- **Other land openings (13a)**: next P3.16 3.667 (V031), P3.20 3.932 (V037): >= 3.5433.
- **The survey's R2.5 figure "3.10 before the track grew"** does not hold: TB008 is 8.66 wide in every set; the
  opening is 2.475 in the faithful build too (only the 13a rule makes it an item).
- **Teardrops**: the probe's dropped V025 F.Cu teardrop (q4a item) comes back with the TF008 nudge (+89.6 mil^2,
  4.02 from TF009): nothing dropped any more. KiCad adds two teardrop pieces along TB028's extension (V023's east side,
  P3.14's end: 108 mil^2, all but 0.94 inside the ring and the land: the neck's two corners filleted, as the photo's
  smooth neck; crop c3). Teardrop pieces 121 in both builds (faithful 119, probe 118).

## Builds and checks (final: `--work v9sftj` / `v9sftp`, `--no-photos --drc`, the pour drafter's part file present)
- Readback 0 differences in both, no PROBLEM line; notes list the replaced paths (JLCPCB 5, PCBWay 4).
- **DRC 11 / 0 unconnected in both** (probe: JLCPCB 23, PCBWay 21): every item of my kinds gone (the 9 clearance
  items of the 3 fan pairs, JLCPCB's 2 hole_clearance items at TK007, the V023 - P3.14 connection width). Left: 11
  connection_width warnings, all zone necks (ZF01 3, ZJ01 5 (3 with V002 / V005), ZB01 3): **the pour drafter's**.
  EXF01-04 still excluded (V023 stays a B.Cu-only via).
- `check.py`: no gap < 4.02 between non-zone copper of different nets on any layer (the fan's smallest 4.021 / 4.026 /
  4.030); TK007 7.905 from both holes (JLCPCB); the joint 4.000 across x 572.3-572.36.
- `trackcheck.py` (both builds, all layers): B.Cu 23 groups joined, 0 open, 0 extra; F.Cu as the probe (1 open: V002
  cut from the F pour by a neck at the 4-mil zone minimum, the pour drafter's; the EXTRA JOIN F1 / F5 is the faithful
  build's own, the reading's split); In1 / In2 have no reading.
- **Fill**: PCBWay (no zone part file yet) against the probe g5sfp: 0.0 mil^2 lost / gained on every layer: my entries
  change no pour. JLCPCB's differences against g5sfj (F +357, In1 +2,375, B +594 mil^2 at the last build) are the pour
  drafter's part file; nothing is lost. The pour drafter's B.Cu rule for 4-mil tracks (`jlc_pour_w4_B`) also reaches
  TB028's extension inside P3.14, but costs no fill there (B.Cu lost 0.0).

## Global files (S206_full/decisions/variants/jlcpcb.yaml / pcbway.yaml): the changes
Values unchanged; the notes updated for the user's G5 2b (1.0 mm):
1. `jlcpcb.yaml` `via_drill` note: thickness : hole 6.6 (S) / 5.0 (L) at 1.0 mm (was "1.6 / 0.152 = 10.5"); JLCPCB's
   0.1 / 0.2 mm via would be allowed at 1.0 mm with ENIG / OSP only, not needed (HASL is among the four finishes).
2. `jlcpcb.yaml` header comment: "thickness provisional 1.6 mm: G5 decides" -> "thickness 1.0 mm: the user's G5 2b".
3. `pcbway.yaml` `via_drill` note: every via in PCBWay's normal class at 1.0 mm (6.6 / 5.0 <= 8), C's 8a not needed
   here (the 1.6-mm high-class finding kept as history).
4. `pcbway.yaml` `rules.min_annular` note: the ring class does not depend on the thickness: the via holes are normal,
   the S vias' rings (4.55) stay in the medium class (C's 9a), value 4 unchanged.
5. `pcbway.yaml` header comment: the via holes normal at 1.0 mm, the rings medium (C's 9a, B's q5a); the thickness line.
6. `pcbway.yaml` top `note`: the same wording ("via holes / rings ... medium, C's 8a / 9a" -> holes normal at 1.0 mm,
   rings medium, C's 9a and B's q5a).
`min_hole` (both) does not speak of a thickness class: unchanged. **For the orchestrator**: the two `via_drill`
entries set no via on this board at any thickness (0.15 mm < every drill); they can be removed or kept as a record.

## Crops (`work/S206_full/views/v9sft/`; photo | JLCPCB build, crosses on the spots)
- `c1_fan_FCu_jlcpcb.png`: F.Cu fan, the three nudged spots (the PCBWay set is the same).
- `c2_TK007_In2_jlcpcb.png`: In2 over the raw X-ray, TK007 between V020 / V028 (the jog at the cross; invisible at 1x).
- `c3_V023_P3.14_BCu.png`: B.Cu, V023's ring and P3.14 with TB028's extension (cross on the joint).
- `c4_R2.5_BMask_jlcpcb.png`: B.Mask, R2.5's shrunk opening beside TB008 (JLCPCB only).
