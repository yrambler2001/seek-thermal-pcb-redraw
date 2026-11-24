# Board D step 6c, F.Cu pours: drafter dzf's report (2026-11-24; saved by the orchestrator)

3 zones, 39 joins, 14 GND tracks, 1 named rule. Private build clean (no PROBLEM, no empty fills, readback 0 differences);
trackcheck: all 108 F.Cu groups joined, no extra joins.

## Files (`D/decisions/`)

`zones/fcu.yaml` ZF01-ZF03; `joins/fcu.yaml` JF001-JF039; `tracks/F.Cu/gnd6.yaml` TGF001-TGF014; `rules/fcu.yaml` RF01. No
step-5 track file touched: TFE041 / TFE042 stay tracks; the diamonds at x 388, (419.5, 357.5) and round VL012 come from the
pour fill, which joins them to those tracks.

## Zones

- **ZF01** (GND, one outline over the whole board): g01 with all its pieces plus g17 and g05 (separate fill pieces of the
  same zone; VL041 / VL057 keep them from being removed as islands). Pull-back per segment, mine [survey]:

| segment | mine | survey |
|---|---|---|
| top, x 130-310 | 11.03 | 10.96 |
| top, leaning to the arc | 10.65 at x 562 | 10.78 -> 10.47 |
| top-right corner | own arc r 65.15 about (562.4, 75.8), 10.65-12.4 | 10.6-12.5 |
| right, y 70-160 / 168-540 / 555-690 | 10.95 / 10.73 / 10.45 | 10.65 (mean) |
| bottom-right corner | arc r 63.75 | 10.2-13.7 |
| flat right | 8.7 | 8.9 |
| right notch arc | r 34.0 | not concentric |
| notch sides L / R | 11.70 / 14.27 | 11.80 / 14.28 |
| steps L / R | 12.86 / 12.37 | 13.0 / 12.35 |
| shoulders L / R | r 16.84 / r 13.98 | r 16.16 / r 13.86 |
| tongue L / R | 9.14 / 11.06 | 9.15 / 11.05 |
| left notch arc | r 33.42 | not concentric |
| bottom-left corner | traced through 24 ray points, 9.7-14.4 | 10.3-14.4 |
| left, y 245-684 | 9.93 | 10.02 (mean) |
| left, top (y < 175) | leaning out to 10.60 | 10.28 |
| left -> chamfer | fillet r 10.67 | 12.0-13.8 |
| chamfer | 13.78 | 13.78 |
| chamfer -> top | nearly sharp, r 6 | 11.8 |

  The outline's tongue dent lies below the pour (the end pads' clearance makes the edge there). Holes: the island's area;
  a channel between the U3.5 / U3.4 reliefs; four rectangles where reliefs merge between stacked GND lands (C8.1-C27.1,
  C9.2 / C10.2); a notch beside the VIN trace above VL068 (the photo keeps 8.9-11.6 there); a pocket at the right edge
  round VL022.
- **ZF02** the floating island: no net, `island: never`; its fill matches the survey's x 223.3-257.9, y 772-883.
- **ZF03** (GND, priority 1, rule RF01 = 4.9): the ribbon W and S of J1.1 / J1.3 incl. the tongue under VL021: 3-5.4 wide
  with only 5.0-5.7 gaps (the standard rules would drop it); traced on edge crossings measured every 3 mil.

## Joins

- Default: the zone's 9.0 / 6.0 thermal relief; every pad that differs has an explicit spoke list: C8.1-C27.1 one or two
  spokes each; C13.1 / C4.1 S only; U7.3 / U7.8 one spoke each (written out to avoid KiCad's starved-thermal error);
  U3.4 / U3.5 an E bridge into g17; K6 E only; J6, B3, G5, J3 closed reliefs, no spoke. J1.6 / J1.8 solid. The U2 A column
  joins the pour by one broad tilted contact per ball (A3 by a 6.6 neck: JF015-JF019). C22.2 / C9.2 / C10.2 wide E joins
  through their GND vias (14.8 / 11.0 / 13.5).
- The brief's doubtful spots: FB6.1 W spoke 7.5, the S spoke reads 4.65 because a via's clearance cuts it (drawn 6.0);
  C21.2's E plateau is one wide spoke 9.4; U7.3's relief gap 8.0-8.4 (the survey's 5.61 caught the spoke's flare); VL059
  solid (no relief of its own: the survey's "4 spokes" are the neighbouring lands' spokes).
- 11 GND vias in the bare BGA field (VU003 / 015 / 024 / 027 / 045 / 046 / 061 / 067, VL003 / 005) and VU038: a closed ring
  (bare laminate on the photo; the default solid join grew fill diamonds round them).

## Tracks added (track-like strips)

TGF001 the diagonal neck and TGF002 the right-edge strip (own width 4.7): the top-right GND corner's two joins; the line
above VU055; the narrow L5 centre band; the J1 strips (W of J1.2, J1.3-J1.4, J1.3-J1.5); a neck beside VL031 at the right
edge; the strip between R2.2 / R2.1; the finger above the TCK trace; the strip between L8.2 / L8.1; the strip between C6.2 /
C26.2; the g05 neck; the bottom BGA lobe (a neck plus a dead-end arm); a neck between VU055 / VU064. Off-45 angles only
where the photo's strip runs at that angle.

## Checks

- zonecheck: 40 MISSING (351 mil^2), 145 EXTRA (1639); the two largest EXTRA are the P1 end-pad lands (not the zones);
  none of the zones' over 22 mil^2; the rest KiCad's round cut-out corners at lands, flare slivers, relief corners, land
  gaps the rule makes up to 1 off (C8.2 bottom, R24.2 right, U7.5 right: left to the 7.7 rule).
- trackcheck: loose only ZF02 (intended).
- DRC: no error on ZF01 / ZF03; isolated_copper on ZF02 (expected); one track_dangling (the lobe arm's dead end, on the
  photo); six clearance pairs from the strips: right-edge strip to VU029 drawn 3.89 (photo 4.03), L5 band to the J3_3
  trace 4.62 (photo 3.8-4.4), R2 strip to VL037 4.83 (photo 5.2): the original's tight spacing, step 8.

## For the reviewer first

The ZF03 ribbon and RF01; the bottom-left corner (traced point by point); the tilted A-column contacts (JF015-JF019); the
closed rings on the BGA GND vias; the VL022 and VIN pockets; the U3.8 relief (gap 8.0; ~1-2 MISSING on its W side).

Crops / zonecheck: `work/D/views/dzf/` (`zc_F.Cu.png`).
