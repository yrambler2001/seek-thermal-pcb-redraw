# Board B step 7b: bottom mask, drafter d7bmb (2026-12-01)

Opus; ~319k tokens, 127 tool calls. The drafter's final report, saved by the orchestrator. Build `--work d7bmb`: readback 0,
no PROBLEM line. Files: `graphics/mask_bottom.yaml` (GMB01-GMB10, filled polygons on B.Mask, measured on the registered
B.Mask at saturation thr 120, one profile per mil, moved by the bottom mask shift (+1.29, -0.22)); `parts/bottom_east_south_w.yaml`
J1 `mask_pads: {1: 0}` (J1.1's own opening, margin 0, inside its octagon). B.Mask@4Bottom2 agrees within 0.0-0.6 everywhere
(incl. U4 and J1 near the curved bottom-right corner).

| Entry | What | Photo edges (left / right / top / bottom) |
|---|---|---|
| GMB01 | X1's window, no necks | 920.0 / 990.17 / 53.74 / 142.46 |
| GMB02 | R2's window, no webs | 353.44 / 393.50 / 226.87 / 285.80 |
| GMB03 | U1's window | 406.36 / 467.33 / 233.02 / 276.41 |
| GMB04 | R3's window (the VDD strip inside exposed) | 937.67 / 978.18 / 293.94 / 352.79 |
| GMB05 | U4's window (margins 4.4 x / 3.8-4.25 y) | 1242.77 / 1359.78 / 182.59 / 253.65 |
| GMB06 / GMB07 | U6's left / right column windows | 1004.16 / 1036.13 / 33.63 / 107.17; 1094.80 / 1126.60 / 33.37 / 107.25 |
| GMB08 | L3's window: base rectangle + four tabs (top-right sloped) | base 1015.3 / 1082.95 / 181.0 / 252.3 |
| GMB09 | J1.1's octagonal opening 32.2 x 24.6, chamfers 6.5-7.1 | 949.87 / 982.11 / 372.52 / 397.08 |
| GMB10 | TH1's bottom opening 66.6 x 57.9 (the top pad + ~2.2) | 24 rays every 15 deg |

L3's tabs: top over L3.8 x 1032.3-1043.1 up to 177.04; the sloped one (1054.5, 181) -> (1063.1, 176.6), back down at
1066.3-1066.8; bottom x 1031.8-1043.25 (to 256.23) and 1054.9-1065.85 (to 256.15). TH1's part-level keys untouched (d7tmb's);
its class opening stays inside GMB10 within 0.2. J3-J9: each L via inside its land's opening, no change. Board ends not drawn.

Doubtful (photo coordinates): U1's top edge bump x ~413-424 to y 231.2 where U1.2's trace leaves (1.9 deep on 2Bottom, ~1 on
4Bottom2; maskcheck 5 mil^2: not drawn); X1: C20.2's "V-stub" = the trace's flare inside C20.2's own opening, C21.1's "bump"
(931-936, 142-148) = mask on 4Bottom2: neither drawn; J4's bottom (425-432, 41.5-44) trace finish ~2 below the opening (5
mil^2: not drawn); U6 left top band (y 33.5-36) in-between S on 2Bottom, clearly open on 4Bottom2: drawn open (OPEN+ ~55);
U6 right bottom-left corner (1095-1099, 101-107) in-between on both photos (stain / residue?): drawn open (OPEN+ 35); L3's
tab sides next to traces (1032.3, 1031.8): the thin bright mask over the traces reads open at the normal threshold, taken
where S drops instead; TH1's lower-left edge (rays 140-160 deg) read in grey (mask over a trace outside); the white patch
(472-488, 59-73) is mask on 4Bottom2 (a reflection); U4: the survey's top-right notch not on the registered photo; H6-H13's
frayed white rings (d ~36-38) now maskcheck's largest WHITE blobs (H10-H13 ~540-1040 mil^2, H13 718; the class 0, d7tmb's file).

Maskcheck (bottom): before (no mask graphics, no silk) WHITE 303 / 37,342 mil^2 (the windows ~18,100: X1 4,466, U4 4,160, L3
3,180, R2 1,627, R3 1,444, U1 1,264, U6 ~1,960), OPEN+ 127 / 1,657; after (with d7sb's 9 silk items then in the files) WHITE
291 / 12,636, OPEN+ 137 / 1,796; per item WHITE X1 103, R2 106, U1 30, R3 16, U4 128, U6 66 / 35, L3 94, J1.1 0, TH1 116;
OPEN+ 0-75 (U6 left 75, U6 right 63, TH1 62); no SILK+ in its boxes. What is left: copper-edge reflections, silk outside the
openings, the thin opening-edge band maskcheck's looser threshold counts as mask.

DRC (317 with the others' files): 111 clearance, 2 isolated copper, 2 dangling tracks, 1 dangling via (copper), 2 text_height
(silk, d7sb's), 131 front solder_mask_bridge (d7tmb's windows), **68 rear solder_mask_bridge from these windows** (L3 35, U1
11, R3 11, U4 4 (VE022's GND ring 2.7 into the window, as on the photo), X1 3, U6 right 2, U6 left 1, R2 1): the original's
design; exclusions / relaxation in step 8 as on C. J1.1 and TH1 cause none; no silk item.

Crops `work\B\views\d7bmb\` (`*_before.png`, `*_after.png`, `mc_all.png`).
