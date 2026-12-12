# Step 8 (the user's review): pour edges, one shape for all layers (drafter p9, 2026-11-25)

Brief: the user's findings 4 / 5 ("layers have a rough edge for example In3 left side ... straight and symmetrical
where possible", "usb has nonsymmetrical layers ... similar and symmetrical across layers if possible") and the
user's choice "one shape, all layers". Saved by the orchestrator from the drafter's final report.

I've redrawn the board-edge parts of all six layers' pours and planes as one shape S, set in by one distance per
layer. The private build is clean: no PROBLEM line, `readback check: 0 differences`, DRC 0 violations and 0
unconnected (12 excluded as before). Trackcheck shows the same groups joined as before (F.Cu 108 / In1 1 / In2 22 /
In3 18 / In4 3 / B.Cu 72), with no open groups, no EXTRA JOIN, and loose only the floating islands.

The main finding: one shape cannot fit the tongue sides on every layer. Everywhere else the planes (In1 / In4) sit
6.3-7.8 mil further in than the pours. On the tongue sides they sit about 2.7 mil further in still. S takes the
robust compromise, so on the tongue sides the pours are off by +0.3 to +1.3 and the planes by -1.2 to -2.9. If the
user wants the planes' tongue to match the photo, it needs a per-class exception there.

## S (mil; the full definition is in the `planes.yaml` header)

- **Top region (one shape for all layers):**
  - Top edge y 0.082. Top-right corner R 76.362 about (562.272, 76.444). Right side x 638.634.
  - Chamfer x + y = 109.048 at 45 deg. Blend from the left side into the chamfer R 53.162; from the chamfer into the
    top R 15.755.
- **Mirror-symmetric below the top corners, about x = 319.344:**
  - Left side x 0.054, the mirror of the right side. The readings allow this: the left and right means over the six
    layers are -0.24 and -0.09.
  - Body bottom corners R 75.116 about (563.518 / 75.170, 686.651). They run straight into the notches' inner
    corners at y 761.767; the bottom flat came out at length 0.
  - Notch inner corners concave R 22.85 about (563.518 / 75.170, 784.617).
  - Notch sides x 540.668 / 98.019. Notch outer corners R 12.741. Steps y 830.987.
  - Shoulders concave R 6.091.
  - Tongue sides x 483.263 / 155.424.
  - Dent: the sides step in 3.783 between y 885.663 and 906.301. Set in by d, each layer's copper dent is an arc of
    radius d about S's inner corner, a straight bottom, and the mirror arc.
  - Tongue-tip corners sharp. Tip y 957.308.
- **Pull-back d per layer:**

| F.Cu | B.Cu | In1 | In2 | In3 | In4 |
|---|---|---|---|---|---|
| 10.484 | 10.211 | 17.168 | 10.063 | 9.944 | 16.965 |

  The gauge is set so that S's top, left and right sides sit on the current outline's long edges. d is therefore
  each layer's pull-back from those edges.

## How it was fitted

- **Readings:** fresh measure.py `edges` readings at a fixed threshold per layer.
  - One spot every 2.5 mil along the old outlines' board-edge parts, with a +-6 mil profile along the local normal.
    The first copper-to-laminate crossing that is followed by at least 2 mil of laminate.
  - Rays every 3 deg at the tip corners, the notches' outer corners and both chamfer ends.
- **Corrections:** each reading moved inward by half its layer's reading offset. In1's left column shifted -0.68 in
  x, as in step 6b.
- **Left out:** readings more than 2.5 from the old outlines (anti-pads, scratches), and stretches where no pour runs
  along the edge: F.Cu / B.Cu tongue lands below y 869; F.Cu's pocket at VL022; In3's TMS_SWDIO trace (y 150-468);
  In4 between the VL022 and VL031 anti-pads.
- **Fit:** robust (Huber 0.6) least squares of all S parameters and the six d together.

| | F.Cu | B.Cu | In1 | In2 | In3 | In4 |
|---|---|---|---|---|---|---|
| points | 1132 | 1142 | 1283 | 1430 | 1300 | 1321 |
| rms | 0.63 | 0.59 | 1.17 | 1.10 | 0.96 | 1.83 |

- **Choices the fit made:** the tip corners come out sharp (rounder corners would help In2 / In3 right but hurt their
  left). A first dent model (sloped ramps) was replaced, because its offset geometry broke for the planes, then
  refitted.

## Residuals (photo edge minus drawn, mean / largest; + = the photo's copper reaches further out)

| segment | F.Cu | B.Cu | In1 | In2 | In3 | In4 |
|---|---|---|---|---|---|---|
| top | -0.34 / -1.15 | -0.74 / -1.38 | +0.29 / +2.46 | +0.07 / -1.31 | -0.08 / -1.76 | +0.97 / +1.45 |
| top-right corner | -0.19 / +0.96 | -0.10 / -0.80 | +0.38 / -1.48 | -0.28 / -2.10 | -0.38 / -1.49 | +0.21 / +1.03 |
| right | -0.39 / -1.19 | +0.68 / +1.29 | -0.35 / -2.73 | -0.23 / -0.91 | -0.42 / -1.52 | +0.18 / -1.72 |
| bottom-right corner | -0.11 / +0.66 | -0.11 / -0.37 | +0.18 / -1.42 | +0.36 / -0.90 | +0.17 / +3.04 | +0.17 / +0.40 |
| notch inner R | +0.02 / +0.48 | +0.05 / +0.39 | +0.44 / +1.09 | +0.40 / +0.81 | +0.27 / +0.89 | +0.27 / +0.77 |
| notch side R | +0.05 / +0.35 | -0.07 / -0.29 | +0.61 / +1.15 | +0.07 / +0.39 | -0.13 / +1.58 | +0.21 / +0.49 |
| notch outer R | -0.33 / -0.69 | -0.30 / -0.48 | +0.51 / +1.04 | +0.64 / +1.22 | +0.24 / +0.60 | -0.27 / -1.33 |
| step R | -0.12 / +0.56 | -0.13 / -0.44 | +0.74 / +0.97 | +0.37 / +0.80 | +0.04 / +1.84 | +0.04 / +1.09 |
| shoulder R | +0.83 / +1.78 | +0.38 / +1.37 | -0.88 / -1.90 | +0.78 / +1.62 | +0.72 / +1.48 | -0.54 / -1.18 |
| tongue R | +1.32 / +1.58 | +0.65 / +0.91 | -1.57 / -2.04 | +1.33 / +1.96 | +0.28 / +1.00 | -1.16 / -1.50 |
| dent R | - | - | -1.77 / -2.18 | +1.52 / +2.11 | +0.87 / +1.21 | +1.69 / +2.50 |
| tongue R below dent | - | - | -1.69 / -2.43 | -0.11 / -3.97 | +0.59 / +1.11 | -1.86 / -2.06 |
| tip corner R | - | - | -0.97 / -2.32 | -3.95 / -4.12 | -1.38 / -3.03 | -1.65 / -2.09 |
| tip | - | - | +0.36 / -1.52 | +0.09 / -3.87 | -0.40 / -2.57 | -0.40 / -4.76 |
| tip corner L | - | - | -2.55 / -3.19 | +0.30 / +0.94 | +0.97 / +1.83 | -0.37 / -2.52 |
| tongue L below dent | - | - | -3.10 / -6.18 | +0.74 / +1.17 | +1.30 / +1.62 | -4.86 / -5.03 |
| dent L | - | - | -2.85 / -5.47 | -0.83 / -4.48 | +0.99 / +1.49 | -2.11 / -4.74 |
| tongue L | +0.51 / +0.67 | +0.82 / +1.24 | -2.92 / -4.09 | -5.09 / -6.30 | +1.08 / +1.35 | -1.89 / -2.29 |
| shoulder L | +0.38 / +1.07 | +0.32 / +1.35 | -1.54 / -4.29 | -2.67 / -4.82 | +0.41 / +1.34 | -0.97 / -1.82 |
| step L | +0.05 / +1.40 | -0.13 / -0.53 | +0.76 / +0.93 | -0.11 / +0.36 | -0.40 / -0.73 | -2.50 / -6.81 |
| notch outer L | -1.08 / -1.31 | -0.17 / -0.24 | -0.32 / -1.32 | +0.14 / +0.24 | +0.04 / -0.43 | - |
| notch side L | +0.00 / -0.67 | -0.05 / -0.32 | -1.54 / -3.44 | +0.02 / -1.08 | +0.45 / +0.82 | -2.18 / -7.10 |
| notch inner L | +0.11 / +0.46 | -0.09 / -0.70 | -0.42 / -1.88 | -1.32 / -4.24 | -0.13 / -1.25 | +0.17 / +0.67 |
| bottom-left corner | -0.31 / -2.05 | +0.07 / +0.57 | -0.47 / -2.65 | -0.20 / -4.02 | -1.41 / -4.18 | -0.64 / -3.39 |
| left | +0.54 / +1.27 | +0.13 / +0.95 | +0.04 / -2.27 | -0.80 / -5.55 | -0.44 / -3.54 | -0.89 / -5.11 |
| left-chamfer blend | +1.60 / +3.22 | -0.75 / -1.69 | -0.77 / -3.44 | -0.12 / -3.55 | +1.85 / +3.68 | -5.59 / -6.96 |
| chamfer | +0.13 / +0.70 | -0.35 / -1.90 | -2.04 / -4.20 | -0.07 / -1.75 | +0.23 / -1.80 | +0.25 / -2.92 |
| chamfer-top blend | -0.29 / -0.50 | -2.08 / -2.41 | -0.63 / -3.71 | +0.06 / +0.21 | +0.57 / +0.92 | +0.66 / +1.32 |

**Places where a layer differs from S by more than ~1.5:**
- **The planes' tongue sides,** as described at the top.
- **In2's left tongue above the dent:** the copper sits about 5 further in (x 170.4 against 164.3-165.4 on the other
  pour layers).
- **In4's left tongue below the dent** has no return (4.9). **In4's right side** has no dent; the user accepted that
  it gets one (+1.7).
- **Upper-left blend from the left side into the chamfer:** F.Cu and In3 are sharper on the photo (+1.6 / +1.9); In4
  has a large round (-5.6).
- **In1's chamfer** sits 2.0 further in on the photo.
- **B.Cu's blend from the chamfer into the top** is a bigger round on the photo (-2.1).
- **In4's left notch outer corner** is a round of radius about 20 on the photo.
- **In2's right tip corner** is a round of radius about 17 on the photo (-3.95 at the corner).
- **The ragged parts of the left sides** (In2, In3, In4) deviate by up to 3.5-5.5.
- **In3's bottom-left corner** is an S-curve on the photo (-1.4).
- **In4's top** reads 1.0 further out than its other sides.

The last item and In1's lower-left reading about 1 mil to the right look like photo registration near the board
edges, beyond the last vias.

## What changed per zone (only `D\decisions\zones\*.yaml`)

Zone ids kept. Each changed zone's note keeps its history and adds "USER REVIEW (step 8, 2026-11-25, 'one shape, all
layers') ..." with d, the readings, the per-segment residuals and the changes.
- **ZI201 (In2) and ZP01 (In1):** the whole outer ring is now S set in by d. ZI201's holes were already straight;
  ZP01's hole is unchanged.
- **ZF01 (F.Cu):** the whole edge is S. The piece at y 888 across the fingers stays; on F.Cu the dent reaches y 888,
  inside the end pads' clearance. VL022's pocket became a notch in the outer edge (lines fitted to the traced
  points; the old hole's right side would have sat 0.65 inside the new edge). Pockets straightened onto line fits of
  their measured points: U3_POCKET, U34_SE, U38_UL, U38_LL, U38_NE, VIN_NOTCH.
- **ZB01 (B.Cu):** the edge is S from the left tongue side at y 870.7 round to the right one; the bottom across the
  fingers and round the islands stays. U5.4's notch and the pocket below it, and U4's two free edges, straightened.
- **ZI301 (In3):** the edge is S; the TMS_SWDIO channel stays. The free edge SE of VL022 re-measured: one arc about
  (609.58, 434.53), radius 32.48 (rms 0.19). The two waist holes (VU051 / VU060 and VU041 / VU042) are rectangles at
  the measured copper ends.
- **ZP02 / ZP03 / ZP04 (In4):** the edge is S. The split centrelines unchanged; their ends meet the new edges at x
  621.669 and x 17.019. Between VL022 and VL031 the edge re-measured: a notch at x 618.07, a step at x 620.22, and
  the photo's own slants (replaces the old four-point steps).
- **`planes.yaml` header:** a comment block with S's segments, the axis, every d, the fit method and the named
  deviations.
- **Not changed:** the small neck zones ZF03, ZB04, ZB05 and ZB06 (they don't run along the board edge and were
  traced to the photo's shape on purpose; straightening them would need new measurements).

## Checks

- **Board outline:** `outline.yaml` was unchanged while p9 built (same checksum as at the start), so no DRC finding
  comes from o9's outline. The closest drawn outline to the step-2 board edge is 4.83 (In3 at the tongue tip's left
  corner; was 4.03). If o9 moves the tip corners, this distance changes.
- **zonecheck, every layer:** the straightened pockets show the same small blobs as before. In the edge band, the
  new blobs are the deviations named above, e.g. In1 EXTRA on the tongue sides (404 / 203 mil^2) and the chamfer
  (199); In4 EXTRA upper-left (378) and a thin 1-1.5 MISSING strip along the top (346); In2 EXTRA on the upper-left
  side (313) and left tongue (329); In3 EXTRA at the bottom-left corner (206) and MISSING at the bottom-right corner
  (73). Blobs that were already there and are not p9's: F.Cu P1.S4 / S3 lands drawn past the photo (388 / 82), and
  In1's light band in the laminate (494 at the left notch).

## Crops (`work\D\views\p9\`)

- `in3_left_old_new.png`: In3's left side, old (left) and new (right)
- `tongue_all.png`: the tongue on all six layers (one `tongue_<layer>.png` each)
- `dentR_3.png`: the right dent on In1 / In3 / In4, zoomed
- `corner_TR.png`, `corner_BR.png`, `corner_BL.png`, `corner_CH.png`: each corner and the chamfer on all six layers
  (`c_<corner>_<layer>.png` each)
- `zc_<layer>.png`: the zonecheck pictures

Helper scripts, readings and fit results: the session scratchpad `p9\` (not kept); the zone files as they were
before the edit are in its `orig\` subfolder.

## Addendum (2026-11-25): the user's "apply shape on 1-4" (r9 W2 / W3 / W4 / W7), drafter p9

After review r9 the user saw difference pictures of four places (work/D/views/u9/diff_*.png) and chose: "apply shape
on 1-4 (on all)": each place follows its own photo instead of the common shape S. Applied in `zones/in2.yaml` and
`planes.yaml` (`fcu.yaml`, `bcu.yaml`, `in3.yaml` unchanged); build with r9's new outline: readback 0, DRC 0 / 0
(12 excluded); trackcheck In1 / In2 / In4 1 / 22 / 3 joined, no EXTRA JOIN.

1. **The planes' own tongue (ZP01 In1, ZP04 In4):** S's tongue parameters refitted to In1 + In4 readings together
   (280 / 272 points, rms 0.80 / 1.07; In4's right dent window left out, item 2; S's axis, steps and tip kept):
   tongue sides x 481.153 / 157.535 (S 483.263 / 155.424), shoulders concave r 8.498, dent 3.615 deep between y
   882.86 and 913.14 (inner corner r 2.494), tip corners one symmetric radius (copper r 3.8 In1 / 4.0 In4). In1 copper
   sides x 463.99 / 174.70, dent bottom 460.37 / 178.32; In4 copper left side 174.50.
2. **In4's right tongue side (ZP04) without a dent:** straight at x 464.870 from the shoulder to the tip corner
   (readings every 1 mil y 838-938, lean 0.58 deg: drawn vertical).
3. **In2's left side (ZI201):** shoulder r 16.75 (rms 0.63); upper side x 169.946 down to y 905.08 (photo leans 0.9
   deg: drawn vertical); a step line at the photo's own angle (18.9 deg off vertical) out to S's lower side at
   (165.487, 918.13); the lower side stays S (photo 0.8 further out).
4. **In4's left step corner (ZP04):** a round, copper r 23.25 (rms 0.64; the cut along the diagonal 9.63, r9 9.7; a
   45-deg chamfer fits worse, rms 1.06); the right corner stays square.

Before / after (diff1.py: drawn minus photo, + = drawn copper further out; mean / max):

| Place | before | after |
|---|---|---|
| In1 tongue, left | +3.83 / +11.77 | +1.54 / +9.66 |
| In1 tongue, right | +1.81 / +2.95 | -0.43 / -2.38 |
| In4 tongue, left | +2.53 / +5.09 | +0.28 / +2.89 |
| In4 right side | +0.02 / -2.61 | -0.07 / +0.58 |
| In2 left shoulder and side | +2.44 / +6.80 | +0.10 / +2.34 |
| In4 left step corner | +2.76 / +9.56 | -0.06 / -1.28 |

zonecheck EXTRA (mil^2) before -> after: In1 tongue 751 -> 238, In4 tongue 530 -> 138, In4 step corner 132 -> 4, In2
left side 333 -> 42 (In1's MISSING ~266 is the light band outside the copper, as before).

Left: the tip corners read differently per corner against their own sides (In1 left ~r 9, In1 right 2-5, In4 right
3-5, In4 left square; r9's ~16 for In4 left came from the drawn corner, In4's left side below the dent sitting 2.8
further in): the one fitted radius leaves In1's left tip corner short (+9.7 max at y 928-935, 51 mil^2). In4's left
side below the dent has no return on the photo (x ~177.3, drawn 174.5: 55 mil^2). In4's tip reads 0.4-1.5 inside the
drawn line (83 mil^2). In1's lower left reads ~0.7 right of the mirror (+0.3 to +0.9).

Pictures (work/D/views/p9/): diff_before_* / diff_after_* for in1_L, in1_R, in4_L, in4_R, in2_L, in4_step;
zc_after_in1_tongue / in4_tongue / in2_L; tips_planes.png.

## Addendum 2 (2026-11-25): one tongue profile on all layers (replaces addendum 1), drafter p9

The user, after looking again (verbatim): "i see usb part on in1/2/3/4 is different - it should be very similar and
symmetrical, only might be narrower or wider etc. i see a different cut and different rounding and different edge.
different edge style is a cut/image editing artifact. In4's step corner should be fixed and symmetrical - not round."

- **Reverted** (addendum 1's items 2-4): In4's right tongue side has its dent again (mirror of the left); In2's left
  shoulder / upper side are the mirror of its right again; In4's left step corner is square like its right corner and
  every other layer's.
- **One tongue profile, a translated copy on every layer** (not an offset of S, so the radii no longer change with d),
  mirror-symmetric about S's axis x 319.344: shoulder fillets concave r 16.297; dent 3.814 deep, straight bottom y
  887.070-905.140, each transition a concave arc r 17.449 tangent to the bottom, meeting the side in a sharp corner
  at y 876.182 / 916.028 (a rounded entry fitted to zero); tip corners sharp (fitted radius 0).
- **Fit:** the readings of all six layers together (tongue region y > 806, x 126-513; F.Cu / B.Cu only above y 869),
  each layer's half-width, step y and tip y free; robust (Huber), then readings > 2 mil off the first fit dropped and
  refitted (In1 10, In2 45, In3 3, In4 63: In2's set-in left upper side, In4's dent-less right side, In4's left step
  round, In4's left side not returning below the dent, the rounded tip corners). F.Cu / B.Cu get the same shoulder
  radius with their own side / step positions (their outlines still close across the fingers at y 888 / 870.7). The
  rest (body, notches, chamfer, top) stays S set in by d; the step lines take each layer's fitted y.

| Layer | Side x left / right | Half-width | Step y | Tip y |
|---|---|---|---|---|
| In1 | 174.761 / 463.927 | 144.583 | 814.532 | 940.553 |
| In2 | 164.547 / 474.141 | 154.797 | 820.911 | 947.511 |
| In3 | 164.387 / 474.300 | 154.956 | 820.788 | 947.049 |
| In4 | 174.112 / 464.575 | 145.232 | 813.956 | 939.887 |
| F.Cu | 164.933 / 473.755 | 154.411 | 820.391 | - |
| B.Cu | 164.828 / 473.859 | 154.516 | 820.516 | - |

Drawn minus photo (diff1.py, mean / max), left | right: In1 +1.82 / +10.24 | -0.35 / -2.38; In2 +3.00 / +7.89 |
-0.23 / +5.70; In3 -0.10 / -0.89 | +0.31 / +2.58; In4 +0.82 / +3.35 | -1.58 / -4.36; In4 step corners +2.74 / +9.52 |
+0.05 / +1.62. The drafter's own readings (photo minus drawn, all readings): In1 -0.52 / +0.29, In2 -0.92 / -0.32
(-0.12 / +0.03 without the dropped ones), In3 +0.27 / -0.43, In4 -0.42 / +0.25 (+0.23 / -0.14), F.Cu / B.Cu within
+-0.15. The large values are the photo differences the user called artefacts, now deviations instead of drawn (In2's
left upper side ~5 set in to y ~912, In4's right side without a dent (up to 3.8), In4's left side below the dent
(~2.8), In4's left step round (r ~23, drawn square), rounder photo tip corners (In1 left r ~9, In2 right r ~17, In3
right r ~9), In1's lower part ~0.7 right of the mirror).

Build (work p9, r9's outline): readback 0, DRC 0 / 0 (12 excluded), trackcheck F.Cu 108 / In1 1 / In2 22 / In3 18 /
In4 3 / B.Cu 72 joined, no EXTRA JOIN; closest drawn outline to the board edge 5.17 (In2, tongue tip left corner).
Pictures (work/D/views/p9/): diff_tongue_<In1..In4>_<L|R>.png, diff_tongue_In4_stepL / stepR.png,
tongue_In1-In4.png (composite), tongue_side_L_In1-In4.png / tongue_side_R_In1-In4.png.
