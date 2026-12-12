# Step 7a survey: board D bottom side mask and silkscreen (surveyor dmb)

Saved by the orchestrator: the surveyor's file write was refused and it returned the whole report as its final
message (2026-11-25). Report only: no decision file written. Crops: `work/D/views/dmb/`.

Photos used: `B.Mask` (registered to the copper), `B.Cu`, and `B.Notes` (texts only). Coordinates are in mil, top
view, origin top-left, y down. Every number comes from `measure.py` on `B.Mask` unless another layer is named. "By
eye" marks an estimate.

Helper scripts only batched `measure.py` calls (edgeline, edges, cut, circle, level, rect) at points the surveyor
chose: land sides taken from the drawn lands, rays from via centres, cuts across texts. There was no region
extraction and no thresholding by its own code.

## Main findings in short

- **Land openings** are about 2.0–2.5 per side larger than the lands. The corners are rounded with r about 2.6,
  which is roughly the expansion; KiCad's rounded expansion gives the same.
- **Exceptions to that:**
  - U1's openings are smaller than its lands (mask-defined).
  - U4's exposed pad opening is about the land's width in x and +1.75 in y.
  - U6's openings are round, d 12.3–13.3 on lands of 10.05.
- **Fab mask shift:** openings sit (−0.57, −0.21) from their lands. The median is (−0.58, −0.24) over 82 x-axes and
  65 y-axes.
- **Vias:** 151 of 153 are covered (tented).
  - VU016 is open: it sits inside U5.5's land (via in pad).
  - VU005 is partly bare, most likely damage.
  - Where a tented ring overlaps a land's opening, the opening is cut back round the ring. The mask margin beyond the
    ring is about −0.5 to +1.8.
- **P1's finger field** is not one opening on this side. Each finger has its own opening, with mask webs of 2.3–3.6
  between fingers. The openings of S1, A1, A12 and S2 run out to the board edge.
- **Silkscreen:**
  - 28 designators: all 27 bottom parts, plus P1.
  - One size class: ink cap height 27.6, ink stroke about 5.9, in the original's own rounded font. R9 is smaller.
  - FB3 is printed "LB3" and that text is not mirrored.
  - Part marks are U6's box and U5's pin-1 dot.
  - No silk lies on any land or opening.
- **Fab marks** (all mirrored, rotation 0): "2433", "XY-M4" with a filled triangle and a dot, and "94V-0" with the UL
  logo.
- **Board edge:** the mask runs to the edge. On the right side it stops about 2 inside the drawn outline; on the left
  and top it is within about 1.

## 0. Appearances (for maskcheck)

Columns are `measure.py level B.Mask --r 0.8` medians. The last column is `level B.Cu` at the same point (light means
copper).

| appearance | what it is | sample points | gray | s | h | B.Cu |
|---|---|---|---|---|---|---|
| dark blue-teal | mask over laminate | (206,66) (205,92) (243,70) (300,950) (215,107) | 67–87 | 160–180 | 103–106 | 69–77 |
| the same dark blue-teal (sometimes lighter) | mask over copper. On this side it is not reliably lighter than over laminate; copper edges show only as thin light rims | (190,61) (560,200) (545,250); (30,240) is a lighter one | 65–122 | 152–200 | 94–101 | 236–254 |
| silver-white | finished copper inside an opening | (230,80) (79,668) (183,915) (498,288) (309.75,915) | 221–255 | 0–64 | 91–96 | 221–251 |
| grey-teal band, 1–3 wide | bare laminate inside an opening | (218.4,77) (218.4,85) (242.6,578) (261.8,752) | 89–119 | 42–59 | 80–91 | 93–113 |
| olive / khaki | bare laminate in the long finger pads' openings: below S1, A1, A12, S2 and beside S1 / S2 | (183,951) (212,951) (430,951) (455,951) (160,930) | 105–120 | 47–72 | 50–81 | 88–100 |
| white, blobby | silk ink; lies on mask only | (274,106) (285,106) (62,163) (120,175) (405,495) | 219–229 | 42–57 | 92–93 | – |
| teal disc with a light rim at r about 7.9 | tented via ring seen through the mask | (423.4,295.8) (614,212.3) (433.5,750.6) | 72–88 | 157–200 | 94–97 | 226–244 |
| dark disc, d 5.2–6.3 | via hole under the tent; plugged or empty cannot be told | VU004 (228.4,99.1) d 5.2; VU017 d 6.3 (`circle`); hole-centre gray of all vias 59–170 | 59–170 | – | – | – |
| light centre | via hole under silk ink (VU062: a plug or a speck) | VL044, VL001, VU020, VU062 (417.2,296.1) | 205–246 | 30–50 | – | – |
| cream / copper colour, not silver | copper bared after the surface finish (damage) | VU005 (262,92); trace at (509.5,85); specks at (300–305, 503–522) | 208–251 | 33–62 | 25–29 | 230–236 |
| mottled lighter blotches | stain or residue in the mask | area x 525–575, y 110–270 (`stain_r.png`) | – | – | – | – |
| black | outside the board | (641,400) | 0 | 0 | 0 | – |
| grey, textured | background outside the board's lower corners | (300,962) | 92 | 92 | 88 | 0 |

**Where the mask edge is:** s jumps from about 40–60 (laminate band or silver) to about 150–200 (mask). A fixed
`--ch s --thr 110` finds it on laminate.
- The crossing was confirmed with `--mark` on `c24_2_marks.png`, `j3_22_marks.png` and `vu004_clip.png`.
- On C24.2, thresholds from 90 to 140 move the edge by at most 0.6.

**Where the mask edge lies on copper** (necks, pours, the via cut-backs, U1):
- There is no laminate band; the step goes straight from silver to mask.
- The s crossing then falls a little outside the true edge, so the silver edge (gray 170–230) is used instead.

Silver and ink are equally bright. Ink lies only on mask; silver only inside openings.

## 1. Mask openings per land type

**Method**
- **Mask edge:** `edgeline B.Mask` 2 mil outside each drawn land side, with `--ch s --thr 110 --len 2.5 --step 0.5
  --rising up`.
  - Measured in two windows along the side (−0.42..−0.17 and +0.17..+0.42 of the side length), so traces that leave
    at the middle are skipped.
  - The mean of the windows that have rms ≤ 0.5 and at least 4 points; failing that, the full window (−0.35..+0.35)
    when its rms is ≤ 0.5.
- **Silver edge:** gray, threshold 170, falling.
- **Values:**
  - exp = mask edge minus drawn land edge, outward positive.
  - Per axis, expansion = (opening width − land width) / 2, and offset = opening centre − land centre. The fab offset
    cancels out of the per-axis expansion.
- **Left out of the means** (shown as `-`): sides cut back by a via ring (item 2), and U4.6's bottom side, where the
  mask edge sits on the pour.

Raw values, in the order land | type | L | R | T | B | exp x | exp y | off x | off y:

```
C14.2|P39|-|1.75|1.79|2.19|-|1.99|-|0.20       C14.1|P39|2.52|1.88|2.96|-|2.20|-|-0.32|-
C2.2|P39|3.20|-|1.12|2.12|-|1.62|-|0.50        C2.1|P39|2.58|-|1.85|-|-|-|-|-
R5.2|P36|3.06|2.07|2.70|2.38|2.57|2.54|-0.49|-0.16   R5.1|P36|3.30|2.10|2.40|2.70|2.70|2.55|-0.60|0.15
J3.24|-|3.27|0.58|-|1.64|1.93|-|-1.34|-        J3.23|2.31/2.53: 3.12|1.49|2.87|2.19|off -0.81|-0.34
J3.22|2.37|1.11|1.67|1.28|1.74|1.48|-0.63|-0.19     J3.21|2.16|1.55|-|2.59|1.85|-|-0.31|-
J3.20|2.46|0.84|2.72|2.49|1.65|2.60|-0.81|-0.11     J3.19|2.33|1.41|-|2.37|1.87|-|-0.46|-
J3.18|2.52|1.31|1.65|2.25|1.92|1.95|-0.60|0.30      J3.17|1.98|1.76|-|0.67|1.87|-|-0.11|-
J3.16|2.23|1.28|3.07|-|1.75|-|-0.47|-               J3.15|2.57|1.45|2.26|2.71|2.01|2.48|-0.56|0.22
J3.14|2.40|0.99|2.95|2.08|1.69|2.52|-0.70|-0.43     J3.13|2.30|2.11|-|2.05|2.20|-|-0.09|-
J3.12|2.39|0.91|3.16|1.90|1.65|2.53|-0.74|-0.63     J3.11|2.37|1.83|1.47|2.05|2.10|1.76|-0.27|0.29
J3.10|2.39|1.03|2.59|-|1.71|-|-0.68|-               J3.9|2.05|1.36|1.61|2.31|1.71|1.96|-0.34|0.35
J3.8|2.66|0.99|1.34|2.09|1.83|1.71|-0.83|0.38       J3.7|2.21|1.37|-|2.64|1.79|-|-0.42|-
J3.6|2.68|0.65|2.55|2.27|1.66|2.41|-1.02|-0.14      J3.5|1.79|1.54|-|2.11|1.66|-|-0.12|-
J3.4|2.54|0.71|3.07|1.85|1.63|2.46|-0.91|-0.61      J3.3|2.42|1.29|1.61|2.57|1.86|2.09|-0.56|0.48
J3.2|2.35|2.08|2.92|1.29|2.22|2.10|-0.14|-0.82      J3.1|2.20|2.26|2.70|2.22|2.23|2.46|0.03|-0.24
FB3.2|1.98|2.36|2.74|1.89|2.17|2.31|0.19|-0.42      FB3.1|3.12|-|2.45|1.84|-|2.15|-|-0.31
R1.2|P36|3.18|1.90|2.65|2.13|2.54|2.39|-0.64|-0.26  R1.1|P36|2.23|1.25|3.08|1.99|1.74|2.54|-0.49|-0.55
U4.6|2.71|1.42|1.71|-|2.07|-|-0.64|-                U4.5|2.73|1.20|2.84|2.02|1.96|2.43|-0.76|-0.41
U4.4|2.46|1.35|2.58|1.94|1.90|2.26|-0.55|-0.32      U4.3|2.30|1.27|2.32|2.16|1.79|2.24|-0.51|-0.08
U4.2|2.33|0.92|2.32|1.69|1.63|2.00|-0.71|-0.32      U4.1|2.65|0.98|3.37|1.82|1.82|2.59|-0.84|-0.77
C23.2|P39|3.05|1.75|2.51|2.52|2.40|2.51|-0.65|0.01  C23.1|P39|3.20|1.83|2.46|1.59|2.51|2.02|-0.69|-0.43
R19.2|P36|3.07|1.91|3.77|1.89|2.49|2.83|-0.58|-0.94 R19.1|P36|3.41|2.02|3.75|1.45|2.72|2.60|-0.70|-1.15
U5.8|3.13|1.45|2.89|1.63|2.29|2.26|-0.84|-0.63      U5.7|3.75|1.68|2.64|1.50|2.71|2.07|-1.04|-0.57
U5.6|3.57|1.53|2.98|2.31|2.55|2.65|-1.02|-0.34      U5.5|3.47|-|2.18|1.49|-|1.84|-|-0.34
U5.4|3.12|1.66|2.50|-|2.39|-|-0.73|-                U5.3|3.22|2.58|2.41|1.60|2.90|2.01|-0.32|-0.40
U5.2|1.10|2.46|2.56|2.20|1.78|2.38|0.68|-0.18       U5.1|2.81|2.62|2.15|2.15|2.71|2.15|-0.09|0.00
R3.8|3.38|1.67|2.48|1.85|2.53|2.17|-0.85|-0.31      R3.7|3.07|1.06|2.27|2.19|2.06|2.23|-1.01|-0.04
R3.6|3.05|1.98|2.13|2.24|2.52|2.18|-0.53|0.06       R3.5|3.32|1.02|1.60|2.69|2.17|2.15|-1.15|0.54
R3.4|-|1.63|-|2.15 (via-cut corner)                 R3.3|3.22|1.62|1.90|2.02|2.42|1.96|-0.80|0.06
R3.2|3.47|1.61|1.30|1.85|2.54|1.58|-0.93|0.28       R3.1|2.73|1.56|1.97|2.09|2.15|2.03|-0.58|0.06
R4.2|3.17|2.18|1.83|2.40|2.68|2.12|-0.50|0.29       R4.1|3.17|2.08|2.86|2.35|2.63|2.61|-0.54|-0.25
R22.2|2.94|2.09|2.74|2.48|2.52|2.61|-0.42|-0.13     R22.1|2.50|1.47|3.06|2.06|1.98|2.56|-0.52|-0.50
C19.2|3.34|2.27|2.65|-|2.80|-|-0.53|-               C19.1|2.92|2.58|2.14|-|2.75|-|-0.17|-
C5.2|3.84|1.61|3.12|2.27|2.72|2.69|-1.11|-0.42      C5.1|3.56|1.67|2.24|2.34|2.62|2.29|-0.95|0.05
R6.2|2.10|1.90|3.25|-|2.00|-|-0.10|-                R6.1|3.29|1.37|3.20|1.85|2.33|2.53|-0.96|-0.68
R7.2|4.27|1.75|2.98|2.17|3.01|2.58|-1.26|-0.40      R7.1|3.54|1.85|3.12|2.25|2.69|2.68|-0.85|-0.44
R25.2|4.06|1.53|2.83|2.59|2.80|2.71|-1.26|-0.12     R25.1|2.72|1.39|3.30|2.28|2.06|2.79|-0.67|-0.51
C12.2|3.15|0.86|3.14|2.73|2.01|2.94|-1.15|-0.20     C12.1|3.26|2.03|3.22|1.35|2.64|2.28|-0.62|-0.94
R26.2|2.15|2.28|2.42|2.57|2.21|2.50|0.07|0.07       R26.1|2.84|1.71|3.56|2.41|2.28|2.98|-0.56|-0.57
C3.2|3.38|2.19|2.33|2.22|2.78|2.28|-0.60|-0.05      C3.1|2.71|2.48|2.86|2.29|2.59|2.57|-0.12|-0.29
R8.2|2.98|2.00|1.83|1.69|2.49|1.76|-0.49|-0.07      R8.1|2.85|2.12|1.74|-|2.49|-|-0.37|-
C25.2|2.67|1.77|2.62|-|2.22|-|-0.45|-               C25.1|2.80|2.06|2.35|-|2.43|-|-0.37|-
R9.2|3.09|2.31|2.61|-|2.70|-|-0.39|-                R9.1|1.79|2.19|2.50|-|1.99|-|0.20|-
C24.2|3.14|1.59|2.97|-|2.37|-|-0.77|-               C24.1|2.35|2.13|2.16|1.99|2.24|2.08|-0.11|-0.08
```

**Means per type** (both axes pooled, then x / y separately):

| type | mean | sd | range | n (axes) | x | y |
|---|---|---|---|---|---|---|
| 0402 R (P36) | 2.49 | 0.30 | 1.74–3.01 | 48 | 2.45 | 2.55 |
| 0402 C (P39) | 2.35 | 0.31 | 1.62–2.80 | 18 | 2.48 | 2.15 |
| U5 | 2.33 | 0.34 | – | 14 | 2.48 | 2.19 |
| FB3 (P34) | 2.21 | – | 2.15–2.31 | 3 | – | – |
| R3 (ends 2.20, middles 2.19) | 2.20 | – | – | 14 | – | – |
| U4 pins | 2.06 | 0.29 | – | 11 | 1.86 | 2.31 |
| J3 | 2.00 | 0.32 | 1.48–2.60 | 39 | 1.87 | 2.20 |

Twenty sides read differently in their two windows (for example C12.1 bottom 2.74 vs −0.05, J3.2 bottom 2.39 vs
0.18). Those are local necks or trace glints; the window means were kept.

**The silver edges agree with the drawn lands** within about ±0.5 on free sides: the mean of mask minus silver per
side is 2.3–2.7. So the land drawing fits the photo.

**Special land types**
- **U1 pins (X2SON4): mask-defined.**
  - B.Cu `rect` gives copper 12.1 × 17.9–18.8, which matches the drawn lands.
  - On B.Mask the silver is smaller on every side: `rect --thr 200` gives 9.7 × 15.6 (U1.1) and 9.4 × 15.2 (U1.2).
  - With silver edges at thr 230, the per-side expansion in x is −1.34 / −1.61 / −2.00 / −1.51 and in y −1.38 /
    −1.59 / −1.56 / −1.88, i.e. about **−1.6**.
  - There is no laminate band: profiles go straight from silver to mask. The s crossing (+1.3) sits in that ramp, so
    it was not used.
  - U1.5 (the diamond): the silver measures 20.5–21.0 across the sides on four 45° cuts, against B.Cu 22.95–23.47.
    That is **−1.27 per side**.
  - Crops: `u1_1_cu.png`, `u1_cu.png`, `u1d_ne_cu.png`.
- **U4.7, the exposed pad.** Mask edges at s 110: L 44.73, R 111.92 (with a ramp from silver at 111.16, no band), T
  655.7–656.0, B about 699.4 (bumpy where the pin necks leave). The land is 45.5–112.5 × 657.8–697.8.
  - So the opening is about 67 × 43.5. That means **x expansion about 0** (the right strip of 0.6–1.2 is under mask
    because of the shift) and **y +1.75**.
  - The offset is about (−0.8, −0.2).
  - Corners are nearly square, r 0.5–1.5 (one about 3.9). Crops: `u4ep_none.png`, `u4ep_cu.png`.
- **U6 (WLCSP), round openings** (`circle`, s 110):
  - A1 d 13.34, B1 13.26, A2 12.43, B2 12.29, giving **+1.39 per side** (1.12–1.64).
  - The centres sit −0.8..−1.1 in x from their lands.
  - The silver d is 9.06–9.24 (lands 10.05).
- **P1 fingers**, from the full-window edgeline (lands A2–A11 are 13.1 × 49.5; A1, A12, S1, S2 are 67.5 long):
  - A2–A11, L/R per side: 1.45–2.02 / 1.37–1.75. The x expansion is 1.49–1.81, **mean 1.67**. Offset −0.22..+0.07,
    about −0.05; there are no vias in the tongue, so the photo alignment there is unchecked.
  - Tops of fingers without a net (A2, A3, A8, A10, A11): 3.21, 3.17, 3.08, 2.74, 3.18, **mean 3.08**, so the
    opening tops are at y about 887.4. The fingers with traces read 1.7–3.1.
  - Bottoms: 2.29–3.78, mean 3.3, so the openings end at y about 943.3.
  - A1: L 1.58, R 1.90, T 1.33. A12: L 1.98, R 1.73, T 1.28. These two tops are near the copper; the silver sits 0.7
    above the drawn land top.
  - S1: T 3.19 (opening top 875.3), R 0.92. S2: T 2.60 (875.9), L 0.34.
  - The bottoms of S1, A1, A12 and S2 have no mask edge: their openings run to the board edge (item 3).

**Opening corners** (`edges` along each corner's bisector; r = d/(√2−1)) on 24 lands: the plausible readings are
0.3–6.6 with a **median of about 2.6**, i.e. rounded with r about the expansion.

**Rows sharing one opening:** none. J3 and P1 have mask webs between all their lands.

**Narrowest mask webs** (s-dark `cut` at thr 110):

| place | web width |
|---|---|
| S1/A1 (x about 202–204) | 0.3–3.5, broken at y 915 |
| A12/S2 (x about 436) | 0.4–3.3, broken at y 900–915 |
| J3 at y 578 / 696 | 2.0–3.7, typically 3.1–3.6; broken at x 270–273 and 286–288 |
| P1 fingers at y 915 | 2.3–3.6 |
| U4 pins to the exposed pad | about 4 (pin opening bottoms 651.6–652.1, pad opening top 656) |
| R3 between its openings | 4.9–5.1 |
| U6 between its round openings | about 6.4–7.4 |

**Fab mask shift:** mean over all axes of the standard land types (−0.57, −0.21), sd 0.36 / 0.37, median (−0.58,
−0.24), n 82 / 65.

| region | shift x | shift y |
|---|---|---|
| y < 300 | −0.47 | −0.27 |
| 300 ≤ y < 600 | −0.72 | −0.25 |
| y ≥ 600 | −0.43 | −0.10 |
| x < 250 | −0.67 | −0.38 |
| x ≥ 250 | −0.50 | −0.09 |

U6 (−0.9, 0.0), U4's exposed pad (−0.8, −0.2) and U1 (−0.2..−0.9) agree with this. P1's fingers read about −0.05 in
x, but in the tongue the photo registration is unchecked (no vias).

## 2. Vias (153)

**Method.** `level` at the hole centre, at 8 points on the ring (r 5.5) and at 8 points outside it (r 10.5). Then:
- crops of every via with an outlier reading (`vias_row_*`, `via_VU0xx.png`, `vl0xx_cu.png`);
- for vias next to a land opening, radial `level` profiles from the via centre toward the land.

**Pattern**
- All rings are covered. Their median ring gray is 72–200, h 85–97 (teal), and the light rim at r about 7.9 is the
  mask over the copper edge.
- An open ring reads gray about 254, s about 2; only VU016 does.
- Holes read dark (gray 59–170, d 5.2–6.3, the finished-hole size). Under silk ink they read light.
- **VU016** (504.6, 136.1): **open**. It sits inside U5.5's land, so it is within the land's opening; it needs no
  opening of its own. The hole is dark, d 5.67 (`circle`), so the hole is open.
- **VU005** (262.3, 97.1): **partly bare**. The ring's upper half is cream / copper coloured (r 255 g 254 b 222, h 29)
  where R9.1's opening meets it; the lower half is tented. Its neighbours VU004, VU006 and VU008, in the same layout,
  are fully covered. Bare copper without the silver finish means it was exposed after finishing: read as damage.
  Crops: `vu005_none.png`, `vu005_cu.png`.
- **Openings cut back round tented rings.** Values are the radius from the via centre to the first silver, minus the
  ring radius 7.91 (`viaclip` rays):

| via | land opening cut back | margin beyond the ring |
|---|---|---|
| VU004 | C24.2 bottom | about 1.0 (0.34–1.34; rays 240–300°) |
| VU006 | R9.2 bottom | 0.84 (0.34–1.34) |
| VU007 | C25.1 bottom | 1.67 |
| VU008 | R8.1 bottom | 0.64 |
| VU003 | C25.2 bottom (via centre 1.7 below the land) | about 0.97 |
| VL064 | J3.13 top | about 0.26 |
| VL065 | J3.5 top | about 0.34 |
| VL071 | C2.1 right | about 1.47 |
| VL072 | FB3.1 right | about 1.6 |
| VL063 | C2.2 right | about 1.6–2.0 |
| VL066 | C14.2 left | about 0.3–0.6 |
| VL042 | J3.24 top | −0.66..−0.16 |
| VL008 | R3.4 top-left corner | 1.1–2.3 |
| VL067 | U4's exposed pad, left edge | about 0 (−0.16..+0.09 at 345–15°) |

In each case the silver ends on a circle of r about 8–9.7 round the via, even inside the land. Crops: `vu004_clip.png`,
`vu003_cu.png`, `vl064_cu.png`, `vl071_cu.png`, `vl008_cu.png`, `vl042_cu.png`, `vias_row_*.png`.

VL061, VL070, VU025, VU035, VU038 and VU056 touch the expanded openings by only 0.2–1.1; they did not limit those
openings.

**Full list.** Columns: id, x, y, state, hole look; the note says what is special (silk = silk ink over the via).

```
VL001 103.1,352.8 covered light  silk(U6 text)      VL002 139.1,351.6 covered light  silk(U6 box corner)
VL003 199.6,356.4 covered dark   VL004 356.3,357.2 covered dark silk(R22)   VL005 450.7,357.1 covered dark
VL006 482.3,357.3 covered dark   VL007 599.9,370.4 covered dark   VL008 531.4,375.3 covered dark  cuts R3.4 corner
VL009 167.5,388.8 covered dark   VL010 199.2,388.8 covered dark   VL011 230.7,388.8 covered dark
VL012 387.5,388.5 covered dark   VL013 450.8,388.6 covered dark   VL014 482.4,388.6 covered dark
VL015 167.4,420.6 covered dark   VL016 450.9,419.2 covered dark   VL017 482.6,420.4 covered dark
VL018 60.9,422.1 covered light silk(R6)   VL019 202.7,431.4 covered dark   VL020 403.8,447.1 covered dark
VL021 511.3,445.4 covered dark   VL022 613.6,448.5 covered dark   VL023 425.2,452.0 covered dark
VL024 323.1,456.9 covered dark   VL025 457.8,465.1 covered dark   VL026 65.0,467.8 covered dark
VL027 494.9,471.6 covered dark   VL028 117.2,492.0 covered dark   VL029 522.3,489.9 covered dark
VL030 43.3,498.4 covered dark    VL031 610.6,495.9 covered dark   VL032 149.1,517.8 covered dark
VL033 323.1,519.3 covered dark   VL034 344.6,517.9 covered dark   VL035 228.6,525.0 covered dark
VL036 368.8,526.1 covered dark   VL037 477.8,527.8 covered light silk(XY-M4 M)   VL038 426.4,537.6 covered dark
VL039 39.8,544.4 covered dark silk(R19)   VL040 557.2,542.4 covered light silk(XY-M4 X)   VL041 342.2,550.7 covered dark
VL042 227.1,560.9 covered dark cuts J3.24 top   VL043 419.7,595.1 covered dark   VL044 530.0,592.8 covered light silk(94V-0)
VL045 43.7,603.7 covered dark    VL046 388.0,604.8 covered dark   VL047 122.3,607.2 covered dark
VL048 333.7,609.0 covered dark   VL049 266.3,617.3 covered dark   VL050 235.5,620.5 covered dark
VL051 519.3,629.1 covered light silk(U1)  VL052 458.9,633.3 covered dark   VL053 32.8,637.3 covered dark silk(U4)
VL054 303.2,639.4 covered dark   VL055 575.4,639.2 covered dark   VL056 355.3,641.5 covered dark
VL057 256.1,647.4 covered dark   VL058 389.4,659.5 covered dark   VL059 149.5,662.7 covered dark
VL060 330.3,663.5 covered dark   VL061 122.4,673.5 covered dark   VL062 405.8,671.1 covered dark
VL063 505.4,672.7 covered dark cuts C2.2   VL064 311.6,675.3 covered dark cuts J3.13   VL065 374.8,674.1 covered dark cuts J3.5
VL066 570.1,674.2 covered dark cuts C14.2  VL067 37.5,679.5 covered dark touches EP   VL068 184.9,694.4 covered light silk(LB3)
VL069 124.2,703.3 covered dark   VL070 568.6,708.9 covered dark   VL071 503.6,712.2 covered dark cuts C2.1
VL072 168.5,722.8 covered dark cuts FB3.1  VL073 209.7,722.9 covered dark   VL074 428.0,750.6 covered dark
VL075 209.8,753.6 covered dark   VL076 335.1,762.3 covered dark   VL077 318.9,776.2 covered dark
VL078 251.9,779.5 covered dark   VL079 368.9,783.1 covered dark
VU001 167.9,80.8 covered dark    VU002 560.9,80.2 covered dark    VU003 380.9,92.3 covered dark cuts C25.2
VU004 229.7,96.7 covered dark cuts C24.2   VU005 262.3,97.1 PARTLY (upper ring bare, damage)   VU006 301.4,97.2 covered dark cuts R9.2
VU007 356.5,97.6 covered dark cuts C25.1   VU008 418.6,96.9 covered dark cuts R8.1   VU009 167.8,108.7 covered dark
VU010 42.0,123.6 covered dark    VU011 119.5,123.2 covered dark   VU012 558.1,122.0 covered light silk(C3)
VU013 197.7,137.6 covered dark   VU014 230.4,134.6 covered dark (C24 ink edge)   VU015 356.9,135.8 covered dark (C25 ink edge)
VU016 504.6,136.1 OPEN (in U5.5 land/opening, hole open d 5.7)   VU017 587.3,131.4 covered dark   VU018 415.6,148.4 covered dark
VU019 41.8,160.8 covered dark    VU020 119.4,160.8 covered light silk(R26)   VU021 520.4,163.3 covered dark
VU022 167.8,168.3 covered dark   VU023 198.1,169.2 covered dark   VU024 230.8,168.6 covered dark
VU025 260.7,170.1 covered dark   VU026 325.2,168.2 covered dark   VU027 387.8,168.3 covered dark
VU028 422.0,170.4 covered dark   VU029 611.3,173.6 covered dark   VU030 41.9,197.8 covered dark
VU031 119.3,197.5 covered dark   VU032 167.9,200.0 covered dark   VU033 199.1,200.0 covered dark
VU034 230.9,200.0 covered dark   VU035 524.4,201.3 covered dark   VU036 488.1,209.2 covered dark
VU037 608.5,212.3 covered dark   VU038 520.1,220.6 covered dark   VU039 41.6,237.3 covered dark
VU040 119.6,236.9 covered light silk(C12)   VU041 203.4,233.4 covered dark   VU042 230.8,231.3 covered dark
VU043 325.1,232.3 covered dark   VU044 357.9,231.2 covered dark   VU045 395.8,227.3 covered dark
VU046 450.7,231.3 covered dark   VU047 580.8,245.0 covered dark   VU048 200.7,263.5 covered dark
VU049 262.1,262.7 covered dark   VU050 294.1,262.7 covered dark   VU051 323.7,261.8 covered dark
VU052 355.6,262.2 covered dark   VU053 385.9,261.6 covered dark   VU054 451.7,263.7 covered dark
VU055 516.2,259.9 covered dark   VU056 38.7,283.6 covered dark silk(R25)   VU057 151.8,287.4 covered dark
VU058 169.6,294.3 covered dark   VU059 234.3,294.6 covered dark   VU060 326.0,289.5 covered dark
VU061 360.7,281.7 covered dark   VU062 417.9,295.8 covered light (plug or speck, no silk)   VU063 453.2,287.5 covered dark
VU064 528.8,292.2 covered dark   VU065 600.3,289.1 covered dark   VU066 230.7,325.7 covered dark silk(U5)
VU067 262.1,325.8 covered light silk(U5)   VU068 297.8,325.1 covered dark   VU069 326.7,326.8 covered dark
VU070 481.4,326.7 covered dark   VU071 360.6,335.3 covered dark   VU072 531.5,337.7 covered dark
VU073 600.5,337.0 covered dark   VU074 26.6,345.8 covered light silk(R7)
```

## 3. Other openings

**P1's finger field** (`tongue_l.png`, `tongue_r.png`, `tongue_tl.png`, `tongue_tr.png`, profiles across the tongue):
- **Separate openings.** Each finger has its own opening; mask webs of 2.3–3.6 lie between all fingers.
- **Opening tops:** about 887.4 for A2–A11, about 877.2 for A1 and A12, 875.3 for S1 and 875.9 for S2. So the mask
  does not stop in one straight line.
- **Below A2–A11:** mask (s 162–194) runs from about 943.3 down to the board edge, between x about 218.5 and about
  421. The edges of that region are straight and vertical.
- **S1, A1, A12, S2:** their openings run past the board edge, so bare laminate shows (olive) down to the edge.
  - At y 951 the profile reads: olive 158–198, mask web 200–205, olive 206–217, mask from 218 on the left; mask to
    419, olive 421–433, web 435–438, olive 441–485 on the right.
  - S1's opening also runs out over the tongue's left edge (olive x 156–165) and S2's over the right edge (474–485).
- No mask remains on the fingers.

**Board edge**
- **Right side:** the mask edge (`edgeline`, s 125) is at x 635.1, 636.0, 636.5, 635.9 and 637.9 at y 200–600, i.e.
  0.6–3.4 inside the drawn outline (638.5). The photo's black starts at 640.6. At the edge the mask photo's
  registration is extrapolated, so it is uncertain by about 1–2.
- **Left and top:** the mask reaches about x 0 and y 0.5.
- So there is no designed pull-back.

**Other features:** test spots, fiducials, bare copper areas: none on this side. Damage: see item 6.

## 4. Silkscreen inventory

All bottom texts read mirrored in top view, as expected, except LB3. Positions are approximate (±2) and give the ink
box.

| kind | text | ink box x / y | centre | rotation, reading |
|---|---|---|---|---|
| designator | R26 | 55.0–122.8 / 158.5–187.3 | (88.9, 172.9) | 0, mirrored |
| designator | C12 | ~95–174 / 216.4–244.9 | (134.5, 230.7) | 0 |
| designator | C24 | 170.7–240.9 / 104.1–131.6 | (205.8, 117.9) | 0 |
| designator | R9 (small) | 258.1–304.2 / 102.0–119.2 | (281.2, 110.6) | 0 |
| designator | C25 | ~331–411 / ~107–134 | (~371, ~120) | 0; box approximate (trace glints) |
| designator | R8 | 426.9–472.4 / 105.1–136.2 | (449.7, 120.7) | 0 |
| designator | C3 | ~521–568 / ~100–134 | (~545, ~117) | 0; partly worn |
| designator | R25 | 10.7–39.7 / 240.2–~302 | (25.2, ~271) | vertical, reads +y (down), letter tops toward −x, mirrored |
| designator | R7 | 11.0–38.1 / ~331–379 | (24.6, ~355) | as R25 |
| designator | U6 | ~88–141 / 326.0–~352 | (~114.4, ~339) | 0; foot merges with the box top line |
| designator | U5 | ~220–272 / ~307–337 | (~246, ~322) | 0 |
| designator | C19 | 243.2–311.4 / 341.9–370.1 | (277.3, 356.0) | 0 |
| designator | R22 | 322.4–388.8 / 342.4–372.0 | (355.6, 357.2) | 0 |
| designator | R3 | 543.3–589.2 / 339.2–368.8 | (566.3, 354.0) | 0 |
| designator | R6 | 33.3–75.3 / 410.5–437.2 | (54.3, 423.9) | 0 |
| designator | C5 | 93.4–135.8 / 450.1–478.2 | (114.6, 464.2) | 0 |
| designator | R4 | 363.6–408.3 / 481.5–511.1 | (386.0, 496.3) | 0 |
| designator | R19 | 12.2–67.9 / 525.4–554.4 | (40.1, 539.9) | 0 |
| designator | C23 | 11.0–64.5 / 560.3–590.8 | (37.8, 575.6) | 0 |
| designator | R1 | 143.1–183.5 / 555.8–~590 | (163.3, ~573) | 0 |
| designator | U4 | 10.3–42.5 / ~606–658 | (~26.4, ~632) | vertical, reads −y (up), tops toward +x, mirrored |
| designator | LB3 (part FB3) | 173.2–203.8 / ~628–705 | (~188.5, ~666.5) | vertical, reads −y, tops toward −x: **not mirrored** |
| designator | U1 | 517.1–560.9 / 627.4–655.7 | (539.0, 641.6) | 0 |
| designator | J3 | 420.4–458.6 / 699.7–727 | (439.5, 713.4) | 0 |
| designator | C2 | 445.4–490.6 / ~738.6–768.1 | (468.0, 753.4) | 0 |
| designator | C14 | 515.4–584.1 / 729.1–757.3 | (549.8, 743.2) | 0 |
| designator | R5 | 213.7–261.1 / 773.0–804.0 | (237.4, 788.5) | 0 |
| designator | P1 | 292.4–329.7 / 788.2–817.5 | (311.0, 802.9) | 0; P1 is a top part |
| part mark | U6 body box | centre-lines x 85.1 / 143.5, y 353.2 / 400.3 (58.4 × 47.1); ink about 82–146.5 × 350–403.6 | (114.3, 376.8) | – |
| part mark | U5 pin-1 dot, filled | ink 10.6 × 12.1 (`rect`); `circle` d 12.2 | (281.7, 313.3) | 25 below U5.1 |
| fab mark | "2433" | 196.7–322.6 / 472.4–519.2 | – | 0, mirrored |
| fab mark | "XY-M4", dot, filled triangle | 450.6–621.5 / 527–564 | – | 0, mirrored |
| fab mark | "94V-0" and UL logo | 446.8–623.6 / 578.2–611 | – | 0, mirrored |
| speck | white speck d ~4 (ink splash or debris, not designed) | (95, 52) | – | – |

All 27 bottom parts have a printed designator. None needs to be hidden. Checked against `B.Notes`: every label
matches, and the notes say "LB3" there too, also non-mirrored (`lb3_notes.png`).

## 5. Silkscreen sizes

**Cap height** is the ink length of full stems (`stems`: a `cut` across the text, then a `cut` along each stem, thr
195; thr 170 where noted).

| text | cap height (ink) | stem widths (ink) |
|---|---|---|
| R26 | 28.9 (R stem, thr 170) | 5.4, 6.5 |
| C12 | 28.5 (thr 170) | 6.0, 5.9 |
| C24 | 27.5 ("4") | 4.9, 5.2, 6.8 |
| R8 | 29.7, 27.5 (thr 170) | 5.8–7.7 |
| R6 | 26.6 | 5.6, 6.2, 6.1 |
| C5 | C 27.1, "5" 27.9 | 5.6 |
| C19 | 27.5 ("1") | 6.9, 5.0, 7.3 |
| R22 | 28.1 (R) | 7.3, 4.5 |
| R3 | 26.3 / 28.3 (thr 170); 27.2 / 26.9 (thr 190) | 6.9, 5.9, 6.3 |
| R4 | 29.0 (thr 170), 28.8 (thr 190) | 5.8, 4.8, 6.5 |
| R19 | 26.9, 27.9 | 6.8, 6.7, 4.7 ("1") |
| C23 | 27.6 | 6.1, 6.8, 4.4 |
| R1 | 29.6 ("1"), 28.2 (R) | 4.8 |
| U1 | 27.3 ("1") | 4.9, 4.5, 6.3 |
| J3 | 26.1 | 5.9 |
| C14 | 27.9 | 5.8, 6.6, 4.4, 6.7 |
| R5 | 28.8 (thr 170) | 5.8, 6.2 |
| P1 | 27.1 ("1"), 28.7 (P) | 4.4–5.7 |
| LB3 | 28.0 (along x) | 5.5–8.7 |
| R25 | ~29 (along x) | – |
| **R9** | **stems 15.2 / 15.8, whole glyph 102.0–119.2 = 17.2** | 5.8–7.2 |

**Size classes**
- **One class: cap height (ink) 27.6, sd 0.9, n 20.** Stems: median 5.9, range 4.4–7.4. All values include the ink
  spread.
- Lone straight stems (the 1s, P's stem) read 4.4–5.3; stems joined to curves read 5.8–7.4.
- Horizontal strokes (cuts along the stems) read 3.9–7.1, typically 4.5–6.
- The font is the original's rounded one, not KiCad's stroke font.

**Lengths and advance**
- 3-character texts are 66–70 long: R26 67.8, C24 70.2, C19 68.2, R22 66.4, C14 68.7.
- 2-character texts are 42–47 long: R8 45.5, R9 46.1, R4 44.7, R5 47.4, C5 42.4, U1 43.8, C2 45.2, R6 42.0, R3 45.9.
- Narrow ones: **C23 53.5 and R19 55.7** for 3 characters, i.e. condensed (advance about 18–19). R1 40.4, P1 37.3 and
  J3 38.2 contain a narrow 1 or J. C12 is about 79.
- R22's "2" to "2" advance is 21.1–21.8.
- **Mapping to KiCad** (DRAFTING calibration; the surveyor's suggestion, not a decision): h about 22 with t about 5.4
  (the 25 % cap allows 5.5); w about 25–26 for standard texts, about 20 for C23 / R19; for R9, h about 11 would force
  t ≤ 2.75 (the 25 % cap).

**Lines**
- U6's box, 12 spots: sides 5.08, 5.73, 5.89, 5.39, 5.89, 5.34, 5.88, 6.25; bottom 6.86, 5.82, 6.73; top 6.57, 6.77,
  4.65. **Line class about 5.9** (5.1–6.9, ink).
- U5's dot is about 11.4 (ink).

**Silk and openings**
- No ink on any land or opening. Nearest gaps from ink to an opening: U4 text to U4.1's opening about 2; C14 to
  C14.1 2.8; R1 to R1.2 about 4; R9 to U5.4 6.8.
- The glyphs look complete, so no sign that the fab clipped silk at openings.
- Ink runs over tented vias (listed in item 2); the ring shows through as a darker circle.

**Fab silk shift:** U6's box centre (114.3, 376.8) against the part centre (114.66, 376.15) gives **(−0.36, +0.6)**.
This is the only reference (doubtful).

## 5b. The fab's marks (for the documentation layer)

All three are rotation 0, mirrored (they read correctly from the bottom), filled ink.

**"2433"**
- Box 196.7–322.6 × 472.4–519.2.
- Glyph x-ranges in top view, left to right: "3" 196.7–222, "3" 230.3–257, "4" 261.3–292 (stem 283.4–289.3), "2"
  294.8–322.6.
- Cap height 45.7: stems at x 201.7 run 473.3–519.0, at x 235.0 run 472.4–518.1.
- Stroke 5–8, median 6.0. Advance "3" to "3" 32.1.

**"XY-M4" group**
- Glyphs left to right: "4" ~450.6–472, "M" 473–496, "-" 501.6–522.8 (bar y 540.8–547.2), "Y" 524.3–545, "X"
  548.8–573 (with VL040 inside it).
- Letters span y ~526.6–561, cap about 33 (M's stem 526.6–559.6). Stroke 5–7.2, median 6.0.
- Filled dot: centre (588.2, 555.0), d 9.5–10.5.
- Filled triangle, pointing down: top edge at y about 527.5; top corners about (582.5, 527.5) and (621.5, 527.5),
  rounded by the ink (584.2–619.2 at y 528.4); apex about (602.4, 564). Edges fitted from 6 cuts each: left x = 585.4
  + 0.555·(y − 533.6), right x = 618.6 − 0.53·(y − 533.6).

**"94V-0" and UL logo**
- "0": 446.8–467.9 × 578.2–610.7 (cap 32.5). "-": 472.2–498.0 × 593.7–600.0. "V": ~497–517.6 × ~580–609.
- "4": drawn round VL044 (530, 592.8), ~520–547 × 579–609; its shape is unclear (crop `f94v0b.png`).
- "9": 548.2–569.5 × 580.0–610.9. Stroke 4.2–7.5, median 5.6.
- UL logo: filled italic block, 576.7–623.6 × 578.4–610.8.
  - The left edge leans from (581.3, 583.8) to (576.7, 602.2); the right edge from (623.6, 583.8) to (617.5, 602.2).
  - A U-like left part (x 577–592) and an R-like right part (x 594–623.6), with a slanted slit between them (x
    ~591–595, y 584–602).
  - A notch at x 603–606 for y 597–611, and a small hole d ~1.4 at (607.2, 588.4).

No other fab marks found; the speck at (95, 52) is not designed.

## 6. What the rules would not reproduce

1. **U1's mask-defined openings:** about −1.6 per side on the pins and −1.3 on the diamond. A per-type expansion that
   is negative would reproduce them.
2. **The 13 land openings cut back round tented vias.** KiCad's land openings ignore tented vias, so the bare part of
   the ring would show. Faithful drawing needs the opening minus a disc of r about 8.9 round each via (mask graphic or
   custom opening). The lands are C24.2, R9.2, C25.1, C25.2, R8.1, J3.5, J3.13, J3.24, C2.1, C2.2, C14.2, FB3.1 and
   R3.4's corner (and U4's exposed pad at VL067, margin about 0).
3. **VU005's bare upper ring.** Copper colour, not finished, so damage. Proposed: tented.
4. **P1:** separate finger openings instead of one shared opening. The long pads' openings run out to the board
   edge, and over the tongue's sides at S1 and S2.
5. **LB3:** printed non-mirrored, and its text differs from the part reference FB3.
6. **R9:** printed smaller (ink height 17).
7. **P1's designator** is printed on the bottom although P1 is a top part.
8. **Worn or stained places:** C3's text partly worn (in the stain area); mottled mask stain at x 525–575, y 110–270;
   copper-coloured bared spots on a trace at (508–511, 83–87) and at (300–305, 503–507 / 514–522) beside "2433".
9. **U4's exposed pad:** expansion about 0 in x, so its right strip (0.6–1.2) is under mask after the shift; +1.75 in
   y.
10. **U5's two columns are shifted differently:** the right column's openings −0.84..−1.04 in x, the left column's
    −0.73..+0.68. Possibly the land pitch; doubtful.

## Proposed values

- **Mask expansion per side:** P36 2.49 (sd 0.30, n 48); P39 2.35 (0.31, 18); U5 2.33 (0.34, 14); P34 (FB3) 2.21 (n 3);
  R3 2.20 (n 14); U4 pins 2.06 (0.29, 11); J3 2.00 (0.32, 39); U6 +1.39 (n 4); U1 pins −1.6; U1 diamond −1.3; U4's
  exposed pad x about 0, y +1.75; P1 A2–A11 x 1.67, top 3.08, bottom about 3.3; P1 A1 / A12 x about 1.8, top about
  1.3; P1 S1 / S2 top 3.2 / 2.6; the openings of S1, A1, A12 and S2 run to the board edge. If one value is wanted:
  about 2.3 for the passives / U5 / R3, and about 2.0 for J3 / U4.
- **Corners:** rounded, r about the expansion (median 2.6).
- **Fab mask shift:** (−0.57, −0.21).
- **Vias:** all tented. VU016 stays inside U5.5's opening (via in pad). VU005 as tented. 13 openings are cut back
  round their vias.
- **Text class:** ink cap height 27.6, ink stroke about 5.9 (4.4–7.4); 3-character texts about 68 long, 2-character
  about 45; C23 and R19 condensed (about 54–56 for 3 characters); R9 ink height 17.2. Vertical: R25 and R7 read down
  with letter tops toward −x; U4 reads up with tops toward +x; LB3 reads up, not mirrored.
- **Line class:** 5.9 (U6's box). Dot about 11.4 (U5 pin 1).
- **Silk shift:** (−0.36, +0.6), from U6's box only.

## Doubtful places

- U1 openings smaller than their lands.
- The 13 via cut-backs: KiCad will not cut a land opening round a tented via unless the opening is drawn by hand.
- VU005 partly bare.
- The finger field is separate openings, not one, which differs from what the brief expected.
- LB3 not mirrored, and its text differs from the part reference FB3.
- R9 printed small.
- P1's designator printed on the bottom although P1 is a top part.
- C3's text partly worn; C25's text box only approximate.
- The two columns of U5 openings offset differently.
- U4's exposed-pad opening lopsided.
- In the tongue the photo alignment is unchecked (no vias there); the orchestrator's registration check puts P1's
  fingers within 0.5 median.
