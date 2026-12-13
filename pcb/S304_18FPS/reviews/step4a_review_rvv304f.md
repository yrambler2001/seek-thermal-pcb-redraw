# Step 4a via review rvv304f, S304_full (2026-12-02)

Brief: the orchestrator's `S_rv4_common.md` + `S_rv4_rvv304f.md` (scratchpad). Review as given by the agent (saved by
the orchestrator). Build `--work v4a` (67 vias); scripts and PNGs `work\S304_full\views\rvv304f\`.

Verdict: **one via wrong** (V067, 0.8 off). Complete; every via has the right type.

| Severity | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|
| **wrong** | V067 (205.4, 606.8) | F ring by circle (rmax 13 / 10): (205.21, 606.04) / (205.35, 606.15); F vertical cut: outer edges 598.12 / 613.91, centre 606.01; F horizontal cut x 205.54; B ring (205.35, 606.43) circle, y 606.34 cut; holes F (205.26, 605.96), B (205.44, 606.18) | y 606.8: 0.65-0.8 below the F ring and below every reading | move to (205.4, 606.05) |
| doubtful | the 7 ringless vias V001-V003 (top edge), V060, V063, V065, V066 | real (hole on both faces + barrel); holes F 8.57-9.01, B 8.30-8.82: large type. The drill sits a median (+0.30, -0.40) from the ring centre on this board (F, 54 vias) | at the F hole centre (F within 0.05, B hole within 0.42) | keep, or shift all seven by (-0.30, +0.40) for the ring position; the photos cannot decide per via |
| doubtful (method) | via sizes, both types | small: hole F median 7.34 (open 7.16-7.76), B 6.44 (5.4-7.2); ring F 16.6-17.1, B 15.1-16.3. Large: hole F 8.80, B 8.47; ring F 20.1 (V064), B 18.4-18.8 | 6.9 / 16.4 and 8.6 / 19.6 (between the faces) | if the sanded B is the true size (F reads larger through the mask): rings ~15.6 / 18.6, small drill ~6.45; the orchestrator's call |
| ok | V004 (645.7, 35.7), X-ray smeared there | real: F ring with spokes and a light centre; B hole d 6.61; F hole (645.74, 35.17); F outer rim on the 45 cut (645.37, 35.37); B ring top edge 27.61 (centre ~35.4) | as drawn | within ~0.4; no other hole / barrel in that corner |
| ok | circle fits 0.5-0.6 at V030, V032, V010, V011, V012, V024 | re-checked by cuts (the fits had locked on the inner mask rim): V030 F rims (568.7-568.9, 308.2-308.4); V032 (+0.09, +0.10); V010 rim x 256.03, y ~175.5; V011 +0.13 / +0.03; V012 (+0.24, -0.30); V024 centred, B (-0.05, -0.15) | as drawn | none |
| ok | B ring > 0.5 at V010 (0.53), V023 (0.62), V027 (0.54), V058 (0.62) | each F ring within 0.08 (V010 ~0.15) | as drawn | B scatter |
| ok | P3's corner tabs (B) | V014 / V015 above the top tabs (edges y 210.1-217.3), V053 / V054 below the bottom ones (edge 422.1); each via land merges with its tab on B; holes 0.6-0.9 outside the tab edge; B top-arc V014 y ~205.6, V015 ~206.3; F relief rings centred | as drawn | no via inside a tab |
| ok | the left caps' pad 2 (x 141.2-160.2, B) | V026, V035, V043, V049, V055, V059 at x ~166: rings overlap the pad ~2.4 (the same copper; the pour joins the pad); holes ~2.4 right of the pad. V043 least certain: F by eye (+0.45, -0.1), B (-0.27..-0.37, 0) | as drawn | none |
| ok | under the die, stray marks | no barrel under the die; the dark shapes there are L2 / R1 / U2 (X-ray taken with parts on); the bright X-ray dot (380, 248) and the F pit (360, 497): no B hole, no barrel | none | not vias |
| note (step 7) | F mask | about half the small vias tented on F (light centre), the rest open; same drill on B | - | a mask matter |

**Position statistics** (`circle --rmax 13` and `--rmax 10` at all 67, both faces; fits kept with rms <= 2.5 px and
>= 38 rays): F ring 42 measured, median 0.07, max 0.79 (V067); after the cut re-checks only V067 over 0.5. B ring 47,
median 0.27, max 0.62; B - F median (+0.01, 0.00) over 34 vias: `canvas_B` fine. 12 without a ring fit on either face
(the 7 ringless + V004, V014, V015, V043, V055): judged by cuts (0 / 90 / 45 / 135) and close-ups.

**Types**: small (6.9 / 16.4), 56: B holes 5.4-7.2; F open holes 7.2-7.8, the dark ring round a tented hole 8.2-8.5.
Large (8.6 / 19.6), 11 (V001-V003, V011, V021, V060, V061, V063-V066): holes F 8.57-9.01, B 8.06-8.82; B ring 9.2-9.4
(radius); the ringless ones have the same holes as the ringed large ones. None outside the two clusters.

**Completeness: complete.** 25 tiles (150 x 136, zoom 5, with / without overlay) on both faces; B shows 67 holes, all
drawn; every via has an F hole (through), none twice; every via has an X-ray barrel, no extra barrel. Numbers: 49 dots,
47 on vias + TH1 (5) + TH2 (8); none on a land or empty spot. Unnumbered (20): V001-V003, V012, V016, V017, V019, V020,
V022, V029, V036, V037, V041, V044, V046, V050, V060, V063, V065, V066. Correctly left out: TP1-TP18, the round B land
(481, 554), H1-H3, TH1, TH2.

PNGs (`work\S304_full\views\rvv304f\`): `ov_{F.Cu,B.Cu,XRay,B.Numbers}.png`, `tile_t00..t44.png`, `xray_left.png`,
`xray_right.png`, `xray_TR.png`, `close_a.png` (V004, V007, V010, V011), `close_b.png` (V014, V015, V030, V032),
`close_c.png` (V037, V055, V067, V024), `close_d.png` (V026, V035, V043, V049); scripts `tiles.py`, `circ.py`,
`stats.py`, `close.py`, data `circ_r13.json`, `circ_r10.json`, `stats_out.txt`.

## The orchestrator (2026-12-02)
- V067: to the via fixer (move to the F ring, ~(205.4, 606.05)).
- The 7 ringless vias: kept at their holes (sub-mil, cannot be decided per via).
- Sizes: the pooled decision after all five reviews (the sanded B face is the copper size).
