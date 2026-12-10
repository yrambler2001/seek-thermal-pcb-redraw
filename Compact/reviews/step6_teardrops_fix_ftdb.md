# Board B step 6: teardrop / short-link fixer ftdb (2026-12-01)

Opus; ~278k tokens, 70 tool calls. The fixer's final report, saved by the orchestrator. Build `--work ftdb`: no PROBLEM
line, readback 0. Crops `work\B\views\ftdb\` (th2_photo / th2_rtd / th2_fin / th2_in3_fin, r9_th1_fin, c11_vcw013_fin,
c28_vw007_fin, c19_fin, vw033_r1_fin, r3_fin (the 7.48 trial), r3_kept_fin, e1_rtd / e1_b1 / h3_rtd / h3_b1 (W5)).

**W1 TH2 on B.Cu (done):** TBB011 re-routed `[[495.5, 381.305], R8.2]` -> `[[499.0, 373.305], [507.0, 381.305], R8.2]`;
TH2's class unchanged (`two_segments: false` already: the B.Cu teardrop now ends at the bend; N flank along the pad rim
into the photo's fillet, S flank to the wedge tip (500.8, 380.3)); a note on its footprint. B.Cu box (465-530, 355-400)
EXTRA 114 -> 0, MISSING 0 -> 0; In3 box (470-540, 300-370) unchanged (MISSING 10.6 / EXTRA 10.0): rms 0.77 stands.

**W3 + W6 link widths** (cut every 0.5 mil land edge to land edge, drawn = track + teardrops vs photo, median of 3 cuts,
design = raw + 0.2 B.Cu / - 0.2 F.Cu; one private build per candidate width):

| link (entry) | rms 4.33 / 6.5 / 6.69 / 7.48 | chosen | drawn waist | blob at the link |
|---|---|---|---|---|
| VW033-R1.1 (TFW020, **F.Cu**) | 1.82 / 0.53 / 0.50 / 0.71 | **6.69** | 4.50 -> 6.79 | MISSING 8.6 + 5.4 -> 0 |
| C11.2-VCW013 (TBB005) | 1.62 / 0.34 / 0.29 / 0.49 | **6.69** | 4.99 -> 7.06 | MISSING 6.8 -> 0 |
| C28.1-VW007 (TBA029) | 2.23 / 0.77 / 0.692 / 0.690 | **6.69** (tie; smaller mean offset -0.18 vs +0.40) | 4.33 -> 6.69 | MISSING 12.5 -> 0 |
| C19.2-VCE035 (TBC020) | 1.39 / 0.514 / 0.520 / 0.76 | **6.5** (tie; matches its twin C19.1) | 5.37 -> 7.09 | none |
| C19.1-VCE034 (TBC019) | 1.46 / 1.10 / 1.13 / 1.37 | **6.5** | 5.22 -> 7.01 | none |
| R9.1-TH1.1 (TBB001) | 4.13 / 2.45 / 2.33 / 1.90 | **7.48** | 4.33 -> 7.48 | MISSING 40.8 -> 21.5 (TH1's one-sided E flare: the W4 kind; a TH1.1 teardrop 8 x 18 gave MISSING 9-12 but EXTRA 17-20 on the W flank: not kept) |
| R3.4-VCE021 (TBE014) | 4.08 / 2.17 / 1.75 / 1.20 | kept 4.33 (first pass) | | |
| R3.2-VCE026 (TBE012) | 2.97 / 1.03 / 0.86 / 0.51 | kept 4.33 (first pass) | | |

VW033-R1.1 is on F.Cu (TFW020 in `tracks/F.Cu/west.yaml`), not B.Cu as the brief said: only its `w` and note changed.
The R3 links: 7.48 fits best, but the drafted axes sit ~1 toward VCE023 against the photo's centres: widening alone
closes the gap to VCE023's ring 6.75 -> 5.14 (photo 6.80) on R3.4 and 7.82 -> 6.22 (photo 8.06) on R3.2 and adds EXTRA
17.8 + 19.6 mil^2 on that side (6.5 / 6.69 leave ~5.6); at 7.48 the R3 lands lose their teardrops (track wider than the
land allows). Orchestrator: move the axes onto the photo's centres and apply 7.48 (second pass, below). The six widened
links' nearest other-net copper is 10-23 away; DRC no new clearance item.

**W5 U2.E1 / U2.H3 (not applied: KiCad limit):** per-pad classes 12 x 15.5 (two segments): MISSING stays 37.9 / 38.6.
KiCad's two-segment teardrop runs its inner flank to the track edge at the bend and then along the leg, so it never fills
the inner corner (H3); E1 gets no teardrop at all (its escape is 4.42 from USB0_DM, inside the build's 5-mil clearance:
KiCad drops it). Only a comment at the end of `tdb.yaml`.

**Checks** (vs the frozen `rtd`): the 111 clearance items identical, 7 dangling tracks; other counts differ only by the
other drafters' zones (+ an isolated_copper warning on ZP401); 468 teardrop pieces (TH2's B.Cu piece reshaped);
trackcheck B.Cu 96 joined, no EXTRA JOIN, 0 loose; F.Cu no EXTRA JOIN, the same 2 loose.

## Pass 2 (the orchestrator's request: the R3 links on the photo's axis, then 7.48) -- ~54k more tokens

Both passed at `w 7.48` (6.69 / 6.5 not needed); only TBE012 / TBE014 changed (notes `FIXER ftdb (step 6, pass 2)`).
- **TBE014 (R3.4-VCE021)** `[VCE021, [934.19, 299.088], R3.4]` 4.33 -> `[[926.88, 294.49], [942.3, 299.088], R3.4]` 7.48:
  the photo's free S edge falls 1.2 over x 937-941, neither 0 nor 45 fits: the photo's own angle 16.6 deg (fitted from
  vertical and across cuts; in the note); the via end in VCE021's ring 2.18 from its centre; the run stops where its axis
  meets R3.4's centre line 0.5 inside the land, a stub inside to the centre.
- **TBE012 (R3.2-VCE026)** `[VCE026, [935.82, 330.584], R3.2]` 4.33 -> `[[929.33, 339.72], [937.5, 331.55], [947.105,
  331.55]]` 7.48: the photo's top edge flat at x 938-940: horizontal y 331.55 (0.97 lower, away from VCE023), 45 deg into
  VCE026's ring at x 937.5 (where the top edge starts to fall), end 1.87 from the via's centre.

| | gap to VCE023's ring photo / drawn | smallest gap round VCE023 photo / drawn | link rms |
|---|---|---|---|
| R3.4 | 6.80 / 6.91 | 6.48 / 6.45 | 0.42 (4.08 before) |
| R3.2 | 8.06 / 7.93 | 8.21 / 7.87 | 0.63 (2.96 before) |

Rays every 10 deg round VCE023: three single rays beyond 0.5 (-0.65 at -80 deg, -0.76 / -0.54 at 50 / 60 deg where the gap
is 8-10). zonecheck box (915-955, 285-345) MISSING 32 -> 0, EXTRA 0 (`--tol 0.5`: one 7.9 mil^2 sliver under R3.2's SW
corner). R3.4 / R3.2 lose their land teardrops (a 7.48 track is wider than KiCad allows on a 7.93 land): no cost, the
photo has no flare there (7.2-8.0 within 1 of the land vs 7.5 drawn; MISSING at both land ends ~10 -> 0 at `--tol 0.5`).
Checks: no PROBLEM line, readback 0, 467 teardrop pieces; the 111 clearance items identical to the frozen build;
trackcheck B.Cu 96 joined, no EXTRA JOIN, 0 loose. Crop `r3_pass2.png`.

## Pass 3 (the re-review rrtd's three widths; DRAFTING's narrowest-reading rule)

- **TBB005 C11.2-VCW013** w 6.69 -> 7.48, path `[C11.2, VCW013]` -> `[C11.2, [535.845, 131.55], [557.65, 131.55], VCW013]`
  (photo centres y 131.50-131.63 at x 545-549; 45-deg stubs inside the land and ring to the centres): link rms 0.51, drawn
  waist 7.75 vs the photo's narrowest 7.36; no blob at the link; nearest other-net copper 10.9.
- **TBC020 C19.2-VCE035** w 6.5 -> 7.48: rms 0.76 (+0.7 wide on average from the end teardrops), waist 7.89; no blob at
  the link (the two blobs at x ~882 are undrawn pour); VCE036 12.8 away.
- **TBB001 R9.1-TH1.1** w 7.48 -> 6.69 (axis kept): rms 0.51 over the R9.1 half, 2.33 over the whole link; MISSING at the
  TH1 end (502.2, 75.4) 21.5 -> 25.1 mil^2 (the photo's one-sided flare into TH1); no EXTRA.
- Checks: no PROBLEM line, readback 0, the same 111 clearance items; trackcheck B.Cu 96 joined, no EXTRA JOIN, 0 loose;
  DRC unconnected still 13 (one GND item now named as a B.Cu teardrop vs In1's ZP101: the same missing pour join). Crop
  `c11_vcw013_pass3.png`.
