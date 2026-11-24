# Board D step 5, B.Cu south: drafter bbs's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/B.Cu/south.yaml`, 27 entries TBS001-TBS027. No PROBLEM line, readback 0 differences;
trackcheck all 18 owned groups joined, 0 open, 0 extra joins; no loose piece of this file.

## Drawn (raw widths; B.Cu offset 0)

- J3 top row thin: g46 J3.12 -> VL050 (TBS001, 3.1-4.0), g47 J3.16 -> VL054 (TBS002, 3.05-3.7), g48 J3.20 -> VL049
  (TBS003, 3.1-4.0), g54 J3.10 -> VL048 (TBS004, 3.2-3.7).
- J3 top-row links: g55 J3.4 -> VL046 thin (TBS005, narrowest 5.15); g56 J3.2 -> VL043 mid (TBS027; neck 7.25, cuts
  8.0-8.7, survey 8.1).
- J3 bottom row thin: g49 VL056 -> J3.7 (TBS011, 3.0-3.65), g60 VL060 -> J3.11 (TBS007, 3.3-4.0), g62 VL058 -> J3.3
  (TBS009, 3.4-4.0), g63 VL062 -> J3.1 (TBS010, link narrowest 4.1). Mid links: g59 VL064-J3.13 (TBS006), g61 VL065-J3.5
  (TBS008).
- P1 feeds: g64 VL051 -> VL076 (TBS013) and VL076 -> P1.A6 (TBS014) thin (3.1-4.3); g65 VL055 -> P1.A7 (TBS015) thin
  (3.2-4.3), passing VL077's ring at (323.34, 782.57) with a short stub TBS016 to the via; g66 VL079 -> P1.A9 (TBS017)
  and g67 VL074 -> P1.A12 (TBS018) wide (9.1-10.0).
- g71: U1.4-U1.3 bridge (TBS019) mid (7.1-7.8); U1.3 -> VL070 (TBS020) and VL070 -> C14.1 (TBS021) wide links
  (narrowest 8.52 / 9.23).
- g72: C2.2 -> VL063 (TBS022) wide link (10.1); VL063 -> U1.1 (TBS023) mid link (7.9).
- Pour parts: g01 VL057 -> J3.17 (TBS012) mid (7.0-7.9); g02 U1.2 -> VL066 (TBS024) and VL066 -> C14.2 (TBS025) solid
  links, wide (11.7-20); g02 the U1.5 -> U1.2 neck (TBS026) thin (3.75-3.80).

## Left for zones

- g01: the pour under J3's bottom row (y ~716-750, x 222-395); J3.17's south join (a 6.3-6.9 spoke at x ~280, y
  710-717); the dead-end finger x ~302 ending y ~881. The bands y ~706 / ~739 are drawn by bbw (TBW033 / TBW034) up to x
  ~227 (not duplicated).
- g02: C2.1's N / W / S spokes (VL071's ring overlaps C2.1 in the drawing: no link); C14.2's N / E spokes and the broad
  copper above VL066; VL052 solid; the region x 380-416 above P1.A10 / A11, the region round VL074 and the broad link
  between them at (415-440, 715-745); the finger (367, 659) and the lobe (418, 684).
- Islands x 222-258 y 771-880 and x 333-356 y 792-880.

## Unsure

1. g59 / g61 class (TBS006 / TBS008): the ring merges straight into the land, the narrowest reading is the land's own
   width (8.8-9.6) -> wide, but a 9.4 track would overhang the 8.55 land on both sides: drawn mid 7.4.
2. U1.4-U1.3 bridge at (538, 721.75) (TBS019): a constant-width band with 45-deg ends, drawn as a track (DRAFTING.md
   names a "U1.4-U1.3" bridge on board A as a zone example).
3. U1.3 -> VL070 at (560.5, 709): narrowest 8.52, on the wide / mid border: drawn wide.
4. g56 at (409.7, 590.8): one segment 23 deg from horizontal through the neck (the centre-to-centre line would cross a
   dark notch).
5. g46 jog at x 258-261, y 603 -> 606: real on the photo, not in the reading's note.
6. g64's end at VL076 (338, 765-774): the trace hooks under the via and merges with a flare: turned up at x 338 inside
   the flare, 45-deg stub to the via centre.
7. P1.A6 / P1.A7 feeds hug the land edges: ended 2 mil inside the land tops, not at the centres.
8. U1.5 to U1.3 gap: photo 3.7, drawing 4.7 (parts; step 8).

## Checks (DRC)

Off-45 only where meant: TBS005 (5.2 deg), TBS022 (2.3), TBS027 (22). No shorts; 80 clearance pairs drawn 3.61-4.98,
the original's tight spacing: g64 / g65 along the pair 4.33-4.70 / photo 4.16-4.58; g48 vs J3.22's corner 3.61 / 3.59;
J3.1's corner vs g64 4.23 / 4.37; rings VL054 / VL049 / VL048 / VL050 / VL077 vs traces 4.17-4.43 / 4.55-5.3 (rings read
small or cut back toward the trace); neighbours g51 / g45 / g50 4.33-4.62 / 4.12-5.06.
