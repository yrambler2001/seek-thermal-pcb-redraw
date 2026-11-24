# Board D, step 5: F.Cu tracks, south area -- independent review (reviewer rs, 2026-11-24)

Shared build only (`items.py`, `view.py`, `measure.py`, `trackcheck.py`; no `--work`, no `draw.py`). I did not open the
track decision files, the drafters' reports, other reviews or the netlist readings. Box: x 0-645, y 600-935 (mil). F.Cu
offset 0, so raw = design for widths and gaps. "off" = photo centreline minus drawn centreline, measured across the
track (+ = right / down, or along +45 deg for diagonals). Noise: 0.5 mil.

**Tracks in the box (drawing):** TFS001-TFS019, TFN014, TFN015, and the parts of TFM011 (J3_13) and TFM012 (J3_11)
with y > 600. No drawn track crosses the box with both ends outside it.

**Method.** The whole box in 100-110 mil tiles at zoom 7 with the overlay, dense spots at zoom 10-20 (U3's bottom
pins, U7 top and bottom, the USB_DP_CONN bend, VL059 / R24.1 / C1.2, C1.1 / VL072, FB2.1 / VL074, U7.8's neck, the
area (a), the P1 feeds). **326 automatic cuts** across every drawn segment, every 4 mil along it, at points taken from
the drawing (`measure.py cut --len 10`, a batch of single cuts; points inside lands / rings left out), plus **~190
targeted cuts** (1-mil spacing at bends, links, necks, jogs and every clearance spot; `cut --dark` for gaps;
`circle` and 5-15 deg ray scans on the via rings). Free cuts: median |off| 0.12, p90 0.34; the 9 above 0.5 are all at
a flare / junction / scratch or listed below.

## Summary

- **wrong: 0. doubtful: 2** (the cause of the 0.8-mil drift at the VL075 -> P1.B12 jog; VL068's ring cut back towards
  the VIN trace). **ok: 12 judged places** (below), plus every track checked and found right.
- No missing trace, no extra track. trackcheck (`--box 0 600 645 935`): 16 groups joined, g01 open (the GND pour, zones
  step), g05 "not drawn yet" (the VL057 area and U7.8, see (b)), **0 EXTRA JOIN, 0 loose**.
- Widths: every class fits (thin 2.9-4.4 raw, mid 6.9-8.2 narrowest, wide 8.7-10.0; links / merges by their narrowest
  reading).

## Findings

### Doubtful

**D1 -- the jog of VL075 -> P1.B12 (TFS014, USB_GND_CONN, wide) at y ~798 (place e).** The drawing has a 0.81-mil
45-deg jog at y 797.6-798.4 (x 210.45 above, 211.26 below). Photo (`cut F.Cu --angle 0 --len 7`, every 1 mil, y
784-814): the centre drifts **gradually**, not in a step: 210.2-210.3 (y 784-788), 210.4-210.6 (789-793), 210.7-210.95
(794-799), 211.1-211.3 (800-805), 211.3-211.5 (806-814). Both trace edges and both neighbouring pour edges drift with
it (`edges`, y 770 -> 830: pour edge 197.9 -> 198.4-199.4, trace 205.6-206.0 / 214.8-215.3 -> 206.2-206.9 /
215.7-216.5, area (a) edge 222.7-222.9 -> 223.3-223.8), while the VBUS run at x 270.35, 60 mil to the right, does not
move (off -0.32..+0.32, median -0.01, over y 800-889). A designed jog would be sharp; a gradual 1-mil drift of everything around one
trace looks like a local stitching seam / distortion, but pour edges follow their trace, so this cannot be decided from
the photo. Either way the drawing is within the noise: drawn minus photo at every cut y 784-814 is -0.4..+0.4, the long
runs on both sides have med off +0.01 (n 9, w 8.83-9.87) and +0.03 (n 19, w 8.82-9.87). **Suggestion: keep as drawn.**
(The via VL075 is at x 209.8 and P1.B12 at 211.26, so some offset between the two ends exists in any case.)

**D2 -- VL068 (J3_23) ring cut back on its W side, beside the VIN trace TFS006/1 (x 168.5, mid).** Ray scan from the
via centre (184.9, 694.4), every 5 deg: 175-195 deg read 7.18-7.42, while 150-170 / 200-215 deg read 7.66-8.40 and the
whole ring fits d 15.74 (`circle`). The W side reads like a flat about 0.6-0.7 inside the round ring (zoom 20 crop:
straight edge from y ~690 to ~699). Profile through the centre towards W (`cut --angle 180 --len 18`): ring edge 7.18,
photo gap **5.55**, track edge at 12.72 (drawn 12.70: the track is right). Drawn: ring 7.91, gap **4.79**. Whether this is
a fab trim (as on the inner layers) or a local reading effect cannot be decided here; the track needs no change.
**For the orchestrator:** the DRC pair VIN / VL068 (4.79 drawn) is 5.55 on the photo. Weaker cases of the same kind
(no clear flat, about 0.35-0.55 below the ring's own mean) in the table below: VL060 N, VL043 W.

### OK (places the brief asked about, and other judged places)

**(a) Copper area at x 222.8-258.2, y 771.8-882.9 -- a floating island.** It touches no pad and no via: gap 7.5-7.9 to
the USB_GND_CONN trace on its left (`edges` y 790 / 840 / 870: 215.3-216.0 -> 222.8-223.8), 7.2-7.7 to the VBUS run on
its right (258.0-258.2 -> 265.4-265.7), ~7.5 to the VBUS diagonal and VL078's ring at its top-right, and 8-10 to the
finger row below (bottom edge 881.5-882.9, P1.B11 / B10 tops at 890.8-891.5; `edges` at x 226 / 235 / 245 / 255).
Same brightness as the GND pour (`level` 232 vs 237). Most likely a piece of the GND pour cut off by the VBUS and
USB_GND_CONN traces and kept by the original's CAM (dead copper). Report only: for the zones step (KiCad removes
unconnected islands unless told to keep them).

**(b) U7.8's neck (x 251-257, y 689-697) -- part of the area, not a trace.** It is the area's single short link onto
U7.8, between two dark relief notches (x 242-251 and 257-266, y 688-697): narrowest 5.90-6.26 at y 692-695, centre x
253.87-253.95 (U7.8 centre 253.66), 7.7 at y 690, 9.3 at y 697 (`cut --angle 0 --len 8`, y 687-698). About 6 mil long,
from a pour piece to a land: a pour spoke. The area itself (x 241.2-271, y ~595-697, VL057 solid inside, left edge
241.2-241.5 measured y 648-680) is a pour piece. **Leave it undrawn for the zones step**, but the zone must keep this
~6.0-wide neck (or join U7.8 with a single N spoke of that width): it is the only F.Cu link of U7.8 to VL057 (trackcheck
g05 "not drawn yet"). If the orchestrator prefers a track: w 6.0 measured (between thin and mid), from U7.8 up to the area.

**(c) R24.1 - VL059 and VL059 - C1.2 (TFS018 / TFS019, GND, mid).** VL059 has **no relief of its own**: the pour is
solid all round it (W and E connections wider than 24, `cut --angle 0` at y 670-672). The dark notches belong to the
lands: R24.1's relief (W and E spokes 5.99-6.30 wide at y 642.2, `cut --angle 90` at x 133-137 / 163-166) and C1.2's
(no W / E spoke at all: dark from y 672.6 to 720 at x 135-137 and 163-166). So the N link is R24.1's S spoke and the S
link C1.2's N spoke, both ending on VL059; for C1.2 it is the **only** link to GND. Solid necks, so drawing them as
tracks is right. Narrowest: N 8.06-8.17 (y 654-655), centre x 149.77-149.91 (drawn 149.9) -> mid (upper end); S
6.91-7.14 (y 675-678), centre 149.70-150.06, mean 149.93 (drawn 149.5: -0.43, below noise) -> mid. Both classes right.

**(d) The diagonal of U3.3 -> U7.6 (TFS009/3, x+y 915.0).** 20 cuts at 1-mil spacing (`cut --angle 45 --len 4`): x
289.4-300.4 read x+y 914.40-914.78 (mean ~914.55), x 301.4-307.4 read 915.36-915.70 (mean ~915.6): a **step** of ~1.0 in
x+y (0.7 perpendicular) between x 300.4 and 301.4 (y ~614), each half straight. The parallel USB_DM_SW diagonal (x+y
903.38) does not step at that y (903.2-903.6 over x 281.5-296). Real tiny jog or a local seam: not decidable; the drawn
line lies -0.42..+0.49 perpendicular from every reading, so **ok as drawn**. Widths 3.37-4.37 (thin).

**(f) Bend of U7.2 -> VL076 (TFS011/5-7, x 318-327).** Vertical cuts every 1 mil (`cut --angle 90`): photo centre y
756.41 (x 314-316), 756.72, 757.25, 757.91, 758.55, 759.43, 760.08, 760.40, 760.60 (x 317-324), 761.0 (x 325-326): a
smooth S-curve whose steepest part (x 319-322) is ~40-45 deg. The drawn 45-deg step (318.21, 756.41) -> (322.8, 761.0)
is centred on the curve (midpoints within 0.3); the knees deviate 0.74 (x 318) and 0.6 (x 323). Any single 45-deg step
leaves >= 0.6 at the lower knee (the photo reaches 761.0 only at x 325); starting the diagonal at x 318.0 would bring
the upper knee from 0.74 to 0.59 -- not needed. **ok** (the "curves become 45-deg steps" rule). The other bends of
TFS010 / TFS011 (cuts every 0.5-0.75 mil): within -0.49..+0.41 vertical, i.e. <= 0.35 perpendicular on the diagonals.
**Ends:** TFS011 leaves U7.2 at its bottom-left corner: the photo trace centre is 287.15-287.4 and its left edge
285.5-285.7 at y 751-752, i.e. the trace really sticks out of the land's left edge there; U7.2's left edge above y 750
reads 286.6-287.3 (no copper outside it), so ending the track near the land's bottom (751.4) instead of at the axis
point nearest the centre (751.4 vs 741.0) is right. TFS008 enters U7.7 at its top-right corner (flare y 684-688, then
the land: U7.7 reads 10.0-10.4 wide, right edge 281.3-281.4 at y 690-698, both sides wider than drawn 9.75 -- a land
reading, step 8a); the end at (280.3, 685.0) is right. TFS009 enters U7.6 at its top-left (centre 288.3-288.5 above y
682); end on the axis at (288.4, 695.35), ok. TFS010 leaves U7.1's bottom-right; ok.

**(g) C1.1 - VL072 link (TFS007, VIN, wide).** No neck: the land (right edge 160.1) and the ring (left edge 160.6)
merge over 14.2-14.8 (`cut --angle 90 --len 14`, x 159-161, centre y 727.2-727.3; drawn 726.75). Wide class right.

**O1 -- small step on the two U3 -> U7 verticals near y 662.** TFS008/4 (x 280.3) reads 280.47-280.70 at y 650-660 and
279.73-280.32 at y 662-682; TFS009/4 (x 288.4) 288.35-288.69 / 287.94-288.23; the VL057 area's right edge also moves
from 270.9 to 270.4 there, its left edge (241.2) does not. Most likely a local seam. Drawn at the average: off -0.59..+0.42
(TFS008/4, med +0.17), -0.46..+0.35 (TFS009/4). ok.

**O2 -- J3_11 (TFM012/1, x 405.23) reads right of the drawing** by +0.28..+0.47 at y 600-623 (median of the whole run
y 530-623: +0.34, n 23; at VL043 the profile puts it +0.47). Below noise, systematic; ok.

**O3 -- J3_13's jog TFM011/4 ((365.97, 613.87) -> (369.41, 617.31)).** Photo (cuts every 1 mil): x 366.0 to y 613, 369.4
from y 620, the transition rounded (366.6 / 367.2 / 368.0 / 368.5 / 368.7 / 369.1 at y 614-619); knees 0.5 (y 614) and
0.68 (y 618). Same rounding as (f); ok.

**O4 -- small notes on ends (no photo difference).** TFS006 ends at (202.2, 652.04) inside FB1.1 although its diagonal
passes FB1.1's centre within 0.01 (x-y -449.84 vs -449.85): by the "Ends" rule it could end on FB1.1 itself. Sub-mil
cases of the same kind: TFS018 0.4 from VL059's centre, TFS019 0.65 from C1.2's, TFS016 0.5 from R24.2's, TFM012/3 0.31
from VL060's. Optional.

**O5 -- the two J1 links (TFN014 VL051 -> J1.9, TFN015 VL055 -> J1.10, wide).** The rings overlap the round lands (no
neck; the merged copper is >= 14 wide at x 523-526); the drawn tracks lie inside the photo copper. ok.

**O6 -- single spots:** TFS015 at y 881.2 reads 6.94 / off -1.17 (one dark speck; 9.0-9.6 at y 876-890); the VBUS run at
the U7.9 / U7.10 link junctions (y 714-734) and the traces at the FB1.1 / FB1.2 flares read wide / off-centre (flares).
Not findings.

## Checked and found right (per track; free cuts every 4 mil, then targeted cuts)

| track | net | class | cuts | off (median / max abs) | photo width (raw) |
|---|---|---|---|---|---|
| TFS001 FB1.2 -> U3.1 (part y > 585) | VBUS | mid 7.4 | 4 | +0.08 / 0.23 | 6.94-7.47 |
| TFS002/1-3 FB1.2 -> VL078 | VBUS | wide 9.4 | 39 | +0.06 / 0.33 (junctions and flare left out) | 9.06-10.02 |
| TFS003 VL078 -> P1.B9 | VBUS | wide | 27 | +0.00 / 0.32 | 8.97-9.95 |
| TFS004 / TFS005 U7.9 / U7.10 -> trunk | VBUS | mid | 9 + 9 | -0.11..+0.32 | 7.41-7.76 / 7.20-7.56 |
| TFS006 VL072 -> FB1.1 | VIN | mid | 15 | +0.04 / 0.30 | 7.15-7.75 |
| TFS007 C1.1 -> VL072 | VIN | wide | 13 | merge, see (g) | 13.8-14.8 |
| TFS008 U3.2 -> U7.7 (y > 597) | USB_DM_SW | thin 3.5 | 23 + 20 | +0.14 / 0.59 (O1) | 3.35-3.92 |
| TFS009 U3.3 -> U7.6 (y > 597) | USB_DP_SW | thin | 23 + 20 | see (d), O1 | 3.33-4.37 |
| TFS010 U7.1 -> VL077 | USB_DM_CONN | thin | 12 + 32 | -0.05 / 0.49 (knees) | 3.29-4.36 |
| TFS011 U7.2 -> VL076 | USB_DP_CONN | thin | 14 + 30 + 14 | +0.10 / 0.74 (bend, f) | 3.12-4.35 |
| TFS012 FB2.1 -> VL074 | USB_GND_CONN | wide | 17 | +0.1 / 0.56 (link) | narrowest 9.45 (vertical part y 738-739), 9.9-10.9 diagonal |
| TFS013 VL074 -> P1.B1 | USB_GND_CONN | wide | 29 | +0.12 / 0.43 | 8.73-9.67 |
| TFS014 VL075 -> P1.B12 | USB_GND_CONN | wide | 30 + 31 | +0.02 / 0.37 (D1) | 8.82-9.87 |
| TFS015 VL079 -> P1.B4 | VBUS | wide | 24 + 15 | +0.10 / 0.27 (O6) | 8.91-9.70 |
| TFS016 VL047 -> R24.2 | BUCK_FB | thin | 10 | +0.05 / 0.24 | narrowest 2.93-3.27 |
| TFS017 VL053 -> L8.1 | BUCK_SW | mid | 10 | -0.12 / 0.28 | narrowest 7.05-7.56 |
| TFS018 / TFS019 | GND | mid | 14 | see (c) | 8.06-8.17 / 6.91-7.14 |
| TFM011/3-11 (y > 600) -> VL064 | J3_13 | thin | 29 + 19 | +0.02 / 0.43 (jog O3) | 3.17-3.98 |
| TFM012/1-3 (y > 600) -> VL060 | J3_11 | thin | 25 | +0.15 / 0.47 (O2) | 3.16-4.03 |
| TFN014 / TFN015 | USB_DP / DM_CONN | wide | 13 | merges, O5 | >= 14 |

Corners checked at the photo's bend positions: all VBUS corners (640.3, 756.5, 797.95), VIN (685.7), J3_13 / J3_11 (all,
crops at zoom 7 and cuts), the USB pairs (every knee, see (f)), U3.2 / U3.3 exits (zoom 16 crop). Every segment is 0 /
90 / 45 deg except TFN014 / TFN015 (centre-to-centre inside merged copper) and TFS014/1 (a 0.65 stub inside VL075).

**Ends (item 4):** every track ends inside the land / ring the photo shows it entering; branches TFS004 / TFS005 end on
the trunk's centreline (x 228.85); TFS002 passes through VL078 as on the photo (the ring sits on the VBUS diagonal).

## Lands and via rings beside tracks (drawn gap < 5.5)

Cut through the ring / land centre towards the track, perpendicular to it (`cut --len 16-18`, light and `--dark`), plus
ray scans every 5-15 deg for the rings. Edge = distance from the drawn centre (photo / drawn).

| object | net | direction | track | photo edge / drawn edge from centre | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| VL056 | J3_7 | E (0 deg) | TFM011/5 J3_13 | 7.58 / 7.91 | 4.64 (4.66-4.96 at y 639-644) | 4.45 | round; the whole ring reads small (d 15.43 fit, rays 7.3-8.0) |
| VL056 | J3_7 | SE (45) | TFM011/6 | 7.56 / 7.91 | 4.91 | 4.56 | round, reads small |
| VL056 | J3_7 | S (90) | TFM011/7 | 7.65 / 7.91 | 4.90 | 4.66 | round, reads small |
| VL060 | J3_11 | N (270) | TFM011/9 J3_13 | 7.40 / 7.91 | 4.94 | 4.44 | reads smaller on N (rays 260-280: 7.40-7.53 vs ~7.7-8.1 elsewhere; fit d 15.58); no clear flat |
| VL060 | J3_11 | NW (225) | TFM011/10 | 7.81 / 7.91 | 4.90 | 4.67 | round |
| VL060 | J3_11 | W (180) | TFM011/11 | 7.58 / 7.91 | 4.96 | 4.47 | round, reads ~0.3 small |
| VL058 | J3_3 | NW (225) | TFM012/2 J3_11 | 7.62 / 7.91 | 5.07 | 5.04 | round (d 15.64) |
| VL065 | J3_5 | NW (225) | TFM012/2-3 (corner) | 7.63 / 7.91 | 5.22 | 5.04 | round (d 15.94) |
| VL068 | J3_23 | W (180) | TFS006/1 VIN | 7.18 / 7.91 | 5.55 | 4.79 | **cut back (flat) on W** (D2) |
| VL049 | J3_20 | ESE (22) | TFS008/3-4 corner | 8.17 / 7.91 | 5.60 | 5.49 | reads larger on that side (rays 10-30: 8.30-8.44) |
| VL054 | J3_16 | W (180) | TFS009/4 USB_DP_SW | 7.97 / 7.91 | 4.96 | 5.14 | round as drawn (rays 160-200: 7.90-8.36) |
| VL043 (y 595.1, just outside the box) | GND | W (180) | TFM012/1 J3_11 | 7.35 / 7.91 | 4.81 | 4.81 | reads smaller on W (rays 165-180: 7.35-7.38 vs 7.7-7.95); E side joins the pour |
| C1.2 | GND | E (right edge, y 685.7-699) | TFS006/1 VIN | 9.73-10.05 / 9.95 | 4.72-5.09 (mean 4.9) | 4.70 | straight, as drawn |
| U7.1 | USB_DM_CONN | E (right edge, y 745-752) | TFS011/1 USB_DP_CONN | 4.67-5.15 / 4.875 | 4.26 (y 751.4), 4.54 (y 752.4) | 4.57 (4.15 to TFS010, which runs along the land's edge) | as drawn |
| U7.6 | USB_DP_SW | W (left edge, y 687-695) | TFS008/4 USB_DM_SW (end) | 4.88-5.16 / 4.875 | 4.43-4.76 (y 683.5-685.5) | 4.88 (4.60 to TFS009's corner) | as drawn |

## DRC clearance items (item 6; offset 0, so design gap = raw)

| item | drawn | photo gap | note |
|---|---|---|---|
| J3_13 track vs VL056 (J3_7) | 4.45 E / 4.56 SE / 4.66 S | 4.64 (4.66-4.96 along y 639-644) / 4.91 / 4.90 | track centre within 0.1 (14.0 / 14.27 / 14.22 from the via vs 14.11 / 14.22 / 14.32); the ring reads ~0.3 small all round |
| U7.6 vs USB_DM_SW (TFS008/4 end) | 4.89 | 4.43-4.76 | at y 683.5-685.5 |
| J3_13 vs VL060 (J3_11) | 4.44 N / 4.67 NW / 4.47 W | 4.94 / 4.90 / 4.96 | tracks at 14.12 / 14.39 / 14.19 (drawn 14.1 / 14.33 / 14.13); ring reads 7.40 / 7.81 / 7.58 |
| J3_11 vs J3_13 tracks | 4.42 (diagonals) / 4.49 (horizontals) | 4.26-4.53 (x 364-368), 4.05-4.29 (near the corner, x 370-372), 4.18-4.52 (x 347-360) | centres: x+y 1016.76-1017.04 vs 1016.91 and 1028.26-1028.56 vs 1028.11; y 655.60-655.91 vs 655.82 and 663.67-663.87 vs 663.81 |
| C1.2 (GND) vs VIN | 4.70 | 4.72-5.09 (mean 4.9) | |
| VIN vs VL068 (J3_23) | 4.79 | 5.55 | the ring is cut back (D2) |
| USB_DM_CONN vs USB_DP_CONN | 4.15 (verticals y 751-757) / 4.68 (horizontals x 290-297) / 4.57 (diagonals) / 4.32 (horizontals x 304-314) / 5.13 (diagonals x 315-322) | 3.83-4.47 (median ~4.1) / 4.13-4.36 / 4.61 / 4.12-4.41 / 4.64-4.88 | centrelines within 0.2; the traces read 3.6-4.2 wide here, so the photo gaps are up to ~0.45 smaller than drawn (thin class is right) |
| U7.1 (USB_DM_CONN) vs USB_DP_CONN | 4.57 | 4.26 (y 751.4) / 4.54 (y 752.4) | |

Not in the list but measured: USB_DP_SW vs USB_DM_SW, drawn 4.45 (verticals below U3, y 598-603) / 4.72 (diagonals) /
4.60 (verticals x 280.3 / 288.4): photo 4.18-4.69 / 4.06-4.74 / 3.81-4.59.

## For the zones step (undrawn copper seen in the box)

1. **GND pour, west** (x ~10-200, y 600-875; g01): VL061, VL067 and VL059 solid in it; R24.1 joined by W / E spokes
   (5.99-6.30 wide, y ~642.2) and through VL059 (S neck 8.1); C1.2 joined only through VL059 (N neck 6.9-7.1); VL045's
   ring overlaps L8.2 by ~1.7 (VDD, no track needed). Clearances around L8.1 / VL053, L8.2 / VL045, VL047 / R24.2, VL069,
   VL068, C1.1 / VL072 / the VIN trace, FB1, VL073, VL075 and the USB_GND_CONN trace (pour edge x 197.9-199.4).
2. **C1.2's dead-end stub** (GND): an L-shaped piece hanging from C1.2's bottom, x 147-153 from y 701.3 down to ~709,
   foot x 140.8-153.0 at y ~709-712.6; joins nothing else.
3. **The VL057 area** (GND, g05): x 241.2-271, y ~595 (continues north past the box) to 697; VL057 solid; joins U7.8
   through the neck of (b) (5.9-6.3, centre x 253.9, y 689-697).
4. **GND pour, south-east** (x ~327-640, y 600-880): VL052, VL066, VL071 solid; U7.3 joined at its east end (neck y
   ~731-737, x 325.5-333); FB2.2 joined by one E spoke (y 720.2-727.1, ~6.9 wide, x 478-485); the band x 242-357, y
   747-880 (between the VBUS diagonal / x 270 run, the USB traces, VL076 / VL077, the VBUS x 369 run and the finger row)
   is part of it through a ~10-wide neck at x 343-357, y 768-775 (between VL076's and VL079's clearances); the strips x
   381-416 and x 441-480 (beside the USB_GND_CONN run at x 428) join it from the north.
5. **Floating island (a)**: x 222.8-258.2, y 771.8-882.9, no pad / via.
6. **Pour piece x 315-358, y ~575-643** (around VL048's clearance, continuing north beside U3.4 / U3.5, mostly outside
   this box): for the area that owns U3.

## Orchestrator's decisions (2026-11-24)

- No track changes. Kept: the 0.8-mil jog on VL075 -> P1.B12 (doubtful, within +-0.4 at every cut); the U3.3 -> U7.6
  diagonal at x+y 915.0; the U7.2 -> VL076 45-deg step; TFS006's end 5 mil short of FB1.1's centre (no difference on the
  photo).
- VL068's ring cut back flat ~0.6-0.7 facing the VIN trace (photo gap 5.55 vs 4.79 drawn): step 8, with VU008's (bga_e).
- For step 6: the floating island at x 222.8-258.2, y 771.8-882.9; U7.8's spoke to the VL057 area (its only link: the
  zone must keep it); the relief spokes listed in the review.
