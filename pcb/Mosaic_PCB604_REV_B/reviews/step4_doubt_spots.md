# Step 4 doubt spots: third independent reading (spot checker)

Method: bare-photo crops (`--overlay none`) at zoom 12-50 plus labelled overlay crops (vias / pads only, no
nets), all in `work/A/views/spots/`; numbers from `measure.py` (`edges`, `width`, `level`, colour channels
`--ch r/g/b/s`). Two small helper scripts in the scratchpad (`spots/perp.py`, `spots/vgap.py`) only batch
`measure.py edges` profiles at stations I chose (perpendicular to a trace / along a fixed axis); no
thresholding, region or connectivity extraction. Levels are grey 0-255 medians; "thr" is measure.py's Otsu
threshold. Did not read `A/netlist/`, `A/reviews/`, `A/decisions/`.

| # | Layer | Place | Verdict | Confidence |
|---|---|---|---|---|
| 1 | In2.Cu | (343.5, 282) VU023 - VL003 | **joined** | medium |
| 2 | In2.Cu | (454.5, 411) VU016 - VL008 | **joined** | medium-high |
| 3 | In2.Cu | VU047 - VL065 at (598, 289), x 620.5 y 520-546, (516, 689) | **joined** | high |
| 4 | F.Cu | (209, 395.5) X1.3/C21.1 - U2.C1 | **joined** | high |
| 5 | F.Cu | (123, 369) X1.1 - C20.2 | **joined** | high |
| 6 | F.Cu | x 117-138, y 643-655 VL049 - VL058 | **not joined** | medium-high |
| 7 | In3.Cu | (222, 664-666) VU017 - VL055 | **joined** | high |
| 8 | In3.Cu | (248, 635) VL024 - VL029 | **joined** | high |
| 9 | In3.Cu | (409-417, 569) VU082 - VL044 | **joined** | medium-high |
| 10 | In4.Cu | (172, 698), (187, 674) VL058 plane - VL034/VL066 plane | **joined** | high |
| 11 | B.Cu | y 75-76, x 243-278 VU009 - VU062 | **joined** | high |
| 12 | B.Cu | (514, 343) VU067/VL017 trace vs VU066/VL016 trace | **not joined** | high |
| 13 | B.Cu | top edge, R9.2-C3.2 trace vs C25.1, C25.2, R8.1, C3.1 | **not joined** (separate from all four) | high (C3.1: medium-high) |
| 14 | B.Cu | (280.5, 298), (281, 323) copper from C19.1 | goes straight up as one trace to a T with the y ~266.5 trace; **not joined** to the pours either side | high |
| 15 | B.Cu | x 135-142, y 647-654 L27.1 - VL058 | **joined** | high |
| 16 | B.Cu | x ~559, y 313-360 R3.1..R3.4 | **joined** (all four, one strip) | high |

## 1. In2.Cu (343.5, 282): VU023 - VL003 -- joined (medium)

- Crops `s1_wide*.png`, `s1_z.png` (zoom 18), `s1_zz.png` (zoom 50), `s1_route.png`.
- The vertical trace x 341.07-345.22 (`width In2.Cu 342.5 275 --angle 0`: 4.14 mil) has one **round dark dot**,
  diameter ~4.5 mil by eye (x ~340.2-344.9, y ~280.0-284.4), sitting slightly left of the trace centre.
- `level` (r 1): dot 140 = laminate (139 / 140 beside the trace); trace copper 220 / 221 above / below.
- Horizontal `edges` every 0.5 mil (thr ~181): copper full width 341.26-345.05 at y <= 280.0 and y >= 285.0;
  y 281.0: only 344.42-345.09; y 281.5: 344.70-344.98; y 282.0-283.0: no light at all; y 283.5: 344.64-345.11.
  Along the axis (x 344.0) the dark run is 280.62-284.03 (3.4 mil); at x 343.7 280.45-284.24 (3.8 mil).
- So the copper is fully dark for ~1.5 mil and mostly dark for ~3.5-4 mil. Why I still read it as joined:
  the dark area is a **disc** (convex), slightly wider than the trace and spilling 0.5-1 mil over the left
  edge onto laminate, with a faint light sliver left at the right edge; two trace ends facing each other would
  leave a gap with convex copper ends (bow-tie / rectangular dark shape), not a round hole. The trace edges
  carry on at the same x (341.26 / 345.05-345.13) on both sides, and the gap is below the ~4-5 mil of a real
  clearance. No hole on any other layer there (`holes` 335-350 x 274-290 on all 6 layers: none; In1 / In4
  plane at the spot is copper, 216 / 223). Reads as a grinding pit or particle, not a design break.
- Doubt remains because the copper really is absent in the photo over ~1.5-3.5 mil; if anyone else reads it
  as a break, treat it as "cannot tell" rather than as a confirmed gap.

## 2. In2.Cu (454.5, 411): VU016 - VL008 -- joined (medium-high)

- Crops `s2_lab.png`, `s2_z.png` (zoom 18), `s2_zz.png` (zoom 40).
- The trace has a small **jog**: left part y 408.6-412.3 (x 446-452), right part y 409.7-413.8 (x 456-462)
  (`edges` vertical profiles). The neighbouring trace (y 396.1-399.2) and the plane edge (y ~419.0) do not
  shift at x 455, so it is not a photo seam; the right part has a 45-degree chamfer at its lower left corner,
  as a short 45-degree link would.
- A **thin straight dark line** runs diagonally through the jog, from ~(452.2, 412) to ~(456, 409.5), and
  continues faintly into the laminate above the trace: a scratch. Its width along y=411.5 is 0.50 mil, along
  y=412 0.89 mil, y=411 2.0 mil, y=410.5 1.5 mil (horizontal `edges`; the line is at ~45 degrees, so its true
  width is ~0.4-1.4 mil). Vertical profiles x=453 / 454 show copper on both sides of it (453: light
  408.5-410.9 and 411.6-412.1; 454: 409.2-410.5 and 411.3-412.4).
- `level` (r 0.6): (454, 411.8) 219 = copper; on the line 131-171; laminate 140; trace 226-244.
- No clean gap of clearance size anywhere; joined.

## 3. In2.Cu VU047 - VL065 -- joined at all three places (high)

Route followed by eye (`s3_route.png`, `s3d_lab.png`, `s3e_lab.png`, `s3f.png`, `s3g.png`, `s3h.png`):
VU047 pad -> down x ~611 -> 45-degree to x ~598 at y ~240 -> down x ~598 -> 45-degree at y ~343 to x ~620 at
y ~368 -> down x ~620 -> 45-degree near y ~660 -> left along y ~689 -> up-left to VL065's pad. Copper along
the whole route at the crop zooms used; the three named places:

- **(598, 289)** (`s3a_z.png`, `s3a_zz.png` zoom 40): trace x 596.7-599.6 (2.7-2.9 mil). Along the axis the
  copper dips every ~4.3 mil (280.9, 284.8, 289.3, 293.9; each 0.5-1.2 mil long) -- grinding marks; the one
  at 289.3-290.0 has level 157-161 (copper 226, laminate 125). Right edge carries on at x 599.6; cross
  profiles at y 289.5 / 290 still find light pieces. Not a gap.
- **x ~620.5, y 520-546** (`s3b_z.png` zoom 20): cross profiles at y 515..548 all find the trace
  (left edge 618.4-619.1, right edge 620.1-622.2). Along x 619.6 / 620.0 dips at 521.8-523.3, 526.7-528.1,
  542.0-543.1 (1.0-1.5 mil), at diagonal grinding bands that cross the neighbour trace (x ~609) too; level in
  a dip 163-175 vs laminate 132-139, copper 190-211. Joined.
- **(516, 689)** (`s3c_lab.png`, `s3c_z.png` zoom 24): trace y 687.7-691.1; plane below starts at 698.1
  (laminate gap 7 mil, level 139). Along the trace (y 688.5-690.6) only short dips of 0.1-1.3 mil (vertical
  grinding striations); the longest, at x 515-516, is 1.0 mil. Joined.

## 4. F.Cu (209, 395.5): X1.3/C21.1 - U2.C1 -- joined (high)

- Crops `s4.png`, `s4_lab.png`, `s4_z.png` (zoom 24), `s4_wide.png`.
- The trace runs y ~394.3-396.4 between x 202 and 219. A brownish stain lies along its lower edge (x 203-214),
  so the thresholded width is only 1.3-2.1 mil there (x=209: 394.61-395.94, x=204: 394.31-396.40).
- Along y=395 from x 201 to 218: no edge at all (continuous copper); level (209, 395) 210, laminate 80-89.
  The stain runs lengthwise, it does not cross the trace. Joined.

## 5. F.Cu (123, 369): X1.1 - C20.2 -- joined (high)

- Crops `s5.png`/`s5_lab.png`, `s5_z.png` (zoom 20).
- A straight strip x ~121.9-124.3 (2.3-2.6 mil; `edges` at y 361..370.5) from X1.1's lower edge to C20.2's
  upper edge. Vertical profiles at x 122.5, 123.3, 124 from y 355 to 378: **no edge** (copper all the way).
- A diagonal scratch crosses it at y ~369: level there 171 (median), still above thr 156; copper 235,
  laminate 79-83. Joined.

## 6. F.Cu x 117-138, y 643-655: VL049 - VL058 -- not joined (medium-high)

- Crops `s6.png`, `s6_lab.png`, `s6_z.png` (zoom 24), and `s6_mask.png` (F.Mask).
- The grey patches are **not copper by colour and brightness**: patches grey 151-175, R 111-140,
  G 168-190, B 167-186, saturation 67-88 (cyan tint, R ~55 below G/B); copper on the same photo (via rings,
  pads) grey 203-220, R 205, G 227, B 221, saturation ~25 (neutral); laminate grey 60-96. The patches have
  soft blobby outlines, no straight edges or constant width.
- On F.Mask the same area (x ~117-142, y 643-660) is bluish-white all round both vias, including places where
  F.Cu is plain laminate (e.g. (137, 650)); the patches lie inside that area, so they look like remnants of
  that coating / ink, not copper.
- Even counting the patches as copper there is no chain: ring of VL049 -> left patch: dark 2.6-2.8 mil
  (`edges` (125,640)-(117,650): 123.10,642.37 -> 121.49,644.39; (124,641)-(119,647): 2.76 mil);
  left patch -> VL058 ring: dark 1.4-1.5 mil ((119,650)-(126,658)); middle patch (126-133, 649.5-652.7) ->
  VL058 ring: dark ~1 mil (x=129: 652.71 -> 653.72; x=130: 652.74 -> 653.71) and separated from VL049 by a
  5.7 mil laminate island (x=129: 644.13 -> 649.79); right side x=134.5: all dark from 641.5 to 657.2.
- Verdict: no copper joins VL049 and VL058 on F.Cu.

## 7. In3.Cu (222, 664-666): VU017 - VL055 -- joined (high)

- Crops `s7_lab.png`, `s7_z.png` (zoom 24), `s7_zz.png` (zoom 50).
- Perpendicular `edges` profiles every 1 mil along the 39-degree trace from (208, 654) to (236, 676.7)
  (`perp.py`): thresholded width ~3.5 mil, narrowing to 2.1 / 1.2 / 1.6 mil at (219.7, 663.4) / (220.4, 664.1)
  / (221.2, 664.7), back to ~3 mil from (222.0, 665.3). Light found at every station.
- The narrowing is a dimmer, pinkish-brown **stained** stretch (level 150-167 vs copper 191-236, laminate
  109-113); at zoom 50 both edges of the beige band run straight through it with the same spacing. Joined.

## 8. In3.Cu (248, 635): VL024 - VL029 -- joined (high)

- Crops `s8_lab.png`, `s8_z.png` (zoom 24).
- Vertical trace x ~245.6-249.3 (2.3-3.7 mil wide at threshold, found at every y from 624 to 646, `perp.py`).
  At y 635-637 a
  sub-mil dark speck in the middle (cross profile y=635: light -0.96..-0.19 and +0.30..+1.21 about x 247.3);
  copper continues on both sides of it. Level at (247.3, 636) 156 (dim), 634: 172, 638: 184; copper 198-225,
  laminate 113-120. Joined.

## 9. In3.Cu (409-417, 569): VU082 - VL044 -- joined (medium-high)

- Crops `s9_lab.png`, `s9_z.png` (zoom 24), `s9_zz.png` (zoom 45).
- Horizontal trace y ~567.2-570.8; over x 409-417 it is **dim** (grey levels 131-168 against copper 179-238
  and laminate 115-140), and thresholded profiles break up there.
- Colour separates it from laminate: in the dim stretch R >= G (e.g. (413, 568.5) R 154 / G 141,
  (416, 568.5) R 146 / G 144), while laminate has G > R by 16-27 ((413, 563) R 122 / G 149, (413, 574)
  R 106 / G 122, (405, 564) R 115 / G 139). Cross sections in R-G at x 413 / 415 / 416 show a band of
  positive R-G at y ~567.7-570.7 / 568.3-570.5 / 568-571, i.e. the trace position, with the lower half
  brighter (R 150-171).
- At zoom 45 the beige band and its lower edge run straight through; a darker grey speck sits in its upper half
  at ~(414.5-416, 567-568). Dim copper, no clean gap. Joined.

## 10. In4.Cu (172, 698), (187, 674): VL058 plane - VL034 / VL066 plane -- joined (high)

- Crops `s10_wide.png`, `s10_board.png`, `s10a_z.png` (zoom 16), `s10b_z.png` (zoom 18).
- VL058 is joined to plane copper. Going right, its plane area is bounded above by the split line at y ~638
  and the VL055/VL061 anti-pads; it reaches the rest only through the two necks named:
  - **(187, 674)**, between the VL068 and VL061 anti-pads: copper 183.84-189.95 on the line between the via
    centres (6.1 mil); horizontal profiles y 670-678 each one light band (y 674: 183.61-190.17); a profile
    along the channel (181,667)-(193,682) has no edge at all.
  - **(172, 698)**, between VL068's anti-pad and the plane pull-back: copper 694.17-702.60 at x 172
    (8.4 mil; 165: 692.2-702.3, 180: 691.0-703.2); horizontal profiles y 696 / 698 / 700 from x 140 to 215:
    no edge.
- The bottom strip continues to the right: profiles y 697 and 699 from x 200 to the corner (~591) have no
  edge, and VL066 (570.4, 670.3) sits in that copper (joined, no anti-pad), as does the area with VL034.
- Only thin scratches cross the necks. Joined.

## 11. B.Cu y 75-76, x 243-278: VU009 - VU062 -- joined (high)

- Crops `s11.png`/`s11_lab.png`, `s11_z1.png` (zoom 40).
- Trace y ~74.1-77.2, width 2.4-3.4 mil every 2 mil from x 240 to 280 (`perp.py`). Along y 75.3 and 76.6 from
  x 236 to 282: no edge. Only a 0.4 mil dark speck at (243.8-244.2, 76.0) and small dips on the upper edge
  near x 271-276. Joined.

## 12. B.Cu (514, 343): VU067/VL017 trace vs VU066/VL016 trace -- not joined (high)

- Crops `s12.png`/`s12_lab.png`, `s12_wide.png`, `s12_z.png` (zoom 36).
- Two parallel traces, x ~507.3-511.0 and ~517.0-520.4. Gap between them (horizontal `edges`):
  y 335 511.14 -> 517.06 (5.9 mil), y 352 510.82 -> 516.81 (6.0), y 355 511.08 -> 517.05 (6.0).
- At y 340-350 several thin, **curved, grey-green** strands lie across the gap (light runs of 0.2-1.9 mil in
  the profiles; level 157-165 vs copper 227-240, laminate 75-107). They also lie on the laminate left of the
  left trace (~503-507, 338-343) and right of the right trace (~520-523, 360-368): fibres / scratches lying on
  everything, not copper. Not joined.

## 13. B.Cu top edge: R9.2 - C3.2 trace vs C25.1, C25.2, R8.1, C3.1 -- not joined (high)

- Crops `s13_wide.png`, `s13_left.png`, `s13_r92.png`, `s13_c32.png`, and zoom-28 crops `s13_c251.png`,
  `s13_c252.png`, `s13_r81.png`, `s13_c31.png`.
- The trace leaves R9.2's right side, goes 45 degrees up to y ~25-28, runs along y 24.4-28.6 and comes down
  45 degrees onto C3.2's upper left corner (joined to R9.2 and C3.2).
- Gap trace -> pad top, vertical `edges` every 1 mil over each pad (`vgap.py`, trace lower edge 27.7-28.7):
  - **C25.1**: 3.5-4.6 mil (min 3.50 at x 355: 28.48 -> 31.98; x 345: 3.83, x 350: 4.21).
  - **C25.2**: 3.75-4.5 mil (min 3.75 at x 384: 28.38 -> 32.13); at x 397 an isolated 0.2 mil speck at 31.14
    (2.98 mil from the trace).
  - **R8.1**: 3.3-4.3 mil (min 3.29-3.32 at x 422-423: 28.25 -> 31.57); at x 420 a 0.1 mil speck at 30.81
    (2.5 mil from the trace).
  - **C3.1**: 3.4-4.5 mil, except **2.65-2.76 mil at x 494-495** where the pad edge has a light bump
    (28.14 -> 30.86, 27.95 -> 30.71); the dark band is continuous along the whole pad (`s13_c31.png`).
  - (Not asked, same row: R8.2 3.7-4.5 mil, min 3.67 at x 463: 28.15 -> 31.82; an isolated 0.4 mil speck at
    (465, 29.9-30.3), 1.9 mil below the trace.)
- No copper crosses any of these gaps; the specks are isolated. Separate from all four pads.
- Also noted (not asked): the pour at the top left (y < 27, x < 336) is separate from the trace's rising
  45-degree part by a dark band of ~6.5-7 mil (`edges` (326,16)-(334,28): 329.51,21.26 -> 333.36,27.03).

## 14. B.Cu (280.5, 298), (281, 323): copper from C19.1 -- one trace up to the y ~266.5 trace (high)

- Crops `s14.png`/`s14_lab.png`, `s14_a.png`, `s14_b.png` (zoom 24), `s14_up.png`, `s14_top.png`.
- From C19.1's top edge a single trace runs straight up along x ~280.8 (left edge 278.9-279.9, right edge
  282.2-282.8, width 2.7-3.6 mil at every y 272..338, `vgap.py` horizontal profiles every 3 mil) and ends in a
  **T-junction** with
  the horizontal trace at y ~265-268 (x ~257 to ~305), with small fillets at the junction (`s14_top.png`).
- Along x 280.2 and 281.8 from y 262 to 345: no edge (continuous; only a 0.7 mil speck at (281, 297.6-298.3)).
- Separated from the copper either side by laminate channels: left 5.6-8.1 mil (y 290: 273.40 -> 278.99,
  y 287: 273.79 -> 279.50, y 293: 270.97 -> 279.09, y 323: 272.07 -> 279.86), right 6.5-7.8 mil (y 320:
  282.62 -> 289.13, y 299: 282.63 -> 289.68, y 323:
  282.53 -> 289.69); wider near the top. Not joined to either pour, nor to VU063 / VU064.

## 15. B.Cu x 135-142, y 647-654: L27.1 - VL058 -- joined (high)

- Crops `s15_lab.png`, `s15_z.png` (zoom 30).
- A wide copper neck from VL058's ring up to L27.1's left side: copper x=138.5 646.68-655.73 (9.0 mil),
  x=140 646.28-654.04 (7.8), x=141.5 645.90-653.61 (7.7). Horizontal profiles y 649 / 651 / 653 are light
  from the VL058 ring (135.4 / 133.0 / 127.4) to x 150 inside the pad, with no edge between them. Level
  (138, 651) 235, pad 225, laminate 86. Slightly yellower than the pad but solid with clean edges. Joined.

## 16. B.Cu x ~559, y 313-360: R3.1 .. R3.4 -- joined (high)

- Crops `s16.png`, `s16_lab.png`.
- One vertical strip joins all four pads: along x 558.5 and 559.5 copper with no edge from y 309.6 (R3.4 top)
  to 364.8 (R3.1 bottom). Neck widths (horizontal `edges`): R3.4-R3.3 557.6-561.0 (3.0-3.4 mil),
  R3.3-R3.2 557.7-561.2 (3.3-3.5), R3.2-R3.1 557.5-560.8 (2.8-3.3). Only a 0.6 mil speck at
  (560.5, 352.4-353.0). R3.3 also has a trace going left to the pour at y ~327-333. Joined.
