# Firmware-quirk notes on the main boards' schematics (agent sn1, 2026-12-11)

The user's answer 2 after the firmware-vs-PCB pin check: the original design's quirks get a NOTE on the schematics,
no circuit change. Sources: `fw_pins_review_rv1.md`, `rv2`, `rv3`, `fw_pins_1300.md`, `fw_pins_A3.md`,
`fw_pins_r2_*.md`, `fw_pins_names.md` (old letters there: A = Mosaic, B = Compact, C = Compact_Pro, D = Nano).

## Summary

Sheet text notes added on each main board's MCU sheet, in the block that holds the balls ("Straps and unused pins:
U2 unit G", where K6, H6 and G4 sit), as lines along the block's bottom (style 7.2), each naming its ball. Only
`texts:` and the block's frame height changed (the frame grows down into free page space); no symbol, wire, label or
net changed. The right side of unit G has ~1700 mil free beside H6, too narrow for these notes, and K6's side is
full (the GND comb), so the notes sit under the unit, not beside the pin.

| Board | Lines (y, mil) | Notes |
|---|---|---|
| Mosaic | 8000-8800 (frame 4000 -> 5000 tall) | CLK2: the 206-sensor firmwares Mosaic 8.108.1.19, 3.8.1.24; Compact 1.3.0.8 (8 Hz, FF), 4.8.1.7, 4.8.1.9, 4.8.1.20, FF 4.16.1.7 set CLKOUT, a copy of the sensor clock (CLK0) into the tie while streaming. MODE: the same firmwares drive P1_12 (K7, FRAME) as MODE; H6 stays on U2's pull-up against R1: forced PWM, harmless |
| Nano | 8000-8600 (frame 4000 -> 4800) | CLK2: Nano 200 42.32.3.10 (206 sensor) sets CLKOUT; Nano 300 leaves it unused. MODE: Nano 200 drives P1_12 (K7, FRAME) as MODE; H6 on the pull-up: forced PWM, harmless |
| Compact | 8200-9400 (frame 4200 -> 5600) | CLK2: Compact 0.7.0.7 to 1.3.0.8, 4.8.1.x, XR 4.8.2.1, FF 4.16.1.7 set CLKOUT; 0.3.0.1 to 0.6.0.4 leave it unused. U6 RST on P0_1 (G1), pulsed up to 1.3.0.0; from 1.3.0.8 on P1_7 (G4, bare land): no warm reset, U6 still answers on I2C. H6 on GND: Compact Pro and Mosaic 304-sensor firmwares drive it high, should not be loaded |
| Compact_Pro | 7800 (template frame omitted, own frame 4000 tall) | CLK2 tied to GND, unused by its firmwares |

Every board's last line carries "(firmware check 2026-12-10)". Exact texts: the four
`<Board>/decisions/schematic/sheets/mcu.yaml` files (with a source comment above the lines).

Checks (private builds, `tools/sch.py <B> --work sn1` + `tools/schcheck.py <B> --work sn1`), against a baseline
build of the unchanged YAMLs made first:

| Board | sch.py | ERC | Parity | Netlist (pad sets / names) | Lint | Texts |
|---|---|---|---|---|---|---|
| Mosaic | 0 errors, 0 warnings | 8, all accepted, 0 left (same) | 23 known, 0 left (same) | 67 / 67 same, 0 names differ (same) | 0 | 705 -> 710 |
| Compact | 0 / 0 | 5 accepted, 0 left (same) | 46 known, 0 left (same) | 53 / 53 same (same) | 0 | 839 -> 846 |
| Compact_Pro | 0 / 0 | 8 accepted, 0 left (same) | 36 known, 0 left (same) | 68 / 68 same (same) | 0 | 811 -> 812 |
| Nano | 0 / 0 | 10 accepted, 0 left (same) | 39 known, 0 left (same) | 70 / 70 same (same) | 0 | 807 -> 811 |

Pair projects (the notes reach the Mosaic and Nano sheets in them): each built with `sch.py --pair <P> --work sn1`
(one after the other into `work/pairs/sn1/`) and checked against the published `out/pairs/<P>`: S206_full+Mosaic,
S206_half+Mosaic, S304_full+Mosaic, S304_half+Mosaic, S304_full_27+Nano all equal to the published results (0
unexplained, ERC 0 left), drawing lint 0 on all five.

**For the orchestrator to rebuild:** `out/Mosaic`, `out/Compact`, `out/Compact_Pro`, `out/Nano` (schematic only:
no part, net or PCB change, so no draw.py / fab.py run), the five pair projects (`--pair ... --publish`), and the
schematic review pages (`out/review_sch_<B>`, `out/review_sch_<pair>`) if they are kept current.

Points for the orchestrator:
- **Nano's MODE**: `fw_pins_r2_pro_49x_nano200.md` says H6 untouched leaves "U4 in power-save mode through R1";
  rv2 item 1 (Mosaic, same circuit: R1 237k, H6 untouched, P1_10's reset pull-up on) found the pull-up wins
  (~0.8 x VDDIO, forced PWM). Nano's R1 is 237k too (`fw_pins_D.md`), so the note follows rv2 and the brief.
- **Compact's H6 line** names the Compact Pro firmwares (4.18.2.0, 4.9.x, 1.0.3.x: rv1 5.4, r2_pro_49x, r2_pro_103x Q1)
  and the Mosaic 304-sensor ones (2.27.1.33, 10.9.1.31, 4.218.1.15, 10.109.1.15, 3.10.1.25: MODE on P1_10, fw_pins_A1 /
  A2 / A3; fwA3: they "would run on B / C as well"). Not the Mosaic 206-sensor ones (they drive P1_12). Nano 300 has
  the same buck code as 4.18.2.0 but no report checks it on Compact, so it is not named.
- **XR 4.8.2.1 on Mosaic**: its pin code (= 4.8.1.x) has the 603 arm, but no report assigns it to Mosaic, so the
  Mosaic list leaves it out.
- The template `mcu_gpio`'s `straps_frame` is now omitted by all four boards (Compact_Pro drew it 4000 tall); its
  header comment ("A, B, D ... omit it") is stale. Not changed (template untouched).
- The existing template line "Unused, tied to GND as built: ADC0_0 to ADC0_3, CLK2 (CLK2 resets as an output)" and
  Compact's "Unused, tied to GND as built: P1_10" are kept; the new lines follow them.

## Progress

1. Facts per board from the reports: done
2. Baseline builds (`--work sn1`, current YAMLs) + schcheck: done (all clean)
3. Note texts and places per board: done (block notes under unit G, <= 100 characters a line)
4. Edit the four `mcu.yaml`: done
5. Rebuild `--work sn1` + schcheck: done (ERC / parity / netlist unchanged, lint 0)
6. Pair projects: done (5 pairs built with `--work sn1`, same results as published, lint 0)
7. Summary: done

## Where I am

Done (2026-12-11). Scratch (renders, check logs): the session scratchpad only; nothing else written outside the four
sheet YAMLs, `work/<B>/schematic/sn1/`, `work/pairs/sn1/` and this file. No commits.
