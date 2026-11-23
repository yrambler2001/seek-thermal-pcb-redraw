# Board D step 3: bottom-side parts -- drafter p3b's report (2026-11-23)

Saved by the orchestrator from the drafter's final message. Files: `D/decisions/footprints/*_B.yaml` (9 land types),
`D/decisions/parts/bottom.yaml` (27 parts). Private build `draw.py D --work p3b --drc`: no PROBLEM lines, readback
0 differences; DRC 4 clearance errors, all U1's thermal pad (5) to its corner lands (drawn gap 4.72 mil vs the 5-mil
default; the photo shows 4.72 / 5.09 / 5.28 on three gaps, the fourth (pad 2) is a bridge = same net later).
Every land sits on its photo land at 5-14x; on the B.Mask overview every drawn opening matches a printed one. All
bottom parts are placed on the B.Cu photo as it is (not yet registered to F.Cu: step 4a re-places them).

## Method
Copper edges at Otsu's threshold on B.Cu: `measure.py` (`rect --hint`, `cut`, `edges`, `circle`, `pads`, `holes`)
plus a batch script running 5 measure.py-style profiles per land side (median). The light core is the land; the
teal ring round it is bare laminate inside the mask opening. Datasheets only for pin numbering and sense checks.

## Land types (mil)

| Name | Lands | Size (w x h) | Pitch / spacing | Instances, spread | How sure |
|---|---|---|---|---|---|
| R0402_B | 2 | 19.95 x 21.73 | 35.6 | 13 parts, 24 lands (length) / 17 free (width); length 19.05-20.60, width 20.9-22.4, pitch 35.2-36.4 | good (+-0.4) |
| C0402_B | 2 | 19.86 x 19.94 | 39.26 | 7 parts, 12 / 8 lands; 18.9-21.0 / 18.9-20.8, pitch 38.7-39.9 | good; C2 / C14 doubtful |
| FB0402_B | 2 | 24.91 x 21.8 | 34.03 (gap 9.1) | 1 (FB3) | moderate |
| WSON8_6x5_P1.27_B | 8 | 33.65 x 18.1 | columns 216.74 apart, pitch 50.02 | 8 lands; width 33.2-34.2, height 17.7-18.4 | good |
| WSON6_2x2_P0.65_EP_B | 6 + EP | lands 27.45 x 12.88; EP 40.0 x 67.0 | pitch 25.83, rows 83.75 | 6 lands, width 12.4-13.0; EP length estimated (+-2) | lands good |
| X2SON4_1x1_B | 4 + EP | lands 18.65 x 12.1, inner corner chamfer leg 5.95; EP 23.35 square at 45 deg | centres +-19.07 / +-13.54 | 4 lands; EP side 22.99-23.47 (5 cuts) | moderate (+-0.5) |
| WLCSP4_B | 4 balls | d 10.1 | 16.3 x 20.1 | 4 (circle r 4.99-5.12) | moderate |
| DF40C_24DS_0.4_B | 24 | 8.55 x 27.7 | pitch 15.755, rows 118.55 apart | 24; width 8.0-9.1 | good |
| RARRAY4_0804_B | 8 | width 19.9; end lands 15.0 long, inner 10.1 | columns 39.75; centres +-32.3 / +-9.88; gaps 9.7 | 8 | good |

- Two 0402 types: the resistor land has a shorter pitch and wider pads than the capacitor land (R8 19.9 x 21.0 at
  pitch 35.4; C3 19.6 x 19.7 at 39.3). C5 and C12 (capacitors) sit on the resistor-type land on the original.
- J3 pitch: photo 15.88; 12 via pairs round J3 (B.Cu vs F.Cu) show B.Cu stretched 0.79 % in x there (rms 0.28):
  corrected pitch 15.755 (0.4002 mm); drawn on the unregistered photo the end lands sit ~0.7 inside the photo's.
  Row distance not corrected (local y scale unreliable); Hirose's recommended rows are 121.3 apart, the original's
  ~3 mil closer.
- U4 EP runs into the GND pour at both ends: length from the finish area (colour profile, 67.0) and the B.Mask
  opening (65.6).
- U1 lands larger than TI's example, inner corners cut at 45 deg; B.Mask shows the same cut on all four openings.

## Placements (`at` = land centre on the unregistered photo)

| Ref | Footprint | at | rot | Pin 1 / orientation evidence |
|---|---|---|---|---|
| C24 | C0402_B | 210.74, 83.2 | 0 | label; C24.1's left side in a pour |
| R9 | R0402_B | 282.52, 83.08 | 0 | label |
| C25 | C0402_B | 367.98, 82.2 | 0 | label |
| R8 | R0402_B | 439.62, 81.6 | 0 | label |
| C3 | C0402_B | 511.21, 81.13 | 0 | label |
| R26 | R0402_B | 89.3, 226.89 | 90 | label |
| C12 | R0402_B | 125.15, 283.96 | 90 | label |
| R25 | R0402_B | 75.95, 282.38 | 0 | label |
| R7 | R0402_B | 59.5, 319.67 | 0 | label |
| R6 | R0402_B | 58.96, 373.67 | 90 | label |
| C5 | R0402_B | 113.79, 429.98 | 0 | label |
| U6 | WLCSP4_B | 114.55, 376.45 | -90 | bottom-right ball in the pour with C5's right land = B2 GND; bottom-left traced to C5's left land = A2 Vcc; spacings 20.1 / 16.3 match 0.5 / 0.4 mm -> A1 top-left |
| C19 | C0402_B | 278.6, 409.58 | 90 | label |
| R22 | R0402_B | 357.6, 408.94 | 90 | label |
| R4 | R0402_B | 447.25, 494.99 | 0 | label |
| R3 | RARRAY4_0804_B | 569.73, 422.2 | 0 | no polarity (isolated array) |
| U5 | WSON8_6x5_P1.27_B | 390.81, 214.39 | 0 | the user's red dot at ~(281, 311) just under the bottom-left land = pin 1; pin 4 (GND) joins the pour |
| R19 | R0402_B | 104.0, 540.15 | 0 | label |
| C23 | C0402_B | 101.76, 575.2 | 0 | label |
| U4 | WSON6_2x2_P0.65_EP_B | 77.54, 677.58 | -90 | bottom-left land joins the EP / pour = pin 6 GND; top-left land an island with a via = pin 1 SW; bottom middle and bottom right joined by a neck = VIN (5) tied to EN (4) |
| R1 | R0402_B | 148.36, 624.81 | 90 | label |
| FB3 | FB0402_B | 148.6, 709.57 | 90 | label |
| J3 | DF40C_24DS_0.4_B | 320.4, 639.13 | 0 | no polarity; numbering: odd pins in one row, pin 1 at the left of the lower row |
| R5 | R0402_B | 255.5, 754.44 | 0 | label |
| C2 | C0402_B | 489.6, 702.34 | 90 | label |
| U1 | X2SON4_1x1_B | 541.8, 697.0 | -90 | top-right land joins the thermal pad by a ~4 mil bridge at (551, 687.5) and joins C14 = pin 2 GND; top-left joins C2 = pin 1 OUT; the two bottom lands tied (IN + EN) and run to C14's other land |
| C14 | C0402_B | 592.65, 698.25 | 90 | label |

Flip check: with `--labels` every pad number lands where intended (U1 1 TL / 2 TR / 3 BR / 4 BL; U4 1-2-3 along the
top row, 6-5-4 along the bottom; U5 pin 1 bottom-left; U6 A1 TL, B1 TR, A2 BL, B2 BR). `fplocal.py` maps U5's red
dot to local (-109.8, -96.6), just outside pin 1, and U1's top-left land to local pin 1. Every IC's pin order is
mirrored against the datasheet top view, as a flipped part should be.

## Parts vs the list
All 27 listed bottom parts found, matching the red notes and the printed silk. No bottom land opening on B.Mask
belongs to a part outside the list (P1's tongue fingers not looked at: not this drafter's).

## Unsure
- C2 / C14: pads and pitch ~0.7 larger (pitch 39.7-39.9) than the other capacitors; in pours with relief gaps, in
  the photo's most distorted corner (y stretched ~1 %): kept on C0402_B.
- U4 EP length (67.0) +-2; lands with one side in a pour: positions from the free edges (C24.1, C12.1, R25.1, the
  lower lands of C2 / C14, FB3.2); U1 sizes +-0.5; U5 right column reads 1.1 higher than the left (drawn rot 0).
- For later steps (necks / bridges, not drawn now): U1.2-U1.5 bridge; U1.3-U1.4 joined under the thermal pad;
  U4.4-U4.5 neck (y ~717); R3's left column a bus joined by necks; R19 / C23 joined column-wise by necks.

## Questions
1. U6 ball spacing: photo 20.1 x 16.3 vs the user's spec 0.5 x 0.4 mm (19.69 x 15.75): measured or spec?
2. J3 pin numbering (no polarity): match board A's J3 numbering for the joint schematic?
3. U1 gap 4.7-5.3 mil (below the 5-mil default): accept as the original (a rule in the DRC step)?
