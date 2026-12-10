# Board C, In2.Cu GND pour: review of the fix for the user's "artificial cuts" (reviewer ru1)

Build reviewed: private build `u1f`, compared with the shared build (before the fix). Judged from the In2 photo and the
drawing only (view, items, readback fills, trackcheck, DRC). Units: board mil.

## Result in short

- **Wrong: none.**
- **Doubtful / for the user's eye (1):** at the CAM_DATA4 / CAM_DATA3 vias the new copper is not a dead-end cusp but a
  **4.9 mil copper neck that crosses between the two via knockouts** (VW008 CAM_DATA4 at (421.4, 185.8), VW011 CAM_DATA3
  at (408.3, 219.8); knockout radius about 15.8 each, centre distance 36.4). The photo shows bare laminate across that
  gap (the original's fill did not pass there). This is exactly what the user asked for at this spot and what the rules
  make (4.9 is wider than min_width 2.5), so it is ok by the decision; it is the only one of the 15 changes where the
  knockouts do not meet beyond the new copper.
- All five user spots: the traced cut is gone and the edge is now the round knockouts / channels.
- Changes nobody asked for: none of a different kind. Besides the 5 user spots, the fix removed 7 more traced cuts of the
  same kind on In2 (listed below), all ok. Other layers: only refill noise.
- Remaining traced cuts of the same kind on In2: **none**.
- New artefacts: none visible at 1x.
- Connectivity: unchanged (In2 13 groups joined, 0 open, 0 extra join, 0 loose); DRC as before (0 errors, 0 unconnected,
  the same 3 old warnings).

## 1. The user's spots

| user spot (KiCad mm -> board mil) | shared build | u1f build | verdict |
|---|---|---|---|
| CAM_DATA4 / CAM_DATA3 vias ~(415, 200) | traced pocket (409-431, 196-213) joining the two via knockouts | pocket gone; edge = the two round via knockouts; copper neck 4.9 between them | **ok** (see the note above) |
| 112 / 110 -> (409, 331) | traced round end at (417-420, 330-336) | edge = the channel of the diagonal In2 track (parallel to it) and the round knockout of the via at ~(423, 350); they meet in a cusp, tip at ~(412.5, 335.5) | **ok** |
| 118 / 104 -> (646, 94) | traced edge (641-656, 92-97) | cusp down to ~(647.5, 99) between a GND via's relief ring (left) and the via knockout at ~(662, 107) | **ok** |
| 119 / 103 -> (685, 55) | at (685, 55) itself nothing traced: the neck ~(688, 56) is 4.54 wide between the knockouts of VCW002 (VDD) and VCW003 (SPIFI_SCK), copper on the photo, identical in both builds; the cusp (706-712, 65-70) between VCW003 and VCW004 (DBGEN) ended in a flat cut at y ~67.5 | cusp now runs to the knockouts' own meeting point, rounded tip at ~(709, 70) (the circles cross at y ~70.7) | **ok** |
| 118 / 108 -> (646, 252) | traced edge (645-653, 251-253) | cusp down to ~(648, 255.5) between a GND via's relief ring and the via knockout at ~(662, 265) | **ok** |

## 2. Every place the In2 fill changed (u1f minus shared)

Polygon difference of the In2 GND zone fills from both readbacks: copper only **added**, nothing removed. Z201 +398 mil²
(14 pieces), Z202 +19 mil² (1 piece), Z203 unchanged. The drawing change behind it: Z201 lost 6 small traced holes and its
large hole (the laminate field round Z202, x 630-944) was simplified at (641-693, 74-138) and (641-663, 252-264); Z202's
left edge (757-771, 84-122) was simplified. In the "knockouts meet" column, "yes" means the knockouts on both sides of the
new copper still form one closed area beyond it (the new copper is a dead-end cusp / pocket).

| # | centre | area mil² | what it is | knockouts meet | verdict |
|---|---|---|---|---|---|
| 1 | (419.4, 203.9) | 91.9 | user spot CAM_DATA4 / CAM_DATA3: traced pocket removed | no: 4.9 neck | ok (user's request; note above) |
| 2 | (1243.2, 369.1) | 48.4 | traced diagonal cut (1236-1244, 365-375) between the VE028 / USB_GND_CONN track-and-via knockout and the H3 mounting hole's knockout; now a cusp, tip ~(1247, 367) | yes | ok, same kind |
| 3 | (865.4, 428.5) | 45.8 | traced pocket (859-872, 416-436) removed: copper now fills the pocket between VCE033 (RESET_N) knockout (edge 15.8-16.0 from its centre), the VCE034 GND relief ring (17.6) and the channel of the TMS_SWDIO track at y 440.66 (edge at y 431.9 = 440.66 - 1.5 - 7.3) | yes | ok, same kind (traced pocket) |
| 4 | (1327.3, 278.3) | 43.7 | traced edge (1320-1333, 279-281) across the cusp between two GND via relief rings; cusp tip ~(1325, 274.5) | yes | ok, same kind |
| 5 | (1327.2, 252.3) | 41.4 | the same on the upper side (1320-1333, 249-252); cusp tip ~(1325, 254.5) | yes | ok, same kind |
| 6 | (416.2, 334.7) | 32.7 | user spot (409, 331) | yes | ok |
| 7 | (1255.8, 191.7) | 21.8 | traced edge (1250-1262, 192-193) across the cusp between two GND via relief rings; tip ~(1255, 190) | yes | ok, same kind |
| 8 | (648.4, 254.1) | 16.5 | user spot (646, 252) | yes | ok |
| 9 | (647.6, 96.4) | 15.0 | user spot (646, 94) | yes | ok |
| 10 | (647.3, 115.6) | 11.0 | same rewritten hole edge, 20 mil below spot (646, 94): cusp up to ~(647.5, 113.5) | yes | ok, same kind |
| 11 | (677.5, 98.3) | 10.2 | same hole edge: cusp to ~(677.5, 101) between the via knockouts at ~(662, 107) and ~(693, 105) | yes | ok, same kind |
| 12 | (655.6, 122.2) | 8.4 | same hole edge: small sideways cusp to ~(658, 122) | yes | ok, same kind |
| 13 | (708.5, 68.3) | 6.1 | user spot (685, 55): the cusp (706-712, 65-70) | yes | ok |
| 14 | (686.8, 90.5) | 5.4 | same hole edge: small cusp at (685-690, 86-92), was cut by a traced line | yes | ok, same kind |
| 15 | (766.6, 90.8) Z202 | 19.2 | Z202's traced left edge (767-770, 86-112) removed: cusp at (763-767, 89-93) between a GND via relief ring and the knockout of the via at ~(756, 105) | yes | ok, same kind |

Other layers (whole-board readback comparison): every track, via, pad, text and graphic is identical; zone outlines are
identical. Fill differences outside In2 are refill noise only: In4 VDD (ZP02) and +2V8 (ZP03) slivers of <= 0.23 mil²
and < 0.1 mil thick spread over the board, F.Cu / B.Cu teardrops < 1 mil² in total. In2's teardrop zones only changed
their priority numbers (same shapes).

## 3. Remaining traced edges on In2 (u1f)

Found by listing every stretch where a GND zone's fill edge lies on its own outline. Z202 and Z203: none. Z201: only the
following, none of them a cut across a cusp of two knockouts:

- The board-edge pull-backs (left x 17, right x 1354.3, top y 26, bottom) and the irregular bottom-left corner
  (36-86, 408-448): along the board edge, as on the photo.
- The step (17-26, 353-357) on the left edge beside the H1 mounting hole: the strip between the board edge and the
  hole's knockout is 5-12 mil wide bare laminate on the photo: an open field, stays.
- The flat / chamfered tips of the copper wedges at (1349-1354, 101), (1350-1354, 379-381), (1277-1280, 451-453): they
  end against the zone's corner chamfers; beyond them is open laminate on the photo: stay.
- (685-701, 419-424), the bottom of the large hole: above it is a wide open laminate field (round the GND via VCW035 at
  (698.7, 402.2), which has no knockout of its own); removing it would flood the field: stays (rule: the knockouts leave
  the field open).

## 4. New artefacts

None at 1x. The new copper is bounded only by rule-made edges (round via knockouts, GND relief rings, track channels,
the H3 knockout); every fill piece is at least the zone's min_width 2.5 wide, so the cusp tips are rounded and there are
no slivers. The pocket fill at (861-869, 425-432) looks square at high zoom, but its sides are the large-radius arcs of
the VCE033 knockout and the VCE034 relief and its bottom is the TMS_SWDIO channel (measured above): no traced straight
edge. Its neck to the pour at (863-868, 425) is about 4-5 wide and existed before.

## 5. Connectivity and DRC

- trackcheck In2.Cu, u1f and shared identical: 67 track segments, 25 zone fill pieces; 13 groups joined, 0 open, 0 not
  drawn, 0 extra joins, 0 loose.
- DRC of the u1f build: 0 errors, 0 unconnected items, and the same 3 warnings as the shared build (via_dangling on the
  CAM_RW via; isolated copper fill of Z304 and Z305 on In3), none on In2.

## Crops (reviewer folder ru1)

Each "_pair" image is shared build | u1f build | bare photo.
- `s1_camdata_shared.png`, `s1_camdata_u1f.png`, `s1_camdata_photo.png`: CAM_DATA4 / CAM_DATA3.
- `s2_409_331_pair.png`: (409, 331).
- `s3_area_675_90_pair.png` (overview 629-725 x 44-140), `s4_685_55_pair.png` (neck (688, 56) and cusp (708, 68)),
  `s5_646_94_pair.png` (spot (646, 94) and pieces 10-12, 14).
- `sheet1.png` = `c1_646_252`, `c2_865_428`, `c3_1327_252`, `c4_1327_278` pairs;
  `sheet2.png` = `c5_1243_369`, `c6_1256_192`, `c7_766_91` (Z202), `c8_692_421` (remaining open-field edge) pairs.
- `r1_leftedge_355_pair.png` (left-edge step by H1), `sheet3.png` = `r2_1350_100`, `r3_1352_380`, `r4_1278_452`
  (wedge tips at the right corners).
