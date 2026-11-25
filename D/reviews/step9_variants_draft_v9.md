# Step 9 draft v9: board D's fab variants (JLCPCB, PCBWay) at 4 / 4 mil

Drafter v9 (2026-11-25). Saved by the orchestrator; the orchestrator's decisions follow at the end.

Builds finished, but neither variant reaches DRC 0 / 0: each ends at **4 violations, 0 unconnected, with the 12 decided exclusions applied**. All 132 clearance markers, the edge, hole, silk and unconnected findings are gone in both. What is left needs an exclusion entry or a zone change, and the variant files can't hold either. The orchestrator needs to decide those 4 items (proposals in "Left for you" below).

I wrote only `D\decisions\variants\jlcpcb.yaml` and `pcbway.yaml`. Each entry has its own note with the measured numbers. Both final builds report readback 0 differences and no PROBLEM lines.

## Final DRC (both variants identical)

| | JLCPCB | PCBWay |
|---|---|---|
| Violations | 4 | 4 |
| Unconnected | 0 | 0 |
| Excluded as decided (EXD01–EXD12) | 12 | 12 |

The 4 left in each:
- **starved_thermal, C19.1 / ZB01:** one spoke instead of two.
- **track_dangling, TGB014/1** (B.Cu, tip at about (281.75, 101)).
- **track_dangling, TGI3002/2** (In3, tip at (443.2, 299.6)).
- **copper_sliver on B.Cu:** at the ZB05 / ZB01 junction, about (285.2, 205.1). I confirmed this on a copy: removing ZB05 removes the sliver.

**Exclusions:** the 12 decided ones already carry over to variant builds. `draw.py` writes them from `exclusions.yaml` for every build, and the probe also excluded 12. The extra dangling ends and starved thermal in the probe were new items, not lost exclusions.

## Changes (track_paths identical in both files except the PCBWay edge moves)

**Nudges: 42 track pairs, plus 2 below KiCad's report threshold (3.99 / 3.997).** Moves are 0.04–0.38 mil, corners slid along their legs, 45° geometry kept. Every gap now ≥ 4.00, mostly 4.03; the sub-4.03 ones are runs that were already at exactly 4.00. Some examples:
- TFS011 vs TFS010: 3.65 → 4.03
- TFE002 vs U2.J8: 3.71 → 4.03
- TBS003 vs J3.22: 3.72 → 4.03; TBS001 moved too because of it
- TFW005 vs U2.D8 / D7: 3.74 / 3.90 → 4.03; TFE011 moved with it
- TBS015, the whole USB_DM run: offset 0.25, 3.83 → 4.04
- T3004: 0.18; TFM006 + TFM007 together: 0.17
- **TBN015 / TBM001 / TBM002 is the exception.** The corridor U5.1 – TBN015 – TBM001 – VU067 was 0.56 mil short. TBN015 moved 0.30 and TBM001's 100-mil run moved **0.62**, more than the 0.35 the brief expected, and VU067's B.Cu ring went 15.82 → 15.6.

**Vias** (`dia_layers`):
- **VU038:** In1 / In3 pads 18.2 → 17.55, so VU035's hole is 7.72 → 8.05 from copper. I changed pads rather than nudging a via because both carry tracks and ring-flat zones on four layers.
- **VU067:** B.Cu 15.6 (see above).
- **VL036:** F.Cu 15.1 → 15.0, for L2.2 (3.98 → 4.03).
- **VL022, PCBWay only:** B.Cu 14.8 → 13.95, needed by TBM003's edge move.

**P1 end-pad trims** (the trim tool added a 0.03 margin):

| Pad | JLCPCB, 7.874 mil | PCBWay, 9.843 mil |
|---|---|---|
| S4 | 41.2 mil²: side x 162.80 → 163.67 (0.87 wide) + corner 3.56 deep | 126.9 mil²: dent edge 1.24 + side 2.84 + corner 5.53 deep |
| S1 | 45.5 mil²: same side + corner 4.05 deep | 134.0 mil²: corner 6.02 deep |
| S3 | 7.2 mil²: corner 2.44 deep | 65.4 mil²: right side 1.50 + corner 4.40 deep |
| S2 | 10.4 mil²: corner 2.96 deep | 71.3 mil²: corner 4.93 deep |

`edge_P1_S1_S4` stays dropped.

**PCBWay edge moves (0.25 mm):** TGB016, TGI2009 and TBM003 moved to x 626.627, so each is 9.87 mil from the edge. VL022's hole is 8.07 from TGI2009 / TBM003.

**Connections:**
- **Rejoined:**
  - TGF011 (the unconnected track): drawn down the vanished x 81.5 strip, and its east end goes 4.5 further into the pour.
  - TGI2003: extended down the vanished x 545.85 strip to the pour.
  - TBW035: a 45° leg into its blob keeps the blob filled.
- **Joints widened:**
  - TFS011's start goes 0.4 further into U7.2.
  - TGF010, TGI2008, TGI2001, TGI2009 and TGI3006 ends go further into the pour. Worst before was 1.26 mil (TGF010).
  - TBS014 moved 0.45, so the ZB01 neck that alone joins TGB002 goes 3.62 → ~4.07.
- **Documented** as `connection_width` exceptions per layer and net (KiCad only allows that granularity):

| Layer / net | Min | Covers |
|---|---|---|
| In1 GND | 3.35 | plane necks 3.40–3.74 |
| In4 VDD | 3.7 | plane necks 3.76 |
| In2 GND | 3.8 | pour neck 3.84 |
| F.Cu GND | 3.25 | ZF03 strip necks 3.30–3.76 |
| B.Cu GND | 3.25 | ZB04 / ZB05 fingers 3.28–3.72 |

**Silk:** C9 / C10 designators touch U2's outline (widened to 0.15 mm) by 0.09 / 0.19 mil. Documented as a severity-ignore `silk_clearance` rule.

## Left for you

1. **Copper that vanishes with the 4-mil zone minimum.** KiCad drops pour pieces that reach their pour only through necks narrower than about 3.5 mil, even with island removal set to "never" (tested on a copy). In total about 6,600 mil² of the faithful fill is missing; some of that is strip area now drawn as tracks. The main pieces:
   - B.Cu: 2,530 mil² at x 267–325, y 335–428 (around C19); 1,316 mil² at x 410–475, y 128–205; 815 mil² at x 109–153, y 161–251; two pieces of 149 mil².
   - F.Cu: 188, 187, 154 and 92 mil².
   - In3: 228 mil².
   None carries a pad or via, so no connection is lost. The policy says to widen such necks, but that needs a per-zone minimum width or local clearance rules, which the variant format doesn't have.
2. **C19.1's single spoke** is a consequence of item 1: its north spoke's region is gone. KiCad 10 has no `min_resolved_spokes` rule (I tested it; the min spoke count is now a zone property), so it can't be a variant rule. Proposed: an exclusion `starved_thermal C19.1, zone ZB01`.
3. **TGB014 and TGI3002 are dead ends on the original.** Their tip bulbs vanish at the 4-mil minimum, and extending the tracks didn't keep them. Proposed: exclusions `track_dangling TGB014/1` and `TGI3002/2`. Added to `exclusions.yaml`, these would match nothing in the faithful build.
4. **The B.Cu sliver** can only be removed by editing ZB05's outline near (285, 205.09)–(288, 205.12).
5. **The ZB04 / ZB05 dead-end finger necks** are documented, even though the policy says to widen them. The variant format has no zone fields.

Crops are in `work\D\views\v9\`:
- pad trims: `trim_{jlcpcb,pcbway}_S1..S4_*.png`
- nudges: `nudge_G1/G2/G3/G4/G6/G14_*.png`
- connections: `conn_TGF011.png`, `conn_TGI2003.png`, `conn_TGI3006.png`
- PCBWay edge move: `edge_pcbway_TBM003_VL022.png`
- vanished copper, faithful vs variant: `vanish_{C19,U5top,west}_{faithful,jlcpcb}.png`
- sliver: `sliver_ZB05_ZB01.png`

My helper scripts are in the session scratchpad `v9\`; `genvar.py` regenerates both variant files.

## Orchestrator's decisions
(pending: the vanished pour pieces go to the user)
