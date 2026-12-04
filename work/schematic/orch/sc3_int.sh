#!/bin/sh
# Phase 3 integration: each sensor board's real decisions (all drafters' sheets) built into work/<B>/schematic/int,
# checked (ERC / parity / netlist / lint), rendered at 150 dpi into work/schematic/sc3int. Run from the project root.
# Usage: sh work/schematic/orch/sc3_int.sh [BOARD ...]   (default: all five)
PY=.venv/Scripts/python.exe
L=work/schematic/orch
O=work/schematic/sc3int
CLI="/c/Program Files/KiCad/10.0/bin/kicad-cli.exe"
mkdir -p $O
B="$*"; [ -z "$B" ] && B="S206_full S206_half S304_full S304_half S304_full_27"
for b in $B; do
  $PY tools/sch.py $b --work int > $L/sc3_int_$b.log 2>&1; echo "sch $b exit $?: $(grep -E '^== ' $L/sc3_int_$b.log)"
  $PY tools/schcheck.py $b --work int > $L/sc3_check_$b.log 2>&1; echo "schcheck $b exit $?"
  grep -E "^ERC|^Parity|^Netlist|^Drawing|  names" $L/sc3_check_$b.log
  rm -f $O/${b}_int*.png
  "$CLI" sch export pdf work/$b/schematic/int/$b.kicad_sch -o $O/${b}_int.pdf > /dev/null 2>&1
  pdftoppm -r 150 -png $O/${b}_int.pdf $O/${b}_int
done
echo ALL DONE
