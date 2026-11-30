# Board C step 9: drafter v9m (variants: solder mask, 2026-11-30)

Opus; ~252k tokens, 66 tool calls. The drafter's final report (saved by the orchestrator). The user's choices 12a / 13a.
Part files `C/decisions/variants/jlcpcb.mask.yaml` (42 `mask`, 2 `graphics`) and `pcbway.mask.yaml` (12 `mask`, 2
`graphics`). Both builds: readback 0, no PROBLEM lines; DRC has no mask findings before or after.

**12a, R2 / R3 mask stubs (both fabs).** Before (narrowest, where the lands' 2.8 openings cut into the drawn notch): R2
left 1.72 / 2.70 / 2.92, right 2.70 / 2.82 / 1.82; R3 left 2.35 / 2.40 / 2.50, right 2.35 / 2.51 / 2.59. After: all 12
**exactly 4.00** on both fabs, widened evenly about their drawn centres (`graphics` GMB10 / GMB11, notch heights only);
each land's own opening shrinks only where it would cut into a stub (per-pad entries on R2's / R3's own land types):
R2.1 1.82, R2.2 2.28, R2.3 2.22, R2.6 2.03, R2.7 2.15, R2.8 1.54 (R2.4 / R2.5 keep 2.8); R3.4 / R3.5 2.55, R3.3 / R3.6
1.75, R3.2 1.80, R3.7 1.91, R3.1 1.90, R3.8 1.99. Side effect: the R3.4 / R3.5 openings' tops reached 0.52 past the
window's top edge, now 0.27. The wedges at C20.2 / C21.1 (~5 / ~4 mil^2): pointed mask where a land opening's rounded
corner meets the 45-degree side of X1's window neck, over bare laminate; a wedge narrows to zero at its tip, so no
opening shrink makes it 4 wide; the original's shapes, ignored (as X1's acute window corners and U3's window cusps at
H4 / H5, ~2-3 mil^2, unchanged). Webs between separate openings: narrowest still 4.27 (J2.3 | J2.4) on both fabs.

**13a, JLCPCB only: openings nearer than 0.09 mm (3.54) to other-net copper.** Before (the JLCPCB build with v9t's
nudges and the zones drafter's file): 35 openings / 56 pairs, closest C20.1 1.03 from XTAL1 (faithful 32 / 49,
closest 1.24). After: **0**; smallest 3.5433 (U2.B10 / C10). Method: opening distance = land distance - expansion,
rounded down to 0.01 (one re-measure took 0.01 more off 12 openings: the readback's arc polygons lie slightly outside
the true circles). Per pad on the part's own land type: U2 21 balls in 17 entries (2.45 -> 2.41-0.99; J2 0.99, E1
1.05), C20.1 3.0 -> 0.48, L8.1 3.0 -> 1.92, U5.6 3.6 -> 1.30. Per part on a shared land type: C1 1.69, C3 1.79, C15
1.73, C19 1.54, C23 0.89, C24 2.95, L6 1.55, L27 2.82, TP8 1.07, FID3 3.27. No new web below 4.0, no opening inside its
own land.

**Doubtful:** (1) a per-part entry on a shared land type also shrinks the partner pad (C3.1, C15.1, C19.1, C23.1 3.0 ->
0.89, C24.2, L6.1, L27.1; C1.2 1.69 where 2.12 would do): a `{ref, pads, mask}` field feeding `mask_pads` would make
them strictly local. (2) FID3 is new because `jlcpcb.zones.yaml`'s eased rules bring ZFE01's edge 0.40 closer (3.87 ->
3.47); C20.1's value depends on TBE001's nudge: re-measure after the zones / tracks files are final.

DRC per fab (final builds): JLCPCB 25 / PCBWay 25 (+3 excluded): connection width, isolated copper, dangling (the other
drafters' kinds). Crops `work/C/views/v9m/` (photo | faithful | variant, cross on the spot): `r2_stubs.png`,
`r3_stubs.png` (both fabs), `c20_x1.png`, `u5_6.png`, `c23_tp8.png`, `u2_j1j2.png`, `c1.png`, `fid3.png`,
`l6_l27.png`. Helpers in the scratchpad `v9m/` (`mask.py`, `stubs.py`, `gen.py`, `crop.py`).

**Orchestrator (2026-11-30):** `variants.py` now takes `{ref, pads, mask, note}` (one part's pads only, through the
part's `mask_pads`); v9m converts the shared-land-type entries and re-measures once the zones drafter is final.

## Round 2 (2026-11-30, after the tracks / zones / outline drafters were final)

8 tool calls. Only `jlcpcb.mask.yaml` changed (`pcbway.mask.yaml` as round 1). Per pad on shared land types (`{ref,
pads, mask}`): C1.1 1.69, C1.2 2.12, C3.2 1.79, C15.2 1.73, C19.2 1.54, C23.2 0.89, C24.1 2.95, L6.2 1.55, L27.2 2.82,
TP8.1 1.07 (the partner pads keep the class opening). New from the final pour rules (eased clearances bring pours
nearer): R26.2 / L7.2 2.22 (ZFW03), L27.1 2.37 (ZFE01), FID3.1 2.62 (was 3.27; its land 6.17 from ZFE01, 6.82 in round
1, 7.22 faithful), H2.1 2.62 (ZFE01), R9.2 / C11.2 2.77 (ZBW03), TH2.1 2.52 (ZFW01; own land type). Unchanged: U2's 21
balls (0.99-2.42), C20.1 0.48 (XTAL1 4.03 from the land), L8.1 1.92, U5.6 1.30, all of 12a. 38 entries for 13a + 12a's
12 pad entries + 2 window graphics (both fabs).

Final: 13a JLCPCB 42 openings / 63 pairs (closest 1.03, C20.1) -> **0**, smallest 3.5433 (U2.B10 / C10; C20.1, FID3.1,
H2.1 3.55); smallest expansion 0.48 (nothing inside its own land); 12a all 12 stubs 4.00 (both fabs); webs >= 4.27
(J2.3 | J2.4, as faithful); no new thin mask (the thin bits at the old H5 corner gone with the new outline). DRC 0 on
both fabs, readback 0, no PROBLEM lines. Crops redone on the final builds (`work/C/views/v9m/`): `r2_stubs.png`,
`r3_stubs.png`, `c20_x1.png`, `c23_tp8.png`, `c1.png`, `fid3_h2.png`, `l6_l7_r26.png`, `u5_6.png`, `u2_j1j2.png`.

The drafter's flag: the eased ZFE01 comes 1.05 nearer FID3's land (and H2's) than faithful. **Orchestrator:** accepted
(a side effect of KiCad's per-net easing; FID3's clear ring 6.17 vs 7.22, the fiducial stays free of copper).
