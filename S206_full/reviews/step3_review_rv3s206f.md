# Step 3 review, S206_full: reviewer rv3s206f (2026-12-02)

Brief: the orchestrator's `S_rv3_common.md` + `S_rv3s206f.md` (scratchpad); drafter p3s206f (`--work p3s206f`). Report
as given by the agent (saved by the orchestrator). Crops `work\S206_full\views\rv3s206f\` (`f*.png`: the bare photo
left, the drawing with crosses right). Everything measured with `measure.py` (rect / cut / edges).

Three placement errors (wrong), one doubtful, several sub-mil remarks; every other part checks out.

## Findings

| # | Severity | Place (layer) | Measured | Drawn | Suggestion | Crop |
|---|---|---|---|---|---|---|
| 1 | **wrong** | the cap column's right-hand lands C5.2 / C17.2 / C16.2 / C4.2 / C15.2 / C3.2, x 141-166, y 297-494 (B.Cu) | each right land at x 146.0 -> 164.3, centre ~155.15 (its two free edges, read 6 mil from centre toward the neck: B.Cu 145.1-146.6 / 163.3-166.6; B.Mask 145.7-146.3 / 164.0-165.7); the left lands right (106.6-107.4 -> 124.9-125.5); pitch 39.1 (~1.0 mm); the right mask openings centred ~154 (x 141-167); the bodies on B.Mask@Parts centred ~137; B gives the same six caps a 1.0 mm-pitch footprint (`SMD0402_P1.0mm`); the extra copper at x 141.5-146 (half-land toward the trace strip at x 133) and 164-170 is the pour, not the land | `SMD0402_P34.6`: right lands x 141.4-159.8, centre 150.4-150.95; their neck-side corner covers bare laminate (a dark notch, dark inside the mask opening too); copper 159.8-164.3 uncovered | move the six right lands +4.4: the shared `SMD0402_19x19_P1.0mm` fits within 0.2-0.6, footprint centre x ~135.6 (C17 ~135.45; the others 135.6-135.7) | `f1_caps_c5_c17.png`, `f6_caps_column.png` (crosses at 155.15), `c5_mask_z.png`, `c15_mask_z.png` |
| 2 | **wrong** | R29 (100r array), outer ends x ~353 / ~417 (B.Cu) | straight outer ends at 356.0-356.3 and 413.2-413.8 (cuts 1.9 inside the long edges of R29.1 / .4 / .5 / .8; identical at +-4.5); inner ends right (374.3-374.9 / 395.4-395.9); land ~18.3-18.7 long; the copper beyond is the trace taper (teardrop); = R2's land (R2's outer span 57.15 vs R29's ~57.5); widths fine (13.1-13.2 end lands, 8.3-8.6 inner) | `RARRAY4_0804_END_L21.1`: outer ends 353.1 / 416.8, 2.5-3.6 past the copper | `RARRAY4_0804_END_L17.9` (as R2) at the same centre ~(384.9, 280.0) | `f2_r29.png`, `r29_bcu.png` |
| 3 | **wrong** (minor, unfitted) | J10 lands 1-12, inner ends x ~533 (B.Cu) | outer ends right (492.0); the long edges stop at x 529.5-530.9 (7 trace-ended lands, cuts at +-2.5 / +-3.5 from the centre line); beyond, the copper tapers into the trace; land ~38.5-39 long; width 10.8 right | 41.4 long, inner end 533.45 (covers the taper corners) | land ~38.7 long, 492.05 -> ~530.7 (centre offset -30.85 instead of -29.5); tabs J10.13 / .14 ok (each edge ~0.4 inside: noise) | `f3_j10_inner.png`, `j10_right.png`, `j10_right2.png` |
| 4 | doubtful | J10 paste (B.Paste on all 14 lands, `dnp: true`) | really unfitted (no body on B.Mask@Parts or IMG_9518), but all 12 contacts and both tabs carry reflowed solder: the original stencil printed paste there | paste on | the common rule says no paste on unfitted footprints; the photo shows solder: the orchestrator's call | `f4_j10_solder.png` |
| 5 | ok (remark) | C7 (601.35, 39.7) (B.Cu) | gap 21.6-22.4 (mean 21.9, five cuts), centred 601.5; C7.1 17.3-18.4 wide (mean 17.9), centred 581.6; each inner edge 0.6-0.9 inside the drawn edge; top edges 29.3-29.6 vs 30.2; the type fits C14 (gap 20.5, width 19.0-19.4); R30.2 also reads small (17.7 x 17.9, ~0.6 per edge) | `SMD0402_19x19`, gap 20.37 | real but sub-mil, zoom-only: accept, or C7 its own ~17.9-wide land | `f5_c7_gap.png`, `c7_bcu.png` |
| 6 | ok (remark) | R2 (10r) (51.7, 397.9) | lengths 18.0-18.9 (rect), 17.3-18.6 (edge cuts), mean ~18.4 (~+0.2 per edge); outer ends right (23.0-23.3 vs 23.15; 80.3-80.8 vs 80.3) | L17.9 | noise; keep | `r2_bcu.png` |
| 7 | ok (remark) | P3 odd row (right, x 685.6) | 12 free lands 7.4-8.0 wide (mean 7.7), 36.2-37.6 long (mean 36.9), centre x ~685.5; the even row 7.0-7.3 wide | shared 7.25 x 37.55 | within ~0.5; not visible at 1x | `p3_bcu.png` |

## Specific spots
1. **U3's 18 bond lands (F.Cu): ok.** 18 fingers, each with a bond wire; land 1 to 18 spans 153.54 (pitch 9.03 vs
   9.025); finger ends 281.3 / 293.55 vs 281.08 / 293.92 (~0.3 per end); width 3.7-4.1 vs 3.84; every land centred
   within 0.3. Land 1 at the bottom (rot 180) fits: the die is turned 180 deg relative to B; its asymmetric logic block
   sits next to land 18 on both boards (`B_u3_die.png` / `S_u3_die.png`). Fingers with no trace on the outer end: 3, 5,
   6, 17, 18 (B's: 4, 5, 6, 18, plus 13 / 15 joined to the die copper); numbering from the top would mismatch almost
   everywhere. For step 4: fingers 3 / 4 / 17 differ from B (B's pin 3 only to a test point, pin 4 free, pin 17 the
   bias). Crops `u3_top.png`, `u3_bot.png`.
2. **U1 (LP5907, X2SON4): ok, high confidence.** U1.1 joins C7.1 and a via; U1.2 C7.2 and two vias; U1.3 only a via;
   U1.4 a U-shaped trace to C14.2 and its via; the thermal diamond (21.55 vs 21.9) and C14.1 on the GND pour. The user's
   numbers (IMG_9523): via 8 on U1.1 (OUT); via 1 on U1.2 (GND); via 9 on U1.3 = P3.12's number = FPA_EN (EN); via 13 on
   U1.4 = P3.22's = VIN (IN). So C7 is the output cap, C14 the input cap = the datasheet's bottom view (1 OUT top-left,
   2 GND, 3 EN, 4 IN). A small extra mark at the U1.1 corner (moderate). Lands within 0.15. For step 4: U1.2 (GND)
   reaches ground only through its vias, not on B.Cu. Crops `u1_bcu_wide.png`, `u1_mask.png`, `u1_body.png`.
3. **Cap values 2u2 / 1n / 1n / 2u2 / 1n / 2u2 from the top: ok.** Labels alternate above and below the row on IMG_9518
   (`img9518_caps.png`); body colours agree (grey C5 / C4 / C3 = 2u2 as C7; beige C17 / C16 / C15 = 1n,
   `caps_parts.png`); the copper pairs C5-C17, C16-C4, C15-C3, each 2u2 + 1n = B's designators, values and pairs.
   Placement: finding 1.
4. R2 noise (6); C7 sub-mil (5); R29's land length wrong (2).
5. J10 unfitted, solder only (4); land length (3); pin order a convention.
6. **P3: ok.** Odd row right, pin 1 at the top; even row left, P3.2 at the top; pitch 15.748, rows 94.49 apart. The odd
   row is bare (no trace, via or via-in-pad: the data bus unused here). P3.2 and P3.24 join the GND pour and vias
   numbered 1; all four MP tabs join the pour through necks at their ends (`p3_mp_top.png`, `p3_mp_bot.png`). The
   plug-column numbering fits: P3.12 -> via 9 = U1 EN (FPA_EN, 12); P3.18 / P3.20 -> vias 10 / 11 = TH2 / TH1 (FLAG- /
   FLAG+, 18 / 20); P3.22 -> via 13 = U1 IN (VIN, 22); P3.14 -> via 14 (MISO) (`p3_traces.png`, `img9523_small.png`).
7. **Nothing uncovered.** The sensor side: only the fingers, holes and the bare gold die / shutter area (no die land,
   as on B). The component side: every land drawn; the remaining rings are vias (step 4). No fiducials or test lands.

## Checked and right
Placement: U1 lands (four corner lands within 0.15 at their free ends), P3 lands and tabs, J10 outer ends and tabs, the
cap column's left lands, R2, R29's inner ends, widths and rows, R30 (x within 0.1), C14, C7.1's centre. Paste: none on
the U3 fingers or through-holes; every soldered land has paste; J10 finding 4. Names: none printed on either face: all
by role, provisional. Values: 10r R2, 100r R29, 22k R30, 2u2 C7 and C14 (labelled on IMG_9518), U1 = LP5907 ("CI").

## The orchestrator's routing (2026-12-02)
- 1: the six caps to the shared `SMD0402_19x19_P1.0mm`, centres re-measured (x ~135.6); the shared
  `SMD0402_P34.6` (fp3a's, used only here) deleted.
- 2: R29 to `RARRAY4_0804_END_L17.9` at the same centre; S206_half's R3 (the same L21.1 type) checked by its reviewer;
  the shared `END_L21.1` deleted if no board keeps it.
- 3: the shared `FPC12_P0.5_TABS` (used only here): contacts ~38.7 long, outer ends kept.
- 4: keep the paste (the photo shows solder; as C's unfitted C18; G5 decides the fab sets' paste for DNP parts).
- 5, 6, 7: accepted (sub-mil, zoom-only).
- Names (no silk on this board): the cross-board naming rule (the sister S304_full's printed names first).
