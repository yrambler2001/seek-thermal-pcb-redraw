# The fab variants after the v3 reshape: drafter v10 (2026-11-26)

Drafter v10 (A and D, jlcpcb and pcbway; only the four variant files). Saved by the orchestrator; the orchestrator's
decisions are at the end. Mil; gaps by exact geometry (shapely, round pads as true circles) on the final builds.

## Final DRC (drafter)

| Variant | Violations | Unconnected | Excluded | Readback |
|---|---|---|---|---|
| D jlcpcb | 0 | 0 | 12 (EXD01-12) | 0 |
| D pcbway | 0 | 0 | 12 | 0 |
| A jlcpcb | 0 | 0 | 2 | 0 |
| A pcbway | 0 | 0 | 2 | 0 |

Every new / changed entry's note starts "V3 RESHAPE (2026-11-26, v10):"; changed entries keep v9's note after
"Before (v9):".

## Board D, both files (same copper)

Nudges (`track_paths`, 45 deg kept, corners slid along their legs):
- TBW015: seg 4 0.093 further from C23.1 (3.937 -> 4.030); seg 5 0.30 right (x 78.796 -> 79.096, the end inside U4.2):
  this also fixes TBW038's dangling end (the loose end is the top one at (65.9, 611.7)): TBW015 had come 0.22 nearer
  the GND tip bulb there and the 4-mil zone minimum dropped the bulb; 0.15 right brings it back (0.10 does not), 0.30
  for margin; the bulb is back (40.5 mil^2).
- TFN002: seg 2 down 0.093: 3.937 -> 4.030 to TFN001.
- TBW002 (new; VSSA 7.4): seg 2 0.067 away from TBN009: 3.963 / 3.994 / 3.995 -> 4.030.
- TFM008 (new): seg 2 left 0.116: U2.G1 3.914 -> 4.030 (KiCad 3.955: it measures the ball's 32-sided polygon).
- TFM007: the diagonal 0.153: 3.877 -> 4.030 to TFM006 (the pair's verticals 4.016 as in v9).
- TBM001 + TBM010 (new): the corridor U5.8 - TBM001 - TBM010 was 0.093 short: TBM001 seg 17 down 0.088 (U5.8 3.942 ->
  4.030), TBM010 seg 6 down 0.093 (4.03 to TBM001).
- TFN004: seg 3 0.122: U2.J1 3.908 -> 4.031.
- TGI3005 (new): both ends 1.5 further into the In3 pour: joints 3.90 / 3.92 -> 4.00 / 4.01.

P1 end pads: P1 moved rigidly by (-0.202, -0.382) while the outline stayed: v9's trim re-run for S1 / S4: JLCPCB edge
7.702 -> 7.895 (~6 mil^2 more off, ~0.2 back); PCBWay 9.579 -> 9.864 (9.5 mil^2 more off); S2 / S3 unchanged (8.19 /
10.08).

Eased: `jlc_/pw_neck_hole_TDI_In3` (TDI holes to ZI301 on In3) 9.85 -> 9.4 (>= 7.874 / 8): the VL027-VL029 neck that
alone joins a 3,885 mil^2 piece 3.66 -> 4.11.

## D pcbway only (0.25 mm edge)
The v3 move put VL022 and the edge tracks ~0.74 nearer the kept right edge; with the tracks back at x 626.627 (edge
9.873) the room between VL022's hole and the edge (8 + 4 + 9.843) was 0.70 short: VL022 0.739 left (x 614.339 ->
613.6), its In3 pad d 16.4 -> 14.9 (T3004 4.044; annular ring 4.5, PCBWay minimum 3); hole to TGI2009 / TBM003 8.074;
B.Cu ring to TBM003 4.052. Edge tracks TGI2009, TGB016, TBM003 (updated), TGF007 (new) at x 626.627: 9.12-9.25 ->
9.873. TBM004 / T3003 (new) re-angled to follow the via (45 / 90 kept).

## Loop necks kept as exceptions (drafter: needs the user's decision)

| Neck | Rule | Why |
|---|---|---|
| D In1 GND 2.87 at (29.1, 107.0) | `necks_In1_GND` 3.35 -> 2.8 (both) | JP003's relief corner vs ZP01's corner pull-back (kept with the outline) |
| D In4 +2V8 3.11 JLCPCB / 3.47 PCBWay at (545.8, 305) | new `necks_In4_2V8` 3.05 / 3.4 | JP055's relief tip vs the ZP03 split edge |
| D In4 VDD 3.31 PCBWay at (75.5, 477.7) | `pw_necks_In4_VDD` 3.7 -> 3.25 | v9's documented loop (same copper in JLCPCB, not flagged there) |
| A F.Cu GND 3.78 at (516.7, 617.5) | new `necks_F_GND` 3.75 (both A files) | between VL043's / VL051's pour clearances; easing the J3_8 vias on F.Cu to 7.15 would give 4.13 instead |

No clearance bounds them (a relief / a zone outline / documented loops); widening needs a base change or a bulge in an
outline (v9b declined those). The exceptions are per layer and net (KiCad). 2.8 on In1 is below the fabs' minimum width.

## For the orchestrator (drafter)
- Three pad zones left behind their vias by the reshape's 22-mil tie band: PZB_VL022 / PZ3_VL022 0.795 from VL022,
  PZ3_VU029 0.968 from VU029 (faithful too).
- Two F.Cu GND loops under v9's 3.25 exception not in its note: 3.63 at (97.3, 488.7), 3.75 at TGF010's west end
  (32.8, 618.5).
- Neck finder: KiCad checks necks only from polygon corners; v9's `necks2.py` missed some; `kneck.py` reproduces
  KiCad's six numbers exactly (scratchpad `v10/`).

## Orchestrator's decisions (2026-11-26)
- Nudges, P1 trims, the TDI hole easing and PCBWay's edge work adopted (DRC 0 / 0, every gap >= 4.03 / edge 9.873).
- The pad-zone finding was a reshape bug (a full circle near the edge is a pad zone, not a pull-back): fixed in the
  base (PZB_VL022, PZ3_VL022, PZ3_VU029 centred on their vias), in PCBWay the two VL022 pad zones follow the moved via
  (variant `zones`); `reshape.py` no longer ties full circles.
- The loop-neck exceptions: put to the user (2.8 on In1 is below the fabs' minimum width).

## The user's decisions and v10's second round (2026-11-26)
- Edge pours (asked with crops): "keep uniform" -- the pour / plane edges along the board edge stay with the kept
  outline (A's top photo copper ~1.7-2.7 mil nearer the edge than the drawn 17.08 / 20.40, D's top ~1.5 further in).
- Loop necks: "widen 2 keep 2" (variants only), done by v10:
  - D In1 GND: the two vertices of ZP01's chamfer corner near VU010 moved by the reshape's own (untied) move,
    (-0.48, +1.44) / (-0.47, +1.43), as a variant `zones` entry (moving only the neck vertex bent the chamfer into a
    new 2.25 neck). The reshape had moved JP003's relief away from the chamfer, so the 2.87 was a thin bridge that
    only formed after it; now the fill leaves gaps at the relief corners again, narrowest 3.42 / 3.46 (KiCad);
    `necks_In1_GND` back to v9's 3.35.
  - A F.Cu GND: new `jlc_/pw_neck_J3_8_via_F` (J3_8 vias to ZF01 on F.Cu 7.5 -> 7.15, hole 12.25 from the pour):
    neck 3.78 -> 4.13; v10's `necks_F_GND` removed.
  - Kept as documented loop exceptions: D In4 +2V8 3.05 (both), In4 VDD 3.25 (both: JLCPCB 3.7 -> 3.25 too, KiCad
    now reads the same loop 3.31 in the JLCPCB build; the copper is the same).
  - All four variant builds DRC 0 / 0. Crops: `work/D/views/v10/neck_*`, `work/A/views/v10/neck_*` (sent to the user).
