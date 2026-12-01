# Board B step 6b: the In1.Cu plane, drafter zp1 (2026-12-01)

Opus; ~309k tokens, 105 tool calls. The drafter's final report, saved by the orchestrator. Private build `--work zp1`: no
PROBLEM lines, no zone without fill; trackcheck In1 1 group joined, 0 extra, 0 loose; DRC nothing new. Helpers
(`spokes.py`, `arcray.py`, `gen_joins.py`, `montage.py`: batches of measurements at chosen points) and crops in
`work\B\views\zp1\`; the final zonecheck picture `zc_In1.Cu.png`.

## Files

- `B/decisions/zones/planes_in1.yaml`: ZP101 (In1 GND, priority 0, `min_width` 2.3) + the two slots K1 / K2 as
  commented-out keep-out entries (ZP1K1 / ZP1K2).
- `B/decisions/joins/planes_in1.yaml`: JP1001-JP1044 (one per relief-joined via).
- `B/decisions/tracks/In1.Cu/zp1.yaml`: T1001 / T1002 (GND, w 22.5: the VE012-VE013 and VE021-VE022 bridges).

## Sides and corners (decided values kept; readings within 0.4)

| | decided | reading |
|---|---|---|
| top | y 16.35 | 16.27 (4 spots, 16.02-16.54) |
| right | x 1362.59 | 1362.71 (3 spots) |
| bottom | y 447.99 | 448.09 (4 spots; tilted 447.7 -> 448.55 W -> E, as the survey) |
| left | x 23.0 | 22.6 (free only at y 150-163, 224-226) |
| TL arc | R 137 about (160.0, 153.35) | rays r 136.9-137.9, mean 137.4 |
| BL arc | R 101 about (124.0, 346.99) | only the H10 / H9 fragment on In1: r 99.9-100.8 |

Right corners sharp.

## min_width 2.3

Keeps VW011's 2.5 neck beside slot K1 (if the user keeps K1, one uncomment), the 2.3 web between VW006's anti-pad and
VW008's relief, the neck of the left-end tongue (~3 drawn) and the webs between the pair reliefs (4-4.6). Tested 3.0
(the H8 / H5 triangle vanishes, as the photo, but the VW006 / VW008 web is cut) and 5.0 (the tongue and pair webs vanish).

## Anti-pads, joins

- Anti-pads from the rules; five isolated vias read d 24.1-24.9 on the photo (mean 24.47 vs 24.35); zonecheck finds no
  difference round the merging chains (VCE021-023-026, VE015-017, VE033-034, VCE031-033; VW026-027 two specks < 9 mil^2);
  H13's anti-pad matches, inside K1.
- **Standard relief on 44 vias** (disc 22.5, gap 8.75, NE / SE / SW / NW 7.5; notes with the spoke widths at r 13.5 /
  15.7 and the gap-piece radii; normal spokes read 6.0-8.6). No entry for the six solid vias VW007, VW009, VW028-VW031.
- **VW032: SW spoke left out** (no spoke on the photo, its W and S gap pieces one dark area; the standard drew ~60 mil^2
  the photo lacks; right with K2 filled or kept).
- **VW011: standard kept**: its SE spoke is there; its E gap piece ends early at a straight edge y 209.55 (not ~217.6), a
  ~43 mil^2 copper bridge not drawn (no cause found; the tool could only approximate it by a SE spoke ~17.5 wide).
- Low single spoke readings (VW023, VW033, VCW026, VCW029, VE018, VE020, VE035, VE036): scratches / next to the
  pull-back or a neighbour's anti-pad (`sheet_doubt.png`): standard kept.
- **VE012 / VE013 and VE021 / VE022**: standard reliefs + a GND track as wide as the disc (22.5) centre to centre: the
  relief keep-outs only stop the zone fill, so the track covers the facing gap pieces. Cuts across the band 22.6-27.7 near
  the vias, no gap at the midpoints; zonecheck MISSING 162 + 113 -> 12 + 4 mil^2. No teardrop (wider than the 19.2 pad).

## The two slots (filled; the user's choice at C4)

- **ZP1K1** x 290.7-311.6 from beyond the top edge, round end r 10.45 about (301.15, 249.25), bottom y 259.7.
- **ZP1K2** x 273.94-294.67 from beyond the bottom edge, round end r 10.365 about (284.305, 355.93).
- Both tested active: VW011 keeps its NW / SW necks at `min_width` 2.3; the slot area then matches the photo (zonecheck
  < 15 mil^2 besides VW011's 43). Filling them only joins GND to GND.
- Left end: the island the rules would leave W of VW017 is removed by KiCad, as the photo.

## Pockets / copper without a cause (crops `work\B\views\zp1\`)

| name | place | size | what | crops |
|---|---|---|---|---|
| K1 top slot | x 290.7-311.6, y 16-259.7 | ~3900 mil^2 (2 pieces, split by H13) | filled; GND to GND | K1_photo, K1_build_filled, K1_build_keepout |
| K2 bottom slot | x 273.9-294.7, y 345.6-448 | ~1880 mil^2 | filled; GND to GND | K2_photo, K2_build_filled, K2_build_keepout |
| P_H8H5 | x 23-47, y 339-357 | ~154 mil^2 | copper the photo lacks, held by a 2.87 web | P_H8H5_H5H9_photo / _build |
| P_H5H9 | x 38-65, y 398-413 | ~187 mil^2 | copper the photo lacks, held by a 3.8 web | the same |

## Places where the rule's gap differs (the rule stays)

TH1's anti-pad bulges SE on the photo (r up to 37.8 vs the rule's 29.65) and merges top-left into the pull-back: ~490
mil^2 drawn copper the photo lacks; H1 / H2 / H3 2-3 local (~34-75 mil^2 each); VW020 / VCE030 anti-pads bulge ~3 on one
side; the bottom edge x 473-503 ragged dark spots (not design); VW014's W gap piece starts lower on the photo (11.7
mil^2; the torn-looking left end).

## Checks

zonecheck In1: MISSING 39 blobs 338 mil^2, EXTRA 52 blobs 7168 mil^2 (~5780 the two filled slots, ~340 the two left-end
triangles; the rest >= 9 mil^2 listed above, else edge slivers). DRC 136 violations (the 111 clearance items, 7 dangling
tracks, 18 dangling vias of pours not drawn) and 20 unconnected (the same kind); none involves ZP101.

Look first: TH1's anti-pad bulge, VW011's E gap piece, the P_H8H5 / P_H5H9 triangles, `min_width` 2.3 vs 3.0, VW032's
missing SW spoke.
