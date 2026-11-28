# Board C teardrops: fixer ftd2 (2026-11-28)

Opus; ~329k tokens, 111 tool calls. The fixer's final report (saved by the orchestrator):

All four findings applied; W4 the mirror of the brief's route (item 1). Final build `--work ftd2` (with ftd1's
files): no PROBLEM, readback 0, 552 teardrop pieces (tdc 555; these changes remove 4); DRC the same as tdc item for
item (63 + 4 unconnected); trackcheck F.Cu 48, In2 13, In3 14 joined, B.Cu 112 joined / 5 open, 0 EXTRA JOIN.

**1. W4, TH2 (another way than the brief).** An In2 flare zone cannot work: rule `pour_TH_In2` (hole clearance 17 for
any zone at TH1 / TH2) applies to same-net zones too; in a trial the In2 SHUTTER_A zone was cut back to r 37.7 round
TH2's centre (7 outside the pad), only its tail filled. So the layers swapped:
- In2: TH2.1 keeps its class (0.4 x 0.9), which already fit In2 (rms 0.61, no blob); TH2-In2 and TH1 widths identical
  before / after.
- `footprints/TH_PTH_41_61_IN2.yaml`: the class now `prefer_zone: true`: KiCad skips the teardrop where the pad and the
  track sit in a zone of their own net, decided per track layer (checked: In2 teardrop drawn, the B.Cu one gone).
- B.Cu: the photo's fillet is on the upper side only: drawn as zone `zones/flares.yaml` ZFL01 (B.Cu, SHUTTER_A,
  priority 20) from 18 measured edge points; the drawn edge within 0.1-0.3 of the photo (before: a 24-mil fillet on
  both sides).
- zonecheck B.Cu at TH2: EXTRA 105.6 + 23.2 mil^2 -> 11.4 (the 3-mil track's own lower edge, there without teardrops
  too).
- The original route would need the TH hole rule restricted to other nets (rules.yaml).

**2. W5, four short links at their own width** (note on each entry). On the two 0402 land - via links the teardrops
of both ends overlap along the whole link (+0.8-1.7), so `w` chosen by the fit over the link, not the narrowest reading
(C19.1 at 6.7 drew 7.44):

| link (track) | old w | new w | narrowest (design) | rms before -> after | waist photo / drawn |
|---|---|---|---|---|---|
| L3.8-VE011 (TBE013) | 3 | 5.6 | 5.1-5.2 (middle ~5.7) | 2.50 -> 0.72 | 5.2 / 5.6 |
| VCE023-R3.3 (TBE024) | 3 | 5.8 | 5.84 | 1.77 -> 0.50 | 5.87 / 6.02 |
| C19.1-VCE033 (TBD030) | 3 | 5.5 | 6.7 | 1.46 -> 0.94 | 6.66 / 6.53 |
| C22.2-VCW016 (TFC014) | 3 | 4.0 | 6.0 | 0.72 -> 0.68 | 5.97 / 5.66 |

- C22.2: the waist fixed, the via side now ~+0.4-0.6 wide (rms barely changes).
- L3.8 gets no teardrop of its own at this width (KiCad's filter: 5.6 > 0.9 x the land's 6-mil anchor); zonecheck at
  L3.8 MISSING 19.1 + 7.4 -> 8.1 (the rest: photo copper filling L3.8's notch at (1020-1029, 186-190), a land-shape
  question). The other three links: no zonecheck change.

**3. W6, R3's land type its own class** (`RARRAY4_P0.4_BE`: width ratio 1.5, cap 11.5, length 4.5, curved). Chain
R3.5-R3.8, mean of 6 ends at 0.5 / 1 / 2 / 3 / 4: photo 7.41 / 5.99 / 4.76 / 3.50 / 2.97; before 5.46 / 4.69 / 3.80 /
3.32 / 3.04 (rms 1.19), after 7.48 / 6.17 / 4.58 / 3.63 / 3.13 (rms 0.38). Short-side ends (R3.2, R3.4, R3.5's TBF022)
change <= 0.2. R3.1 would draw +1.8 / +1.5 too wide: keeps the old rect class via `teardrops/th.yaml` TDT01.

**4. D8, VE028's teardrop off** (`teardrops/vias.yaml` TDV01). In2: no flare on the photo (8.4 / 7.8 / 7.7 / 8.2 / 8.5
vs the class's 10.1 / 9.9 / 9.7 / 9.4 / 9.25): EXTRA 12.4 -> 9.4 (the rest: the 9-mil track over a trace that reads 8.5).
B.Cu: no flare either (the extra photo width near the ring: the ring ~0.6 west of the drawn via + ~1 corner rounding);
no new blob with the teardrop off.

Line endings of `mid_east.yaml` / `RARRAY4_P0.4_BE.yaml` restored (only the intended lines differ).

**Files**: `zones/flares.yaml` (new), `teardrops/th.yaml` (new), `teardrops/vias.yaml` (new),
`footprints/TH_PTH_41_61_IN2.yaml` and `footprints/RARRAY4_P0.4_BE.yaml` (`teardrops:`), `tracks/B.Cu/mid_east.yaml`,
`tracks/B.Cu/bga_east.yaml`, `tracks/F.Cu/centre.yaml` (`w` and note).

Crops `work\C\views\ftd2\`: `fin_th2_b.png`, `fin_l38.png`, `fin_r3.png`, `fin_c19.png`, `fin_c22.png`,
`fin_ve028_in2.png`, `fin_ve028_b.png`; before `th2_*`, `ve028_*`, `l38_none.png`; the failed In2-zone trial
`t1_th2_in2_fill.png`. Helpers in the orchestrator's scratchpad `ftd2\`.
