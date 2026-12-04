# Board C schematic, phase 1b: senior-designer review rv4 (order codes, J1's pad map), 2026-12-04

Reviewer rv4 (brief SCH1b_review). Checked the integrated build `work/C/schematic/int3/` (built 11:15, after the last
decision commit 713da1b), PDF `work/schematic/orch/int3_C.pdf` rendered at 150 dpi (`work/schematic/rv4/C_int3-1..5.png`,
looked at at 100 %; 300 dpi zooms `z_*.png`), the catalogues `schematic/rename/catalogue_oc2.yaml` / `catalogue_oc3.yaml`,
all nine boards' parts files, the reports oc2 / oc3 / tx2 and the "Round 1b" sections of c_dp / c_dm / c_du / c_dc,
and the PCB `out/C/C.kicad_pcb` (copied to `work/schematic/rv4/pcb/`, exported there mirrored). Nothing in the
decisions, templates or tools was changed. Helpers (git-ignored, `work/schematic/rv4/`): `parts_table.py` (all nine
boards' parts), `decode.py` (decodes Murata GRM / Yageo CC / Panasonic ERJ / EXB / Taiyo Yuden BK codes and checks
value, description, land; output `decode_all_boards.txt`), `fields.py` (every placed unit's shown fields),
`frames.py` (texts vs block frame lines: the lint does not check these), `near.py` (text clearances under 100 mil:
the lint finds overlaps only), `crop.py`.

Not reported again (decided by the orchestrator / the user): C1 on VIN at 6.3 V (as built), the 2.2 uF
`GRM155R61A225KE95D` kept although Digi-Key no longer stocks it (oc2 Q2), 1 nF at 25 V from Yageo, `BK20104M121-T`
"phaseout" (the user's part), resistor descriptions carrying the code's 1/10 W, no code on C18 (DNP) / TP / H / FID /
TH / J1 / U3, U2's code printed on one unit, a code equal to the Value printed once (tx2). Seen in rv3 and still there,
not counted: U4's stacked pin numbers "(6 7" (Power A3, style_sg open point 2), U5's "GND" pin name touching the
HOLD text inside the stock W25Q32JVSS body.

## 1. Order codes, correct

**Every catalogue line decodes to its line and to every ref on it: 0 differences.** `decode.py` over the nine boards'
parts files: 220 coded passives / arrays / beads decoded, value, rating, temperature characteristic, tolerance and
size equal to the value field, the description and the land class of every ref (0402 codes on `SMD0402_*` lands,
EXB-18V on the 0.4 mm `RARRAY4_P0.4*` / A's `ARRAY4R_8P_P0.4mm`, EXB-28V / BK2010 on the 0804 lands); the 204 catalogue
refs all carry their line's mpn and description in the parts files (merge complete); no passive without a code except
the decided ones (C18, the half boards' R1 / X1).

| Line(s) | Code | Decoded (maker's numbering) | Refs checked |
|---|---|---|---|
| C100n | GRM155R71C104KA88D | GRM, 15 = 1.0 x 0.5 mm (0402), 5 = 0.5 mm, R7 = X7R, 1C = 16 V, 104 = 100 nF, K = 10 % | 46 (C: C8, C11-C13, C19, C22, C24-C27) |
| C10n | GRM155R71C103KA01D | 0402, X7R, 16 V, 10 nF, 10 % | 4 (C9 on A-D) |
| C18p / C22p | GRM1555C1H180JA01D / ...220JA01D | 0402, 5C = C0G, 1H = 50 V, 18 / 22 pF, J = 5 % | 8 / 4 |
| C1n | CC0402JRNPO8BN102 | Yageo CC, 0402, J = 5 %, R = reel, NPO = C0G, 8 = 25 V, 102 = 1 nF (confirmed on Digi-Key: 1000 pF 5 % 25 V C0G 0402, Active) | 24 |
| C1u / C2u2 | GRM155R61C105KA12D / GRM155R61A225KE95D | X5R 16 V 1 uF 10 % / X5R (R6) 10 V (1A) 2.2 uF 10 % | 1 + 4 / 31 + 4 |
| C4u7 / C22u | GRM155R60J475ME47D / GRM155R60J226ME11D | X5R, 0J = 6.3 V, 4.7 / 22 uF, M = 20 % (22 uF confirmed on Digi-Key: 0402, 0.60 mm max, Active) | 9 / 1 (C7) |
| R0402-* (5 %) | ERJ-2GEJ100X / 101X / 222X / 223X / 510X / 512X | ERJ-2GE = 0402 0.1 W thick film, J = 5 %, 100 = 10R, 101 = 100R, 222 = 2.2k, 223 = 22k, 510 = 51R, 512 = 5.1k | 36 |
| R0402-0R | ERJ-2GE0R00X | ERJ-2GE jumper | 4 (R26) |
| R0402-* (1 %) | ERJ-2RKF1202X / 1003X / 2373X / 6653X | ERJ-2RK 0402 0.1 W, F = 1 %, 4 digits: 12k / 100k / 237k / 665k | 16 |
| RA4-*-P0.4 | EXB-18V103JX / 100JX / VR000X | EXB 18 = 4 x 0201 (1.4 x 0.6 mm, 0.4 mm pitch), V isolated, 10k / 10R / R000 jumper, J 5 % | A-C R3, B R2, C R2 |
| RA4-*-0804 | EXB-28V100JX / 101JX / 103JX | EXB 28 = 4 x 0402 (2.0 x 1.0 mm, 0.5 mm pitch), 10R / 100R / 10k, 5 % | 8 |
| FBA4-120R-0804 | BK20104M121-T | BK 2010 (2.0 x 1.0 mm), 4 elements, 121 = 120R | 9 + A / C / D L2, L5 |
| Q-PNP-SOT523 | MMBT3906T-7-F | Diodes MMBT3906 in SOT-523 ("T"), 7-inch reel | B Q1 on `SOT523_3P_P1.0_BW` |

C's codes from the user's lists (not re-searched; package / value part of the code only): L1 / L4 MPZ1608Y101BTA00
(1608 = 0603, 101 = 100R) on 0603 lands; L6 CIM05U601NC, L7 MMZ1005S601CT000 (0402, 600R); L8 MLZ2012M2R2HT000 (0805,
2.2 uH); L27 MLF1005G2R2JT000 (0402, 2.2 uH, J 5 %); X1 XRCGB24M000F0L00R0 (24 MHz, 2016); U4 TPS62590**DRV**R (WSON-6),
U1 LP5907**SNX**-2.8 (X2SON-4), U5 W25Q32JV**ZP**IQ (WSON-8 6 x 5), U2 LPC4330**FET100**: each description says the
same. Ratings per rail (oc2's table) hold: every capacitor at >= 1.6 x its rail except the decided C1.

## 2. Order codes, shown

`fields.py` on the five sheets: all 80 of C's parts are placed; every coded part prints its code, and the printed
text equals the parts file's mpn (0 mismatches). Printed under the Value (magenta): 53 parts (U2 once, under U2A on
Power); printed as the Value: J2, L3, U6. Without a code, as decided: C18 (DNP cross, Value "DNP"), TP1-TP5
/ TP7-TP9 (Reference only), TH1 / TH2, J1, U3, H1-H5, FID1-FID6. Lint 0 (806 texts); `frames.py`: no field, label
or text crosses a block frame line, the nearest code is 155 mil inside one (L3's value); `near.py`: no field closer
than 60 mil to another text, wire or body except L8's code, L27's value (rv4-1), U5 / C22's GND (rv4-2), U1 / U4's
codes by their corner pin numbers and R24 / R26's codes 59 mil from their own GND symbol (accepted below); 60-100 mil only at KiCad's stock offsets of R fields from their
own line (readable). Every page reads in rows, left -> right: Power buck -> LDO on the top
row, MCU supply below, flags at the bottom; MCU clock -> reset / debug -> J1 + map; USB cable -> ESD -> PHY, MFi below;
Camera U2E -> series parts -> die, rails above, shutter right.

## 3. J1's pad map (MCU A5-A6)

**Matches the PCB.** `kicad-cli pcb export pdf --mirror --sp -l B.Cu,B.Silkscreen,B.Fab,Edge.Cuts` of the copy
(`work/schematic/rv4/C_bottom_mirrored.pdf`, crops `pcb_J1_bottom_fab.png`, `pcb_J1_zoom.png`) vs the map
(`p3_map.png`): J1 is on B.Cu, rot 0; seen from the bottom the row nearer U2 reads 9 7 5 3 1 left -> right and the
row at the board edge 10 8 6 4 2, exactly as drawn; the silk dot ("•J1") is right of pad 1, where the map's dot is;
U2 lies up and right, H3 left of pads 9 / 10. Pads: oval 0.67 x 0.47 mm at 1.27 mm in both directions, drawn x 6 as
horizontal ovals (160 x 113 mil at 1x). Names = the PCB nets (path stripped): 1 TCK_SWCLK, 2 TMS_SWDIO, 3 TDI,
4 TDO_SWO, 5 RESET_N, 6 GND, 7 VBUS, 8 GND, 9 USB_DP_CONN, 10 USB_DM_CONN, and the same on J1's symbol pins. Title
"J1 pads, bottom view, 1.27 mm pitch", frame 300 mil under the block frame top, ~350 mil from the `[4]`s, nothing on
it (lint: 1 drawing, 0 findings). What a fixture person still lacks is in rv4-5.

## 4. Nothing earlier broke

Labels, label shapes, power symbols and PWR_FLAGs are identical to the rv3-verified build `int2` (script compare:
52 / 52 keys equal), netlist 68 / 68, ERC 8 accepted / 0 left. On the re-spaced pages: rv1-1 BUCK_MODE `[3]` clear
of C1 (C1's texts left); rv1-2 / rv1-3 nothing after USB_DM_CONN / USB_DP_CONN's `[4]`; the notes of rv1-5 / -6 /
-7, rv2-1 ("Cable ground: J2.5 -> L4 -> GND"), rv2-8 / -9 present, every note <= 98 characters; X1 drawn as a crystal;
VSSA / USB0_VSSA in the GND style; C18 on U6's VCC in the MFi block; the 13 CAM_* labels in one column clear of their
steps; FLAG+ / FLAG- global at the line ends with TH2 / TH1 on side stubs; J1 one column with straight debug lines;
the USB0_VDDA3V3 / USB0_VSSA / CAM_VCC flags where the rails are made; FID4-FID6 229 mil above the Mechanical frame
line. DRAFTING 4.1 / 4.5 / section 9 carry rv3-1..3.

## Findings

| id | Sheet, zone, refs | Severity | Rule | What is wrong (evidence) | What to do (who / file) |
|---|---|---|---|---|---|
| rv4-1 | Power A3 L8 (`buck_tps62590`), Power A5 L27 (`ldo_main`); every `Device:L` with shown fields on A-D | minor | 2.4, 2.7 | L8 has `fields: above`: its code, the lowest of the three lines, sits **24 mil** over the SW -> VDD wire, the inductor's arcs just under its middle (`p2_l8.png` at 1x, `z_l8-2.png`). L27 (default split): "2.2uH" 49 mil under its wire, against the arcs (`z_l27-2.png`). Readable, but the only codes / values on the board that sit on their line; L1's bead (taller body) keeps ~100 mil | Tool (tx): for a horizontal `Device:L` place the above stack / the Value below from the pin line + 100 mil (the L body is drawn on one side of the line only, so the body box gives no clearance on the other side). Or dp: `field_at` for T_L8 one line higher (Reference / Value 100 mil up, the code follows) and for T_L27's Value one line lower (the code follows) |
| rv4-2 | MCU C5, U5 / C22 (`spi_flash`) | minor | 2.4 | C22's GND symbol text ends 44 mil above U5's Reference: at 1x the right side of U5 reads as one stack "GND / U5 / W25Q32JV / W25Q32JVZPIQ" (`p3_u5.png`) | dm (`spi_flash`): U5's fields 200 mil lower (`field_at` Reference / Value, the code follows), or C22 with its GND 200 mil higher on the +2V8 stub; >= 100 mil between the GND text and "U5". Same on A / D (same template) |
| rv4-3 | Camera C1-C2, U2E J7 / H8 (`cam_mcu`) | minor | 3.5 (crossings / joins read without doubt), dc2's listed bend | Row y 5000: J7's stub (P1_11, the CAM_FRAME comb) ends at its dot x 2400; CAM_RW (from H8) turns into the same row at x 2700 and runs on to the die: two nets collinear, 300 mil apart, so J7 seems to continue into CAM_RW (`p5_ctrl.png` at 1x, `z_ctrl-5.png`). The other collinear pair (K7 / CAM_PCLK) is 900 mil apart and reads clearly | dc (`cam_mcu`): make the gap >= 500 mil, e.g. FRAME's comb at x 2200 (stubs 100 mil, J4 / J7 / K7) or RW's climb at x >= 2900 if R5's texts allow; the A / D proofs take the same move |
| rv4-4 | MCU A5-A7, R3 / J1 pad map (`mcu_system`) | minor | 2.1, 6.4, 1.3 | R3 (the debug pull-ups) now stands at x 14100, ~4500 mil from the lines it pulls up, behind the pad map: reading left -> right the block goes circuit -> documentation drawing -> circuit again, and R3 is the only circuit part reached across a drawing (`p3_map.png`, page `C_int3-3.png`) | dm: R3 with its label column and VDD comb directly right of J1's USB labels (where it stood in int2), the pad map at the block's right end (tx2's proposal; still in J1's block, its title names J1). Optional: dm2's reason (the map beside J1) is fair; the circuit grouping is what a designer would sign |
| rv4-5 | MCU A6, J1 pad map | minor | 6.11 (what the fixture / repair person needs) | The map has view, pitch, numbers, names and the pin-1 dot (all correct, section 3), but nothing says where J1 sits on the board or how big the lands are: someone holding the bare board or specifying pogo pins needs both; the PCB answers them (bottom side, row 2-10 along the lower board edge, pads 9 / 10 next to H3, pad 1 nearest U2, oval 0.67 x 0.47 mm) | dm (C's own `mcu.yaml` note, board-specific; A / D top side, B its own): one note line in the debug block, e.g. "J1: bottom side, lower edge between U2 and H3; lands 0.67 x 0.47 mm oval; silk dot at pad 1" (<= 100 characters). Or tool (tx): an optional second title line with the land size |
| rv4-6 | Overview D1, legend line "Parts: ..." (C `root.yaml`) | minor | 7.3 | The legend says every part shows Reference, Value and order code, but U2B-U2G on pages 3-5 show none (the code is under U2A on page 2 only) and J2 / L3 / U6 show two lines (the Value is the code). A reader looking for U2's code on the MCU / USB / Camera pages finds nothing and no hint | du (`root.yaml`): a second legend line, e.g. "Order code printed once: U2's under U2A (Power); J2, L3, U6: the Value is the code." (85 characters); the Board frame has room below the U2 units line |
| rv4-7 | DRAFTING "Schematic style" 2.4 table, row "shunt parts in a row" | minor | 2.4 vs 2.7 | The table still gives 500 mil (400) as the minimum for a shunt row, while 2.7 now says that pitch cannot hold a code and the drafters used 1300 (decoupling row), 1200 (C20 / C21), 1000 (die rails). Phase-2 drafters (B, A, D) read 2.4 first | sg / orchestrator: the row reads "1300 mil when the parts show an order code (2.7); 500 (400 when ...) without" or the like |

Counts: **error 0, major 0, minor 7.**

## Accepted at 1x (not counted)

- Power, MCU supply block: the 1300 mil decoupling row sets a 12600 mil frame and leaves ~8900 x 1300 mil free under
  the row (left of U2A); the codes need the pitch, the order (largest farthest) holds, U2A's VDDA / VSSA parts set the
  height. Free space, not a fault.
- R fields at KiCad's stock 50-65 mil from their own line (R4, R5, R8, R25 above; R9 below), U1 / U4 codes 40-55 mil
  from their corner pin numbers, R24 / R26's codes 59 mil from the GND symbol under their own part, U2A's fields left
  of the body (pins on top): all read cleanly.
- J1's map names read vertically (the 2 x 5 field lies in rows on C: horizontal names would need the map turned away
  from the board's orientation).

## What is good

The order codes are right: every catalogue code decodes to exactly its line, every ref on it and its land, the
descriptions say the same, and the merge left nothing behind on any of the nine boards. On C's pages every orderable
part shows its code, all horizontal, 50 mil, clear of wires, bodies, frames and texts (lint 0 plus the frame / near
checks), and the re-spacing kept the datasheet look: buck and LDO as TI draws them, the crystal with its load caps,
the flash face to face with U2C, cable -> ESD -> PHY, the camera bus as a straight parallel bus. The pad map is the
board's J1 as a fixture sees it, generated from the footprint, numbered, named and dotted correctly, beside its
symbol and inside its block. Nothing decided earlier moved: same labels, same power symbols and flags, netlist 68 / 68.

## Questions for the user

None.
