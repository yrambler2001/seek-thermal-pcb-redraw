# Step 4c layer-count trial lt304, S304_full_27 (2026-12-02)

Brief: `S_lt_common.md` + `S_lt304.md` (scratchpad). A sketch: the routes are my choice; the script
(`work\S304_full\views\lt304\scripts\lt_sketch.py`) only drew and measured (4 mil to another net's via / hole, 4 mil
between traces, 20 mil inside the outline; v4 vias). Routes: `work\S304_full_27\views\lt304\routes_lt304.yaml`;
measurements: `measure.txt` beside it.

## The inner joins (numbers vs `_nets_outer.txt`; names from `S304_full_27_names.yaml`)
| # | net | vias / holes (x, y) | trial route |
|---|-----|---------------------|-------------|
| 1 | GND | V002, V003, V058 | none: already one outer set; In1 plane joins them and the 3 x 7 field |
| 2 | +2V8 | V001 (297, 50) -> V049 (535, 460) | In1 island, w 17 (necked to 8 at V049), 678 mil = **x02**, then down east of P3's right via column, back west under V048 |
| 4 | SHUTTER_B | TH1 (88, 78) -> V042 (536, 420) | In1 island, w 9, 675 = **x01**, then east of the fan arc and down west of P3's even row |
| 3 | SHUTTER_A | TH2 (403, 117) -> V047 (534, 440) | In2, 493: down west of the left via column, in through the V050 / V059 gap |
| 11 | PCLK | V023 (470, 290) -> V024 (563, 310) | In2, 96 |
| 10 | RW | V028 (466, 324) -> V029 (564, 333) | In2, 99 |
| 9 | FRAME | V031 (466, 357) -> V030 (563, 352) | In2, 97 |
| 8 | DATA0 | V036 (468, 390) -> V035 (564, 374) | In2, 98 |
| 7 | DATA1 | V043 (466, 427) -> V037 (567, 392) | In2, 110, north of V042 |
| 6 | DATA2 | V050 (466, 466) -> V041 (568, 412) | In2, 130, north of V042 beside #7 |
| 5 | DATA3 | V059 (459, 502) -> V048 (561, 440) | In2, 132, between V049 / V058, into V048 from the south |

10 groups need an inner join (10 routes); every one is a pair of single-via sets except #2 (R2's bus on B).

## Trial: 2 inner layers (4 copper) -- WORKS
- In1 = the GND plane with the X-ray's two strips; In2 = the seven U1 / U2 -> P3 pairs and TH2.
- Measured: every route ends on its own net, all 10 groups joined, no crossing, smallest clearance 5.4 mil (#3 to V049),
  #6 / #7 5.9 mil apart, #3 / #5 7.0; smallest edge distance 40 mil. ALL OK.
- Layer reasons: the middle column V042 / V047 / V049 is a wall (gaps 19.5-20.6 mil) and V047-V048 leave 10.8 mil, so on
  In2 V047 is reachable only from the west, between #6 (north of V042) and #5 (south of V049), through the V050 / V059 gap:
  #3 must come from the west of the left column. x02 reaches V049 from the east under V048, which #5 would cross on In2:
  x02 stays on In1, as the X-ray shows.

## X-ray check (Inner.yaml, xs27)
- **"One plane holding two isolated strips"**: exactly In1 here: x01 (TH1, ~9 wide) = #4 SHUTTER_B (TH1 <-> V042 = P3.18) and
  x02 (V001, ~17 wide) = #2 +2V8 (V001 <-> V049 = P3.22): both followed to where they are lost (333 / 327 mil on the
  paths). Beyond: x01 turns east before x + y = 590 (the reader saw nothing on its line there) and runs down past the
  fan arc's east end (85 mil readable in pose C, not seen: a doubt); x02 runs down east of the right column (n03) and
  back to V049 (n03): not seen. The numbers put x02's end on V049, not on the right column the reader guessed by position.
- **Joined** (3 x 7 field, V054-V058, V002 / V003): all GND by outer copper, joined to the In1 plane: agree.
- **Cleared**: the P3-left column V023 / V028 / V031 / V036 / V043 / V050 / V059 = the U-side ends of #11..#5, routed on
  In2: agree. TH2 cleared all round: agree (#3 on In2). TH1 joined only on its right: agree (x01).
- **Not matching**: the right column V024 / V029 / V030 / V035 / V037 / V041 (the P3 ends of #11..#6) show no centred
  inner ring, yet this proposal clears them from the In1 plane (n03 blind area, the reader left them undecided).
- #3's leg from TH2 runs 159 mil under R2 / C4 / the fan arc on In2 (readable in pose C, not seen): fits an unpoured In2.

## Proposal
- **4 copper layers.** The fewest that route every join; the X-ray's one plane with two strips is In1 as drawn.
- Stack: F / **In1 = GND plane** (joins every GND stitching via; islands #4 x01 and #2 x02) / **In2 = signal routes**
  (#3 and the seven pairs #5..#11) / B.
- Routes: 10 (2 on In1, 8 on In2).
- Doubtful: x01 / x02 past their lost points; #3 (TH2's join, unseen); the right column's missing rings; #6 / #7 share the
  41-mil V037 / V042 corridor at 5.9 mil.

One stack for the family: the same 4-layer stack as S304_full (In1 GND pour with the shutter / supply strips, In2
signals); S304_half routes on it too, but its X-ray points to 6: see `S304_half\reviews\step4c_layers_lt304.md`.

## Sketches (`work\S304_full_27\views\lt304\`)
- `sketch_In1.png`: In1 over the X-ray (thick red), In2 thin blue, the X-ray strips dotted yellow, vias id:number.
- `sketch_In2.png`: In2 over B.Cu (thick blue), In1 thin red.
- `ov_B_labels.png`: planning view.

## The orchestrator (2026-12-02)
- Accepted: proposal 4 layers (the X-ray's plane holding two strips = In1 as drawn), for the S2 page.
