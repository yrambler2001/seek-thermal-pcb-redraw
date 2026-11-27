# Board C step 5 batch 3: B.Cu mid east drafter be -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, wave 1. File `C/decisions/tracks/B.Cu/mid_east.yaml`,
27 entries (TBE001-TBE027) for the 22 owned groups: 19 drawn completely, 3 with pours or an area left for the zones
step. No PROBLEM line, no off-45 segment. Crops `work\C\views\be\` (`chk_*.png`).

**Drawn** (all thin `w 3` unless noted; raw widths away from flares)
- g02 XTAL1: B1 -> X1.1, with a short stub up into C20.2 at the junction (963.7, 54.1); 2.2-3.1.
- g05 XTAL2: C1 -> X1.3, with the X1.3 -> C21.1 jog; 2.3-3.5.
- g25 / g26 USB0_DM / DP: E2 / E1 -> L3.7 / L3.6; 2.6-3.4.
- g27 TCK: H2 -> J1.1 with the R3.1 branch; 2.4-3.4. g28 TDO: H3 -> J1.4; 2.3-3.2. g32 TMS, g33 TDI: 2.5-3.1.
- g35 VDD: one straight SW line U6.8 -> VE007 -> C18.2; narrowest 3.2-3.3.
- g37 CP_RST: U6.7 -> VE003; narrowest 3.9.
- g38 I2C0_SDA: U6.2 -> VE002 -> N and E to R10.1; 2.1-2.9.
- g41 / g42: L3.2 -> VE015, L3.3 -> VE017; 2.5-3.1.
- g43b USB0_ID: F1 -> x 884.8 -> y 281.5 -> VE021, with the L3.4 branch; 2.4-3.0.
- g56 / g57 / g58: the short links from the vias to R3.4 / R3.3 / R3.2; narrowest 4.3, 5.9, 3.9 (R3.3 thin per the
  brief).
- g59 RESET_N: VE030 -> J1.5; narrowest 3.0.
- g60 VBUS: VE031 -> J1.7, **wide `w 9`** (narrowest 9.46).
- g34, plain parts only: C21.2 -> VE011 (2.6-2.7), the VE011 - L3.8 link (5.3), the VE011 - C18.1 link (4.85-5.5;
  judged a thin track: dark on both sides).
- g43, plain part only: VCE021 -> L3.5 (2.4-3.0).

**Left for the zones step**
- g34 pour under and right of U6 (x ~985-1092, y ~100-183): U6.1, VE005, C18.1's top and right, the strip at
  x ~1059-1064, the blob at (1040-1092, 163-183).
- g43 pour (x ~877-975, y ~197-275): VCE016 joins by an E spoke, VCE021 by a W spoke; VCE014 sits in a bay.
- g61: an area with no plain trace: VE037's ring merges into a broad region holding J1.6 and J1.8 (x ~1040-1120,
  y ~395-440).

**Unsure**
- The USB0 pair is tight (the original's; drawn on the measured axes): SE diagonals (965-995, 190-220) drawn gap 4.32,
  photo 4.33-4.49 design; end horizontals x 995-1004 drawn 4.52, photo 4.59-4.84; long horizontals x 900-963 drawn
  4.78, photo 4.58-4.79. The diagonals drift +-0.19 off a straight line: the mean axis used.
- Three small shifts below noise to keep 5 mil: g02's trunk to y 54.14 (+0.08) clear of C20.1 (photo gap there
  3.96-4.5, tighter than drawn); g25 to y 170.95 (-0.09) clear of U2.E1; g28's vertical to x 849.78 (+0.08) clear of
  U2.J2.
- g60 drawn through VE031's centre, 0.49 off the photo axis (at the 0.5 limit).
- The g02 junction (963.7, 54.1): the C20.2 stub reads 4-5 raw, all flare.
- g37 and g58 run along the top of their via rings, then drop to the centre with a vertical stub.
- g26's last bend into L3.6 (1004-1010, 227-233) is rounded on the photo: drawn as one 45 piece.
- Several runs end as the original seems routed: the last 45 piece meets the land's centre line at its edge, then
  straight into the centre (L3.5, L3.6, L3.7, R10.1).

**Checks**
- `draw.py C --work be --drc`: readback 0; DRC 53 clearance, 12 of them the USB0 pair's gaps above, the rest the known
  ones (F.Cu USB and CAM_DATA, via P2_2 vs U5.6, via VIN vs C23.2), H5's edge; none of the 3 dangling tracks is B.Cu.
- `trackcheck.py C B.Cu --groups` (22): 19 joined, eastg34 / eastg43 open (pours), eastg61 not drawn (area);
  0 EXTRA JOIN, 0 loose (also on the whole layer).
- Every trace looked at over the photo with the overlay.

Agent usage: ~341k tokens, 165 tool calls, ~22 min.
