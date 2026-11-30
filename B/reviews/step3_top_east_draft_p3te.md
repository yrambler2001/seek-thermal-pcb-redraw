# Board B step 3: drafter p3te (top east, 2026-11-30)

Opus; ~300k tokens, 108 tool calls. The drafter's final report, saved by the orchestrator. `B/decisions/parts/top_east.yaml`
(13 parts); private build `--work p3te --drc`: no PROBLEM lines, readback 0, DRC 17 clearances (all U3's fingers,
p3tw's). Footprints `SON8_P1.27_31x15.5_te` (U5), `FPC_59453_5P_P0.5_te` (J2), `PADS5_P1.25_76.8x17.65_te` (J6).
Helpers `work/B/p3te/` (Otsu-edge profiles every 0.5 mil, profiles within 2 mil of a trace / neck dropped); checks
`work\B\views\p3te\` (chk_toprow, chk_col, chk_c22, chk_u5, chk_j2, chk_j6, chk_fids).

## Land types (F.Cu)

| Name | Used by | C's candidate | B measured | Verdict |
|---|---|---|---|---|
| SON8_P1.27_31x15.5_te | U5 | WSON8_6x5_P1.27 (32.4 x 16.15, rows 216.6) | lands 15.45 wide (15.14-15.80) x 31.05 long (top row 31.4-31.55, bottom 30.4-30.8; one size, symmetric); columns 653.89 / 704.13 / 753.93 / 804.08 = exact 1.27 mm (residuals <= 0.12); rows 215.85 apart (5.5 mm = 216.54 is 0.7 off: measured kept) | own |
| FPC_59453_5P_P0.5_te | J2 | FPC_59453_5P_P0.5 (contacts 11.53 x 36.47 on 20/20/19/20; tabs 19.7 x 39.3) | contacts 11.14 x 36.33 at exact 0.5 mm (rms 0.11 vs 0.31 for C's whole-mil steps); tabs 18.0 x 37.33 at +-1.74 mm (datasheet) | own |
| PADS5_P1.25_76.8x17.65_te | J6 | none | 5 lands 76.8 x 17.65, pitch fit 49.25 = exact 1.25 mm (1.27 mm 0.7 off) | own |
| FID_D28.4 (d 27.5) | FID2, FID3 | - | d 27.45 / 27.90 | used |
| SMD0402_P39 / P40 | the 0402s | 18.95 sq | below | orchestrator |

0402 (w x h; "-" = side joined; pitch): C25 P39 39.28 (23.2(!) x 16.6 / - x 16.75); R25 P39 39.12 (- x 17.00 / 18.05 x
17.33); C12 P39 39.46 (~17.4 x 17.32 / 17.33 x 17.44); R26 P39 39.41 (17.40 x 17.28 / 17.62 x 18.44); L7 P39 39.10
(17.17 x 18.21 / 17.42 x 17.99 fully free); C13 P39 39.16 (17.45 x 18.14 / 17.67 x 18.07); L6 P40 39.60 (17.68 x
17.37 / 18.19 x 18.18); C22 P39 39.06 in y (18.67 x 17.65 / 17.48 x 17.71). Gaps between a part's lands 21.6-22.0.
**Every pitch fits 1.0 mm (39.37) within the noise: B probably has one 0402 type ~17.6 square at 1.0 mm** (close to
p3tw's `SMD0402_P1.0mm_L18_tw`).

## Placements (top)

| Ref | at | rot | pin 1 |
|---|---|---|---|
| C25 / R25 / C12 | (657.14, 31.11) / (732.49, 30.93) / (811.34, 30.56) | 0 | - |
| R26 / L7 / C13 / L6 | (811.60, 65.77) / (811.80, 100.52) / (812.32, 135.37) / (812.06, 170.57) | 0 | - |
| C22 | (637.67, 151.15) | 270 | vertical pair |
| U5 | (729.01, 319.00) | 90 | the user's red dot ~(622, 432) by the bottom-left land (as C) |
| J2 | (951.84, 218.72) | 0 | datasheet sheet 5 "No.1 Contact Pos." = the left contact; no printed dot |
| J6 | (1185.85, 232.34) | 0 | top land: square copper corners, the only square-cornered mask opening, a printed mark at its right end |
| FID2 / FID3 | (565.31, 418.88) / (1224.85, 70.91) | 0 | - |

Names by role (provisional): J6 = the 5-finger land set (J3-J5 taken); FID2 / FID3 by position as C; J2 = C's
designator (the notes give only the part number). Values as the notes (C's full values in each note; L7: notes
CIM05U601NC, C's L7 MMZ1005S601CT000). **J6 gets solder paste**: on the intact pcb1 photo all five lands carry
reflowed solder with flow marks (J3-J5 look gold / copper): soldered lands (a cable / flex), not spring contacts
(doubt: FID3 also looks silver there).

Note labels: no problems (C22's label overlaps the lower land of its vertical pair; "237k" = p3tw's R27).

Doubtful: C25.1 (637.5, 31): only its top part free of the GND pour, reads 23.2 wide (625.9-649.1), corners eaten by
relief pockets / stain: centre from the two symmetric edges +-0.5; the top row lands read 16.6-17.4 tall (others
17.3-18.4); C25.2 / R25.1 either side of the copper bridge round the via (693.5, 31.5) and C12.1 (trace flare): centre
= clean edge +-8.8; R26.2's top edge 1.2 above R26.1's; C22.1 (630, 125) 18.67 wide, top-left corner notched; U5 rows
(y 211 / 427): lengths differ 0.85 between rows, spacing 215.85 fits no round metric value; J2 contact bottoms (y ~213)
run into necks / traces (+-0.5); J6 land 1 right end 0.6 longer, 0.35 taller; J6 lands 2-5 and U5 lands have rounded
corners (r ~3-4), drawn square as C in step 3 (step 8). Missing datasheet: Spansion S25FL032P (pins by the standard
SOIC / WSON-8 convention; mpn "FL032PIF" as the notes).
