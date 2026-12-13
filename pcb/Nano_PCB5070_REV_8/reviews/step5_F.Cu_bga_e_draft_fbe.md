# Board D step 5, F.Cu bga_e: drafter fbe's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/F.Cu/bga_e.yaml`, 42 entries TFE001-TFE042. All 31 owned groups joined (trackcheck), 0 extra
joins, 0 loose; no PROBLEM lines; every DRC clearance hit on these tracks matches a tight photo gap.

## Drawn (raw widths; F.Cu offset 0)

- **Traces, thin 3.5** (2.9-3.9): g25 K10 -> J9; J9 -> x 449.9 -> y 198.4 -> H8; H8's west stub y 186.2 -> diagonal ->
  y 199.8 -> x 325.1 -> VU043. g26 J7-K7 link y 215.3; J7 -> x 418.25 -> VU062. g27 VU054 -> y 262.75 -> x 483.3 round
  K5 -> K4. g28 H3 -> y 326.7 -> VU070. g29 K8 -> VU036 exactly 45 deg, ~1.1-1.3 beside both centres (ends inside land
  and ring). g36 E7 -> x 294.1 -> VU050.
- **g39 (VDD), own widths:** E5-E4 reads 5.0-5.7, E4-F4 4.7-5.6, parallel edges along the run: measured means 5.4 and
  5.1. E4 -> VU068 very short link 9.3 -> wide 9.4.
- **Dogbones / links, one segment ball centre -> via centre:** wide 9.4 (narrowest neck): F9-VU015 8.9, F8-VU026 9.0,
  G8-VU027 8.8, F6-VU052 9.3, J3-VL005 9.6; rings overlapping / touching the ball: H9-VU018 12.7, H7-VU045 11.4,
  G5-VU061 13.0, G3-VU071 11.4, K5-VU063 10.1; F10-VU007 wide (8.8-9.7) at exactly 45 beside both centres. Thin 3.5:
  J5-VU054, VU062-J4, J8-VU028 (5.1), G7, E6, H6 (45 deg, beside the centres), F5-VU060 (5.4, all flare), E3, F3, K3,
  J2, J1, K2, K1. Most dogbones 0.1-15 deg off 45 (the via centres are not on 45-deg lines from the balls); each note
  gives the angle and the neck's offset from the centre line.
- **g01 (GND):** J6-VU046 wide (9.1-9.6); K6-VU046 mid 7.4 (7.2-7.6).
- **VL012 stub (GND):** thin trunk x 388.0 from VL012 up to y 299, plus a thin branch y 357.4 east to x 414.5 (not in
  the reading); both dead ends as on the photo.

## Not drawn (zones step)

- K6's neck east into the pour at (476-481, 247): 6.2-6.7 wide, ~6 long, like C22.2's thermal spokes (5.4-7.0): a
  thermal spoke.
- Four GND diamonds on the VL012 stub at (388, 294.5), (388, 326.0), (388, 357.5), (419.5, 357.5): each midway between
  four balls, 16.5-17.4 wide, curved edges ~7.6 off the balls: pour remnants where the stub joins them, not track
  widenings.
- g01's 3-mil line y 243.5 x 510-526: outside the area (fne's).

## Unsure

- H10 -> VU008 at (416.5, 105-108): the top piece is ~3 long before the ring's flare; drawn vertical (left edge reads
  vertical), may slant toward the via centre.
- The two VDD links (5.4 / 5.1) may be one design width ~5.3 (orchestrator's call).
- At (414-420, 110-117) the photo gap between the H10 trace and TFN003 (fne) is 4.8-5.5, drawn 4.4: TFN003's diagonal
  sits ~0.6 west of the photo.
- Short runs kept on the measured line, ending inside the land / ring: J7-K7 0.5 off, E4-F4 0.68, VU062 0.35.

## Checks

- DRC: 12 clearance hits on these tracks, 3.96-4.92 drawn; photo: x 418.25 trace vs H5 / H6 drawn 4.48, photo 4.33 /
  4.64; H8 diagonal vs G8 4.26 / 4.14; J9 trace vs J8 3.96-4.63 / 3.58-4.42; E7 trace vs E6 4.89 / 4.66; H3 trace vs J3
  / K3 4.92 / 5.14 / 4.69; H10 trace vs TFN003 4.40 / 4.8-5.5. Other items expected (unconnected until B.Cu / zones;
  the VL012 stub's two dead ends dangling).
- trackcheck: 31 groups joined; area: no extra joins, nothing loose; g01 open (pour).
