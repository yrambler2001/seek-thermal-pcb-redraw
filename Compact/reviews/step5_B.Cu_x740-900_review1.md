# Board B, step 5, B.Cu review: x 740-900 (U2 columns 5-1) -- reviewer rbd

Independent review of the B.Cu tracks in the box x 740-900, y 0-473 (mil) on the frozen review build `rv5b`
(photos and drawing only). Design width = raw reading + 0.2 (B.Cu offset). Every number below comes from
`measure.py B cut B.Cu ... --len 6-12` (single profiles across the trace at points I chose along the drawn
tracks, about 2400 cuts in all, most 0.5-1 mil apart), `measure.py B circle`, and `view.py --work rv5b` crops
at zoom 10-20. "Offset" = measured copper centre minus drawn centreline, perpendicular to the track.

## Summary

| class | count |
|---|---|
| wrong | 3 (two neck-down classes on the H2 / H3 escapes, one dogbone class C2-VCE004) |
| doubtful | 0 |
| ok | all other tracks of the box (list below), the five brief points answered |

trackcheck (`trackcheck.py B B.Cu --work rv5b --box 740 0 900 473`): 32 groups joined, 1 open, 0 not drawn,
**0 EXTRA JOIN, 0 loose**. The open group (eastg36 + westg04: C19.2 + VCE035 / C24.1 + VCW031 / C26.1 /
VCE032 / VCW029) is the bottom GND pour, not a track (zones step). Clearance: no DRC item in the box.
Completeness: no plain trace missing, no drawn track without copper under it (every cut along every drawn
track found copper on its axis).

## Wrong

### W1 -- H3 -> J1.4 (TDO_SWO, TBE009): the part next to U2 is a neck-down, `w 3.94`

- Photo: from H3's ball to the bend at (881.55, 318.52) the trace reads clearly narrower than beyond it.
  Cuts every ~1 mil (medians per drawn segment, raw):
  - (820.42, 272.12) -> (835.84, 287.54), after the ball's flare: 3.58-4.16 (flare ends at ~(830, 281.7))
  - (835.84, 287.54) -> (849.15, 287.54): 3.94 (3.55-4.11; 3.55-3.72 in the middle)
  - -> (858.32, 296.71): 3.82 (3.45-4.05)
  - -> (858.32, 312.10): 3.62 (3.39-3.99, 16 cuts)
  - -> (864.74, 318.52): 3.51 (3.23-3.70)
  - -> (881.55, 318.52): 3.63 (3.35-3.89, 17 cuts)
  - beyond the bend: -> (891.07, 328.04) 4.35 (4.01-4.55), the x 891.07 run 4.14 (3.90-4.50, 41 cuts), later
    runs 4.26-4.41.
  So ~3.6 raw (3.8 design) up to (881.55, 318.52), ~4.15-4.35 raw (4.35-4.55 design) beyond: the step
  coincides with that bend (the first cut past it, 0.7 mil on, already reads 4.55).
- Centreline: every run within +-0.1 (medians), corners on the photo's bends.
- Drawing: `w 4.33` all along.
- **Change:** split TBE009 at (881.55, 318.52): part 1 `w 3.94`, path [U2.H3, (820.42, 272.12),
  (835.84, 287.54), (849.15, 287.54), (858.32, 296.71), (858.32, 312.10), (864.74, 318.52), (881.55, 318.52)];
  part 2 `w 4.33`, path [(881.55, 318.52), (891.07, 328.04), (891.07, 368.37), (897.67, 374.97),
  (911.08, 374.97), (914.96, 378.85), (914.96, 392.76), (936.88, 414.68), (997.73, 414.68), J1.4]
  (same points as now, only the width of part 1 changes).

### W2 -- H2 -> J1.1 (TCK_SWCLK, TBE010): the part next to U2 is a neck-down, `w 3.94`

- Photo: diagonal (847.12, 272.12) -> (862.51, 287.51): median 3.61 raw (3.45-3.84, 15 cuts); run y 287.51
  x 862.5-907: median 3.64 (3.36-3.84, 44 cuts, 3.38-3.58 near x 897-905). Beyond the bend at
  (906.95, 287.51): the short jog 4.35-4.76, the x 911.99 run median 4.06 (3.86-4.47, 57 cuts), later runs
  4.16-4.39. The step coincides with the bend (906.95, 287.51) (7 mil east of my box).
- Centreline: within +-0.1 (medians) on both runs.
- Drawing: `w 4.33` all along.
- **Change:** split TBE010 at (906.95, 287.51): part 1 `w 3.94`, path [U2.H2, (847.12, 272.12),
  (862.51, 287.51), (906.95, 287.51)]; part 2 `w 4.33`, path [(906.95, 287.51), (910.20, 290.76),
  (910.20, 296.96), (911.99, 298.75), (911.99, 355.99), (917.39, 361.39), (960.65, 361.39), (967.24, 367.98),
  J1.1] (points unchanged).

### W3 -- C2 - VCE004 (VSSA, TBD010): narrowest reading is mid, not wide

- Photo: cuts across the neck every 0.5 mil from C2's ball to VCE004's ring: 9.89, 9.51, 9.02, 8.58, 8.25,
  **7.99, 7.98, 7.94, 8.14, 8.13, 8.14**, 8.35, 8.58, 8.85 ... 10.41 raw; the waist is 7.94-8.14 raw =
  **8.14-8.34 design** over ~1.5 mil at (849.2, 108.1) - (850.6, 106.7). Straight flare edges, no scratch
  across the waist (zoom-20 crop).
- Rule (short links / dogbones, outer): <= ~7.2 thin, ~7.3-8.5 mid, >= ~8.6 wide. 8.14 is inside the mid band,
  not at its edge. Cross-check: every wide dogbone of this box reads >= 9.19 raw at its waist (D5-VCE005 9.46,
  D4-VCE005 9.61, E5-VCE009 9.21, J3-VCE025 9.26, K5-VCE027 9.19, C24.2-VCE031 10.41), i.e. at or above the
  wide track's own reading (~9.5 raw); a 9.84 track here would overhang the photo's waist by ~0.85 per side.
  The mid R2 legs read 7.32 raw; 7.94 = a mid track plus a little flare.
- Centreline: the neck's centre sits 0.38-0.57 up-left of the drawn line (dogbone, via position; no change).
- Drawing: `w 9.84`.
- **Change:** TBD010 `w 7.48` (mid), path unchanged [U2.C2, VCE004]. (The survey listed C2-VCE004 among the wide
  dogbones; my waist reading says mid. The orchestrator decides.)

## The brief's points

1. **Neck-down on the escapes:** H3 and H2: yes (W1, W2). Every other escape in the box checked near U2 and
   farther on (cuts every 1 mil): no step, thin all along -- B1 XTAL1 4.11-4.28 raw medians on all five runs;
   C1 XTAL2 4.02 / 4.00 / 4.05-4.1; E1 USB0_DP 4.14 / 4.11; F1 USB0_ID 4.30 / 4.05 / 4.28 / 4.16; F3 USB0_RREF 4.19 /
   4.10; K2 CAM_DATA0 4.43 / 4.19; C4 TMS_SWDIO 4.25-4.49; D3 USB0_VSSA 4.39 / 4.25; B2 VDDA 4.36 / 4.26 (50 cuts on
   the y 98.77 run). **E2 USB0_DM** is the closest case: its first diagonal and the y 161.98 run read 3.94 / 3.99
   (3.73-4.07, ~30 cuts), the runs beyond 4.24 / 4.09 / 4.13: a 0.1-0.3 difference, within the scatter, and well
   above the 3.2-3.7 of a neck-down; its pair partner DP reads 4.14 next to U2. Thin all along: ok.
2. **C2-VCE004:** 8.14 design at its waist: mid (W3).
3. **VCE020 -> J2 (`w 3.94` all along):** the y 287.8 run reads 3.54-3.74 raw (x 809.8-816.1, 10 cuts; west of
   x ~809 it is VCE020's flare) and the diagonal into J2 3.39-3.84 (22 cuts, median ~3.65) = 3.6-4.0 design: ok.
   Centreline within +-0.05.
4. **A1 -> VCE001 -> C20.1 at y ~30.3:** VCE001's B.Cu ring reads centre **(899.30, 30.33)** (`circle`, ring
   d 15.29), i.e. the B.Cu ring itself sits 0.57 above the drawn via centre (30.9); the trace runs at y 30.14-30.38
   west of the via (x 884-890) and 30.21-30.34 east of it (x 911-917), straight through the ring's centre. The drawn
   runs at y 30.3 with the 0.85-mil stubs to the via's centre lie inside the ring: ok, nothing to change. The rest of
   A1's escape: vertical x 874.13-874.26 (drawn 874.16), diagonal x+y 911.66-911.84 (drawn 911.80), widths 3.8-4.4:
   thin, ok.
5. **D2-D1 at y 146.9:** the run between the balls reads y 146.83-146.97 (median offset +0.02, 4.22-4.61 raw):
   the trace really runs ~0.76 below the ball centres; the 0.76-mil stubs inside D2 / D1 are right (Ends rule).
   ok.

## Checked and found right (ok)

Dogbones / short links (scan every 0.5 mil from land edge to ring edge; narrowest raw -> design):
- thin: A5-VCE002 5.54 -> 5.74; A4-VCE002 6.10 -> 6.30; E3-VCE010 5.76 -> 5.96; F2-VCE011 5.54 -> 5.74;
  G3-VCE018 5.79 -> 5.99; G1-VCE012 6.45 -> 6.65; H1-VCE019 6.41 -> 6.61 (axis 0.36 off, dogbone); J4-VCE020
  6.05 -> 6.25; J1-VCE022 4.90 -> 5.10 (axis 0.36 off); K4-VCE024 6.11 -> 6.31; K3-VCE028 5.69 -> 5.89; K1-VCE029
  6.04 -> 6.24; D1-VCE007 4.72 -> 4.92; F5-VCW023 (the part in the box) 5.99 -> 6.19.
- wide: D5-VCE005 9.46 -> 9.66; D4-VCE005 9.61 -> 9.81; E5-(764.15, 193.6)-VCE009 9.21-9.33 -> 9.41-9.53 (both
  segments, centre within 0.15); E4-VCE009 10.45 -> 10.65 and VCE009-F4 11.09 -> 11.29 (their axis reads ~0.4 west
  of the drawn line: below the 0.5 limit, flare-dominated); J3-VCE025 9.26 -> 9.46; K5-VCE027 9.19 -> 9.39;
  C24.2-VCE031 10.41 -> 10.61 (1.6-mil gap, all flare).
- short land-via links: C19.1-VCE034 (RESET_N) 6.75 -> 6.95: thin. **C19.2-VCE035 (GND) 7.13 -> 7.33** (waist
  7.13-7.35 raw over 1.5 mil at y 407-409): at the thin / mid edge; by the neighbour of the same kind (its twin
  C19.1-VCE034, thin) thin: ok as drawn. Note for the zones step: this neck sits between two pour pockets and
  C19.2 also joins the pour by a ~6-mil bridge on its west side (y ~395.4, 5.9-6.2 raw at x 881-882), and VCE035
  is solid in the pour, so the neck looks like one of C19.2's thermal spokes.

Runs (centre offset medians; widths raw):
- A-row links A4-A3 / A3-A2 / A2-A1 (y 51.65): offsets -0.20 / -0.21 / -0.31, widths 4.04 / 4.31 / 4.19: thin, ok.
  A3-B3: +0.17, 3.99: ok.
- B2 -> VCE003 (VDDA): +0.25 / +0.01: ok. C4 -> VCE008 (TMS_SWDIO): all four segments within +0.1: ok (its gap
  to D4's ball reads 4.97-5.35 raw, the listed tight spot).
- D3 -> VCE006 (USB0_VSSA): -0.22 / +0.04: ok. D1 -> VCE007: -0.21: ok.
- F3 -> west (USB0_RREF): diagonal -0.32, y 224.58 run +0.09: ok. K2 -> west (CAM_DATA0): -0.01 / +0.13: ok.
- B1 (XTAL1): first run -0.33 (y 82.81 vs 83.14), others within 0.16: ok. C1 (XTAL2): -0.17 / -0.01: ok.
- E2 (USB0_DM): -0.04 / -0.16 (to -0.25) / +0.01: ok. E1 (USB0_DP): diagonal +0.05 past the flare: ok; the
  9.4-mil horizontal stub from E1's centre to (883.58, 177.63) lies on the ball's flare (copper 175.8-185.8 at
  x 883.6). F1 (USB0_ID): -0.32 / +0.04 / -0.06: ok.
- H3 / H2 escapes: centrelines and corners ok (widths: W1, W2). H3's 9.2-mil stub to (820.42, 272.12) lies on the
  ball's flare (copper 269.8-280.1 at x 820.4).
- VCE020 -> J2: ok (point 3).
- All segments are exactly 0 / 45 / 90 degrees except the dogbones / ball-via links (ball to via centre, as the
  rule allows).

## Undrawn copper in the box (for the zones step)

1. **Top-edge GND pour** (y ~24-45, from west of x 740 to its slanted east end (877, 26) - (866, 41)): joins A5
   (x ~743-752), A4 (~777-786), A3 (~807-815) and A2 (~836-848) by short fingers between W-shaped laminate notches
   (one copper tooth hangs into the notch at x ~765, joining nothing). A1 is not joined to it directly (dark gap
   along the slanted end); VCE002 neither. All these balls are already joined by the drawn tracks.
2. **Bottom GND pour** (x ~740-900+, y ~352-445): joins VCE032 (wide neck on the ring's east side, pocket
   (802-822, 398-412) below it), VCE035 (solid), C19.2 (west bridge ~6 raw at y ~395.4 and the neck to VCE035,
   pockets (876-890, 397-412) and (898-910, 403-411) beside it), and C24.1 through a ~6-6.8-raw bar at y ~395.4
   (x ~733-743) into a dead-end pour sliver at x ~744.5, y ~381-392 (3.6-3.8 raw, ends at the CAM_DATA0 trace's
   clearance; pour between C24.1's relief gap and C24.2's clearance, not a trace). Clearances around VCE033
   (SPIFI_SIO2, isolated), C24.2 + VCE031 (VDD), C19.1 + VCE034 (RESET_N, U-shaped), the K-row vias, the CAM_DATA0
   and TDO_SWO traces.
3. **East pour piece**, west tip at (885-900, 158-172), widening east to ~(935, 195) between the USB0_DM trace and
   C21.1's clearance (outside the box beyond x 900); joins nothing inside the box.

## Not checked here

Parts of the border-crossing tracks outside x 740-900 (their far ends: VCW023, the west runs of USB0_RREF /
CAM_DATA0, X1 / C20 / C21 / L3 / J1 / VE023) belong to the neighbouring boxes; trackcheck reports all their
groups joined.
