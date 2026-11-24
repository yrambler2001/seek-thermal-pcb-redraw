# Board D step 6c, B.Cu pours: drafter dzb's report (2026-11-24; saved by the orchestrator)

Every B.Cu group of the netlist joined: trackcheck 72 joined, 0 open, 0 extra joins; loose only the two floating islands
(no net, the user's choice). zonecheck: largest left 53 mil^2 MISSING, 59 EXTRA. Builds only `--work dzb`; no git.

## Files (`D/decisions/`)

- `zones/bcu.yaml` 6 zones ZB01-ZB06; `joins/bcu.yaml` 11 entries (JB001-JB004, JB006-JB012; JB005 dropped while drafting);
  `tracks/B.Cu/gnd6.yaml` 20 tracks TGB001-TGB020; `rules/bcu.yaml` RB01 / RB02; `tracks/B.Cu/west.yaml`: deleted only TBW032,
  TBW040, TBW041 (CRLF kept).

## ZB01, the GND pour

One outline over g01 / g02 / g03 and the islands g20 / g21; the fill splits into the groups along the other-net clearances.

| segment | survey | mine |
|---|---|---|
| top | 10.96 | 10.96 (0.6 linear drift, not a bend) |
| left | 10.11 | 10.14 |
| right | 9.41 | 9.41 |
| chamfer | 13.85 | 13.86 |
| notch L / R | 11.53 / 14.09 | 11.53 / 14.13 |
| step L / R | 12.82 / 12.08 | 12.82 / 12.13 |
| tongue L / R | 8.65 / 11.55 | 8.65 / 11.59 |

- Pour bottoms 870.70 above S1, 870.72 above S2, 882.22 above A10 / A11.
- Corners: chamfer -> top a fillet r 24.81; left -> chamfer not one arc (the left edge comes in 1-5 at y 104-136: traced
  point by point); top-right a free arc r 63.95 that stops 1.4 short of the right side plus a short straight piece to it
  at y 84; bottom-left r 64.11, bottom-right r 66.03; notch inner corners their own arcs (r 33.81 / 34.01) meeting the body
  corners with almost no flat; shoulders r 16.36 / 16.58; notch outer corners sharp.
- One hole: round VL057 and its link to J3.17 (no pour on the photo; the rules filled an island there).

## Other zones

- ZB02 / ZB03 the two floating islands: no net, `island: never`, outlined through the neighbouring traces so their
  clearances form the sides; bottoms measured.
- ZB04 (the finger under R7.2) and ZB05 (the lobe under U5.3): small traced zones with named rules RB01 5.0 (smallest
  photo gap 5.1) and RB02 4.8 (4.92).
- ZB06: the copper cross round VL066 / U1.2, connect solid (KiCad's relief cannot leave the arms and U1.2 solid floods its
  relief lobes: traced).

## Joins (other GND pads keep KiCad's own relief, which matches the photo; VL059 and the other GND vias solid)

- Replacing the deleted links: U4.6 N / W / S spokes, gap 7.9 (a compromise: W gap 8.7, S 7.1); R1.1 W / E / S spokes, the
  S spoke 8.0 wide (not 6.0); VL059 needs no entry (its N side is R1.1's spoke, its diagonals R1.1's relief lobes).
- Other exceptions: U4.7 solid; U5.4 an E spoke plus a broad 27-wide S joint; C24.1 four spokes (KiCad dropped the S
  one); U1.5 no join; VU003 / VU024 / VL043 isolated by an 8.8 ring; C25.2 / J3.2 a closed relief ring without spokes.
- Tool behaviour: `join: none` on a pad left the fill touching the pad (the zone has no clearance of its own and the rules
  apply between different nets only), so fill islands beside C25.2 / J3.2 stayed; used the documented `spokes` join
  with an empty spoke list and gap 8.8 instead (the photo's closed gap). Orchestrator: kept (documented mechanism).

## Tracks added (all 3.5 thin; strips the rules cannot make: 4.5-6.8 from their neighbours)

TGB001 the g02 neck by VL074 (without it the x 377-420 region was dropped); TGB002 the neck into the GND finger between the
P1.A5 / A6 feeds (59 deg); TGB003-007 the web of strips round VU043 / VU044 / VU051 / VU052 carrying the island's join down
to VU061; TGB008 the finger by VU066; TGB009-010 the web between VL013 / VL014 / VL016 / VL017; TGB011 the spike between
R4.1 / R4.2; TGB012 the strip under C24.1; TGB013-014 the top-band fingers x 247 / 282 (x 210 made by the fill); TGB015 /
TGB018 two strips round U5.5; TGB016 the strip beside VU029 at the right edge; TGB017 the neck between VU012 / VU017;
TGB019 the link from VL003 down to the region below (keeps g01 joined); TGB020 the neck down to VL042 / J3.24 (keeps g03
joined). The stay tracks (TBW031, TBW033-TBW039, TBM021) unchanged. Not GND: the survey's "strip on U1.1's top" and "C2.2's
top strip" are the USB_DM_CONN trace TBS015 / 5 at y 657.36 (no track added).

## Checks

No PROBLEM, no "has no fill". New DRC items from this work: TGB015 vs VU016 drawn 4.19 (photo 4.48: the original's
spacing, step 8); starved_thermal on J3.17 / J3.24 (one spoke each, as on the photo); track_dangling TGB011 / TGB013
(dead-end tips on the photo); isolated_copper ZB02 / ZB03 (no-net islands). 13 step-5 dangling-track warnings gone.

## For a reviewer first

1. The U5.4 S joint. 2. The ZB06 cross round VL066. 3. The two webs (the photo's anti-pads are rounded squares; the rule
draws circles, ~+-3 off at the corners). 4. U4.6's gap compromise. 5. The traced left-to-chamfer corner and the top-right
join. 6. The strip under R4.2 toward VL037 (x 466-480, y ~511: 2.5 wide, ~30 mil^2, left undrawn; nothing depends on it).
7. C19.1's SE corner (292, 442): the J3_19 trace ~5 from the corner (no spoke). 8. Land clearances off the 7.7 rule: R1.2
6.96, R19.1 7.07, R9.1 8.74, U4.4 / U4.5 bottoms ~5.7. 9. C2.1's E spoke 7.2 vs KiCad's 6.0 (left as drawn).

Crops / zonecheck: `work/D/views/dzb/` (`zc_B.Cu.png`, `zc4.txt`).
