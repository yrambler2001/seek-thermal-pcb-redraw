# Review rbv: boardview (tools/boardview.py + tools/boardview_page.html, cd26d23)

Reviewer rbv. Checks only, no edits to tools, nothing written to out/ (private runs go to work/rbv).

## Plan
1. Format vs the viewers: OpenBoardView BRDFile.cpp / BRDFileBase.cpp / BRDBoard.cpp / BoardView.cpp (GitHub raw), compare with what write_brd emits.
2. Code review of boardview.py (transforms, arcs, chaining, custom pads, duplicates, exclusions, net names, nails).
3. Independent geometry check, all nine boards: rasterise our pads (template's padPath maths) vs KiCad's own pad output; body outlines; board outline vs Edge.Cuts.
   Order: the five sensor boards first; the four main boards only after work/schematic/orch/sn1b_shared.out has "ALL DONE".
4. Viewer logic (JS): bottom mirror, hit-test inverse, net selection both sides, labels never mirrored; browser click-through if possible.

## Progress / where I am
- [x] 1 format (OpenBoardView source read; FlexBV not verifiable)
- [x] 2 code review (2 real bugs, both in pad shapes: F1 custom-pad hole, F2 chamfers; fixes tested in a scratch copy)
- [x] 3 geometry: all nine boards (sensor boards 01:33, main boards after "ALL DONE 01:44"; section 3 / 3b)
- [x] 4 viewer logic (read + clicked through in the app's browser pane on work/rbv copies)
- DONE (02:00). Verdict at the end: OK with fixes. Private outputs: work/rbv/<B>/ (= out/ byte for byte),
  work/rbv/patched/<B>/ (scratch copy with the proposed fixes), work/rbv/strip/ (KiCad-loadable copies + KiCad's pad
  polygons as JSON), work/rbv/shots/ (browser crops). Nothing skipped.

Method for 3 (scripts in my scratchpad, not in the repo): `boardview.py <B> --check --out work/rbv` (all five sensor
boards: every pin matched to IPC-D-356, 0 errors, worst 0.78 mil); a copy of each board without zones / tracks / text
(work/rbv/strip, so KiCad 10's standalone python can LoadBoard it) -> pcbnew `PAD::GetEffectivePolygon(F_Cu / B_Cu,
ERROR_INSIDE)` per pad, fab / courtyard shapes, `GetBoardPolygonOutlines`; our side = the HTML's `const D`, pads built
with the template's padPath maths (translate, rotate(-a), circle / roundRect / rect, custom primitives, NONZERO fill as
canvas does) and rasterised per pad (grid ~1/80 of the pad, offset by irrational fractions so 45-degree edges do not
sit on sample points) against KiCad's polygon; the template's inPad hit test rasterised the same way.

## Findings

### 1. Format vs OpenBoardView (read 2026-12-11 from GitHub master via WebFetch; the fetch tool summarises, so the
quotes below are single lines it quoted, not a full read of every file)

Source facts (OpenBoardView master):
- BRDFile.cpp: `verifyFormat` = encoded signature `23 e2 63 28` at byte 0, else both `str_length:` and `var_data:`
  somewhere in the buffer. Plain text is parsed as is (no decode). Lines split by `stringfile()` (BRDFileBase.cpp:
  handles `\n`, `\r`, `\r\n`), leading whitespace skipped, header match = `strcmp` on the whole line (case-sensitive,
  exact): `str_length:` 1, `var_data:` 2, `Format:`/`format:` 3, `Parts:`/`Pins1:` 4, `Pins:`/`Pins2:` 5, `Nails:` 6.
  No BOM handling (we write ASCII, no BOM: fine).
- var_data: 4 uints = format points, parts, pins, nails. Each block has `ENSURE(x.size() < num_x)`; ENSURE only logs
  (utils.h: ENSURE = ENSURE_OR_FAIL with empty action), so a wrong count would not abort, just log.
- Parts: name (READ_STR), `tmp` (READ_UINT), end_of_pins (READ_UINT, ENSURE <= num_pins).
  `part.part_type = (tmp & 0xc) ? SMD : ThroughHole;`
  `if (tmp == 1 || (4 <= tmp && tmp < 8)) Top;` `if (tmp == 2 || (8 <= tmp)) Bottom;`
  -> our 5 = SMD top, 10 = SMD bottom, 1 = TH top, 2 = TH bottom: all read as intended. (0 / 3 would leave the side
  at the enum default `Both`; we never write them.)
- Pins: `x y probe part net` (READ_INT x3, READ_UINT part with ENSURE part <= num_parts, READ_STR net). part is 1-based
  (`parts[pin.part - 1]`); pin side = its part's mounting side (Top / Bottom only, never Both for this format).
- Nails: `probe x y side net`; `side = READ_UINT() == 1 ? Top : Bottom`. We write 1 / 2: correct.
- Post-processing: map probe -> net from nails; a pin with an EMPTY net takes the net of its probe's nail. Our pins
  always carry a net name, so the probe link is informational only (BRDBoard never reads pin.probe). -99 for "no
  probe" is the conventional value (the source comment says "Can be negative (-99)").
- BRDBoard.cpp: net `UNCONNECTED` (kNetUnconnectedPrefix) pre-created; a pin whose net is not yet in the map and
  `is_prefix("UNCONNECTED", name)` -> the shared UNCONNECTED net, type NotConnected. Board.h `is_prefix` = plain
  `std::mismatch`, CASE-SENSITIVE, first argument is the prefix. -> "UNCONNECTED_NC" is recognised (good). Nails whose
  net starts with UNCONNECTED are skipped. NOTE: a pin whose net is exactly "UNCONNECTED" would hit the map entry and
  NOT get the NotConnected type; our "UNCONNECTED_NC" avoids that trap.
- GND: `is_ground = (name == "GND" || name == "GROUND")`, exact and case-sensitive. Only a net named exactly GND gets
  the ground colour (see section 2 for what our boards call their grounds).
- Positions: BRDBoard copies pin / outline coordinates unchanged; BoardView.cpp `CoordToScreen`:
  `side = m_current_side ? -1 : 1` on x, `ty = -1.0f * m_scale * (y + ...)` -> file Y up is shown up; bottom side
  mirrored in x. Our Y-up mils with origin at the outline's lower left are what it expects.
- Outline: BoardView `DrawOutlinePoints`: `fp = outline[0]`, `jump = 1`; for each segment pa->pb (duplicates
  skipped), `if (!jump && fp == pb) { if (i < size-2) { fp = outline[i+2]; jump = 1; i++; } } else jump = 0;` then
  draws pa->pb. Walking it on [a0..ak, a0, b0..bm, b0]: the closing segment ak->a0 is drawn, the jump a0->b0 is
  skipped, b0 becomes the new start. -> one closed loop per outline with the first point repeated, loops
  concatenated, is exactly the form it handles. A loop that passes through its own first point mid-way would break
  it (not the case for board outlines).
- BoardView `EPCCheck()`: counts pins outside the outline (even crossings left and right), for the outline as is and
  Y-flipped about max.y; if the original has strictly more outside pins it FLIPS THE OUTLINE in Y. Our pins are inside
  the outline, so it should never fire; checked per board in section 3 (simulation).
- Pin sizes / part outlines: the BRD format carries none. `LoadFile` sets every pin `diameter = 7`, `DrawParts`
  resizes by neighbour-distance buckets and builds part outlines from pin positions (bounding box padded by pin radius;
  2-3 pin C/R/L/D parts an oriented quad; U/J/L/CN parts with >= 4 pins a convex hull + min bounding box). So
  OpenBoardView will show round pins and generated outlines, not our pad shapes: expected for this format.
- Visibility: `BoardElementIsVisible`: same side or `Both`. With this format a through-hole part's pins are Top or
  Bottom (from the part), so in OpenBoardView a TH connector shows on its mounting side only. Format limitation, no
  fix inside .brd (code 0/3 would make it "Both" but also lose the side and is non-standard).

- Pin numbers: the format has no pin-number field; OpenBoardView numbers a part's pins 1..n in file order (BRDBoard:
  `pin->number = std::to_string(pin_idx)` unless the file carries snum, which BRD does not). We sort pads by natkey, so
  numeric pins 1..n keep their numbers, then letter pads (MP, EP, ...) come after and show as n+1.. in OBV; BGA-style
  names show as ordinals. Format limitation (the HTML viewer shows the real numbers); worth one line in the README.

FlexBV / other viewers: FlexBV is closed source; I could not read its parser and a web search found nothing
usable. That it opens the plain (not encoded) form, how it reads codes 1/2/5/10, the UNCONNECTED prefix, multiple
outline loops and Y-up: NOT VERIFIED (only a real FlexBV run can settle it). OpenBoardView's own parser treats the
encoded and plain forms identically after decoding, which is the usual reason other viewers accept plain text too,
but that is inference, not a check.

### 2. Code review of boardview.py

Feature census of the five sensor boards (out/<B>/<B>.kicad_pcb, read-only): bottom footprints 12-34 per board;
footprint rotations 90/180/270 on every board and one non-90 (S206_full); pad angles non-90 (U2.5 at 315, H2 at
295.17); pad shapes rect / roundrect / circle / oval / custom (S206_full, S304_full: U2.1-4, anchor circle, one
`gr_poly` width 0 fill yes each); chamfered roundrects (S206_half, S304_half: U2.1-4, chamfer_ratio 0.5); NPTH
(no copper layers); duplicate pad numbers (P3 "MP" x4, J1 "MP" x2, H3/H4/H5 "1" x2 = one NPTH + one copper); no
padstacks, no trapezoids (rect_delta), no arcs inside `pts`, no bezier, no fp Edge.Cuts, no fab / courtyard graphics
(so the viewer uses its pad-box fallback for every body on these boards); nets: no whitespace, no non-ASCII, no
"unconnected-*" names, the only ground is `GND`; vias all F.Cu-B.Cu; Edge.Cuts = 4 gr_line + 4 gr_arc.

Checked and right:
- `rot()`: KiCad sense (Y down, positive = CCW as seen): rot(1,0,90) = (0,-1). Pad positions: IPC-D-356 within the
  1-mil grid on all 595 sensor-board pins (1205 on the main boards, 3b); KiCad's own pad polygons agree to ~1 um.
- Pad angle: the file's pad `at` angle is absolute (footprint + pad); every pad's stored angle equals pcbnew
  `GetOrientationDegrees()` (0 differences, 613 sensor-board pad-layer instances, 1220 on the main boards).
- Bottom footprints: file coordinates already mirrored, W() only rotates + translates: correct (all bottom pads,
  custom primitives included, match KiCad's B.Cu polygons).
- `arc_pts`: 2000 random arcs (both directions, 3-350 deg) from start/mid/end: every point on the circle, monotone,
  ends exact. `chain`: 200 shuffled + randomly reversed 4-segment rectangles + a circle -> 2 closed loops every time.
  Board outlines vs KiCad `GetBoardPolygonOutlines`: symmetric difference 0.019-0.021 mm2, Hausdorff 0.005 mm (= KiCad's
  own arc approximation) on all five.
- Custom pad primitives are in pad-local coordinates and drawn after rotate(-a): shape position right (see F1 for fill).
- Duplicate pad numbers: kept as separate pins (stable sort keeps file order); IPC match by nearest candidate: fine.
- NPTH (`np_thru_hole`) and copper-less (mask-only) pads skipped; FID* with no net skipped; footprints without copper
  pads skipped. Right for a boardview.
- Net names: empty -> UNCONNECTED_NC; whitespace -> `_` (could merge "A B" with "A_B", none exist).
- Nails: TP<n> with exactly one pad -> probe n, side 1 / 2, pin probe = n, others -99; read_brd verifies every pin
  probe has a nail. S304_full: 18 nails.
- write_brd: exact headers, counts, CRLF, ASCII, no BOM; empty `str_length:` block (OpenBoardView does not parse block
  1; whether FlexBV needs a value there: not verified). OpenBoardView EPCCheck simulated on all five .brd: 0 pins
  outside the outline as written and flipped -> it never flips our outline.

Real bugs (both in the HTML viewer's pad shapes, not in the .brd):

**F1. Custom pads are drawn with a HOLE where the anchor sits.** The primitives of U2.1-4 (S206_full, S304_full) run
clockwise in file numbers (negative shoelace area); canvas `arc()` / `rect()` / `roundRect()` run the other way, and
`ctx.fill()` uses the nonzero rule, so anchor (+1) + primitive (-1) = 0 inside the anchor circle: a round hole of
0.15 mm in a 0.26 x 0.44 mm pad, 17.5 % of the pad missing vs KiCad. Seen in the real browser:
work/rbv/shots/S206_full_U2_pad1_hole_bottom.jpg. Fix (python side, makes every primitive turn the canvas way, so
nonzero = union):
```diff
--- a/tools/boardview.py
+++ b/tools/boardview.py
@@ def circle_pts(c, r, n=32):
     return [(c[0] + r * math.cos(2 * math.pi * i / n), c[1] + r * math.sin(2 * math.pi * i / n)) for i in range(n + 1)]
 
 
+def as_ccw(pl):
+    """The polyline with a positive shoelace area in file numbers (the turning sense of canvas rect / arc), so the
+    viewer's nonzero fill unites a custom pad's primitives with its anchor instead of cutting the overlap out."""
+    a = sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pl, pl[1:] + pl[:1]))
+    return pl[::-1] if a < 0 else pl
+
+
 def xy(item, key):
@@ def load(board):
                     if isinstance(q, list) and q and q[0] in ("gr_poly", "gr_rect", "gr_circle", "gr_line", "gr_arc"):
-                        poly += [[[round(a, 5), round(b, 5)] for a, b in pl] for pl in graphic_lines(q)]
+                        poly += [[[round(a, 5), round(b, 5)] for a, b in as_ccw(pl)] for pl in graphic_lines(q)]
```

**F2. Chamfered pads are drawn as plain rectangles.** KiCad saves a chamfered rect as `roundrect` + `chamfer_ratio` +
`(chamfer <corners>)`; boardview.py ignores both, so U2.1-4 on S206_half / S304_half lose their 0.159 mm corner cut
(9 % of the pad extra vs KiCad; on this LDO the cuts point at the thermal pad, i.e. they are the orientation cue).
work/rbv/shots/S206_half_U2_chamfers_missing_bottom.png. Fix: the python side turns a chamfered pad into a polygon
(KiCad's rule: cut = ratio x min(w, h) on the named corners, radius rr x min(w, h) on the others), shape "poly";
the template draws only the polygon and hit-tests only the polygon:
```diff
--- a/tools/boardview.py
+++ b/tools/boardview.py
@@ (after as_ccw)
+def chamfered(w, h, rr, cr, corners):
+    """KiCad's chamfered (round)rect pad as a polygon in pad coordinates (y down): a cut of cr * min(w, h) on the
+    named corners, a radius of rr * min(w, h) on the others; positive turning sense like canvas rect."""
+    c, r = cr * min(w, h), rr * min(w, h)
+    pts = []
+    for name, sx, sy, a0 in (("top_left", -1, -1, 180), ("top_right", 1, -1, 270), ("bottom_right", 1, 1, 0),
+                             ("bottom_left", -1, 1, 90)):
+        cx, cy = sx * w / 2, sy * h / 2
+        if name in corners and c > 0:
+            A, B = (cx, cy - sy * c), (cx - sx * c, cy)  # the cut's ends on the vertical / the horizontal side
+            pts += [A, B] if sx * sy > 0 else [B, A]
+        elif r > 0:
+            ox, oy = cx - sx * r, cy - sy * r
+            pts += [(ox + r * math.cos(math.radians(a0 + 90 * i / 8)), oy + r * math.sin(math.radians(a0 + 90 * i / 8)))
+                    for i in range(9)]
+        else:
+            pts.append((cx, cy))
+    return [[round(x, 5), round(y, 5)] for x, y in pts + pts[:1]]
@@ def load(board):
                         poly += [[[round(a, 5), round(b, 5)] for a, b in as_ccw(pl)] for pl in graphic_lines(q)]
+            ch, cr = first(p, "chamfer"), first(p, "chamfer_ratio")
+            if shape == "roundrect" and ch and len(ch) > 1 and cr and f(cr[1]) > 0:
+                poly = [chamfered(f(sz[1]), f(sz[2]), f(rr[1]) if rr else 0.0, f(cr[1]), {str(c) for c in ch[1:]})]
+                shape = "poly"  # the viewer draws the polygon only
             anchor = first(first(p, "options") or ["options"], "anchor")
--- a/tools/boardview_page.html
+++ b/tools/boardview_page.html
@@ function padPath(p) {
   const anchor = shape.startsWith('custom') ? shape.slice(7) : shape;
-  if (anchor === 'circle') ctx.arc(0, 0, w / 2, 0, 2 * Math.PI);
+  if (anchor === 'poly') { /* chamfered pads: the outline is the polygon below */ }
+  else if (anchor === 'circle') ctx.arc(0, 0, w / 2, 0, 2 * Math.PI);
@@ function inPad(p, x, y) {
-  if (p[5].startsWith('custom') && p[10] && p[10].length) {
+  if (p[10] && p[10].length) {
     if (p[10].some(pl => inPoly(pl, lx, ly))) return true;
+    if (p[5] === 'poly') return false;
   }
```
Both fixes tested in a scratch copy (tools untouched): `--check` still 0 errors on all five; the per-pad comparison
drops U2.1-4 from 17.5 % / 9 % to below the KiCad circle-approximation noise; hit test still hits every pad at its
centre on both sides; real-browser crops work/rbv/shots/*_PATCHED_bottom.png. (Cosmetic leftover: the selection
stroke of a custom pad also outlines the anchor circle inside it.)

Smaller items (optional):
- S1 (hardening) write_html: a `</script>` inside any string (net name, value, description) would end the script
  block early. `js = json.dumps(data, separators=(",", ":")).replace("</", "<\\/")` (valid JSON escape). None today.
- S2 not handled, none on the sensor boards (re-checked on the main boards below): primitives with width > 0 or open
  `gr_line` / `gr_arc` primitives (drawn without their width / as zero-area shapes), `rect_delta` trapezoids,
  KiCad 10 `padstack` with a different B.Cu shape, arcs inside `pts`, bezier outlines.
- S3 write_brd closes an outline chain that did not close (`pts.append(pts[0])`) silently; a warning would show a
  broken Edge.Cuts.
- S4 write_text(encoding="ascii") raises on a non-ASCII net / ref name; none today (fine to keep as a hard stop).
- S5 part code: a part with any thru_hole pad is TH (1 / 2). Correct for the format; in OpenBoardView its pins are
  still shown on the mounting side only (see section 1).

### 3. Geometry, sensor boards (method above)

| board | pins (IPC-D-356) | pad instances vs KiCad | > 2 % off | outline symdiff / Hausdorff |
|---|---|---|---|---|
| S206_full | 104/104, 0.78 mil | 109 | U2.1-4 (F1) | 0.020 mm2 / 0.005 mm |
| S206_half | 120/120, 0.72 mil | 123 | U2.1-4 (F2), TP1 (*) | 0.021 / 0.005 |
| S304_full | 131/131, 0.72 mil | 136 | U2.1-4 (F1), TP1-TP17 (*) | 0.020 / 0.005 |
| S304_full_27 | 105/105, 0.78 mil | 107 | none | 0.021 / 0.005 |
| S304_half | 135/135, 0.78 mil | 138 | U2.1-4 (F2), TP1 (*) | 0.019 / 0.005 |

(*) 0.44-0.46 mm round test pads: ours 2.9 % larger in area because KiCad's polygon is a 16-gon INSCRIBED in the circle
(ERROR_INSIDE, max radius = w/2 exactly); not an error of ours. All other pads (rotated 90/180/270/315/295.17, bottom
side, ovals, roundrects, THT on both layers) within 0.6 %. Pad sides: every pad's T / B / * equals KiCad's copper
layer set. Pad counts per (ref, number) equal KiCad's copper pads. Bodies: no fab / courtyard graphics exist on the
sensor boards (KiCad agrees), so every part body is the template's pad-box fallback; it always contains its pads.

### 4. Viewer logic (code read + real browser, app browser pane on work/rbv copies)

- World = KiCad mm, Y down, so the top view is KiCad's top view; bottom = `setTransform(-s, 0, 0, s, ...)`: mirrored
  left-right, Y kept = seen from below. Correct. `fitBox` / `setSide(keep)` use the same sign; the board centre stays.
- Hit test: `toWorld` is the exact inverse of `sx` / `sy` (checked against `ctx.getTransform()`: < 1e-4 px), `inPad`
  rotates by +a = inverse of the drawing's rotate(-a). In the browser: every pad's centre hits that very pad on both
  sides (S206_half: 21 top + 102 bottom incl. THT), and an off-centre point (u = w/3, v = h/5, mapped through the
  drawing transform) of every rect pad hits it too (18 + 93). Raster: no pad has drawn-but-not-clickable area; oval /
  roundrect hit areas are their bounding rects (slightly larger corners: fine).
- Net selection: clicked R1.1 on the bottom of S206_half: panel "/Sensor/CAM_MCLK, 3 pads, 1 via" (R1 bot, U5 top,
  X1 bot); pads of the net pink on this side, the top pad of U5 as a faint pink pad + dashed ring
  (work/rbv/shots/S206_half_net_CAM_MCLK_bottom.jpg); through vias drawn on both sides, the net's vias pink.
  Gap: the dashed rings for the other side are inside `if (ghost)`, so with "other side" unticked the net's pads on
  the other side vanish. Fix (moves the ring block out of the ghost branch):
```diff
--- a/tools/boardview_page.html
+++ b/tools/boardview_page.html
@@ function draw() {
     ctx.globalAlpha = 1;
-    // the selected net's pads on the other side: rings, so they are not missed
-    if (selNet >= 0) netPads[selNet].forEach(i => { ... });
   }
+  // the selected net's pads on the other side: rings, so they are not missed (also with "other side" off)
+  if (selNet >= 0) netPads[selNet].forEach(i => { const p = P[i]; if (!vis(p[4])) { padPath(p); ctx.lineWidth = 2 * px; ctx.strokeStyle = C.sel; ctx.setLineDash([3 * px, 2 * px]); ctx.stroke(); ctx.setLineDash([]); } });
```
  (tested in the scratch copy).
- Labels: refs and pin numbers are drawn after `setTransform(dpr, 0, 0, dpr, 0, 0)` at `sx()` / `sy()`: never
  mirrored (confirmed in bottom-view screenshots).
- Cosmetic, no change needed: THT drill shown as 0.22 x min(w, h) black dot, not the real drill (drill not in the
  data); vias and pads colour by the viewed side; mouseup outside the canvas after a click-without-drag still runs a
  hit test at that point (can clear the selection).

### 3b. Main boards (run after work/schematic/orch/sn1b_shared.out said "ALL DONE 01:44"; boards written 01:28-01:40)

`boardview.py Mosaic Compact Compact_Pro Nano --check --out work/rbv`: every pin matched (269 / 307 / 317 / 312),
0 errors, worst 0.71-0.72 mil; only in IPC-D-356: FID1-6 on Compact / Compact_Pro (excluded on purpose). My private
output is byte-identical to the delivered out/<B>/boardview/ files for all nine boards (so every finding applies to
them), and the patched copy (F1 + F2 + ring fix + S1) writes byte-identical .brd files (the fixes touch only the HTML).

Census (main boards): custom pads Mosaic 4, Compact 9, Compact_Pro 8, Nano 9 (anchor circle, gr_poly width 0;
primitive orientation mixed: 8 / 4 / 2 of them clockwise -> F1); chamfered pads Mosaic 5 (U1.1-4, U4.7), Compact 1
(U4.7), Compact_Pro 1 (U4.7), Nano 4 (U1.1-4, rotated 270) -> F2; padstacks (KiCad 10 `mode custom`) on Mosaic H1.1
(B.Cu 3.5814 vs F.Cu 3.5306 round) and Compact TH1.1 (B.Cu oval 1.496 x 1.339 vs F.Cu 1.575 x 1.361); one non-90
footprint rotation (Compact); fab / courtyard graphics only on Mosaic (48 of 49 parts get a real body); NPTH 8 on
Compact (no copper: skipped); FID1-6 (no net: skipped); Nano Edge.Cuts 15 arcs + 15 lines (one loop, 223 points); no
arcs in pts, no bezier, no trapezoids, no whitespace / non-ASCII / "unconnected-*" nets; grounds: GND everywhere,
Nano also /USB/USB_GND_CONN (a separate net: OpenBoardView colours only "GND", correct).

Per-pad comparison vs KiCad (a 6 um band allowed for KiCad's inscribed arc polygons):

| board | pad instances | off by > 1 % (as delivered) | with the F1 + F2 patch |
|---|---|---|---|
| Mosaic | 270 | U1.1-4 + U4.7 (F2), H1.1 B.Cu (padstack) | H1.1 B.Cu only |
| Compact | 314 | U1.1-4 + L3.1/4/5/8 (F1, L3 at 180 deg), U4.7 (F2), TH1.1 B.Cu (padstack) | TH1.1 B.Cu only |
| Compact_Pro | 324 | L3.1/4/5/8 (F1), U4.7 (F2) | none |
| Nano | 312 | P1.S1 (B.Cu) + P1.S4 (F.Cu) (F1, USB shell pads), U1.1-4 (F2, at 270 deg) | none |

Same band on the sensor boards: only the F1 / F2 pads listed in section 3 (the test-pad circles fall inside the band).
Angles: 0 differences from KiCad on all 1220 main-board pad instances. Hit test: no pad has drawn-but-not-clickable
area. Bodies (Mosaic, the only board with fab / courtyard): bbox of every body = KiCad's fab (else courtyard)
geometry within 0.1 um; every body box contains its pads. Outlines: symdiff 0.019-0.033 mm2, Hausdorff 0.005-0.008 mm
(KiCad's arc polygons). EPCCheck simulation: never flips (Nano: 0 pins outside as written, 10 if flipped).
In the browser (patched Nano): every pad's centre hits that pad, 200 top + 112 bottom; P1 panel lists the real KiCad
pin names A1..B12, S1..S4 with nets.

Padstack pads (Mosaic H1, Compact TH1): the viewer draws the F.Cu shape on both sides; KiCad's B.Cu ring is 25 um
larger (H1) / 40 um smaller (TH1) in radius. Invisible at 1x; per the no-over-polishing rule I propose NO change (if
ever wanted: read `(padstack (layer "B.Cu" (shape) (size)))` and emit a separate B-side pad entry in write_html only).

Extra small items found on the main boards (optional):
- S6 goPart's margin `m = max(w, h) * 1.5 + 1` zooms a large part out to the whole board (Nano P1, 9 mm wide -> 38 mm
  view). E.g. `m = Math.min(Math.max(x1 - x0, y1 - y0) * 1.5, 3) + 1`.
- S7 hovering a part body redraws on every mouse move (`hov` never holds parts, so `same` is false): perf only.

## Verdict

**OK with fixes.** The .brd is right for OpenBoardView in every point checked (headers, counts, codes 1 / 2 / 5 / 10,
pins, nails + probes, UNCONNECTED_NC, GND, outline loops, Y up, EPCCheck never fires) and its pins equal KiCad's
IPC-D-356 on all nine boards. The HTML viewer's transforms, mirror, hit test and labels are right; two real pad-shape
bugs and one visibility gap:
1. F1 custom pads drawn with a hole at the anchor (S206_full, S304_full U2.1-4; Compact U1.1-4, L3.1/4/5/8;
   Compact_Pro L3.1/4/5/8; Nano P1.S1/S4): `as_ccw()` diff above.
2. F2 chamfered pads drawn as full rectangles (S206_half, S304_half U2.1-4; Mosaic U1.1-4, U4.7; Compact U4.7;
   Compact_Pro U4.7; Nano U1.1-4): `chamfered()` + template "poly" diff above.
3. Selected net's other-side rings hidden when "other side" is unticked: ring block out of `if (ghost)` (diff above).
4. (hardening, optional) S1 `</` escape in write_html. Optional / no change: S2-S7, padstack B.Cu sizes.
All four tested together in a scratch copy: --check 0 errors on all nine, .brd unchanged, every remaining pad within
KiCad's approximation except the two padstack rings.

Only a real viewer run can settle:
- OpenBoardView: the file actually opening (my reading of the parser is via a summarising fetch tool, single quoted
  lines, not a full read), the outline drawn as one closed loop, TH parts (J / TH / H) shown on their side only, GND
  pins in the ground colour, UNCONNECTED_NC pins in the NC colour, TP<n> nails shown with probe numbers, pin numbers
  shown as ordinals (letter pads MP / S1.. after the numeric ones).
- FlexBV (closed source, nothing verifiable): plain (not encoded) .brd accepted, empty `str_length:` block accepted,
  codes 1 / 2 / 5 / 10, Y-up orientation and bottom mirroring, multiple-loop outlines (only one loop on our boards).
- Other viewers (e.g. BoardViewer / BVR tools): not checked at all.
