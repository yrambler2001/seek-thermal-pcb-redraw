# Board D step 5, In3.Cu: drafter t3's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/In3.Cu/all.yaml`, 15 entries T3001-T3015: all 15 plain traces of In3.Cu drawn; every
segment exactly 0 / 45 / 90 degrees, all points on measured centrelines (numbers in each note).

## Drawn (raw width readings)

- **Thin `w: 3.5`** (raw 3.6-5.1): g01 VU013-VL068 (J3_23), g02 VU025-VL001 (I2C0_SCL), g03 VU012-VL022 (TMS_SWDIO),
  g04 VU037-VL062 (J3_1), g05 VU029-VL065 (J3_5), g06 VU036-VL020 (P1_15), g07 VU018-VL023 (P1_16), g08 VU054-VL048
  (J3_10), g09 VL014-VL027 (P1_1_BOOT0), g10 VU043-VL019 (J3_21), g11 VU069-VL073 (VBUS), g13 VL016-VL049 (J3_20), g14
  VL013-VL054 (J3_16), g15 VU053-VL024 (BUCK_MODE).
- **Wide `w: 9.4`**: g12 VL075-VL074 (USB_GND_CONN), raw 9.7-10.5, on its measured axis y 739.05.
- g15's diagonal shifted 0.15 mil (within the scatter) to keep 5.0 from VU069's pad (photo 5.2).

## Not drawn (zones step)

- g16: the main GND pour (34 vias). g17: GND island between g05 and g04 (VU065, VU073, VL007), incl. the constant-width
  sliver along x+y ~1058. g18: GND island (VL012, VL041) between g08 and the g06 / g13 traces. No trace runs into a
  pour.

## Unsure

- g07 near (476-482, 312): the trace steps ~3.9 mil away from VU070's anti-pad; drawn as a short horizontal at y 312.0
  (the photo: a shallow ~22-degree curve).
- g09 at y ~437-439: a 1.8-mil jog (both edges step), drawn.
- g04 at (599-606, 443-467): a small zig round the west side of VL022's pad (clear on the photo).
- g02 into VL001: the trace turns south into the pad at x ~104.3; the last short piece drawn at the via's x 103.1.
- Ends on the trace axis, not the via centre (all within 4.6 mil, so they join): g04 at VL062 (3.2 off), g09 at
  VL027 (1.5), g12 at VL074 (2.2), g14 at VL054 (2.7). Short stubs inside the land to the via: g07 (VU018), g10 (VU043
  and VL019), g08 (VL048), g05 (VL065), g04 (VU037).
- The brief's "tightest gap" VL073's pad vs g12 at (218, 729.3): the 2.35-2.6 raw reading is a dark band split by a
  0.15-mil light speck; the real gap reads 6.5-7.3 raw (drawn 8.0).

## Checks

- DRC: no problem lines, no off-45 segments. 22 clearance errors, all at the original's tight spacing beside via pads
  (drawn gap vs photo gap, photo design = raw + 0.7): track-track g08-g13 4.65 vs 4.0-4.4, g08-g14 4.53 vs 4.4;
  track-pad (the round d 18.2 inner pads are larger than the photo's pads there): VL013-g07 2.75 vs 4.8, VL016-g07
  2.85 vs 4.2, VL049-g08 2.95 / 3.15 vs 4.6 / 5.1, VL054-g08 3.1 vs 4.4, VL023-g13 3.25 vs 3.7, VU036-g07 3.25 vs
  3.9-4.65, VU029-g03 3.26 / 3.7 vs 4.5 / 4.3, VL022-g04 3.26-3.97 vs 3.9-4.1, VL048-g13 3.29 vs 4.3, VL048-g14 4.45 vs
  4.4, VL054-g08 4.5.
- trackcheck In3.Cu (g01-g18): 15 joined, 0 open, 0 extra joins, 0 loose; g16-g18 not drawn (pours).

Orchestrator's note: the track-pad gaps led to the finding that the original's inner via pads are trimmed beside close
tracks (pad shaving); the user's decision (2026-11-24): a smaller round pad on that layer plus a pad zone (step 6).
