# Board B step 5: B.Cu mid-east drafter be (2026-12-01, wave 1)

Opus; ~371k tokens, 167 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/B.Cu/mid_east.yaml`, 28 entries TBE001-TBE028.

DRC from these tracks: only the USB0 pair (the original's spacing); trackcheck 17 of 20 groups joined, 0 EXTRA JOIN, 0
loose; the other three are pours.

Drawn (raw):
- eastg02 (XTAL1): U2.B1 to the C20.2 / X1.1 neck, plus the thin C20.2-X1.1 neck: thin (3.8-4.4).
- eastg30 (XTAL2): U2.C1 to X1.3, plus the thin X1.3-C21.1 neck: thin (3.8-4.5).
- eastg11 / eastg12 (USB0_DM / DP): E2 -> L3.7, E1 -> L3.6, each on its own measured centreline: thin (3.75-4.6).
- eastg16 (USB0_ID): F1 -> VE023, with a branch from L3.4 joining the trunk at x 1097.3: thin (3.85-4.38).
- eastg19 (TDO_SWO) H3 -> J1.4; eastg20 (TCK_SWCLK) H2 -> J1.1 with a branch from R3.1: thin.
- eastg31 / 32 / 33: VCE026-R3.2, R3.3-VCE023, VCE021-R3.4: thin (short whole-flare links, narrowest 6.9 / 5.76 / 7.37).
- eastg39 / 40 / 61: VCE036-J1.2, VCE030-J1.3, VE030-J1.5: thin (the J1.5 link narrowest 6.78).
- eastg41: the plain trace VCE016-L3.5: thin (4.0-4.3).
- eastg42: U6.1-VE005 link wide 9.84 (9.23 raw); VE011-C21.2 trace thin (4.1-4.6); VE011-L3.8 link thin (5.54 raw);
  VE011-C18.1 link mid 7.48 (7.28 raw).
- eastg43 (I2C0_SDA): R10.1 -> VE003, U6.2 -> VE003: thin. eastg44 (I2C0_SCL): VE002 -> U6.6, U6.6 -> R11.1: thin.
- eastg46 (CP_RST): U6.7 -> VE006: thin. eastg47 (VDD): one straight diagonal U6.8 -> VE007 -> C18.2: thin (4.2-4.6).

Left for the zones step: eastg63 (all: the GND pour x 1050-1178, y 398-445, VE035's broad join to J1.6, the band J1.6-J1.8,
the fingers up to y 381); eastg41's pour D (VCE015's spoke, the area round VCE016) and the dead-end band y 258-265 (x
979-1088); eastg42's pour pieces: U6.1's bottom neck and the band y 112-128, the strips VE005 -> band and band -> C18.1
(x 1043-1052), the wedge x 900-916 with its stub up to y ~132, band A (y 180-190) into L3.8, C21.2's S neck (x 968-975),
the dead-end strip x 948-952 up to y ~150.

Unsure:
- **Possible neck-down near U2**: eastg19 from H3 to the bend (881.5, 318.5) and eastg20 from H2 to the bend (907,
  287.5) read 3.2-3.7 raw (mean ~3.55), ~4.1-4.3 beyond those bends: maybe a 0.1-mm neck-down like U3's on F.Cu; drawn
  thin all along as the brief says.
- eastg43 near the board edge (x 1066-1105, y ~25) reads only 1.9-3.4 raw, narrowing to the west; the bottom edge
  straight (the top edge looks ground / etched away): not constant: kept thin, the centreline from the full-width part
  (y 24.78).
- The USB pair's ends at L3 (~1009-1018, 206-226): short jogs inside the flare drawn as 45 / 0 deg steps (+-1 mil).
- VE011-C18.1 link (~1035-1052, 148-167), 7.28 raw: between thin and mid: mid.
- VCE021-R3.4 link (~934, 299), 7.37 raw (~7.0 across the slant): on the thin / mid edge: thin like its neighbours.
- eastg19's horizontal moved +0.04 (318.48 -> 318.52, within the 0.2 allowance): otherwise 4.97 from U2.J1's ball.

Self-check: `--work be --drc` no PROBLEM line, no off-45 note for this file, readback 0; DRC on these tracks only the
USB0_DM / DP pair at 4.42-4.54 mil (the original's measured raw 4.37 / 4.57); no shorts, no dangling ends. trackcheck: 17
joined, 0 extra, 0 loose; eastg41 open (VCE015 joins only through pour D), eastg42 open ([U6.1, VE005] and [C18.1,
C21.2, L3.8, VE011] join only through the pour), eastg63 not drawn (pour). Overlay checked along every trace.
