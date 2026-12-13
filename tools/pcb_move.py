"""pcb_move.py -- the restructure of 2026-12-13 (the owner): the boards' SOURCE folders move into pcb/, the docs into
docs/. A pure move: no board name changes, every generated file comes out the same.

  <board>/          ->  pcb/<board>/            the nine boards (schematic/output_layout.yaml `boards`, less selftest)
  sensors_common/   ->  pcb/sensors_common/     the sensor boards reach its models as ../sensors_common/... (both move)
  README.md         ->  docs/METHOD.md          the method, conventions, decision-file fields, tools, process checklist
                                                and board Mosaic_PCB604_REV_B's record (a new short public README.md at
                                                the root is the orchestrator's, after commit 3)
  DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md  ->  docs/
  selftest/ stays at the root: the tools' self-test board, not one of the owner's PCBs; self-contained (no path to or
  from a board folder; its photos at ../../ stay valid); the tools reach it through tools/paths.py ROOT_BOARDS.
Everything else stays: tools/, schematic/, schematic_common/, datasheets/, photo/, output/ (its layout comes from
schematic/output_layout.yaml; its entries for the removed output/answered/ and the old output/user/ items go),
work/<board>/. The links to the removed output/answered/ pages and output/user/ files become plain text.

Modes (from the project root; work/pcbmove/ holds the plan, logs and the snapshot: git-ignored):
  pcb_move.py                      dry run AT BASE: every move and edit planned, written to work/pcbmove/plan.yaml +
                                   plan.md (counts per rule, per file, what is kept and why); changes nothing
  pcb_move.py --apply-moves PLAN   HEAD = the plan's BASE, no tracked changes: `git mv` of the ten folders into pcb/
                                   and the five docs into docs/; read-back: the tracked count of each new place = the
                                   plan's, the old place gone -> commit 1 (moves only)
  pcb_move.py --apply-edits PLAN   HEAD = BASE + the moves: the tools (tools/paths.py board_dir() and its users), the
                                   board files (inputs.yaml photo paths one more ../, YAML comments), the maps' comments,
                                   .gitignore; read-back per file (exactly the planned text; YAML data unchanged except
                                   the planned paths; Python compiles) -> commit 2
  pcb_move.py --apply-docs PLAN    the .md docs (docs/, board READMEs, models/INDEX.md, ...) + the layout note in each
                                   -> commit 3
  pcb_move.py --scan [PLAN]        after the three: (1) no root-relative path to an old board-folder place, no root doc
                                   name without docs/, no output/answered/ or old output/user/ link left outside the
                                   kept classes; (2) the tools: no ROOT / <board> left; (3) every inputs.yaml photo of
                                   every board resolves (fa.Board.photo_path) to the same file as at BASE, every 3D model
                                   file of every board resolves; (4) the moved docs' relative links resolve; (5)
                                   .gitignore: every tracked model file not ignored, probes ignored; (6) the folders;
                                   exit 1 on any problem
  pcb_move.py --snapshot DIR --logs LOGS --tag TAG
                                   BEFORE the move (at BASE): tools/rename_check.py's snapshot of the shared builds
                                   (readback / DRC, schematics + netlists, fab sets, boardviews, pairs, the run's logs)
                                   with every board mapped to itself (the current nine boards; rename_check.py is not
                                   changed: its names class and source-folder reads are replaced here)
  pcb_move.py --check --before DIR --logs LOGS --tag TAG [--report FILE] [--jobs N]
                                   AFTER the rebuild: rename_check.py V4-V10 against the snapshot (samecopper x 27,
                                   draw / schematic / pair / fab / boardview / review log lines, schematic files,
                                   netlists, fab sets); the only mapping: a log line of the tree before the move names
                                   <B>/decisions/..., after it pcb/<B>/decisions/... (sch.py / schcheck.py print source
                                   paths). In parallel by default: one part per board + pairs / pages + self-test, up to
                                   --jobs at once (the CPU count), joined into one report

Rules (plan.md counts them):
  MV    git mv of a folder / a doc
  IN    inputs.yaml `file:` (relative to the board folder) whose target lies outside the moved folders: one more ../
  REL   a relative path in a moved .md / YAML comment that resolves from its folder to a place outside the moved
        folders: one more ../ (one that does not resolve from its folder follows the docs' root-relative convention:
        kept, listed)
  SRC   a root-relative path into a moved folder (<board>/<entry>... or a folder mention <board>/): pcb/ in front
  PH    a placeholder path (<B>/decisions, <board>/models, BOARD/inputs.yaml ...): pcb/ in front
  DOCN  a root doc named from the project root (`SENSORS.md`, `DRAFTING.md` ...): docs/ in front; README.md, "the
        top-level README.md", "top README" -> docs/METHOD.md; README "<section>" -> docs/METHOD.md "<section>" where
        the section is the method doc's (not the board's own README's: those stay, listed)
  ANS   a link to a removed output/answered/ page or old output/user/ file -> plain text "(answered page, removed
        2026-12-13)" in the sentence; output/user/<board> draw/ (kicad_import.py's drawing copies) stays
  GI    .gitignore's model patterns */models/... -> pcb/*/models/...
  CODE  the tool edits written out below (each with its reason)
  DOC   the hand-written doc edits below
  NOTE  the layout note in each changed doc (the new layout only, no old names)
Kept (never changed, counted): review reports, the finished renames' maps, netlist readings, the finished migration
tools, YAML scalars (emitted texts must stay for identical outputs; notes / sources are dated records), the
footprint_dirs value (relative to pcb/ now), old board letters / names (not matched at all).
"""
from __future__ import annotations

import argparse
import bisect
import datetime
import difflib
import hashlib
import io
import json
import os
import re
import subprocess
import sys
import tokenize
from collections import Counter, defaultdict
from pathlib import Path

import yaml

TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parent
sys.path.insert(0, str(TOOLS))
import paths  # noqa: E402

PCB = "pcb"                        # the new parent folder (tools/paths.py PCB_DIR after --apply-edits)
STAY = ("selftest",)               # boards whose folder stays at the root
SHARED = ("sensors_common",)       # moves with the boards
OUT_DIR = "work/pcbmove"
DATE = "2026-12-13"
TEXT_SUFFIXES = {".md", ".yaml", ".yml", ".py", ".txt", ".html", ".sh", ".csv", ".json", ".toml", ".cfg", ".ini"}
TEXT_NAMES = {".gitignore", ".gitattributes"}

KEEP_FILES = [  # (path regex at BASE or after the move, class): no rule touches them (CODE edits still apply)
    (r"(^|/)reviews/", "review report (dated record)"),
    (r"^schematic/rename/", "the finished renames' decisions / maps (records)"),
    (rf"^({PCB}/)?[^/]+/netlist/", "netlist reading (record)"),
    (r"^tools/(board_rename|sensor_rename|camera_rename|output_layout|rename_check)\.py$",
     "finished migration / rename-check tool (history: acts on the tree of its own BASE; pcb_move.py --snapshot / "
     "--check drive rename_check.py from outside)"),
    (r"^tools/pcb_move\.py$", "this tool (names the old places by design)"),
    (r"^tools/publish_export\.py$", "publish_export.py: its own-model check TRACKED_MODEL `(?:^|/)models/...` matches "
     "any folder depth (pcb/<board>/models/ too: no edit); its texts name the models folders generically (being "
     "extended in parallel, 2026-12-13)"),
]
KEEP_SPANS = [  # (regex, class): matches inside are kept
    (re.compile(r"footprint_dirs:\s*\[sensors_common/footprints\]"),
     "the footprint_dirs value (relative to pcb/ from now on: unchanged)"),
]

DOC_DIR = "docs"
DOC_MOVES = {"README.md": "docs/METHOD.md", "DRAFTING.md": "docs/DRAFTING.md", "SCHEMATIC.md": "docs/SCHEMATIC.md",
             "SENSORS.md": "docs/SENSORS.md", "FIRMWARE.md": "docs/FIRMWARE.md"}
METHOD = DOC_MOVES["README.md"]
NOTE = (
    "> Layout (2026-12-13): the boards' source folders are `pcb/<board>/` (inputs.yaml, decisions/, netlist/, reviews/,\n"
    "> models/, README.md) and `pcb/sensors_common/`; the docs are in `docs/` (METHOD.md: the method, conventions,\n"
    "> tools and board Mosaic_PCB604_REV_B's record; DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md); generated\n"
    "> files go to `output/` and `work/<board>/`; `selftest/`, `tools/`, `schematic/`, `schematic_common/`,\n"
    "> `datasheets/` and `photo/` are at the root (tools/paths.py `board_dir`). The review reports keep the paths of\n"
    "> their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`, README.md = docs/METHOD.md).")
NOTE_MARK = "> Layout (2026-12-13): the boards' source folders are `pcb/<board>/`"
# the old note line of 2026-12-12 naming the removed folders (in every doc that carries that note)
ANSNOTE_OLD = "the answered pages in\n> `output/answered/`, the user's files in `output/user/`."
ANSNOTE_NEW = "the user's drawing copies in\n> `output/user/<board> draw/` (the rest removed 2026-12-13)."
LIVE_USER = re.compile(r"^output[/\\]user[/\\]<[A-Za-z]+> draw[/\\]?$")   # kicad_import.py's copies: a live place

# ------------------------------------------------------------------------------------------- the tool edits (CODE)
# old -> new on the CR-free text; `count` = how often `old` must occur (all are replaced); every `old` is checked.
CODE = [
    # tools/paths.py: the one place that knows where a board's source folder is
    {"path": "tools/paths.py", "why": "docstring: board_dir() and the source folders",
     "old": "  out_root(), is_output(p), rel(p)\n\nFor shell scripts:",
     "new": "  out_root(), is_output(p), rel(p)\n\n"
            "The boards' SOURCE folders (tracked: inputs.yaml, decisions/, netlist/, reviews/, models/) are not generated:\n"
            "  board_dir(B)                 pcb/<B>/ (PCB_ROOT = <project>/pcb, the owner's layout of 2026-12-13; the shared\n"
            "                               pcb/sensors_common/ beside them); the tools' self-test board stays at the root\n"
            "                               (ROOT_BOARDS: selftest/); a name with a path separator = a folder relative to\n"
            "                               the project root, taken as it is (a copy of a board folder: rename.py --dir)\n\n"
            "For shell scripts:"},
    {"path": "tools/paths.py", "why": "PCB_DIR / PCB_ROOT / ROOT_BOARDS: a later move of the source folders = one line",
     "old": 'KICAD_CLI = KICAD_DIR / "bin" / "kicad-cli.exe"\n',
     "new": 'KICAD_CLI = KICAD_DIR / "bin" / "kicad-cli.exe"\n'
            "# the boards' source folders (tracked): pcb/<board>/ and pcb/sensors_common/ (the owner, 2026-12-13; moved by\n"
            "# tools/pcb_move.py); board_dir() is the only place that joins them, so a later move is this one line\n"
            'PCB_DIR = "pcb"\n'
            "PCB_ROOT = ROOT / PCB_DIR\n"
            'ROOT_BOARDS = ("selftest",)     # boards whose source folder stays at the project root (the tools\' self-test)\n'},
    {"path": "tools/paths.py", "why": "board_dir(B): the board's source folder",
     "old": 'def spaced(s) -> str:\n    """The user\'s folder rule: every \'_\' -> \' \'."""\n    return str(s).replace("_", " ")\n',
     "new": 'def spaced(s) -> str:\n    """The user\'s folder rule: every \'_\' -> \' \'."""\n    return str(s).replace("_", " ")\n'
            "\n\n"
            "def board_dir(B: str) -> Path:\n"
            '    """Board B\'s SOURCE folder (inputs.yaml, decisions/, netlist/, reviews/, models/): pcb/<B>/; the self-test\'s\n'
            "    stays at the root (ROOT_BOARDS). A name with a path separator is a folder relative to the project root, taken\n"
            '    as it is (a copy of a board folder: rename.py --dir passes one to decisions.Design)."""\n'
            "    s = str(B)\n"
            '    if "/" in s or "\\\\" in s:\n'
            "        return ROOT / s\n"
            "    return (ROOT if s in ROOT_BOARDS else PCB_ROOT) / s\n"},
    {"path": "tools/paths.py", "why": "the listing names the source root",
     "old": '    print(f"output root: {rel(out_root())}")\n',
     "new": '    print(f"output root: {rel(out_root())}")\n'
            '    print(f"source folders: {rel(PCB_ROOT)}/<board>/ (selftest: {rel(board_dir(\'selftest\'))}/)")\n'},
    # tools/fa.py: every tool's Board
    {"path": "tools/fa.py", "why": "fa.Board: the board's source folder from paths.board_dir",
     "old": "        self.dir = ROOT / name\n",
     "new": "        self.dir = paths.board_dir(name)    # pcb/<board>/ (selftest/ at the root)\n"},
    # tools/decisions.py: footprint_dirs relative to pcb/
    {"path": "tools/decisions.py", "why": "import paths (footprint_dirs)",
     "old": "import fa\n\n# allowed fields",
     "new": "import fa\nimport paths\n\n# allowed fields"},
    {"path": "tools/decisions.py", "why": "footprint_dirs: relative to pcb/ (the board.yaml value stays "
                                          "sensors_common/footprints; a later move needs no decision edit)",
     "old": "(paths relative to\n        the project root, e.g. the sensor boards' `sensors_common/footprints`). A board's own file wins over "
            "a shared\n        one of the same name.\"\"\"",
     "new": "(paths relative to\n        pcb/, tools/paths.py PCB_ROOT, e.g. the sensor boards' `footprint_dirs: [sensors_common/footprints]`). "
            "A\n        board's own file wins over a shared one of the same name.\"\"\""},
    {"path": "tools/decisions.py", "why": "footprint_dirs resolved from paths.PCB_ROOT",
     "old": "            sd = fa.ROOT / str(rel)\n",
     "new": "            sd = paths.PCB_ROOT / str(rel)    # beside the board folders (was the project root until 2026-12-13)\n"},
    # schematic tools
    {"path": "tools/sch.py", "why": "the board's schematic decisions in its source folder",
     "old": 'self.dir = Path(sch_dir) if sch_dir else ROOT / board / "decisions" / "schematic"\n',
     "new": 'self.dir = Path(sch_dir) if sch_dir else paths.board_dir(board) / "decisions" / "schematic"\n'},
    {"path": "tools/sch_ids.py", "why": "import paths (board_dir)",
     "old": "import yaml\n\nROOT = Path(__file__).resolve().parents[1]\n",
     "new": "import yaml\n\nimport paths  # noqa: E402  (tools/ is on sys.path: the board's source folder)\n\n"
            "ROOT = Path(__file__).resolve().parents[1]\n"},
    {"path": "tools/sch_ids.py", "why": "the board's schematic decisions in its source folder (3 functions)", "count": 3,
     "old": 'd = Path(sch_dir) if sch_dir else ROOT / board / "decisions" / "schematic"\n',
     "new": 'd = Path(sch_dir) if sch_dir else paths.board_dir(board) / "decisions" / "schematic"\n'},
    {"path": "tools/schcheck.py", "why": "the pair check: each board's accepted ERC list in its source folder",
     "old": 'f_ = ROOT / b / "decisions" / "schematic" / "erc_accepted.yaml"\n',
     "new": 'f_ = paths.board_dir(b) / "decisions" / "schematic" / "erc_accepted.yaml"\n'},
    {"path": "tools/schcheck.py", "why": "the board check: its accepted ERC list in its source folder",
     "old": 'acc_file = ROOT / B / "decisions" / "schematic" / "erc_accepted.yaml"\n',
     "new": 'acc_file = paths.board_dir(B) / "decisions" / "schematic" / "erc_accepted.yaml"\n'},
    {"path": "tools/schcheck.py", "why": "nets.yaml in the source folder; the message names its real path",
     "old": 'if not (ROOT / B / "decisions" / "nets.yaml").exists():\n'
            '            print(f"Netlist: skipped (no {B}/decisions/nets.yaml)")\n',
     "new": 'if not (paths.board_dir(B) / "decisions" / "nets.yaml").exists():\n'
            '            print(f"Netlist: skipped (no {rel(paths.board_dir(B) / \'decisions\' / \'nets.yaml\')})")\n'},
    {"path": "tools/schcheck.py", "why": "the Netlist line names nets.yaml's real path (pcb/<B>/decisions/nets.yaml)",
     "old": '            print(f"Netlist vs {B}/decisions/nets.yaml (pad sets): ',
     "new": '            nets_yaml = rel(paths.board_dir(B) / "decisions" / "nets.yaml")\n'
            '            print(f"Netlist vs {nets_yaml} (pad sets): '},
    # board-folder readers
    {"path": "tools/sensor_inputs.py", "why": "import paths (board_dir)",
     "old": "import fa\n\n# the user's source folders",
     "new": "import fa\nimport paths  # noqa: E402\n\n# the user's source folders"},
    {"path": "tools/sensor_inputs.py", "why": "photo_set(): the board's inputs.yaml in its source folder",
     "old": 'p = fa.ROOT / board / "inputs.yaml"\n',
     "new": 'p = paths.board_dir(board) / "inputs.yaml"\n'},
    {"path": "tools/sensor_inputs.py", "why": "unmasked(): registration.yaml in the source folder",
     "old": 'reg_path = fa.ROOT / board / "registration.yaml"\n',
     "new": 'reg_path = paths.board_dir(board) / "registration.yaml"\n'},
    {"path": "tools/innercheck.py", "why": "import paths (board_dir)",
     "old": "import fa\n\nEPS = 1e-3\n",
     "new": "import fa\nimport paths\n\nEPS = 1e-3\n"},
    {"path": "tools/innercheck.py", "why": "the agreed Numbers reading in the source folder",
     "old": '    nums = yaml.safe_load((fa.ROOT / a.board / "netlist" / "agreed" / "Numbers.yaml").read_text(encoding="utf-8")) '
            'or []\n',
     "new": '    nf = paths.board_dir(a.board) / "netlist" / "agreed" / "Numbers.yaml"\n'
            '    nums = yaml.safe_load(nf.read_text(encoding="utf-8")) or []\n'},
    {"path": "tools/trackcheck.py", "why": "import paths (board_dir)",
     "old": "import fa\nimport netcheck\n",
     "new": "import fa\nimport netcheck\nimport paths\n"},
    {"path": "tools/trackcheck.py", "why": "the default reading folder in the source folder (--reading: relative to the "
                                           "project root as before)",
     "old": '    rdir = a.reading or (f"{a.board}/netlist/agreed" if (fa.ROOT / a.board / "netlist" / "agreed").is_dir()\n'
            '                         else f"{a.board}/netlist/team1")\n',
     "new": '    nl = paths.board_dir(a.board) / "netlist"   # pcb/<B>/netlist/ (--reading: a folder relative to the project root)\n'
            '    rdir = a.reading or paths.rel(nl / "agreed" if (nl / "agreed").is_dir() else nl / "team1")\n'},
    {"path": "tools/rename.py", "why": "import paths (board_dir)",
     "old": "import decisions\nimport fa\n",
     "new": "import decisions\nimport fa\nimport paths\n"},
    {"path": "tools/rename.py", "why": "the board folder to edit: its source folder (decisions.Design gets the "
                                       "root-relative pcb/<B> as before, board_dir takes a path as it is)",
     "old": "bdir = Path(a.dir).resolve() if a.dir else fa.ROOT / a.board\n",
     "new": "bdir = Path(a.dir).resolve() if a.dir else paths.board_dir(a.board)\n"},
]

CODE += [
    # output/answered/ and the old output/user/ items are gone (the owner, 2026-12-13): no tool writes there;
    # output/user/<board> draw/ stays (kicad_import.py --make-copy writes the drawing copies there)
    {"path": "schematic/output_layout.yaml", "why": "answered: removed (no tool writes output/answered/; the answered "
                                                     "pages were moved once and are gone)",
     "old": "answered:                         # the answered question / choice pages (moved once, hand-made; never "
            "regenerated)\n  folder: answered\n  items:\n    review_sensors: \"review sensors\"\n"
            "    review_schematic: \"review schematic\"\n    rp_review: \"rp review\"\n"
            "    spokes_review: \"spokes review\"\n    x1_review: \"x1 review\"\n    sc3_questions: \"sc3 questions\"\n"
            "    review_Compact: \"review Compact\"\n    review_Compact_Pro: \"review Compact Pro\"\n\n",
     "new": ""},
    {"path": "schematic/output_layout.yaml", "why": "user: only the drawing copies of kicad_import.py --make-copy (the "
                                                     "moved-once items are gone)",
     "old": "user:                             # the user's own files (moved once; never regenerated)\n",
     "new": "user:                             # the user's drawing copies (kicad_import.py --make-copy)\n"},
    {"path": "schematic/output_layout.yaml", "why": "user: the moved-once items are gone",
     "old": '  items:\n    S206_full_draw: "S206 full draw"\n    S206_full_draw_used_2026-12-03: "S206 full draw used 2026-12-03"\n    S206_half_draw: "S206 half draw"\n    S206_half_draw_used_2026-12-03: "S206 half draw used 2026-12-03"\n    S304_full_27_draw: "S304 full 27 draw"\n    S304_full_27_draw_used_2026-12-03: "S304 full 27 draw used 2026-12-03"\n    S304_full_draw: "S304 full draw"\n    S304_full_draw_used_2026-12-03: "S304 full draw used 2026-12-03"\n    S304_half_draw: "S304 half draw"\n    S304_half_draw_used_2026-12-03: "S304 half draw used 2026-12-03"\n    "aligned_canon-v3-repaired b": "aligned canon-v3-repaired b"    # a junction to ..\\..\\aligned_canon-v3-repaired b\n    S304_full_draw.zip: S304_full_draw.zip                          # files keep their names (if present)\n    C2.zip: C2.zip\n',
     "new": ""},
    {"path": "tools/paths.py", "why": "docstring: answered_dir() removed",
     "old": "  answered_dir(), user_dir(), user_draw_dir(B), selftest_out(), compare_out()\n",
     "new": "  user_dir(), user_draw_dir(B), selftest_out(), compare_out()\n"},
    {"path": "tools/paths.py", "why": "layout check: no answered entry, no user items",
     "old": '    names += [L["root"], L["pairs"]["folder"], L["answered"]["folder"], L["user"]["folder"], L.get("compare", "")]\n'
            '    names += [v for k, v in (L.get("inner") or {}).items() if k != "variant"]\n'
            '    names += list((L["answered"].get("items") or {}).values())\n'
            '    names += [v for v in (L["user"].get("items") or {}).values() if not str(v).endswith(".zip")]\n',
     "new": '    names += [L["root"], L["pairs"]["folder"], L["user"]["folder"], L.get("compare", "")]\n'
            '    names += [v for k, v in (L.get("inner") or {}).items() if k != "variant"]\n'},
    {"path": "tools/paths.py", "why": "answered_dir() removed; user_dir() without items",
     "old": 'def answered_dir(item: str | None = None) -> Path:\n    A = layout()["answered"]\n'
            '    d = out_root() / A["folder"]\n    return d / (A["items"].get(item) or spaced(item)) if item else d\n\n\n'
            'def user_dir(item: str | None = None) -> Path:\n    U = layout()["user"]\n    d = out_root() / U["folder"]\n'
            '    return d / (U["items"].get(item) or spaced(item)) if item else d\n',
     "new": 'def user_dir() -> Path:\n    """The folder of the user\'s drawing copies output/user/<board> draw/ (kicad_import.py --make-copy)."""\n'
            '    return out_root() / layout()["user"]["folder"]\n'},
    {"path": "tools/paths.py", "why": "the listing: no answered folder",
     "old": '    print(f"  answered: {rel(answered_dir())}, user: {rel(user_dir())}, draw copy: ',
     "new": '    print(f"  user: {rel(user_dir())}, draw copy: '},
    {"path": "tools/publish_export.py", "why": "the never-entered folders: no answered folder any more",
     "old": "paths.answered_dir(), paths.user_dir(),",
     "new": "paths.user_dir(),"},
    {"path": "tools/publish_export.py", "why": "docstring: no answered folder any more",
     "old": "the layout's answered / user / selftest / compare",
     "new": "the layout's user / selftest / compare"},
    {"path": "tools/publish_export.py", "why": "docstring: no answered folder; output/user/ holds only the drawing copies",
     "old": ".history/, the answered, user (holds a JUNCTION to the photos), selftest and compare folders,",
     "new": ".history/, the user (the drawing copies), selftest and compare folders,"},
]

# hand-written doc edits (DOC): old -> new on the CR-free text, `count` as above
DOC = [
    {"path": "README.md", "why": "Layout: footprint_dirs are relative to pcb/ now (the value stays)",
     "old": "                         (board.yaml `footprint_dirs: [<folder>]` adds shared folders, paths from the project root:\n"
            "                         the sensor boards' `sensors_common/footprints/`; a board's own file of the same name wins)\n",
     "new": "                         (board.yaml `footprint_dirs: [<folder>]` adds shared folders, paths from pcb/ (tools/paths.py\n"
            "                         PCB_ROOT): the sensor boards' `footprint_dirs: [sensors_common/footprints]` = the folder\n"
            "                         pcb/sensors_common/footprints/; a board's own file of the same name wins)\n"},
    {"path": "README.md", "why": "Layout: the pcb/ folder itself",
     "old": "## Layout\n\n```\n",
     "new": "## Layout\n\n```\npcb/                     the boards' source folders (since 2026-12-13): pcb/<board>/ (inputs, decisions, netlist,\n"
            "                         reviews, models; one per board) and pcb/sensors_common/; generated files go to output/\n"
            "                         and work/<board>/ (tools/paths.py: board_dir, board_out)\n"
            "docs/                    the docs: docs/METHOD.md (this file), docs/DRAFTING.md, docs/SCHEMATIC.md,\n"
            "                         docs/SENSORS.md, docs/FIRMWARE.md; the root's own README: the short public overview\n"},
]

GI_RX = re.compile(r"^(!?)\*/models/", re.M)

RULES_WHY = [
    ("MV", "git mv of a board's source folder (and pcb/sensors_common/) into pcb/: history follows (R100 renames)"),
    ("IN", "an inputs.yaml photo path is relative to the board folder (fa.Board.photo_path); the folder is one level "
           "deeper, the photo is not: one more ../ (checked: the new path from the new place = the old target)"),
    ("REL", "a relative path in a moved doc / YAML comment that resolves from its own folder to a place outside the "
            "moved folders (../SENSORS.md, ../../aligned_sensors/...): one more ../; a path into another moved folder "
            "stays (both move)"),
    ("SRC", "a path written from the project root into a moved folder (`S206_32FPS/reviews/...`, `Mosaic_PCB604_REV_B/`"
            ") in a live doc, a YAML comment, a tool's comment / docstring / help text: pcb/ in front"),
    ("PH", "the same with a placeholder (`<B>/decisions/...`, `<board>/models/INDEX.md`, `BOARD/registration.yaml`)"),
    ("GI", ".gitignore's model rules `*/models/*` and their negations matched only one level down: now "
           "`pcb/*/models/...` (the owner's own models stay tracked, a manufacturer model stays ignored)"),
    ("CODE", "the tools: tools/paths.py gets PCB_DIR / PCB_ROOT / ROOT_BOARDS / board_dir(B) (the one place that knows "
             "where a source folder is); every tool that joined ROOT / <board> asks board_dir; footprint_dirs resolve "
             "from pcb/; schcheck's log lines name the real nets.yaml path"),
    ("DOCN", "the five root docs move into docs/ (README.md becomes docs/METHOD.md: the method, conventions, decision-"
             "file fields, tools and process checklist that every agent brief points to, with board Mosaic_PCB604_REV_B's "
             "record as the worked example; the root gets a new short public README from the orchestrator): a doc named "
             "from the project root gets docs/ in front (`SENSORS.md` -> `docs/SENSORS.md`), README.md / \"the top-level "
             "README.md\" / \"top README\" -> docs/METHOD.md, README \"<section>\" -> docs/METHOD.md \"<section>\" when "
             "the section is the method doc's and not the board's own README's; live docs, YAML comments, Python "
             "comments and docstrings (never a Python string that may be emitted, never a YAML scalar)"),
    ("ANS", "output/answered/ and the old output/user/ items were removed by the owner (2026-12-13; the answers are in "
            "the docs): each link becomes plain text in its sentence (\"(2026-12-02, answered page, removed "
            "2026-12-13)\"); the 2026-12-12 note line names the drawing copies' place instead; output/user/<board> "
            "draw/ (kicad_import.py --make-copy) stays; schematic/output_layout.yaml drops `answered:` and "
            "`user.items`, tools/paths.py answered_dir(), publish_export.py its use"),
    ("DOC", "METHOD.md's Layout: the pcb/ and docs/ lines and the footprint_dirs sentence (relative to pcb/ now)"),
    ("NOTE", "a dated note at the top of every changed doc (and the five root docs): what moved, what stayed, review "
             "reports keep their paths"),
]
UNCHANGED = [
    "selftest/ stays at the root: the tools' self-test board, not one of the owner's PCBs; it reaches no board folder "
    "and none reaches it (its photos at ../../ stay valid unmoved); tools/paths.py ROOT_BOARDS keeps board_dir right",
    "tools/, schematic/, schematic_common/, datasheets/, photo/, work/<board>/, output/ (its layout: "
    "schematic/output_layout.yaml: every generated place unchanged, only the removed answered / user items go; no "
    "generated file holds a source path)",
    "a doc name inside a Python string that is not a docstring (tools/sch.py writes \"the user's table, SENSORS.md\" "
    "into the pair schematics: emitted, so it stays), and in YAML scalars (emitted sheet texts / notes)",
    "README \"<section>\" mentions where the board's own README has that section (listed below), and prose like "
    "\"the README\" / \"its README's\" (a board's own); the root README.md name in the review reports",
    "the old out/... paths of folders that no longer exist (the 2026-12-12 note says they keep them) and the other old "
    "names: the old-name pass that follows",
    "every YAML scalar (emitted texts: part descriptions, sheet texts, fab notes must not change, so the generated "
    "files come out the same; notes / sources are dated evidence records); listed below",
    "board.yaml `footprint_dirs: [sensors_common/footprints]` (5 sensor boards): tools/decisions.py resolves it from "
    "pcb/ now, so the value, the draw logs' `sensors_common/footprints/...` NOTE lines and a later move need no edit",
    "model files `models/<name>.step` and `../sensors_common/models/<name>.step`: relative to the board folder, both "
    "ends move",
    "review reports (schematic/reviews/**, pcb/<board>/reviews/**, pcb/sensors_common/reviews/**): dated records, as "
    "rename 3 kept them; the note in the docs says `<board>/...` there = `pcb/<board>/...`",
    "the finished renames' maps (schematic/rename/**) and the netlist readings (pcb/<board>/netlist/**): records",
    "the finished migration tools board_rename.py, sensor_rename.py, camera_rename.py, output_layout.py and "
    "rename_check.py: history (each acts on the tree of its own BASE); pcb_move.py --snapshot / --check drive "
    "rename_check.py from outside (its names class and source-folder read replaced at run time)",
    "relative paths in moved docs that do not resolve from their own folder: the docs' root-relative convention "
    "(`..\\aligned_sensors\\S206_full\\` = beside the project) or a pattern; listed below, --scan skips exactly these",
    ".gitattributes: its patterns are file kinds, not folders",
    "tools/publish_photos.py: it reaches the boards through fa.Board (board_dir) and writes photo/ at the root",
    "tools/publish_export.py: its own-model check (git-tracked `(?:^|/)models/<file>`, any depth) already finds "
    "pcb/<board>/models/; pm1_rebuild.sh compares its own-model set before / after",
    "old board letters / old names in records (A/ B/ C/ D/, S206_full/ ...): not matched by any rule",
]


# =========================================================================================== small helpers
def die(msg):
    print(f"pcb_move: {msg}", file=sys.stderr)
    sys.exit(2)


def git(*args, check=True):
    r = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, encoding="utf-8", errors="replace")
    if check and r.returncode:
        die(f"git {' '.join(args)}: {r.stderr.strip()}")
    return r.stdout


def head():
    return git("rev-parse", "HEAD").strip()


def tracked():
    return [p for p in git("ls-files", "-z").split("\0") if p]


def dirty():
    return [p for p in git("status", "--porcelain=v1", "-z", "--untracked-files=no").split("\0") if p.strip()]


def tree_at(rev):
    out = {}
    for rec in git("ls-tree", "-r", "-z", rev).split("\0"):
        if rec:
            meta, path = rec.split("\t", 1)
            out[path] = meta.split()[2]
    return out


def read(rel):
    """A file's text exactly as stored on disk (UTF-8, line ends kept)."""
    with open(ROOT / rel, encoding="utf-8", newline="") as fh:
        return fh.read()


def sha(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def write_atomic(rel, text):
    p = ROOT / rel
    tmp = p.with_name(p.name + ".pcbmove_tmp")
    with open(tmp, "w", encoding="utf-8", newline="") as fh:
        fh.write(text)
    os.replace(tmp, p)


def flat_of(text):
    """The CR-free view the plan's line / col refer to (each line's own CRLF / LF is kept by apply_text)."""
    return text.replace("\r\n", "\n")


def line_starts(s):
    st = [0]
    for m in re.finditer("\n", s):
        st.append(m.end())
    return st


def lc(starts, i):
    k = bisect.bisect_right(starts, i) - 1
    return k + 1, i - starts[k]


def apply_text(text, changes):
    """Apply [{line, col, old, new}] (line 1-based, col in characters of the CR-free line; `old` / `new` may hold
    '\\n'). Every untouched line keeps its own line end; line breaks inside `new` take the end of the line the change
    starts on. Raises ValueError when an `old` is not at its place or two changes overlap."""
    lines = text.split("\n")
    cr = [x.endswith("\r") for x in lines]
    body = [x[:-1] if c else x for x, c in zip(lines, cr)]
    flat = "\n".join(body)
    starts = [0]
    for b in body[:-1]:
        starts.append(starts[-1] + len(b) + 1)
    sp = []
    for c in changes:
        ln, col, old, new = int(c["line"]), int(c["col"]), str(c["old"]), str(c["new"])
        if not 1 <= ln <= len(body) or col > len(body[ln - 1]):
            raise ValueError(f"line {ln} col {col} is beyond the file")
        i = starts[ln - 1] + col
        if flat[i:i + len(old)] != old:
            raise ValueError(f"line {ln} col {col}: expected {old!r}, found {flat[i:i + len(old)]!r}")
        sp.append((i, i + len(old), new, cr[ln - 1]))
    sp.sort(key=lambda x: (x[0], x[1]))
    for a, b in zip(sp, sp[1:]):
        if b[0] < a[1] or (b[0] == a[0] and a[0] == a[1] and b[0] == b[1]):
            raise ValueError(f"overlapping changes at character {b[0]}")
    out = []

    def keep(a, b):
        seg = flat[a:b]
        k = bisect.bisect_right(starts, a) - 1
        parts = seg.split("\n")
        for j, p in enumerate(parts):
            out.append(p)
            if j < len(parts) - 1:
                out.append("\r\n" if cr[k + j] else "\n")

    pos = 0
    for a, b, new, c in sp:
        keep(pos, a)
        out.append(new.replace("\n", "\r\n") if c else new)
        pos = b
    keep(pos, len(flat))
    return "".join(out)


def keep_class(path):
    for rx, why in KEEP_FILES:
        if re.search(rx, path):
            return why
    return None


def is_text(path):
    p = Path(path)
    return p.suffix.lower() in TEXT_SUFFIXES or p.name in TEXT_NAMES


# ------------------------------------------------------------------------------------------- posix path algebra
def pnorm(p):
    """Normalise a posix path relative to the project root ('..' kept at the front)."""
    out = []
    for part in p.replace("\\", "/").split("/"):
        if part in ("", "."):
            continue
        if part == ".." and out and out[-1] != "..":
            out.pop()
        else:
            out.append(part)
    return "/".join(out)


def prel(target, start):
    """target relative to start (both normalised, relative to the project root)."""
    t, s = [x for x in target.split("/") if x], [x for x in start.split("/") if x]
    k = 0
    while k < min(len(t), len(s)) and t[k] == s[k]:
        k += 1
    return "/".join([".."] * (len(s) - k) + t[k:]) or "."


def heads(text):
    """A doc's section titles (lower case): its '#' headings and its bold paragraph starts ('**Step 7a results**')."""
    out = [x.lstrip("#").strip().lower() for x in flat_of(text).split("\n") if x.startswith("#")]
    out += [m.group(1).lower() for m in re.finditer(r"(?m)^\s*(?:- )?\*\*([^*\n]{3,80})\*\*", flat_of(text))]
    return out


def text_rules():
    lb = r"(?<![A-Za-z0-9_.\\/<{$-])"
    return {
        "ansnote": re.compile(re.escape(ANSNOTE_OLD)),
        "ans": re.compile(r"`(output[/\\](?:answered|user)(?:[/\\][^`]*)?)`"),
        "ans_bare": re.compile(r"(?<![`/\\A-Za-z0-9_.-])output[/\\](?:answered|user)[/\\][^\s`'\"()]*(?: draw[/\\]?)?"),
        "topr": re.compile(r"(?:[Tt]he )?top-level `README\.md`"),
        "topprose": re.compile(r"(?<![A-Za-z0-9_./\\-])(?:[Tt]he )?top(?:-level)? README(?!\.md)('s)?"),
        "readme": re.compile(lb + r"README\.md(?![A-Za-z0-9_])"),
        "docname": re.compile(lb + r"(?:DRAFTING|SCHEMATIC|SENSORS|FIRMWARE)\.md(?![A-Za-z0-9_])"),
        "rsec": re.compile(r"(?<![A-Za-z0-9_./\\-])README \"([^\"]{2,80})\""),
    }


def ans_text(flat, a, inner):
    """Plain text for a link to a removed output/answered/ page or old output/user/ file, fitted to its sentence."""
    ls = flat.rfind("\n", 0, a) + 1
    before = flat[ls:a]
    in_paren = before.count("(") > before.count(")")
    w = (re.search(r"(\w+)\W*$", before) or [None, ""])[1].lower() if before.strip() else ""
    if inner.replace("\\", "/").startswith("output/user"):
        what = "the user's copy"
    elif inner.endswith(".html"):
        what = "answered page"
    else:
        what = "answered-page crops"
    if w in ("page", "pages", "crops") or (w == "renamed" and what == "the user's copy"):
        core = "removed 2026-12-13"
    elif w == "on":
        core = f"the {what}, removed 2026-12-13" if not what.startswith("the ") else f"{what}, removed 2026-12-13"
    else:
        core = f"{what}, removed 2026-12-13"
    return core if in_paren else f"({core})"


# =========================================================================================== planning
class Planner:
    def __init__(self):
        self.base = head()
        self.boards = [b for b in paths.boards() if b not in STAY]
        self.moved = self.boards + list(SHARED)
        self.files = tracked()
        self.problems = []
        self.moves = []
        self.entries = {}                  # base path -> entry
        self.kept = Counter()
        self.kept_list = defaultdict(list)  # class -> [file:line text]
        self.near = []                     # a moved name + separator the SRC rule leaves (not a source path)
        self.unresolved = []               # REL tokens kept (not resolvable from their folder at BASE)
        self.models_checked = 0
        self.long = []                     # (file, line, length): lines the plan takes past 120 columns
        for m in self.moved:
            if not (ROOT / m).is_dir():
                die(f"no folder {m}/ at the root: the moves are applied already? (use --scan)")
            if (ROOT / PCB / m).exists():
                die(f"{PCB}/{m} exists already")
        for f, t in DOC_MOVES.items():
            if f not in self.files:
                die(f"no tracked {f} at the root: the moves are applied already? (use --scan)")
            if (ROOT / t).exists():
                die(f"{t} exists already")
        self.heads = {"": heads(read("README.md"))}       # the method doc's headings; each board README's
        for b in self.moved:
            if f"{b}/README.md" in self.files:
                self.heads[b] = heads(read(f"{b}/README.md"))
        self.entry_names = sorted({f.split("/")[1] for f in self.files
                                   if f.split("/")[0] in self.moved and f.count("/") >= 1})
        alt = lambda xs: "|".join(re.escape(x) for x in sorted(xs, key=len, reverse=True))  # noqa: E731
        lb = r"(?<![A-Za-z0-9_.\\/<{$-])"
        ent = rf"(?:{alt(self.entry_names)})(?![A-Za-z0-9_-])"
        self.src_rx = re.compile(lb + rf"({alt(self.moved)})([/\\])(?={ent}|[\s`'\")\],;*]|$)", re.M)
        self.ph_rx = re.compile(lb + rf"(<[A-Za-z]+>|BOARD)([/\\])(?={ent})", re.M)
        self.near_rx = re.compile(lb + rf"({alt(self.moved)})[/\\]")
        self.rel_rx = re.compile(r"(?<![A-Za-z0-9_.\\/-])((?:\.\.[/\\])+[^\s`'\"()\[\]<>|,;]*)")
        self.text_rules = text_rules()

    # ---------------------------------------------------------------- helpers
    def moved_path(self, p):
        if p in DOC_MOVES:
            return DOC_MOVES[p]
        top = p.split("/")[0]
        return f"{PCB}/{p}" if top in self.moved else p

    def inside(self, t):
        """A normalised root-relative path inside a moved folder?"""
        return t.split("/")[0] in self.moved

    def problem(self, msg):
        self.problems.append(msg)

    def entry(self, path, kind, text):
        e = self.entries.get(path)
        if e is None:
            e = {"base": path, "path": self.moved_path(path), "kind": kind, "section": "docs" if kind == "md" else "edits",
                 "sha256": sha(text), "rules": Counter(), "changes": [], "why": [], "data": None}
            self.entries[path] = e
        return e

    def add(self, path, kind, text, starts, i, old, new, rule, why=None):
        e = self.entry(path, kind, text)
        ln, col = lc(starts, i)
        c = {"line": ln, "col": col, "old": old, "new": new, "rule": rule}
        if why:
            c["why"] = why
        e["changes"].append(c)
        e["rules"][rule] += 1
        if why and why not in e["why"]:
            e["why"].append(why)

    def keep(self, cls, path, flat, starts, i, n=1):
        self.kept[cls] += n
        if len(self.kept_list[cls]) < 400:
            ln, _ = lc(starts, i)
            line = flat[starts[ln - 1]:].split("\n", 1)[0]
            self.kept_list[cls].append(f"{path}:{ln}: {line.strip()[:150]}")

    # ---------------------------------------------------------------- moves
    def plan_moves(self):
        for m in self.moved:
            fs = [f for f in self.files if f.startswith(m + "/")]
            ign = sorted(p for p in git("ls-files", "-z", "--others", "--ignored", "--exclude-standard", "--", m)
                         .split("\0") if p)
            unt = sorted(p for p in git("ls-files", "-z", "--others", "--exclude-standard", "--", m).split("\0") if p)
            self.moves.append({"kind": "folder", "from": m, "to": f"{PCB}/{m}", "files": len(fs), "ignored": ign,
                               "untracked": unt})
            if unt:
                self.problem(f"{m}/: {len(unt)} untracked files (they would move along unrecorded): {unt[:3]}")
        for f, t in DOC_MOVES.items():
            self.moves.append({"kind": "file", "from": f, "to": t, "files": 1, "ignored": [], "untracked": []})

    # ---------------------------------------------------------------- hand edits
    def plan_hand(self, table, rule):
        spans = defaultdict(list)                       # path -> [(a, b)] in the CR-free text
        by = defaultdict(list)
        for x in table:
            by[x["path"]].append(x)
        for path, xs in by.items():
            if path not in self.files:
                self.problem(f"{rule}: {path} is not a tracked file")
                continue
            text = read(path)
            flat = flat_of(text)
            starts = line_starts(flat)
            kind = "md" if path.endswith(".md") else Path(path).suffix.lstrip(".") or Path(path).name
            for x in xs:
                hits = [m.start() for m in re.finditer(re.escape(x["old"]), flat)]
                want = int(x.get("count", 1))
                if len(hits) != want:
                    self.problem(f"{rule} {path}: {x['why']}: the old text occurs {len(hits)} times, planned {want}")
                    continue
                for i in hits:
                    self.add(path, kind, text, starts, i, x["old"], x["new"], rule, x["why"])
                    spans[path].append((i, i + len(x["old"])))
        return spans

    # ---------------------------------------------------------------- text regions per file kind
    def regions(self, path, flat, mode="all"):
        """[(a, b, place)] of the CR-free text where the doc rules apply ('doc'), and the places they do not. Python:
        mode 'all' = comments + every string (docstrings, help texts, messages); mode 'doc' = comments + docstrings
        only (a doc name in a string can be an emitted text: sch.py writes "the user's table, SENSORS.md" into the
        pair schematic)."""
        suf = Path(path).suffix.lower()
        name = Path(path).name
        if suf == ".md":
            return [(0, len(flat), "doc")]
        if suf in (".yaml", ".yml"):
            return None                              # by scalar spans (yaml_place)
        if suf == ".py":
            out = []
            starts = line_starts(flat)
            docs = set()
            if mode == "doc":
                import ast
                try:
                    for n in ast.walk(ast.parse(flat)):
                        if isinstance(n, (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)) and n.body \
                                and isinstance(n.body[0], ast.Expr) and isinstance(n.body[0].value, ast.Constant) \
                                and isinstance(n.body[0].value.value, str):
                            docs.add((n.body[0].value.lineno, n.body[0].value.col_offset))
                except SyntaxError as x:
                    self.problem(f"{path}: ast failed: {x}")
            try:
                for t in tokenize.generate_tokens(io.StringIO(flat).readline):
                    if mode == "doc" and not (t.type == tokenize.COMMENT or (t.type == tokenize.STRING and
                                                                             t.start in docs)):
                        continue
                    if t.type in (tokenize.STRING, tokenize.COMMENT) or \
                            t.type == getattr(tokenize, "FSTRING_MIDDLE", -1):
                        a = starts[t.start[0] - 1] + t.start[1]
                        b = starts[t.end[0] - 1] + t.end[1]
                        out.append((a, b, "doc"))
            except (tokenize.TokenError, SyntaxError) as x:
                self.problem(f"{path}: tokenize failed: {x}")
            return out
        if name == ".gitignore":
            out = []
            for m in re.finditer(r"^#.*$", flat, re.M):
                out.append((m.start(), m.end(), "doc"))
            return out
        return [(0, len(flat), "other")]

    def yaml_scalars(self, path, flat):
        try:
            root = yaml.compose(flat)
        except yaml.YAMLError as x:
            self.problem(f"{path}: YAML does not parse: {x}")
            return None
        out = []

        def walk(node, kp):
            if isinstance(node, yaml.MappingNode):
                for k, v in node.value:
                    out.append((k.start_mark.index, k.end_mark.index, kp, True, k))
                    walk(v, kp + (str(k.value),))
            elif isinstance(node, yaml.SequenceNode):
                for j, v in enumerate(node.value):
                    walk(v, kp + (j,))
            elif isinstance(node, yaml.ScalarNode):
                out.append((node.start_mark.index, node.end_mark.index, kp, False, node))

        if root is not None:
            walk(root, ())
        return sorted(out, key=lambda x: x[0])

    # ---------------------------------------------------------------- the rules over every tracked text file
    def plan_rules(self, hand_spans):
        for path in self.files:
            if not is_text(path) or not (ROOT / path).is_file():
                continue
            text = read(path)
            flat = flat_of(text)
            hits = [(m.start(), m.end(), "SRC", m, f"{PCB}{m.group(2)}{m.group(0)}", "all")
                    for m in self.src_rx.finditer(flat)] + \
                   [(m.start(), m.end(), "PH", m, f"{PCB}{m.group(2)}{m.group(0)}", "all")
                    for m in self.ph_rx.finditer(flat)] + self.text_hits(path, flat)
            srcpos = {m.start() for m in self.src_rx.finditer(flat)}
            nears = [m for m in self.near_rx.finditer(flat) if m.start() not in srcpos]
            moved_file = path.split("/")[0] in self.moved
            if not hits and not nears and not (moved_file and ("../" in flat or "..\\" in flat)):
                continue
            starts = line_starts(flat)
            kc = keep_class(path)
            if kc:
                for h in hits:
                    self.keep(kc, path, flat, starts, h[0])
                continue
            suf = Path(path).suffix.lower()
            kind = "md" if suf == ".md" else ("yaml" if suf in (".yaml", ".yml") else
                                              "py" if suf == ".py" else Path(path).name)
            hs = hand_spans.get(path, [])
            span_cls = {(m.start(), m.end()): c for rx, c in KEEP_SPANS for m in rx.finditer(flat)}
            sc = self.yaml_scalars(path, flat) if kind == "yaml" else None
            regs = self.regions(path, flat) if kind != "yaml" else None
            regs_doc = self.regions(path, flat, "doc") if kind == "py" else regs
            taken = list(hs)
            for a, b, rule, m, new, mode in hits:
                if any(x <= a < y or a <= x < b for x, y in taken):
                    continue                                       # a hand edit or an earlier rule covers it
                ks = next((c for (x, y), c in span_cls.items() if x <= a < y), None)
                if ks:
                    self.keep(ks, path, flat, starts, a)
                    continue
                if new is None:                                    # a kept form (counted)
                    self.keep(m, path, flat, starts, a)
                    continue
                place = self.place(path, flat, starts, a, sc, regs_doc if mode == "doc" else regs)
                if place == "doc":
                    if callable(new):
                        new = new()
                        if new is None:
                            continue
                    self.add(path, kind, text, starts, a, flat[a:b], new, rule)
                    taken.append((a, b))
                elif rule in ("DOCN", "ANS") and kind == "py" and place == "doc-string":
                    self.keep("a doc name in a Python string that is not a docstring (may be emitted: sch.py's pair "
                              "sheet text)", path, flat, starts, a)
                elif place == "scalar":
                    self.keep("YAML scalar (data: emitted texts stay; notes / sources are dated records)",
                              path, flat, starts, a)
                elif rule in ("DOCN", "ANS") and kind == "py":
                    self.keep("a doc name in a Python string that is not a docstring (may be emitted: sch.py's pair "
                              "sheet text)", path, flat, starts, a)
                else:
                    ln, col = lc(starts, a)
                    self.problem(f"{rule} {path}:{ln}:{col}: {flat[a:b]!r} in a {place} place (not a doc text): "
                                 f"needs a CODE edit")
            for m in nears:
                if any(x <= m.start() < y for x, y in hs):
                    continue
                ln, _ = lc(starts, m.start())
                line = flat[starts[ln - 1]:].split("\n", 1)[0]
                self.near.append(f"{path}:{ln}: {line.strip()[:160]}")
            if moved_file:
                self.plan_rel(path, kind, text, flat, starts, sc, regs, hs)

    def text_hits(self, path, flat):
        """The DOCN / ANS hits of one file: [(a, b, rule, match or kept class, new text / callable / None, mode)]."""
        R = self.text_rules
        out = []
        for m in R["ansnote"].finditer(flat):
            out.append((m.start(), m.end(), "ANS", m, ANSNOTE_NEW, "doc"))
        for m in R["ans"].finditer(flat):
            inner = m.group(1)
            if LIVE_USER.match(inner):
                out.append((m.start(), m.end(), "ANS", "output/user/<board> draw/: kicad_import.py's drawing copies (a "
                            "live place)", None, "doc"))
            else:
                out.append((m.start(), m.end(), "ANS", m, ans_text(flat, m.start(), inner), "doc"))
        for m in R["ans_bare"].finditer(flat):
            inner = m.group(0)
            if LIVE_USER.match(inner.rstrip(".,;:)")) or re.match(r"output[/\\]user[/\\]<[A-Za-z]+> draw", inner):
                out.append((m.start(), m.end(), "ANS", "output/user/<board> draw/: kicad_import.py's drawing copies (a "
                            "live place)", None, "doc"))
            else:
                out.append((m.start(), m.end(), "ANS", m, ans_text(flat, m.start(), inner), "doc"))
        for m in R["topr"].finditer(flat):
            out.append((m.start(), m.end(), "DOCN", m, f"`{METHOD}`", "doc"))
        for m in R["topprose"].finditer(flat):
            out.append((m.start(), m.end(), "DOCN", m, METHOD + (m.group(1) or ""), "doc"))
        for m in R["readme"].finditer(flat):
            out.append((m.start(), m.end(), "DOCN", m, METHOD, "doc"))
        for m in R["docname"].finditer(flat):
            out.append((m.start(), m.end(), "DOCN", m, f"{DOC_DIR}/{m.group(0)}", "doc"))
        for m in R["rsec"].finditer(flat):
            q = " ".join(m.group(1).split())
            top = path.split("/")[0]
            own = top in self.heads and top != "README.md" and any(q.lower() in h for h in self.heads[top])
            meth = any(q.lower() in h for h in self.heads[""])
            if meth and not own:
                out.append((m.start(), m.start() + len("README"), "DOCN", m, METHOD, "doc"))
            else:
                why = "the board's own README has it" if own else "no such section in the method doc"
                out.append((m.start(), m.start() + len("README"), "DOCN",
                            f"README \"<section>\": {why}", None, "doc"))
        return out

    def place(self, path, flat, starts, i, sc, regs):
        if sc is not None:
            for a, b, kp, is_key, node in sc:
                if a <= i < b:
                    return "scalar"
                if a > i:
                    break
            ln, col = lc(starts, i)
            line = flat[starts[ln - 1]:].split("\n", 1)[0]
            h = line.find("#")
            return "doc" if 0 <= h < col else "YAML syntax"
        if regs is not None:
            for a, b, p in regs:
                if a <= i < b:
                    return p
            return "code"
        return "other"

    # ---------------------------------------------------------------- relative paths in moved files
    def plan_rel(self, path, kind, text, flat, starts, sc, regs, hs):
        folder = str(Path(path).parent.as_posix())
        board = path.split("/")[0]
        if kind == "yaml" and sc is not None:
            done = set()
            for a, b, kp, is_key, node in sc:
                if is_key or not kp or kp[-1] != "file" or not isinstance(node.value, str):
                    continue
                v = node.value
                if Path(path).name == "inputs.yaml":
                    base = board                                   # fa.Board.photo_path: the board folder + file
                    rule = "IN"
                else:
                    # a 3D model `file:` (fa.model_path: the board folder + file; a shared footprint: a sensor board's)
                    base = board if board != "sensors_common" else "S206_32FPS"
                    rule = "MODEL"
                if v.startswith("${") or re.match(r"^[A-Za-z]:[/\\]|^/", v):
                    continue
                t_old = pnorm(f"{base}/{v}")
                if rule == "MODEL":
                    self.models_checked += 1
                    if not self.inside(t_old):
                        self.problem(f"{path}: model file {v!r} lies outside the moved folders ({t_old})")
                    continue
                if self.inside(t_old):
                    continue                                       # both move: the relative path stays valid
                new_base = f"{PCB}/{base}"
                t_new = t_old
                nv = prel(t_new, new_base)
                if "\\" in v and "/" not in v:
                    nv = nv.replace("/", "\\")
                if v.endswith(("/", "\\")):
                    nv += v[-1]
                if pnorm(f"{new_base}/{nv}") != t_new:
                    self.problem(f"{path}: {v!r}: the new path {nv!r} does not resolve to {t_new}")
                    continue
                if nv == v:
                    continue
                raw = flat[a:b]
                k = raw.find(v)
                if k < 0:
                    self.problem(f"{path}: {v!r} not found literally in its scalar {raw!r}")
                    continue
                self.add(path, kind, text, starts, a + k, v, nv, rule)
                done.add(a)
            regs_yaml = True
        else:
            regs_yaml = False
        for m in self.rel_rx.finditer(flat):
            i = m.start()
            if any(x <= i < y for x, y in hs):
                continue
            place = self.place(path, flat, starts, i, sc if kind == "yaml" else None, regs if kind != "yaml" else None)
            if place == "scalar" and regs_yaml:
                continue                                           # file: values above; other scalars are records
            if place != "doc":
                continue
            tok = m.group(1).rstrip(".:")
            tok = tok.split("#", 1)[0]
            if not tok or tok in ("../", "..\\"):
                continue
            t_old = pnorm(f"{folder}/{tok}")
            if not (ROOT / t_old).exists() or keep_class(path):
                ln, _ = lc(starts, i)
                self.unresolved.append({"file": self.moved_path(path), "line": ln, "token": tok,
                                        "why": "kept as written" if keep_class(path) else
                                        "not resolvable from its folder (the docs' root-relative ..\\ convention, or a "
                                        "pattern)"})
                continue
            new_folder = self.moved_path(path).rsplit("/", 1)[0]
            if t_old in DOC_MOVES:
                t_new = DOC_MOVES[t_old]                           # a moved doc: from the new place to its new name
            elif self.inside(t_old):
                continue                                           # both move: the relative path stays valid
            else:
                t_new = t_old
            nv = prel(t_new, new_folder)
            if "\\" in tok and "/" not in tok:
                nv = nv.replace("/", "\\")
            if tok.endswith(("/", "\\")):
                nv += tok[-1]
            if nv != tok:
                self.add(path, kind, text, starts, i, tok, nv, "REL")

    # ---------------------------------------------------------------- .gitignore
    def plan_gitignore(self):
        p = ".gitignore"
        text = read(p)
        flat = flat_of(text)
        starts = line_starts(flat)
        for m in GI_RX.finditer(flat):
            self.add(p, ".gitignore", text, starts, m.start(), m.group(0), f"{m.group(1)}{PCB}/*/models/", "GI",
                     "the models patterns follow the folders (anchored at pcb/)")

    # ---------------------------------------------------------------- notes
    def plan_notes(self):
        for path in self.files:
            if not path.endswith(".md") or keep_class(path):
                continue
            if path not in self.entries and path not in DOC_MOVES:
                continue
            text = read(path)
            if NOTE_MARK in text:
                continue
            flat = flat_of(text)
            L = flat.split("\n")
            h = next((k for k, x in enumerate(L) if x.startswith("# ")), None)
            starts = line_starts(flat)
            if h is None:
                self.add(path, "md", text, starts, 0, "", NOTE + "\n\n", "NOTE")
                continue
            j, last = h + 1, h
            while j < len(L):
                if not L[j].strip():
                    j += 1
                    continue
                if L[j].startswith(">"):
                    while j < len(L) and L[j].startswith(">"):
                        last = j
                        j += 1
                    continue
                break
            i = starts[last] + len(L[last])
            self.add(path, "md", text, starts, i, "", "\n\n" + NOTE, "NOTE")

    # ---------------------------------------------------------------- build + verify the planned texts
    def build(self):
        self.plan_moves()
        code = self.plan_hand(CODE, "CODE")
        doc = self.plan_hand(DOC, "DOC")
        spans = defaultdict(list)
        for d in (code, doc):
            for k, v in d.items():
                spans[k] += v
        self.plan_rules(spans)
        self.plan_gitignore()
        self.plan_notes()
        out = []
        for path, e in sorted(self.entries.items()):
            text = read(path)
            try:
                new = apply_text(text, e["changes"])
            except ValueError as x:
                self.problem(f"{path}: {x}")
                continue
            e["sha256_after"] = sha(new)
            ol, nl = flat_of(text).split("\n"), flat_of(new).split("\n")
            for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, ol, nl, autojunk=False).get_opcodes():
                if tag == "equal":
                    continue
                for k in range(j1, j2):
                    x = ol[i1 + k - j1] if tag == "replace" and i2 - i1 == j2 - j1 else ""
                    if len(nl[k]) > 120 >= len(x) and not nl[k].startswith("> "):
                        self.long.append((e["path"], k + 1, len(nl[k])))
            err = check_text(e, text, new)
            if err:
                self.problem(f"{path}: {err}")
            e["rules"] = dict(e["rules"])
            e["changes"].sort(key=lambda c: (c["line"], c["col"]))
            out.append(e)
        return out


def yaml_set(data, kp, value):
    d = data
    for k in kp[:-1]:
        d = d[k]
    d[kp[-1]] = value


def check_text(e, old, new):
    """The read-back test of one file: YAML data unchanged except the planned `file:` values; Python compiles."""
    if e["kind"] == "yaml":
        try:
            a = yaml.safe_load(flat_of(old))
            b = yaml.safe_load(flat_of(new))
        except yaml.YAMLError as x:
            return f"YAML does not load after the edit: {x}"
        want = {(c["line"], c["col"]): c["new"] for c in e["changes"] if c["rule"] == "IN"}
        if e.get("base") == "schematic/output_layout.yaml":
            import copy
            exp = copy.deepcopy(a)
            exp.pop("answered", None)
            (exp.get("user") or {}).pop("items", None)
            return None if exp == b else "output_layout.yaml: data after the edit != before less answered / user.items"
        if want:
            root = yaml.compose(flat_of(old))
            starts = line_starts(flat_of(old))
            sets = []

            def walk(node, kp):
                if isinstance(node, yaml.MappingNode):
                    for k, v in node.value:
                        walk(v, kp + (str(k.value),))
                elif isinstance(node, yaml.SequenceNode):
                    for j, v in enumerate(node.value):
                        walk(v, kp + (j,))
                elif isinstance(node, yaml.ScalarNode):
                    for (ln, col), nv in want.items():
                        i = starts[ln - 1] + col
                        if node.start_mark.index <= i < node.end_mark.index:
                            sets.append((kp, nv))

            walk(root, ())
            if len(sets) != len(want):
                return f"{len(want)} planned file values, {len(sets)} found in the YAML"
            import copy
            exp = copy.deepcopy(a)
            for kp, nv in sets:
                yaml_set(exp, list(kp), nv)
            if exp != b:
                return "YAML data after the edit differ from the planned values"
        elif a != b:
            return "YAML data changed by a comment-only edit"
    elif e["kind"] == "py":
        try:
            compile(flat_of(new), e["path"], "exec")
        except SyntaxError as x:
            return f"Python does not compile after the edit: {x}"
    return None


# =========================================================================================== plan files
def write_plan(P, entries, out_dir):
    out = ROOT / out_dir
    out.mkdir(parents=True, exist_ok=True)
    plan = {"base": P.base, "made": datetime.datetime.now().isoformat(timespec="seconds"), "pcb_dir": PCB,
            "moved": P.moved, "stay": list(STAY), "doc_moves": dict(DOC_MOVES), "moves": P.moves,
            "readme_kept": [x for k, v in P.kept_list.items() if k.startswith("README \"<section>\"") for x in v],
            "edits": [e for e in entries if e["section"] == "edits"],
            "docs": [e for e in entries if e["section"] == "docs"],
            "unresolved": P.unresolved, "kept": dict(P.kept), "problems": P.problems}
    for e in plan["edits"] + plan["docs"]:
        e.pop("data", None)
    (out / "plan.yaml").write_text(yaml.safe_dump(plan, sort_keys=False, allow_unicode=True, width=200),
                                   encoding="utf-8")
    (out / "plan.md").write_text(plan_md(P, plan), encoding="utf-8")
    return plan


def plan_md(P, plan):
    o = [f"# The pcb/ move: the dry-run plan (tools/pcb_move.py)\n",
         f"Made {plan['made']} at BASE `{plan['base']}`. Moved into `{PCB}/`: {', '.join(P.moved)}; staying at the "
         f"root: {', '.join(STAY)}.\n"]
    tot = Counter()
    for e in plan["edits"] + plan["docs"]:
        tot.update(e["rules"])
    o.append("## The rules (why each kind of change)\n")
    o += [f"- **{r}**: {w}" for r, w in RULES_WHY]
    o.append("")
    o.append("## Deliberately left unchanged (and why)\n")
    o += [f"- {w}" for w in UNCHANGED]
    o.append("")
    o.append("## Counts per rule\n")
    o.append("| Rule | Changes | Files |")
    o.append("|---|---|---|")
    nf = sum(1 for m in plan["moves"] if m.get("kind") == "file")
    o.append(f"| MV | {len(plan['moves']) - nf} folders + {nf} docs | {sum(m['files'] for m in plan['moves'])} tracked "
             f"files |")
    for r in ("IN", "REL", "SRC", "PH", "DOCN", "ANS", "GI", "CODE", "DOC", "NOTE"):
        nf = sum(1 for e in plan["edits"] + plan["docs"] if r in e["rules"])
        o.append(f"| {r} | {tot[r]} | {nf} |")
    o.append("")
    o.append(f"Edits (--apply-edits): {sum(len(e['changes']) for e in plan['edits'])} changes in "
             f"{len(plan['edits'])} files; docs (--apply-docs): {sum(len(e['changes']) for e in plan['docs'])} "
             f"changes in {len(plan['docs'])} files. 3D model paths checked (all inside the moved folders): "
             f"{P.models_checked}.\n")
    o.append(f"Lines that grow past 120 columns ({len(P.long)}; the planned text, new or changed lines): " +
             ", ".join(f"`{f}:{n}` ({w})" for f, n, w in P.long[:80]) + (" ..." if len(P.long) > 80 else "") + "\n")
    o.append(f"## Problems ({len(P.problems)})\n")
    o += [f"- {x}" for x in P.problems] or ["- none"]
    o.append("")
    o.append("## Moves (--apply-moves)\n")
    o.append("| From | To | Tracked files | Ignored moving along | Untracked |")
    o.append("|---|---|---|---|---|")
    for m in plan["moves"]:
        o.append(f"| `{m['from']}/` | `{m['to']}/` | {m['files']} | {len(m['ignored'])} | {len(m['untracked'])} |")
    o.append("")
    for sec, title in (("edits", "Edits (--apply-edits)"), ("docs", "Docs (--apply-docs)")):
        o.append(f"## {title}\n")
        o.append("| File (after the move) | Changes | Rules |")
        o.append("|---|---|---|")
        for e in plan[sec]:
            o.append(f"| `{e['path']}` | {len(e['changes'])} | "
                     f"{', '.join(f'{r} {n}' for r, n in sorted(e['rules'].items()))} |")
        o.append("")
    o.append("## The tool edits (CODE) and hand-written doc edits (DOC)\n")
    for e in plan["edits"] + plan["docs"]:
        for c in e["changes"]:
            if c["rule"] in ("CODE", "DOC", "GI"):
                o.append(f"- `{e['path']}`:{c['line']} ({c['rule']}): {c.get('why', '')}" if c["rule"] != "GI"
                         else f"- `{e['path']}`:{c['line']} (GI): `{c['old']}` -> `{c['new']}`")
    o.append("")
    o.append("## Relative paths (IN / REL)\n")
    for e in plan["edits"] + plan["docs"]:
        for c in e["changes"]:
            if c["rule"] in ("IN", "REL"):
                o.append(f"- `{e['path']}`:{c['line']} ({c['rule']}): `{c['old']}` -> `{c['new']}`")
    o.append("")
    o.append(f"Kept as written ({len(P.unresolved)}; listed for the scan):\n")
    o += [f"- `{u['file']}`:{u['line']}: `{u['token']}` ({u['why']})" for u in P.unresolved]
    o.append("")
    o.append("## Kept (counted)\n")
    for k, n in P.kept.most_common():
        o.append(f"- {k}: {n}")
    o.append("")
    o.append("### YAML scalars holding a root-relative board path (kept)\n")
    o += [f"- {x}" for x in P.kept_list.get("YAML scalar (data: emitted texts stay; notes / sources are dated "
                                            "records)", [])]
    o.append("")
    o.append(f"### A moved folder's name + separator the rule leaves (not a source path: or-lists, work paths without "
             f"work/ ...; {len(P.near)})\n")
    o += [f"- {x}" for x in P.near]
    o.append("")
    rk = [x for k, v in P.kept_list.items() if k.startswith("README \"<section>\"") for x in v]
    o.append(f"### README \"<section>\" mentions left as written ({len(rk)}: the board's own README has the section, or "
             f"the method doc has none)\n")
    o += [f"- {x}" for x in rk]
    o.append("")
    o.append("## The text changes per line (SRC / PH / DOCN / ANS)\n")
    for e in plan["docs"] + plan["edits"]:
        for c in e["changes"]:
            if c["rule"] in ("SRC", "PH", "DOCN", "ANS"):
                o.append(f"- `{e['path']}`:{c['line']}: `{c['old']}` -> `{c['new']}`")
    return "\n".join(o) + "\n"


# =========================================================================================== apply
def load_plan(path):
    p = Path(path)
    if not p.is_absolute():
        p = ROOT / p
    if not p.is_file():
        die(f"no plan {path}")
    plan = yaml.safe_load(p.read_text(encoding="utf-8"))
    if plan.get("problems"):
        die(f"the plan lists {len(plan['problems'])} problems: fix them and make a new dry run")
    return plan


def check_tree(plan, mode):
    d = dirty()
    if d:
        die(f"--{mode}: the tree has tracked changes ({len(d)}: {d[:3]}); commit or set them aside first")
    h = head()
    if mode == "apply-moves":
        if h != plan["base"]:
            die(f"--apply-moves: HEAD {h[:7]} is not the plan's BASE {plan['base'][:7]}: make a new dry run")
        return
    if subprocess.run(["git", "merge-base", "--is-ancestor", plan["base"], h], cwd=ROOT).returncode:
        die(f"--{mode}: the plan's BASE {plan['base'][:7]} is not an ancestor of HEAD {h[:7]}")
    a, b = tree_at(plan["base"]), tree_at(h)
    moved = set(plan["moved"])
    dm = plan.get("doc_moves") or {}
    allowed = {e["path"] for e in plan["edits"]} if mode == "apply-docs" else set()
    bad = []
    for f, blob in a.items():
        tgt = dm[f] if f in dm else f"{plan['pcb_dir']}/{f}" if f.split("/")[0] in moved else f
        if tgt not in b:
            bad.append(f"{f} -> {tgt}: missing in HEAD")
        elif b[tgt] != blob and tgt not in allowed:
            bad.append(f"{tgt}: changed since BASE outside the plan")
        if tgt != f and f in b:
            bad.append(f"{f}: still at its old place (moves not committed?)")
    if bad:
        die(f"--{mode}: HEAD is not BASE + the plan's earlier steps ({len(bad)}): " + "; ".join(bad[:5]))


def apply_moves(plan):
    check_tree(plan, "apply-moves")
    pcb = ROOT / plan["pcb_dir"]
    if pcb.exists() and any(pcb.iterdir()):
        die(f"--apply-moves: {plan['pcb_dir']}/ exists and is not empty")
    for m in plan["moves"]:
        if not ((ROOT / m["from"]).is_dir() if m.get("kind", "folder") == "folder" else (ROOT / m["from"]).is_file()):
            die(f"--apply-moves: {m['from']} not found")
        if (ROOT / m["to"]).exists():
            die(f"--apply-moves: {m['to']} exists already")
    pcb.mkdir(exist_ok=True)
    for m in plan["moves"]:
        (ROOT / m["to"]).parent.mkdir(parents=True, exist_ok=True)
    done = []
    for m in plan["moves"]:
        r = subprocess.run(["git", "mv", m["from"], m["to"]], cwd=ROOT, capture_output=True, encoding="utf-8")
        if r.returncode:
            print(f"--apply-moves: git mv {m['from']} {m['to']} FAILED: {r.stderr.strip()} (open handles? close KiCad, "
                  f"Explorer windows and shells inside the folder); done so far: {len(done)}", file=sys.stderr)
            return 2
        done.append(m)
        print(f"  git mv {m['from']} {m['to']}")
    bad = 0
    files = set(tracked())
    for m in plan["moves"]:
        if m.get("kind") == "file":
            ok = m["to"] in files and m["from"] not in files and (ROOT / m["to"]).is_file()
            bad += not ok
            print(f"  {'ok ' if ok else 'BAD'} {m['from']} -> {m['to']}")
            continue
        n = sum(1 for f in files if f.startswith(m["to"] + "/"))
        old_left = sum(1 for f in files if f.startswith(m["from"] + "/"))
        lost = [f for f in m.get("ignored") or [] if not (ROOT / (m["to"] + f[len(m["from"]):])).is_file()]
        ok = n == m["files"] and not old_left and not lost and not (ROOT / m["from"]).exists()
        bad += not ok
        print(f"  {'ok ' if ok else 'BAD'} {m['to']}/: {n} tracked files (plan {m['files']}), old place "
              f"{'gone' if not (ROOT / m['from']).exists() else 'STILL THERE'}, ignored files moved "
              f"{len(m.get('ignored') or []) - len(lost)} / {len(m.get('ignored') or [])}")
    st = git("status", "--porcelain=v1", "--untracked-files=no")
    kinds = Counter(x[:2].strip() for x in st.splitlines() if x.strip())
    print(f"  git status: {dict(kinds)} (only R = renames expected)")
    bad += any(k != "R" for k in kinds)
    print(f"--apply-moves: {len(done)} moves; {bad} failed the check. Next: commit 1 (moves only), then --apply-edits "
          f"(the root has no README.md until the new public one is written: after commit 3)")
    return 1 if bad else 0


def apply_files(entries, mode):
    news = []
    for e in entries:
        p = e["path"]
        if not (ROOT / p).is_file():
            die(f"--{mode}: {p} not found (moves done and committed?)")
        t = read(p)
        if sha(t) != e["sha256"]:
            die(f"--{mode}: {p} differs from the plan (sha256): made from another state; make a new dry run")
        try:
            new = apply_text(t, e["changes"])
        except ValueError as x:
            die(f"--{mode}: {p}: {x}")
        if sha(new) != e["sha256_after"]:
            die(f"--{mode}: {p}: the plan's changes do not give the planned text (sha256)")
        err = check_text(e, t, new)
        if err:
            die(f"--{mode}: {p}: {err}")
        news.append((e, t, new))
    for e, t, new in news:
        write_atomic(e["path"], new)
    bad = 0
    for e, t, new in news:
        back = read(e["path"])
        err = check_text(e, t, back)
        ok = sha(back) == e["sha256_after"] and not err
        bad += not ok
        print(f"  {'ok ' if ok else 'BAD'} {e['path']}: {len(e['changes'])} changes "
              f"({', '.join(f'{r} {n}' for r, n in sorted(e['rules'].items()))}){': ' + err if err else ''}")
    print(f"--{mode}: {len(news)} files written, {sum(len(e['changes']) for e, _, _ in news)} changes, "
          f"{bad} failed the read-back")
    return 1 if bad else 0


# =========================================================================================== scan
def scan(plan_path):
    plan = yaml.safe_load((ROOT / plan_path).read_text(encoding="utf-8")) if (ROOT / plan_path).is_file() else None
    if plan is None:
        die(f"--scan: no plan {plan_path} (the BASE resolutions come from it)")
    pcb, moved, base = plan["pcb_dir"], plan["moved"], plan["base"]
    probs, oks = [], []
    files = tracked()
    # (6) the folders
    for m in moved:
        if (ROOT / m).exists():
            probs.append(f"(6) {m}/ still at the root")
        n = sum(1 for f in files if f.startswith(f"{pcb}/{m}/"))
        want = next((x["files"] for x in plan["moves"] if x["from"] == m), None)
        (oks if n == want else probs).append(f"(6) {pcb}/{m}/: {n} tracked files (plan {want})")
    for s in plan["stay"]:
        (oks if (ROOT / s).is_dir() else probs).append(f"(6) {s}/ at the root")
    for f, t in (plan.get("doc_moves") or {}).items():
        ok = t in files and (f not in files or f == "README.md")     # a new public README.md may be there already
        (oks if ok else probs).append(f"(6) {f} -> {t}")
    # (1) root-relative paths to old places (the dry-run rules over the tree as it is now)
    entry_names = sorted({f.split("/")[2] for f in files if f.startswith(f"{pcb}/") and f.count("/") >= 2})
    alt = lambda xs: "|".join(re.escape(x) for x in sorted(xs, key=len, reverse=True))  # noqa: E731
    lb = r"(?<![A-Za-z0-9_.\\/<{$-])"
    ent = rf"(?:{alt(entry_names)})(?![A-Za-z0-9_-])"
    src_rx = re.compile(lb + rf"({alt(moved)})([/\\])(?={ent}|[\s`'\")\],;*]|$)", re.M)
    ph_rx = re.compile(lb + rf"(<[A-Za-z]+>|BOARD)([/\\])(?={ent})", re.M)
    P = Planner.__new__(Planner)
    P.problems = []
    listed = 0
    extra = [p for p in ("tools/publish_photos.py",) if (ROOT / p).is_file() and p not in files]
    R = text_rules()
    for path in files + extra:
        if not is_text(path) or not (ROOT / path).is_file() or keep_class(path):
            continue
        flat = flat_of(read(path))
        if NOTE in flat:
            flat = flat.replace(NOTE, " " * len(NOTE))                # the layout note names the old forms on purpose
        hits = [(m, "all") for rx in (src_rx, ph_rx) for m in rx.finditer(flat)]
        hits += [(m, "doc") for k in ("topr", "topprose", "readme", "docname", "ansnote") for m in R[k].finditer(flat)]
        hits += [(m, "doc") for k in ("ans", "ans_bare") for m in R[k].finditer(flat)
                 if not LIVE_USER.match(m.group(1) if k == "ans" else m.group(0).rstrip(".,;:)"))
                 and not re.match(r"output[/\\]user[/\\]<[A-Za-z]+> draw", m.group(1) if k == "ans" else m.group(0))]
        if not hits:
            continue
        starts = line_starts(flat)
        suf = Path(path).suffix.lower()
        sc = P.yaml_scalars(path, flat) if suf in (".yaml", ".yml") else None
        regs = P.regions(path, flat) if sc is None else None
        regs_doc = P.regions(path, flat, "doc") if suf == ".py" else regs
        for m, mode in hits:
            if any(rx.search(flat[max(0, m.start() - 40):m.end() + 40]) for rx, _ in KEEP_SPANS):
                continue
            pl = Planner.place(P, path, flat, starts, m.start(), sc, regs_doc if mode == "doc" else regs)
            if pl != "doc":
                continue
            ln, _ = lc(starts, m.start())
            probs.append(f"(1) {path}:{ln}: {m.group(0)!r} ({pl}) still names the old place")
            listed += 1
    if not listed:
        oks.append("(1) no root-relative path to an old board-folder place, no root doc name without docs/, no "
                   "output/answered/ or old output/user/ link outside the kept classes")
    # (2) the tools
    code_rx = [re.compile(r"\bROOT\s*/\s*(?:a\.)?(?:board|B|b|bname|name)\b"),
               re.compile(r"\{(?:a\.)?(?:board|B|b)\}[/\\](?:decisions|netlist|inputs\.yaml|registration\.yaml|models|"
                          r"reviews|README)")]
    n2 = 0
    for path in [f for f in files if f.startswith("tools/") and f.endswith(".py")] + extra:
        if keep_class(path):
            continue
        for k, line in enumerate(flat_of(read(path)).split("\n"), 1):
            for rx in code_rx:
                if rx.search(line):
                    probs.append(f"(2) {path}:{k}: {line.strip()[:140]}")
                    n2 += 1
    if not n2:
        oks.append("(2) tools: no ROOT / <board> and no {board}/<source entry> left")
    # (3) photos and models through the tools themselves
    import fa
    import decisions
    if not hasattr(paths, "board_dir"):
        probs.append("(3) tools/paths.py has no board_dir (edits not applied?)")
    else:
        n_in = n_same = n_exist = 0
        missing = []
        for B in [b for b in paths.boards()]:
            old_dir = B
            bt = git("show", f"{base}:{old_dir}/inputs.yaml", check=False)
            old_in = yaml.safe_load(bt) if bt else None
            b = fa.Board(B)
            for L in b.layer_names():
                n_in += 1
                new = b.photo_path(L)
                ov = (((old_in or {}).get("layers") or {}).get(L) or {}).get("file")
                old = (ROOT / old_dir / ov).resolve() if ov else None
                if old is not None and old == new:
                    n_same += 1
                else:
                    probs.append(f"(3) {B} {L}: now {new}, at BASE {old}")
                if new.exists():
                    n_exist += 1
                else:
                    missing.append(f"{B} {L}")
        oks.append(f"(3) inputs.yaml: {n_in} photo entries of {len(paths.boards())} boards; {n_same} resolve to the same "
                   f"file as at BASE; {n_exist} exist" + (f"; missing on disk (also at BASE): {missing}" if missing else ""))
        nm = nm_ok = 0
        for B in [b for b in paths.boards()]:
            D = decisions.Design(B)
            for fp in list(D.footprints.values()) + list(D.parts):
                md = fp.get("model") if isinstance(fp, dict) else None
                if isinstance(md, dict) and md.get("file"):
                    nm += 1
                    p = fa.model_path(D.b.dir, str(md["file"]))
                    if p.is_file():
                        nm_ok += 1
                    else:
                        probs.append(f"(3) {B}: 3D model {md['file']} -> {p} missing")
            fpd = [x for x in D.problems if "footprint_dirs" in x]
            probs += [f"(3) {B}: {x}" for x in fpd]
        (oks if nm == nm_ok else probs).append(f"(3) 3D models: {nm_ok} of {nm} model references resolve")
    # (4) the moved docs' relative links
    unres = {(u["file"], u["token"]) for u in plan.get("unresolved") or []}
    rel_rx = re.compile(r"(?<![A-Za-z0-9_.\\/-])((?:\.\.[/\\])+[^\s`'\"()\[\]<>|,;]*)")
    n4 = n4ok = 0
    for path in files:
        if not path.startswith(f"{pcb}/") or not path.endswith(".md") or keep_class(path):
            continue
        folder = path.rsplit("/", 1)[0]
        for m in rel_rx.finditer(flat_of(read(path))):
            tok = m.group(1).rstrip(".:").split("#", 1)[0]
            if not tok or tok in ("../", "..\\") or (path, tok) in unres:
                continue
            n4 += 1
            if (ROOT / pnorm(f"{folder}/{tok}")).exists():
                n4ok += 1
            else:
                probs.append(f"(4) {path}: {tok} does not resolve")
    (oks if n4 == n4ok else probs).append(f"(4) moved docs: {n4ok} of {n4} relative links resolve "
                                          f"({len(unres)} kept as written, listed in the plan)")
    # (5) .gitignore
    models = [f for f in files if re.match(rf"^{re.escape(pcb)}/[^/]+/models/", f)]
    probes = [f"{pcb}/S206_32FPS/models/Maker_probe.step", f"{pcb}/S206_32FPS/models/probe.txt",
              f"{pcb}/S206_32FPS/models/INDEX.md", f"{pcb}/Mosaic_PCB604_REV_B/models/Sensor_COB_probe.step",
              f"{pcb}/sensors_common/models/Other_probe.wrl"]
    want_ign = {probes[0]: True, probes[1]: True, probes[2]: False, probes[3]: False, probes[4]: True}
    # bytes in and out: a text-mode pipe on Windows would turn the '\n' between the paths into '\r\n'
    r = subprocess.run(["git", "check-ignore", "--no-index", "-v", "-n", "--stdin", "-z"], cwd=ROOT,
                       input="\0".join(models + probes).encode("utf-8") + b"\0", capture_output=True)
    res = {}
    out = r.stdout.decode("utf-8").split("\0")
    for k in range(0, len(out) - 3, 4):                 # -z -v: <source> NUL <line> NUL <pattern> NUL <path> NUL
        src_, _ln, pat, p = out[k:k + 4]
        res[p] = bool(pat) and not pat.startswith("!")
    nores = [f for f in models + probes if f not in res]
    if nores:
        probs.append(f"(5) git check-ignore gave no answer for {len(nores)} paths: {nores[:3]}")
    ign = [f for f in models if res.get(f)]
    (oks if not ign else probs).append(f"(5) .gitignore: {len(models) - len(ign)} of {len(models)} tracked model files "
                                       f"not ignored" + (f"; IGNORED: {ign}" if ign else ""))
    for p, w in want_ign.items():
        (oks if res.get(p) == w else probs).append(f"(5) probe {p}: ignored {res.get(p)} (want {w})")
    print(f"pcb_move --scan at {head()[:7]} (BASE {base[:7]})")
    for x in oks:
        print("  ok  ", x)
    for x in probs:
        print("  PROBLEM", x)
    print(f"--scan: {len(oks)} ok, {len(probs)} problems")
    return 1 if probs else 0


# =========================================================================================== snapshot / check
class MoveNames:
    """rename_check.py's names interface for the move: every board keeps its name (the nine current boards), so every
    mapping is the identity; V1-V3 (a rename's moves / plan / scan) do not apply (pcb_move --scan does that)."""

    def __init__(self):
        stay = getattr(paths, "ROOT_BOARDS", STAY)
        self.B = {b: b for b in paths.boards() if b not in stay}
        self.sensors, self.land, self.pprefix, self.texts, self.dec = [], {}, {}, [], {}
        self.identity = True

    def boards(self):
        return list(self.B.items())

    def pair_new(self, pair):
        return pair

    def tokens(self, s):
        return s

    def emitted(self, s, esc=None):
        return s

    def files(self, s, old=None, new=None):
        return s

    def pair(self, s, pair=None, old_prefix=None):
        return s

    def path(self, p):
        return p

    def moved_folders(self):
        return []

    def manifest_files(self):
        return []

    def fab_boards(self):
        return self.boards()

    def bv_boards(self):
        return self.boards()


def src_dir(b):
    """A board's source folder in either state: pcb/<b>/ after the move (paths.board_dir), <b>/ before it."""
    return paths.board_dir(b) if hasattr(paths, "board_dir") else ROOT / b


def rc_module():
    import rename_check as RC

    def finish_dirs(b, st, existing=True):
        F = yaml.safe_load((src_dir(b) / "decisions" / "fab.yaml").read_text(encoding="utf-8")) or {}
        s = next((x for x in F.get("sets") or [] if x.get("name") == st), None) or {}
        out = [(str(f), paths.fab_finish_dir(b, st, str(f))) for f in s.get("finishes") or []]
        return [x for x in out if x[1].is_dir()] if existing else out

    RC.make_names = lambda a: MoveNames()
    RC.finish_dirs = finish_dirs
    return RC


def snapshot(a):
    RC = rc_module()
    ns = argparse.Namespace(snapshot=a.snapshot, logs=a.logs, tag=a.tag, map=None, identity=True, boards=None)
    return RC.snapshot(ns)


CHECKS = ["V4", "V5", "V6", "V7", "V8", "V9", "V10"]


def make_checker(RC, ns):
    moved = sorted(list(MoveNames().B) + list(SHARED), key=len, reverse=True)
    names = "|".join(re.escape(x) for x in moved)
    rx = re.compile(rf"(?<![A-Za-z0-9_.\\/-])({names})(?=[/\\](?:decisions|netlist|reviews|inputs\.yaml|models|"
                    rf"registration\.yaml|footprints|README))")
    pcb_dir = getattr(paths, "PCB_DIR", PCB)

    class MoveChecker(RC.Checker):
        def map_line(self, s, old, new):
            # a log line of the tree before the move names <B>/decisions/..., after it pcb/<B>/decisions/... (sch.py's
            # "(... /decisions/schematic)", schcheck.py's ERC / Netlist lines); nothing else is mapped
            return rx.sub(lambda m: f"{pcb_dir}/{m.group(1)}", super().map_line(s, old, new))

        def v4(self):
            if getattr(self.a, "part", None) != "selftest":
                return super().v4()
            # the self-test part of V4 alone (rename_check.py runs it only without --boards)
            lb, la = self.log(self.a.before_tag, "draw_selftest"), self.log(self.a.tag, "draw_selftest")
            self.compare_lines("V4", "selftest draw log", self.draw_lines(lb), self.draw_lines(la), "selftest",
                               "selftest")
            if la is not None and not re.search(r"^readback check: 0 differences", la, re.M):
                self.R.bad("V4", "selftest: readback check is not 0 differences")

    return MoveChecker(ns)


def check_ns(a, only, boards=None, part=None):
    return argparse.Namespace(before=a.before, plan=f"{OUT_DIR}/no_plan.yaml", logs=a.logs, tag=a.tag, before_tag=None,
                              report=None, only=only, identity=True, boards=boards, map=None, part=part)


def report_text(RC, C, only):
    text = RC.write_report(C, only, None)
    text = text.replace("# Board rename: verification (tools/rename_check.py)",
                        "# The restructure (pcb/ + docs/): verification (tools/pcb_move.py --check: rename_check.py "
                        "V4-V10, every board mapped to itself, log lines' <B>/decisions/... -> pcb/<B>/decisions/...)", 1)
    return text.replace("; IDENTITY MODE (test)", "", 1)


def check(a):
    """rename_check.py V4-V10 against the snapshot. With --jobs > 1 (the default: the CPU count) it splits itself into
    parts that run at once - one per board (V4 its three builds' samecopper, V5-V7 its schematic, V9 its fab sets),
    one for the pairs and every review page / boardview (V8, V10), one for the self-test's V4 lines - and joins their
    rows into one report (check by check, the boards in order)."""
    RC = rc_module()
    if a.part or a.boards or a.jobs <= 1:
        ns = check_ns(a, a.only or ",".join(CHECKS), a.boards, a.part)
        C = make_checker(RC, ns)
        only = C.run()
        if a.rows_out:
            Path(a.rows_out).write_text(json.dumps({c: C.R.rows.get(c, []) for c in only}), encoding="utf-8")
            return 1 if C.R.failed() else 0
        text = report_text(RC, C, only)
    else:
        import concurrent.futures as cf
        import tempfile
        tmp = Path(tempfile.mkdtemp(prefix="pcbmove_check_"))
        only = [c for c in CHECKS if not a.only or c in a.only.upper().split(",")]
        parts = [(b, ["--boards", b, "--only", ",".join(c for c in only if c in ("V4", "V5", "V6", "V7", "V9"))])
                 for b in MoveNames().B]
        parts += [("pairs+pages", ["--only", ",".join(c for c in only if c in ("V8", "V10"))])]
        parts += [("selftest", ["--part", "selftest", "--only", "V4"])] if "V4" in only else []
        parts = [(n, x) for n, x in parts if x[x.index("--only") + 1]]

        def run_part(name, extra):
            out = tmp / f"{name}.json"
            cmd = [sys.executable, str(Path(__file__)), "--check", "--before", a.before, "--logs", a.logs, "--tag", a.tag,
                   "--jobs", "1", "--rows-out", str(out)] + extra
            r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
            rows = json.loads(out.read_text(encoding="utf-8")) if out.is_file() else None
            return name, r.returncode, rows, (r.stderr or "")[-400:]

        t0 = datetime.datetime.now()
        with cf.ThreadPoolExecutor(max_workers=a.jobs) as ex:
            res = list(ex.map(lambda p: run_part(*p), parts))
        C = make_checker(RC, check_ns(a, ",".join(only)))
        import shutil
        shutil.rmtree(C.tmp, ignore_errors=True)               # this one only collects the parts' rows
        for name, rc, rows, err in res:
            if rows is None:
                C.R.missing(only[0], f"part {name}: no result (exit {rc}): {err.strip()}")
                continue
            for c in only:
                for st, t in rows.get(c, []):
                    C.R.add(c, st, t)
        shutil.rmtree(tmp, ignore_errors=True)
        text = report_text(RC, C, only)
        secs = (datetime.datetime.now() - t0).total_seconds()
        text = text.replace("\n| Check |", f"\n{len(parts)} parts at once ({', '.join(n for n, _ in parts)}), "
                                          f"{secs / 60:.1f} min.\n\n| Check |", 1)
    if a.report:
        p = Path(a.report) if Path(a.report).is_absolute() else ROOT / a.report
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")
    print(text)
    return 1 if C.R.failed() else 0


# =========================================================================================== main
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--apply-moves", metavar="PLAN")
    g.add_argument("--apply-edits", metavar="PLAN")
    g.add_argument("--apply-docs", metavar="PLAN")
    g.add_argument("--scan", nargs="?", const=f"{OUT_DIR}/plan.yaml", metavar="PLAN")
    g.add_argument("--snapshot", metavar="DIR", help="rename_check.py's snapshot (before the move)")
    g.add_argument("--check", action="store_true", help="rename_check.py V4-V10 against --before (after the rebuild)")
    ap.add_argument("--out", default=OUT_DIR, help="dry run: the plan's folder (default work/pcbmove)")
    ap.add_argument("--logs", help="--snapshot / --check: the run's log folder")
    ap.add_argument("--tag", help="--snapshot / --check: the run's log prefix (e.g. mk / pm1)")
    ap.add_argument("--before", default=f"{OUT_DIR}/before", help="--check: the snapshot (default work/pcbmove/before)")
    ap.add_argument("--report", help="--check: write the report here too")
    ap.add_argument("--only", help="--check: e.g. V4,V5 (default V4-V10)")
    ap.add_argument("--boards", help="--check: only these boards (a partial test)")
    ap.add_argument("--jobs", type=int, default=os.cpu_count() or 8,
                    help="--check: parts run at once (default the CPU count; 1 = one process, checks in order)")
    ap.add_argument("--part", help=argparse.SUPPRESS)          # --check: 'selftest' = the self-test's V4 lines alone
    ap.add_argument("--rows-out", help=argparse.SUPPRESS)      # --check part: write the rows as JSON, no report
    a = ap.parse_args()
    if a.apply_moves:
        sys.exit(apply_moves(load_plan(a.apply_moves)))
    if a.apply_edits:
        plan = load_plan(a.apply_edits)
        check_tree(plan, "apply-edits")
        sys.exit(apply_files(plan["edits"], "apply-edits"))
    if a.apply_docs:
        plan = load_plan(a.apply_docs)
        check_tree(plan, "apply-docs")
        sys.exit(apply_files(plan["docs"], "apply-docs"))
    if a.scan:
        sys.exit(scan(a.scan))
    if a.snapshot:
        if not a.logs or not a.tag:
            die("--snapshot needs --logs and --tag (the shared build's logs, e.g. work/mark/logs mk)")
        sys.exit(snapshot(a))
    if a.check:
        if not a.logs or not a.tag:
            die("--check needs --logs and --tag (the rebuild's logs, e.g. work/pcbmove/logs pm1)")
        sys.exit(check(a))
    P = Planner()
    entries = P.build()
    plan = write_plan(P, entries, a.out)
    tot = Counter()
    for e in plan["edits"] + plan["docs"]:
        tot.update(e["rules"])
    nf = sum(1 for m in plan["moves"] if m.get("kind") == "file")
    print(f"pcb_move dry run at {P.base[:7]}: {len(plan['moves']) - nf} folders + {nf} docs "
          f"({sum(m['files'] for m in plan['moves'])} files); edits {len(plan['edits'])} files / {sum(len(e['changes']) for e in plan['edits'])} changes; docs "
          f"{len(plan['docs'])} files / {sum(len(e['changes']) for e in plan['docs'])} changes; rules "
          f"{dict(sorted(tot.items()))}; kept {sum(P.kept.values())}; near {len(P.near)}; problems {len(P.problems)}")
    for x in P.problems:
        print("PROBLEM:", x)
    print(f"plan: {a.out}/plan.yaml, {a.out}/plan.md")
    sys.exit(1 if P.problems else 0)


if __name__ == "__main__":
    main()
