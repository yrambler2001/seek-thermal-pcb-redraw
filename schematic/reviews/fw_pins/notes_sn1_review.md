# Review of sn1's firmware-quirk notes (reviewer rsn1, 2026-12-11)

Scope: the new `texts:` lines (and frame changes) in the four main boards' `decisions/schematic/sheets/mcu.yaml`
(Mosaic = A, Compact = B, Compact_Pro = C, Nano = D), sn1's report `notes_sn1.md`, private builds
`work/<Board>/schematic/sn1/`. Reviewer only: no YAML edits, no commits; proposed fixes as exact replacement text.
Scratch: `work/rsn1/`.

## Plan

1. Facts: check every claim in every new line against the fw_pins reports / FIRMWARE.md (CLK2 = CLKOUT lists,
   P1_12 = MODE lists, Compact U6 reset G1 / G4, H6-high firmwares vs Compact's GND tie), with report lines.
2. Nano MODE conflict (r2_pro_49x_nano200 "power save through R1" vs rv2 "pull-up wins"): decide from R1 value /
   net on Nano vs Mosaic, LPC4330 P1_10 reset state + pull-up strength, buck MODE threshold (datasheets/).
3. Layout: render each board's MCU sheet from `work/<Board>/schematic/sn1/` into `work/rsn1/`, check overlap /
   frame / page / 1x readability.
4. Wording: plain, short, no provenance phrases, no paths / usernames in schematic text.
5. Verdict.

## Progress

- Step 1 (facts): done, see Findings 1.
- Step 2 (Nano MODE conflict): done, see Findings 2.
- Step 3 (layout): done, see Findings 3.
- Step 4 (wording): done, see Findings 4.
- Step 5 (verdict): done.

## Findings

### 1. Facts (every new line against the reports)

Report names below are in `schematic/reviews/fw_pins/`; r2_ = fw_pins_r2_; line numbers as of 2026-12-11.

**CLK2 (K6) = CLKOUT.**
- Mosaic list (8.108.1.19, 3.8.1.24; Compact 1.3.0.8 8 Hz + FF, 4.8.1.7 / .9 / .20, FF 4.16.1.7): rv2 items 1-2
  (lines 17, 102-124: 8hz SFSCLK_2 = 0x19, BASE_OUT = the 60 MHz MCLK while streaming); fw_pins_A3 6.1 (lines 38,
  388-393: 3.8.1.24); r2_compact_13x_ff lines 14, 39, 226, 240, 259 (1.3.0.8 8 Hz / FF, FF 4.16.1.7 on A + S206_full);
  r2_compact_48x lines 12-14, 216-221 (4.8.1.x on A). Not over-inclusive: the 304 builds never write SFSCLK2 (rv2
  lines 17, 125-127: ff, 9hz, 4.218, 10.109; fw_pins_A3 line 256: 3.10.1.25 "CLK2 never written").
  Completeness: XR 4.8.2.1 is left out. FIRMWARE.md b1 / b2 (lines 241-242) list XR among the firmwares LIVE on
  Mosaic; fw_pins_B line 110 ("The only other XR model is 603") and r2_compact_48x line 16 ("All three are xr's pin
  code") make XR on Mosaic the same as 4.8.1.x on Mosaic. The map (FIRMWARE.md row 35) files XR as "(also Mosaic)" =
  not this board's firmware, which sn1 followed. Minor; optional fix F3.
- Compact list (0.7.0.7 to 1.3.0.8, 4.8.1.x, XR 4.8.2.1, FF 4.16.1.7; 0.3.0.1 to 0.6.0.4 unused): r2_compact_0b lines
  31, 277, 329 (0.7.0.7-0.9.0.6); r2_compact_0c lines 36, 250-251 (0.9.0.7-1.2.0.0); fw_pins_1300 lines 24, 360
  (1.3.0.0); r2_compact_13x_ff line 226 (1.3.0.8, FF 1.3.0.8, FF 4.16.1.7); r2_compact_48x line 295 (4.8.1.x = XR);
  fw_pins_B line 302 + rv1 item 1 lines 14-17 (XR). Unused: r2_compact_0a lines 33, 201, 250, 300, 425 (all five
  never write SFSCLK2). Complete and exact. "0.7.0.7 to 1.3.0.8" covers FF 1.3.0.8 only by its version number, while
  the Mosaic line names "(8 Hz, FF)": optional clarity fix F4.
- Nano (Nano 200 sets CLKOUT; Nano 300 unused): r2_pro_49x_nano200 lines 41, 313, 390; rv1 item 1 lines 17-18
  ("nano300 never write SFSCLK2"); fw_pins_D line 378. Correct. The Compact Pro builds, which would also run on Nano,
  never write it either, so nothing is missing.
- Compact_Pro (unused by its firmwares): rv1 item 1 line 17 (4.18.2.0); r2_pro_49x_nano200 line 390 (4.9.1.15,
  4.9.2.0); r2_pro_103x line 309 (1.0.3.0, 1.0.3.2); fw_pins_C lines 313, 370. Correct.
- "a copy of the sensor clock (CLK0)": rv1 item 1 line 15 ("the same clock as CAM_MCLK on CLK0"), rv2 line 123.
  Correct.

**P1_12 (K7) driven as the buck MODE; H6 left on its reset pull-up (Mosaic, Nano).**
- Mosaic: 8.108.1.19: rv2 item 1 (lines 16, 83-95: P1_10 never written on 603, MODE at the pull-up against R1 237k =
  HIGH, forced PWM), fw_pins_A1 lines 31-33, 448; 3.8.1.24: fw_pins_A3 lines 35-37, 227, 403-404; 1.3.0.8 / FF / FF
  4.16.1.7: r2_compact_13x_ff lines 40-42, 222; 4.8.1.x: r2_compact_48x lines 216-218 ("A's buck stays at P1_10's
  reset pull-up against R1 237k (forced PWM)"). K7 = FRAME on Mosaic: `Mosaic/decisions/nets.yaml` line 23. Correct.
- Nano: Nano 200: r2_pro_49x_nano200 lines 39, 311-312 (K7 driven as MODE, H6 never touched). K7 = FRAME on Nano:
  `Nano/decisions/nets.yaml` line 23. The level claim: section 2.

**Compact's U6 reset.** U6.RST (`CP_RST`) = U2.G1 (`Compact/decisions/nets.yaml` line 30); G1 is in U2 unit 5 = E
(`family.kicad_sym` of the build). Pulsed on G1 up to 1.3.0.0: r2_compact_0a lines 196-197, 245 (0.3.0.1-0.6.0.4:
pulse, then held HIGH), r2_compact_0b / 0c (as 1.3.0.0), fw_pins_1300; FIRMWARE.md b3 lines 262-263. From 1.3.0.8 on
P1_7 (G4): r2_compact_13x_ff lines 36-38; r2_compact_48x line 30; rv1 item 3 line 26; FIRMWARE.md b3. G4 joins
nothing on Compact (`Compact/decisions/nets.yaml` line 14). "no warm reset but still answers on I2C":
r2_compact_13x_ff lines 36-37, FIRMWARE.md line 264. Correct.

**H6 driven high into Compact's GND tie.** Compact Pro 4.18.2.0 / 4.9.x / 1.0.3.x: rv1 5.4 (lines 32, 262-274),
r2_pro_49x_nano200 line 184, r2_pro_103x (1.3 / Q1). The Mosaic 304 builds (2.27.1.33, 10.9.1.31, 4.218.1.15,
10.109.1.15, 3.10.1.25) drive H6 from `apply_power_mode` with no model gate: fw_pins_A1 line 448, fw_pins_A2 lines
174, 362, fw_pins_A3 lines 141, 242, 403; FIRMWARE.md b4 (lines 244, 267-270). Not over-inclusive: the Mosaic 206
builds only read H6 as a 297 revision strap (r2_compact_48x line 173, rv1 line 31). Nano 300 also drives H6
(fw_pins_D line 369), but no report checks it on a 297 board and FIRMWARE.md b4 does not list it, so leaving it out
is right.

### 2. Nano's MODE with Nano 200: rv2 is right, the n200 report is wrong; the note stays

Evidence:
- Same circuit on both boards: `BUCK_MODE` = U4.2 (TPS62590 MODE) + U2.H6 + R1, R1 237k to GND (Nano
  `nets.yaml` line 40, `parts/bottom.yaml` R1 237k ERJ-2RKF2373X; Mosaic `nets.yaml` line 31, `parts.yaml` line 47,
  237k). VDD(IO) = 2.28 V on both (R19 665k / R24 237k; Nano `nets.yaml` line 16).
- LPC4330 datasheet (`datasheets/LPC4330/LPC4350_30_20_10.pdf`, Table 3, TFBGA100 ball H6 = P1_10): reset state
  "N; PU" = input buffer off, **pull-up enabled** (footnote [1]: "weak pull-up resistor pulls up pin to VDDIO").
  Table 10, standard I/O pins: Ipu = 62 uA typ at VI = 0 V (VDD(IO) = 3.3 V; no min given), i.e. about 53k.
- Nano 200 never writes SFSP1_10 or GPIO1[3] (r2_pro_49x_nano200 line 312: "never touched"; its bootloader = Nano
  300's, SPIFI pins only), so H6 stays in that reset state all run.
- TPS62590 (`datasheets/TPS62590/tps62590.pdf`, Electrical Characteristics): MODE VIH min **1.0 V**, VIL max 0.4 V
  (VIN 2.5-5.5 V; VIN here = VBUS), input bias <= 1 uA; "MODE pin = High forces ... fixed-frequency PWM".
- Divider: with the typical pull-up (~53k at 3.3 V, weaker at 2.28 V, say 53-100k) MODE = 2.28 x 237 / (237 + Rpu)
  = 1.6-1.9 V. It would take an effective pull-up above ~300k (a sixth of the typical current) to fall below 1.0 V.
  So MODE reads HIGH: forced PWM, exactly as rv2 item 1 (rv2 lines 90-95) found for Mosaic.
- The n200 report (lines 40, 312, 340-341) says "R1 holds power-save mode" without weighing the reset pull-up; its own
  "never touched" puts the pull-up on. The n200 statement is the wrong one.

Decision: the Nano note ("H6 stays on U2's internal pull-up against R1: forced PWM, harmless") is right; no change to
its substance. For the orchestrator (not sn1's diff): r2_pro_49x_nano200 lines 40 / 312 / 341 and FIRMWARE.md b2
("leaves the TPS62590's MODE to its resistors (not controlled)", line 259) could get a one-line correction pointing to
rv2 item 1. Related, outside sn1's diff: the Power sheet's template note (`schematic_common/templates/buck_tps62590.yaml`
line 87) "R1 holds MODE low (power save) until U2 drives BUCK_MODE high (forced PWM)" reads as if MODE were low while
U2 does not drive it; on Mosaic and Nano with the 206 firmwares (and on every board in U2's reset state) U2's reset
pull-up beats R1. Not a blocker for these notes; flagged as F6.

### 3. Layout (renders of the private builds)

`kicad-cli sch export pdf` of `work/<Board>/schematic/sn1/<Board>.kicad_sch` -> `work/rsn1/<Board>/<Board>.pdf`, MCU
= page 3 on all four, rendered with pdftoppm at 100 dpi (`mcu100-3.png`, the whole A3 page) and 200 dpi
(`mcu200-3.png`; crops `straps200.png` for Compact and Mosaic). Also the pair S304_half_Mosaic from
`work/pairs/sn1/` (page 9, `work/rsn1/pair/mcu100-09.png`): the same sheet, the same picture.

| Board | Frame (mil) | Note lines | Result |
|---|---|---|---|
| Mosaic | 4000 -> 5000 tall, bottom y 9000 | 8000-8800, last 200 above the frame line | inside the frame, no overlap, page free below; readable at 1x |
| Compact | 4200 -> 5600, bottom y 9600 | 8200-9400 | the same; the frame ends well above the title block (which starts at x ~11800) |
| Compact_Pro | template frame omitted, own frame 4000 (was 3800), same title, one frame drawn | 7800 | the same |
| Nano | 4000 -> 4800, bottom y 8800 | 8000-8600 | the same |

Spacing 200 mil, 50 mil text, left edge x 900 as the lines above (style 7.1 / 7.2). Every line <= 100 characters
(longest: Compact's first, exactly 100). Nothing to fix in the layout.

### 4. Wording

- **"(firmware check 2026-12-10)"** at the end of each board's last note line is a source / date tag. Style 7.2
  (DRAFTING.md line 1100: "No history, no sources (they stay in the decision file's `note:`)") and the brief ("no
  provenance in schematic text") exclude it; no other schematic text on any sheet carries a date. The YAML comments
  above the lines already keep the sources. **Must go: F1.**
- No "the user's word", no paths, no usernames in any schematic text (the "user's answer 2" phrases are YAML comments
  only). OK.
- "a bare land here" (Compact): understandable, but the sheet says "open" for the same thing elsewhere ("P6_0 ... all
  open"); "open here" is plainer. Optional F5.
- The notes wrap one sentence over two or three text items (7.2 asks for one line each of <= 100 characters). There
  is a precedent (S304_full_27 root sheet), they read fine at 1x, and shortening them further would lose the version
  lists. Accepted, no fix.
- Compact_Pro's line mostly repeats the template line two lines above ("Unused, tied to GND as built: ... CLK2"); its
  only new fact is "unused by its firmwares". Harmless, kept for symmetry with the other three boards. No fix.

## Fixes (exact replacement text)

Required:
- **F1** (all four boards, drop the source tag):
  - `Mosaic/decisions/schematic/sheets/mcu.yaml`, line at [900, 8800]:
    `H6 stays on U2's internal pull-up against R1: forced PWM, harmless.`
  - `Nano/decisions/schematic/sheets/mcu.yaml`, line at [900, 8600]:
    `H6 stays on U2's internal pull-up against R1: forced PWM, harmless.`
  - `Compact/decisions/schematic/sheets/mcu.yaml`, line at [900, 9400]:
    `should not be loaded on this board.`
  - `Compact_Pro/decisions/schematic/sheets/mcu.yaml`, line at [900, 7800]:
    `As built: CLK2 (K6) tied to GND, unused by its firmwares.`

Optional (recommended F3, the rest at the orchestrator's choice):
- **F3** (Mosaic, completeness against FIRMWARE.md b1 / b2: add XR 4.8.2.1, which runs the same pin code on 603):
  - line at [900, 8000]: `As built: CLK2 (K6) tied to GND. The 206-sensor firmwares that run here set CLK2 to CLKOUT:`
    (91 characters)
  - line at [900, 8200]: `Mosaic 8.108.1.19, 3.8.1.24; Compact 1.3.0.8 (8 Hz, FF), 4.8.1.x, XR 4.8.2.1, FF 4.16.1.7.`
    (90 characters)
  - and in the YAML comment above them add "XR 4.8.2.1: fw_pins_B line 110 (603 arm), r2_compact_48x line 16 (= 4.8.1.x
    pin code), FIRMWARE.md b1 / b2".
  If the map's "(also Mosaic)" reading is preferred (XR not this board's firmware), leave the two lines as they are.
- **F4** (Compact, "0.7.0.7 to 1.3.0.8" and FF 1.3.0.8): no change needed; the range covers FF 1.3.0.8 by version
  number. Listed only because the Mosaic line spells out "(8 Hz, FF)".
- **F5** (Compact, line at [900, 9000]): `pulse P1_7 (G4, open here): U6 gets no warm reset but still answers on I2C.`
- **F6** (outside sn1's diff, for the orchestrator): `schematic_common/templates/buck_tps62590.yaml` line 87, "R1
  holds MODE low (power save) until U2 drives BUCK_MODE high (forced PWM)", disagrees with the new MCU notes on
  Mosaic and Nano: while U2's H6 is untouched (reset state, pull-up on), MODE reads HIGH. A possible text, if the
  user wants it changed: `R1 pulls MODE low (power save) while U2 is unpowered; U2's reset pull-up or drive sets it after`
  (it is a template line on four boards: a separate decision).
- **F7** (documentation, for the orchestrator): r2_pro_49x_nano200 lines 40, 312, 341 ("power-save mode through R1")
  and FIRMWARE.md b2 line 259 ("leaves the TPS62590's MODE to its resistors (not controlled)") could point to rv2 item
  1 / this review section 2: MODE sits HIGH on the pull-up, forced PWM.

## Verdict

**OK with fixes**: F1 (required: drop "(firmware check 2026-12-10)" from the four last lines). F3 recommended, F5
optional; F6 / F7 are outside sn1's diff. All facts check out against the reports; the Nano MODE note is right (rv2's
reading, section 2); the layout is clean on all four sheets and in the pair project.

## Where I am

Done (2026-12-11). Scratch: `work/rsn1/` (PDFs, page renders, crops, datasheet text extracts `ds/`, `crop.py`).
Nothing else written; no YAML edited, no build run, no commit.

## Follow-up (applied fixes), 2026-12-11

Checked on renders of the **published** files: `kicad-cli sch export pdf` of `out/<Board>/<Board>.kicad_sch` ->
`work/rsn1/pub/<Board>/` (Power = page 2, MCU = page 3; 100 / 200 dpi PNGs; tiles `pub/mcu4.png`, `pub/buck3.png`).
No YAML edited, no build, no commit.

**(a) MCU notes.** All four sheets read exactly as proposed: F1 (no "(firmware check ...)" anywhere: 0 hits in the
four PDFs), F3 (Mosaic: "... that run here ...", "... 4.8.1.x, XR 4.8.2.1, FF 4.16.1.7."), F5 (Compact: "G4, open
here"). Frames unchanged (Mosaic 5000, Compact 5600, Compact_Pro 4000, Nano 4800 tall); every line inside its frame,
no overlap, readable at 1x. The five new pair projects (`out/pairs/S206_full_Mosaic`, `S206_half_Mosaic`,
`S304_full_Mosaic`, `S304_half_Mosaic`, `S304_full_27_Nano`) carry the same MCU and Power texts. (The old letter
trees `out/A` .. `out/D` and `out/pairs/*_A` / `*_D` still hold the old texts: they are the S11 trees awaiting
deletion, not rebuilt.)

**(b) The buck line** "R1 pulls MODE low (power save) if BUCK_MODE floats; U2 high or its pull-up: forced PWM"
(86 characters). On all four Power sheets it sits at the template's place under the buck circuit, inside the "Buck
converter" frame, clear of R1 / U4 / R24 and of the VDD formula line below it; nothing overlaps, page OK, readable at
1x. Facts per board (TPS62590 MODE VIH 1.0 V; LPC4330 Table 3: both P1_10 / H6 and P1_12 / K7 reset to "N; PU",
pull-up on):

| Board | BUCK_MODE ball (nets.yaml) | R1 | Pull-up vs R1 at VDD 2.28 V (typ.) | Floats when | Holds? |
|---|---|---|---|---|---|
| Mosaic | H6 (P1_10) | 237k | ~1.6-1.9 V: high | a firmware leaves it a no-pull input (none of Mosaic's own do) | yes |
| Compact | **K7 (P1_12)**; H6 is on GND | 237k | ~1.6-1.9 V: high (0.3.0.1 / 0.5.0.2 never touch K7: forced PWM) | 1.3.0.0 and its forks after each capture stop (c1: DIR bit cleared, SCU 0x10 no pull -> R1 low) | yes; "U2" is right because the line names the net, not a ball |
| Compact_Pro | H6 (P1_10) | **100k** | ~1.5 V: high (needs an effective pull-up below ~128k; typical ~53-100k) | not by its firmwares (they drive H6 from app_init's first power-mode call) | yes, thinner margin, only in the reset / boot window |
| Nano | H6 (P1_10) | 237k | ~1.6-1.9 V: high | not by Nano 200 / 300 | yes |

So the line is right on every board that uses the template. One omission, not an error: it does not say that U2
driving MODE low gives power save (the H6 / K7 firmwares do that in their run and sleep modes). Optional, same
length class, if the orchestrator wants it complete:
`U2 low, or R1 if BUCK_MODE floats: power save; U2 high or its reset pull-up: forced PWM` (87 characters).
The template's YAML comment says "R1 (237k)"; on Compact_Pro R1 is 100k (comment only; optional: "R1 (237k; 100k on
Compact_Pro)").

**(c) F7 doc edits.** FIRMWARE.md b2 now says H6's reset pull-up wins over R1, MODE ~1.6-1.9 V, forced PWM, with the
source; it reads correctly (b2 concerns Mosaic and Nano, both R1 237k). `fw_pins_r2_pro_49x_nano200.md` lines 40,
312, 341 keep the original sentence and append a dated "[Corrected 2026-12-11 ...]" note with the right conclusion:
clear, and right for a dated record.

**Verdict (follow-up): OK.** All applied fixes are as proposed and fit; the new buck line is correct on Mosaic,
Compact (MODE on K7), Compact_Pro (R1 100k) and Nano. Optional only: the fuller buck line above, and the "100k on
Compact_Pro" in the template comment.
