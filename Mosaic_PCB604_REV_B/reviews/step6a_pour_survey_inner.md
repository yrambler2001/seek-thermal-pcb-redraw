# Step 6a: pour-rule survey, inner layers In1 / In2 / In3 / In4 (surveyor `zsi`)

Purpose: measure on the photos the rules by which the original pours / planes of the four inner layers were cut
around other-net copper (clearances, anti-pads, thermal reliefs, edge pull-back, minimum width, corners), and list
the places where one rule per layer would not reproduce the photo. Measurements only; the values at the end of each
layer are a proposal. The orchestrator decides.

## Method

- Every number comes from `measure.py` (layer and command given in each table) at spots chosen by eye on
  `view.py` crops (quadrant views at zoom 2.5-3 with `--labels`, then 9-18x crops). Small helpers only batched
  `measure.py` calls at points I chose (radial `edges` from a via centre, `cut` / `width` at listed points, `circle`
  at via centres); no thresholding, region or contour extraction of my own.
- Thresholds: `circle` and `width` with Otsu where it worked; radial and tangential scans with a fixed threshold
  at the mid-level of the layer (In1 182-183, In2 175, In3 163, In4 170; printed laminate / copper levels:
  In1 ~125-160 / 215-235, In2 ~111-145 / 213-235, In3 ~100-125 / 200-230, In4 ~95-115 / 225-240). On these
  steep edges a fixed threshold changes widths by < 0.1 (step 5a).
- Radial scans: `measure.py A edges LAYER` from r 4-5 to r 20-40 along a ray from the via centre (items.py
  centre); crossings are given as radii (d = copper -> dark, u = dark -> copper). Spokes: `measure.py A cut` across
  the spoke at r 11 / 12.5 / 13.5 (tangential profile).
- **Corrections** (step 5a reading offsets; inner layers read copper 0.5 wider; In1 / In4 have no measured offset,
  the inner offset is used **provisionally** there):
  copper width (spoke, neck) = raw - 0.5; gap between two copper edges = raw + 0.5; diameter of a dark disc
  (anti-pad, relief) = raw + 0.5; radius of a dark disc = raw + 0.25; pull-back (one copper edge to the outline)
  = raw + 0.25.
- Inner layers have **no SMD lands**, so "clearance to lands" and item 2 (cut-out shape around rectangular lands)
  do not apply on any of the four layers. The only non-via item through the inner layers is H1 (GND).
- Units mil, board coordinates (origin top-left of the outline, y down). Angles: 0 = +x (east), 90 = +y (south).

---------------------------------------------------------------------------------------------------------------

## In1.Cu (GND plane)

The whole layer is one solid GND plane. Other-net items: 113 unflashed vias (anti-pads) only. No tracks, no other
pours, no islands. H1 is GND and joins by a thermal relief. Every GND via joins solid.

### In1-1 Clearance: anti-pads of unflashed vias (`measure.py A circle In1.Cu X Y --rmax 20`, Otsu)

| via | x | y | anti-pad d raw | corrected (+0.5, provisional) | rms px |
|---|---|---|---|---|---|
| VU002 | 563.1 | 45.1 | 26.18 | 26.68 | 3.4 |
| VU007 | 422.5 | 59.7 | 26.61 | 27.11 | 2.8 |
| VU011 | 359.5 | 67.0 | 26.01 | 26.51 | 2.6 |
| VU022 | 486.7 | 127.9 | 26.24 | 26.74 | 2.2 |
| VU033 | 170.7 | 162.2 | 26.60 | 27.10 | 2.6 |
| VU036 | 327.9 | 162.5 | 26.21 | 26.71 | 3.4 |
| VU040 | 489.6 | 174.3 | 26.68 | 27.18 | 2.5 |
| VU052 | 391.0 | 224.5 | 25.85 | 26.35 | 1.4 |
| VU058 | 359.7 | 256.0 | 26.50 | 27.00 | 4.1 |
| VU062 | 234.1 | 287.3 | 26.29 | 26.79 | 2.5 |
| VU083 | 485.2 | 350.6 | 26.06 | 26.56 | 1.8 |
| VL003 | 453.7 | 381.1 | 25.82 | 26.32 | 2.1 |
| VL010 | 260.3 | 410.9 | 26.05 | 26.55 | 2.2 |
| VL025 | 498.8 | 514.7 | 25.60 | 26.10 | 2.2 |
| VL031 | 296.1 | 545.5 | 25.58 | 26.08 | 2.5 |
| VL038 | 127.9 | 587.9 | 26.25 | 26.75 | 1.3 |
| VL045 | 333.5 | 613.5 | 26.16 | 26.66 | 2.8 |
| VL058 | 127.9 | 661.1 | 25.94 | 26.44 | 2.3 |
| VL066 | 570.4 | 670.3 | 26.55 | 27.05 | 4.1 |
| VL068 | 171.9 | 680.5 | 26.37 | 26.87 | 3.2 |

**Mean 26.18, sd 0.31, range 25.58-26.68 (n 20) -> corrected 26.7.** One value fits (spread = noise). Inside: the
plated barrel only (light ring, outer d 7.3-8.9). Expressed as a clearance: (26.7 - 16.5) / 2 = **5.1 from a
virtual 16.5 via ring**, or (26.7 - 6.3) / 2 = **10.2 from the 6.3 finished hole** (raw: 4.8 / 9.9).

Stained anti-pads (brief): VU047 (611.8, 188.2) radial `edges` In1.Cu, Otsu: r 12.9-13.7 (16.5 where the stain
lies, 202 deg); `--thr 145`: r 12.5-13.6; `In1.Cu@preview`: identical to Otsu. VL040 (594.8, 586.1): Otsu r
12.2-13.6, `--thr 145` r 12.5-13.5, preview the same. Both are normal anti-pads (r ~13.1); the stains lie inside /
beside them and do not change the edge.

Copper necks between neighbouring anti-pads (`measure.py A cut In1.Cu MID --angle <line between the vias>
--len 9 --thr 182`): at the 31.4-mil via pitch (expected 31.4 - 26.2 = 5.2): VU034/VU033 (186.9, 162.2) 4.74,
VU016/VU015 (407.1, 98.6) 4.87, VU015/VU014 (375.6, 98.5) 4.99, VU017/VU016 (438.9, 98.3) 5.03, VU038/VU028
(454.1, 146.1) 5.13, VU083/VU082 (470.3, 350.6) 5.18, VU028/VU017 (454.1, 114.4) 5.24, VU043/VU034 (202.3, 177.9)
5.50, VU072/VU066 (359.2, 303.4) 5.59, VU044/VU035 (233.7, 177.4) 5.60, VU014/VU011 (359.6, 83.3) 5.74,
VU042/VU033 (170.7, 177.4) 5.75, VU080/VU079 (218.9, 350.0) 6.07, VU051/VU050 (311.7, 223.8) 6.41, VU044/VU043
(219.1, 193.4) 6.76, VU060/VU053 (454.3, 239.8) 6.85: **mean 5.61, sd 0.62 (n 17)**, consistent with d 26.2.

### In1-3 Thermal reliefs

- **Vias: all 38 GND vias join solid** (no relief): VU001 VU006 VU012 VU020 VU025 VU026 VU027 VU031 VU045 VU048
  VU054 VU056 VU057 VU059 VU063 VU068 VU070 VU071 VU073 VU077 VU078 VU081 VL001 VL002 VL009 VL012 VL013 VL014 VL019
  VL028 VL030 VL042 VL046 VL048 VL049 VL052 VL059 VL067 (netlist reading; re-checked with radial `edges --thr
  182` at 0 / 90 / 180 / 270 deg out to r 16 on VU001 VU026 VU045 VU063 VU081 VL012 VL019 VL042 VL052 VL067: only
  the barrel edge at r 0.2-4.0, copper to r 16 except specks < 0.9 mil and the neighbouring anti-pad of VU010 south
  of VU001).
- **H1 (97.25, 480.9): thermal relief with 4 spokes at 45 deg (NE, SE, SW, NW).** Radial `edges` In1.Cu r 42-75
  at 12 angles (0 / +-15 / 75 / 90 / 105 / 165 / 180 / 195 / 255 / 270 / 285): hole edge u 44.7-47.2, copper
  ring outer edge (d) **52.23 mean (51.41-53.11, n 12)**, pour edge (u) **61.18 mean (60.81-61.67, n 11)** ->
  **relief gap raw 8.96 (sd 0.41, 8.22-9.63) -> corrected 9.5 (provisional)**. Spokes (`cut` across, r 54.5 /
  56.6 / 58.5, `--thr 180`): SE (137, 521) 8.63 / 9.86 / 10.73, SW (57, 521) 9.82 / 10.03 / 9.71, NW (57, 441)
  10.60 / 7.16+3.32 (scratch) / 7.29, NE (137, 441) 10.11 / 9.72 / 10.98, plus `width` at r 54 / 59: 8.72-11.58
  -> **spoke raw ~10.2 (sd 0.6), corrected ~9.7**. Note: the In1 copper ring of H1 is only r ~52 (d ~104), not the 138.9-mil pad of the drawn footprint
  (see item 8).

### In1-4 Pull-back from the board edge (`measure.py A edgeline In1.Cu ... --thr 183`)

| side | spots (segment centre -> edge) | raw pull-back | corrected (+0.25) |
|---|---|---|---|
| left (x = 0) | (19.81, 140), (20.51, 267, rms 0.8), (20.29, 472), (20.44, 606) | 19.8 / 20.5 / 20.3 / 20.4, mean 20.26 | 20.5 |
| right (x = 645) | (624.42, 223), (624.36, 420), (623.72, 538) | 20.6 / 20.6 / 21.3, mean 20.83 | 21.1 |
| top (y = 0) | (163, 18.61), (310, 18.62, rms 0.8), (465, 18.32) | 18.6 / 18.6 / 18.3, mean 18.52 | 18.8 |
| bottom (y = 725) | (180, 702.40), (325, 703.02), (462, 704.02) | 22.6 / 22.0 / 21.0, mean 21.85 | 22.1 |

Corner arcs (radial `edges` from the outline arc centre every 7.5 deg, outermost light->dark crossing, `--thr
183`): TL mean r 61.73 (sd 0.39) about (80, 80), free circle fit centre (77.9, 78.3) r 59.4 rms 0.25; TR 61.76
(sd 0.97), free fit (566.4, 76.5) r 58.7; BL 57.87 (sd 1.03), free fit (79.2, 642.6) r 58.9 rms 0.17; BR 59.34
(sd 0.77), free fit (565.9, 647.7) r 57.1. **Plane corner radius ~57-59 raw**, i.e. the outline corner (r 80)
offset inward by the pull-back. Pull-back at the corners 18.3 / 18.2 / 22.1 / 20.7 (TL / TR / BL / BR).

### In1-5 Narrowest copper

The plane's narrowest copper is between anti-pads at a pitch below 31 (`cut ... --thr 182`):
VU009/VU002 (573.5, 54.2) **2.87-2.99** (pitch 29.55), VL054/VL045 (329.8, 627.3) **3.19** (29.1), VU082/VL003
(453.8, 365.5) **3.47** (30.6), VU066/VU065 (342.6, 287.4) 4.67-5.04 (30.6), VU074/VU067 (484.9, 303.1) 5.46
(30.4); at the 31.4 pitch 4.74-6.85 (above). Pairs at 27.3-28.3 (VL021/VL022, VL031/VL032, VL050/VL059,
VU030/VU039, VL006/VL011) read touching or as specks 0.4-1.6 on In1 (the In1 edges are soft; In4 shows 1.2-1.5
slivers at the same pairs). -> **zone minimum width <= ~2.4 corrected** to keep the 3-mil necks.

### In1-6 Free edges

None inside the board: the plane edge is only the outline pull-back (straight sides, corner arcs above).

### In1-7 Fill, islands, stains

Solid fill, one piece, no islands, no laminate pockets without an item. Stains: VU047 / VL040 (above). The
BGA-cluster necks between VU023 / VU024 / VU033 / VU034 / VU035 / VU042 / VU043 (x 170-235, y 130-195) are crossed
by scratches: `cut` splits them into 1.3-2.7 + 1.9 pieces (e.g. (202.3, 145.8), (170.7, 145.1 / 147.5),
(186.6, 130.9)); read them as normal ~5-mil necks.

### In1 proposed values

- anti-pad d **26.2 raw -> 26.7** (= 5.1 from a virtual 16.5 ring / 10.2 from the hole), sd 0.31, no outliers.
- GND vias: **solid** (no relief). H1: relief gap **9.0 raw -> 9.5**, **4 spokes at 45 deg**, width **10.2 raw
  -> 9.7**.
- edge pull-back: left 20.3 / right 20.8 / top 18.5 / bottom 21.9 raw (-> 20.5 / 21.1 / 18.8 / 22.1); one value
  ~20.4 fits the sides, top and bottom differ by +-1.7 (item 8).
- corner arcs: plane radius ~58 (offset of the outline corner).
- minimum width: <= 2.4 (3-mil necks exist).

---------------------------------------------------------------------------------------------------------------

## In2.Cu (GND pours, see-through layer)

Pours (all GND): g01 the large left / top / bottom pour, g02 the central pour, g03 (x 382-453, y 105-317), g04
(VL030 / VL052 piece), and two islands with one GND via each (VU081 triangle, VL019 island). No other-net pour on
this layer, so there is no pour-to-pour gap of different nets. Other-net items: tracks, flashed via pads (vias with
a track on In2) and unflashed vias.

### In2-1 Clearance

**(a) Unflashed vias (anti-pads)** (`circle In2.Cu X Y --rmax 20`, Otsu; outer dark->light edge):

| via | x | y | d raw | corrected (+0.5) |
|---|---|---|---|---|
| VU013 | 123.3 | 86.3 | 30.19 | 30.69 |
| VU021 | 123.5 | 123.4 | 31.08 | 31.58 |
| VU032 | 123.4 | 160.2 | 31.06 | 31.56 |
| VU062 | 234.1 | 287.3 | 31.30 | 31.80 |
| VL026 | 200.3 | 530.8 | 31.35 | 31.85 |
| VL041 | 37.7 | 594.6 | 31.34 | 31.84 |
| VL031 | 296.1 | 545.5 | 31.61 | 32.11 |
| VL040 | 594.8 | 586.1 | 30.31 | 30.81 |
| VL017 | 594.7 | 436.5 | 31.21 | 31.71 |

**Mean 31.05, sd 0.46 (n 9) -> 31.55** (= 7.5 from a virtual 16.5 ring, 12.6 from the hole). Much larger than
on the planes In1 / In4 (26.2-26.6).

**(b) Flashed other-net via pads** (radial `edges --thr 175`, pad edge d -> pour u per ray; pad d from `circle`):
pads read d 16.25-17.30 (mean 16.80, n 11: VL020 16.52, VL022 16.25, VL023 16.66, VL062 16.62, VL064 17.13, VL065
17.03, VL008 17.30, VL003 16.72, VU036 16.65, VU014 17.01, VU010 16.92). Pad-to-pour gaps (rays not along the
via's track): VL020 (366.0, 502.3) 6.61 / 7.52 / 6.95 / 7.37 / 7.78; VL021 (389.8, 502.4) 6.59 / 7.28 / 7.69;
VL022 (417.1, 502.5) 7.92 / 6.95 / 7.71; VL023 (441.8, 502.8) 7.96 / 7.00 / 7.89 / 8.01 / 7.26 / 7.79; VL064
(404.4, 666.7) 7.06 / 7.31 / 6.27; VL065 (428.0, 667.8) 7.08 / 7.19 / 7.85 / 6.54 / 7.47; VL062 (357.2, 668.2) 6.83
/ 7.70 / 7.55 / 7.17 / 7.34; VU010 (170.6, 68.0) 6.88 / 6.98 / 6.65 / 7.25 / 7.60; VU036 (327.9, 162.5) 7.53; VL008
(410.5, 396.7) 7.27 / 6.92 / 8.03. **Mean 7.30, sd 0.45, 6.27-8.03 (n 39) -> 7.80.** The pour circle around a
flashed pad (`circle` outer edge: VL020 r 15.52, VL023 15.55, VL064 15.39, VL065 15.06) is the **same r ~15.4-15.6
as the anti-pad of an unflashed via** -> the pour keeps one cut-out size around every other-net via, flashed or not.

**(c) Tracks** (`measure.py A cut In2.Cu X Y --angle A --dark --len 8-16 --thr 175`; gap = dark plateau between
the trace and the pour):

| spot | x | y | angle | between | gap raw | corrected |
|---|---|---|---|---|---|---|
| 1 | 281 | 300 | 0 | g14 - g02 (east) | 7.09 | 7.59 |
| 2 | 281 | 330 | 0 | g14 - g01 / g02 | 7.14 / 7.54 | 7.64 / 8.04 |
| 3 | 310 | 435 | 0 | g14 - g02 | 7.05 | 7.55 |
| 4 | 261 | 510 / 525 | 0 | g14 - g01 | 6.68 / 6.23 | 7.18 / 6.73 |
| 5 | 246 | 580 / 595 | 0 | g14 - g01 / g02 | 6.80 / 7.09 / 7.19 / 7.50 | 7.30 / 7.59 / 7.69 / 8.00 |
| 6 | 400 / 440 | 44.5 | 90 | g06 - top band | 6.67 / 6.83 | 7.17 / 7.33 |
| 7 | 425.6 | 200 / 230 | 0 | g13 - g03 | 7.00 / 6.91 | 7.50 / 7.41 |
| 8 | 374 | 200 | 0 | g05 - g03 | 7.12 | 7.62 |
| 9 | 520 / 560 | 690 | 90 | g12 - bottom band | 6.71 / 7.32 | 7.21 / 7.82 |
| 10 | 215 / 245 / 275 | 98 | 90 | g05 / g15 - pour finger between them | 6.40 / 6.15 / 6.26 / 7.38 / 6.54 | 6.90 / 6.65 / 6.76 / 7.88 / 7.04 |
| 11 | 490 | 411 | 90 | g08 - g02 | 6.45 | 6.95 |
| 12 | 572 | 430 | 0 | g10 - VL019 island (step 5a) | 6.95 | 7.45 |

**Bulk: mean 6.88, sd 0.39, 6.15-7.54 (n 24) -> 7.38.** Smaller gaps (each a single spot; all clean dark):

| x | y | command | between | gap raw | corrected |
|---|---|---|---|---|---|
| 577.2 | 644.8 | width --dark auto (step 5a) | g04 bar (VL052) - g11 | 3.81 | 4.31 |
| 192.5 | 78 | cut a90 --dark | g05 - pour above | 4.59 (netlist 4.62) | 5.09 |
| 605.1 | 537.2 | width --dark auto (step 5a) | g04 (VL030 piece) - g11 | 4.70 | 5.20 |
| 470 | 411 | cut a90 --dark | g08 - g02 (20 mil east of it 6.45) | 5.10 | 5.60 |
| 202 | 78 | width --dark (netlist) | g05 - pour above | 5.41 | 5.91 |
| 280 | 78 | cut a90 --dark | g05 - pour above | 5.82 | 6.32 |
| 400 | 366.8 | cut a90 --dark | g15 - VU081 island | 5.93 | 6.43 |

With them: mean 6.46, sd 0.90 (n 31). **One rule does not fit all In2 tracks**: the bulk is ~6.9 raw, but the pour
comes 1-3 mil closer at the seven spots above (item 8).

Tracks (6.9 raw) and via pads (7.3 raw) differ by 0.4, at the edge of the noise: one clearance of ~7.0-7.1 raw
(~7.5 corrected) fits both within +-0.4.

### In2-3 Thermal reliefs (GND vias, H1)

All GND vias in a pour join by a relief (**none solid**). Spokes are **orthogonal (0 / 90 / 180 / 270)**, the
dark relief slots lie on the diagonals.

- Relief outer edge on the diagonals (radial `edges --thr 175` at 45 / 135 / 225 / 315, averaged per opposite
  pair to cancel centring error): VU012 VU020 VU031 VU048 VU068 VL001 VL012 VU001 VU078 VL048 VL046 VL059:
  **r 17.53 mean, sd 0.32, 17.04-18.48 (n 23 pairs)**. Pad edge on the same rays 7.5-9.5 (pad d 16.8 -> r 8.40).
  -> **relief gap raw 9.13 -> corrected 9.63**; relief outer d raw 35.1 -> 35.6.
- Spoke widths (`cut` across the spoke at r 12.5, `--thr 175`, spots with the plateau centred within 1.3 and
  >= 4.5 wide): **median 6.77, mean 6.68, sd 0.69, 4.82-7.84 (n 69) -> corrected 6.3.** Narrow readings (3.5-5.0)
  are scratches: the same spoke reads 6.4-7.3 at r 11 / 13.5 (VU012 N, VL046 N, VL048 N, VU071 N, VL009 N).

Per via (E / S / W / N spoke widths at r 12.5; "-" = no spoke, with the reason found on the ray, `dirs` scan
`edges --thr 175` r 4-32):

| via | x | y | E | S | W | N | no-spoke directions |
|---|---|---|---|---|---|---|---|
| VU001 | 170.4 | 43.0 | 6.83 | - | 6.60 | 7.04 | S: VU010 pad (other net) at r 16 |
| VU012 | 45.0 | 86.5 | 6.97 | - | 7.64 | 3.87* | S: relief merges with VU020's (dark to r 28) |
| VU020 | 44.8 | 123.9 | 6.86 | - | 6.95 | - | S / N: reliefs merge with VU012 / VU031 |
| VU031 | 44.8 | 160.7 | 7.25 | 7.32 | 7.45 | - | N: merges with VU020 |
| VU048 | 44.8 | 199.7 | 5.70 | 6.17 | 7.66 | 7.55 | (4 spokes) |
| VU068 | 46.0 | 302.3 | 5.66 | 6.92 | 6.66 | 6.57 | (4) |
| VL001 | 64.2 | 382.9 | 6.77 | 7.17 | 7.10 | 4.95* | (4) |
| VL012 | 337.9 | 424.9 | 6.37 | 6.60 | - | 6.89 | W: dark to r 27 (g14 trace beyond) |
| VU054 | 142.5 | 249.9 | - | 7.21 | 6.41 | 7.30 | E: merges with VU057 (pitch 31.0) |
| VU057 | 172.9 | 256.1 | 4.82 | 7.29 | - | 7.09 | W: merges with VU054 |
| VU078 | 171.1 | 349.8 | - | - | 6.90 | 6.63 | E: VU079 anti-pad; S: merges with VL002 (31.6) |
| VL002 | 171.1 | 381.4 | 5.30 | 6.81 | 6.77 | - | N: merges with VU078 |
| VL013 | 179.7 | 430.3 | 6.75 | 6.73 | **-** | 6.29 | **W: pour tongue 4.3 wide at r 18.1-22 (157.7-161.6, 430) but no spoke** |
| VL014 | 283.8 | 430.0 | - | 6.67 | 7.84 | 6.08 | E: g14 trace |
| VL046 | 152.4 | 626.2 | 7.70 | 5.93 | - | 3.54* | W: VL049's relief / spoke |
| VL048 | 41.7 | 637.3 | 6.02 | 6.33 | 6.44 | 3.49* | (4) |
| VL059 | 268.9 | 662.9 | - | 6.68 | 6.39 | - | E: dark to r 32; N: VL050 pad (other net) |
| VU063 | 265.3 | 287.5 | - | 6.57 | - | 7.20 | E: g14 trace at r 14; W: dark to r 29 |
| VU071 | 202.4 | 318.3 | 5.22 | - | 7.23 | 1.46* | S: VU079 anti-pad |
| single spoke | | | | | | | VU025 (233.9, 130.7) E 7.62; VU026 (328.1, 130.3) W 7.08; VU027 (390.9, 130.0) E 6.87; VU059 (391.2, 256.0) E 6.63; VL042 (460.4, 590.9) N 6.93; VL030 (595.0, 535.9) S 7.54; VL019 (595.0, 486.6) N 6.69; VL028 (28.6, 534.0) S 6.09 -- every other direction blocked by an other-net item, a merged anti-pad or bare laminate |
| two / three | | | | | | | VU081 (390.9, 350.5) E 6.68 W 6.65 N 6.66 (S: g15 trace); VL052 (571.3, 635.7) W 7.02 N 6.81 (E / S: g11 trace); VL049 (128.0, 636.8) W 4.91 N 4.98 (E / S: VL046 relief, laminate); VL009 (31.2, 410.4) E 7.21 N 4.30* (S / W: laminate, edge) |

\* scratch on the spoke; the same spoke reads 5-7.3 at r 11 / 13.5.

- **H1 (97.25, 480.9)**: copper ring outer r 68.5-71.6 (ring d ~139 = the footprint pad), pour edge u 78.1-79.6;
  radial `edges --thr 175`: gaps 10.34 / 9.34 / 9.23 / 8.99 / 9.21 at 30 / 60 / 120 / 240 / 300 deg -> **relief
  gap raw 9.42 -> 9.92**. **Two spokes: E (0 deg) and N (270 deg)** (netlist: bridges at (166, 487) and (95, 407));
  spoke widths (`cut` at r 72 / 74.5 / 77): E 7.01 / 6.16 / 6.56, N 7.02 / 7.24 (1.90 at r 72 = scratch) -> ~6.8 raw.
  W: the relief runs into the edge pull-back (no copper). **S: a thin pour strip (4.6 wide, r 78.1-82.7, at
  (97, 559-564)) lies there but has no spoke** (item 8).

### In2-4 Pull-back from the board edge (`edgeline In2.Cu ... --thr 175`; right side `edges` at single rows)

| side | spots | raw | corrected (+0.25) |
|---|---|---|---|
| left | (15.82, 150), (16.33, 258), (16.91, 601); (16.54, 494) poor fit rms 1.0 | mean 16.35 | 16.6 |
| right (top band only, y 72-90) | 629.18 / 629.02 / 628.78 / 628.82 | 15.8-16.2, mean 16.05 | 16.3 |
| top | (167, 14.98), (309, 14.44), (470, 13.71) | mean 14.38 | 14.6 |
| bottom | (179, 706.30), (325, 707.41), (471, 708.79) | 18.7 / 17.6 / 16.2, mean 17.50 | 17.8 |

Corner arcs (as In1, `--thr 175`): TL r 64.9 about (80, 80) (61.7-65.5, irregular), TR 62.2 (sd 1.4), BL 61.78
(sd 0.94; free fit (78.5, 643.6) r 61.75 rms 0.16), BR not measurable (the g12 trace runs diagonally through the
corner and the photo is chipped / black at (585-625, 690-715)). Pull-back at the corners 15.1 / 17.8 / 18.2 / -.
The pour reaches the right edge only in the top-right corner band (y < 95) and the bottom band.

### In2-5 Narrowest pour copper (`cut ... --thr 175`)

| x | y | angle | where | width raw | corrected (-0.5) |
|---|---|---|---|---|---|
| 577 | 436.5 | 0 | VL019 island between g10 trace and VL017 anti-pad | 3.72 | 3.22 |
| 577 | 386.3 | 0 | VL019 island between g10 trace and VL007 anti-pad | 3.95 | 3.45 |
| 577 | 586.1 | 0 | g04 block between g10 trace and VL040 anti-pad | 3.98 | 3.48 |
| 159.8 | 430 | 0 | tongue between H1 relief and VL013 relief (cut not square to it: true ~3.8) | 4.31 | 3.81 |
| 19.5 | 594.6 | 0 | between VL041 anti-pad and the edge pull-back | 4.81 | 4.31 |
| 123.5 | 141.8 | 90 | between VU021 / VU032 anti-pads | 6.46 | 5.96 |
| 460 | 578 | 0 | VL042's single spoke / neck to the g02 tip | 7.44 | 6.94 |

The strip south of H1 (97-125, 553-561) tapers to nothing at x ~95 (level 133-143 = laminate at x 75-90, 213
at x 97). -> **zone minimum width <= ~3.2 corrected** to keep the 3.7-4.0 necks.

### In2-6 Free edges

Almost every In2 pour edge is clearance-bounded (traces, anti-pads, reliefs) or the edge pull-back. Free edges found:
- VL019 island lower end (575.3-583, 479.7): straight bottom edge y 479.7, west edge x 575.3 (`edgeline` rms 0.12);
  corner at (575.3, 479.7): `edges` along the bisector -> copper 0.5 from the vertex = **sharp (r <= ~1.5)**.
- g04 piece: the block top near the VL030 neck (575-585, 543-548) and the bar's top / bottom (y 627.2 / 645.4,
  `edgeline` rms 0.16 / 0.10) are straight; the bar's west end (521-524, 627-645) is not free: it follows VL051's
  anti-pad arc (distance to VL051 15.4-16.0 at y 633-642, `edges`).

### In2-7 Fill, islands, stains

Solid fill. Islands holding one GND via each (kept by KiCad because the via is of the net): VU081 triangle (x
351-439, y 286-359), VL019 island (x 558-603, y 338-494). No copper piece without a via found on the quadrant views.
See-through bands of the deeper layers read 111-145, In2 copper 213-235: none crossed the threshold at the spots used.

### In2 proposed values

- clearance: tracks **6.9 raw -> 7.4**, flashed via pads **7.3 raw -> 7.8**; one value **~7.5 corrected** fits both
  (+-0.4). Outliers 3.8-5.9 raw at seven track spots (item 8).
- unflashed vias: anti-pad d **31.05 raw -> 31.55** (r 15.5 like the pour circle around flashed pads).
- thermal: gap **9.1 raw -> 9.6**, spoke **6.8 raw -> 6.3**, **orthogonal** spokes, up to 4; H1: gap 9.4 -> 9.9,
  spokes E + N, ~6.8 raw.
- edge pull-back: left 16.4, right 16.1, top 14.4, bottom 17.5 raw (-> 16.6 / 16.3 / 14.6 / 17.8).
- corner arcs: pour radius ~62 (BL fit 61.75).
- minimum width: <= 3.2 corrected. Corners: sharp where free.

---------------------------------------------------------------------------------------------------------------

## In3.Cu (GND pours)

Pours (all GND): P1 (top-left, H1), P5 (bottom-left), P6 (centre-bottom), P7 (bottom-right corner + right-edge band),
P3, P4, and seven pieces holding one GND via each (VU006, VU045 / P2, VU059, VU073, VU081 stub, VL030, VL042).
No other-net pours.

### In3-1 Clearance

**(a) Unflashed vias** (`circle In3.Cu --thr 163 --rmax 20`, outer edge): VU013 (123.3, 86.3) 31.24, VU032
(123.4, 160.2) 31.33, VU049 (123.7, 199.4) 31.33, VU010 (170.6, 68.0) 31.17, VL058 (127.9, 661.1) 31.53, VL068
(171.9, 680.5) 31.17, VL005 (389.8, 385.8) 30.20, VL008 (410.5, 396.7) 30.94, VL066 (570.4, 670.3) 31.05, VU062
(234.1, 287.3) 31.03, VU064 (303.8, 282.4) 30.60: **mean 31.05, sd 0.36 (n 11) -> 31.55.** Same as In2.

**(b) Flashed other-net via pads** (radial `edges --thr 163`, pad edge -> pour): VU005 (304.3, 59.3) 6.66 / 7.04 /
8.02; VL036 (82.7, 567.7) 7.76 / 6.96 / 8.59; VL061 (202.4, 668.2) 7.28 / 7.54 / 7.29 / 8.79 / 6.19 / 6.41; VL024
(278.8, 509.7) 7.56 / 7.67 / 6.54 / 7.10 / 6.94; VL003 (453.7, 381.1) 7.03 / 7.07 / 6.99; VL043 (525.2, 603.2) 7.02
/ 6.67 / 7.00 / 7.04; VU050 (296.7, 223.4) 7.09 / 6.91 / 6.43 / 7.00 / 6.51 / 7.09: **mean 7.14, sd 0.58,
6.19-8.79 (n 30) -> 7.64.** Pour edge r ~15.2-15.6 around these pads (= the anti-pad r of unflashed vias).

**(c) Tracks** (`cut In3.Cu ... --dark --thr 163`):

| x | y | angle | between | gap raw | corrected |
|---|---|---|---|---|---|
| 612 | 400 / 450 / 500 | 0 | g08 - P7 right band | 6.55 / 6.55 / 6.34 | 7.05 / 7.05 / 6.84 |
| 330 | 366 | 90 | g15 - pour above / P6 below | 6.91 / 7.21 | 7.41 / 7.71 |
| 225 | 450 / 420 | 0 | g15 - P6 | 6.73 / 6.96 | 7.23 / 7.46 |
| 350 / 420 | 528 | 90 | y 528 trace - P6 | 6.84 / 6.15 | 7.34 / 6.65 |
| 455 | 450 / 420 | 0 | g19 - P6 | 7.04 / 6.33 | 7.54 / 6.83 |
| 560 / 590 | 603 | 90 | g08 - P7 | 6.45 / 6.46 | 6.95 / 6.96 |
| 250 / 270 | 94 | 90 | g07 - P1 (both sides) | 6.37 / 7.00 / 7.21 / 6.99 | 6.87 / 7.50 / 7.71 / 7.49 |
| 280 / 310 | 255 | 90 | g16 - P1 / P4 | 6.51 / 6.49 / 6.15 / 6.40 | 7.01 / 6.99 / 6.65 / 6.90 |
| 350 | 115 | 90 | g12 - P3 | 6.27 | 6.77 |
| 330 | 334 | 90 | g13 - pour on both sides | 7.20 / 6.80 | 7.70 / 7.30 |

**Mean 6.66, sd 0.33, 6.15-7.21 (n 24) -> 7.16.** One value fits (spread = noise). Step 5a's smallest In3 gaps
(g16 - P4 6.31, g08 - band 6.56, g15 - P6 6.75-7.15) agree.

Tracks 6.66 vs pads 7.14 raw: 0.5 apart (borderline); one clearance ~6.9 raw (~7.4 corrected) fits both within
+-0.5.

### In3-3 Thermal reliefs

All GND vias in a pour join by a relief (**none solid**). Spokes **orthogonal**.
- Relief outer edge on the diagonals (pair-averaged, VU001 VU012 VU020 VU031 VU048 VU068 VL001 VL012 VL014 VL048
  VL052 VU063 VU025 VL046): **r 17.54, sd 0.20, 17.17-18.13 (n 25)**; pad edge ~8.35 -> **gap raw 9.2 -> 9.7**.
- Spoke widths (`cut` at r 12.5, `--thr 163`): **median 6.84, mean 6.86, sd 0.43, 5.91-8.28 (n 75) -> 6.3.**

| via | x | y | E | S | W | N | no-spoke directions |
|---|---|---|---|---|---|---|---|
| VU001 | 170.4 | 43.0 | 6.69 | - | 6.24 | 6.80 | S: VU010 anti-pad |
| VU012 | 45.0 | 86.5 | 7.14 | - | 7.41 | 6.72 | S: merges with VU020's relief |
| VU020 | 44.8 | 123.9 | 5.91 | - | 8.28 | - | S / N: merge with VU012 / VU031 |
| VU031 | 44.8 | 160.7 | 6.86 | 7.00 | 6.95 | - | N: merges with VU020 |
| VU048 | 44.8 | 199.7 | 7.23 | 6.44 | 6.70 | 7.12 | (4) |
| VU068 | 46.0 | 302.3 | 6.84 | 6.54 | 6.81 | 6.61 | (4) |
| VL001 | 64.2 | 382.9 | 7.16 | 6.84 | 7.31 | 6.43 | (4) |
| VL012 | 337.9 | 424.9 | 7.03 | 7.08 | 7.34 | 6.78 | (4) |
| VL014 | 283.8 | 430.0 | 5.92 | 7.36 | 6.61 | 7.02 | (4) |
| VL048 | 41.7 | 637.3 | 7.03 | 6.83 | 6.89 | 6.36 | (4) |
| VU054 | 142.5 | 249.9 | - | 6.20 | 6.20 | 6.81 | E: merges with VU057 |
| VU057 | 172.9 | 256.1 | 6.91 | 6.27 | - | 6.84 | W: merges with VU054 |
| VU078 | 171.1 | 349.8 | - | - | 6.74 | 7.07 | E: g16 trace; S: merges with VL002 |
| VL002 | 171.1 | 381.4 | - | 6.62 | 6.80 | - | E: dark to r 24; N: merges with VU078 |
| VL046 | 152.4 | 626.2 | 7.07 | 6.86 | - | 6.41 | W: VL049's spoke area |
| VL052 | 571.3 | 635.7 | 6.94 | - | 7.04 | 7.15 | S: laminate |
| VL067 | 505.5 | 672.8 | 7.02 | 6.79 | - | 7.88 | W: dark to r 28 |
| VU063 | 265.3 | 287.5 | 6.86 | 6.57 | - | 6.42 | W: dark to r 28 |
| VL013 | 179.7 | 430.3 | - | - | **-** | 6.15 | E: g16 trace; S: laminate; **W: pour tongue 4.7 wide at r 17.7-22.2 (157.5-162, 430), no spoke** |
| VL009 | 31.2 | 410.4 | 7.01 | - | - | 6.70 | S / W: laminate, edge |
| VL049 | 128.0 | 636.8 | - | - | 2.7-4.4* | 6.42 | E / S: VL046 / VL058 area |
| single spoke | | | | | | | VU071 (202.4, 318.3) E 6.73; VU026 (328.1, 130.3) E 7.41; VU027 (390.9, 130.0) W 7.97; VU006 (390.0, 59.7) S 7.53; VU059 (391.2, 256.0) S 7.35; VU073 (453.9, 318.9) N 7.00; VU081 (390.9, 350.5) W 6.97; VL030 (595.0, 535.9) S 7.35; VL042 (460.4, 590.9) S 6.60 (`width` 6.62-6.75 at y 601-604); VL028 (28.6, 534.0) S 6.21 -- other directions: other-net traces (checked on crops: VU026 W = g12 diagonal, VU027 E / S / N = g13 / g12 traces, VL042 W / N = g17 trace, VU045 S = J3_19 trace) or dark |
| two | | | | | | | VU025 (233.9, 130.7) E 6.21 N 7.08; VU045 (454.2, 193.3) E 6.73 W 6.98 |

\* VL049 W reads 0.3 / 2.7 / 4.4 at r 11 / 12.5 / 13.5 (scratch or a narrow spoke; doubtful).

- **H1**: ring outer r 69.4-70.5, pour edge u 78.6-79.0 at 240 / 300 deg -> gap **8.95 / 9.14 raw -> ~9.5**.
  **One spoke, N (270 deg)** (netlist: x 93.6-100.5 at y 409); width (`cut` r 72 / 74.5 / 77) 7.02 / 6.26 / 7.66.
  E / S / SE: other-net traces (g13 / g16) at r 80-89; W: laminate. NE (300-330 deg): P1 copper at r ~79, but an
  orthogonal spoke cannot point there (consistent with 0 / 90 spokes).

### In3-4 Pull-back (`edgeline In3.Cu ... --thr 163`, right side `edges` rows)

| side | spots | raw | corrected |
|---|---|---|---|
| left | (17.65, 142), (18.90, 260, rms 1.2), (17.89, 598) | mean 18.15 | 18.4 |
| right | 628.45 (y 460) / 628.29 (540) / 627.99 (620) / 628.49 (420 fit) | 16.5-17.0, mean 16.70 | 17.0 |
| top (P1 only, x < 340) | (159, 15.44), (274, 14.79), (300, 14.99) | mean 15.07 | 15.3 |
| bottom | (136, 705.59, rms 0.7), (500, 708.95) | 19.4 / 16.1 | 19.7 / 16.3 |

Corner arcs (first crossing beyond r 52-55): TL r 62.61 about (80, 80) (sd 0.55; free fit (77.6, 77.7) r 59.65
rms 0.43), BL 60.60 (free fit (81.1, 642.9) r 62.6 rms 1.4), BR 64.59 (free fit (566.2, 647.7) r 62.13 rms 0.60),
TR: no pour (the g08 trace runs round the corner). **Pour corner radius ~60-62.**

### In3-5 Narrowest pour copper (`cut ... --thr 163`)

| x | y | angle | where | raw | corrected |
|---|---|---|---|---|---|
| 159.8 | 430 | 0 | tongue between H1 and VL013 reliefs (not square: true ~4.2) | 4.70 | 4.20 |
| 19.5 | 594.6 | 0 | VL041 anti-pad - edge pull-back | 4.77 | 4.27 |
| 123.5 | 141.8 | 90 | VU021 / VU032 anti-pads | 5.59 | 5.09 |
| 28 | 545 | 0 | VL028 spoke / neck down to P5 | 6.19 | 5.69 |
| 123.5 | 104.9 | 90 | VU013 / VU021 anti-pads | 6.21 | 5.71 |
| 171.9 | 701 | 90 | VL068 anti-pad - bottom pull-back | 7.41 | 6.91 |

-> **zone minimum width <= ~4.2 corrected.**

### In3-6 Free edges

- VL030 island (562-606, 545-595): top edge free (nothing above it to y ~536), sloping y 548.7 (x 580) -> 554.1
  (x 600) (`edges` rows), right edge x 603.4 (`edgeline`, rms 0.5); the corners are rounded by eye (estimate r ~4-5);
  the lower right is VL040's anti-pad bite.
- Otherwise the In3 pour edges are clearance-bounded (traces, anti-pads) or the edge pull-back.

### In3-7 Fill, islands, stains

Solid fill. Pieces with one GND via each: VU006 (363-443, 72-92), VU045 / P2 (405-545, 150-345), VU059 (365-400,
265-330), VU073 (440-485, 255-315), VU081 stub (280-391, 340-357), VL030 (562-600, 545-595), VL042 (375-470,
600-660); no copper piece without a via found. **Brown stain (63-97, 31-47)**: `level In3.Cu --r 2`: (80, 39) median
188, (70, 40) median 156 (p90 220), (90, 44) 228; P1 copper nearby (80, 60) 209, (120, 40) 209; laminate 100-125.
The darkest part (70, 40) sits at the 163 threshold: it is copper (stain), not a gap.

### In3 proposed values

- clearance: tracks **6.7 raw -> 7.2**, flashed pads **7.1 raw -> 7.6**; one value **~7.4 corrected** fits (+-0.5).
- unflashed vias: anti-pad d **31.05 raw -> 31.55**.
- thermal: gap **9.2 raw -> 9.7**, spoke **6.8 raw -> 6.3**, orthogonal, up to 4; H1: gap ~9.0 -> 9.5, one spoke N.
- edge pull-back: left 18.2, right 16.7, top 15.1, bottom 16.1-19.4 raw (-> 18.4 / 17.0 / 15.3 / 16.3-19.7).
- corner arcs ~60-62. Minimum width <= 4.2 corrected.

---------------------------------------------------------------------------------------------------------------

## In4.Cu (split power plane: A = VDD main, C = +2V8, D = VIN_LDO)

Other-net items: 131 unflashed vias (anti-pads), H1 (anti-pad), and the slots between the three regions. No
tracks, no relief anywhere: the 20 own-net vias join solid.

### In4-1 Clearance

**(a) Anti-pads** (`circle In4.Cu --rmax 20`, Otsu, outer edge):

| via | x | y | d raw | corrected (+0.5, provisional) |
|---|---|---|---|---|
| VU001 | 170.4 | 43.0 | 26.61 | 27.11 |
| VU007 | 422.5 | 59.7 | 26.53 | 27.03 |
| VU010 | 170.6 | 68.0 | 26.60 | 27.10 |
| VU014 | 359.6 | 98.4 | 26.61 | 27.11 |
| VU022 | 486.7 | 127.9 | 26.87 | 27.37 |
| VU033 | 170.7 | 162.2 | 26.82 | 27.32 |
| VU045 | 454.2 | 193.3 | 26.75 | 27.25 |
| VU052 | 391.0 | 224.5 | 26.67 | 27.17 |
| VU058 | 359.7 | 256.0 | 26.52 | 27.02 |
| VU062 | 234.1 | 287.3 | 26.64 | 27.14 |
| VU080 | 233.9 | 350.0 | 26.49 | 26.99 |
| VU083 | 485.2 | 350.6 | 26.41 | 26.91 |
| VL003 | 453.7 | 381.1 | 26.77 | 27.27 |
| VL006 | 545.2 | 386.5 | 26.68 | 27.18 |
| VL010 | 260.3 | 410.9 | 26.39 | 26.89 |
| VL012 | 337.9 | 424.9 | 26.59 | 27.09 |
| VL013 | 179.7 | 430.3 | 26.49 | 26.99 |
| VL018 | 545.0 | 486.1 | 26.43 | 26.93 |
| VL025 | 498.8 | 514.7 | 26.35 | 26.85 |
| VL059 | 268.9 | 662.9 | 26.53 | 27.03 |

**Mean 26.59, sd 0.14 (n 20) -> 27.1** (= 5.3 from a virtual 16.5 ring, 10.4 from the hole). Barrel inside: light
ring outer d 8.3-8.9. In1 reads 0.4 smaller (26.18): within the In1 edge softness, probably the same design value.

Necks between anti-pads at the 31.4 pitch (`cut ... --thr 170`, 33 pairs, e.g. VU034/VU024 (202.3, 146.2) 5.02,
VU063/VU062 (249.6, 287.4) 4.41, VU080/VU079 (218.0, 350.0) 5.76, VU015/VU014 (375.0, 98.5) 5.35): **mean 4.92,
sd 0.32, 4.39-5.76** (expected 31.4 - 26.6 = 4.8).

**(b) H1 (97.25, 480.9), GND, isolated on In4:** radial `edges` r 40-80, 12 angles: plating ring u 44.3-47.3 /
d 46.1-48.5, plane edge **r 57.21 mean (56.54-58.13, sd 0.39)** -> **anti-pad d 114.4 raw -> 114.9**; = 11.7 raw
from the 91-mil hole edge (vias: 9.9 from the hole), i.e. not the via value.

**(c) Slots (gap between two pours of different nets)** (`width --dark --len 10` / `cut --dark --thr 170`):

| slot | x | y | angle | width raw | corrected (+0.5) |
|---|---|---|---|---|---|
| 1 top (A/C) | 600-618 | 215.3 / 220.6 (`edgeline` both edges) | 90 | 5.29 | 5.79 |
| 1 top | 585 / 560 / 540 / 530 | 218 | 90 | 6.01 / 5.93 / 6.02 / 6.11 | 6.51 / 6.43 / 6.52 / 6.61 |
| 1 x 509 | 509.0 | 241 / 245 / 235 / 255 | 0 | 6.20 / 6.11 / 5.95 / 5.99 | 6.70 / 6.61 / 6.45 / 6.49 |
| 1 y 273 | 535 | 273.1 | 90 | 6.05 | 6.55 |
| 1 x 571 | 571 | 300 / 330 / 400 | 0 | 5.69 / 6.16 / 5.95 | 6.19 / 6.66 / 6.45 |
| 1 y 462 | 500 / 420 / 380 | 461-463 | 90 | 6.15 / 6.02 / 5.82 | 6.65 / 6.52 / 6.32 |
| 1 diagonal | 310 | 508 | 45 | 5.58 | 6.08 |
| 1 y 557 | 240 | 557 | 90 | 5.79 | 6.29 |
| 1 x 221 | 222 / 220.3 | 530 / 533 | 0 | 5.73 / 5.52 | 6.23 / 6.02 |
| 1 y 504 | 195 / 198 | 505 / 503.7 | 90 | 6.24 / 5.21 | 6.74 / 5.71 |
| 1 x 171 | 169 / 171 | 560 / 600 / 530 | 0 | 5.83 / 5.69 / 5.67 | 6.33 / 6.19 / 6.17 |
| line y 637 | 60 / 85 / 100 / 110 / 182 / 250 | 636-637 | 90 | 5.70 / 5.86 / 6.16 / 6.51 / 5.74 / 6.11 | 6.20 / 6.36 / 6.66 / 7.01 / 6.24 / 6.61 |
| 2 diagonal NE | 330 | 572 | 45 | 6.14 | 6.64 |
| 2 y 526 | 395 | 526.1 | 90 | 5.78 | 6.28 |
| 2 diagonal SE | 430 | 551 | 142 | 6.23 | 6.73 |
| 2 x 467 | 467 | 620 | 0 | 5.52 | 6.02 |
| 2 y 657 | 520 | 657 | 90 | 6.08 | 6.58 |
| 2 y 637 east | 590 / 600 | 636-637 | 90 | 6.01 / 6.13 | 6.51 / 6.63 |

**Mean 5.93, sd 0.25, 5.21-6.51 (n 32) -> 6.4.** One width fits all slots (spread 0.25 = noise). Wider spots are
at bends: (571, 440) 8.36, (520, 219.9) 8.75 (both at a 45-degree slot bend; not counted). The slot ends at the right
plane edge narrow slightly (5.29 at x 600-618; 4.5-4.9 single cuts at (600 / 610, 217)).

### In4-3 Thermal reliefs

None. **All 20 own-net vias join solid**: A: VU003 VU011 VU013 VU021 VU032 VU044 VU049 VU060 VU064 VU069 VU075
VU076 VL027 VL035; C: VU055 VL026 VL051; D: VL034 VL058 VL066 (netlist; re-checked with radial `edges --thr 170`
r 0-16 at 4 angles on VU003 VU011 VU032 VU060 VU075 VL027 VL035 VU055 VL026 VL051 VL034 VL058 VL066: only barrel
crossings at r < 4, then copper; the farther edges are neighbours: VU075 W = plane edge at x 19.8, VL035 E = VL036
anti-pad, VL058 N = VL049 anti-pad).

### In4-4 Pull-back (`edgeline In4.Cu ... --thr 170`)

| side | spots | raw | corrected (+0.25) |
|---|---|---|---|
| left | (20.00, 150), (20.15, 263), (20.10, 475), (20.52, 585) | mean 20.19 | 20.4 |
| right | (624.66, 419), (624.57, 540), (623.70, 202), (623.89, 233), (624.20, 622) | 20.3-21.3, mean 20.80 | 21.1 |
| top | (165, 18.57), (310, 18.62), (467, 17.65) | mean 18.28 | 18.5 |
| bottom | (179, 702.51), (324, 703.41), (470, 705.13) | 22.5 / 21.6 / 19.9, mean 21.32 | 21.6 |

Corner arcs (outermost crossing, `--thr 170`): TL r 60.0-61.5 about (80, 80) (one outlier 72.6 at 217.5 deg,
left out), TR 61.33 (sd 0.51; free fit (568.0, 77.2) r 57.7 rms 0.26), BL 57.45 (sd 0.67; free fit (76.6, 647.6)
r 53.8), BR 58.42 (sd 1.37; free fit (558.9, 642.3) r 64.1). Pull-back at the corners ~19.5 / 18.7 / 22.5 / 21.6;
**plane corner radius ~58 (54-64 from the free fits)**.

### In4-5 Narrowest copper (`cut ... --thr 170`)

| x | y | where | raw | corrected (-0.5) |
|---|---|---|---|---|
| 403.7 | 502.5 | VL021 / VL022 anti-pads (pitch 27.3) | 1.17 | 0.67 |
| 613.4 | 146.8 | VU030 / VU039 (27.8) | 1.32 | 0.82 |
| 270.9 | 648.9 | VL050 / VL059 (28.3) | 1.40 | 0.90 |
| 539.2 | 399.2 | VL006 / VL011 (28.1) | 1.46 | 0.96 |
| 310.1 | 545.2 | VL031 / VL032 (27.7) | 1.48 | 0.98 |
| 612.8 | 174.6 | VU039 / VU047 (27.8) | 2.05 | 1.55 |
| 574.2 | 54.9 | VU002 / VU009 (29.55) | 2.32 | 1.82 |
| 329.7 | 627.7 | VL045 / VL054 (29.1) | 2.77 | 2.27 |
| 22.55 | 594.6 | VL041 anti-pad - plane edge | 4.12 | 3.62 |
| 569.7 | 284.5 | C hook between slot and VU061 anti-pad (`width` 5.06-6.10 at 567-571) | 5.06 | 4.56 |
| 186.9 | 674.0 | D neck between VL061 / VL068 anti-pads | 6.27 | 5.77 |
| 172.0 | 698.4 | D neck under VL068 | 8.41 | 7.91 |

The 1.2-1.5 slivers are real light necks on the 14x crops (VL021 / VL022 and VL031 / VL032 checked). A KiCad zone
keeps them only with a minimum width below ~0.7 corrected; with a normal minimum they disappear (harmless: they
join nothing). The necks that matter for connectivity (D region: 6.3 / 8.4; C hook: 5.1) need **minimum width
<= ~4.5 corrected**.

### In4-6 Free edges and slot shapes

- Slot path: constant width, **45-degree segments at every bend** (e.g. (505-525, 215-231) on the 14-18x crop),
  no 90-degree copper corners at the bends.
- **Slot ends at the right plane edge: square, sharp corners**: `edges` along the corner bisector from the
  vertex of the two fitted edges: (623.8, 215.3) 0.15, (623.8, 220.6) 0.15, (624.2, 633.2) 0.64, (624.1, 639.1)
  1.07 from the vertex (r <= 0.4-2.6).
- Left end of the y 637 line: the slot joins VL048's anti-pad and widens into the edge pull-back with rounded
  copper corners (by eye r ~3-5, estimate; `edgeline` there is not straight).
- Plane outline: arcs at the board corners (above).

### In4-7 Fill, islands

Solid. Three regions, each holding its vias; no islands, no pockets without an item.

### In4 proposed values

- anti-pad d **26.6 raw -> 27.1** (sd 0.14); H1 anti-pad d **114.4 -> 114.9**.
- slot (gap between the regions) **5.9 raw -> 6.4** (sd 0.25), 45-degree bends, square ends.
- own-net vias **solid**.
- pull-back left 20.2, right 20.8, top 18.3, bottom 21.3 raw (-> 20.4 / 21.1 / 18.5 / 21.6).
- corner arcs ~58. Minimum width <= 4.5 corrected (connectivity necks); 1.2-1.5 slivers need < 0.7.

---------------------------------------------------------------------------------------------------------------

## Item 8: where one rule per layer will not reproduce the photo

1. **Via cut-outs differ by layer type, and on In2 / In3 do not depend on the via pad.** In1 / In4 anti-pad d 26.2
   / 26.6 raw (= ring 16.5 + 2 x ~5); In2 / In3 d 31.05 raw (= ring 16.5 + 2 x ~7.5) for unflashed vias **and the
   same r ~15.5 pour circle around flashed pads** (pad gap 7.1-7.3 raw). KiCad measures a zone's clearance to an
   unflashed via from its hole: the photo needs ~10.2-10.4 from the hole on In1 / In4 and ~12.6 on In2 / In3
   (corrected), against 7.5-7.8 from the ring for flashed pads -- not one clearance value per layer unless the
   unconnected via pads stay on the inner layers, or a per-layer hole-clearance rule is used.
2. **In2 tracks closer than the layer's bulk clearance (6.9 raw)**: (577.2, 644.8) 3.81 g04 bar - g11; (192.5, 78)
   4.59 and (202, 78) 5.41 and (280, 78) 5.82 g05 - pour above; (605.1, 537.2) 4.70 g04 - g11; (470, 411) 5.10 g08
   - g02 (6.45 at x 490); (400, 366.8) 5.93 g15 - VU081 island. A 7.4-corrected rule would pull the pour back
   1.5-3.6 mil more there (less copper; no connectivity change seen). In3 has no such outliers.
3. **Same-net reliefs that merge into a dark X (In2 and In3)**: VU012 / VU020 (pitch 37.4) and VU020 / VU031 (36.8)
   at x ~45: no copper between them, no N / S spokes. With the measured relief (outer r 17.5 per via, 35.1 together)
   KiCad would leave a ~2-mil sliver and could add N / S spokes. VU031 / VU048 (39.0) shows the normal cross of
   copper with spokes. Pairs at 31.0-31.6 (VU054 / VU057, VU078 / VL002) merge by the rule too (fine).
4. **Spoke missing although thin pour copper is there**: VL013 (179.7, 430.3) W on In2 and In3: a tapered tongue
   ~3.8-4.2 wide (157.5-162, 418-436) between the H1 relief and VL013's relief, no W spoke; In2 H1 S: a 4.6-wide
   strip at r 78-83 (97, 559-564), no S spoke. With a minimum width above ~4 these slivers vanish and KiCad would
   not add spokes either; with a smaller minimum it may add them.
5. **H1 differs by layer**: In1 copper ring r ~52.2 (d ~104), spokes 4 x 45 deg, width ~10.2 raw; In2 / In3 ring d
   ~139 (the footprint pad), spokes orthogonal (In2 E + N, In3 N only), width ~6.8 raw; In4 no ring, anti-pad d
   114.4. The drawn footprint has the 138.9 pad on In1 too (items.py: pad on F, B, In1, In2, In3), so In1 needs a
   smaller inner pad (padstack) or a keep-out; the relief / spoke style differs from the vias' on In1.
6. **Edge pull-back not symmetric**: on every layer the top pull-back is ~3 mil smaller than the bottom one (In1
   18.5 / 21.9, In4 18.3 / 21.3, In2 14.4 / 17.5, In3 15.1 / 16.1-19.4), and the bottom plane edges tilt +0.4 to
   +0.6 deg in board coordinates while the top edges tilt -0.2 to -0.35 deg (all four layers alike, so probably a
   small residual of the photo frame near the top / bottom edges, or the outline's vertical position). The sides
   agree within ~0.6. Pull-back also differs by layer type: planes ~20, pours ~16.
7. **Necks below normal minimum widths**: In1 2.9-3.5 raw at via pitch 29-30.6; In4 1.2-1.5 raw at pitch 27.3-28.3;
   In2 3.7-4.0 (VL019 island / g04 block beside the g10 trace); In3 ~4.2 (H1 / VL013 tongue), 4.8 (VL041). The
   minimum width must be below these to keep them.
8. **In4 slots** are 5.9 raw (6.4 corrected), wider than the plane's own clearance to vias (~5 from the ring): the
   gap between the regions is not a clearance result, it is its own drawn gap (zone outlines or keep-out strips 6.4
   wide), with 45-degree bends and square ends at the plane edge.
9. **Corners not measurable / no pour**: In2 bottom-right (g12 trace across the corner, photo chipped at (585-625,
   690-715)); In3 top-right has no pour. The outer outline there must be traced on the photo.
10. **Pockets of laminate inside a pour with no item**: none found apart from merged reliefs / anti-pads (items 3,
    4). The In2 / In3 dark "Y" west of VL013 is VL013's relief plus the H1 relief, not an extra pocket.

## Doubtful spots

| layer | place | what |
|---|---|---|
| In1 | x 170-235, y 130-195 | scratches split the anti-pad necks of the BGA via cluster into 1.3-2.7 pieces; probably ~5-mil necks |
| In1 | pairs at pitch 27.3-28.3 | read touching (soft In1 edges); In4 shows 1.2-1.5 slivers at the same pairs |
| In1 | H1 NW spoke (54-58, 439-443) | scratch: 7.2-7.3 + 1-3 pieces against ~10 on the other spokes |
| In2 | (470, 411) | g08 - g02 gap 5.10 but 6.45 at x 490 on the same trace |
| In2 | bottom-right corner | photo chipped; pour corner not measurable |
| In3 | VL049 W spoke (115, 636.8) | reads 0.3 / 2.7 / 4.4 at r 11 / 12.5 / 13.5: scratch or narrow spoke |
| In3 | stain (63-97, 31-47) | copper with a dark stain near the threshold (median 156 at (70, 40)) |
| In4 | slot right end (600-618, 215-221) | narrows to 4.5-5.3 near the plane edge (6.0 further west) |
| all | relief outer radius | on the diagonals the 225-deg side reads ~0.5-1 larger than the 45-deg side (centring); pair means used |
