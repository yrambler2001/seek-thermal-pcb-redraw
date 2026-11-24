# Board D step 6b, plane pilot In1 / In4: drafter dzp's report (2026-11-24; saved by the orchestrator)

Files `D/decisions/zones/planes.yaml` (4 zones: ZP01 In1 GND; ZP02 In4 VDD (R1), ZP03 +2V8 (R2), ZP04 VIN_LDO (R3); all
`min_width: 2.5`, no clearance values) and `D/decisions/joins/planes.yaml` (61 entries JP001-JP061: In1 39, In4 22; all
`spokes`, disc 23.5, gap 8.45).

## Self-check (`draw.py D --work dzp --drc --no-photos`)

- No PROBLEM, no "has no fill"; readback 0 differences. trackcheck In1 1 / 1, In4 3 / 3 joined, 0 open / extra / loose.
- DRC: nothing involving a zone / In1 / In4; 41 via_dangling gone vs the shared build. "New": P1 S1 / S4 edge clearance
  now reported against an Edge.Cuts arc (the outline's new tongue dent, not the planes).
- zonecheck: the outline from the readback did not close (outline endpoints 0.001-0.002 apart; orchestrator: the dent
  arcs' rounded angles, fixed after the report), so it ran with `--box 0 0 638.5 957.9`; the one large MISSING blob
  (4225 mil^2, lower-left notch) is background outside the board. All others <= 8 thick and explained: scratch / stain
  patches (W of VL007, both tip corners In1), one mean per side on the upper-left edges, In1 left-column relief rings
  (blurred), 1.5-mil split-edge slivers.

## Edge pull-back per segment (raw mine [raw survey] -> drawn = raw + 0.25)

| segment | In1 | In4 |
|---|---|---|
| top | 16.70 [16.73] -> 16.95 | 15.85 [15.85] -> 16.10 |
| right | 17.14 [17.12] -> 17.39 | 16.52 [16.44] -> 16.77 |
| left | 17.61, -0.68 (In1 left-column shift) -> 17.18 | 17.25 -> 17.50 |
| chamfer | 22.27 [22.07] -> 22.52 | 19.96 [19.87] -> 20.21 |
| tip | 16.91 [16.86] -> 17.16 | 17.70 [17.65] -> 17.95 |
| notch R / L | 20.23 / 19.63 | 20.41 / 17.84 |
| step R / L | 17.85 / 18.49 | 18.50 / 18.83 |
| tongue R / L | 20.4-20.6 / 19.6-19.7 | 19.7-20.5 (no dent) / 17.8 above, 20.8 below |
| body flats R / L | 13.55 / 15.40 | 14.40 / 14.70 |

- Every corner is the copper's own arc: a fillet tangent to the two measured side lines (fit 0.14-0.31 on clean corners,
  up to 1.25 on scratched / blurred ones: In1 left notch corner, bottom-left corners). Top-right: In1 r 56.9 about
  (564.21, 73.85), In4 r 60.5 about (561.23, 76.6). In1's tongue dent is its own arc ~4 deep (R r 62.6, L r 67.3); In4's
  right tongue side shows no dent (one slight slant); its left side steps in at y ~878 and does not come back.
- In1 left-column shift: +0.68 measured (survey +0.84; anti-pad centres VU056 / VL045 / VL053, VL039's relief disc),
  applied to In1's left side and bottom-left corner only.
- Upper-left edges, both layers: the copper sits further in than the drawn mean (In1 18.31 for y 150-300 vs 17.16 below;
  In4 18.98 for y 150-375 vs 16.39 below, up to 5.7 at y 115-130); kept one mean for the left segment (the rule).
- In4 right edge: the copper between the VL022 / VL031 anti-pads sits at x 618.08 (y 455-493): drawn there.

## In4 split

21 straight pieces, all 0 / 45 / 90, plus the 45-degree chamfer at (506, 310.6), legs 9.06; centrelines within 0.3 of
dzi's (1-11 cuts each). Gap 7.93 raw (n 119), 7.96 (n 113 without cuts at merging anti-pads) = 8.43 corrected; drawn
8.5 (each region's edge 4.25 from the centreline); a plain T; every end opens into the edge clearance. Near the T (x
140-165) the gap reads 5.9-6.6 raw: drawn at the constant 8.5.

## Joins

- Standard (51 vias): 4 diagonal spokes 7.35, each checked on the bare photo plus a level reading at the 4 lens and 4
  spoke spots.
- Exceptions In1: VU038 no NE; VU061 no NW (its SE spoke 7.85-8.63: standard; the survey's narrow reading was a
  scratch); VU057 / VU058: the facing lenses absent, filled by a 22.9-wide spoke toward the other via, VU057 no NE,
  VU058 no SW; **VL059 / VL061 (new, missed by the survey): the same pattern, solid copper between them** (level 217-237
  where the lenses would be; zonecheck's 235 mil^2 MISSING blob there gone); VU073 no SW; VL007 all four, three
  narrower (spoke_w NE 5.75, SE 4.94, SW 4.74, NW 7.35); VU074 only NE / SE (the rest in the edge clearance).
- Exception In4: VU052 no SE. VU064: kept 4 spokes (its W / S lenses run into split 1; the survey's "solid W side" is not
  what the zoom-10 crop shows). VL026 / VL030: no change needed (the facing spokes are already cut by the neighbour's
  lens).

## Doubtful

- VL066 (In1): relief (-1.2, +1.1) off the drawn via, the drill hole moves with it; In4 / In2 agree with the via within
  0.5: a local In1 photo shift; relief drawn on the via.
- VU073 / VL007 (In1): heavy scratches over the shared lens (the missing SW spoke and the narrow widths come from
  hard-to-read cuts).

## For a reviewer first

1. The upper-left edges on both layers (one mean vs a 2-6 mil inward bulge). 2. VL059 / VL061 and VU057 / VU058.
3. VL007 / VU073. 4. VU064's lenses. 5. In4's left notch outer corner (a large round r 24, In1's is sharp).

Working files: `work/D/views/dzp/` (zc_In1.png, zc_In4.png); helpers / logs / measured points in the orchestrator's
scratchpad `dzp/`.
