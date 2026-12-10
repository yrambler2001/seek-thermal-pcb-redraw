# Board A on the v3 photos: independent alignment review (rv3a, 2026-11-26)

Reviewer rv3a (photos + drawing only: view.py / measure.py / items.py on the plain build after the reshape). Saved by
the orchestrator; the orchestrator's decisions are at the end. Measured minus drawn (dx, dy), mil, y down; crops in
`work/A/views/rv3a/` (tiles in `tiles/`). Every value > 0.7 was checked on a crop; fit errors (land merged into a track,
touching anti-pads, ragged edges) marked "artefact".

## Per photo layer (reviewer)

| Layer | Measurements | dx mean +- sd | dy mean +- sd | Largest | Verdict |
|---|---|---|---|---|---|
| F.Cu | 125 via rings, 82 BGA lands, 46 land edges, 143 track cuts, 23 clearance rings | rings -0.00 +- 0.23; BGA +0.01 +- 0.29; lands -0.05 +- 0.23; tracks -0.07 +- 0.30 (perp.) | rings +0.02 +- 0.29; BGA -0.06 +- 0.36; lands +0.12 +- 0.24 | 1.25 VL011 (artefact); real -0.64 dy VU023 | sits; every 108 x 121 area within +-0.5 |
| In1.Cu | 86 + 34 anti-pads | -0.05 +- 0.48 | -0.04 +- 0.50 | 1.65 VU058 (artefact); real VL029 dy +1.1..+1.6 | sits within edge noise; top-left dy ~-0.8 |
| In2.Cu | 148 track cuts, 86 lands, 26 anti-pads, 15 spoke cuts | tracks -0.01 +- 0.30; lands -0.19 +- 0.54 | lands -0.22 +- 0.52 | 1.8 VU012 (45.0, 84.8) | tracks sit; via features in the left third -0.4..-0.9 dx |
| In3.Cu | 176 track cuts, 90 lands, 23 anti-pads | tracks +0.02 +- 0.29; lands +0.07 +- 0.38 | lands +0.01 +- 0.44 | ~1.5-2.0 dy VU010 anti-pad (ragged) | sits except the left area (+0.5..+0.9 dx) and two tracks |
| In4.Cu | 106 + 66 anti-pads, 9 split-groove cuts | +0.01 +- 0.31 | -0.09 +- 0.34 | 1.27 VL036 (81.9, 568.9) | sits; grooves within +-0.25 (one -0.65 at (306, 510)) |
| B.Cu | 134 via rings, 62 land edges, 167 track cuts | rings -0.02 +- 0.25; lands -0.06 +- 0.13; tracks -0.02 +- 0.24 | rings -0.01 +- 0.37; lands -0.03 +- 0.33 | J3.1 +0.82 (artefact); real VU024 dy -0.95 | sits; two small areas ~0.6 |
| F.Mask | 34 pad edges, 18 BGA lands, 249 opening edges, 11 silk cuts | pads -0.10 +- 0.19 | pads +0.03 +- 0.35 | silk text block ~+1.3 dx (weak) | sits |
| B.Mask | 56 pad edges, 74 opening edges, 6 silk areas | pads -0.03 +- 0.22 | pads -0.04 +- 0.33 | silk <= 1.0 | sits |

Mask openings minus pads: F (+0.22 +- 0.34, -1.40 +- 0.34) vs fab_shift (+0.1, -1.4); B (+0.88 +- 0.35, -0.45 +- 0.67) vs
(+1.0, -0.6). U2 silk outline within -0.65..+0.77 as rendered.

## Over 0.7 (reviewer)
- In2, left third (x < 215): thermals, lands, anti-pads shifted together; spoke cuts dy -0.47..-1.28 (mean -0.93); VU012
  (45.0, 84.8) (-1.44, -0.93) (ring fit; edges -1.35, -1.19); VU031 (-0.87, -1.24); VU020 (-0.72, -0.69); VU048 (-0.57,
  -0.70); VU010 anti-pad (-0.59, -1.62); VU021 / VU032 / VU049 dx -0.72 / -0.73 / -0.51; weaker: VL009 (-1.49, -0.54),
  VL028 (-1.65, +0.45), VL049 (-1.19, -0.87). `o_In2L.png`.
- In3, left area (x 40-215, y 120-360): the opposite x: VU021 (+0.88, +0.21), VU049 (+0.84, -0.08), VU032 (+0.90,
  -0.08), VU031 (+0.87, -0.31), VU054 (+0.84, +0.11). In3 VU010 anti-pad dy -1.0..-2.0 (lower edge ragged).
- In3 T3015/8 (VBUS, y 534.73, x 516-545): +0.96 / +1.0 / +1.1 dy; VL029's In3 ring (+0.71, +0.98). In3 T3007/1 (J3_23,
  y 129.34, x 415-454): +0.65..+0.94 dy; T3008/2 +0.2..+0.73. `o_trk1.png`.
- In1 top-left (x 110-240, y 60-200): anti-pads VU010 (-0.09, -1.02), VU032 (+0.39, -1.18), VU033 (+0.39, -0.87), VU023
  -0.89, VU043 -0.82, VU042 -0.97. In1 VL029 anti-pad dy +1.1..+1.6. In4 VL036 (+0.36, -1.04), VU043 -0.91, VU024 -0.87.
- Outer layers ~0.6: vias x 165-240, y 60-200 drawn too low on both faces (B.Cu VU024 -0.95, VU033 -0.82, VU042 -0.81;
  F.Cu VU023 -0.64); vias x 355-490, y 55-165 drawn too high (B.Cu VU006 +0.80, VU028 +0.77, VU011 +0.72); B.Cu VL034
  -0.91.

## Outline and edge pours (reviewer, separate list)
- Left edge tilted ~0.4-0.8 deg (F.Cu +4.5 at y 100, -2.5 at y 345, +0.4 at y 625; B.Cu +4.8 -> +0.8). Right edge at y
  100-450 bulges to x ~649-654 with half-round mouse-bite holes (a breakaway tab), elsewhere -1.2..-0.5. Top / bottom
  within -2.3..+2.1. Corner arcs: top-left, bottom-left, bottom-right 3-5 inside the r80 arcs, top-right ~3-4 outside.
  Inner photos' edges vary +-3..9 (In1 clipped at the right corners).
- Pours along the edge (positive = photo copper closer to the edge than drawn): top F +1.71, In2 +2.49, In3 +2.68, In4
  +2.32, B +2.13 / +1.20, In1 -0.35 (photo pours at y ~14.4-15.4 instead of 17.08; In4 18.1 instead of 20.4); left F
  +0.41 (ZF07 -1.24), B +0.48, In1 +0.82, In2 +1.41, In3 -0.72, In4 +1.04; right -0.77..+0.65; bottom F -0.88, B -0.28,
  In1 -0.68, In2 +0.45, In3 -0.78 / +0.63, In4 -0.25.

## Other (reviewer)
Drill holes at a constant offset from the drawn via centres per photo (F (+0.84, -1.11) n 97, B (+0.75, -0.44) n 105, In1
(-0.79, +0.67), In2 (-1.15, +0.21); H1 (+1.08, -0.98)): the drawing follows the copper. In2 and In3 cannot both be
matched by one via position in the left region (opposite x offsets). The silk overlay is drawn with the silk fab shift
(+2.1, -2.5). No obvious missing / extra copper.

## Orchestrator's decisions (2026-11-26)
- Adopted as the check of the reshape: F.Cu, B.Cu, In4 and both mask photos sit within ~0.3 mil rms, every area within
  0.5 on F.Cu; the outer groups at ~0.6-0.95 are the rigid-part / blend price (U2, J1, J3 areas).
- Inner via-centred features in the left part of In1 / In2 / In3 (0.5-1.8 mil): local residuals of the inner photos'
  registration, not of the drawing: In2 and In3 are off in opposite x at the same vias (no via position fits both), the
  two In3 tracks share their area's via offset (VL029 on In3), and step 4a's v2 fields left 0.43-0.66 mil rms there too.
  Kept.
- The top pours (~2 mil closer to the edge on the photo than the drawn 17.08 / 20.40): these vertices stay with the
  kept outline (the user's choice; the copper moved ~1.5-2 mil up there). Reported to the user with the options.
- The outline's corners / left tilt / right breakaway tab: the step-2 facts (break-off sides, sanded, mouse bites not
  drawn; the outline is the user's 645 x 725 r 80). Not part of this step.
