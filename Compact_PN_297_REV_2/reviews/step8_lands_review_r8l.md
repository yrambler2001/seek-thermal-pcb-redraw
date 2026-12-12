# Step 8 review r8l: the inner via pads, U3's fingers, the rules (board B, 2026-12-01)

Reviewer `r8l`. "After" is the frozen build `r8x` (every step-8 change so far). "Before" is the shared build (C5).
Crops are in `work/B/views/r8l/`. Each crop shows the photo, then before, then after, unless noted.

**Result: 18 ok, 0 doubtful, 0 wrong.** One remark, not a finding: the exclusion keys (section 3).

Offsets used: F.Cu -0.2 (a width's design value is raw + offset), In2 / In3 0.

## 1. The three inner via pads (the user's choice 2a)

| # | spot | photo (command) | drawn after | class |
|---|---|---|---|---|
| 1 | **VCE017 In2 pad** (795.5, 255.7) | `measure.py edges In2.Cu` going down at x 793.5 / 795.5 / 797.5: the pad's bottom edge is at y 264.41 / 264.38 / 264.22, which is r 8.68-8.75 toward the track. `circle In2.Cu --rmax 13` fits the rest of the pad at r 9.66 (28/44 rays), with its centre 0.66 above the via, because the track side is flat. | d 18.7 (r 9.35), bottom edge at 265.05: 0.65 beyond the flat side and 0.3 inside elsewhere. At 1x it looks like the photo pad (crop `in2_vce017_020`). zonecheck (box 775-815 x 240-300): before, EXTRA 5.1 mil² on the flat side; after, 0 MISSING and 0 EXTRA. | ok |
| 2 | **VCE020 In2 pad** (795.3, 287.5) | `edges` going up at x 793.3 / 795.3 / 797.3: the pad's top edge is at y 278.94 / 278.75 / 278.84, which is r 8.57-8.75. The circle fit is r 9.53 (28/40 rays), centre 0.45 below the via. | d 18.9 (r 9.45), top edge at 278.05: 0.7-0.9 beyond the flat side and about the same size elsewhere. At 1x it looks like the photo. zonecheck: before, EXTRA 5.0 mil²; after, nothing. | ok |
| 3 | **Gaps to T2006/7** (CAM_PCLK) | Photo gaps: 4.29 / 4.30 / 4.14 below VCE017 and 4.87 / 4.36 / 4.61 above VCE020. | Both 4.00, which is at least 3.94. They are 0.3-0.4 tighter than the photo straight across. A round pad cannot copy the flat side, and the user's 2a accepts this. DRC shows no clearance item. | ok |
| 4 | **T2006/7 position** | Track edges at y 268.36-268.70 and 274.07-274.39. The centre is 271.4-271.5, and at x 795.5 it is 271.51. | Centre at 271.55. The track is where the photo has it, within 0.1. The photo reads 5.4-5.8 wide against the drawn 5.0 (the class from step 5), which is not a question for step 8. | ok |
| 5 | **The In2 teardrops** (T2007/5 to VCE017 from the NW, T2005/4 to VCE020 from the W) | Photo flares in crop `in2_vce017_020` | They scale with the slightly smaller pads and look like the photo's flares at 1x. zonecheck finds no difference over 1 thick in the box. | ok |
| 6 | **VCW007 In3 pad** (731.8, 66.9) | `edges In3.Cu` going down at x 729.8 / 731.8 / 733.8: the pad's bottom edge is at y 76.02 / 75.99 / 75.81, which is r 9.09-9.12 toward the track. The circle fit failed (streaked, rms 21 px). | d 17.6 (r 8.8): 0.3 smaller than the photo on the track side, and about 0.45 smaller on average elsewhere. At 1x the after pad is a little smaller than the photo pad but reads as the same pad (crop `in3_vcw007`). zonecheck finds no blob on the W side. | ok |
| 7 | **Gap and T3003/5 at VCW007** | The track's top edge is at y 79.99 / 79.90 / 79.77 and its bottom edge at 85.23 / 85.26 / 84.97. That puts the centre at about 82.5 and gives photo gaps of 3.97 / 3.92 / 3.96. | Track at y 82.2 (top edge 79.7), so the drawn gap is 4.00 (was 3.20). The track is 0.1-0.3 above the photo's centre, which is noise. It was not moved, and the reason holds: the same straight run passes VCW011 at exactly 4.00. The difference is too small to show at 1x, so no jog is asked for. | ok |
| 8 | **VCW007's In3 teardrop** (to T3004/1, NE) | The photo flare is broad at its root, from about (729, 58) on the upper side to (742, 69) on the lower side (crop `in3_vcw007_tear`, zoom 16). | The teardrop now starts on the smaller pad. zonecheck (box 715-760 x 45-80) shows two new MISSING slivers at its two roots, (735.4, 57.2) at 4.4 mil² and (741.8, 67.2) at 4.6 mil², each 1.5 thick. Before, there were none here. At 1x (crop `in3_vcw007`) the flare has the photo's direction, length and shape. This is a zoom-only difference, so it is not a finding. | ok (note) |

## 2. U3's 18 bond fingers, now 3.94 wide (the user's choice 6a)

| # | spot | photo (command) | drawn after | class |
|---|---|---|---|---|
| 9 | **Finger width** | `measure.py cut F.Cu` with vertical cuts across all 18 fingers at x 302.5 and x 306. Raw widths are 3.82-4.41 at x 302.5 (mean 4.09, design **3.89**) and 3.57-4.69 at x 306 (mean 4.06, design **3.86**). | 3.94 on all 18 pads (bounding box 11.45 x 3.94; the board file has 0.100076 mm). That is within 0.05-0.08 of the photo. | ok |
| 10 | **Finger centres and gaps** | Centres from the x 302.5 cut are 220.81 ... 374.07. Against the drawn centres they differ by -0.20 to +0.20, and 14 of the 18 are within 0.13. The mean raw gap is 9.025 - 4.09 = 4.94, which is design 5.14. | Pitch 9.0252, so the gaps are 5.085. zonecheck (box 295-312 x 216-378) is 0 / 0 both before and after. Crop `u3_fingers_top` matches the photo. | ok |
| 11 | **Fan-out neck-downs** | Photo crop `u3_fingers_top` | Each TFW track at a finger is 3.94 wide on the finger's centreline. The finger is now 3.94 too, so the two meet flush; before, the finger was 0.07 wider per side. The diagonals TFW001/2 and TFW005/2 keep their spacing; for example, TFW005/2 to finger 4's tip is about 5.8. DRC shows no item. | ok |

## 3. The rules, exception and exclusions

| # | spot | evidence | class |
|---|---|---|---|
| 12 | **DRC of r8x** | `drc.json`: 5 violations, all 5 excluded (2 track_dangling, 1 via_dangling, 2 isolated_copper), 0 unconnected, 0 parity. The clearance is 0.1 mm in the rules and in the Default net class. | ok |
| 13 | **VCW005 exception** `clear_VCW005_In2` | The condition covers In2.Cu only: a Via with centre at x 116.95-117.05 mm and y 103.30-103.40 mm (board x 604.3-608.3, y 66.9-70.9) against a CAM_FRAME item, at min 3.5 (0.0889 mm). `items.py` over the whole board: VCW005 (606.3, 69.0) is the **only** via in that box. The only CAM_FRAME copper near it on In2 is T2004/2 (x 590.65, from y 51.75 to 237.65), so the drawn gap is 3.55. The photo's gaps (`edges In2.Cu` going W at y 67 / 69 / 71) are 3.97 / 3.06 / 4.65 (noisy on In2), which agrees with q8cb's 3.51 median. Nothing else is loosened. | ok |
| 14 | **EXB01 / EXB02, the N8 stubs** (TFF002 y 83.4, TFF003 y 118.05) | `edges F.Cu` along each stub: the tips are at x 848.34 and 831.98 raw (drawn 848.28 / 831.88). Beyond the first tip there are 7.6 of laminate to the VSSA trace (855.93); beyond the second, laminate. Crop `n8_stubs`: real dead ends, drawn as the photo shows. | ok |
| 15 | **EXB03, In4's two +2V8 islands** | Crop `in4_islands` (In4, x 10-80, y 195-305). Two light copper areas at x 23-48 / y 206-233 and x 23-39 / y 276-295. Each is closed off by the H-hole anti-pads, the via anti-pads, the dark band between them and the left pull-back, with no via or land inside. The drawn island outlines follow them. | ok |
| 16 | **EXB04, VCW025** (566.0, 272.4) | Crop `vcw025`, all six layers (photo row, after row). On F.Cu the ring sits in a closed dark annulus. On In1 and In4 the barrel sits in an anti-pad. On In2 the two tracks meet at the via, so it is joined. On In3 the barrel is bare. On B.Cu the ring has laminate all round. So it is joined on In2 only, as the exclusion says, and the drawing shows the same. | ok |
| 17 | **Mask windows in MW1** | The board file has footprint MW1 with its reference hidden, `board_only exclude_from_pos_files exclude_from_bom allow_soldermask_bridges`. It holds 17 filled shapes, width 0: 7 on F.Mask and 10 on B.Mask, which are GMT01-07 and GMB01-10. U3's F.Mask window: crops `u3_window_FMask` (whole window) and `u3_fingers_FMask` (zoom 10). The outline follows the photo's opening the same way before and after, with its right edge at x ~313 past the finger tips. The finger openings (now 3.94) still show. Bottom windows GMB02 / GMB03: crop `gmb02_03_BMask`, the same before and after, on the photo's openings. `maskcheck.py` with the same boxes gives identical lists before and after: F 5 WHITE / 5 OPEN+ / 2 SILK+, B 6 WHITE / 0 OPEN+ / 6 SILK+. These are the small items step 7 already reviewed, so nothing changed. | ok |
| 18 | **trackcheck** (`--work r8x`) | In2 11 joined, In3 13, F.Cu 42; 0 open, 0 extra joins, 0 loose, as at C5. | ok |

**Remark (not a finding): the exclusion keys.** The project's `drc_exclusions` holds 8 marker keys for the 5 excluded items:
- each N8 stub has two keys, one for each end;
- ZP401 has three keys, at about (25.1, 206.6), (38.4, 276.3) and (416.4, 16.4) in board mil.

DRC matches all 5 items. Each key is tied to the item's own uuid, so none can hide another item's violation. The third ZP401 key is the exception: it would also hide a new ZP401 island whose marker happened to land on (416.4, 16.4). The orchestrator may want to check, once, that the spare keys are expected from `kicad_markers.py`.

## What the drafter's report claims that I did not check myself
- The drawn gaps at VCW020 / VCW011 / VCW004 / VCE024 / VCW012 / VCW019 / VCW018. DRC 0 implies at least 3.94; I did not measure them.
- "Plane and pour fill within 22 mil of each via unchanged", and the readback's 0 differences.
- The teardrop "mismatch" numbers (0.92 -> 1.47 and so on).

Everything else in that report agrees with my measurements: the pad sizes, the gaps, T2006's centre, T3003's reason, and the two new 1.5-thick slivers at VCW007's teardrop.
