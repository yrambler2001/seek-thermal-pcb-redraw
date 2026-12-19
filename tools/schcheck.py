"""schcheck.py -- checks of one board's KiCad schematic (report-only: it changes nothing and decides nothing).

  schcheck.py <B> [--work NAME | --dir PATH] [--report DIR] [--no-erc] [--no-parity] [--no-net] [--no-lint]
  schcheck.py --pair <S>+<M> [--work NAME | --dir PATH | --netlist XML | --from-decisions] [--map FILE]
              [--report DIR]

Finds <B>.kicad_sch: the board folder (default; tools/paths.py board_out), work/<B>/schematic/<NAME>/ (--work, the
writer's private build), or PATH (--dir: a folder or a .kicad_sch file; one inside output/ reports like the default). KiCad's own tools run on a scratch COPY of the project in the report folder
(<report>/proj), so nothing is ever written beside the schematic. Report folder: work/<B>/schematic/check/ (default),
work/<B>/schematic/<NAME>/check/ (--work), <PATH>/check/ (--dir), or --report DIR.

Checks (each section lists its problems; exit code 0 even with problems, 2 when a check cannot run):
  ERC      kicad-cli sch erc --severity-all; items grouped by type; the accepted list
           pcb/<B>/decisions/schematic/erc_accepted.yaml ([{type, where, note}]: `where` = a text found in the item
           (sheet, description, item descriptions) or [x, y] in mm (an item within 0.5 mm)) is subtracted; entries
           that match nothing are listed as stale.
  Parity   kicad-cli pcb drc --schematic-parity on the PCB copy beside the schematic; the known kind "Pad missing
           net given by schematic (unconnected-(...))" is filtered where the PCB pad has no net; the rest by kind.
  Netlist  kicad-cli sch export netlist vs pcb/<B>/decisions/nets.yaml (tools/decisions.py): PAD SETS (every PCB net's
           pads = one schematic net's pads, no extra joins, no-net pads alone, missing pads / extra pins); NAME
           differences separately (KiCad's /sheet/NAME and Net-(..) names are expected until the PCB names are
           synced), written as a map PCB name -> schematic name: names_map.yaml (work/<B>/schematic/, or the
           --work folder, or the report folder for --dir).
  Lint     drawing quality from the .kicad_sch itself (every sheet file): items off the 1.27 mm grid; dangling
           wire ends; a wire end / pin on the middle of a wire without a junction (KiCad does not connect it);
           4-way joins; overlapping / diagonal / zero-length wires; labels not on a wire; no-connect flags off a
           pin; overlapping texts (fields, labels, pin names / numbers, notes), texts over symbol bodies or wires,
           symbols overlapping, wires through bodies, pins ending in another body; fields stored turned 180 / 270
           (KiCad shows them turned back: "upside down"); drawings (a KiCad group of sheet graphics: the pad maps of
           tools/sch.py `padmaps:` and tables (`tables:`)): no text, wire, symbol body or pin of the circuit on one,
           no block frame line through one, no two overlapping (their own texts are checked like any text); style
           notes (redundant junctions, a field on its own body, vertical field text). Text boxes are estimated
           from KiCad's stroke-font advance widths (measured from its SVG export) and its placement rules;
           tolerance 0.1 mm.
  --pair   the combined pair project (work/pairs/<S>_<M>/<S>_<M>.kicad_sch as tools/sch.py --pair writes it; --work NAME:
           work/pairs/NAME/; --dir) vs the complete board
           through the role map schematic_common/pairs/<pair>.yaml (format in that folder's files): series parts
           and the mated connector are passed through, parts mapped to their complete-board roles, then the pad
           sets compared. With a pair project (or --netlist, its kicadxml export) the pair is also checked against
           its own two boards: the same nets, joined only through the mated connector (a global name used on both
           boards, e.g. +2V8, joins nets the boards keep apart). --from-decisions builds the pair netlist from the
           two boards' nets.yaml + the map's mating table instead (a test of the map before the project exists).
           The pair's ERC: KiCad's items minus each board's own accepted list (on its sheets) minus the map's `erc`.

Output: a summary on stdout and <report>/schcheck.json (every finding, with sheet, x / y in mm, what)."""
from __future__ import annotations

import argparse
import collections
import json
import math
import re
import shutil
import subprocess
import sys
import time
import xml.etree.ElementTree as ET
from pathlib import Path

import yaml

TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parent
sys.path.insert(0, str(TOOLS))
import paths  # noqa: E402
KCLI = paths.KICAD_CLI
GRID = 1.27
EPS = 1e-4          # mm: KiCad's schematic unit is 100 nm
TOL = 0.1           # mm: overlaps smaller than this are not reported


def die(msg):
    print("ERROR:", msg, file=sys.stderr)
    sys.exit(2)


# ======================================================================== S-expressions
class Sym(str):
    """A bare (unquoted) token."""


_TOK = re.compile(r'\s*(?:(\()|(\))|"((?:[^"\\]|\\.)*)"|([^\s()"]+))', re.S)
_ESC = re.compile(r'\\(.)', re.S)


def parse(text):
    stack, cur, pos, n = [], [], 0, len(text)
    while pos < n:
        m = _TOK.match(text, pos)
        if not m:
            if not text[pos:].strip():
                break
            raise ValueError(f"bad token at {pos}: {text[pos:pos + 40]!r}")
        pos = m.end()
        if m.group(1):
            stack.append(cur)
            cur = []
        elif m.group(2):
            done, cur = cur, stack.pop()
            cur.append(done)
        elif m.group(3) is not None:
            cur.append(_ESC.sub(lambda e: {"n": "\n", "t": "\t"}.get(e.group(1), e.group(1)), m.group(3)))
        else:
            cur.append(Sym(m.group(4)))
    return cur[0] if len(cur) == 1 else cur


def find(x, key):
    for c in x:
        if isinstance(c, list) and c and c[0] == key:
            return c
    return None


def find_all(x, key):
    return [c for c in x if isinstance(c, list) and c and c[0] == key]


def f(v, d=0.0):
    try:
        return float(v)
    except (TypeError, ValueError):
        return d


def yes(node):
    """(hide yes) / (hide) / bare `hide` token -> True."""
    return node is not None and (len(node) == 1 or str(node[1]) == "yes")


# ======================================================================== locating the files
def locate(a):
    B = a.board
    if a.dir:
        p = Path(a.dir).resolve()
        if p.is_file():
            sch = p
        else:
            cands = [p / f"{B}.kicad_sch"] if (p / f"{B}.kicad_sch").exists() else \
                [s for s in sorted(p.glob("*.kicad_sch")) if s.with_suffix(".kicad_pro").exists()]
            if len(cands) != 1:
                die(f"{p}: no single root schematic ({B}.kicad_sch, or one .kicad_sch with a .kicad_pro): {cands}")
            sch = cands[0]
        inside_out = paths.is_output(sch)
        rep = Path(a.report).resolve() if a.report else \
            (ROOT / "work" / B / "schematic" / "check" if inside_out else sch.parent / "check")
        names = (ROOT / "work" / B / "schematic" / "names_map.yaml") if inside_out else rep / "names_map.yaml"
    elif a.work:
        if not re.fullmatch(r"[A-Za-z0-9_-]+", a.work):
            die(f"--work name {a.work!r}: use letters, digits, '_' or '-' only")
        d = ROOT / "work" / B / "schematic" / a.work
        sch = d / f"{B}.kicad_sch"
        rep = Path(a.report).resolve() if a.report else d / "check"
        names = d / "names_map.yaml"
    else:
        sch = paths.board_out(B) / f"{B}.kicad_sch"
        rep = Path(a.report).resolve() if a.report else ROOT / "work" / B / "schematic" / "check"
        names = ROOT / "work" / B / "schematic" / "names_map.yaml"
    if not sch.exists():
        die(f"no schematic {sch}")
    return sch, rep, names


def kcli(args, timeout=900):
    if not KCLI.exists():
        die(f"kicad-cli not found: {KCLI}")
    r = subprocess.run([str(KCLI)] + [str(x) for x in args], capture_output=True, text=True, timeout=timeout)
    return r.returncode, (r.stdout + r.stderr).strip()


def scratch_copy(sch, sheet_files, rep):
    """Copy the project (schematic files, project, PCB, rules, libraries, lib tables, *.pretty) to <rep>/proj."""
    proj = rep / "proj"
    if proj.exists():
        shutil.rmtree(proj)
    proj.mkdir(parents=True)
    src = sch.parent
    keep = {".kicad_sch", ".kicad_pro", ".kicad_pcb", ".kicad_dru", ".kicad_sym", ".kicad_prl"}
    for p in src.iterdir():
        if p.is_file() and (p.suffix in keep or p.name in ("sym-lib-table", "fp-lib-table")):
            shutil.copy2(p, proj / p.name)
        elif p.is_dir() and p.suffix == ".pretty":
            shutil.copytree(p, proj / p.name)
    for sf in sheet_files:  # sub-sheets in sub-folders keep their relative place
        rel = sf.relative_to(src) if src in sf.parents else None
        if rel is not None and not (proj / rel).exists():
            (proj / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(sf, proj / rel)
    return proj / sch.name


# ======================================================================== ERC
def check_erc(board, sch_copy, rep, accepted_file):
    out = rep / "erc.json"
    if out.exists():
        out.unlink()
    rc, msg = kcli(["sch", "erc", "--format", "json", "--severity-all", "--units", "mm", "-o", out, sch_copy])
    if not out.exists():
        return {"error": f"kicad-cli sch erc failed (rc {rc}): {msg[-400:]}"}
    e = json.loads(out.read_text(encoding="utf-8"))
    items = []
    for sh in e.get("sheets", []):
        for v in sh.get("violations", []):
            its = v.get("items", [])
            pos = its[0].get("pos", {}) if its else {}
            items.append({"sheet": sh.get("path", "/"), "type": v.get("type"), "severity": v.get("severity"),
                          "description": v.get("description", ""), "excluded": bool(v.get("excluded")),
                          "items": [i.get("description", "") for i in its],
                          "pos": [[round(f(i.get("pos", {}).get("x")), 4), round(f(i.get("pos", {}).get("y")), 4)]
                                  for i in its],
                          "x": round(f(pos.get("x")), 3), "y": round(f(pos.get("y")), 3)})
    acc, acc_problems = [], []
    if accepted_file.exists():
        try:
            data = yaml.safe_load(accepted_file.read_text(encoding="utf-8")) or []
        except Exception as ex:
            data = []
            acc_problems.append(f"{accepted_file.name}: not readable ({str(ex).splitlines()[0]})")
        if not isinstance(data, list):
            acc_problems.append(f"{accepted_file.name}: expected a list of {{type, where, note}}")
            data = []
        for i, en in enumerate(data):
            if not isinstance(en, dict) or "type" not in en or "where" not in en:
                acc_problems.append(f"{accepted_file.name} entry {i + 1}: needs type and where ({en})")
                continue
            extra = set(en) - {"type", "where", "note"}
            if extra:
                acc_problems.append(f"{accepted_file.name} entry {i + 1}: unknown field(s) {', '.join(sorted(extra))}")
            acc.append({"i": i + 1, **en, "hits": 0})

    def matches(en, it):
        if en["type"] not in ("*", it["type"]):
            return False
        w = en["where"]
        if isinstance(w, list) and len(w) == 2:
            return any(math.hypot(p[0] - f(w[0]), p[1] - f(w[1])) <= 0.5 for p in it["pos"])
        blob = " | ".join([it["sheet"], it["description"]] + it["items"])
        return str(w) in blob

    left, accepted = [], []
    for it in items:
        en = next((en for en in acc if matches(en, it)), None)
        if en:
            en["hits"] += 1
            it["accepted"] = f"entry {en['i']}: {en.get('note', '')}"
            accepted.append(it)
        elif it["excluded"]:
            accepted.append(dict(it, accepted="excluded in the project"))
        else:
            left.append(it)
    stale = [f"entry {en['i']} ({en['type']}, {en['where']}) matches nothing" for en in acc if not en["hits"]]
    return {"total": len(items), "accepted": accepted, "left": left, "stale": stale, "problems": acc_problems,
            "ignored_checks": [c.get("key") for c in e.get("ignored_checks", [])]}


# ======================================================================== parity
_NONET = re.compile(r"^Pad missing net given by schematic \(unconnected-\(")


def check_parity(pcb_copy, rep):
    out = rep / "drc_parity.json"
    if out.exists():
        out.unlink()
    rc, msg = kcli(["pcb", "drc", "--schematic-parity", "--format", "json", "--severity-all", "--units", "mm",
                    "-o", out, pcb_copy])
    if not out.exists():
        return {"error": f"kicad-cli pcb drc failed (rc {rc}): {msg[-400:]}"}
    d = json.loads(out.read_text(encoding="utf-8"))
    known, left = [], []
    for v in d.get("schematic_parity", []):
        its = v.get("items", [])
        pos = its[0].get("pos", {}) if its else {}
        it = {"type": v.get("type"), "severity": v.get("severity"), "description": v.get("description", ""),
              "items": [i.get("description", "") for i in its],
              "x": round(f(pos.get("x")), 3), "y": round(f(pos.get("y")), 3)}
        nonet = _NONET.match(it["description"]) and all("[<no net>]" in i for i in it["items"] if i.startswith("Pad "))
        (known if nonet else left).append(it)
    drc = collections.Counter(v.get("type") for v in d.get("violations", []) if not v.get("excluded"))
    return {"total": len(known) + len(left), "known": known, "left": left, "drc_other": dict(drc),
            "unconnected": len(d.get("unconnected_items", []))}


# ======================================================================== netlist vs nets.yaml
def export_netlist(sch_copy, rep, name="netlist.xml"):
    out = rep / name
    if out.exists():
        out.unlink()
    rc, msg = kcli(["sch", "export", "netlist", "--format", "kicadxml", "-o", out, sch_copy])
    if not out.exists():
        die(f"kicad-cli sch export netlist failed (rc {rc}): {msg[-400:]}")
    return read_netlist(out)


def read_netlist(path):
    t = ET.parse(path).getroot()
    nets = {}
    for n in t.iter("net"):
        name = n.get("name")
        if name in nets:          # KiCad's names are unique; keep both if a file says otherwise
            name = f"{name}#{n.get('code')}"
        nets[name] = sorted({f"{x.get('ref')}.{x.get('pin')}" for x in n.iter("node")
                             if not str(x.get("ref")).startswith("#")})
    comps = {}
    for c in t.iter("comp"):
        props = {p.get("name"): p.get("value") for p in c.iter("property")}
        comps[c.get("ref")] = {"value": c.findtext("value"), "footprint": c.findtext("footprint"),
                               "board_only": "exclude_from_board" in props}
    return {k: v for k, v in nets.items() if v}, comps


def pcb_design(board):
    sys.path.insert(0, str(TOOLS))
    import decisions  # noqa: E402  (imported late: fa needs cv2 / numpy)
    d = decisions.Design(board)
    nets = {n["net"]: sorted({str(p) for p in (n.get("pads") or [])}) for n in d.nets}
    return d, nets, set(d.pad_index), [str(p["ref"]) for p in d.parts]


def compare_pads(pcb_nets, pcb_pads, sch_nets):
    """Pad-set comparison. pcb_nets {name: [pads]}, pcb_pads = every PCB pad (REF.NUM), sch_nets {name: [pads]}.
    Returns (problems, matched [(pcb name, sch name)], stats)."""
    p_of = {p: n for n, ps in pcb_nets.items() for p in ps}
    s_of = {}
    for n, ps in sch_nets.items():
        for p in ps:
            s_of[p] = n
    probs = []
    sch_pins = set(s_of)
    missing = sorted(pcb_pads - sch_pins, key=pad_key)
    extra = sorted(sch_pins - pcb_pads, key=pad_key)
    by_ref = collections.defaultdict(list)
    for p in pcb_pads:
        by_ref[p.split(".", 1)[0]].append(p)
    miss_refs = sorted({p.split(".", 1)[0] for p in missing if all(q in missing for q in by_ref[p.split(".", 1)[0]])},
                       key=ref_key)
    if miss_refs:
        probs.append({"kind": "part_missing", "what": f"parts not in the schematic (no pin at all): {', '.join(miss_refs)}",
                      "refs": miss_refs})
    lone = [p for p in missing if p.split(".", 1)[0] not in miss_refs]
    if lone:
        probs.append({"kind": "pad_without_pin", "what": f"PCB pads with no schematic pin: {', '.join(lone)}", "pads": lone})
    sch_refs = {p.split(".", 1)[0] for p in extra}
    if extra:
        unknown = sorted({r for r in sch_refs if r not in by_ref}, key=ref_key)
        pins = [p for p in extra if p.split(".", 1)[0] in by_ref]
        if unknown:
            probs.append({"kind": "part_extra", "what": f"schematic parts not on the PCB: {', '.join(unknown)}", "refs": unknown})
        if pins:
            probs.append({"kind": "pin_without_pad", "what": f"schematic pins with no PCB pad: {', '.join(pins)}", "pads": pins})
    matched, nsplit, njoin = [], 0, 0
    for n, ps in sorted(pcb_nets.items()):
        groups = collections.defaultdict(list)
        for p in ps:
            if p in s_of:
                groups[s_of[p]].append(p)
        if len(groups) > 1:
            nsplit += 1
            probs.append({"kind": "split", "net": n, "what": f"PCB net {n} is split in the schematic: " +
                          "; ".join(f"{g}: {', '.join(sorted(v, key=pad_key))}" for g, v in sorted(groups.items()))})
        elif len(groups) == 1:
            g = next(iter(groups))
            others = [p for p in sch_nets[g] if p in pcb_pads and p_of.get(p) != n]
            if not others:
                matched.append((n, g))
    seen, nin_part = set(), 0
    for g, ps in sorted(sch_nets.items()):
        pn = collections.defaultdict(list)
        for p in ps:
            if p in pcb_pads:
                pn[p_of.get(p)].append(p)
        if len(pn) == 1 and None in pn and len(pn[None]) > 1:
            pads_ = sorted(pn[None], key=pad_key)
            if len({p.split(".", 1)[0] for p in pads_}) == 1 and len(ps) == len(pads_):
                # one part's own no-net pads on one schematic net and nothing else (a stacked pin, e.g. Nano_PCB5070_REV_8's P1 shell
                # S1-S4: the part joins them itself; orchestrator, phase 2): a note, not a join
                nin_part += 1
                probs.append({"kind": "in_part", "net": g, "what": f"schematic net {g} ties one part's no-net pads "
                              f"together (stacked pin; the part joins them itself): {', '.join(pads_)}"})
                continue
            njoin += 1
            probs.append({"kind": "joined", "net": g, "what": f"schematic net {g} joins pads that have no net on the "
                          f"PCB: {', '.join(pads_)}"})
        if len(pn) > 1 and g not in seen:
            seen.add(g)
            njoin += 1
            desc = "; ".join(f"{k if k else '(no net on the PCB)'}: {', '.join(sorted(v, key=pad_key))}"
                             for k, v in sorted(pn.items(), key=lambda kv: str(kv[0])))
            probs.append({"kind": "joined", "net": g, "what": f"schematic net {g} joins pads of several PCB nets: {desc}"})
    nonet = [p for p in pcb_pads if p not in p_of and p in s_of]
    single = sum(1 for p in nonet if len([q for q in sch_nets[s_of[p]] if q in pcb_pads]) == 1)
    stats = {"pcb_nets": len(pcb_nets), "same_pads": len(matched), "split": nsplit, "joined": njoin, "in_part": nin_part,
             "no_net_pads": len([p for p in pcb_pads if p not in p_of]), "no_net_alone": single,
             "missing_pads": len(missing), "extra_pins": len(extra)}
    return probs, matched, stats


def pad_key(p):
    r, _, n = p.partition(".")
    return ref_key(r) + (int(n) if n.isdigit() else 10 ** 6, n)


def ref_key(r):
    m = re.match(r"([A-Za-z_#]*)(\d*)(.*)", r)
    return (m.group(1), int(m.group(2)) if m.group(2) else -1, m.group(3))


def name_kind(pcb, sch):
    if sch.startswith("Net-("):
        return "unnamed"
    if sch.startswith("/") and sch.rsplit("/", 1)[-1] == pcb:
        return "path"
    return "other"


def write_names_map(path, matched, board, sch):
    # an automatic name's "/" (from a pin name) is stored escaped as {slash} on the PCB (KiCad's form; sch.py --names)
    def stored(s):
        return "Net-(" + s[5:].replace("/", "{slash}") if s.startswith("Net-(") else s
    diff = [(p, stored(s), name_kind(p, stored(s))) for p, s in matched if p != stored(s)]
    path.parent.mkdir(parents=True, exist_ok=True)
    lines = [f"# names_map: PCB net name -> schematic (KiCad) net name, for nets with the same pads",
             f"# written by tools/schcheck.py {time.strftime('%Y-%m-%d %H:%M')} from {rel(sch)} (board {board})",
             "# kinds: path = a local label (KiCad adds the sheet path); unnamed = KiCad's Net-(..) name; other = another name",
             f"# {len(diff)} of {len(matched)} same-pad nets differ" + ("" if diff else " (nothing to rename)")]
    for p, s, k in sorted(diff):
        lines.append(f"{json.dumps(p)}: {json.dumps(s)}  # {k}")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return diff


def rel(p):
    try:
        return Path(p).resolve().relative_to(ROOT).as_posix()
    except ValueError:
        return str(p)


# ======================================================================== the schematic model (for the lint)
# KiCad's stroke font: advance per character / text size (measured from kicad-cli's SVG export, KiCad 10.0.8);
# a string's width = size * sum + 0.0254 per character + 0.2032 (default pen 0.1524)
ADV = {' ': 0.7419, '!': 0.4562, '"': 0.7419, '#': 0.98, '$': 0.9324, '%': 1.1228, '&': 1.2181, "'": 0.4562,
       '(': 0.6467, ')': 0.6467, '*': 0.7419, '+': 1.2181, ',': 0.4562, '-': 1.2181, '.': 0.4562, '/': 1.0276,
       '0': 0.9324, '1': 0.9324, '2': 0.9324, '3': 0.9324, '4': 0.9324, '5': 0.9324, '6': 0.9324, '7': 0.9324,
       '8': 0.9324, '9': 0.9324, ':': 0.4562, ';': 0.4562, '<': 1.2181, '=': 1.2181, '>': 1.2181, '?': 0.8372,
       '@': 1.2657, 'A': 0.8372, 'B': 0.98, 'C': 0.98, 'D': 0.98, 'E': 0.8847, 'F': 0.8372, 'G': 0.98, 'H': 1.0276,
       'I': 0.4562, 'J': 0.7419, 'K': 0.98, 'L': 0.7895, 'M': 1.1228, 'N': 1.0276, 'O': 1.0276, 'P': 0.98,
       'Q': 1.0276, 'R': 0.98, 'S': 0.9324, 'T': 0.7419, 'U': 1.0276, 'V': 0.8372, 'W': 1.1228, 'X': 0.9324,
       'Y': 0.8372, 'Z': 0.9324, '[': 0.6467, '\\': 0.6467, ']': 0.6467, '^': 0.5514, '_': 0.7419, '`': 0.3609,
       'a': 0.8847, 'b': 0.8847, 'c': 0.8372, 'd': 0.8847, 'e': 0.8372, 'f': 0.5514, 'g': 0.8847, 'h': 0.8847,
       'i': 0.4562, 'j': 0.4562, 'k': 0.7895, 'l': 0.5038, 'm': 1.3133, 'n': 0.8847, 'o': 0.8847, 'p': 0.8847,
       'q': 0.8847, 'r': 0.5991, 's': 0.7895, 't': 0.5514, 'u': 0.8847, 'v': 0.7419, 'w': 1.0276, 'x': 0.7895,
       'y': 0.7419, 'z': 0.7895, '{': 0.6467, '|': 0.9324, '}': 0.6467, '~': 0.6943, '\u00b0': 0.7419,
       '\u00b1': 1.2181, '\u00b2': 0.7419, '\u00b3': 0.7419, '\u00b5': 1.0276, '\u03a9': 1.1228}
# ink geometry of KiCad 10's stroke font (measured from kicad-cli's SVG export; work/schematic/tc/font*): the cap box
# across the text (y down, x text size) per vertical justification; descender depth; ink insets along the text at its
# reading start / end; vertical texts are drawn shifted by (+VSH, -VSH) x size
CAPS = {"top": (-0.156, 0.844), "center": (-0.741, 0.259), "bottom": (-1.325, -0.325)}
IN0, IN1 = 0.222, 0.272
VSH = 0.197
PEN = 0.1524         # KiCad's default line / text pen width in a schematic
# glyphs reaching below the baseline / above the cap height (x size)
DESCENT = {'#': 0.19, '$': 0.143, '(': 0.381, ')': 0.381, ',': 0.143, '/': 0.238, ';': 0.143, '@': 0.143, 'Q': 0.095,
           '[': 0.333, '\\': 0.19, ']': 0.333, '_': 0.095, 'g': 0.333, 'j': 0.333, 'p': 0.333, 'q': 0.333, 'y': 0.333,
           '{': 0.381, '|': 0.333, '}': 0.381, 'µ': 0.333}
ASCENT = {'#': 0.095, '$': 0.143, '(': 0.143, ')': 0.143, '/': 0.048, '4': 0.048, '[': 0.095, '\\': 0.095, ']': 0.095,
          '^': 0.048, '`': 0.048, '{': 0.143, '|': 0.095, '}': 0.143, '²': 0.286, '³': 0.286}


def descent(t):
    return max((DESCENT.get(c, 0.0) for c in t), default=0.0)


def ascent(t, raw=""):
    """Above the cap height: the tallest glyph, or an overbar (~{..}: 0.3 x size, measured)."""
    return max([ASCENT.get(c, 0.0) for c in t] + [0.3 if "~{" in raw else 0.0])


def strip_markup(s):
    prev = None
    while prev != s:
        prev, s = s, re.sub(r"[~_^]\{([^{}]*)\}", r"\1", s)
    return s


def text_width(s, size):
    """The advance width KiCad gives a string (its SVG textLength)."""
    s = strip_markup(s)
    if not s:
        return 0.0
    return max(size * sum(ADV.get(c, 0.93) for c in ln) + 0.0254 * len(ln) + 0.2032 for ln in s.split("\n"))


def gen_box(text, s, hj, vj):
    """Ink box (stroke centre lines) of a horizontal text relative to its anchor (y down)."""
    t = strip_markup(text)
    w = text_width(t, s)
    a0 = {"left": 0.0, "center": -w / 2, "right": -w}[hj]
    x0, x1 = a0 + IN0 * s, a0 + w - IN1 * s
    if x1 < x0:
        x0 = x1 = a0 + w / 2
    c0, c1 = CAPS[vj]
    y0, y1 = c0 * s, c1 * s
    extra = t.count("\n") * 1.62 * s
    if vj == "top":
        y1 += extra
    elif vj == "bottom":
        y0 -= extra
    else:
        y0, y1 = y0 - extra / 2, y1 + extra / 2
    return x0, y0 - ascent(t, text) * s, x1, y1 + descent(t) * s


def rot_pt(x, y, ang):
    """Turn (x, y) by ang degrees counter-clockwise on screen (y down), multiples of 90."""
    a = int(round(ang)) % 360
    if a == 90:
        return y, -x
    if a == 180:
        return -x, -y
    if a == 270:
        return -y, x
    return x, y


def norm(b):
    return (min(b[0], b[2]), min(b[1], b[3]), max(b[0], b[2]), max(b[1], b[3]))


def place_text(text, s, x, y, display_vertical, hj, vj, field=False):
    """Ink box on the sheet of a text drawn horizontally (or vertically, reading upwards) at (x, y) with the given
    displayed justification, the pen included. Measured: vertical free texts are drawn shifted by (+VSH, -VSH) x size;
    symbol fields sit VSH x size further towards their own bottom (horizontal: down; vertical: +x)."""
    b = gen_box(text, s, hj, vj)
    if display_vertical:
        c = [rot_pt(b[0], b[1], 90), rot_pt(b[2], b[3], 90)]
        dy = 0.0 if field else -VSH * s
        b = norm((c[0][0] + VSH * s, c[0][1] + dy, c[1][0] + VSH * s, c[1][1] + dy))
    elif field:
        b = (b[0], b[1] + VSH * s, b[2], b[3] + VSH * s)
    h = PEN / 2
    return (x + b[0] - h, y + b[1] - h, x + b[2] + h, y + b[3] + h)


def pad_box(b):
    h = PEN / 2
    return (b[0] - h, b[1] - h, b[2] + h, b[3] + h)


def effects_of(node):
    """(size, h-justify, v-justify, hidden, mirror) of an item's (effects ...)."""
    e = find(node, "effects")
    size, hj, vj, hide = 1.27, "center", "center", False
    if e is not None:
        fo = find(e, "font")
        if fo is not None:
            sz = find(fo, "size")
            if sz is not None:
                size = f(sz[1], 1.27)
        j = find(e, "justify")
        if j is not None:
            for t in j[1:]:
                if t in ("left", "right"):
                    hj = str(t)
                elif t in ("top", "bottom"):
                    vj = str(t)
        hide = yes(find(e, "hide")) or any(str(t) == "hide" for t in e[1:] if not isinstance(t, list))
    if yes(find(node, "hide")):
        hide = True
    return size, hj, vj, hide


T0 = {0: (1, 0, 0, -1), 90: (0, -1, -1, 0), 180: (-1, 0, 0, 1), 270: (0, 1, 1, 0)}   # measured (ERC pin positions)


def sym_transform(rot, mirror):
    """KiCad's symbol TRANSFORM (x1, y1, x2, y2): sheet = at + (x1*x + y1*y, x2*x + y2*y), library y up.
    The file's angle gives the base (sch_io parser); a mirror is applied after it (SetOrientation: new = M * old)."""
    x1, y1, x2, y2 = T0[int(round(rot)) % 360]
    if mirror == "x":
        t = (1, 0, 0, -1)
    elif mirror == "y":
        t = (-1, 0, 0, 1)
    else:
        return x1, y1, x2, y2
    tx1, ty1, tx2, ty2 = t
    return (tx1 * x1 + ty1 * x2, tx1 * y1 + ty1 * y2, tx2 * x1 + ty2 * x2, tx2 * y1 + ty2 * y2)


def tx(T, x, y):
    return T[0] * x + T[1] * y, T[2] * x + T[3] * y


class LibSym:
    def __init__(self, node):
        self.name = str(node[1])
        self.power = find(node, "power") is not None
        pn = find(node, "pin_names")
        self.name_offset = f(find(pn, "offset")[1], 0.508) if pn is not None and find(pn, "offset") else 0.508
        self.names_hidden = pn is not None and (yes(find(pn, "hide")) or any(str(t) == "hide" for t in pn[1:]))
        pnum = find(node, "pin_numbers")
        self.numbers_hidden = pnum is not None and (yes(find(pnum, "hide")) or any(str(t) == "hide" for t in pnum[1:]))
        self.parts = []   # (unit, style, kind, data)
        self.units = set()
        for u in find_all(node, "symbol"):
            m = re.match(r".*_(\d+)_(\d+)$", str(u[1]))
            unit, style = (int(m.group(1)), int(m.group(2))) if m else (0, 0)
            if unit:
                self.units.add(unit)
            for g in u[1:]:
                if not isinstance(g, list) or not g:
                    continue
                k = str(g[0])
                if k == "pin":
                    at = find(g, "at")
                    nm, nu = find(g, "name"), find(g, "number")
                    self.parts.append((unit, style, "pin", {
                        "x": f(at[1]), "y": f(at[2]), "a": f(at[3]) if len(at) > 3 else 0.0,
                        "len": f(find(g, "length")[1]) if find(g, "length") else 2.54,
                        "hide": yes(find(g, "hide")) or "hide" in [str(t) for t in g[1:] if not isinstance(t, list)],
                        "name": str(nm[1]) if nm else "", "num": str(nu[1]) if nu else "",
                        "name_size": effects_of(nm)[0] if nm else 1.27, "num_size": effects_of(nu)[0] if nu else 1.27}))
                elif k in ("rectangle", "polyline", "circle", "arc", "bezier"):
                    pts = []
                    if k == "rectangle":
                        pts = [(f(find(g, "start")[1]), f(find(g, "start")[2])), (f(find(g, "end")[1]), f(find(g, "end")[2]))]
                    elif k in ("polyline", "bezier"):
                        pp = find(g, "pts")
                        pts = [(f(q[1]), f(q[2])) for q in find_all(pp, "xy")] if pp else []
                    elif k == "circle":
                        c, r = find(g, "center"), f(find(g, "radius")[1])
                        pts = [(f(c[1]) - r, f(c[2]) - r), (f(c[1]) + r, f(c[2]) + r)]
                    elif k == "arc":
                        pts = [(f(find(g, q)[1]), f(find(g, q)[2])) for q in ("start", "mid", "end") if find(g, q)]
                    st = find(g, "stroke")
                    w = f(find(st, "width")[1], 0) if st is not None and find(st, "width") else 0.0
                    if pts:
                        self.parts.append((unit, style, "shape", {"pts": pts, "w": max(w, PEN)}))
        self.multi = len(self.units) > 1

    def items(self, unit, style, kind):
        return [d for u, s, k, d in self.parts if k == kind and u in (0, unit) and s in (0, style)]


def graphic_box(g):
    """The drawn extent (mm, the pen included) of a sheet graphic: rectangle, circle, arc, polyline, bezier."""
    k = str(g[0])
    try:
        if k == "rectangle":
            s, e = find(g, "start"), find(g, "end")
            pts = [(f(s[1]), f(s[2])), (f(e[1]), f(e[2]))]
        elif k == "circle":
            c, r = find(g, "center"), f(find(g, "radius")[1])
            pts = [(f(c[1]) - r, f(c[2]) - r), (f(c[1]) + r, f(c[2]) + r)]
        elif k == "arc":
            (ax, ay), (bx, by), (cx, cy) = [(f(find(g, q)[1]), f(find(g, q)[2])) for q in ("start", "mid", "end")]
            pts = [(ax, ay), (bx, by), (cx, cy)]
            d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
            if abs(d) > 1e-12:          # the circle's extremes that lie on the arc
                ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
                uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
                r = math.hypot(ax - ux, ay - uy)
                a0, a1, am = (math.atan2(p[1] - uy, p[0] - ux) for p in ((ax, ay), (cx, cy), (bx, by)))
                sweep = (a1 - a0) % (2 * math.pi)
                if (am - a0) % (2 * math.pi) > sweep:
                    sweep -= 2 * math.pi
                pts += [(ux + r * math.cos(a0 + sweep * i / 24), uy + r * math.sin(a0 + sweep * i / 24))
                        for i in range(25)]
        else:
            pp = find(g, "pts")
            pts = [(f(q[1]), f(q[2])) for q in find_all(pp, "xy")] if pp is not None else []
        if not pts:
            return None
        st = find(g, "stroke")
        wd = f(find(st, "width")[1], 0) if st is not None and find(st, "width") else 0.0
        h = max(wd, PEN) / 2
        return (min(p[0] for p in pts) - h, min(p[1] for p in pts) - h, max(p[0] for p in pts) + h,
                max(p[1] for p in pts) + h)
    except (TypeError, IndexError, ValueError):
        return None


def sheet_drawings(sh):
    """Drawings of a sheet: each KiCad group holding sheet graphics (a pad map: tools/sch.py `padmaps:`; a table:
    `tables:`) -> (group name, box over its graphics and texts, member uuids)."""
    out = []
    for gr in sh.groups:
        bs = [g["box"] for g in sh.graphics if g["uuid"] in gr["members"]]
        if not bs:
            continue
        bs += [text_box(t)[0] for t in sh.texts if t.get("uuid") in gr["members"]]
        out.append((gr["name"] or "group", (min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs),
                                            max(b[3] for b in bs)), gr["members"]))
    return out


class Sheet:
    """One schematic file: its items in sheet mm (y down)."""

    def __init__(self, path, label):
        self.path, self.label = path, label
        self.root = parse(path.read_text(encoding="utf-8"))
        ls = find(self.root, "lib_symbols")
        self.lib = {str(s[1]): LibSym(s) for s in (find_all(ls, "symbol") if ls else [])}
        self.symbols, self.wires, self.junctions, self.ncs, self.labels, self.texts, self.sheets = [], [], [], [], [], [], []
        self.graphics, self.groups = [], []      # sheet graphics (block frames, pad maps ...), KiCad groups
        self.problems = []
        for it in self.root[1:]:
            if not isinstance(it, list) or not it:
                continue
            k = str(it[0])
            if k == "symbol":
                self._symbol(it)
            elif k == "wire":
                pts = [(f(q[1]), f(q[2])) for q in find_all(find(it, "pts"), "xy")]
                for a, b in zip(pts, pts[1:]):
                    self.wires.append((a, b))
            elif k == "junction":
                at = find(it, "at")
                self.junctions.append((f(at[1]), f(at[2])))
            elif k == "no_connect":
                at = find(it, "at")
                self.ncs.append((f(at[1]), f(at[2])))
            elif k in ("label", "global_label", "hierarchical_label"):
                at = find(it, "at")
                size, hj, vj, hide = effects_of(it)
                sh = find(it, "shape")
                self.labels.append({"kind": k, "text": str(it[1]), "x": f(at[1]), "y": f(at[2]),
                                    "a": f(at[3]) if len(at) > 3 else 0.0, "size": size, "hj": hj, "vj": vj,
                                    "shape": str(sh[1]) if sh else "passive"})
            elif k == "text":
                at = find(it, "at")
                size, hj, vj, hide = effects_of(it)
                u = find(it, "uuid")
                if not hide:
                    self.texts.append({"text": str(it[1]), "x": f(at[1]), "y": f(at[2]),
                                       "a": f(at[3]) if len(at) > 3 else 0.0, "size": size, "hj": hj, "vj": vj,
                                       "uuid": str(u[1]) if u is not None else None})
            elif k in ("rectangle", "circle", "arc", "polyline", "bezier"):
                b = graphic_box(it)
                st = find(it, "stroke")
                ty = find(st, "type") if st is not None else None
                u = find(it, "uuid")
                if b is not None:
                    self.graphics.append({"kind": k, "box": b, "dash": ty is not None and str(ty[1]) != "solid"
                                          and str(ty[1]) != "default", "uuid": str(u[1]) if u is not None else None})
            elif k == "group":
                mem = find(it, "members")
                self.groups.append({"name": str(it[1]) if len(it) > 1 and not isinstance(it[1], list) else "",
                                    "members": {str(x) for x in (mem[1:] if mem is not None else [])}})
            elif k == "sheet":
                at, sz = find(it, "at"), find(it, "size")
                props = {str(p[1]): str(p[2]) for p in find_all(it, "property")}
                pins = []
                for p in find_all(it, "pin"):
                    pa = find(p, "at")
                    pins.append({"name": str(p[1]), "x": f(pa[1]), "y": f(pa[2]), "a": f(pa[3]) if len(pa) > 3 else 0})
                self.sheets.append({"x": f(at[1]), "y": f(at[2]), "w": f(sz[1]), "h": f(sz[2]),
                                    "name": props.get("Sheetname", props.get("Sheet name", "")),
                                    "file": props.get("Sheetfile", props.get("Sheet file", "")), "pins": pins})

    def _symbol(self, it):
        lid = find(it, "lib_id")
        lname = find(it, "lib_name")
        key = str(lname[1]) if lname else str(lid[1]) if lid else ""
        lib = self.lib.get(key)
        at = find(it, "at")
        mir = find(it, "mirror")
        unit = int(f(find(it, "unit")[1], 1)) if find(it, "unit") else 1
        style = int(f(find(it, "body_style")[1], 1)) if find(it, "body_style") else 1
        props = find_all(it, "property")
        ref = next((str(p[2]) for p in props if p[1] == "Reference"), "?")
        inst = find(it, "instances")
        if inst is not None:  # the first instance's reference (a sheet used twice has one per instance)
            for pr in find_all(inst, "project"):
                for pa in find_all(pr, "path"):
                    r = find(pa, "reference")
                    if r is not None:
                        ref = str(r[1])
                        break
                break
        s = {"lib_id": key, "lib": lib, "x": f(at[1]), "y": f(at[2]), "rot": f(at[3]) if len(at) > 3 else 0.0,
             "mirror": str(mir[1]) if mir else None, "unit": unit, "style": style, "ref": ref, "fields": []}
        if lib is None:
            self.problems.append(f"symbol {ref}: lib symbol {key} not in lib_symbols")
        s["T"] = sym_transform(s["rot"], s["mirror"])
        for p in props:
            pat = find(p, "at")
            if pat is None:
                continue
            size, hj, vj, hide = effects_of(p)
            name, text = str(p[1]), str(p[2])
            if name == "Reference" and lib is not None and lib.multi:
                text = ref + chr(ord("A") + unit - 1)
            elif name == "Reference":
                text = ref
            if yes(find(p, "show_name")):
                text = f"{name}: {text}"
            s["fields"].append({"name": name, "text": text, "x": f(pat[1]), "y": f(pat[2]),
                                "a": f(pat[3]) if len(pat) > 3 else 0.0, "size": size, "hj": hj, "vj": vj,
                                "hide": hide})
        self.symbols.append(s)


def load_hierarchy(root_sch):
    """[Sheet] for the root and every sub-sheet file (each file once), with its first sheet path as the label."""
    out, seen = [], set()

    def walk(p, label):
        p = p.resolve()
        if p in seen:
            return
        seen.add(p)
        sh = Sheet(p, label)
        out.append(sh)
        for s in sh.sheets:
            if s["file"]:
                walk(p.parent / s["file"], f"{label}{s['name']}/")

    walk(root_sch, "/")
    return out


# ------------------------------------------------------------------------ geometry of the placed items
def _display_just(B, ax, ay, vertical):
    """KiCad draws a text so that it fills its bounding box B: read the displayed justification off B's sides."""
    e = 1e-3
    if not vertical:
        hj = "left" if abs(B[0] - ax) < e else "right" if abs(B[2] - ax) < e else "center"
        vj = "top" if abs(B[1] - ay) < e else "bottom" if abs(B[3] - ay) < e else "center"
    else:  # reading upwards: the text's start is its lowest point, its top faces -x
        hj = "left" if abs(B[3] - ay) < e else "right" if abs(B[1] - ay) < e else "center"
        vj = "top" if abs(B[0] - ax) < e else "bottom" if abs(B[2] - ax) < e else "center"
    return hj, vj


def field_box(sym, fd):
    """A symbol field as KiCad draws it (SCH_FIELD::GetBoundingBox: the text box in the field's own frame, turned by
    its angle, mirrored in y about its position, put through the symbol's transform; the file's (at) is the
    displayed anchor); returns (ink box, displayed vertical?)."""
    O = (sym["x"], sym["y"])
    T = sym["T"]
    A = (fd["x"] - O[0], fd["y"] - O[1])
    p = (T[0] * A[0] + T[2] * A[1], T[1] * A[0] + T[3] * A[1])   # inverse (transpose) of an orthogonal transform
    w, s = text_width(fd["text"], fd["size"]), fd["size"]
    x0, x1 = {"left": (0.0, w), "center": (-w / 2, w / 2), "right": (-w, 0.0)}[fd["hj"]]
    y0, y1 = {"top": (0.0, s), "center": (-s / 2, s / 2), "bottom": (-s, 0.0)}[fd["vj"]]
    cs = []
    for cx, cy in ((x0, y0), (x1, y1)):
        rx, ry = rot_pt(cx, cy, fd["a"])
        cx, cy = p[0] + rx, 2 * p[1] - (p[1] + ry)            # mirror in y about the text position
        cs.append(tx(T, cx, cy))
    B = norm((cs[0][0] + O[0], cs[0][1] + O[1], cs[1][0] + O[0], cs[1][1] + O[1]))
    vertical = int(round(fd["a"])) % 180 != 0
    if T[1] != 0:
        vertical = not vertical
    hj, vj = _display_just(B, fd["x"], fd["y"], vertical)
    return place_text(fd["text"], s, fd["x"], fd["y"], vertical, hj, vj, field=True), vertical


def text_box(t):
    """A free text (angle 0 / 90 / 180 / 270: KiCad shows 180 / 270 as 0 / 90 with the justification mirrored)."""
    a = int(round(t["a"])) % 360
    flip = {"left": "right", "right": "left", "center": "center"}
    hj = flip[t["hj"]] if a in (180, 270) else t["hj"]
    return place_text(t["text"], t["size"], t["x"], t["y"], a in (90, 270), hj, t["vj"]), a in (90, 270)


def label_box(lb):
    """The drawn extent of a label: local = its text (measured: above / left of the wire, 0.1 mm off it);
    global = the flag outline; hierarchical = the shape + the text."""
    s = lb["size"]
    a = int(round(lb["a"])) % 360
    w = text_width(lb["text"], s)
    d = {0: (1, 0), 90: (0, -1), 180: (-1, 0), 270: (0, 1)}[a]
    if lb["kind"] == "label":   # the cap box above / left of the wire by its stored vertical justification
        c0 = {"bottom": -1.404, "center": -0.819, "top": -0.234}[lb["vj"]] * s
        t = strip_markup(lb["text"])
        c0, c1 = c0 - ascent(t, lb["text"]) * s, c0 + s + descent(t) * s
        i0, i1 = 0.3 * s, w - 0.3 * s
        if d[1] == 0:
            b = (lb["x"] + d[0] * i0, lb["y"] + c0, lb["x"] + d[0] * i1, lb["y"] + c1)
        else:
            b = (lb["x"] + c0, lb["y"] + d[1] * i0, lb["x"] + c1, lb["y"] + d[1] * i1)
        return pad_box(norm(b))
    if lb["kind"] == "global_label":
        m = 0.375 * s
        hs = s / 2 + m
        arrows = {"input": 1, "output": 1, "bidirectional": 2, "tri_state": 2}.get(lb["shape"], 0)
        along, c0, c1 = w + 2 * m + 0.178 + hs * arrows, -(s / 2 + m + 0.159), s / 2 + m + 0.159
    else:
        along, c0, c1 = 1.15 * s + w, -0.62 * s, 0.85 * s
    if d[1] == 0:
        return norm((lb["x"], lb["y"] + c0, lb["x"] + d[0] * along, lb["y"] + c1))
    return norm((lb["x"] + c0, lb["y"], lb["x"] + c1, lb["y"] + d[1] * along))


def place_symbol(sym):
    """Pins (end point, body end, texts) and the body box of one placed symbol unit, in sheet mm."""
    lib, T, O = sym["lib"], sym["T"], (sym["x"], sym["y"])
    pins, texts, body = [], [], None
    if lib is None:
        return pins, texts, body
    for d in lib.items(sym["unit"], sym["style"], "shape"):
        xs, ys = [], []
        for x, y in d["pts"]:
            X, Y = tx(T, x, y)
            xs.append(O[0] + X)
            ys.append(O[1] + Y)
        h = d["w"] / 2
        b = (min(xs) - h, min(ys) - h, max(xs) + h, max(ys) + h)
        body = b if body is None else (min(body[0], b[0]), min(body[1], b[1]), max(body[2], b[2]), max(body[3], b[3]))
    for d in lib.items(sym["unit"], sym["style"], "pin"):
        X, Y = tx(T, d["x"], d["y"])
        P = (O[0] + X, O[1] + Y)
        ca, sa = round(math.cos(math.radians(d["a"]))), round(math.sin(math.radians(d["a"])))
        DX, DY = tx(T, ca, sa)                    # pin direction on the sheet (towards the body)
        E = (P[0] + DX * d["len"], P[1] + DY * d["len"])
        pins.append({"num": d["num"], "name": d["name"], "at": P, "end": E, "dir": (DX, DY), "hide": d["hide"]})
        if d["hide"]:
            continue
        vertical = DX == 0
        show_name = not lib.names_hidden and d["name"] not in ("", "~")
        show_num = not lib.numbers_hidden and d["num"] != ""
        mid = ((P[0] + E[0]) / 2, (P[1] + E[1]) / 2)

        def across(txt, s, side):
            """A pin number (or a name of a pin with name offset 0): centred on the pin, beside its line (side -1:
            above / left of it, +1: below / right), 0.406 x size off the line (measured)."""
            g = gen_box(txt, s, "center", "center")
            half0, half1 = g[0], g[2]                # along the reading direction, about the middle
            t = strip_markup(txt)
            cap = s + descent(t) * s + ascent(t, txt) * s
            off = 0.406 * s
            if not vertical:
                y0, y1 = (mid[1] - off - cap, mid[1] - off) if side < 0 else (mid[1] + off, mid[1] + off + cap)
                return pad_box((mid[0] + half0, y0, mid[0] + half1, y1))
            x0, x1 = (mid[0] - off - cap, mid[0] - off) if side < 0 else (mid[0] + off, mid[0] + off + cap)
            return pad_box((x0, mid[1] - half1, x1, mid[1] - half0))

        if show_name and lib.name_offset > 0:
            s = d["name_size"]
            w = text_width(d["name"], s)
            st = (E[0] + DX * lib.name_offset, E[1] + DY * lib.name_offset)
            en = (st[0] + DX * w, st[1] + DY * w)
            i = 0.26 * s
            t = strip_markup(d["name"])
            c0, c1 = -0.52 * s - ascent(t, d["name"]) * s, 0.48 * s + descent(t) * s
            if vertical:
                lo, hi = min(st[1], en[1]) + i, max(st[1], en[1]) - i
                bx = (st[0] + c0, lo, st[0] + c1, hi)
            else:
                lo, hi = min(st[0], en[0]) + i, max(st[0], en[0]) - i
                bx = (lo, st[1] + c0, hi, st[1] + c1)
            texts.append({"kind": "pin name", "text": d["name"], "box": pad_box(bx), "pin": d["num"]})
            if show_num:
                texts.append({"kind": "pin number", "text": d["num"], "box": across(d["num"], d["num_size"], -1),
                              "pin": d["num"]})
        else:
            if show_name:
                texts.append({"kind": "pin name", "text": d["name"], "box": across(d["name"], d["name_size"], -1),
                              "pin": d["num"]})
            if show_num:
                texts.append({"kind": "pin number", "text": d["num"],
                              "box": across(d["num"], d["num_size"], 1 if show_name else -1), "pin": d["num"]})
    return pins, texts, body


# ------------------------------------------------------------------------ small geometry helpers
def kp(p):
    return (int(round(p[0] / EPS)), int(round(p[1] / EPS)))


def on_grid(v):
    return abs(v / GRID - round(v / GRID)) * GRID < 5e-4


def interior(seg, p):
    """p lies on segment seg strictly between its ends."""
    (x1, y1), (x2, y2) = seg
    if kp(p) in (kp(seg[0]), kp(seg[1])):
        return False
    cross = (x2 - x1) * (p[1] - y1) - (y2 - y1) * (p[0] - x1)
    L = math.hypot(x2 - x1, y2 - y1)
    if L < EPS or abs(cross) / L > EPS * 2:
        return False
    t = ((p[0] - x1) * (x2 - x1) + (p[1] - y1) * (y2 - y1)) / (L * L)
    return 0 < t < 1


def overlap(a, b, tol=TOL):
    return min(a[2], b[2]) - max(a[0], b[0]) > tol and min(a[3], b[3]) - max(a[1], b[1]) > tol


def shrink(b, d):
    return (b[0] + d, b[1] + d, b[2] - d, b[3] - d)


def seg_hits_box(seg, b):
    """Does the segment pass through the open box b (Liang-Barsky)?"""
    if b[2] <= b[0] or b[3] <= b[1]:
        return False
    (x1, y1), (x2, y2) = seg
    dx, dy = x2 - x1, y2 - y1
    t0, t1 = 0.0, 1.0
    for p, q in ((-dx, x1 - b[0]), (dx, b[2] - x1), (-dy, y1 - b[1]), (dy, b[3] - y1)):
        if abs(p) < 1e-12:
            if q <= 0:
                return False
        else:
            r = q / p
            if p < 0:
                t0 = max(t0, r)
            else:
                t1 = min(t1, r)
            if t0 >= t1:
                return False
    return t1 - t0 > 1e-9


def inside(p, b, d=TOL):
    return b[0] + d < p[0] < b[2] - d and b[1] + d < p[1] < b[3] - d


# ------------------------------------------------------------------------ the lint
def texts_and_bodies(sh, placed, add=None):
    """Every visible text of a sheet as {box (ink, mm), kind, text, owner, ref, at, pin} and the bodies [(sym, box)]."""
    T = []
    for s, pins, ptexts, body in placed:
        for fd in s["fields"]:
            if fd["hide"] or not fd["text"].strip() or fd["text"] == "~":
                continue
            a = int(round(fd["a"])) % 360
            if a in (180, 270) and add:
                add(sh, fd["x"], fd["y"], "field_turned",
                    f"{s['ref']} field {fd['name']} stored at angle {a} (KiCad shows it turned back; "
                    f"its justification flips with it)")
            box, vert = field_box(s, fd)
            T.append({"box": box, "kind": f"field {fd['name']}", "text": fd["text"], "owner": id(s),
                      "ref": s["ref"], "at": (fd["x"], fd["y"]), "pin": None})
            if vert and add and s["lib"] is not None and not s["lib"].power:
                add(sh, fd["x"], fd["y"], "vertical_text",
                    f"{s['ref']} field {fd['name']} '{fd['text']}' reads vertically", "style")
        for t in ptexts:
            T.append({"box": t["box"], "kind": t["kind"], "text": t["text"], "owner": id(s), "ref": s["ref"],
                      "at": ((t["box"][0] + t["box"][2]) / 2, (t["box"][1] + t["box"][3]) / 2), "pin": t["pin"]})
    for lb in sh.labels:
        T.append({"box": label_box(lb), "kind": lb["kind"].replace("_", " "), "text": lb["text"], "owner": None,
                  "ref": None, "at": (lb["x"], lb["y"]), "pin": None})
    for t in sh.texts:
        T.append({"box": text_box(t)[0], "kind": "text", "text": t["text"], "owner": None, "ref": None,
                  "at": (t["x"], t["y"]), "pin": None, "uuid": t.get("uuid")})
    bodies = [(s, body) for s, _, _, body in placed if body is not None]
    for st in sh.sheets:
        sd = {"ref": f"sheet {st['name']}", "lib_id": "sheet"}
        bodies.append((sd, (st["x"], st["y"], st["x"] + st["w"], st["y"] + st["h"])))
        # a sheet's own name / file name texts are KiCad's autoplaced fields beside its box: never "on" their own box
        # (the estimate here sits closer than KiCad draws them; phase 3: a '4' in an S304 file name touched it)
        for txt, y, vj in ((st["name"], st["y"] - 0.2, "bottom"), (st["file"], st["y"] + st["h"] + 0.2, "top")):
            if txt:
                T.append({"box": text_box({"text": txt, "x": st["x"], "y": y, "a": 0, "size": 1.27, "hj": "left",
                                           "vj": vj})[0], "kind": "sheet text", "text": txt, "owner": id(sd),
                          "ref": None, "at": (st["x"], y), "pin": None})
    return T, bodies


def lint(sheets):
    F = []

    def add(sh, x, y, kind, what, cls="problem"):
        F.append({"sheet": sh.label, "file": sh.path.name, "x": round(x, 3), "y": round(y, 3), "kind": kind,
                  "what": what, "class": cls})

    stats = collections.Counter()
    for sh in sheets:
        for msg in sh.problems:
            add(sh, 0, 0, "model", msg)
        placed = []
        for s in sh.symbols:
            pins, ptexts, body = place_symbol(s)
            placed.append((s, pins, ptexts, body))
        stats["symbols"] += len(placed)
        stats["wires"] += len(sh.wires)
        stats["labels"] += len(sh.labels)
        # ---- grid
        for s, pins, _, _ in placed:
            if not (on_grid(s["x"]) and on_grid(s["y"])):
                add(sh, s["x"], s["y"], "off_grid", f"symbol {s['ref']} ({s['lib_id']}) placed off the 1.27 mm grid")
            else:
                for p in pins:
                    if not (on_grid(p["at"][0]) and on_grid(p["at"][1])):
                        add(sh, p["at"][0], p["at"][1], "off_grid", f"pin {s['ref']}.{p['num']} end off the grid")
        offs = set()
        for a, b in sh.wires:
            for p in (a, b):
                if not (on_grid(p[0]) and on_grid(p[1])) and kp(p) not in offs:
                    offs.add(kp(p))
                    add(sh, p[0], p[1], "off_grid", "wire end off the 1.27 mm grid")
        for p in sh.junctions:
            if not (on_grid(p[0]) and on_grid(p[1])):
                add(sh, p[0], p[1], "off_grid", "junction off the grid")
        for p in sh.ncs:
            if not (on_grid(p[0]) and on_grid(p[1])):
                add(sh, p[0], p[1], "off_grid", "no-connect flag off the grid")
        for lb in sh.labels:
            if not (on_grid(lb["x"]) and on_grid(lb["y"])):
                add(sh, lb["x"], lb["y"], "off_grid", f"{lb['kind'].replace('_', ' ')} {lb['text']} off the grid")
        for st in sh.sheets:
            for p in [(st["x"], st["y"])] + [(q["x"], q["y"]) for q in st["pins"]]:
                if not (on_grid(p[0]) and on_grid(p[1])):
                    add(sh, p[0], p[1], "off_grid", f"sheet {st['name']} corner / pin off the grid")
        # ---- connection points
        ends = collections.defaultdict(list)          # point -> wire indices ending there
        for i, (a, b) in enumerate(sh.wires):
            if kp(a) == kp(b):
                add(sh, a[0], a[1], "zero_wire", "wire of zero length")
                continue
            if abs(a[0] - b[0]) > EPS and abs(a[1] - b[1]) > EPS:
                add(sh, a[0], a[1], "diagonal_wire", f"diagonal wire to ({b[0]:.2f}, {b[1]:.2f})")
            ends[kp(a)].append(i)
            ends[kp(b)].append(i)
        pin_at = collections.defaultdict(list)
        for s, pins, _, _ in placed:
            for p in pins:
                pin_at[kp(p["at"])].append(f"{s['ref']}.{p['num']}")
        junc = {kp(p) for p in sh.junctions}
        nc = {kp(p) for p in sh.ncs}
        lab = collections.defaultdict(list)
        for lb in sh.labels:
            lab[kp((lb["x"], lb["y"]))].append(lb["text"])
        shpin = {kp((q["x"], q["y"])) for st in sh.sheets for q in st["pins"]}
        wires = [w for w in sh.wires if kp(w[0]) != kp(w[1])]
        # a grid of wires for "is this point on a wire's middle"
        cell = 10.0
        wgrid = collections.defaultdict(list)
        for i, (a, b) in enumerate(wires):
            for cx in range(int(min(a[0], b[0]) // cell), int(max(a[0], b[0]) // cell) + 1):
                for cy in range(int(min(a[1], b[1]) // cell), int(max(a[1], b[1]) // cell) + 1):
                    wgrid[(cx, cy)].append(i)

        def through(p):
            return [i for i in wgrid.get((int(p[0] // cell), int(p[1] // cell)), []) if interior(wires[i], p)]

        pts = {}
        for k in list(ends) + list(pin_at) + list(junc) + list(lab):
            pts[k] = (k[0] * EPS, k[1] * EPS)
        for k, p in pts.items():
            ne, npin, thr = len(ends.get(k, [])), len(pin_at.get(k, [])), through(p)
            has_j = k in junc
            what_pins = ", ".join(pin_at.get(k, []))
            if thr and not has_j and (ne or npin):
                who = (f"pin {what_pins}" if npin else "a wire end")
                add(sh, p[0], p[1], "t_no_junction",
                    f"{who} on the middle of a wire without a junction (KiCad does not connect them)")
            arms = ne + npin + (2 * len(thr) if has_j else 0)
            nlab = len(lab.get(k, []))
            if arms >= 4:
                add(sh, p[0], p[1], "four_way", f"{arms} connections meet at one point" + (f" ({what_pins})" if npin else ""))
            if ne == 1 and not npin and k not in junc and k not in nc and k not in lab and k not in shpin and not thr:
                add(sh, p[0], p[1], "dangling", "wire end connected to nothing")
            if has_j:   # a dot is needed where 3+ things meet (wire ends, pins, a wire passing, a label: visually)
                if arms + nlab < 3 and not (ne == 0 and npin == 0 and thr and len(thr) == 1):
                    if ne + npin + 2 * len(thr) == 0:
                        add(sh, p[0], p[1], "junction_alone", "junction on no wire or pin")
                    else:
                        add(sh, p[0], p[1], "redundant_junction", f"junction where only {arms + nlab} connections meet",
                            "style")
                elif ne == 0 and npin == 0 and len(thr) == 1:
                    add(sh, p[0], p[1], "redundant_junction", "junction on the middle of one wire", "style")
        # overlapping collinear wires
        for i in range(len(wires)):
            a1, b1 = wires[i]
            for j in range(i + 1, len(wires)):
                a2, b2 = wires[j]
                if abs(a1[1] - b1[1]) < EPS and abs(a2[1] - b2[1]) < EPS and abs(a1[1] - a2[1]) < EPS:
                    lo, hi = max(min(a1[0], b1[0]), min(a2[0], b2[0])), min(max(a1[0], b1[0]), max(a2[0], b2[0]))
                    if hi - lo > EPS:
                        add(sh, lo, a1[1], "overlapping_wires", f"two wires overlap along y {a1[1]:.2f} from x {lo:.2f} to {hi:.2f}")
                elif abs(a1[0] - b1[0]) < EPS and abs(a2[0] - b2[0]) < EPS and abs(a1[0] - a2[0]) < EPS:
                    lo, hi = max(min(a1[1], b1[1]), min(a2[1], b2[1])), min(max(a1[1], b1[1]), max(a2[1], b2[1]))
                    if hi - lo > EPS:
                        add(sh, a1[0], lo, "overlapping_wires", f"two wires overlap along x {a1[0]:.2f} from y {lo:.2f} to {hi:.2f}")
        # labels and no-connect flags
        for lb in sh.labels:
            p = (lb["x"], lb["y"])
            if kp(p) in ends or through(p):
                continue
            k = kp(p)
            nm = lb["kind"].replace("_", " ")
            if k in pin_at:
                add(sh, p[0], p[1], "label_not_on_wire", f"{nm} {lb['text']} sits on pin {', '.join(pin_at[k])} with no wire")
            else:
                add(sh, p[0], p[1], "label_not_on_wire", f"{nm} {lb['text']} is not on a wire")
        for p in sh.ncs:
            k = kp(p)
            if k not in pin_at:
                add(sh, p[0], p[1], "nc_not_on_pin", "no-connect flag not on a pin")
            elif k in ends or through(p):
                add(sh, p[0], p[1], "nc_on_wire", f"no-connect flag on pin {', '.join(pin_at[k])}, which has a wire")
        # ---- texts, bodies
        T, bodies = texts_and_bodies(sh, placed, add)
        stats["texts"] += len(T)

        def desc(t):
            if t["ref"] and t["kind"].startswith("pin"):
                return f"{t['kind']} '{t['text']}' of {t['ref']}.{t['pin']}"
            if t["ref"]:
                return f"{t['ref']} {t['kind']} '{t['text']}'"
            return f"{t['kind']} '{t['text']}'"

        # text vs text (bucketed)
        grid = collections.defaultdict(list)
        for i, t in enumerate(T):
            b = t["box"]
            for cx in range(int(b[0] // cell), int(b[2] // cell) + 1):
                for cy in range(int(b[1] // cell), int(b[3] // cell) + 1):
                    grid[(cx, cy)].append(i)
        done = set()
        for idx in grid.values():
            for ii in range(len(idx)):
                for jj in range(ii + 1, len(idx)):
                    i, j = idx[ii], idx[jj]
                    if (i, j) in done:
                        continue
                    done.add((i, j))
                    a, b = T[i], T[j]
                    if a["owner"] is not None and a["owner"] == b["owner"] and a["kind"].startswith("pin") \
                            and b["kind"].startswith("pin"):
                        continue          # the symbol's own pin texts: the symbol's design
                    if overlap(a["box"], b["box"]):
                        x = (max(a["box"][0], b["box"][0]) + min(a["box"][2], b["box"][2])) / 2
                        y = (max(a["box"][1], b["box"][1]) + min(a["box"][3], b["box"][3])) / 2
                        add(sh, x, y, "text_overlap", f"{desc(a)} overlaps {desc(b)}")
        # text vs bodies
        for t in T:
            for s, body in bodies:
                own = t["owner"] is not None and t["owner"] == id(s)
                if own and (t["kind"].startswith("pin") or t["kind"] == "sheet text"):
                    continue
                if overlap(t["box"], body):
                    if own:
                        add(sh, t["at"][0], t["at"][1], "field_on_own_body", f"{desc(t)} lies on its own symbol body",
                            "style")
                    else:
                        add(sh, t["at"][0], t["at"][1], "text_over_body", f"{desc(t)} lies on the body of {s['ref']}")
        # text vs wires
        for t in T:
            bb = shrink(t["box"], TOL)
            for w in wires:
                if seg_hits_box(w, bb):
                    add(sh, t["at"][0], t["at"][1], "text_over_wire",
                        f"{desc(t)} is crossed by the wire ({w[0][0]:.2f}, {w[0][1]:.2f})-({w[1][0]:.2f}, {w[1][1]:.2f})")
                    break
        # symbols vs symbols, pins into bodies, wires through bodies
        for i in range(len(bodies)):
            for j in range(i + 1, len(bodies)):
                if overlap(bodies[i][1], bodies[j][1]):
                    b = bodies[i][1]
                    add(sh, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2, "symbol_overlap",
                        f"the bodies of {bodies[i][0]['ref']} and {bodies[j][0]['ref']} overlap")
        for s, pins, _, _ in placed:
            for s2, body in bodies:
                if s2 is s:
                    continue
                bb = shrink(body, TOL)
                for p in pins:
                    if inside(p["at"], body) or seg_hits_box((p["at"], p["end"]), bb):
                        add(sh, p["at"][0], p["at"][1], "pin_into_body",
                            f"pin {s['ref']}.{p['num']} runs into the body of {s2['ref']}")
                        break
        for w in wires:
            for s, body in bodies:
                if seg_hits_box(w, shrink(body, TOL)):
                    add(sh, (w[0][0] + w[1][0]) / 2, (w[0][1] + w[1][1]) / 2, "wire_over_body",
                        f"wire ({w[0][0]:.2f}, {w[0][1]:.2f})-({w[1][0]:.2f}, {w[1][1]:.2f}) runs through the body of {s['ref']}")
        # ---- drawings (a KiCad group of sheet graphics, e.g. a pad map): nothing of the circuit on them; its own
        # texts are checked like any text above
        drawings = sheet_drawings(sh)
        stats["drawings"] += len(drawings)
        frames = [g["box"] for g in sh.graphics if g["kind"] == "rectangle" and g["dash"]
                  and not any(g["uuid"] in m for _, _, m in drawings)]
        for i, (name, box, mem) in enumerate(drawings):
            bb = shrink(box, TOL)
            cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
            for t in T:
                if t.get("uuid") not in mem and overlap(t["box"], box):
                    add(sh, t["at"][0], t["at"][1], "text_over_drawing", f"{desc(t)} lies on the drawing '{name}'")
            for w in wires:
                if seg_hits_box(w, bb):
                    add(sh, (w[0][0] + w[1][0]) / 2, (w[0][1] + w[1][1]) / 2, "wire_over_drawing",
                        f"wire ({w[0][0]:.2f}, {w[0][1]:.2f})-({w[1][0]:.2f}, {w[1][1]:.2f}) runs across the drawing '{name}'")
            for s, pins, _, body in placed + [(s, [], [], body) for s, body in bodies if s.get("lib_id") == "sheet"]:
                if body is not None and overlap(body, box):
                    add(sh, (body[0] + body[2]) / 2, (body[1] + body[3]) / 2, "symbol_over_drawing",
                        f"the body of {s['ref']} lies on the drawing '{name}'")
                    continue
                p = next((p for p in pins if inside(p["at"], box) or seg_hits_box((p["at"], p["end"]), bb)), None)
                if p is not None:
                    add(sh, p["at"][0], p["at"][1], "pin_over_drawing",
                        f"pin {s['ref']}.{p['num']} lies on the drawing '{name}'")
            for fb in frames:            # a block frame's line through the drawing
                within = fb[0] - TOL <= box[0] and fb[1] - TOL <= box[1] and box[2] <= fb[2] + TOL and box[3] <= fb[3] + TOL
                holds = box[0] - TOL <= fb[0] and box[1] - TOL <= fb[1] and fb[2] <= box[2] + TOL and fb[3] <= box[3] + TOL
                if overlap(fb, box) and not within and not holds:
                    add(sh, cx, cy, "drawing_over_frame", f"the drawing '{name}' crosses a frame line")
            for name2, box2, _ in drawings[i + 1:]:
                if overlap(box, box2):
                    add(sh, cx, cy, "drawing_overlap", f"the drawings '{name}' and '{name2}' overlap")
    # one finding per (sheet, kind, place, what)
    seen, out = set(), []
    for x in F:
        k = (x["sheet"], x["kind"], x["x"], x["y"], x["what"])
        if k not in seen:
            seen.add(k)
            out.append(x)
    return out, dict(stats)


# ======================================================================== pairs
PAIR_DOC = """Role map of a combined pair project (sensor board + main board) vs the complete board.
  pair: S304_9FPS+Mosaic_PCB604_REV_B     complete: Compact_Pro_PN_714_REV_D
  title / split / notes      the pair root's title, its split line and note lines (tools/sch.py --pair draws them)
  boards: {S304_9FPS: {prefix: "S_"}, Mosaic_PCB604_REV_B: {prefix: "Mosaic_"}} # how the pair project names each board's refs
  mate: [{a: S304_9FPS.P3, b: Mosaic_PCB604_REV_B.J3, pins: {1: 23, 2: 24, ...}}] # the mated connector (a pin -> b pin)
  contacts: [{pins: [P3.4, J3.22], join: true, note: "..."}]    # mated pins whose sides carry different nets on
                                         # the boards: join (drawn on the pair root, as the copper is) or open
  roles: {S304_9FPS: {U5: U3, R2: {ref: R2, pins: {1: 4, ...}}, C1: {ref: C3, pins: swap}}, Mosaic_PCB604_REV_B: {...}}
  through: {S304_9FPS: {L1: [[1, 8], [2, 7]]}, Mosaic_PCB604_REV_B: {R4: [[1, 2]]}, complete: {R5: [[1, 2]]}} # series parts
  absent: {Compact_Pro_PN_714_REV_D: [U6, R10, ...]}  # complete-board parts the pair lacks (refs, or {refs: [...], note})
  extra: {S304_9FPS: [U3, U4], Mosaic_PCB604_REV_B: [H1]}  # pair parts with no role (refs, or {refs: [...], note})
  known: [{nets: [+2V8], pads: [U2.K1], note: "..."}]   # known differences: complete-board nets / pads
  erc: [{type, where, note}]             # ERC items of the pair project accepted beyond the boards' own lists"""
PAIR_KEYS = {"pair", "complete", "title", "split", "notes", "boards", "mate", "contacts", "roles", "through",
             "absent", "extra", "known", "erc", "note"}


def load_pair_map(pair, path=None):
    p = Path(path).resolve() if path else ROOT / "schematic_common" / "pairs" / f"{pair}.yaml"
    if not p.exists():
        die(f"no role map {rel(p)}\n{PAIR_DOC}")
    m = yaml.safe_load(p.read_text(encoding="utf-8")) or {}
    probs = []
    for k in sorted(set(m) - PAIR_KEYS):
        probs.append(f"{p.name}: unknown key {k}")
    return p, m, probs


def pair_groups(v):
    """extra / absent: a list of refs, or of {refs: [...], note} groups -> [refs]."""
    out = []
    for g in v or []:
        out += [str(r) for r in g.get("refs") or []] if isinstance(g, dict) else [str(g)]
    return out


def pair_folder(pair, a):
    """The pair project's .kicad_sch, as tools/sch.py --pair writes it: work/pairs/<stem>/<stem>.kicad_sch with
    stem = the pair name with '+' -> '_' (--work NAME: work/pairs/<NAME>/<stem>.kicad_sch; --dir: a folder or a
    .kicad_sch)."""
    stem = pair.replace("+", "_")
    if a.dir:
        sch = Path(a.dir).resolve()
        return sch if sch.suffix == ".kicad_sch" else sch / f"{stem}.kicad_sch"
    if a.work:
        if not re.fullmatch(r"[A-Za-z0-9_-]+", a.work):
            die(f"--work name {a.work!r}: use letters, digits, '_' or '-' only")
        return ROOT / "work" / "pairs" / a.work / f"{stem}.kicad_sch"
    return ROOT / "work" / "pairs" / stem / f"{stem}.kicad_sch"


def pin_map(spec, nums):
    if spec in (None, "same"):
        return {n: n for n in nums}
    if spec == "swap":
        return {"1": "2", "2": "1"}
    if isinstance(spec, dict):
        return {str(k): str(v) for k, v in spec.items()}
    raise ValueError(f"pins: {spec!r} (use same, swap or a mapping)")


def pads_txt(ps, n=8):
    ps = sorted(ps, key=pad_key)
    return ", ".join(ps) if len(ps) <= n else f"{len(ps)} pads ({', '.join(ps[:4])}, ...)"


def pair_erc(sch_copy, rep, boards, M, prefix):
    """ERC of the pair project: KiCad's items minus each board's own accepted list (on that board's sheets: the
    sheet path starts with /<board>/; the item's texts read with the board's ref prefix taken off, "Symbol A_U2" ->
    "Symbol U2", as the board's own ERC names them) minus the map's `erc` list (the pair's own accepted items, with
    notes; `where` = a text, a list of texts that must all be in the item, or [x, y] mm)."""
    e = check_erc("pair", sch_copy, rep, rep / "_none_.yaml")
    if "error" in e:
        return e
    lists = {}
    for b in boards:
        f_ = paths.board_dir(b) / "decisions" / "schematic" / "erc_accepted.yaml"
        lists[b] = [dict(x, hits=0) for x in (yaml.safe_load(f_.read_text(encoding="utf-8")) or [])] \
            if f_.exists() else []
    plist = [dict(x, hits=0) for x in (M.get("erc") or [])]

    def hit(en, it, b=None):
        if en.get("type") not in ("*", it["type"]):
            return False
        w = en.get("where")
        if isinstance(w, list) and len(w) == 2 and all(isinstance(v, (int, float)) for v in w):
            return any(math.hypot(p[0] - f(w[0]), p[1] - f(w[1])) <= 0.5 for p in it["pos"])
        texts = [it["description"]] + it["items"]
        if b:
            texts = [s.replace(f"Symbol {prefix[b]}", "Symbol ") for s in texts]
        blob = " | ".join([it["sheet"]] + texts)
        return all(str(x) in blob for x in (w if isinstance(w, list) else [w]))
    by_board, by_pair, left = [], [], []
    for it in e["left"]:
        b = next((b for b in boards if it["sheet"].startswith(f"/{b}/")), None)
        # KiCad lists some items of a sub-sheet (isolated_pin_label) under the root "/": then either board's list
        en = next((en for en in lists.get(b, []) if hit(en, it, b)), None) if b else             next(((bb, en) for bb in boards for en in lists[bb] if hit(en, it, bb)), (None, None))[1]
        if b is None and en is not None:
            b = next(bb for bb in boards if en in lists[bb])
        if en:
            en["hits"] += 1
            by_board.append(dict(it, accepted=f"{b}: {en.get('note', '')}"))
            continue
        en = next((en for en in plist if hit(en, it)), None)
        if en:
            en["hits"] += 1
            by_pair.append(dict(it, accepted=en.get("note", "")))
            continue
        left.append(it)
    return {"total": e["total"], "excluded": len(e["accepted"]), "board_lists": by_board, "pair_list": by_pair,
            "left": left, "stale_pair": [f"erc {en.get('type')} {en.get('where')}" for en in plist if not en["hits"]],
            "board_entries_unused": {b: [f"{en.get('type')} {en.get('where')}" for en in v if not en["hits"]]
                                     for b, v in lists.items()}}


def check_pair(a):
    pair = a.pair
    if "+" not in pair:
        die("--pair: name it <sensor>+<main>, e.g. S304_9FPS+Mosaic_PCB604_REV_B")
    mp, M, probs = load_pair_map(pair, a.map)
    comp = str(M.get("complete", ""))
    boards = M.get("boards") or {}
    sensor, main = pair.split("+", 1)
    for b in (sensor, main):
        if b not in boards:
            probs.append(f"{mp.name}: boards has no entry for {b}")
    prefix = {b: str((boards.get(b) or {}).get("prefix", "")) for b in (sensor, main)}
    # the contacts the map leaves open (mated pins whose two sides carry different nets, not joined in the project)
    open_c = {}
    for c in M.get("contacts") or []:
        if isinstance(c, dict) and not c.get("join") and len(c.get("pins") or []) == 2:
            open_c[(f"{sensor}:{c['pins'][0]}", f"{main}:{c['pins'][1]}")] = str(c.get("note", ""))
    # ---- the pair netlist: {net: [board-qualified pads "B:REF.PIN"]}
    designs = {}

    def design(b):
        if b not in designs:
            designs[b] = pcb_design(b)
        return designs[b]

    composed = {}             # the two boards' own nets (nets.yaml), board-qualified
    for b in (sensor, main):
        d, nets, pads, refs = design(b)
        for n, ps in nets.items():
            composed[f"{b}/{n}"] = [f"{b}:{p}" for p in ps]
        inn = {p for ps in nets.values() for p in ps}
        for p in pads:            # no-net pads as single nets, so they take part
            if p not in inn:
                composed[f"{b}/(no net {p})"] = [f"{b}:{p}"]
    pair_nets, comps, rep, erc = {}, {}, None, None
    if a.from_decisions:
        source = f"{sensor} + {main} nets.yaml + the map's mating table"
        pair_nets = dict(composed)
    else:
        if a.netlist:
            nets, comps = read_netlist(Path(a.netlist))
            source = rel(Path(a.netlist))
        else:
            sch = pair_folder(pair, a)
            if not sch.exists():
                die(f"no pair project {rel(sch)} (tools/sch.py --pair {pair} writes it; --from-decisions tests the "
                    "map without one)")
            rep = Path(a.report).resolve() if a.report else sch.parent / "check"
            rep.mkdir(parents=True, exist_ok=True)
            copy = scratch_copy(sch, [s.path for s in load_hierarchy(sch)], rep)
            # the pair's fp-lib-table points at <board folder>/<B>.pretty relative to the project: absolute in the copy
            fpt = copy.parent / "fp-lib-table"
            if fpt.exists():
                fpt.write_text(re.sub(r"\$\{KIPRJMOD\}/([^\")]*)", lambda m_: (sch.parent / m_.group(1)).resolve()
                                      .as_posix(), fpt.read_text(encoding="utf-8")), encoding="utf-8")
            nets, comps = export_netlist(copy, rep)
            source = rel(sch)
            if not a.no_erc:
                erc = pair_erc(copy, rep, (sensor, main), M, prefix)
        bypre = sorted(((prefix[b], b) for b in (sensor, main)), key=lambda t: -len(t[0]))
        for n, ps in nets.items():
            q = []
            for p in ps:
                for pre, b in bypre:
                    if p.startswith(pre):
                        q.append(f"{b}:{p[len(pre):]}")
                        break
                else:
                    probs.append(f"pair pad {p} has no board prefix ({', '.join(prefix.values())})")
            pair_nets[n] = q
    # ---- the pair project vs its own two boards: the same nets, joined only through the mated connector (every
    # mated pin pair is copper: the boards' nets + the mating table = what the mated pair does)
    own, own_notes = [], []
    if not a.from_decisions:
        cp_ = {}

        def cfind(x):
            cp_.setdefault(x, x)
            while cp_[x] != x:
                cp_[x] = cp_[cp_[x]]
                x = cp_[x]
            return x

        cname_of = {}
        for n, ps in composed.items():
            for q in ps:
                cfind(q)
                cname_of[q] = n
            for q in ps[1:]:
                cp_[cfind(ps[0])] = cfind(q)
        for m in M.get("mate") or []:
            ab, bb = str(m["a"]).split("."), str(m["b"]).split(".")
            for pa, pb in (m.get("pins") or {}).items():
                x, y = f"{ab[0]}:{ab[1]}.{pa}", f"{bb[0]}:{bb[1]}.{pb}"
                cp_[cfind(x)] = cfind(y)
        allp = {q for ps in pair_nets.values() for q in ps}
        missing = sorted(set(cp_) - allp, key=lambda q: (q.split(":")[0], pad_key(q.split(":")[1])))
        # a pad with no net on its board whose part is in the pair project as a symbol without pins (a hole drawn
        # as Mechanical:MountingHole): nothing to compare
        pinless = {r for r in comps if not any(p.split(".", 1)[0] == r for ps in nets.values() for p in ps)} \
            if comps else set()
        holes = [q for q in missing if cname_of.get(q, "").split("/", 1)[-1].startswith("(no net")
                 and prefix[q.split(":")[0]] + q.split(":")[1].split(".")[0] in pinless]
        missing = [q for q in missing if q not in holes]
        if holes:
            own_notes.append(f"no-net pads of symbols without pins (holes), not compared: {pads_txt(holes)}")
        extra_p = sorted(allp - set(cp_), key=lambda q: (q.split(":")[0], pad_key(q.split(":")[1])))
        if missing:
            own.append({"what": f"pads of the boards missing in the pair project: {pads_txt(missing)}"})
        if extra_p:
            own.append({"what": f"pair pads that are not on the boards: {pads_txt(extra_p)}"})
        for n, ps in sorted(pair_nets.items()):
            gs = collections.defaultdict(list)
            for q in ps:
                if q in cp_:
                    gs[cfind(q)].append(q)
            nonet = [v for v in gs.values() if all(cname_of.get(q, "").split("/", 1)[-1].startswith("(no net")
                                                   for q in v)]
            if len(gs) > 1 and len(nonet) == len(gs) and len({q.split(".")[0] for v in nonet for q in v}) == 1:
                # one part's own no-net pads on one net (a stacked pin, e.g. Nano_PCB5070_REV_8's P1 shield S1-S4), as the board's
                # own check notes it (compare_pads, in_part)
                own_notes.append(f"pair net {n} ties one part's no-net pads (stacked pin): "
                                 f"{pads_txt([q for v in nonet for q in v])}")
            elif len(gs) > 1:
                own.append({"what": f"pair net {n} joins nets that the boards keep apart: " + " | ".join(
                    f"{'/'.join(sorted({cname_of.get(q, q) for q in v}))}: {pads_txt(v, 4)}" for v in gs.values())})
        seen_g = collections.defaultdict(set)
        net_of = {}
        for n, ps in pair_nets.items():
            for q in ps:
                net_of[q] = n
                if q in cp_:
                    seen_g[cfind(q)].add(n)
        for g, ns in seen_g.items():
            if len(ns) > 1:
                it = {"what": f"one net of the boards is split in the pair project: {', '.join(sorted(ns))}"}
                # explained when the map's open contacts are what keeps the pieces apart
                jp = {n: n for n in ns}

                def jf(x):
                    while jp[x] != x:
                        x = jp[x]
                    return x
                notes = []
                for (x, y), note in open_c.items():
                    if net_of.get(x) in ns and net_of.get(y) in ns and jf(net_of[x]) != jf(net_of[y]):
                        jp[jf(net_of[x])] = jf(net_of[y])
                        notes.append(note)
                if len({jf(n) for n in ns}) == 1:
                    it["known"] = "open contact: " + "; ".join(notes)
                own.append(it)
    # ---- union-find over the pair pads
    parent = {}

    def fnd(x):
        parent.setdefault(x, x)
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(x, y):
        parent[fnd(x)] = fnd(y)

    name_of = {}
    for n, ps in pair_nets.items():
        for p in ps:
            fnd(p)
            name_of[p] = n
        for p in ps[1:]:
            union(ps[0], p)
    dropped = collections.defaultdict(set)     # board -> refs passed through / dropped
    open_mates = []
    for m in M.get("mate") or []:
        ab, bb = str(m["a"]).split("."), str(m["b"]).split(".")
        for pa, pb in (m.get("pins") or {}).items():
            x, y = f"{ab[0]}:{ab[1]}.{pa}", f"{bb[0]}:{bb[1]}.{pb}"
            if a.from_decisions:
                union(x, y)
            elif fnd(x) != fnd(y):
                oc = (f"{sensor}:{ab[1]}.{pa}", f"{main}:{bb[1]}.{pb}")
                if oc in open_c:
                    open_mates.append(f"{x} <-> {y}: open ({open_c[oc]})")
                else:
                    probs.append(f"mate {x} <-> {y}: not joined in the pair project (no open contact in the map)")
        dropped[ab[0]].add(ab[1])
        dropped[bb[0]].add(bb[1])
    thr = M.get("through") or {}
    for b in (sensor, main):
        for ref, groups in (thr.get(b) or {}).items():
            for g in groups:
                g = [f"{b}:{ref}.{q}" for q in g]
                for q in g[1:]:
                    union(g[0], q)
            dropped[b].add(str(ref))
    # ---- roles
    roles = M.get("roles") or {}
    dc, cnets, cpads, crefs = design(comp)
    cthr = (thr.get("complete") or {})
    # the complete board's series parts the pair lacks: joined and dropped too
    cparent = {}

    def cf(x):
        cparent.setdefault(x, x)
        while cparent[x] != x:
            cparent[x] = cparent[cparent[x]]
            x = cparent[x]
        return x

    cnet_of = {}
    for n, ps in cnets.items():
        for p in ps:
            cnet_of[p] = n
            cf(p)
        for p in ps[1:]:
            cparent[cf(ps[0])] = cf(p)
    for p in cpads:
        cf(p)
    for ref, groups in cthr.items():
        for g in groups:
            g = [f"{ref}.{q}" for q in g]
            for q in g[1:]:
                cparent[cf(g[0])] = cf(q)
    cdrop = {str(r) for r in cthr}
    mapped = {}            # pair pad -> complete pad
    used = collections.defaultdict(list)
    all_pair_pads = set(parent)
    pads_by_ref = collections.defaultdict(list)
    for p in all_pair_pads:
        b, rp = p.split(":", 1)
        pads_by_ref[(b, rp.split(".", 1)[0])].append(rp.split(".", 1)[1])
    for b in (sensor, main):
        for ref, spec in (roles.get(b) or {}).items():
            ref = str(ref)
            cref = str(spec["ref"]) if isinstance(spec, dict) else str(spec)
            nums = pads_by_ref.get((b, ref), [])
            if not nums:
                probs.append(f"roles {b}.{ref}: no such part in the pair netlist")
                continue
            try:
                pm = pin_map(spec.get("pins") if isinstance(spec, dict) else None, nums)
            except ValueError as ex:
                probs.append(f"roles {b}.{ref}: {ex}")
                continue
            for n in nums:
                if n not in pm and isinstance(spec, dict) and isinstance(spec.get("pins"), dict):
                    continue           # a pin the mapping leaves out: no counterpart on the complete board
                cp = f"{cref}.{pm.get(n, n)}"
                if cp not in cpads:
                    probs.append(f"roles {b}.{ref}.{n} -> {cp}: {comp} has no such pad")
                    continue
                mapped[f"{b}:{ref}.{n}"] = cp
                used[cp].append(f"{b}:{ref}.{n}")
    for cp, srcs in used.items():
        if len(srcs) > 1:
            probs.append(f"{comp} pad {cp} is the role of several pair pads: {', '.join(srcs)}")
    role_refs = {(b, str(r)) for b in (sensor, main) for r in (roles.get(b) or {})}
    for b in (sensor, main):
        for r in sorted(dropped[b] & {r for bb, r in role_refs if bb == b}):
            probs.append(f"{b}.{r}: both a role and passed through")
    extra_decl = {(b, r) for b in (sensor, main) for r in pair_groups((M.get("extra") or {}).get(b))}
    present = set(pads_by_ref)          # + the pair's symbols without pins (holes drawn as MountingHole)
    for r in comps:
        for pre, b in sorted(((prefix[b], b) for b in (sensor, main)), key=lambda t: -len(t[0])):
            if r.startswith(pre) and not r.startswith("#"):
                present.add((b, r[len(pre):]))
                break
    unmapped = sorted({k for k in present if k not in role_refs and k[1] not in dropped[k[0]]},
                      key=lambda k: (k[0], ref_key(k[1])))
    unexplained_extra = [k for k in unmapped if k not in extra_decl]
    stale_extra = sorted(f"{b}.{r}" for b, r in extra_decl if (b, r) not in set(unmapped))
    cmapped = set(mapped.values())
    absent_decl = set(pair_groups((M.get("absent") or {}).get(comp)))
    cref_pads = collections.defaultdict(list)
    for p in cpads:
        cref_pads[p.split(".", 1)[0]].append(p)
    absent = sorted({r for r, ps in cref_pads.items() if r not in cdrop and not any(p in cmapped for p in ps)}, key=ref_key)
    unexplained_absent = [r for r in absent if r not in absent_decl]
    stale_absent = sorted(absent_decl - set(absent), key=ref_key)
    # ---- compare partitions on the common pads
    Q = set(cmapped)
    pg = collections.defaultdict(set)      # pair group -> complete pads
    for pp, cp in mapped.items():
        pg[fnd(pp)].add(cp)
    cg = collections.defaultdict(set)
    for cp in Q:
        cg[cf(cp)].add(cp)
    pair_group_of = {cp: fnd(pp) for pp, cp in mapped.items()}
    diffs, matches = [], []
    cname = lambda g: sorted({cnet_of.get(p, f"(no net {p})") for p in cg[g]})
    for g, cps in cg.items():
        groups = collections.defaultdict(set)
        for cp in cps:
            groups[pair_group_of[cp]].add(cp)
        if len(groups) == 1:
            pgid = next(iter(groups))
            if pg[pgid] == cps:
                matches.append((cname(g), sorted({name_of.get(x, "?") for x in parent if fnd(x) == pgid and x in name_of})[:3]))
        else:
            big = max(groups.values(), key=lambda v: (len(v), sorted(v)))
            diffs.append({"kind": "split", "complete": cname(g), "pads": sorted(cps, key=pad_key),
                          "minor": sorted({p for v in groups.values() if v is not big for p in v}, key=pad_key),
                          "what": f"{comp} {'/'.join(cname(g))} is split in the pair: " +
                          " | ".join(pads_txt(v) for v in groups.values())})
    # a join: one difference per complete-board group joined into the pair group's largest one
    for pgid, cps in pg.items():
        cgs = collections.defaultdict(set)
        for cp in cps:
            cgs[cf(cp)].add(cp)
        if len(cgs) > 1:
            order = sorted(cgs, key=lambda x: (-len(cgs[x]), -len(cg[x]), cname(x)))   # into = the most pads here
            big = order[0]
            for x in order[1:]:
                diffs.append({"kind": "joined", "complete": cname(x), "into": cname(big),
                              "pads": sorted(cgs[x], key=pad_key), "into_pads": sorted(cgs[big], key=pad_key),
                              "what": f"the pair joins {comp}'s {'/'.join(cname(x))} ({pads_txt(cgs[x], 4)}) into "
                                      f"{'/'.join(cname(big))} ({pads_txt(cgs[big], 4)})"})
    # a known entry explains a split when every pad outside the split's main group is one of its pads (an entry
    # without pads: when it names the net); a join when it covers both sides (a net named in it, or one of its pads)
    known = M.get("known") or []
    k_hits = [0] * len(known)
    for d in diffs:
        for i, k in enumerate(known):
            kn = set(map(str, k.get("nets") or []))
            kp_ = set(map(str, k.get("pads") or []))
            if d["kind"] == "split":       # with pads: the pads that split off; without: the net by name
                ok = bool(d["minor"]) and set(d["minor"]) <= kp_ if kp_ else set(d["complete"]) <= kn
            else:
                ok = (set(d["complete"]) <= kn or bool(set(d["pads"]) & kp_)) and \
                     (set(d["into"]) <= kn or bool(set(d["into_pads"]) & kp_))
            if ok:
                d["known"] = k.get("note", "")
                k_hits[i] += 1
                break
    stale_known = [str(k.get("note", k)) for i, k in enumerate(known) if not k_hits[i]]
    return {"pair": pair, "complete": comp, "map": rel(mp), "source": source, "report": rel(rep) if rep else None,
            "problems": probs, "own": own, "own_notes": own_notes, "open_mates": open_mates, "erc": erc,
            "matches": len(matches), "diffs": diffs, "unmapped_extra": [f"{b}.{r}" for b, r in unexplained_extra],
            "extra_declared": [f"{b}.{r}" for b, r in unmapped if (b, r) in extra_decl],
            "stale_extra": stale_extra, "stale_absent": stale_absent, "stale_known": stale_known,
            "absent": absent, "absent_unexplained": unexplained_absent,
            "through": {b: sorted(dropped[b], key=ref_key) for b in dropped} | {comp: sorted(cdrop, key=ref_key)},
            "common_pads": len(Q)}


def report_pair(a):
    r = check_pair(a)
    print(f"pair {r['pair']} vs {r['complete']} (map {r['map']}; pair netlist from {r['source']})")
    for p in r["problems"]:
        print("PROBLEM:", p)
    if r["source"].endswith("mating table"):
        print("  (the pair netlist is the boards' own nets + the mating table: the pair project itself is not checked)")
    else:
        un = [x for x in r["own"] if not x.get("known")]
        print(f"  pair project vs its two boards (nets.yaml + the mating table): {len(r['own'])} differences, "
              f"{len(r['own']) - len(un)} known, {len(un)} unexplained")
        for x in r["own"]:
            print(f"    {'known' if x.get('known') else 'DIFF '} {x['what']}" + (f"  [{x['known']}]" if x.get("known") else ""))
        for x in r["own_notes"] + r["open_mates"]:
            print("    note ", x)
    print(f"  passed through (series parts, connector): " +
          "; ".join(f"{b}: {', '.join(v)}" for b, v in r["through"].items() if v))
    nk = sum(1 for d in r["diffs"] if d.get("known"))
    print(f"  {r['common_pads']} {r['complete']} pads with a role; {r['matches']} nets match pad for pad; "
          f"{len(r['diffs'])} differences ({nk} known, {len(r['diffs']) - nk} unexplained)")
    for d in r["diffs"]:
        print(f"    {'known' if d.get('known') else 'DIFF '} {d['what']}" + (f"  [{d['known']}]" if d.get("known") else ""))
    print(f"  pair parts with no role: declared extra {', '.join(r['extra_declared']) or '-'}; "
          f"NOT declared {', '.join(r['unmapped_extra']) or '-'}")
    print(f"  {r['complete']} parts the pair lacks: {', '.join(r['absent']) or '-'}; "
          f"not declared absent: {', '.join(r['absent_unexplained']) or '-'}")
    for k in ("stale_extra", "stale_absent", "stale_known"):
        if r[k]:
            print(f"  PROBLEM (map) {k.replace('_', ' ')}: {'; '.join(r[k])}")
    e = r.get("erc")
    if e:
        if "error" in e:
            print("  ERC: PROBLEM:", e["error"])
        else:
            print(f"  ERC: {e['total']} items; {len(e['board_lists'])} on the boards' own accepted lists; "
                  f"{len(e['pair_list'])} new in the pair, accepted by the map (erc); {len(e['left'])} left")
            for it in e["pair_list"]:
                print(f"    pair  {it['type']} @ {it['sheet']}: {it['description']} | {'; '.join(it['items'])}  "
                      f"[{it['accepted']}]")
            for it in e["left"][:a.limit]:
                print(f"    LEFT  {it['type']} @ {it['sheet']} ({it['x']}, {it['y']}): {it['description']} | "
                      f"{'; '.join(it['items'])}")
            for s in e["stale_pair"]:
                print("    PROBLEM (map erc) matches nothing:", s)
    out = Path(a.report).resolve() if a.report else (ROOT / r["report"] if r["report"] else
                                                       ROOT / "work" / "pairs" / r["pair"].replace("+", "_") / "check")
    out.mkdir(parents=True, exist_ok=True)
    (out / "pair_check.json").write_text(json.dumps(r, indent=1), encoding="utf-8")
    print(f"written {rel(out / 'pair_check.json')}")


# ======================================================================== report
def show(items, fmt, limit=40):
    for it in items[:limit]:
        print("   ", fmt(it))
    if len(items) > limit:
        print(f"    ... {len(items) - limit} more (all in schcheck.json)")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board", nargs="?")
    ap.add_argument("--work", metavar="NAME")
    ap.add_argument("--dir", metavar="PATH")
    ap.add_argument("--report", metavar="DIR")
    ap.add_argument("--no-erc", action="store_true")
    ap.add_argument("--no-parity", action="store_true")
    ap.add_argument("--no-net", action="store_true")
    ap.add_argument("--no-lint", action="store_true")
    ap.add_argument("--pair", metavar="SENSOR+MAIN")
    ap.add_argument("--from-decisions", action="store_true", help="--pair: build the pair netlist from nets.yaml")
    ap.add_argument("--netlist", metavar="XML", help="--pair: read this exported pair netlist (kicadxml) instead")
    ap.add_argument("--map", metavar="FILE", help="--pair: another role map file (default schematic_common/pairs/<pair>.yaml)")
    ap.add_argument("--limit", type=int, default=40, help="lines per list on stdout (all go to schcheck.json)")
    a = ap.parse_args()
    if a.work and a.dir:
        die("--work and --dir cannot be combined")
    if a.pair:
        return report_pair(a)
    if not a.board:
        die("name a board (or --pair)")
    B = a.board
    t0 = time.time()
    sch, rep, names_file = locate(a)
    rep.mkdir(parents=True, exist_ok=True)
    sheets = load_hierarchy(sch)
    print(f"schematic {rel(sch)}: {len(sheets)} sheet file(s); report folder {rel(rep)}")
    copy = scratch_copy(sch, [s.path for s in sheets], rep)
    res = {"board": B, "schematic": rel(sch), "date": time.strftime("%Y-%m-%d %H:%M")}
    # ---- ERC
    if not a.no_erc:
        acc_file = paths.board_dir(B) / "decisions" / "schematic" / "erc_accepted.yaml"
        e = check_erc(B, copy, rep, acc_file)
        res["erc"] = e
        if "error" in e:
            print("ERC: PROBLEM:", e["error"])
        else:
            c = collections.Counter((x["severity"], x["type"]) for x in e["left"])
            print(f"ERC: {e['total']} items; {len(e['accepted'])} accepted ({rel(acc_file)}"
                  f"{'' if acc_file.exists() else ': none'}); {len(e['left'])} left")
            for (sev, typ), n in sorted(c.items()):
                print(f"  {sev:8} {typ:34} {n}")
            show(e["left"], lambda x: f"{x['type']} @ {x['sheet']} ({x['x']}, {x['y']}): {x['description']} | "
                 + "; ".join(x["items"]), a.limit)
            for s in e["stale"] + e["problems"]:
                print("  PROBLEM (accepted list):", s)
    # ---- parity
    pcb = copy.with_suffix(".kicad_pcb")
    if not a.no_parity:
        if not pcb.exists():
            print(f"Parity: skipped (no {sch.stem}.kicad_pcb beside the schematic)")
            res["parity"] = {"skipped": "no PCB"}
        else:
            p = check_parity(pcb, rep)
            res["parity"] = p
            if "error" in p:
                print("Parity: PROBLEM:", p["error"])
            else:
                c = collections.Counter(x["type"] for x in p["left"])
                print(f"Parity: {p['total']} items; {len(p['known'])} known (PCB pad with no net = schematic "
                      f"unconnected-(..)) filtered; {len(p['left'])} left {dict(c) if c else ''}")
                show(p["left"], lambda x: f"{x['type']}: {x['description']} | " + "; ".join(x["items"]), a.limit)
    # ---- netlist vs decisions
    if not a.no_net:
        if not (paths.board_dir(B) / "decisions" / "nets.yaml").exists():
            print(f"Netlist: skipped (no {rel(paths.board_dir(B) / 'decisions' / 'nets.yaml')})")
        else:
            nets, comps = export_netlist(copy, rep)
            d, pnets, ppads, prefs = pcb_design(B)
            probs, matched, st = compare_pads(pnets, ppads, nets)
            # a part placed as a symbol with no pins (holes, fiducials: Mechanical:MountingHole / Fiducial) is in the
            # schematic: its PCB pads have no pin by design (phase 3: "H2 not in the schematic" misled a drafter)
            for pr in probs:
                if pr["kind"] == "part_missing":
                    nopin = [r for r in pr["refs"] if r in comps]
                    miss = [r for r in pr["refs"] if r not in comps]
                    pr["refs"] = miss
                    pr["what"] = f"parts not in the schematic (no pin at all): {', '.join(miss)}"
                    if nopin:
                        probs.append({"kind": "pinless_symbol", "refs": nopin,
                                      "what": f"placed as symbols without pins (their PCB pads have no pin: holes / "
                                              f"fiducials): {', '.join(nopin)}"})
            probs = [pr for pr in probs if not (pr["kind"] == "part_missing" and not pr["refs"])]
            diff = write_names_map(names_file, matched, B, sch)
            res["netlist"] = {"stats": st, "problems": probs, "names": [{"pcb": p, "sch": s, "kind": k} for p, s, k in diff],
                              "names_map": rel(names_file), "decision_problems": d.problems}
            nets_yaml = rel(paths.board_dir(B) / "decisions" / "nets.yaml")
            print(f"Netlist vs {nets_yaml} (pad sets): {st['pcb_nets']} PCB nets: {st['same_pads']} same "
                  f"pads, {st['split']} split, {st['joined']} joined"
                  + (f" ({st['in_part']} stacked pin(s) tying one part's no-net pads: noted)" if st.get("in_part") else "")
                  + f"; {st['no_net_pads']} no-net pads "
                  f"({st['no_net_alone']} alone in the schematic); {st['missing_pads']} pads without a pin, "
                  f"{st['extra_pins']} pins without a pad")
            show(probs, lambda x: f"{x['kind']}: {x['what']}", a.limit)
            kinds = collections.Counter(k for _, _, k in diff)
            print(f"  names: {len(diff)} of {len(matched)} same-pad nets differ" + (f" {dict(kinds)}" if kinds else "")
                  + f"; map written to {rel(names_file)}")
            show(diff, lambda x: f"{x[0]} -> {x[1]} ({x[2]})", min(a.limit, 15))
    # ---- lint
    if not a.no_lint:
        F, st = lint(sheets)
        res["lint"] = {"stats": st, "findings": F}
        probs = [x for x in F if x["class"] == "problem"]
        style = [x for x in F if x["class"] == "style"]
        print(f"Drawing lint: {st.get('symbols', 0)} symbol units, {st.get('wires', 0)} wire segments, "
              f"{st.get('labels', 0)} labels, {st.get('texts', 0)} texts"
              + (f", {st['drawings']} drawings" if st.get("drawings") else "")
              + f": {len(probs)} problems, {len(style)} style notes")
        for cls, items in (("problems", probs), ("style", style)):
            c = collections.Counter(x["kind"] for x in items)
            if c:
                print(f"  {cls}: " + ", ".join(f"{k} {n}" for k, n in sorted(c.items())))
        show(probs, lambda x: f"{x['sheet']} ({x['x']}, {x['y']}) {x['kind']}: {x['what']}", a.limit)
        if style:
            show(style, lambda x: f"{x['sheet']} ({x['x']}, {x['y']}) {x['kind']}: {x['what']}", min(a.limit, 10))
    (rep / "schcheck.json").write_text(json.dumps(res, indent=1, default=str), encoding="utf-8")
    print(f"written {rel(rep / 'schcheck.json')} ({time.time() - t0:.1f} s)")


if __name__ == "__main__":
    main()
