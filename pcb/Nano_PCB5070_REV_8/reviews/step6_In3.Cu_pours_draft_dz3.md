# Board D step 6c, In3.Cu pours: drafter dz3's report (2026-11-24; saved by the orchestrator)

All runs `draw.py D --work dz3`: no PROBLEM line, no unfilled zone. trackcheck In3.Cu: 18 groups joined, 0 open, 0 extra
joins; 2 loose = the two floating islands (expected).

## Files

- `D/decisions/zones/in3.yaml`, 20 zones:
  - ZI301 the GND pour: one outline over g16 (34 vias), g17 (3), g18 (2); the rules separate the three groups exactly where
    the photo's clearances merge; all GND vias solid.
  - ZI302 the floating strip between J3_20 / J3_16: no net, `island: never`, a hole in ZI301.
  - ZI303 a **new floating island** x 328-372, y 338-450, between BUCK_MODE and J3_10 (missed by the survey and both
    readings; the first build dropped it, 2569 mil^2 missing): no net, `island: never`, a hole in ZI301.
  - 17 pad zones `PZ3_<via>` d 18.2: the 9 vias with In3 `dia_layers` priority 2; 8 GND vias priority 1.
- `D/decisions/rules/in3.yaml`, 18 rules: RI301 zone to zone 7.45 (the pour's gap to the pad zones; other zone pairs on In3
  only face each other across traces or anti-pads; zonecheck shows nothing missing from it); RI302-RI318 one rule per
  pad zone (`A.Name == 'PZ3_<via>' && B.Type != 'Zone'`) = the photo gap re-measured (within 0.05 of review r3; vias
  trimmed on 2-3 sides (VL022, VL049, VU029): the mean).
- `D/decisions/tracks/In3.Cu/gnd6.yaml`, 4 GND tracks w 3.5 (strips the rules would drop): TGI3001 the g17 sliver, TGI3002
  the g18 finger with its tip blob, TGI3003 a new neck under VU043 (between its pad and VU051's anti-pad), TGI3004 a new
  strip at x 200.8 (between VL068's pad and the VBUS trace).
- No joins file (all GND vias solid on the photo).

## Pull-back (raw -> drawn, survey raw in brackets)

| segment | mine | survey |
|---|---|---|
| top | 9.64 -> 9.98 | [9.73] |
| left | 9.48 -> 9.83 | [9.69] |
| right, y 76-150 | 10.54 -> 10.89 | (see below) |
| right, y 463-700 | 9.71 -> 10.06 | [9.7] |
| chamfer | 12.86 -> 13.21 | [13.01] |
| tip | 10.46 -> 10.81 | [10.61] |
| notch side L / R | 10.35 / 13.62 -> 10.70 / 13.97 | [10.43 / 13.60] |
| step L / R | 12.34 / 11.40 -> 12.69 / 11.75 | [12.21 / 11.39] |
| tongue L | 7.8 / 7.6 -> 8.13 / 7.94 | [7.4-7.9] |
| tongue R | 11.4 / 10.8 -> 11.72 / 11.17 | [10.6-11.6] |

- Right side: the survey's "upper 10.6" was on the TMS_SWDIO trace's edge (no pour between that trace and the edge); the
  upper value is taken above the trace (y 76-150).
- Corners: top-right a fillet raw r 65.73 (drawn 65.38; 18 rays, rms 0.21); the chamfer ends and notch / step corners
  sharp on the photo; the lower body corners and notch inner corners are S-curves no single arc fits: polylines through
  the ray points. Traced: the tongue dent (3-4 mil, straight pieces), ragged bites on the left side (y 192-229, 290-387,
  489-535), a free edge below VL022 (the photo's pour 1-4 lower than the rules would put it).

## The brief's points

- The g08 trace 3.2 from the g18 strip: VL012's own pad, trimmed on its W side (not pour).
- The g17 sliver and g18 finger: tracks TGI3001 / TGI3002.
- The VU061 pocket: the 4.5 neck exists at (343.5, 232), 4.0 design wide (between VU043's clearance and VU044's anti-pad);
  the rules make it 3.5 (survives min 2.5).

## Decision needed (orchestrator)

- **8 GND vias trimmed flat on In3** toward a close track (edge 7.3-8.2, gap 3.75-4.95): VL005, VL007, VL012, VL052, VL059,
  VU065, VU067, VU073. The pour now joins them, so their round d 18.2 In3 pad appears: DRC 10 pad-to-track pairs at
  2.65-3.5 drawn. Each needs `dia_layers {In3.Cu: ...}` (proposed 14.6-16.3 in the PZ3 zone notes); their GND pad zones
  and rules are in place.
- How a GND pour meets its pad zone: the pad zone one priority above the pour; on the fill KiCad cuts the same-net pour at
  the pad zone's d 18.2 outline and the pad zone fills that circle except the trimmed side; both join the via solid.

## zonecheck In3

- MISSING 1588 mil^2: ~70 blobs of ~20 mil^2 = plated barrels of un-padded vias (~6 mil up-right of the drawn via, beyond
  zonecheck's d 10 exclusion: cannot be drawn); 27.5 a flare at the step-5 track into VL048; 22.8 the tongue tip's left
  corner (the photo's copper within 4.0 of the outline's r 22 estimate arc; KiCad's 7.87 edge clearance rounds it).
- EXTRA 757 mil^2: grey stains along the copper edge not traced (top x 500-542, tongue tip x 425-455: 40.9); fill wedge
  tips between nearly touching anti-pads (12-21 each: VU051 / VU060, VU041 / VU042, VU034 / VU042, near (163, 184));
  VL005's untrimmed round pad (23.6); pieces of step-5 tracks at VL048, VL019, VL022.

## DRC on In3: 32 items

20 step-5 track-track / pad-track pairs at the original's tight spacing (as before); 10 the GND-via pad pairs above; 2 the
islands' expected isolated copper. No zone clearance error.

## For the reviewer first

1. ZI303 (new island). 2. The 8 trimmed GND pads. 3. The free edge below VL022. 4. TGI3003 / TGI3004. 5. The tongue tip's
left corner (depends on the outline's estimated tip arc). 6. The left-side bites and the untraced stains. 7. If teardrops
come later, RI301 would also set the gap between teardrop zones and other-net zones on In3.

Crops: `work/D/views/dz3/` (incl. `zc_In3.Cu.png`).
