# Board B teardrops fitted to B's own flares: drafter tdb (2026-12-01)

Opus; ~384k tokens, 86 tool calls. The drafter's final report, saved by the orchestrator. About 65 private builds
(`--work tdb`); C's helpers (`tdj.py`, `tde.py`, `trial.py`) adapted in the orchestrator's scratch folder `tdb\`
(`final.py` rewrites the three decision outputs).

## Decided values (all curved, `prefer_zone: false`; filter_ratio / two_segments KiCad's defaults unless said)

| class | applies to | values | drawn size |
|---|---|---|---|
| via (board) | all vias, every layer | mil caps max_length 7, max_width 12 | 12 wide at the ring, 7 long (the same on 15.5 / 17.6 rings and 19.2 / 20.6 inner pads) |
| round (board) | U2's balls, TP1-TP9, TH1 | caps 5 long, 12 wide | 12 x 5 |
| rect (board) | U1, U3, U5, U6, X1, J2, L3, R2 / R3, Q1, L8, U4 | caps 5 long, 12 wide | min(land, 12) x 5 |
| SMD0402_P1.0mm | all 42 0402s | width_ratio 0.9, max_length 4.5 | 15.9 x 4.5 |
| PADS2x5 (J1) | J1's ovals | caps 8.5 x 15.5 | 15.5 x 8.5 |
| SMD0603_P63.4_bn | L1, L4 | caps 8 x 22 | 22 x 8 |
| PADS5 (J6) | J6 | caps 7 x 16 | 16 x 7 |
| TH_PTH_41_60_IN3_tw | TH2 | ratios 0.4 / 0.95, two_segments false | 57 x 24 |
| per pad `teardrops/tdb.yaml` TDB001-017 | 17 thin U2 dogbone balls | caps 9 x 13 | the narrow waist ~0.3 wider, toward the photo |
| TDB018-019 | U4.4 / U4.5 (the 9.84 link) | width_ratio 2, 5 x 16, filter_ratio 1.0 | the hourglass |
| TDB020-022 | J6.4 6 x 12, J2.4 3 x 8, J1.1 5 x 10 | smaller flares than their land type's | |

## Measured

485 track ends inside lands / vias on a build without teardrops, 465 used (F.Cu 97, B.Cu 316, In2 26, In3 26; 207 at
vias, 68 at U2's balls, 190 at lands); 20 left out (10 too few clean cuts; 10 run into undrawn pours: VE008 F.Cu, U5.6,
R9.1, U2.H3, U2.E1, L8.1, VE028 B.Cu, J8.1, In2 VCW025, In3 VCE033). Width cuts across the track every 0.5 mil from s -3
to 16 from the drawn edge (measure.py's profile, one Otsu threshold per junction; design = raw + offset F -0.2 / B +0.2
/ In2 / In3 0; inner layers: dark grinding streaks < 2 mil bridged, DRAFTING's rule); the same cut lines on each build's
read-back copper. Photo (s 0 / 0.5 / 1 / 2 / 3 / 4): outer vias thin 7.5 / 6.8 / 6.3 / 5.9 / 5.3 / 4.7; inner vias 8.4 /
7.8 / 7.4 / 6.6 / 6.0 / 5.3 (the same excess over the 5-mil inner track: mil caps, not ratios); ball escapes 7.5 / 6.8 /
6.4 / 5.8 / 5.2 / 4.6; 0402 lands, thin tracks 9.9 / 8.4 / 6.4 / 5.3 / 4.7 at s 0.5-4.

## Fit (rms drawn - photo, mean per group)

| group | n | none | KiCad default | C's set | A's | D's | **decided** |
|---|---|---|---|---|---|---|---|
| vias outer, thin | 51 | 1.55 | 2.40 | 0.84 | 0.74 | 1.07 | **0.74** |
| vias inner, thin | 43 | 1.71 | 3.91 | 1.23 | 0.90 | 1.28 | **0.82** |
| dogbones via end / ball end | 30+30 | 2.64 / 2.60 | 2.12 / 2.29 | 0.95 / 1.12 | 1.09 / 1.05 | 1.96 / 1.87 | **0.83 / 0.85** |
| ball escapes | 28 | 1.62 | 3.08 | 0.84 | 1.11 | 0.89 | **0.85** |
| rect lands, thin | 26 | 1.38 | 2.88 | 1.04 | 1.13 | 1.02 | **0.81** |
| 0402 thin / wide | 34 / 26 | 2.31 / 1.08 | 6.70 / 4.75 | 1.71 / 1.08 | | | **0.92 / 0.71** |
| J1 + TP thin | 9 | 2.82 | 3.40 | 1.65 | 0.98 | 2.05 | **0.69** |
| wide links into lands | 9 | 1.82 | 4.12 | 1.83 | | | **1.14** |
| TH2 on In3 | 1 | 15.3 | 9.7 | 13.5 | 0.77 | 14.2 | **0.77** |
| all | 465 | 1.771 | 3.332 | 1.206 | 1.183 | 1.405 | **0.886** |

The fit is flat (vias 6-7.5 x 11-12.5, round 4-6 x 11-13, rect 5-7 x 10-12 all within ~0.05-0.1 rms): the middle taken.
Tried and dropped: per-via dogbone classes (dogbones 0.59, but the same vias' F.Cu flares ~+1 too wide); longer
classes on 9 thin short links (8 variants: only 0.3-0.5 better there, worse on the vias' other tracks, no effect at
R3.2 / R3.4); U1.1 / U1.5 with filter_ratio 1.0 (KiCad still draws nothing).

## Special cases

- **Dogbones**: per-pad classes only where the ball-end rms improves >= 0.2 (17 of 30); left on the board class: U2.D1
  / U2.J1 (narrow photo waists 4.9 / 5.1), U2.A4 (its escape TBD003 would come out +1.8), A5 / A7 / B7 / B8 (worse), A6
  / B6 / D6 / G3 / K3 / K7 (no change). Waist photo mean 6.11, drawn 5.20 (board classes alone 4.91); no dogbone drawn
  wider than the photo.
- **Thin necks**: U3's lands are narrower than their 3.94 tracks: no teardrop. J1.9 / J1.10's USB pieces drawn at or
  under the photo; the F.Cu USB pair at J2.2 / J2.3 / J6.2 / J6.3 within -0.5..+0.3. No new DRC item.
- **Short thin links drawn ~1 narrower than the photo** (waist photo 5.86, drawn 4.83): VW033-R1.1, C28.1-VW007,
  C11.2-VCW013, C19.1-VCE034, C19.2-VCE035, TBE028 at VE030. **R3.4-VCE021 and R3.2-VCE026 read ~7.5-8.6 all along**:
  by DRAFTING's link rule mid-class (7.48) links? A track-width question (as C's W5).
- **Lands / vias that will sit in a pour of their own net** (prefer_zone false keeps their flares, as C): F.Cu C22.2,
  L6.1, VCW022 (g10); U5.4, VCE032 (g17); VW011 (g01); U3.1 / 13 / 15 (g01, none by the filter). B.Cu (38): C14.2,
  C16.1, C17.1, C18.1, C19.2, C21.2, C24.1, C27.1, C28.1, C3.1, C4.1, C5.1, C7.1, C7.2, L3.5, L3.8, Q1.3, R22.1, R24.1,
  TP9.1, U1.1, U1.2, U1.5, U6.1, VCE016, VCE035, VCW031, VE005, VE011, VE014, VW007, VW008, VW009, VW010, VW012, VW018,
  VW023, VW029.

## Known compromises

- **TH2 on B.Cu** (for the orchestrator): one pad class serves In3 and B.Cu; In3 fits (rms 0.77), on B.Cu the class
  fills both flanks of TBB011 out to the next land: zonecheck EXTRA over laminate 23 -> 114 mil^2 at (498.5, 385.9).
  Capping the length gives 34-54 mil^2 but ruins In3 (rms 9-12). two_segments false (changes nothing today). A path
  point in TBB011 where the photo's lower fillet meets the track would end the B.Cu teardrop there (C's TDT02 fix): a
  track-file change, not the drafter's.
- No teardrop (KiCad's filter): U1.1 / U1.5 / U1.2 (the 9.84 track ~ the 9.9 land; photo flares ~3 wider, rms 1.2-1.4).
  Off-centre ends (VE033 / VE034 F.Cu, VCE016, In2 VE002, In3 VCW004): KiCad draws none or a small one (rms 3.2).
- Single junctions ~1-2 off: drawn wider (+0.8..+1.3) R26.2, R22.2, C20.2, VCW005, Q1.2, In2 VW027 (no flare on the
  photo), In3 VE021 / VCW032 (scratches); narrower (~-1.7..-2.8) X1.3 TBE003, L3.7, the C14.1 / L27.1 VIN_LDO ends; U4.4
  still 1.5 rms.

## Checks (`draw.py B --work tdb --drc`, the files as written)

No PROBLEM line; readback 0 differences; 468 teardrop fill pieces. DRC 188 violations (111 clearance, 7 dangling
tracks, 70 dangling vias), item for item as without teardrops; 81 unconnected (the same; KiCad now names teardrops as
the endpoints of some of the same missing pour joins). trackcheck unchanged (F.Cu 36 joined / 3 open / 3 not drawn / 2
loose; In2 11; In3 13; B.Cu 96 / 8 open / 2 not drawn; no EXTRA JOIN). zonecheck before -> after (MISSING blobs; EXTRA
mil^2): B.Cu U2 field (770-1010, 30-330) 34 -> 12 / 60 -> 76; R3 / J1 (900-1080, 280-445) 16 -> 7 / 21 -> 38; U4 / L1 / L4
19 -> 14 / 55 -> 62; F.Cu U3 west 11 -> 8 / 94 -> 97; F.Cu J2 / J6 15 -> 14 / 77 -> 77; In2 whole 1119 -> 1103 / 95 -> 101;
In3 whole 1604 -> 1589 / 133 -> 133. New EXTRA blobs all 5-9 mil^2, ~1.5 thick (J1.3 / J1.4 flanks (1011.4, 394.7) /
(1012.0, 424.1), (967.3, 40.6) at C20.2, (1198.7, 321.8), In2 (418.9, 406.1) at VW027), except TH2 above.

## Files

`B/decisions/board.yaml` a new top-level `teardrops:` block (header comment, a note per class), nothing else changed;
a top-level `teardrops:` line in `B/decisions/footprints/SMD0402_P1.0mm.yaml`, `PADS2x5_P50_24.8x17.75_bs1.yaml`,
`SMD0603_P63.4_bn.yaml`, `PADS5_P1.25_76.8x17.65_te.yaml`, `TH_PTH_41_60_IN3_tw.yaml`; `B/decisions/teardrops/tdb.yaml`
TDB001-TDB022 (each with its measured note). Crops `work\B\views\tdb\`: fin_dogbones_B, photo_dogbones_B, fin_J1_B,
fin_C22_VCW022_F, fin_via_In2, fin_U4, th2_b_ov (the TH2 B.Cu compromise), th2_in3_ov, th1_b_ov, r3_ov (the R3 links),
l38_ov, u4_ov.
