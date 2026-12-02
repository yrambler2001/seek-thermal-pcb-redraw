# Step 3 draft, S304_full_27: placement drafter p3s27 (2026-12-02)

Brief: the orchestrator's `S_p3_common.md` + `S_p3s27.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work p3s27`; check images `work\S304_full_27\views\p3s27\`; helper scripts and
values-photo crops `work\S304_full_27\p3s27\`.

All 13 parts placed; H1 / H2 renamed TH1 / TH2. Private build: no PROBLEM line, readback 0. DRC: 22 clearance errors,
all between neighbouring die bond lands; nothing involves the holes or courtyards.

## Files written
- `decisions\parts\bottom.yaml`: 12 parts on the component side.
- `decisions\parts\top.yaml`: U3, the sensor die.
- `decisions\parts\holes.yaml`: H1 -> TH1, H2 -> TH2 (the shutter coil terminals, the user's numbers 4 / 3), ref only;
  H3-H5 unchanged.
- `README.md`: a "Step 3 draft" section, status row "drafted (p3s27)", CRLF kept.
No shared footprint edited, no board-own type needed.

## Placement (mil, design frame; the B side read through canvas_B)

| ref | fp | side | at | rot | value | pin-1 / orientation evidence |
|---|---|---|---|---|---|---|
| P3 | DF40C_24DP_P0.4_S27 | bottom | 545.17, 402.81 | 270 | DF40C-24DP-0.4V(51) (also mpn) | pin 1 = the right row's 2nd land from the top; pin 7 joins the right-edge GND strip with the right corner tabs (MP), as the reference's GND pin 7 |
| R1 | SMD0402_P39 | bottom | 549.88, 216.19 | 0 | 51R | no polarity; pad 1 at -x |
| R2 | ARRAY0804_8P_D | bottom | 297.57, 111.54 | 0 | 10r (body "100") | no polarity; pins 1-4 the upper row, whose lands join one copper bus |
| C1 | SMD0402_P36 | bottom | 466.47, 258.81 | 0 | 2u2 | no polarity |
| C2 | SMD0402_P36 | bottom | 463.60, 219.66 | 0 | 1n | no polarity |
| C4 | SMD0402_P36 | bottom | 375.41, 195.58 | 0 | 2u2 | no polarity |
| C5 | SMD0402_P36 | bottom | 311.67, 172.76 | 0 | 1n | no polarity |
| C6 | SMD0402_P36 | bottom | 243.46, 172.67 | 0 | 2u2 | body horizontal on B.Mask@Parts |
| C7 | SMD0402_P36 | bottom | 243.38, 208.97 | 0 | 1n | body horizontal |
| U1 | ARRAY0804_8P_D | bottom | 395.09, 336.56 | 270 | 4-line filter array 0804 | no polarity / mark; pins 1-4 the column facing P3 |
| U2 | ARRAY0804_8P_D | bottom | 395.02, 431.43 | 270 | 4-line filter array 0804 | as U1 |
| L3 | ARRAY0804_8P_D | bottom | 291.23, 498.08 | 0 | 4-line filter array 0804 | no polarity; pins 1-4 the upper row |
| U3 | SENSOR_23P_P0.24_S27 | top | 340.25, 272.45 | 90 | image sensor die (unknown) | land 1 at the left end (below) |

How the centres were measured:
- Passives and arrays: `measure.py rect` on B.Cu, 9 profiles per side; an edge with a spoke, neck or trace replaced by
  the land's other edge +- half the land length.
- P3: from the mask photos as the brief asked, `measure.py pads` on B.Mask and B.Mask@Dirty (all 28 lands on each).
  y: a 0.4 mm pitch fit per row gives 402.69-402.96 -> 402.81 (B.Cu's right row reads 403.20: the known warp). x:
  545.16 / 545.19 on the two mask photos (545.27 on B.Cu).
- U3: an F.Cu cut through all 23 lands. x: mean 340.245; fitted pitch 9.4513, residuals against 0.24 mm at most 0.23.
  y: from the free top ends (265.06) and the die-side ends (279.83).

## Designators and what the parts are
- All printed designators checked on B.Mask and the values photo: R1, R2, C1, C2, C4, C5, C6, C7, U1, U2, L3, P3.
- No C3 is printed and there is no land for one: the original's numbering skips it.
- The text first read as "R3" below P3 is a mirrored "P3".
- U1 / U2 are not ICs: unmarked 0804 8-terminal arrays (grey bodies, half-round terminations), as S304_full's L1 / L2
  / L4 and C's L2 / L5 bead arrays (BK20104M121-T). They sit between P3's odd row and the die's traces: most likely
  data-line filters. L3 is the same kind; its 4 lines run from P3 to the die's fan-out. Printed names kept.

Names by role (provisional until step 4): U3 = the sensor die (no designator printed; C calls it U3; U3 free here).
TH1 / TH2: the rename the brief asked for.

## Values and board C
- Every red label on IMG_9510 sits on its part (matched by position, the photo mirrored); none duplicated, between two
  parts, or on the wrong kind of part.
- Sensor supply: the three 2u2 + 1n pairs (C1/C2, C4/C5, C6/C7) plus R2 look like C's sensor-supply circuit (on C each
  of U3's VCC pins 2 / 19 / 21 is fed through one line of R2, with 2.2 uF + 1 nF on it). Cap values match C; C's R2 is
  0 Ohm x 4, here 10 Ohm x 4.
- R1 (51R): C has no 51R (its sensor clock lines carry 100 Ohm series resistors R4 MCLK, R5 PCLK): role left to step 4.

## Points to look at again
- U3 rot 90 depends on C's pin list: the lands that run on into the copper under the die are the 1st, 18th and 20th
  from the left (bottom ends 282.3-283.4; the others end at 279.7-279.9) = C's GND lands 1 / 18 / 20. Counted from the
  right they would be 4 / 6 / 23 (no match). To confirm in step 4.
- P3 rows closer on the mask photos: 94.6 apart against the type's 94.96 (B.Cu): 0.18 per row, under ~0.5: shared type
  kept.
- C1 narrower than its type: 21.1-21.7 across against 22.4 (0.35-0.65 per side); the other five caps 21.6-22.1. Shared
  type kept (the centre does not depend on it).
- U2 x: inner-end midpoint 394.955, outer-end midpoint 395.22 -> mean 395.02.
- L3 y: inner ends 498.15, land centres 498.01 -> 498.08 (the upper row's outer ends run into traces).
- R2's rows offset 0.23 in x (upper 297.68, lower 297.45) -> mean 297.57.
- C6's silk reads almost "C8" on B.Mask (the 6 nearly closes); clearly "C6" on IMG_9510.

## Build and DRC (`draw.py S304_full_27 --work p3s27 --drc`)
18 footprints, readback 0; only the expected notes on the 4 MP pads sharing one net. DRC 22 clearance errors, 0
unconnected: every one between neighbouring U3 bond lands, 0.097 mm (3.82 mil) gap against the 0.127 mm rule = the
original's land geometry (0.24 mm pitch, 5.63 mil lands): a rules question for step 8.

## Check images (`work\S304_full_27\views\p3s27\`)
P3: chk_P3_BCu, chk_P3_BMask, chk_P3_BMaskDirty, chk_P3_B.Cu_ov, chk_P3_B.Mask_Parts_ov; R2 / L3: chk_R2_B.Cu,
chk_R2_B.Mask_Parts, chk_L3_B.Cu, chk_L3_B.Mask_Parts; U1 / U2: chk_U1U2_B.Cu, chk_U1U2_B.Mask_Parts; caps and R1:
chk_C6C7C5_*, chk_C4C2C1R1_*, chk_C1C2R1_*; U3 and the sensor side: chk_U3_left_FCu, chk_U3_right_FCu, chk_U3_FCu_all,
chk_top_shutter; silk: silk_caps, silk_c6_*, silk_c5b_*, silk_r3m (the mirrored P3 text). Every drawn land sits on its
photo land and every body over its lands; the sensor side has no part other than the die and the shutter.
