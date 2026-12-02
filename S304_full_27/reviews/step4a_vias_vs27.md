# Step 4a vias: drafter vs27, S304_full_27 (2026-12-02)

Brief: the orchestrator's `S_v4_common.md` + `S_v4_vs27.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work vs27`; scripts and readings `work\S304_full_27\vs27\`.

`S304_full_27\decisions\vias.yaml`: **62 vias (V001-V062), one type (A), all through, no nets.** Readback 0, no
PROBLEM lines. No via under the die, no blind / buried candidate, nothing in the border bands.

**Where**: 1 above R2's bus arch (V001); 2 above the fan-out, in the pours on both faces (V002, V003); 17 in the fan-out
row above the die (incl. V014 at the end of the long F trace, on R1.1's neck on B); 7 in the column right of the die; 11
in the group between U1 / U2 and P3; 4 in the row below the die (in the pours on both faces); 21 in the 3 x 7 field left
of the die (in the pours on both faces).

**How F.Cu reads here**: no sanded sensor-side photo; the mask covers the vias. Each via shows the mask's dimple over its
hole (a dark disc d 7.4-8.4, a white rim at ~d 10.5, a reflection dot near the centre); the pad's copper edge shows only
as a white reflection line on the lit side; vias in the F pour show no pad edge. `measure.py circle` on grey gives rms
8-16 px; on the saturation channel (`--ch s`) rms 0.5-1.6 px.

**Positions**
- F ring centre (7): V004, V012, V023, V035, V036, V041, V048 (pad edge line arcs of 30-47 rays, rms 0.7-2.1 px).
- F dimple centre (51): all others with a whole dimple (V026 a mask blemish, rms 2.9 px). On the 6 vias where both read,
  the ring sits (-0.08, +0.41) from the dimple (sd 0.25, 0.24): not applied (the header says so).
- B ring centre (4): V028, V031, V043, V050 (the die's edge cuts the F dimple).
- X-ray: none.

**F - B agreement**: B ring - F ring mean (-0.17, +0.55), sd (0.46, 0.26), n 7: V004 (-0.20, +0.51), V012 (+0.04,
+0.11), V023 (-0.68, +0.35), V035 (-0.19, +0.97), V036 (-0.94, +0.52), V041 (+0.46, +0.66), V048 (+0.30, +0.75). Most B
pads have traces / necks leaving downwards (pulls the B circle lower). The B holes - the F dimples: (+1.14, -0.54), sd
(0.39, 0.33), n 57 = the `canvas_B` offset reversed (the drills line up on both faces). The +0.55 y: the trace pull or a
`canvas_B` y ~0.4-0.5 short; at the noise limit.

**Sizes (drill 6.0, dia 15.8)**: finished hole from B.Cu only (median 6.03, 5.27-6.83, n 62; F's dimple, median 8.01,
is the mask's dip); ring from B only (clean pads median 15.84, 15.49-16.01, n 12; on F only the reflection line's inner
edge reads, median 14.54, n 7, 1-3 mil wide: not a copper edge). Possible second type: the 3 x 7 field reads 0.2-0.4
larger on both faces (B hole 6.30 vs 5.87, F dimple 8.14 vs 7.91); ranges overlap, no ring to compare: kept in type A
(for the reviewer).

**Vias in or touching a land** (B.Cu, copper merged into the land on the photo; drawn rings overlap the lands by
1.5-3.1):

| Via | Land | Hole to land (mil) |
|---|---|---|
| V017 | joins C1.1's top-left corner | 1.85 |
| V037 | short neck at P3.11's inner end | 3.45 |
| V041 | short neck at P3.13's inner end | 2.35 |
| V058 | joins the right ends of P3.24 and P3.MP | 1.87 / 2.69 |

**Through**: every via shows a hole on F and B.Cu and a barrel on XRay.

**Not vias**: three bright X-ray blobs under the die at (229.6, 331.9), (227.8, 471.5), (393.7, 473.0): no B hole, not at
the same place on XRay@A (a real barrel would be); crops `ud1.png`-`ud3.png`. Numbers dots: 23 in all: TH1, TH2 and 21 on
V001-V003, the 7 die-column vias and the 11 in the right group; none elsewhere.

**Doubtful**: weak X-ray barrels V056 (349.8, 495.5), V057 (385.1, 495.4) (merge with bright copper above; holes clear
on both faces); die-edge vias V028, V031, V036, V043, V050 (the B-ring placements ~0.4-0.9 lower in y than the partial F
readings); V026 (165.8, 322.8) a mask blemish on F.

**Build / DRC** (`--work vs27 --drc`): 160 / 0: 22 clearance (the known U3 bond-land gaps), 62 drill_out_of_range and 62
via_diameter (default 8 / 16 minimums vs 6.0 / 15.8: step 8), 5 hole_clearance and 5 solder_mask_bridge (the touching
vias above), 4 via_dangling (no nets yet).

**Check images** (`work\S304_full_27\views\vs27\`): `chk_F.Cu.png`, `chk_B.Cu.png`, `chk_XRay.png`,
`chk_B.Numbers.png`, `chk_whole_F.Cu.png`, `chk_xbelow_v.png`, `lands.png`.

## The orchestrator (2026-12-02)
- The 51 dimple-placed vias: not shifted (0.4 mil, below what shows at 1x; the reviewer may say otherwise).
- For the readers: the user numbered only 21 vias here (V001-V003, the die column, the right group) and TH1 / TH2; the
  fan-out row, the field left of the die and the row below it carry no numbers.
- Ring sizes pooled across the boards after the reviews; minimum hole / via rules in step 8.
