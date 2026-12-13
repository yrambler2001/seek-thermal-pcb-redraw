# Board D step 5, F.Cu bga_w: drafter fbw's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/F.Cu/bga_w.yaml`, 37 entries TFW001-TFW037. All 26 owned groups drawn and joined
(trackcheck), 0 extra joins, 0 loose; no PROBLEM line.

## Drawn (raw widths; F.Cu offset 0)

- **g08 (XTAL2) thin:** C1 -> X1.1: SW with a jog, y 445.95 west, chamfer, x 99.6 north, chamfer, y 404.5 west,
  chamfer, x 59.25 north, NE into X1.1 (2.9-4.3); second entry the X1.1-C21.1 neck (3.0-3.9).
- **g09 (XTAL1) thin:** B1 through 0 / 45-deg steps, y 435.55, NW, y 422 into C20.2 (2.8-3.8); second entry the
  X1.3-C20.2 neck (3.0-3.8).
- **g33 (I2C0_SCL) thin:** VU025 -> D6 (2.9-3.6), joins VU025 by a 0.7-mil stub (the vertical runs 0.7 off its centre).
- **g34 (J3_8) thin:** VU006 via x 292.55 (measured; the reading's 293.5 was by eye) to D9 (2.7-3.9).
- **g35 (SPIFI_MOSI) thin:** D7 SW to x 262.1, into VU049 (3.0-3.7).
- **Thin dogbones** (narrowest neck): g40 A10 3.54, g41 B10 3.52, g48 A8 3.59, g49 B8 3.14, g53 A7 3.58, g54 B7 3.22,
  g55 C7 4.04, g58 A6 3.22, g68 C4 4.75; g56 B6-VU041 6.02 (between thin and mid) thin, as its neighbours and the survey.
- **g43 (P2_5) thin:** short trace VU005 down x 270.35 into D10 (2.9-3.2).
- **Wide 9.4 dogbones / links:** g37 C9 and C8 to VU024 (9.0-9.6), g38 D4-VU067 (9.5) and the D5-D4 link (9.1-10.2),
  g57 C6-VU042 (9.1), g73 C2-VL011 (8.9), g74 B2-VL010 (8.8).
- **g42 (VDD) wide:** a 9.0-9.9 band VU004 -> C10.
- **g79-g82 (VDD islands):** each holds only land, via ring and a solid link (narrowest 10.9-11.5): links drawn wide,
  as on board A; no island zone needed.
- **g01 (GND) tracks:** A3-VL003 and B3-VL003 dogbones wide (9.2 / 9.0); wide solid links C8.1 / C6.1 / C26.1 / C27.1
  west to VU010 / VU019 / VU030 / VU039 (10.7-11.8; the lands' thermal spokes read 5.8-6.5); one extra of the same kind,
  C20.1-VL018 (10.7-12.4), not on the brief's list.
- Every dogbone / land-to-via link is one centre-to-centre segment (measured neck axis on that line within 0.4): the
  2-6 deg off-45 angles (A10, B10, B6, A3, B8, A6) are intended.

## Left for zones (g01)

- The pour west of U2 with VU057, VU058, VL009, VL015; the broad west joins of A1 / A2 / A4 / A5 (17-20, open into the
  pour); A3's west neck (6.1-6.8, flared both ends, like the cap spokes: a thermal spoke).
- North / east spokes of C8.1, C6.1, C26.1, C27.1; C20.1's south spoke (6.1-6.8); C21.2's spokes W 5.8-6.2, N 6.2-6.5,
  E 9.0-9.8.
- Thin GND slivers 2.6-3.8 wide: a vertical strip x ~81.6 y ~105-255; horizontal slivers between the VDD islands at
  y ~142 / 179 / 217; a finger x ~99.4 from y 270 to a dead end at y 309 carrying C21.2's west spoke. Gaps = the pour's
  clearance (7.4-8.3) and thermal gap (8.1-9.6): pour fill, not tracks; narrower than a 3-mil min fill width, so the
  zones step must keep them deliberately.

## Unsure

- g08 jog at (220, 431-434): a 2.2-mil step; the parallel g07 trace runs straight there (not a seam): drawn as a jog.
- g09 between B1 and x 175: looks like one ~26-deg line, measures as steps with short horizontals at (199.7-204.9,
  414.5) and (188.1-192.6, 421.6).
- g42's end at C10: by the "nearest point" rule the 9.4 track's round end reaches ~2 past the photo copper near (253.5,
  113.9); a corner at (246.14, 113.14) + a vertical stub into C10's centre would fit better (orchestrator's call).
- g33's end at (272.0, 241.65): 7.97 from D6's centre; its round end reaches ~1.2 past the photo land.
- g43's bend into VU005 on the via's 45-deg line at y 105.15; the flare readings suggest ~1.9 lower.
- g34 starts at the nearest axis point (302.55, 98.35) (axis 1.6 from VU006's centre).

## Checks

- draw.py: no PROBLEM line; off-45 notes only the intended dogbones / links and the two X1 necks (0.09 / 0.19 deg).
- trackcheck: 26 joined, 0 open, 0 extra, 0 loose; area box: only g01 open.
- DRC clearance (drawn / photo): D7-g33 4.15 / 4.55 / 4.88 vs 3.05 / 4.20 / 4.56; D8-g33 4.66 / 3.99 vs 4.79-5.14 /
  4.06; D10-g34 4.76 vs 3.74-4.40; g30-g34 4.28 vs 4.20-5.24; g36-g33 4.47 vs 4.87-5.33; g07-g08 4.60 vs 4.49-4.81;
  X1.2-g08 x 59.25 4.93 vs 4.30-5.03; X1.2 corner-g08 chamfer 3.94 vs 6.69 (the photo land corner is rounded, the
  footprint's sharp: step 8a); VL019-g08 4.27 / 4.89 vs 4.91 / 4.89; VL019-g09 4.41 vs 5.21 (VL019's ring reads r 7.26
  on that side vs the drawn 7.91; track axes within 0.2 of the photo edges). No trace moved for clearance.
