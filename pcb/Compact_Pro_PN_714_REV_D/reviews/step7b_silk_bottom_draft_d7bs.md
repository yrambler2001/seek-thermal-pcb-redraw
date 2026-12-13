# Board C step 7b: bottom silkscreen, drafter d7bs (2026-11-29)

Opus; ~403k tokens, 149 tool calls. The drafter's final report (saved by the orchestrator):

**Files**: `labels/bottom.yaml` 53 entries (49 printed; TP9, FID4-6 hidden); `graphics/silk_bottom.yaml` GSB01 (TP6's
label, mirrored B.SilkS text, the designators' class); part marks as `graphics:` (F.SilkS) in `BGA100_P0.8_BE.yaml`
(U2's body outline + an A1 corner mark, 3 items), `XTAL_2016_4P_BE.yaml` (X1's dot), `USON8_2.5x2.5_P0.5_BE.yaml` /
`WSON6_2x2_EP_BE.yaml` / `PADS2x5_P50_BE.yaml` (a dot each for U6 / U4 / J1); L3 no mark. readback 0, no PROBLEM line,
DRC the known 63.

**Text class**: blue channel at 160 (the 50 % ink edge; on this mask blue separates ink from the olive mask over copper,
gray does not): C11 16.78, R9 16.47, R10 16.76, C20 16.75, TP6 16.26 -> mean 16.60 -> every text h + thick 16.1, thick
min(3.1, 0.25 w), h 13.0-13.25, w 11.5-15.3 per text; every drawn ink box centred on its printed box within 0.05 and 0.5
shorter than the printed length (readback).

**Rotations**: all rot 0 except L5 / L2 (vertical, rot 270); L3 horizontal (B.Notes), C1 horizontal (its C opens toward
-x as a mirrored C does).

**Marks**: U2's outline a square centred on U2, 354.65 x 353.99, w 5 (its top side a normal 5.4-5.7 line: the survey's
"~9" was a trace's shine under the mask below it); the A1 corner ink as a pin-1 mark: the outline printed ~10.3 wide at
that corner (the top side from x ~872, the right side down to y ~57): two w 9.8 lines. Dots: X1 d 6.96 (clean fit), U6
9.8 (merged with the U), U4 6.5 (doubtful), J1 7.5 (right of the via the J is cut round): the ink left outside the drawn
letters, measured on their free edges; B.Notes' red dots sit on all three.

**Doubtful (photo coordinates)**: L5 (412, 155) / L2 (411, 248) only blobs left (cut back round the vias): both
rotations tried on the overlay, neither fits every edge; rot 270 chosen (the blob's lower full-width band read as the
L's stem), rot 90 the alternative, position +-1.5. TP1-TP4, C16, C4: edges merge with trace shine (clean side + class
size, +-1-1.5). Cut back round tented vias (ink ~8.5 clear of via centres): R1 (437, 432) only its "1" left; C26 (625,
425), C24 (740, 425), C19 (868, 427.5) (no clean edge, the survey's centre, +-2); R24, R19, C23, TP8, L8, L4, TP7, C6, R11
+-1-1.5. Partly lost: U2 (891, 12), U6 (1003, 129), J1 (920.5, 392.5), L3 (1047, 173). R3 / C10 (976-982, 278-293) run
together (R3's right end +-1.5); C21's left edge +-1. Dots: U4 doubtful (small, half in the U), U6 / J1 +-1.

**Maskcheck B** (the after-build also has d7bm's windows): WHITE 1055 / 49,158 -> 1090 / 24,644; OPEN+ 724 / 29,615 ->
802 / 33,262; SILK+ 0 -> 127 / 1,645 (every blob <= 48 mil^2: KiCad's letter shapes, e.g. the 1's foot in C11, TP4's P
bowl, and ink the original cut back round vias). WHITE left at texts: filled counters of the blobby ink, the L5 / L2
remnants, the R3 / C10 junction.

**DRC**: + 70 text_height / 68 text_thickness (every designator, both sides: the board's silk minimums not set for C's
classes yet: step 8), 4 silk_overlap (U2's outline vs "U2"; U6 / U4 vs their dots: merged on the print).

Crops `work\C\views\d7bs\`; helpers in the scratchpad `d7bs\` folder.
