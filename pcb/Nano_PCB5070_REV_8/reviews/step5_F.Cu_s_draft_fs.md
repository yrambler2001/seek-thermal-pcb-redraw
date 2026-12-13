# Board D step 5, F.Cu s: drafter fs's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/F.Cu/s.yaml`, 19 entries TFS001-TFS019. Every owned group with plain traces joined; no
PROBLEM line; DRC clearance hits only where the photo shows gaps under 5 mil.

## Drawn (raw widths; F.Cu offset 0)

| group | drawn | class |
|---|---|---|
| g04 VBUS | band FB1.2's top -> U3.1 (7.07-7.59) | mid 7.4 |
| g04 VBUS | trunk FB1.2 down x 228.85, diagonal through VL078, down x 270.35 to P1.B9 (8.95-9.78) | wide 9.4 |
| g04 VBUS | short links trunk -> U7.9 / U7.10 (7.30-7.75) | mid 7.4 |
| g06 VIN | VL072 -> FB1.1 (7.12-7.60) | mid 7.4 |
| g06 VIN | C1.1-VL072 link (photo copper continuous over 14.5-14.9) | wide 9.4 |
| g15 / g16 | U3.2 -> U7.7, U3.3 -> U7.6 (3.2-4.1) | thin 3.5 |
| g20 / g21 | U7.1 -> VL077, U7.2 -> VL076 (3.0-4.4; rounded bends as 45-deg steps) | thin 3.5 |
| g22 | FB2.1 -> VL074 short link (9.44-10.83), VL074 -> P1.B1 (8.72-9.40) | wide 9.4 |
| g23 / g24 | VL075 -> P1.B12, VL079 -> P1.B4 (8.98-9.92) | wide 9.4 |
| g86 | VL047 -> R24.2 neck (2.97-4.17) | thin 3.5 |
| g88 | VL053 -> L8.1 neck (7.02-7.62) | mid 7.4 |
| g01 GND | R24.1 -> VL059 (8.07-8.63), VL059 -> C1.2 (6.89-7.36), as short land-to-via links | mid 7.4 |

## Not drawn (zones step)

- g05: island x 244-268 y 630-688 with VL057 solid, the bar y 596-607, a neck x 251-257 y 689-697 into U7.8's top
  (reads 5.9-6.0, between thin and mid).
- g87: VL045's ring overlaps L8.2's land by 1.7: joined without a link (trackcheck joined; as board A's F39).
- g01 spokes / fill: VL059 E / W spokes (11.7-12.6); R24.1 E / W (6.1, y 642.2); U7.3 E (5.9-6.6, y 734); FB2.2 N / E
  / S (5.8-6.7); FB6.1 W (7.2) and S; C20.1 S (6.0-7.3; C20.1's west side solid pour next to VL018); a dead-end spoke
  stub under C1.2 (6.05 wide, x 147-153, y 701-713).
- **A floating copper area** at x 222-258, y 772-880, no pad or via; a dark band separates it from the g04 trunk
  (orchestrator to decide).

## Unsure

- Ends not on the "nearest axis point" rule: g15 ends 1 mil inside U7.7's top edge (280.3, 685); g21 starts 1 mil
  inside U7.2's bottom edge (287.15, 751.4) (the rule would put 1.2-1.5 mil of track outside a straight land edge);
  the C1.1-VL072 link ends at x 164 to stay inside the ring.
- g16's diagonal (x 290-307) reads x+y 915.5 (upper half) / 914.5 (lower): drawn at 915.0.
- g15 / g16 read ~0.45 further left below y ~663: kept straight.
- g23: a 0.8-mil step at y ~798 (x 210.45 -> 211.26) drawn as a jog; could be a photo seam.
- g21's bend into VL076 (x 318-327): a gentle curve drawn as one 45-deg step, ending 1.3 above the via centre.
- R24.1-VL059-C1.2 could be VL059's relief spokes; 8.07 is near the mid / wide border.
- The g05 neck: zone or track, a judgement call.

## Checks

- draw.py: no PROBLEM line, no off-45 notes, readback 0 differences. trackcheck: 12 joined, g05 not drawn (zone), 0
  extra joins, 0 loose.
- DRC (only clearance, all photo-true): g20 / g21 drawn 4.15-4.82, photo 4.07-4.46; g15 / g16 4.45-4.89 / 4.09-4.89;
  g06 vs C1.2 4.70 / 4.68-5.10; g06 vs VL068's ring 4.79 / 5.58 (the track edge matches; the photo ring reads ~0.75
  small on that side).
