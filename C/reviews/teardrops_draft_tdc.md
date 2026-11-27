# Board C teardrops fitted to C's own flares -- drafter tdc (2026-11-28)

Opus; ~418k tokens, 98 tool calls, 30 private builds. Asked by the user (2026-11-28: "configure teardrops (we have
them for other pcbs)"), as A's step 9 / D's step 8d. The drafter's final report (saved by the orchestrator):

## Decided values (all curved, `prefer_zone: false`; filter_ratio and two_segments KiCad's defaults)

| class | applies to | values | drawn size |
|---|---|---|---|
| via (board) | all vias, every layer | length_ratio 0.5, width_ratio 0.8 | 13.0 wide at the ring, 8.1 long (R vias 14.8 x 9.25) |
| round (board) | U2's balls (d 14.8), TP1-TP9, J1 (oval) | caps 5 long x 11.5 wide | 11.5 x 5 |
| rect (board) | U1, U3, U6, X1, J2, L2 / L5, L3, R2 / R3 | caps 4.5 x 8.5 | min(land width, 8.5) x 4.5 |
| SMD0402_P39 / P40 / P41 | all 0402 parts | width 0.85, max length 4 | 16.1 x 4 |
| WSON8_6x5_P1.27 | U5 | as 0402 | 13.7 x 4 |
| SMD0603_P63_BE, SMD0805_P63_BE | L1, L4, L8 | caps 7 x 22 | 22 x 7 |
| WSON6_2x2_EP_BE | U4 | max length 4, max width 11, **straight** | 10.8 (the land) x 4 |
| TH_PTH_41_61 and _IN2 | TH1, TH2 | 0.4 / 0.9 | 55 x 24.5 (TH1 cut off at its track's first bend) |

## How the flares were measured

- Junctions: every place a track ends inside a land or via on a build without teardrops: 541, 528 used (F.Cu 62 at
  vias + 57 at lands; B.Cu 121 at vias, 85 at U2's balls, 149 at lands; In2 22 at vias + TH2.1; In3 31 at vias). Left
  out (13): 7 with too few clean cuts, 5 whose photo copper runs into a B.Cu pour not drawn yet, R1.1 / TBA038 (in
  that pour).
- Cuts: the photo copper width across the track every 0.5 mil, from 3 inside the drawn land / via edge to 16 out
  (measure.py's profile code, one Otsu threshold per junction); design widths with C's offsets F +0.2, B -0.1, In2
  -0.5, In3 -0.7; a cut used only up to where other drawn copper enters it. Cross-check: `measure.py cut` at VW017
  (F.Cu) / VW018 (B.Cu) = the batch within 0.03.
- Comparison: the same cuts on each build's read-back copper; rms drawn - photo over s -2..7 at vias, -0.5..5 at round
  pads, 0.5..6 at lands.

## What the photo shows (mean width at s 0 / 0.5 / 1 / 2 / 3 / 4)

- Vias with 3-mil tracks: 7.7 / 7.0 / 6.5 / 5.4 / 4.5 / 3.8 outer, 7.8 / 7.1 / 6.5 / 5.4 / 4.4 / 3.9 inner (the same on
  all four layers; a little longer than A's).
- Balls, escape traces: 6.3 / 5.6 / 4.9 / 4.0 / 3.5 / 3.0.
- 0402 lands, thin tracks: 8.7 / 6.4 / 4.4 at s 0.5 / 1 / 2 (more than C's other lands: 6.3 / 5.5 / 4.4).

## Fit (rms, mil; A's and D's sets tried without footprint classes)

| group | n | none | KiCad default | A's set | D's set | **decided** |
|---|---|---|---|---|---|---|
| vias outer, thin | 67 | 2.09 | 2.45 | 0.70 | 1.43 | **0.59** |
| vias inner, thin | 45 | 2.22 | 2.72 | 1.00 | 1.63 | **0.93** |
| dogbones, via end | 38 | 2.60 | 2.91 | 0.70 | 1.70 | **0.54** |
| balls, escape traces | 34 | 1.57 | 3.25 | 0.79 | 0.69 | **0.54** |
| balls, dogbone end | 38 | 2.29 | 3.08 | 0.70 | 1.46 | **0.53** |
| TP / J1, thin | 16 | 1.51 | 5.86 | 2.40 | 0.61 | **0.71** |
| rect lands, thin | 31 | 1.25 | 2.88 | 0.84 | 0.82 | **0.84** |
| 0402, thin | 45 | 2.10 | 8.42 | 1.29 | 1.17 | **0.90** |
| 0402, 9-mil tracks | 26 | 2.80 | 4.17 | 2.80 | 2.80 | **2.17** |
| L1 / L4 / L8, 9-mil tracks | 6 | 2.9-5.5 | | | | **0.93** |
| U5's thin lands (rect class 1.01) | 4 | | | | | **0.63** |
| all | 528 | 2.07 | 3.43 | 1.19 | 1.53 | **0.92** |

- KiCad's defaults far off: vias 9.9 / 9.5 / 9.2 / 8.0 at s 0 / 0.5 / 1 / 2 (2-2.5 too wide), thin 0402 lands +8.1 (the
  whole land wide).
- The optimum is flat (via 0.45-0.55 x 0.75-0.85, round caps 4.5-5 x 11-12.5, rect caps 4-5.5 x 8-9 within ~0.05
  rms): the middle taken. Pads use mil caps, vias ratios (with ratios the TP pads' flares grew with the pad: 2.40 rms).

## Special cases

- **TH2.1's In2 flare into trace A**: the TH class above (no longer a known difference): rms 0.61 (without 15.4); in a
  box round TH2 on In2 MISSING 169 -> 5 mil^2, EXTRA 248 -> 107. **Known cost**: the same class draws a ~130 mil^2
  fillet over bare laminate on B.Cu at (474-508, 381-400), where TBB016 leaves the pad 19 below its centre and the
  photo shows no flare; three narrower settings were no better (In2 rms 1.7-3.3, B.Cu still 117-139 mil^2). Net, the
  class wins.
- **VE016 on In3**: the R-via teardrop covers the NW part of the flare (rms 0.99), MISSING there 68 -> 52 mil^2; the
  rest is a pad that reads bigger all round, not a flare.
- **Thin necks**: the 38 B.Cu dogbones drawn narrowest 3.87 (3.61-4.32) vs the photo's 4.44 (3.90-4.89): none wider
  than the photo. Teardrops do not reach the pour necks N1-N4; trackcheck unchanged.
- **Pad-in-zone** (`prefer_zone: false`): adds teardrops at C22.1, C25.1, C27.1, U3.1 on F.Cu where the photo shows
  flares (C25.1 2.48 -> 1.86); DRC / trackcheck the same either way.
- **U3 fan-out**: lands only 3.9 wide: the flare tiny on both (rms 0.64).

## Known compromises

- 0402 lands with 9-mil tracks ~3 too narrow at s 0.5-1 (rms 2.17, short links 2.69): the class is fitted to the thin
  tracks (54 of 89 junctions).
- U4.4 / U4.5: the photo's flares 16-17 wide, wider than the 10.8 land; KiCad stops a teardrop at the land's short side
  (width ratio 1.3 drew the same): rms 3.3 / 2.9. U4.2's thin track 1.2 too wide.
- U5.1 / U5.2: the 9-mil links to their vias are all flare on the photo: drawn rms 3.1-3.4.
- R2's +2V8 strip wider than the land: no teardrop (rms 1.20). TP7.1 ~2 narrower than the photo. VE034 / VE038 on F.Cu
  leave their vias off-centre: no teardrop. Small flares (~5-13 mil^2 over laminate each) where the photo shows none:
  L8.2, R11.1 (track enters the land's corner diagonally), VCW030 / VCW012 on In3, J2.2 / J2.3 (the photo's land ~2.5
  longer than drawn).

## Checks (final build `draw.py C --work tdc --drc`)

- No PROBLEM line; readback 0 differences; `teardrops: 555 teardrop fill pieces`.
- DRC 63 violations + 4 unconnected: the same set item for item as without teardrops; no starved thermal.
- trackcheck the same on every layer (F.Cu 48, In1 1, In2 13, In3 14, In4 2 joined; B.Cu 112 joined / 5 open); no
  EXTRA JOIN.
- zonecheck without -> with teardrops (blobs / mil^2):

| layer | MISSING | EXTRA |
|---|---|---|
| F.Cu | 88 / 733 -> 38 / 437 | 188 / 1889 -> 187 / 1871 |
| In2 | 87 / 1231 -> 64 / 940 | 416 / 4392 -> 414 / 4227 |
| In3 | 172 / 1762 -> 139 / 1516 | 580 / 5338 -> 582 / 5351 |
| B.Cu | 277 / 142396 -> 75 / 140846 (area dominated by the undrawn pours) | 47 / 462 -> 56 / 636 |

  EXTRA grew ~204 mil^2 at 17 spots (TH2's B.Cu fillet ~119, the rest the 4-13 mil^2 spots above).

## Files

- `C/decisions/board.yaml`: a new `teardrops:` block at the end (header comment, a note per class).
- A top-level `teardrops:` line in nine footprint files: `SMD0402_P39`, `SMD0402_P40`, `SMD0402_P41`, `WSON8_6x5_P1.27`,
  `SMD0603_P63_BE`, `SMD0805_P63_BE`, `WSON6_2x2_EP_BE`, `TH_PTH_41_61`, `TH_PTH_41_61_IN2`.
- Crops / data in `work\C\views\tdc\` (`fin_*.png`, `*_known.png` the compromises, `c1_*`, `chk_*`, `zc_final_*`,
  `tdc_junctions.csv`); helpers in the orchestrator's scratchpad `tdc\` (`tdj.py`, `tde.py`, `trial.py`, `final.py`).
