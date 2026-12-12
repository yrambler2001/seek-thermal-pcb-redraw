# S206_full step 8b draft (drafter d8s206f, 2026-12-03)

Start: the orchestrator's 8a build `o8a` (DRC 1 error: hole clearance, In2 CAM_VCC2 past V024; 0 unconnected; 4
dangling vias excluded EXF01-04). My build: `--work d8s206f`. Units mil, board frame.

## Files and entries changed (3 entries in 2 files)

| File | Entry | Change |
|---|---|---|
| `decisions/tracks/In2.Cu/main.yaml` | TK007 (CAM_VCC2, V034 -> V048) | re-routed (item A) |
| `decisions/tracks/In2.Cu/main.yaml` | TK011 (CAM_VCC14, V012 -> V040) | re-routed to make room for TK007 (item A) |
| `decisions/footprints/MH_PTH_41_61.yaml` | pad 1 (TH1 / TH2) | `In1.Cu` added to `layers` (item B) |

`teardrops/main.yaml` unchanged (item C accepted). No exclusions, rules or other files touched. Every changed entry's
note ends with `STEP 8 d8s206f (2026-12-03): ...`.

## A. Hole clearance 7.5: the In2 CAM_VCC2 track (TK007)

**No shift or bend in place fits.** TK007 ran W on y 342.4 between V024 (CAM_FRAME, bare hole on In2) and V030
(ARESET_N, In2 pad d 15.1 because TK005 starts there). The two centres are 24.61 apart; a 2.76 track needs 3.0 (drill r)
+ 7.5 (hole clearance) + 2.76 + 3.94 (board clearance to V030's pad) + 7.55 (pad r) = **24.75: 0.14 short**, whatever
the angle. The other gaps in the via column at x ~211 below TK011's crossing: V021 / V024 (both bare holes) 22.92 apart,
23.76 needed (0.84 short). TK005 (from V030 down) and TK006 (from V033 down) close V034's west and south, so CAM_VCC2
must cross that column. The only gap that fits is **V016 (In2 pad) / V021 (hole): 30.40 apart, 24.75 needed** -- but on
its west side TK011 (CAM_VCC14) ran down x 198.5 from y 239.7 to 299.7, right across it. So both supposed tracks move
(both in the X-ray-blind fan / cap-column area, as their S3b notes say; their joins unchanged):

- **TK007** `[V034, (259.9, 331.0), (223.9, 295.0), (203.2, 295.0), (146.0, 352.2), (146.0, 419.3), V048]`: N out of
  V034, NW on x-y -71.1 between V025 / V018, W on y 295.0 between V016 and V021 (the gap's middle), SW on x+y 498.2
  between the GND vias V020 / V028 (TK011's old diagonal), S on x 146.0, SW on V048's diagonal x+y 565.3 into V048.
- **TK011** `[V012, (205.5, 239.7), (117.0, 328.2), (117.0, 377.3), V040]`: W out of V012 as before to x 205.5, SW on
  x+y 445.2 (midway between TK012 on x+y 424 and V014), passing NW of the GND column's top via V020, S on x 117.0, SW
  on V040's diagonal x+y 494.3 into V040 (the old 3.9-mil stub gone).

All segments exact 0 / 45 / 90 deg, w 2.76 (the thin class). Clearances (track edge; from the build's readback):

| Place | Before (o8a) | After |
|---|---|---|
| TK007 to V024's drill | **5.62** | far (TK007 no longer passes it) |
| TK007 to V025 / V018 drills | 8.12 / - | 11.95 / 12.10 |
| TK007 to V021's drill / V016's In2 pad (drill) | - | 10.12 / **6.47** (11.02) |
| TK007 to V020 / V028 drills | (V028 / V035 8.21 / 8.28) | 8.28 / 8.21 |
| TK011 to V014's drill | 8.42 | 10.47 |
| TK011 to TK012 (edge to edge) | - | 12.24 |
| TK011 to V027's In2 pad | - | 19.17 |
| **Board's smallest hole clearance** | **5.62** | **8.21** (TK007 / V028; next 8.28, 9.82) |

Margin: every other-net drill >= 8.2 from TK007 / TK011 (the brief's 8+), every other copper >= 6.47.

Not chosen (for the orchestrator): a smaller In2 pad on V030 (`dia_layers: {In2.Cu: 14.8}` in `vias.yaml`: 0.01 margin;
14.6: 0.11) would let TK007 keep its old corridor with a shift of the y 342.4 run; it is outside my files and invents a pad size where the
board's rule is "inner pad = outer ring", so I moved the two supposed tracks instead.

## B. TH1 / TH2 inner pads

TJ004 (FLAG-, from TH1) and TJ001 (FLAG+, from TH2) both leave on **In1**; no In2 track touches either. Both share
`MH_PTH_41_61` (this board's own type, used by TH1 / TH2 only), so one change: pad layers `[F.Cu, In1.Cu, B.Cu, F.Mask,
B.Mask]` (as C's `TH_PTH_41_61_IN2`), no variant, no `parts` edit. Size = the outer pad **d 60.5** (the board's inner pads
= the outer ring size). The In1 plane's anti-pad (rules.yaml `plane_TH_hole` 17.2 from the hole: d 75.1) stays 7.3
outside the new pad; no other In1 copper near. X-ray (`measure.py circle XRay`): the light pad annulus to d 53.7 (TH2) /
54.7 (TH1), black anti-pad to d 77.3 / 76.1: an inner pad under the outer pads cannot be told apart, and nothing calls
for a smaller one. No teardrop (board.yaml `round: false`). Readback: TH1 / TH2 flashed on F.Cu, In1.Cu, B.Cu.

## C. In2 teardrop +3.4 mil^2 at (94.4, 329.4)

V027's In2 teardrop on TK012 (CAM_VCC16). **Accepted** (inner, no photo; DRC clean; unchanged by my edits). Doubtful
shape, for the reviewer: KiCad's teardrop there is not a flare from the pad but a small detached bump on the track,
5-9 mil out from the pad edge (~4 x 4 mil, ~0.9 per side wider than the track): 6.90 mil^2 at s4a, 10.30 at o8a /
d8s206f. Cause: TK012's diagonal runs through V027's pad to (83.5, 340.5) and comes back by a 5.4-mil stub. If wanted:
`teardrop: false` for V027 in `teardrops/main.yaml`, or end TK012's diagonal on V027 (its axis passes 3.8 from the centre,
inside the 4.38 join limit). Crop `C_in2_V027_teardrop.png`.

## Self-check

- `draw.py S206_full --work d8s206f --drc`: no PROBLEM line; readback check 0 differences; **DRC 0 violations, 0
  unconnected** (before: 1 hole_clearance error); the 4 dangling vias still excluded (EXF01-04). Removed: the one
  hole_clearance item (TK007 / V024). Added: none.
- `innercheck.py`: before and after the same: 12 joined, 0 open, 0 EXTRA JOIN, 0 loose, 9 same-net (numbers 2 V012-V040
  and 4 V034-V048 still joined; 10 / 11 still reach TH1.1 / TH2.1). `trackcheck.py` has no inner reading here (both
  layers: 0 groups, nothing extra).
- Fills, o8a vs d8s206f (readback, per layer): F.Cu and **In1.Cu unchanged (0.00 mil^2)**; B.Cu +-0.06 mil^2 at P3
  (fill noise, away from any change; s4a -> o8a showed the same kind, 0.02); In2 only the teardrops at V048 (same area,
  turned to the new SW entry) and V040 (44.6 -> 46.6 mil^2, SW entry instead of the W stub).

## Crops (`work/S206_full/views/d8s206f/`)

- `A_in2_before.png` / `A_in2_after.png`: In2 over the X-ray, the fan column and the cap column (overview of item A).
- `A_in2_after_column.png`: TK007's crossing (V021 / V024 / V025 / V018) at 12x.
- `B_TH1_in1_o8a.png` / `B_TH1_in1_d8s206f.png`, `B_TH2_in1_o8a.png` / `B_TH2_in1_d8s206f.png`: In1 at the TH pads.
- `C_in2_V027_teardrop.png`, `C_in2_V027_after_outline.png`, `C_in2_V027_s4a.png`: the V027 teardrop.
- `overview_left_in1_in2.png`: In1 + In2 over the X-ray, x 45-295, y 200-500 (for the reviewer).

## Doubtful / for the orchestrator

- Item A needed a second track (TK011) moved; both are supposed and X-ray-blind there. The X-ray shows a vertical darker
  band near x ~118 (y 330-460) that TK011's new x 117 run happens to follow; not read as evidence (contrast-equalised
  tiles; S3c found dark is not "no copper" there).
- TK007 passes V016's MCLK In2 pad at 6.47 (> 3.94), the tightest copper gap of the two moved tracks.
- V027's teardrop bump (item C), above.
