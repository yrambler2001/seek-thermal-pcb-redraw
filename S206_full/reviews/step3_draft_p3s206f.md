# Step 3 draft, S206_full: placement drafter p3s206f (2026-12-02)

Brief: the orchestrator's `S_p3_common.md` + `S_p3s206f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work p3s206f`; check images `work\S206_full\views\p3s206f\`.

All 14 fitted parts placed plus the unfitted FPC lands; every land sits on its photo land. Private build: readback 0,
DRC 0 / 0; 4 PROBLEM lines from a shared land type (below).

## Files written
- `decisions\parts\bottom.yaml`: 14 entries (component side); `decisions\parts\top.yaml`: 1 entry (the die).
- `README.md`: "Step 3 draft" section; status row step 3 "drafted (p3s206f), review pending"; CRLF kept.
- No board-own land types.

## Placement (mil; land centres measured on B.Cu, F.Cu for the die)

| ref | fp | side | at | rot | value | pin-1 evidence |
|---|---|---|---|---|---|---|
| P3 | DF40C_24DP_P0.4 | bottom | 638.38, 318.46 | 270 | DF40C-24DP-0.4V(51) | fp3a's numbering: pin 1 at the top of the right (odd) row; here the odd row is bare; the even row ends in GND contacts joined to the corner tabs; build: P3.1 at (685.6, 231.8) |
| J10 | FPC12_P0.5_TABS | bottom | 542.25, 318.6 | 0 | 12-contact 0.5 mm FPC lands (not fitted) | `dnp: true`; pin 1 at the bottom contact by convention only |
| C5 / C17 | SMD0402_P34.6 | bottom | 133.28, 306.68 / 133.13, 340.87 | 0 | 2u2 / 1n | no polarity; pad 1 at -x |
| C16 / C4 | SMD0402_P34.6 | bottom | 133.64, 377.68 / 133.65, 412.80 | 0 | 1n / 2u2 | same |
| C15 / C3 | SMD0402_P34.6 | bottom | 133.44, 449.41 / 133.02, 483.55 | 0 | 1n / 2u2 | same |
| R2 | RARRAY4_0804_END_L17.9 | bottom | 51.72, 397.86 | 0 | 10r | isolated array |
| R29 | RARRAY4_0804_END_L21.1 | bottom | 384.95, 280.0 | 0 | 100r | isolated array |
| R30 | SMD0402_19x19_P1.0mm | bottom | 301.30, 381.43 | 270 | 22k | pad 1 on top (the GND land) |
| U1 | X2SON4_DQN_W10.3 | bottom | 594.44, 95.86 | 0 | LP5907SNX-2.8/NOPB (also mpn) | below |
| C7 | SMD0402_19x19_P1.0mm | bottom | 601.35, 39.73 | 0 | 2u2 | pad 1 at -x (U1's OUT side) |
| C14 | SMD0402_19x19_P1.0mm | bottom | 644.97, 97.05 | 270 | 2u2 | pad 1 on top (GND) |
| U3 | SENSOR_18P_P0.229_S206F | top | 287.50, 303.88 | 180 | image sensor (unknown) | below |

- U1 pin 1 from the copper: C7 spans the top row; its left land plus the via at (580.5, 53) join the top-left land =
  OUT; its right land joins the top-right land and the top-right pour = GND. The bottom-left land runs round a U-shaped
  trace to C14 and the via at (645, 133) = IN; the bottom-right land goes only to the via at (606, 131) = EN. A mark on
  the body's top-left corner agrees.
- U3 rot 180: the die lies right of the finger row here (left of it on B). fp3b found five fingers with no trace; at
  rot 180 they are lands 18, 17, 6, 5, 3 (lands 3-6 and 18 unconnected or test-point-only on B; 17 B's bias land). At
  rot 0 they would be lands 1, 2, 13, 14, 16, leaving B's supply lands 2, 14, 16 open.

## Names given by role (all provisional until step 4; S206_full prints no designators)
- U1: B's name for the LDO. fp3b and SENSORS.md call it U2, and the sister board S206_half prints U2 on its LDO: if
  the five boards should share that name, rename it U2.
- Caps: the six left-column caps form three parallel pairs (each pair shares one copper island on the left; one grey
  body (2u2) and one beige (1n) per pair) = B's three sensor-rail pairs: B's C5/C17, C16/C4, C15/C3, top to bottom.
  Which rail each pair is: step 4.
- C7, C14: U1's output and input caps, as B's C7 and C14 (B's C14 is 1u; here 2u2).
- R2: B's R2 (S206_half also prints R2 on its 10r array).
- R29 (100r array): B has no such array: the next number after B's highest. S206_half prints R3 on its 100r array, but
  B's R3 is a 10k array in another role.
- R30 (22k): pulls a signal to GND; B's 22k (R28) is the bias resistor for sensor land 17, which has no trace here: not
  the same role.
- J10 (unfitted FPC lands): B's connectors run J1-J9.
- U3 and P3: B / C's name for the die; P3 as SENSORS.md on all five boards (S206_half prints it).

## The bar lands at P3's ends (the brief's question)
Nothing fitted: they are J10's two tab lands. All 12 contacts and both tabs carry only reflowed solder domes, no body
and no lead (`tabT_B_Mask_Parts.png`, `tabB_B_Mask_Parts.png`, `fpc_parts.png`); fp3a's "something fitted" is that
solder. Hence `dnp: true`.

## Values and labels
11 red labels for the 11 fitted passives; none left over or duplicated. In the left column the labels sit alternately
above and below the row, and two fall between caps ('1n' between caps 2 and 3; '2u2' between caps 4 and 5). Settled as
2u2 / 1n / 1n / 2u2 / 1n / 2u2 from the top, by the body colours and the one-of-each-per-pair copper. Crop
`label_caps.png` (the values photo turned to top view beside B.Mask@Parts).

## Doubtful places
- R2 (51.7, 397.9): lands 18.5-18.9 long on B.Cu (18.0-18.5 on B.Mask) against the type's 17.9; inner gap 20.5 against
  21.35. Each drawn edge within 0.15-0.51 of the photo, inside the photos' own spread (fp3a read 17.06 / 18.54 on this
  part). Shared type kept (`chk_R2_zoom_B_Cu.png`).
- C7 (601.35, 39.7): the gap between its lands reads 21.9 against the type's 20.37 (~0.7 per side).
- C14 (645, 97): half of it under the shutter frame's metal leg; its lands clear on B.Cu.
- P3: the body's centre at about x 633, ~5 mil left of the land centre (placement offset; the lands are exact).
- fp3b's land candidate at (192.9, 323.3): not a land; plain pour on both faces.

## Build output
- PROBLEM (4): `X2SON4_DQN_W10.3 pad 1-4: chamfer longer than half the pad's short side` (the shared type's 5.5 mil
  chamfer > half its 10.3 width; KiCad draws 5.15). The fix belongs in the shared file; it appears on S304_full too.
- NOTE: the repeated MP pads in DF40C_24DP (expected). DRC 0 / 0; nothing near step 2's holes.

## Check images (`work\S206_full\views\p3s206f\`)
chk_P3_J10_B_Cu / _B_Mask_Parts, chk_caps_R2_*, chk_R29_R30_*, chk_U1_C7_C14_*, chk_U3_F_Cu, chk_U3_F_Mask,
chk_R2_zoom_B_Cu; labels label_caps; U1 pin 1: u2top_B_Cu, u2bot_B_Cu, u2loop_B_Cu, u2body_parts; fingers_F_Cu;
overviews ov_*, the sister board's silk half_silk_*.
