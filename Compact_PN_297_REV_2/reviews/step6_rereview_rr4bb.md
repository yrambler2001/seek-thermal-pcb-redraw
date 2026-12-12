# Board B step 6 re-review rr4bb: B.Cu centre / east fixes (fbe1, fbe2) and the relief gap 10.24 on 4 east vias

Build checked: `rg10` (all fixes); before: `rbx`. Photos and drawing only (view, items, measure, zonecheck, trackcheck); no decision notes of zones / joins, no reviews read.
Photo numbers are raw `measure.py` values on B.Cu (design = raw + 0.2 for widths, raw - 0.2 for gaps) unless marked design.

**Checks:** `trackcheck B B.Cu --work rg10`: 106 groups joined, 0 open, 0 extra joins, 0 loose (as required). `zonecheck --box` round every spot, rg10 vs rbx: below per spot.

**Result:** all 10 spots **ok**. Three things found next to them: **W1** a small side effect of spot 2 (wrong, minor), **W2** a tab of copper above the VE012-VE013 bar that was already in rbx (wrong, not caused by these fixes), **D1** the edge NE of VE018, also already in rbx (doubtful).

## The spots

| # | Spot | Class | Photo (command) / drawing / zonecheck rg10 vs rbx |
|---|---|---|---|
| 1 | L3.5 pocket, one S spoke, gap 7.87; the band y 258-265 and its E tail | ok | rbx's big island and channel fill (EXTRA 645 + 361 mil^2) are gone. The S spoke is there: photo copper at y 257 is x 1026.9-1033.7 (`width`, 6.76 raw = 6.96 design), drawn 5.91 (the standard), 0.5 a side. The photo's gap is not one value: under the land body at x 1020 it is 249.48-258.42 (`cut --dark`, 8.94 raw = 8.74), under the tab at x 1037 / 1039 it is 7.11 / 7.55 raw (6.91 / 7.35). The one local value 7.87 sits between them, leaving only faint edges: EXTRA (1018.0, 257.5) 21.8 mil^2 (1.5 thick) under the body, and MISSING (1046.1, 260.6) 12.1 + (1035.3, 260.4) 6.2 (2.2 / 1.4 thick) under the tab. The band is drawn as on the photo (7.1 raw thick at x 1020). Its E tail ends at x ~1086 with a round end, as on the photo (box 1075-1135 x 248-272: only MISSING 6.6, 1.0 thick, unchanged). There is a tiny horn EXTRA (1051.1, 257.5) 8.1 mil^2 between the pocket and L3.4's clearance: faint. |
| 2 | L3.8 pocket, one W spoke (9.84 / 5.91) | ok (see W1) | Box 960-1060 x 140-200: EXTRA 883 -> 71 mil^2. The remaining 40.8 at (993.7, 143.7) is unchanged and outside this spot. The pocket N, E and S of the land and the W spoke match the photo. The standard square pocket's NE corner takes a small bite out of the pour lobe at (1049.9, 171.2): MISSING 13.2 mil^2, 3.5 thick. The photo's lobe edge is at x 1047.6 at y 171 (`cut`). This is the agreed square-pocket shape and stays. Side effect: W1. |
| 3 | TBE017 pour_gap on the middle run | ok | The channel below the track is drawn as on the photo: dark x 980-1010, y 248-254.4, and no zonecheck blob along it. The island near (1005, 234) is gone. VCE016's N and W spokes are intact (crop), and so is L3.5's S spoke. Box 940-980 x 222-275: MISSING (974.5, 249.9) 15.0 is unchanged from rbx. EXTRA (977.4, 234.9) grew from 5.9 to 10.7 mil^2 (2.9 thick) because of the new relief standard: faint. |
| 4 | TBE019 pour_gap [null, 7.0, null], new point (1014, 163.4) | ok | Both channels are drawn: rbx's EXTRA 157.4 above and 264.2 below are gone, and so are the channel ends 34.0 + 33.8 by C21.2. VE011's S link to L3.8 and its teardrop are intact. C21.2's W and S spokes are present (crop). Nothing new above 5 mil^2. |
| 5 | New track TBP011 VCW029 -> C26.1 (w 11.4, pour_gap 7.87) | ok (the flare remains) | rbx's strip N of the lobe (EXTRA 30.6) and the triangle by FID5 (273.4) are gone. rg10 has only EXTRA 5.2 + 4.5 left (2.1 / 1.5 thick). VCW029 as a closed ring is right: the photo lobe's W and N edges are at the ring radius, 7.85 / 7.77 from the via centre (`cut`). The N channel is 371.5-378.1 (6.62 raw = 6.42) against the drawn 7.2: 0.8, faint. C26.1 is joined by S and E spokes as on the photo. Still there: the lobe's concave flare between the ring and the track, MISSING (580.3, 394.7) 30.5 and (593.7, 386.5) 19.8 mil^2, 3.2 thick. The via teardrop class cannot follow it. I accept it as a teardrop limit, a band about 3 thick visible only when zoomed in. If the orchestrator wants it: a larger per-via teardrop on VCW029, as the per-pad TDB entries. Aside, no action: the B.Cu drill hole fits at (580.6, 385.0) d 7.67 (`circle`), about 2 NW of the ring centre. That is drill wander; the ring is centred on the drawn via. |
| 6 | VE012-VE013 bar W end (x 1242.7-1251.8) | ok (see W2) | Photo W edge at y 166 / 170 / 175 is 1242.98 / 1242.70 / 1242.81 (`cut`). Top and bottom at x 1244 / 1246 / 1247 are 163.58 / 163.22 / 163.06 and 178.09 / 178.38 / 178.16. Drawn: x 1242.7, y 162.9-178.3. rbx's MISSING 35.8 is gone, and nothing new appears in box 1232-1285 x 150-190. |
| 7 | Sliver x ~1173, top edge | ok | Photo tip (`cut`, vertical): 165.85 at x 1174, 165.91 at x 1174.5, 167.15 at x 1173, 168.37 at x 1176; sliver width 2.93-3.35. Drawn: a round tip at ~165.8. rbx's EXTRA 25.8 -> 0 (box 1160-1190 x 155-195). |
| 8 | New track TBP021 J1.6-J1.8 band (w 9.84, pour_gap 7.0) | ok | Box 1065-1120 x 415-450: rbx's EXTRA 89.4 + 21.6 -> 0. J1.6's N / NW and J1.8's N / E spokes are present (crop 1042-1142). trackcheck on box 1050-1140 x 400-450: joined. |
| 9 | TBF010's 45-deg leg into J8.1; TBP022 down into L4.2 | ok | TBF010: rbx's MISSING 43.9 (the rising top) and EXTRA 20.4 (over the notch) are gone. rg10 has only EXTRA (1338.5, 133.8) 5.0 (1.4 thick) and the old 5.6 at (1325.2, 155.3). TBP022: rbx's MISSING 30.1 is gone. Its teardrop into L4.2 adds EXTRA (1220.2, 321.4) 6.7 mil^2, 1.6 thick, at the photo's concave corner: faint. |
| 10 | Relief gap 10.24 at VCE015, VCE032, VE005, VE018 | ok | I measured the photo relief's outer radius on the 45-deg diagonals between the spokes (`cut --dark` through the via centre): VCE015 18.47 / 18.84, VCE032 17.70 / 18.12 / 18.98, VE005 18.23. VE005's SW 19.59 and NW 21.2 are free pour edges, not the relief. VE018's diagonals are all open (N and S spokes only); its arcs at the spoke corners match in the crop. The mean is 18.4 raw (about 18.3 design) against the drawn 7.75 + 10.24 = 17.99: within about 0.3, in line with the survey's 18.05 +- 0.22. New EXTRA blobs at the arcs are all 2.8 thick or less (faint): VCE015 5.4 + 4.4; VCE032 12.9 + 9.3, where rbx had 8.8 + 6.4 plus MISSING 5.9 + 4.4 that is now gone; VE005 5.9. VE018 NE: see D1. |

## Findings next to the spots

**W1 (wrong, minor; made larger by the L3.8 pocket of spot 2): the notch between the VE011 -> L3.8 link and L3.8's tab, B.Cu (1034.6, 180.0).**
- Photo: copper there. The dark pocket above ends at y 176.99 at x 1034.5, 177.75 at x 1037 and 179.18 at x 1040 (`cut --dark`, vertical).
- Drawing: a bare slot about 3.4 wide (x 1032.8-1036.2) reaching down to y ~182.8. MISSING 16.9 mil^2, 3.2 thick; rbx had 8.9, when the pour still filled part of it.
- Change: join the link and the tab with a short GND track, e.g. (1031.0, 180.0) -> (1037.0, 180.0), w 6.0. Its top edge at 177.0 is the photo's. A small GND zone of that shape would also do.

**W2 (wrong, but already in rbx; not caused by the fix at spot 6): a tab of copper above the bar, B.Cu x 1252-1265, y 158-163.8.**
- zonecheck: EXTRA (1257.7, 160.8) 56.0 mil^2, 5.5 thick, the same in rbx.
- Photo: bare from the VIN track's lower edge to the bar's top. At x 1257 the gap is 149.6-163.0 (`cut --dark`, 13.35 raw), so here the bar's top is a free edge, not the 7.0 track rule.
- Drawing: ZBE01's outline goes from the bar's corner (1251.80, 162.90) straight up to the VIN track (1251.70, 141.90), so the fill reaches down from the track rule (~157.9) to the bar.
- Change: let the outline follow the bar's top (y ~163.1) east to x ~1266, where the clearance to the VIN land already meets the bar, before it goes up to the VIN track. For example, replace (1251.80,162.90) (1251.70,141.90) (1255.80,146.00) with (1251.80,162.90) (1266.0,163.1) (1266.0,146.0).
- Skip this if it is already an accepted known place.

**D1 (doubtful, already in rbx): the pour's E edge NE of VE018, along the VDD track TBF025, B.Cu x 1134-1142, y 228-238.**
- zonecheck: EXTRA (1138.3, 234.1) 38.1 mil^2, 5.4 thick; rbx had 32.8, and it grew slightly with the smaller relief.
- Photo: the pour ends at x 1136.35 at y 228 / 232, a dark gap of 12.04 / 12.45 raw up to the VDD track's edge (`cut --dark`). The drawing follows the 7.0 track rule, at about 1141.6.
- This is a case where the photo's free edge is wider than the rule. Either trace the edge (x ~1136.4 over y ~216-244) or add it to the known-places list. The orchestrator decides.

## Count

10 spots: 10 ok, 0 doubtful, 0 wrong. Next to them: 2 wrong (W1 small, a side effect of spot 2; W2 already there before) and 1 doubtful (D1, already there before).
