# Board B step 4a: research r4p, part identification and datasheets (2026-11-30)

Opus; ~283k tokens, 94 tool calls. The agent's final report, saved by the orchestrator. Downloads allowed by the user
("download without asking"); pin tables `work\B\views\r4p\pins.yaml`; crops `work\B\views\r4p\`. Changed only new
folders under `datasheets\` and `datasheets\INDEX.md`. **No pin-numbering mismatch.**

## Answers

- **U5 = Spansion / Cypress / Infineon S25FL032P in USON-8 5 x 6 mm** (ordering code S25FL032P0XNFI01x; the last digit
  is only the packing), ~95 % sure. The marking "FL032PIF" does not identify the package ("FL032P" + temperature grade
  I + "F" on every package); the drawn lands do: rows 5.48 mm apart at 1.27 mm, lands 0.79 x 0.39 mm; the USON 5 x 6
  terminals sit 5.40 mm apart, 0.40 mm wide, inside the lands. WSON 6 x 8 (rows ~7.5 mm) and the 208-mil SO-8 (~7-7.9
  mm) do not fit.
- **Q1 = SOT-523 class** (Diodes MMBT3906T and onsemi / Fairchild MMBT3906T checked): 1 = base, 2 = emitter, 3 =
  collector.
- **R2 / R3 = the 1.4 x 0.6 mm class (inch "0502", four 0201-size resistors) at 0.4 mm pitch**; example Panasonic
  EXB-18V (EXB-18V100JX = 4 x 10 Ohm, EXB-18V103JX = 4 x 10k); pins pair 1-8, 2-7, 3-6, 4-5 across.
- Corrections to earlier records: MPZ1608Y101BTA00 (L1 / L4) is **TDK**, not Murata; the INDEX's board-C array example
  Bourns CAY10 is 2.0 x 1.0 mm at 0.5 mm pitch and matches neither B's arrays nor C's (C's R2 / R3 are the same 0.4 mm
  class as B's).

## 1. Inventory (B part vs C's same designator or role)

| B | B part / value | C counterpart | Status | Datasheet |
|---|---|---|---|---|
| U1 | LP5907SNX-2.8/NOPB, bottom (438, 255) | U1, same part (C: top, ~(1204, 350)) | same part, other place | on hand |
| U2 | LPC4330FET100,551 | U2 | same | on hand |
| U3 | 18-finger bare-die sensor | 23-land sensor | different part | not searched (brief) |
| U4 | TPS62590DRV | U4 | same | on hand |
| U5 | S25FL032P, USON 5 x 6 | W25Q32JVZPIQ (WSON 6 x 5) | same function, different part | downloaded |
| U6 | MFI337S3959 | U6 | same | on hand (the user's images) |
| X1 | XRCGB24M000F0L00R0 | X1 | same | on hand |
| Q1 | MMBT3906, SOT-523 class | none | new | downloaded |
| L3 | ECMF02-4CMX8 | L3 | same | on hand |
| J2 | 59453-051110ECHLF | J2 | same | on hand |
| R2 | 4 x 10R array (EXB-18V class) | R2, 4 x 0R, same land class | same package, different value | downloaded |
| R3 | 4 x 10k array | R3 | same | downloaded (only CAY10 was on hand) |
| L1, L4 | TDK MPZ1608Y101BTA00 | L1, L4 | same | downloaded |
| L6 | Samsung CIM05U601NC | L6 | same | downloaded |
| L7 | Samsung CIM05U601NC | TDK MMZ1005S601CT000 | same function (600 Ohm 0402 bead), other maker | downloaded (CIM05) |
| L8, L27 | MLZ2012M2R2HT000, MLF1005G2R2JT000 | same | same (C's L27 on the top) | on hand |
| J1 | 2 x 5 bare ovals | J1 | same function, smaller lands | no part |
| J6, J3-J5, J7-J9 | 5 soldered lands; bare / soldered oval contacts | none | new | no part number |
| TH1, TH2; TP1-4, TP7-9 | shutter-coil terminals; test lands | same roles (C also TP5) | same | no part |
| C1, C3-C6, C8-C26 (C18 incl.), R8-R11, R19, R22, R24-R26 | values as C | same designators | same (C18 fitted on B; N/A on C) | not needed |
| C7 | 2u2 | 22u | different value | not needed |
| C27 | 100n, bottom (516, 168) | C27, 100n, top (867, 58) | same value, role unconfirmed | not needed |
| C28 1u, R27 237k (top), R28 22k | | none | new | not needed |
| -- | absent on B | C2, R1, R4, R5, L2 / L5 (BK20104 bead arrays), TP5 | missing on B | |

## 2. Download log (curl `-A "Mozilla/5.0"`; each file checked as a real PDF; rows with SHA-256 in the INDEX)

| Part | Source | Saved as | Bytes |
|---|---|---|---|
| S25FL032P | Infineon, `https://www.infineon.com/assets/row/public/documents/10/49/infineon-s25fl032p-32-mbit-3.0-v-flash-memory-datasheet-en.pdf?redirId=DS532` (Rev. *L) | `S25FL032P\S25FL032P_datasheet.pdf` | 2444656 |
| MMBT3906T | Diodes, `https://www.diodes.com/assets/Datasheets/ds30271.pdf` | `MMBT3906T\ds30271.pdf` | 432579 |
| MMBT3906T | onsemi / Fairchild, `https://www.onsemi.com/download/data-sheet/pdf/mmbt3906t-d.pdf` (names by position only) | `MMBT3906T-onsemi\mmbt3906t-d.pdf` | 216908 |
| MPZ1608Y101BTA00 | LCSC copy of TDK's catalog (`datasheet.lcsc.com`, C501996) | `MPZ1608\MPZ1608Y101BTA00_LCSC_C501996.pdf` | 252210 |
| CIM05U601NC | Digi-Key copy, `https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/2350/CIB_CIM05_ds.pdf` | `CIM05U601NC\CIB_CIM05_ds.pdf` | 793771 |
| EXB-18V arrays | LCSC copy of Panasonic's catalog (`datasheet.lcsc.com`, C178752) | `EXB18V\EXB18V101JX_LCSC_C178752.pdf` | 89977 |

Skipped (nothing signed in or accepted anywhere): TDK's own site 403 "Access Denied" (the URL that worked on
2026-11-22 now fails too); Samsung's product page 404; Panasonic's own PDF (`AOC0000C14.pdf`) sent no bytes within
120 s and again 30 s (stopped). The two LCSC links first returned an HTML wrapper (deleted; the real PDF links inside
fetched).

## 3. Pin tables (`work\B\views\r4p\pins.yaml`)

Pad -> pin name and board position for U1, U2, U4, U5, U6, X1, L3, Q1, R2, R3, J2, J1, J6 and the beads. Every
footprint matches its datasheet (pin 1 and counting direction: top parts as the datasheet's top view, bottom parts as
its mirror).
- U5: 1 CS#, 2 SO/IO1, 3 W#/ACC/IO2, 4 GND, 5 SI/IO0, 6 SCK, 7 HOLD#/IO3, 8 VCC = C's W25Q32JV pinout; the package's
  exposed pad has no land on B (the datasheet allows it unconnected).
- X1: from the board top a bottom part shows Murata's electrode-side view; turned 90 deg, Murata's crystal diagonal is
  X1.1 (top right) / X1.3 (bottom left) = the two lands the wiring takes to U2.B1 / C1.
- U2: handedness right, A1 top right (fixed by the crystal wiring).
- Soft points (conventions, not errors): Q1's 1-2-3 from the SOT-523 standard (both datasheets name pins by position
  only; with the collector the right-hand land, the base can only be the bottom-left land); L3 (ST names pins without
  numbers; C's numbering, confirmed on C by its nets); J1 / J6 (no part; numbering by convention; J1's numbering by net
  is open).

## 4. Differences for the netlist sense check

1. U5: expect C's SPIFI wiring (U2 A7, B7, B8, C7, D7, E7); VCC must be on +2V8 (2.7-3.6 V part; the 2.28 V VDD would
   be out of spec).
2. Q1, a diode-connected PNP: the base land on a band joined to the collector, which sits in a large pour with relief
   spokes; R28 (22k) and C28 (1u) just above Q1, joined to each other. Likely a Vbe temperature sensor beside the image
   sensor (base / collector on GND, emitter fed through R28 from a rail, filtered by C28, to a U2 analogue input);
   otherwise a voltage drop or clamp. Read: the pour's net, the emitter's destination, R28's other end. Crops
   `work\B\views\r4p\q1_bcu.png`, `q1_up_bcu.png`, `q1_e_bcu.png`.
3. R2 (4 x 10 Ohm, C 0 Ohm): if it feeds the sensor's supply pins as on C, 10 Ohm with the 2u2 / 1n pairs (C3-C5,
   C15-C17) form RC filters (~7 kHz); check each line's ends and the spare line. Could instead be series resistors on
   clock / data lines (B's sensor differs; B has no L2 / L5 bead arrays).
4. C7 (2u2, C 22u): on +2V8 at U1's output as on C, B's value is within the LP5907's recommended range.
5. L7: CIM05 instead of TDK MMZ1005, same function; on C one end of L7 is on GND.
6. To name from the wiring: R27 (237k, the value of R24, top ~(476, 431)), C27's role, J6, J3-J9. C's R4 / R5 (100 Ohm
   series on the sensor clocks), R1, C2, TP5 are not on B. U1 / C14 / L27 moved to the bottom; expect the same circuit
   (EN tied to IN, L27 feeding it).
