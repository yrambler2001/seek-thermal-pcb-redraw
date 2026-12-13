# Board B step 5: B.Cu BGA-west drafter bc (2026-12-01, wave 1)

Opus; ~213k tokens, 61 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/B.Cu/bga_west.yaml`, 20 entries TBC001-TBC020; crops `work\B\views\bc\chk_*.png`.

Per group (narrowest raw; design = raw + 0.2):
- Thin dogbones (w 4.33), one segment ball centre -> via centre: westg31 A7-VCW006 5.59, westg32 A6-VCW007 5.94, westg33
  B7-VCW011 5.80, westg34 B6-VCW012 5.80, westg35 C7-VCW014 6.37, westg36 C6-VCW015 (VDD) 6.39, westg37 D6-VCW016 5.81,
  westg38 D7-VCW019 5.91, westg39 E7-VCW018 6.55, westg40 E6-VCW020 5.74, westg42 K7-VCW028 6.02, westg44 + eastg13
  VCW023-F5 5.97.
- westg43 (GND): H6-VCW026 thin dogbone (6.36); VCW026-J6 wide short link w 9.84 (10.28, all flare); VCW026-K6 thin trace
  (raw 3.85-4.22 on the vertical, 4.12-4.64 on the diagonal): straight down x 700.8, then 45 deg into K6, corner at
  (700.8, 319.23) where the photo shows a small curve.
- westg24 C26.2-VCW030 wide link (10.00); eastg37 C24.2-VCE031 wide link (10.42); eastg38 C19.1-VCE034 thin link (6.73).
- westg04 + eastg36 (the GND pour piece): only its two short land-to-via links: VCW031-C24.1 wide (10.76), C19.2-VCE035
  thin (7.15).

Left for the zones step (all GND): VCW029's lobe into C26.1 (x 590-604, y 387-401; tapers 15.8 -> 11.3 into the pour);
C26.1's S / E spokes, C24.1's E spoke, C19.2's W spoke; the vertical strips x ~633 (y 380-410) and x ~744.6 (y 381-411)
(3.4-3.8 raw: pour filling the space between C26.1 / C24.1's relief gap and C26.2 / C24.2's clearance, not dead-end
traces); VCW031's S neck, the bottom-edge band, VCE032 merged into the band, VCE035's joins to the pour.

Unsure:
- C19.2-VCE035 (892.8, 407.5) reads 7.35 design, on the thin / mid boundary: thin (the same kind beside it, C19.1-VCE034,
  reads 6.93).
- C6-VCW015 (708, 123), a VDD dogbone, reads 6.39 raw like the thin ones (not the wide 8.2-9.7): thin.
- VCW026-J6 (709, 296): all flare, but its narrowest reads 10.3 raw: wide; a pointed dark wedge separates it from the K6
  trace.
- 18 entries drawn centre to centre sit 0.07-1.45 deg off 45 / 90 by the vias' measured positions: meant, stated in each
  note (draw.py lists them).

Checks: `draw.py B --work bc --drc` no PROBLEM line, readback 0; of 208 DRC violations none involves these B.Cu tracks
(F.Cu USB pair gaps, U3's finger gaps, inner tracks vs via pads, 3 dangling F.Cu stubs). trackcheck: 16 groups joined
(westg44 + eastg13 as one), 1 open (westg04 + eastg36, the pour), 0 extra joins, 0 loose. Every trace checked over the
photo with the overlay.
