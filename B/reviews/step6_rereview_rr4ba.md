# Board B, step 6: re-review rr4ba (F.Cu / In4 fixer fc4, B.Cu west fixer fbw, relief gap 10.24 on 4 west vias)

Re-reviewer `rr4ba`, 2026-12-01. Build checked: `--work rg10` (all fixes); "before" = `--work rbx`.
Tools: `view.py` (photo crops `--overlay none`, drawn crops `--fill`), `items.py`, `measure.py` (cut / edges / circle on the photos),
`zonecheck.py --box` round each spot (rg10 vs rbx), `trackcheck.py`. Offsets: F.Cu -0.2, B.Cu +0.2, In4 0.

**Result: 10 ok, 0 doubtful, 0 wrong.** Two pockets in B.Cu near U1 are still filled by the rules (one got a little bigger because of
fix 5). They are not errors under the user's pocket rule (choice 3), but they should go on the C4b pocket list (see spot 5).

## Checks

- `trackcheck B F.Cu --work rg10`: 42 joined, 0 open, 0 extra joins, 0 loose.
- `trackcheck B In4.Cu --work rg10`: 3 joined, 0 extra joins; 2 loose = the two known netless tongues (ZP401#2 near (38.4, 276.3), #3 near
  (25.1, 206.6)). Nothing new.
- `trackcheck B B.Cu --work rg10`: 106 joined, 0 open, 0 extra joins, 0 loose.

## Spots

1. **F.Cu g10 (+2V8), x 620-725, y 145-240: ok.** `zonecheck --box 615 140 730 245`: rg10 shows 0 MISSING and 9 mil^2 EXTRA (two slivers of 1.0 and 1.8
   thick). rbx showed 2194 mil^2 EXTRA (the 1818 mil^2 U5.8 pocket, the 271 mil^2 extension, the 51 mil^2 cusp at (716.5, 172.9), the 42 mil^2
   void). On the crops, the extension and the cusp are now bare, so TFC013 runs alone east of x 690 as on the photo. C22.2 has a pocket with one
   S spoke: the photo's spoke is 6.5-7.0 raw at y 182-184 (`cut F.Cu --angle 0` at (640, 182 / 183 / 184)), the drawn spoke is the standard
   5.91, which is fine under the one-standard rule. VCW022's ring, U5.8 joined solid on its N / W, TFC013's end, the notch between TFC013 and
   U5.8 (drawn tip x 652.2, photo ~653) and the void SE of VCW022 (a hole) all match the photo.
2. **F.Cu TFC026, the g11 channel (605-622 x 232-250): ok.** `zonecheck --box 598 222 630 256`: rg10 0 / 0, rbx 76 mil^2 EXTRA (the
   channel). On the photo the finger ends in bare laminate with a round end, dark all round it. The drawn track and its bare surroundings match.
   **The new DRC "dangling track" is a real dead end**: the photo's finger stops in laminate, which is the same case as the accepted N8 stubs.
3. **F.Cu wedge W of VW018 (x 398-408, y 272-284): ok.** `zonecheck --box 385 260 425 300`: rg10 0 / 0, rbx 52 mil^2 EXTRA. The drawn pour
   tip at (406.5, 272) matches the photo's rounded tip.
4. **In4 H2's bottom-left corner: ok.** `zonecheck --box 1245 45 1325 125`: the 204 mil^2 EXTRA at (1269.5, 103.8) in rbx is gone in rg10.
   Photo edge (`edges In4.Cu` along y 85 / 95 / 105): x 1263.6-1264.5 / 1262.1-1264.2 / 1261.5-1263.0 (a torn edge with several crossings). The
   bottom is at y 111.3 (at x 1255). Drawn: x 1263.1 and y ~110.7, a 4 mil^2 MISSING sliver, which is noise. The ragged W lobe above is still
   filled (88 mil^2 EXTRA at (1267, 53), as decided in 6a). Band 3 is unchanged by the priority order: `zonecheck In4.Cu --box 0 390 1400 430` gives
   rg10 285 / 128 mil^2 vs rbx 284 / 131, the same blobs within 3 mil^2. The whole In4 layer shows the same MISSING (1603 mil^2) and EXTRA
   1175 -> 950 mil^2 (only the H2 corner changed).
5. **B.Cu U1.2's W side: ok** (with a note). U1.2 no longer has a W pocket or spoke. The +2V8 band's E edge is now x 402.68 = U1.2's W edge
   410.55 - 7.87, against the photo's 404.1 (`cut B.Cu --angle 0 --dark` at (407, 240 / 245): channel 7.3 raw, x 404.1-411.4). This is the
   known 7.34-vs-rule place, and the rule stays. In the box 385-440 x 215-265, MISSING at the band edge went from 85 to 20 mil^2 (1.5 thick).
   **Note for the C4b pocket list (rule-filled pockets, not errors under choice 3):**
   - **Above the band, W of VW012 (x 395-413, y 205-228): GND fill over bare laminate, 91 mil^2** (rbx 121). On the photo the GND copper ends
     at a free edge (`cut --dark` at y 205 / 210: bare x 394.2-414.7 / 393.3-414.7; at y 224 bare to x 411.6). The GND fill's S edge is now the
     zone-to-zone arc round the band's NE corner (402.7, 228). If "the G08 notch" means this bare notch, it is still filled.
   - **The channel's lower end (x 404-411, y 252-262): +2V8 fill over bare laminate, 97 mil^2** (rbx 66). The photo's channel runs straight
     down to y ~261.7: `cut --dark` at y 254 is bare x 403.85-425.9, at y 258 bare x 403.9-428.4, and at x 410 copper starts at y 261.7. The old
     U1.2 W pocket kept y 252-257 bare. Without it, the band's fill closes the channel from y ~252. To trace it, the change would be ZBW05's E side at
     x ~403.9 from y ~247 to ~261.5 (a free edge); otherwise it stays as a rule-filled pocket for the user.
6. **B.Cu TBA025 and Q1.3: ok.** `zonecheck --box 62 270 140 320`: EXTRA 768 -> 370 mil^2. The channels along the horizontal segment are now
   bare. Photo (`cut B.Cu --angle 90 --dark` at x 92 / 95 / 100): S channel 7.37 / 7.11 / 7.09 raw (= 6.9-7.2 design vs pour_gap 7.0), N gap
   16 (to other-net copper). Track centre at y 292.6 raw vs 292.35 drawn, width 4.0-4.2 raw. The new point (103.3, 292.35) gives no visible kink.
   Q1.3 has its W track and N / S / E spokes as on the photo, with no blob round it. **Not changed by the fix and already in rbx**: the bare region
   NW of the diagonal (x 48-75, y 286-330, ~505 mil^2 EXTRA), the lobe S of the bend (x 79-91, y 301-309.5, 77 mil^2) and x 68-91, y 315-330
   (241 mil^2). They are much wider than a channel, so pour_gap on the diagonal would not reproduce them. They are B.Cu pockets for the C4b list.
7. **B.Cu TBA027 and P2: ok.** `zonecheck --box 138 360 218 440`: EXTRA 410 -> 170 mil^2. The 246 mil^2 at the diagonal is gone; the remaining
   141 mil^2 at (213.5, 403.2) is unchanged since rbx and is not part of this fix. Both channels along the diagonal and the vertical match the
   photo. VW029's closed ring merges with H11's clearance below as on the photo. A zoom (x 167-197, y 419-435) shows no fill between them, only a
   2-thick cusp of the W fill (5.9 mil^2) that bridges nothing. B.Cu is still 106 joined, so P2 joins only through N1.
8. **B.Cu TBP001 VW011 -> C17.1: ok.** `zonecheck --box 300 170 370 226`: EXTRA 198 -> 49 mil^2, 0 MISSING. Photo: the diagonal band is 7.5-8.0
   raw with its axis at x+y 519.8 (drawn 520.2), and the E leg at x 336 is 7.0 raw centred at y 190.26 (drawn 190.38). Both are noise against
   w 7.48. VW011's closed ring and C17.1 (W entry by the track, N spoke, E / S bare) match the photo. The leftover 42 mil^2 (3.9 thick) at
   (315, 183) is where the photo's channel NW of the diagonal is 8.99 raw (~8.8 design) against the rule's 7.0. That is the rule, not a finding.
9. **B.Cu VW007: ok.** The photo has two dark lobes (NW / SW) ending at the via's N and S and a solid E half, and the drawing matches. MISSING 40 / EXTRA 23 mil^2
   (rbx 25 / 57) remain in thin crescents (2.5-4 thick) at the lobe tips: the standard relief's round ends against the photo's tapered tips.
   They only show when zoomed in.
10. **B.Cu relief gap 10.24 on VW002, VW004, VW014, VW033: ok, the drawn relief edge now sits on the photo's.** Drawn outer r = 7.75 + 10.24
   = 17.99 design = 18.09 raw. Photo outer edge (`edges B.Cu` along 16 rays from each via, read only in gap directions): VW002 17.61-18.78 (mean
   18.08); VW004 17.95-18.20 (18.09); VW014 18.03-18.38 (18.2); VW033 17.86-18.32 (18.12). With the old 11.0 the edge was ~0.65 too far out.
   `zonecheck --box` (50 x 50 round each via): no MISSING. EXTRA went up a little (VW002 25 -> 31, VW004 21 -> 32, VW033 7 -> 16 mil^2), in
   2-3-thick specks where the relief meets the pour edge or a spoke flank, visible only when zoomed in. VW014 is unchanged (8 / 11). TBA024's
   channels are unchanged (`zonecheck --box 225 165 285 270`: rg10 = rbx, 0 MISSING, 46 mil^2 EXTRA).

## Checked and found right

g10 as a whole (C22.2's pocket, VCW022, U5.8, the void hole, the extension); TFC026's bare surroundings; the VW018 wedge; In4's H2 corner and
band 3; U1.2's W side by rule; TBA025's channels and Q1.3's spokes; TBA027's channels and VW029's ring; TBP001's path and widths, VW011's ring,
C17.1's spokes; VW007's spoke set; the four reliefs at 10.24; connectivity on F.Cu / In4 / B.Cu.
