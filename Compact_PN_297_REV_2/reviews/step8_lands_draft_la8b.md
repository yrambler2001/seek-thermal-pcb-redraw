# Step 8 drafter la8b: the three inner via pads (board B, 2026-12-01)

The three tight inner via pads are drawn smaller, as the photo shows, and their three clearance errors are gone. DRC now shows 0 violations, 0 unconnected and 5 excluded (as decided), with nothing new. Readback check: 0 differences, and no PROBLEM line.

## Files and entries
- `vias/centre_east.yaml`: 2 entries changed, VCE017 and VCE020.
- `vias/centre_west.yaml`: 1 entry changed, VCW007.
- Not changed: T3003, T2006 and VCW005.

Each changed entry has a `dia_layers` pad on its one layer and a `STEP 8 la8b` note with the measurements.

## What was decided
Each photo pad was measured along rays from the via centre with `measure.py edges`: every 15 degrees, plus every 5 degrees on the track side. Dark streaks under 1.2 mil inside copper were bridged.

On all three vias, a round pad matching the whole photo pad would be larger than the gap rule allows. So each gets the largest size that keeps the drawn gap at 4.00:

| via | layer | photo pad, toward the track | photo pad, elsewhere (mean / median) | new pad | gap before -> after | photo gap |
|---|---|---|---|---|---|---|
| VCE017 | In2 | r 8.20-9.07 (8.68 straight down) | r 9.28-10.26 (9.60 / 9.68) | d 18.7 (r 9.35) | 3.75 -> 4.00 | 4.30 straight down (4.15-4.88) |
| VCE020 | In2 | r 8.35-9.03 (8.75 straight up; the flat part reaches NW: 9.03 / 9.26) | r 9.16-10.15 (9.55 / 9.63) | d 18.9 (r 9.45) | 3.85 -> 4.00 | 4.36 straight up (4.36-4.97) |
| VCW007 | In3 | r 8.89-9.36 (9.06 straight down) | r 8.17-9.99 (9.26 / 9.33; north and north-west streaked, 8.2-8.75) | d 17.6 (r 8.8) | 3.20 -> 4.00 | 3.93 straight down (3.72-4.30) |

What it costs on the other sides:
- VCE017 and VCE020: on the flat track side the drawn pad is 0.3-1.15 larger than the photo, because a round pad cannot copy the flat. Elsewhere it is about 0.3-0.4 smaller on average.
- VCW007: the drawn pad is 0.1-0.26 smaller than the photo on the track side and about 0.45 smaller on average elsewhere. It is 1.2 smaller at worst (west) and up to 0.6 larger to the north and north-west.

T2006 (In2) not moved: on the photo it sits on its centreline between the two vias (edges y 268.68 and 274.39, centre 271.53, against 271.55 drawn).

T3003 (In3) not moved, although the photo has it 0.1-0.26 farther from VCW007:
- The same straight run passes VCW011's pad at exactly 4.00. Lowering it by that much would put VCW011 at 3.74-3.90, below the rule.
- The photo track reads 81.2-81.9 near VCW011 and 82.1-82.5 near VCW007. One straight run cannot follow both, so no 0.2-mil jog was added.

## Doubtful places
1. **VCW007's teardrop** at (739, 61), crops `vcw007_td_cmp`, `vcw007_z8_cmp`. It now starts on the smaller pad, so the drawn flare is about 1 mil narrower than before where it meets the pad. Close to the pad it is 2-2.7 narrower than the photo's flare. The mismatch along the flare grew from 0.92 to 1.47.
   - zonecheck shows two new MISSING slivers: (741.8, 67.2) at 4.6 mil² and (735.4, 57.2) at 4.4 mil², both 1.5 thick.
   - It is close to invisible at 1x. Fixing it would need a teardrop class for this via in the teardrop file, which was not in this drafter's files. That class would also change the via's other teardrops, including its B.Cu dogbone, so it is not suggested.
2. **The In2 teardrops** of VCE017 and VCE020 hardly changed: the mismatch went from 0.53 to 0.64 and from 0.51 to 0.61. zonecheck's two EXTRA slivers on the flat sides (5.1 and 5.0 mil²) are gone.
3. **VCW020 and the other spots in the research table** pass 0.1 mm unchanged. Drawn gaps: VCW020 4.05, VCW011 4.00, VCW004 4.00, VCE024 4.45, VCW012 4.50, VCW019 4.60, VCW018 4.60. VCW005 stays at 3.55 under its exception.

## Self-check
| | before (the drafter's build, before any edits) | after |
|---|---|---|
| DRC | 3 clearance errors (VCW007 3.20, VCE017 3.75, VCE020 3.85), 0 unconnected, 5 excluded | 0 violations, 0 unconnected, 5 excluded |
| readback | 0 differences | 0 differences |
| trackcheck In2 / In3 | -- | 11 / 13 groups joined, 0 open, 0 extra joins, 0 loose |
| plane and pour fill within 22 mil of each via | -- | unchanged on F.Cu, In1, In4 and B.Cu; only the three teardrops changed (-1.4, -0.9 and -4.4 mil²) |

VCW005 was already covered by its exception, so the starting build had 3 clearance errors rather than the 4 at the start.

Crops are in `work/B/views/la8b/`:
- `vce017_020_In2_photo`, `_before` and `_after`, plus `vcw007_In3_photo`, `_before` and `_after` (zoom 12).
- `vce017_z8_cmp`, `vce020_z8_cmp` and `vcw007_z8_cmp`: photo, before and after side by side.
- `vcw007_td_cmp`: the teardrop before and after.
