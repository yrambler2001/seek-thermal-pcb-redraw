"""board_rename.py -- the board rename A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano (one-off tool; it
executes, it decides nothing). Plan: schematic/reviews/fw_pins/rename_plan.md (sections 0-6, the user's choices in 8).

  board_rename.py [--dry-run]            plan only: writes work/rename/plan.yaml + plan.md (every move and every edit,
                                         counts per rule and file, the read-back of each edited file, the residual
                                         scan of the renamed tree as it would be); nothing else is written
  board_rename.py --apply-moves PLAN     git mv exactly the plan's moves (step S4; commit 1 is the orchestrator's)
  board_rename.py --apply-edits PLAN     the plan's identifier, code and emitted-text edits (S5; commit 2)
  board_rename.py --apply-docs PLAN      the plan's doc edits (S6, the instruction patterns of D1a; commit 3)
  board_rename.py --text-candidates      report: scalars at emitted places (drawn on a sheet, written into a title
                                         block, a field, the BOM, the fab notes) that mention a board letter (the
                                         input for schematic/rename/boards_text.yaml)
  board_rename.py --scan [--out FILE]    report: the residual scan of the working tree as it is (V3 after the rename)

The decisions (written by agents, read here):
  schematic/rename/boards.yaml       the mapping table, the answered choices, the code line list (C-code), the docs
                                     and their exclusions (D-doc), the known non-board letters (residual scan)
  schematic/rename/boards_text.yaml  the emitted texts, one entry per scalar {file, at, old, new} (T-emit); `file` is
                                     the path at BASE (old names), `at` the key path there (e.g. texts[7].text)

Rules (each = a file set + a matcher; nothing outside them is touched; every match is listed in the plan):
  MV-board  A/ B/ C/ D/                         git mv of the folder (its git-ignored files move along)
  MV-maps   schematic/rename/<X>_*.yaml         git mv -> <NEW>_*.yaml (found at run time, case-sensitive)
  MV-pairs  schematic_common/pairs/<S>+<X>.yaml git mv -> <S>+<NEW>.yaml
  MV-land   sensors_common/footprints/<T>.yaml  git mv (boards.yaml land_types)
  Y-pair    the pair maps: pair, complete, the board keys under boards / roles / through / extra / absent, the X. of
            mate[].a / b, boards.<X>.prefix (pair_prefix), erc[].where[] substrings /X/ and `Symbol <old prefix>`
  Y-fab     <X>/decisions/fab.yaml notes.<set>[]: (X.d356)
  Y-land    footprint name, parts fp, variants pads[].fp / mask[].fp equal to a land type of land_types
  T-emit    boards_text.yaml: the scalar at `at` must read `old` exactly, it becomes `new`
  C-code    boards.yaml code: {file, line, old, new}: `old` is found exactly once in that line
  D-doc     boards.yaml docs.files: the instruction patterns only (tool commands, paths into a board folder, out/ and
            work/ paths, review page folders, pair names and stems, generated file names, rename map names, land
            type names); a line holding a docs.exclude text is left as written

Editing: per file only the planned character spans change (line ends, quotes, comments, the one-line style stay);
a YAML scalar is rewritten in its own style (plain stays plain where it can). Read-back: a YAML file must parse to
the same structure with exactly the planned scalars (keys included) changed to their planned values; a .py file
must parse; every file: only the planned lines differ (same line count, same line ends). A file that fails is not
planned (listed as a problem). The apply modes refuse a dirty tree (tracked changes), a plan from another BASE
(HEAD must be BASE for --apply-moves; for the other modes BASE must be an ancestor of HEAD and every tracked
change since BASE a planned one) and a file whose sha256 differs from the plan; after writing they read every file
back (sha256 = the plan's, YAML / Python read-back as above).
"""
from __future__ import annotations

import argparse
import ast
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
from dataclasses import dataclass, field
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
DEC = "schematic/rename/boards.yaml"
TXT = "schematic/rename/boards_text.yaml"
OUT_DIR = "work/rename"
TEXT_EXT = {".yaml", ".yml", ".md", ".py", ".html", ".json", ".txt", ".sh", ".gitignore"}
RULES = ["MV-board", "MV-maps", "MV-pairs", "MV-land", "Y-pair", "Y-fab", "Y-land", "T-emit", "C-code", "D-doc"]


def die(msg):
    print(f"board_rename: {msg}", file=sys.stderr)
    sys.exit(2)


# =========================================================================================== files and git
def read(rel):
    """A file's text exactly as stored (UTF-8, line ends kept)."""
    with open(ROOT / rel, encoding="utf-8", newline="") as fh:
        return fh.read()


def sha(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def write_atomic(rel, text):
    p = ROOT / rel
    tmp = p.with_name(p.name + ".rename_tmp")
    with open(tmp, "w", encoding="utf-8", newline="") as fh:
        fh.write(text)
    os.replace(tmp, p)


def git(*args, check=True):
    r = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, encoding="utf-8")
    if check and r.returncode:
        die(f"git {' '.join(args)}: {r.stderr.strip()}")
    return r.stdout


def head():
    return git("rev-parse", "HEAD").strip()


def tracked():
    return [p for p in git("ls-files", "-z").split("\0") if p]


def dirty():
    """Tracked changes (staged or not); untracked files are not counted."""
    return [p for p in git("status", "--porcelain=v1", "-z", "--untracked-files=no").split("\0") if p.strip()]


def tree_at(rev):
    """{path: blob id} of a commit."""
    out = {}
    for rec in git("ls-tree", "-r", "-z", rev).split("\0"):
        if rec:
            meta, path = rec.split("\t", 1)
            out[path] = meta.split()[2]
    return out


def ignored_in(folder):
    """Git-ignored files inside a folder (they move with a folder rename)."""
    out = git("ls-files", "-z", "--others", "--ignored", "--exclude-standard", "--", folder).split("\0")
    return sorted(p for p in out if p)


# =========================================================================================== YAML helpers
def walk(node, path, out, is_key=False):
    """All scalar nodes with their key path (list items as int indices); mapping keys flagged."""
    if isinstance(node, yaml.MappingNode):
        for k, v in node.value:
            walk(k, path, out, is_key=True)
            walk(v, path + (str(k.value),), out)
    elif isinstance(node, yaml.SequenceNode):
        for i, v in enumerate(node.value):
            walk(v, path + (i,), out)
    elif isinstance(node, yaml.ScalarNode):
        out.append((path, node, is_key))


def scalars(text):
    out = []
    root = yaml.compose(text)
    if root is not None:
        walk(root, (), out)
    return out


def path_str(path):
    s = ""
    for p in path:
        s += f"[{p}]" if isinstance(p, int) else (("." if s else "") + str(p))
    return s


def path_parse(s):
    out = []
    for m in re.finditer(r"([^.\[\]]+)|\[(\d+)\]", s):
        out.append(int(m.group(2)) if m.group(2) is not None else m.group(1))
    if path_str(out) != s:
        die(f"key path {s!r}: write keys joined by '.', list items as [n]")
    return out


def node_at(root, path):
    """(key node or None, value node) at a key path, or (None, None)."""
    node, key = root, None
    for p in path:
        if isinstance(p, int):
            if not isinstance(node, yaml.SequenceNode) or p >= len(node.value):
                return None, None
            node, key = node.value[p], None
        else:
            if not isinstance(node, yaml.MappingNode):
                return None, None
            hit = [(k, v) for k, v in node.value if str(k.value) == p]
            if len(hit) != 1:
                return None, None
            key, node = hit[0]
    return key, node


def plain_ok(s):
    """True if s can stay an unquoted YAML scalar (flow and block contexts) and reads back as s (tools/rename.py)."""
    if not s or s != s.strip() or "\n" in s:
        return False
    try:
        return (yaml.safe_load(f"[{s}]") == [s] and yaml.safe_load(f"{{k: {s}}}") == {"k": s}
                and yaml.safe_load(f"- {s}") == [s])
    except yaml.YAMLError:
        return False


def quote(node, new):
    """The new value in the scalar's own style (as tools/rename.py: plain if it can stay plain, else double)."""
    if node.style == "'":
        return "'" + new.replace("'", "''") + "'"
    if node.style is None and plain_ok(new):
        return new
    return json.dumps(new, ensure_ascii=False)


def yaml_readback(old_text, new_text, planned):
    """'' if new_text has old_text's structure with exactly the planned scalars changed (planned: (line, col) of the
    scalar's start in the old text -> its new value; keys included), else what differs."""
    try:
        a, b = yaml.compose(old_text), yaml.compose(new_text)
    except yaml.YAMLError as e:
        return f"not YAML: {str(e).splitlines()[0]}"
    starts = line_starts(old_text)
    seen = set()

    def rec(x, y):
        if type(x) is not type(y):
            return f"line {x.start_mark.line + 1}: node kind changed"
        if isinstance(x, yaml.ScalarNode):
            pos = line_col(starts, x.start_mark.index)
            if pos in planned:
                seen.add(pos)
                ok = y.value == planned[pos]
            else:
                ok = x.tag == y.tag and x.value == y.value
            return "" if ok else f"line {pos[0]}: {x.value!r} became {y.value!r}"
        xs = x.value if isinstance(x, yaml.SequenceNode) else [q for kv in x.value for q in kv]
        ys = y.value if isinstance(y, yaml.SequenceNode) else [q for kv in y.value for q in kv]
        if len(xs) != len(ys):
            return f"line {x.start_mark.line + 1}: {len(xs)} items became {len(ys)}"
        for p, q in zip(xs, ys):
            e = rec(p, q)
            if e:
                return e
        return ""

    if a is None or b is None:
        return "" if a is b else "empty file"
    err = rec(a, b)
    if not err and set(planned) - seen:
        err = f"planned scalars not found at {sorted(set(planned) - seen)[:3]}"
    return err


# =========================================================================================== lines / spans
def line_starts(text):
    st = [0]
    for m in re.finditer("\n", text):
        st.append(m.end())
    return st


def line_col(starts, idx):
    """char index -> (line 1-based, col 0-based)."""
    lo, hi = 0, len(starts) - 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if starts[mid] <= idx:
            lo = mid
        else:
            hi = mid - 1
    return lo + 1, idx - starts[lo]


def apply_changes(text, changes):
    """Apply plan changes [{line, col, old, new}] (EOL-agnostic: a line is the text between '\\n's). Returns the new
    text, or raises ValueError when a change's old text is not at its place."""
    lines = text.split("\n")
    by = defaultdict(list)
    for c in changes:
        by[c["line"]].append(c)
    for ln, cs in by.items():
        if not 1 <= ln <= len(lines):
            raise ValueError(f"line {ln} is beyond the file")
        s = lines[ln - 1]
        last = None
        for c in sorted(cs, key=lambda c: c["col"], reverse=True):
            col, old = c["col"], c["old"]
            if last is not None and col + len(old) > last:
                raise ValueError(f"line {ln}: overlapping changes")
            if s[col:col + len(old)] != old:
                raise ValueError(f"line {ln} col {col}: expected {old!r}, found {s[col:col + len(old)]!r}")
            s = s[:col] + c["new"] + s[col + len(old):]
            last = col
        lines[ln - 1] = s
    return "\n".join(lines)


def changed_lines(old, new):
    """Line numbers (1-based) whose text differs; None if the line count or a line end changed."""
    a, b = old.split("\n"), new.split("\n")
    if len(a) != len(b):
        return None
    out = set()
    for i, (x, y) in enumerate(zip(a, b)):
        if x != y:
            if x.endswith("\r") != y.endswith("\r"):
                return None
            out.add(i + 1)
    return out


# =========================================================================================== decisions
def load_decisions():
    if not (ROOT / DEC).is_file():
        die(f"no {DEC}")
    dec = yaml.safe_load(read(DEC)) or {}
    for k in ("boards", "sensors", "pair_prefix", "land_types", "code", "docs", "not_board_ids"):
        if k not in dec:
            die(f"{DEC}: key {k} missing")
    b = {str(k): str(v) for k, v in dec["boards"].items()}
    news = list(b.values())
    for o, n in b.items():
        if not re.fullmatch(r"[A-Z]", o) or not re.fullmatch(r"[A-Za-z][A-Za-z0-9_]*", n):
            die(f"{DEC}: boards {o}: {n}: an old id is one capital letter, a new name letters / digits / '_'")
        if re.search(r"[-+.: ]", n):
            die(f"{DEC}: {n}: no '-', '+', '.', ':' or space in a board name (variant / pair / file separators)")
    if len(set(news)) != len(news) or set(news) & set(b):
        die(f"{DEC}: new names must be unique and differ from the old ids")
    texts = []
    if (ROOT / TXT).is_file():
        texts = yaml.safe_load(read(TXT)) or []
        if isinstance(texts, dict):
            texts = texts.get("texts") or []
    return dec, texts


@dataclass
class Edit:
    start: int
    end: int
    old: str
    new: str
    rule: str
    what: str
    scalar: int | None = None     # start index of the YAML scalar this edit belongs to
    value: str | None = None      # that scalar's new value (after every edit of the plan)


@dataclass
class FilePlan:
    base: str                     # path at BASE
    path: str                     # path after the moves
    text: str
    kind: str                     # yaml | py | md
    edits: list = field(default_factory=list)


class Planner:
    def __init__(self, dec, texts):
        self.dec, self.texts = dec, texts
        self.B = {str(k): str(v) for k, v in dec["boards"].items()}        # old -> new
        self.sensors = [str(s) for s in dec["sensors"]]
        self.land = {str(k): str(v) for k, v in (dec.get("land_types") or {}).items()}
        self.prefix = {str(k): str(v) for k, v in (dec.get("pair_prefix") or {}).items()}  # NEW -> ref prefix
        self.files = tracked()
        self.fileset = set(self.files)
        self.problems = []
        self.done = []            # entries found already applied (a re-run after the moves / edits)
        self.moves = []           # {rule, from, to, kind, files, ignored}
        self.fmap = {}            # old path -> new path (every tracked file under a move)
        self.plans = {}           # base path -> FilePlan
        self.values = {}          # (base path, scalar start) -> planned value
        self.rule_files = defaultdict(set)
        self.rule_count = Counter()
        self.flags = []           # length flags (T-emit)

    # ------------------------------------------------------------------ helpers
    def problem(self, msg):
        self.problems.append(msg)

    def L(self):
        return "".join(self.B)

    def new_path(self, rel):
        return self.fmap.get(rel, rel)

    def locate(self, rel):
        """A BASE path -> the path where the file is now (old name, or the new name after the moves)."""
        if rel in self.fileset:
            return rel
        moved = self.new_path(rel)
        if moved in self.fileset:
            return moved
        alt = self.moved_name(rel)
        return alt if alt in self.fileset else None

    def moved_name(self, rel):
        """The planned new name of a BASE path even when the moves are already done (for re-runs)."""
        parts = rel.split("/")
        if parts[0] in self.B and len(parts) > 1:
            parts[0] = self.B[parts[0]]
        m = re.fullmatch(r"schematic/rename/([A-Z])_(.+\.yaml)", rel)
        if m and m.group(1) in self.B:
            return f"schematic/rename/{self.B[m.group(1)]}_{m.group(2)}"
        m = re.fullmatch(r"schematic_common/pairs/(.+)\+([A-Z])\.yaml", rel)
        if m and m.group(2) in self.B:
            return f"schematic_common/pairs/{m.group(1)}+{self.B[m.group(2)]}.yaml"
        m = re.fullmatch(r"sensors_common/footprints/(.+)\.yaml", rel)
        if m and m.group(1) in self.land:
            return f"sensors_common/footprints/{self.land[m.group(1)]}.yaml"
        return "/".join(parts)

    def fplan(self, rel):
        """The FilePlan of a BASE path (found at its old or new place), or None."""
        if rel in self.plans:
            return self.plans[rel]
        here = self.locate(rel)
        if here is None:
            self.problem(f"{rel}: not a tracked file (neither at BASE's name nor at its new one)")
            return None
        text = read(here)
        kind = "yaml" if rel.endswith((".yaml", ".yml")) else "py" if rel.endswith(".py") else "md"
        fp = FilePlan(rel, self.moved_name(rel), text, kind)
        fp.here = here
        self.plans[rel] = fp
        return fp

    def scalar_edit(self, fp, node, new_value, rule, what):
        """Plan a scalar's new value (whole scalar rewritten in its own style; one-line scalars only)."""
        key = (fp.base, node.start_mark.index)
        cur = self.values.get(key, node.value)
        if new_value == cur:
            return
        s, e = node.start_mark.index, node.end_mark.index
        src = fp.text[s:e]
        if "\n" in src or "\r" in src:
            self.problem(f"{fp.base} line {node.start_mark.line + 1}: {rule}: the scalar spans several lines: "
                         f"not planned (edit by hand): {node.value[:80]!r}")
            return
        if quote(node, node.value) != src:
            self.problem(f"{fp.base} line {node.start_mark.line + 1}: {rule}: the scalar's source {src[:60]!r} does not "
                         f"re-quote to itself (escapes?): not planned")
            return
        # an earlier edit of the same scalar (another rule) is replaced by one with the combined value
        fp.edits = [x for x in fp.edits if x.scalar != s]
        self.values[key] = new_value
        fp.edits.append(Edit(s, e, src, quote(node, new_value), rule, what, scalar=s, value=new_value))
        self.rule_files[rule].add(fp.base)
        self.rule_count[rule] += 1

    def line_edit(self, fp, start, old, new, rule, what):
        if fp.text[start:start + len(old)] != old:
            raise AssertionError((fp.base, start, old))
        for x in fp.edits:
            if x.start < start + len(old) and start < x.end:
                if (x.start, x.end, x.new) == (start, start + len(old), new):
                    return
                self.problem(f"{fp.base}: {rule} {what}: overlaps {x.rule} {x.what}: not planned")
                return
        fp.edits.append(Edit(start, start + len(old), old, new, rule, what))
        self.rule_files[rule].add(fp.base)
        self.rule_count[rule] += 1

    # ------------------------------------------------------------------ moves
    def plan_moves(self):
        L = set(self.B)
        for o, n in self.B.items():
            files = [f for f in self.files if f.startswith(o + "/")]
            if files:
                ign = ignored_in(o)
                self.moves.append({"rule": "MV-board", "from": o, "to": n, "kind": "folder", "files": len(files),
                                   "ignored": ign})
                for f in files:
                    self.fmap[f] = n + f[len(o):]
            elif any(f.startswith(n + "/") for f in self.files):
                self.done.append(f"MV-board {o} -> {n}: done already")
            else:
                self.problem(f"MV-board: neither {o}/ nor {n}/ holds tracked files")
            if (ROOT / n).exists() and files:
                self.problem(f"MV-board: {n} exists already beside {o}/")
        for f in self.files:
            m = re.fullmatch(r"schematic/rename/([A-Z])_([^/]+\.yaml)", f)
            if m and m.group(1) in L:
                self._move("MV-maps", f, f"schematic/rename/{self.B[m.group(1)]}_{m.group(2)}")
            m = re.fullmatch(r"schematic_common/pairs/([^/]+)\+([A-Z])\.yaml", f)
            if m and m.group(2) in L:
                if m.group(1) not in self.sensors:
                    self.problem(f"MV-pairs: {f}: {m.group(1)} is not a sensor board of boards.yaml")
                self._move("MV-pairs", f, f"schematic_common/pairs/{m.group(1)}+{self.B[m.group(2)]}.yaml")
        for o, n in self.land.items():
            f, t = f"sensors_common/footprints/{o}.yaml", f"sensors_common/footprints/{n}.yaml"
            if f in self.fileset:
                self._move("MV-land", f, t)
            elif t in self.fileset:
                self.done.append(f"MV-land {f}: done already")
            else:
                self.problem(f"MV-land: no {f}")
        for mv in self.moves:
            self.rule_count[mv["rule"]] += 1

    def _move(self, rule, f, t):
        if t in self.fileset or (ROOT / t).exists():
            self.problem(f"{rule}: {t} exists already ({f} not moved)")
            return
        self.moves.append({"rule": rule, "from": f, "to": t, "kind": "file", "files": 1})
        self.fmap[f] = t

    # ------------------------------------------------------------------ Y-pair
    def plan_pairs(self):
        maps = [f for f in self.files if re.fullmatch(r"schematic_common/pairs/[^/]+\.yaml", f)]
        for here in maps:
            base = next((o for o, n in self.fmap.items() if n == here), None) or self._base_of(here)
            fp = self.fplan(base)
            if fp is None:
                continue
            try:
                root = yaml.compose(fp.text)
            except yaml.YAMLError as e:
                self.problem(f"{base}: not YAML ({str(e).splitlines()[0]})")
                continue
            if not isinstance(root, yaml.MappingNode):
                continue
            top = {str(k.value): (k, v) for k, v in root.value}
            pk = top.get("pair")
            if not pk:
                continue
            pair = str(pk[1].value)
            m = re.fullmatch(r"(.+)\+([^+]+)", pair)
            if not m:
                self.problem(f"{base}: pair {pair!r} is not <sensor>+<main>")
                continue
            sensor, main = m.group(1), m.group(2)
            if main in self.B:
                self.scalar_edit(fp, pk[1], f"{sensor}+{self.B[main]}", "Y-pair", f"pair {pair} -> {sensor}+{self.B[main]}")
            if "complete" in top and str(top["complete"][1].value) in self.B:
                c = str(top["complete"][1].value)
                self.scalar_edit(fp, top["complete"][1], self.B[c], "Y-pair", f"complete {c} -> {self.B[c]}")
            old_prefix = {}
            for sect in ("boards", "roles", "through", "extra", "absent"):
                if sect not in top or not isinstance(top[sect][1], yaml.MappingNode):
                    continue
                for k, v in top[sect][1].value:
                    b = str(k.value)
                    if b in self.B:
                        self.scalar_edit(fp, k, self.B[b], "Y-pair", f"{sect} key {b} -> {self.B[b]}")
                        if sect == "boards" and isinstance(v, yaml.MappingNode):
                            pv = {str(a.value): c for a, c in v.value}.get("prefix")
                            newp = self.prefix.get(self.B[b])
                            if pv is not None:
                                old_prefix[b] = str(pv.value)
                                if newp is None:
                                    self.problem(f"{base}: boards.{b}.prefix: no pair_prefix for {self.B[b]} in {DEC}")
                                else:
                                    self.scalar_edit(fp, pv, newp, "Y-pair", f"prefix {pv.value} -> {newp}")
                    elif b not in self.sensors and b != "complete":
                        self.problem(f"{base}: {sect} key {b}: neither a board of the map nor a sensor board")
            for i, mt in enumerate(top["mate"][1].value if "mate" in top else []):
                if not isinstance(mt, yaml.MappingNode):
                    continue
                for k, v in mt.value:
                    if str(k.value) in ("a", "b") and isinstance(v, yaml.ScalarNode):
                        b, _, rest = str(v.value).partition(".")
                        if b in self.B:
                            self.scalar_edit(fp, v, f"{self.B[b]}.{rest}", "Y-pair",
                                             f"mate[{i}].{k.value} {v.value} -> {self.B[b]}.{rest}")
            if main in self.B and main not in old_prefix:
                old_prefix[main] = f"{main}_"      # sch.py's default prefix: <board>_
                self.problem(f"{base}: no boards.{main}.prefix: the new project would use sch.py's default "
                             f"{self.B[main]}_ (P3: silent)")
            for i, er in enumerate(top["erc"][1].value if "erc" in top else []):
                if not isinstance(er, yaml.MappingNode):
                    continue
                w = {str(k.value): v for k, v in er.value}.get("where")
                if not isinstance(w, yaml.SequenceNode):
                    continue
                for j, s in enumerate(w.value):
                    if not isinstance(s, yaml.ScalarNode):
                        continue
                    v = str(s.value)
                    nv = re.sub(r"(?<=/)([A-Z])(?=/)", lambda q: self.B.get(q.group(1), q.group(1)), v)
                    for b, op in old_prefix.items():
                        np_ = self.prefix.get(self.B[b], f"{self.B[b]}_")
                        nv = re.sub(rf"\bSymbol {re.escape(op)}", f"Symbol {np_}", nv)
                    if nv != v:
                        self.scalar_edit(fp, s, nv, "Y-pair", f"erc[{i}].where[{j}] {v!r} -> {nv!r}")
                    for b, op in old_prefix.items():
                        if re.search(rf"(?<![A-Za-z0-9_]){re.escape(op)}", nv):
                            self.problem(f"{base}: erc[{i}].where[{j}] {v!r}: the old prefix {op} at a place "
                                         f"this rule does not know")

    def _base_of(self, here):
        """A path in the tree as it is -> its BASE path (the same unless the moves are planned, not done)."""
        if not hasattr(self, "_inv"):
            self._inv = {self.moved_name(f): f for f in self.files}
        return self._inv.get(here, here)

    # ------------------------------------------------------------------ Y-fab
    def plan_fab(self):
        for o, n in self.B.items():
            base = f"{o}/decisions/fab.yaml"
            fp = self.fplan(base)
            if fp is None:
                continue
            for path, node, is_key in scalars(fp.text):
                if is_key or not path or path[0] != "notes" or len(path) != 3:
                    continue
                v = str(node.value)
                for m in re.finditer(r"\(([A-Z])\.d356\)", v):
                    if m.group(1) in self.B and m.group(1) != o:
                        self.problem(f"{base} {path_str(path)}: ({m.group(1)}.d356) names another board")
                nv = re.sub(r"\(([A-Z])\.d356\)", lambda m: f"({self.B.get(m.group(1), m.group(1))}.d356)", v)
                if nv != v:
                    self.scalar_edit(fp, node, nv, "Y-fab", f"{path_str(path)}: ({o}.d356) -> ({n}.d356)")

    # ------------------------------------------------------------------ Y-land
    def plan_land(self):
        if not self.land:
            return
        for here in self.files:
            if not here.endswith(".yaml"):
                continue
            base = self._base_of(here)
            in_dec = "/decisions/" in base
            is_fp = base.startswith("sensors_common/footprints/") or "/decisions/footprints/" in base
            if not (in_dec or is_fp):
                continue
            text = read(here)
            if not any(t in text for t in self.land):
                continue
            fp = None
            rel = base.split("/decisions/", 1)[1] if in_dec else ""
            kind = rel.split("/")[0].removesuffix(".yaml")
            for path, node, is_key in scalars(text):
                v = str(node.value)
                if v not in self.land or is_key:
                    continue
                place = tuple("[]" if isinstance(p, int) else p for p in path)
                ok = (is_fp and place == ("name",)) or (kind == "parts" and place == ("[]", "fp")) or \
                     (kind == "variants" and place in (("pads", "[]", "fp"), ("mask", "[]", "fp")))
                if not ok:
                    self.problem(f"{base} {path_str(path)}: land type {v} at a place Y-land does not know")
                    continue
                fp = fp or self.fplan(base)
                self.scalar_edit(fp, node, self.land[v], "Y-land", f"{path_str(path)} {v} -> {self.land[v]}")

    # ------------------------------------------------------------------ T-emit
    def plan_texts(self):
        seen = set()
        for i, e in enumerate(self.texts):
            w = f"{TXT} entry {i + 1}"
            if not isinstance(e, dict) or set(e) - {"file", "at", "old", "new", "note", "flag"} or \
                    not all(isinstance(e.get(k), str) for k in ("file", "at", "old", "new")):
                self.problem(f"{w}: expected {{file, at, old, new}} (+ note, flag)")
                continue
            if (e["file"], e["at"]) in seen:
                self.problem(f"{w}: {e['file']} {e['at']} is listed twice")
                continue
            seen.add((e["file"], e["at"]))
            fp = self.fplan(e["file"])
            if fp is None or fp.kind != "yaml":
                continue
            root = yaml.compose(fp.text)
            _k, node = node_at(root, path_parse(e["at"]))
            if node is None:
                # after Y-pair the old key may be renamed; try the path with the new names
                alt = [self.B.get(p, p) if isinstance(p, str) else p for p in path_parse(e["at"])]
                _k, node = node_at(root, alt)
            if not isinstance(node, yaml.ScalarNode):
                self.problem(f"{w}: {e['file']} {e['at']}: no scalar there")
                continue
            if node.value == e["new"] and node.value != e["old"]:
                self.done.append(f"T-emit {e['file']} {e['at']}: done already")
                continue
            if node.value != e["old"]:
                self.problem(f"{w}: {e['file']} {e['at']}: reads {node.value!r}, not the entry's old text")
                continue
            if e["new"] == e["old"]:
                continue
            self.scalar_edit(fp, node, e["new"], "T-emit", f"{e['at']}")
            self.flags.append((e, text_w(e["old"]), text_w(e["new"])))

    # ------------------------------------------------------------------ C-code
    def plan_code(self):
        for i, c in enumerate(self.dec.get("code") or []):
            w = f"{DEC} code entry {i + 1}"
            if not isinstance(c, dict) or not {"file", "line", "old", "new"} <= set(c):
                self.problem(f"{w}: expected {{file, line, old, new}}")
                continue
            fp = self.fplan(str(c["file"]))
            if fp is None:
                continue
            lines = fp.text.split("\n")
            ln = int(c["line"])
            if not 1 <= ln <= len(lines):
                self.problem(f"{w}: {c['file']} has no line {ln}")
                continue
            s = lines[ln - 1]
            old, new = str(c["old"]), str(c["new"])
            n = s.count(old)
            if n != 1:
                if n == 0 and new in s:
                    self.done.append(f"C-code {c['file']}:{ln}: done already")
                else:
                    self.problem(f"{w}: {c['file']}:{ln}: {old!r} found {n} times in {s.strip()[:100]!r}")
                continue
            start = sum(len(x) + 1 for x in lines[:ln - 1]) + s.index(old)
            self.line_edit(fp, start, old, new, "C-code", f"{c['file']}:{ln}")

    # ------------------------------------------------------------------ D-doc
    def doc_patterns(self):
        """The instruction patterns (rename_plan.md 6.2): each regex has a group `b` = the board letter (or `t` =
        a land type name) to replace."""
        L = "".join(self.B)
        X = f"(?P<b>[{L}])"
        S = "|".join(sorted(map(re.escape, self.sensors), key=len, reverse=True))
        tools_ = sorted({Path(f).stem for f in self.files if re.fullmatch(r"tools/[^/]+\.py", f)} |
                        {Path(f).stem for f in self.files if re.fullmatch(r"tools/[^/]+\.py", self._base_of(f))})
        kids = set()
        for o, n in self.B.items():               # the board folders' entries (before or after the moves)
            for f in self.files:
                if f.startswith((o + "/", n + "/")):
                    kids.add(f.split("/")[1])
            for d in (o, n):
                if (ROOT / d).is_dir():
                    kids |= {p.name for p in (ROOT / d).iterdir()}
        kids |= {"<", "*", "**"}
        K = "|".join(sorted(map(re.escape, kids), key=len, reverse=True))
        sheets = set()
        for f in self.files:
            if re.fullmatch(r"[^/]+/decisions/schematic/sheets/[^/]+\.yaml", self._base_of(f)):
                sheets.add(Path(f).stem)
        sheets.discard("root")
        SH = "|".join(sorted(sheets, key=len, reverse=True))
        maps = {re.fullmatch(r"schematic/rename/[A-Z]_([^/]+)\.yaml", self._base_of(f)).group(1)
                for f in self.files if re.fullmatch(r"schematic/rename/[A-Z]_([^/]+)\.yaml", self._base_of(f))}
        M = "|".join(sorted(maps, key=len, reverse=True))
        NB = r"(?<![A-Za-z0-9_.\\/\-])"            # not inside a longer name or path
        NF = r"(?<![A-Za-z0-9_.\-])"                # a file name: may follow a folder's / or \
        EB = r"(?![A-Za-z0-9_])"
        pats = [
            ("tool command", rf"\b(?:{'|'.join(tools_)})\.py\s+(?:--(?:names|pins)\s+)?{X}{EB}(?!\.[A-Za-z0-9])"),
            ("path into a board folder", rf"{NB}{X}(?=[/\\](?:{K})(?![A-Za-z0-9_]))"),
            ("board folder", rf"(?<![A-Za-z0-9_.\\/\-]){X}(?=/(?:[\s`)\]|,;:]|$))"),
            ("out / work path", rf"\b(?:out|work)[/\\]{X}{EB}"),
            ("review page folder", rf"\breview_(?:sch_)?{X}{EB}"),
            ("pair name / stem", rf"(?<![A-Za-z0-9])(?:{S})[+_]{X}{EB}"),
            ("board file name", rf"{NF}{X}(?=\.(?:kicad_\w+|d356|pretty|step)\b)"),
            ("Gerber / drill / job file", rf"{NF}{X}(?=-(?:F|B|In\d)_\w+\.\w+|-(?:Edge_Cuts|PTH|NPTH|job)\b)"),
            ("variant build", rf"{NF}{X}(?=-(?:jlcpcb|pcbway)\b)"),
            ("sheet file", rf"{NF}{X}(?=_(?:{SH})\.kicad_sch)") if SH else None,
            ("fab / schematic file", rf"{NF}{X}(?=_(?:faithful|jlcpcb|pcbway|schematic)(?:[_.]|\b))"),
            ("rename map name", rf"{NF}{X}(?=_(?:{M})\.yaml)") if M else None,
            ("land type", rf"(?P<t>\b(?:{'|'.join(map(re.escape, self.land))})\b)") if self.land else None,
        ]
        return [(n, re.compile(p)) for n, p in [q for q in pats if q]]

    def doc_hits(self, text, pats, skip_prev=True):
        """[(start, end, old, new, pattern name)] of the instruction patterns in a text (letters inside a
        prev_<commit>/ tree path stay: old trees)."""
        out = {}
        for name, rx in pats:
            for m in rx.finditer(text):
                g = "t" if "t" in rx.groupindex and m.group("t") else "b"
                s, e = m.span(g)
                old = m.group(g)
                new = self.land.get(old) if g == "t" else self.B[old]
                if skip_prev:
                    ls = text.rfind("\n", 0, s) + 1
                    pre = text[ls:s]
                    tok = re.split(r"[\s`'\"(]", pre)[-1]
                    if re.search(r"prev_[0-9a-f]+[/\\]", tok):
                        continue
                out.setdefault((s, e), (s, e, old, new, name))
                if g == "b":
                    # an alternation of board letters written as one path (A|D/inputs.yaml, review_sch_A|B|C|D/,
                    # A|B|D_ssel.yaml): every letter of it
                    a = s
                    while a >= 2 and text[a - 1] == "|" and text[a - 2] in self.B and \
                            (a < 3 or not re.match(r"[A-Za-z0-9]", text[a - 3])):
                        a -= 2
                        out.setdefault((a, a + 1), (a, a + 1, text[a], self.B[text[a]], name + " (alternation)"))
                    z = e
                    while z + 2 <= len(text) and text[z] == "|" and text[z + 1] in self.B and \
                            not re.match(r"[A-Za-z0-9]", text[z + 2:z + 3] or " "):
                        out.setdefault((z + 1, z + 2), (z + 1, z + 2, text[z + 1], self.B[text[z + 1]],
                                                        name + " (alternation)"))
                        z += 2
        return sorted(out.values())

    def plan_docs(self):
        docs = self.dec.get("docs") or {}
        excl = defaultdict(list)
        for x in docs.get("exclude") or []:
            excl[str(x["file"])].append(str(x["text"]))
        used = Counter()
        pats = self.doc_patterns()
        self.doc_pattern_count = Counter()
        for rel in docs.get("files") or []:
            fp = self.fplan(str(rel))
            if fp is None:
                continue
            starts = line_starts(fp.text)
            fenced, inside = set(), False
            for i, ln_text in enumerate(fp.text.split("\n")):
                if ln_text.lstrip().startswith("```"):
                    inside = not inside
                elif inside:
                    fenced.add(i + 1)
            per_line = defaultdict(list)
            for s, e, old, new, name in self.doc_hits(fp.text, pats):
                ln, col = line_col(starts, s)
                line = fp.text[starts[ln - 1]:(starts[ln] - 1) if ln < len(starts) else len(fp.text)]
                hit = [t for t in excl[str(rel)] if t in line]
                if hit:
                    used[(str(rel), hit[0])] += 1
                    continue
                self.line_edit(fp, s, old, new, "D-doc", f"{name}")
                self.doc_pattern_count[name] += 1
                per_line[ln].append((s, e, old, new))
            # in a fenced block (the README Layout block, command lists) the text after a longer name keeps its
            # column: the next run of 2+ spaces gives up as many spaces as the names grew (one space stays)
            for ln, hs in per_line.items():
                if ln not in fenced:
                    continue
                ls = starts[ln - 1]
                le = (starts[ln] - 1) if ln < len(starts) else len(fp.text)
                grow = 0
                hs = sorted(hs)
                for k, (s, e, old, new) in enumerate(hs):
                    grow += len(new) - len(old)
                    nxt = hs[k + 1][0] if k + 1 < len(hs) else le
                    for m in re.finditer(r" {2,}", fp.text[e:nxt]):
                        if grow <= 0:
                            break
                        take = min(grow, len(m.group(0)) - 1)
                        if take > 0:
                            a = e + m.start()
                            self.line_edit(fp, a, " " * take, "", "D-doc", "keep the column (code block)")
                            self.doc_pattern_count["keep the column (code block)"] += 1
                            grow -= take
        for rel, ts in excl.items():
            for t in ts:
                if not used[(rel, t)]:
                    self.problem(f"{DEC} docs.exclude {rel}: {t!r} matched no planned change (stale?)")

    # ------------------------------------------------------------------ build + verify
    def build(self):
        """Every FilePlan -> new text, read back; a file that fails is dropped (listed)."""
        out = {}
        for base, fp in sorted(self.plans.items()):
            if not fp.edits:
                continue
            eds = sorted(fp.edits, key=lambda x: x.start)
            bad = [(a, b) for a, b in zip(eds, eds[1:]) if b.start < a.end]
            if bad:
                self.problem(f"{base}: overlapping edits ({bad[0][0].rule} / {bad[0][1].rule}): file not planned")
                continue
            new = fp.text
            for x in reversed(eds):
                new = new[:x.start] + x.new + new[x.end:]
            starts = line_starts(fp.text)
            changes = []
            for x in eds:
                ln, col = line_col(starts, x.start)
                if "\n" in x.old or "\n" in x.new:
                    self.problem(f"{base} line {ln}: a change spans lines: file not planned")
                    changes = None
                    break
                ch = {"line": ln, "col": col, "old": x.old, "new": x.new, "rule": x.rule, "what": x.what}
                if x.scalar is not None:
                    ch["scalar"] = list(line_col(starts, x.scalar))
                    ch["value"] = x.value
                changes.append(ch)
            if changes is None:
                continue
            err = verify(fp.kind, fp.text, new, changes)
            if err:
                self.problem(f"{base}: read-back failed ({err}): file not planned")
                continue
            out[base] = {"path": fp.path, "base": base, "here": fp.here, "kind": fp.kind, "sha256": sha(fp.text),
                         "sha256_after": sha(new), "eol": "crlf" if "\r\n" in fp.text else "lf",
                         "rules": dict(Counter(x.rule for x in eds)), "changes": changes, "_new": new}
        return out


def verify(kind, old, new, changes):
    """'' when new = old with exactly the planned changes and it reads back (YAML / Python); else what fails."""
    try:
        if apply_changes(old, changes) != new:
            return "the changes do not reproduce the planned text"
    except ValueError as e:
        return str(e)
    cl = changed_lines(old, new)
    if cl is None:
        return "the line count or a line end changed"
    want = {c["line"] for c in changes}
    if cl != want and cl - want:
        return f"lines {sorted(cl - want)[:5]} changed without a planned change"
    if kind == "yaml":
        planned = {tuple(c["scalar"]): c["value"] for c in changes if "scalar" in c}
        err = yaml_readback(old, new, planned)
        if err:
            return err
        if any("scalar" not in c for c in changes):
            return "a YAML change without its scalar"
    elif kind == "py":
        try:
            ast.parse(new)
        except SyntaxError as e:
            return f"not Python: {e}"
    return ""


def text_w(s):
    """A text's width in mm at 1.27 mm (KiCad 10 stroke font; tools/sch.py's measured table), for length flags."""
    try:
        sys.path.insert(0, str(ROOT / "tools"))
        import sch                                              # noqa: E402 (pure function, nothing is drawn)
        return round(sch.kicad_text_w(s), 2)
    except Exception:
        return round(len(s) * 1.19, 2)


# =========================================================================================== residual scan
NOTE_KEYS = {"note", "source", "doubt", "answer", "measured", "evidence", "joins", "status", "chosen", "fits",
             "reason", "why", "question", "comment", "history"}
EMITTED = [  # (file regex on the path, key path regex): scalars that end up in a generated file
    (r"schematic_common/pairs/", r"(split|title|notes\[\d+\]|known\[\d+\]\.note|contacts\[\d+\]\.note|"
                                 r"(extra|absent)\.[^.]+\[\d+\]\.note)"),
    (r"/decisions/schematic/schematic\.yaml$", r"(title|root_title|company|comments\[\d+\]|sheets\[\d+\]\.(title|name)"
                                               r"|original\.name)"),
    (r"/decisions/schematic/sheets/|schematic_common/templates/", r"(texts\[\d+\]\.text|frames\[\d+\]\.title|"
                                                                  r"padmaps\[\d+\]\.(title|names.*)|"
                                                                  r"symbols\[\d+\]\.fields\..*)"),
    (r"schematic_common/symbols/", r"(description|keywords|value|units\[\d+\]\..*name)"),
    (r"/decisions/parts", r"\[\d+\]\.(description|value|mpn|manufacturer|datasheet|replacement_\w+)"),
    (r"/decisions/fab\.yaml$", r"(notes\.[^.]+\[\d+\]|finish_text\..*|marking\.text)"),
    (r"/decisions/graphics", r"\[\d+\]\.text"),
]
KEEP_FILES = [  # (path regex, class): whole files kept as written (rename_plan.md 2.3 / 2.4, O6)
    (r"(^|/)reviews/", "review report (dated record)"),
    (r"^schematic/rename/boards(_text)?\.yaml$", "the rename decisions"),
    (r"^tools/(board_rename|rename_check)\.py$", "the rename tools (name the old ids by design)"),
    (r"^schematic/rename/", "rename map / catalogue (hand-made data, O6)"),
    (r"^[^/]+/netlist/", "netlist reading (record)"),
]


class Scanner:
    """Board-letter tokens in the tracked text files, each classified by place (rename_plan.md 6.2: the residual
    scan). Kept classes are counted; hits outside them are listed."""

    def __init__(self, planner, letters):
        self.P = planner
        self.L = letters
        self.tok = re.compile(rf"(?<![A-Za-z0-9_])[{letters}](?![A-Za-z0-9_])")
        self.fps = [(re.compile(str(x["re"])), str(x["why"])) for x in planner.dec.get("not_board_ids") or []]
        self.strong = planner.doc_patterns()
        self.poss = re.compile(rf"(?<![A-Za-z0-9_])[{letters}]'s\b")
        self.kept = Counter()
        self.kept_files = Counter()
        self.listed = []
        self.doc_prose = defaultdict(Counter)

    def fp_of(self, line, col):
        for rx, why in self.fps:
            for m in rx.finditer(line):
                if m.start() <= col < m.end():
                    return why
        return None

    def strong_at(self, text, idx):
        for s, e, old, new, name in self._strong_cache:
            if s <= idx < e:
                return name
        return None

    def scan(self, path, text, base=None):
        base = base or path
        for rx, cls in KEEP_FILES:
            if re.search(rx, base) or re.search(rx, path):
                n = len(self.tok.findall(text))
                if n:
                    self.kept[cls] += n
                    self.kept_files[cls] += 1
                return
        self._strong_cache = self.P.doc_hits(text, self.strong)
        starts = line_starts(text)
        hits = [m.start() for m in self.tok.finditer(text)]
        if not hits:
            return
        ext = Path(path).suffix
        if ext in (".yaml", ".yml"):
            self._yaml(path, base, text, starts, hits)
        elif ext == ".py":
            self._py(path, text, starts, hits)
        elif ext == ".md":
            self._md(path, text, starts, hits)
        else:
            for i in hits:
                self._classify(path, text, starts, i, "other file", listed=True)

    def _line(self, text, starts, i):
        ln, col = line_col(starts, i)
        end = starts[ln] - 1 if ln < len(starts) else len(text)
        return ln, col, text[starts[ln - 1]:end].rstrip("\r")

    def _classify(self, path, text, starts, i, place, listed, note=""):
        ln, col, line = self._line(text, starts, i)
        why = self.fp_of(line, col)
        if why:
            self.kept[f"false positive: {why}"] += 1
            return
        strong = self.strong_at(text, i)
        if listed:
            self.listed.append({"file": path, "line": ln, "col": col, "place": place,
                                "strong": strong or ("possessive" if self.poss.match(text, i) else ""),
                                "text": line.strip()[:200], "note": note})
        else:
            self.kept[place + (" (in an instruction form: a path / command / file name)" if strong else "")] += 1

    def _yaml(self, path, base, text, starts, hits):
        try:
            sc = scalars(text)
        except yaml.YAMLError:
            for i in hits:
                self._classify(path, text, starts, i, "YAML (unreadable)", listed=True)
            return
        spans = sorted((n.start_mark.index, n.end_mark.index, p, k) for p, n, k in sc)
        emitted = [re.compile(kp) for fr, kp in EMITTED if re.search(fr, base)]
        j = 0
        for i in hits:
            while j < len(spans) and spans[j][1] <= i:
                j += 1
            sp = spans[j] if j < len(spans) and spans[j][0] <= i < spans[j][1] else None
            if sp is None:
                ln, col, line = self._line(text, starts, i)
                hash_ = line.find("#")
                self._classify(path, text, starts, i, "YAML comment" if 0 <= hash_ < col else "YAML syntax",
                               listed=not (0 <= hash_ < col))
                continue
            _s, _e, p, is_key = sp
            ps = path_str(p)
            if not is_key and any(rx.fullmatch(ps) for rx in emitted):
                self._classify(path, text, starts, i, "emitted text", listed=True, note=ps)
            elif any(isinstance(q, str) and q in NOTE_KEYS for q in p) or \
                    (not is_key and p and p[-1] == "description" and re.search(r"footprints/|templates/", base)):
                self._classify(path, text, starts, i, "YAML note / source / reading", listed=False)
            else:
                self._classify(path, text, starts, i, "YAML key" if is_key else "YAML value", listed=True,
                               note=ps)

    def _py(self, path, text, starts, hits):
        spans = []
        try:
            for t in tokenize.generate_tokens(io.StringIO(text).readline):
                if t.type in (tokenize.COMMENT, tokenize.STRING):
                    a = starts[t.start[0] - 1] + t.start[1]
                    b = starts[t.end[0] - 1] + t.end[1]
                    kind = "comment" if t.type == tokenize.COMMENT else \
                        ("docstring" if re.match(r"[rbuRBU]*(\"\"\"|''')", t.string) else "string")
                    spans.append((a, b, kind))
        except (tokenize.TokenError, IndentationError):
            pass
        for i in hits:
            k = next((kd for a, b, kd in spans if a <= i < b), "code")
            if k == "comment":
                self._classify(path, text, starts, i, "code comment (history)", listed=False)
            elif k == "docstring":
                # prose is history; an instruction form (a command, a path) left in a docstring is listed (C-code)
                self._classify(path, text, starts, i, "code docstring (history)",
                               listed=bool(self.strong_at(text, i)))
            elif k == "code":
                self.kept["Python name (a variable, not a board id)"] += 1
            else:
                self._classify(path, text, starts, i, f"code {k}", listed=True)

    def _md(self, path, text, starts, hits):
        heads = [(m.start(), m.group(1).strip()) for m in re.finditer(r"(?m)^#{1,6} (.*)$", text)]
        for i in hits:
            h = ""
            for a, t in heads:
                if a <= i:
                    h = t
                else:
                    break
            ln, col, line = self._line(text, starts, i)
            if self.fp_of(line, col):
                self.kept["false positive: " + self.fp_of(line, col)] += 1
                continue
            if self.strong_at(text, i):
                self._classify(path, text, starts, i, "doc instruction", listed=True, note=h)
            else:
                self.doc_prose[path][h[:80]] += 1
                self.kept["doc prose (D1b agents for live sections; dated sections keep their letters)"] += 1


def run_scan(planner, tree):
    """tree: [(path, text, base path)] -> Scanner with the results."""
    sc = Scanner(planner, "".join(planner.B))
    for path, text, base in tree:
        sc.scan(path, text, base)
    return sc


def text_files(paths):
    return [p for p in paths if Path(p).suffix in TEXT_EXT or Path(p).name == ".gitignore"]


# =========================================================================================== dry run
ESTIMATES = {"MV-board": "4 (862 tracked files)", "MV-maps": "26 +", "MV-pairs": "5", "MV-land": "2 (O3)",
             "Y-pair": "40 + 5 + 10", "Y-fab": "8", "Y-land": "2 + 5 (O3)", "T-emit": "~109", "C-code": "~40",
             "D-doc": "~450-550 lines"}


def dry_run(args):
    dec, texts = load_decisions()
    P = Planner(dec, texts)
    base_commit = head()
    P.plan_moves()
    P.plan_pairs()
    P.plan_fab()
    P.plan_land()
    P.plan_texts()
    P.plan_code()
    P.plan_docs()
    built = P.build()
    # the renamed tree as it would be: every tracked text file at its new path with the planned edits
    tree = []
    for here in text_files(P.files):
        base = P._base_of(here)
        new_path = P.moved_name(base)
        txt = built[base]["_new"] if base in built else read(here)
        tree.append((new_path, txt, base))
    sc = run_scan(P, tree)
    write_plan(P, built, sc, base_commit, dec, texts)


def write_plan(P, built, sc, base_commit, dec, texts):
    out = ROOT / OUT_DIR
    out.mkdir(parents=True, exist_ok=True)
    edits = [{k: v for k, v in f.items() if not k.startswith("_") and k != "here"}
             for f in built.values() if f["kind"] != "md"]
    docs = [{k: v for k, v in f.items() if not k.startswith("_") and k != "here"}
            for f in built.values() if f["kind"] == "md"]
    # counts per rule: moves = entries, edits = changes
    cnt = Counter()
    for mv in P.moves:
        cnt[mv["rule"]] += 1
    lines_per = Counter()
    for f in built.values():
        for c in f["changes"]:
            cnt[c["rule"]] += 1
        for r in f["rules"]:
            pass
        for ln in {(c["rule"], c["line"]) for c in f["changes"]}:
            lines_per[ln[0]] += 1
    plan = {
        "made": datetime.datetime.now().isoformat(timespec="seconds"),
        "base": base_commit,
        "decisions": {DEC: sha(read(DEC)), TXT: sha(read(TXT)) if (ROOT / TXT).is_file() else None},
        "mapping": P.B,
        "counts": {r: {"planned": cnt.get(r, 0), "lines": lines_per.get(r, 0), "estimate": ESTIMATES[r],
                       "files": (sum(m["files"] for m in P.moves if m["rule"] == r) if r.startswith("MV")
                                 else len(P.rule_files[r]))} for r in RULES},
        "problems": P.problems,
        "done_already": P.done,
        "moves": P.moves,
        "edits": edits,
        "docs": docs,
        "residual": {"kept": dict(sc.kept.most_common()), "kept_files": dict(sc.kept_files),
                     "listed": len(sc.listed)},
    }
    with open(out / "plan.yaml", "w", encoding="utf-8", newline="\n") as fh:
        yaml.safe_dump(plan, fh, sort_keys=False, allow_unicode=True, width=200)
    (out / "plan.md").write_text(plan_md(P, built, sc, plan, texts), encoding="utf-8", newline="\n")
    print(f"plan: {OUT_DIR}/plan.yaml + plan.md (BASE {base_commit[:7]})")
    for r in RULES:
        c = plan["counts"][r]
        print(f"  {r:9s} {c['planned']:5d} planned ({c['lines']} lines, {c['files']} files); plan estimate {c['estimate']}")
    print(f"  problems: {len(P.problems)}; done already: {len(P.done)}; residual hits listed: {len(sc.listed)}")
    for p in P.problems:
        print("  PROBLEM:", p)


def plan_md(P, built, sc, plan, texts):
    o = []
    w = o.append
    w("# Board rename: the dry-run plan (tools/board_rename.py)\n")
    w(f"Made {plan['made']} at BASE `{plan['base']}`. Mapping: " +
      ", ".join(f"{a} -> {b}" for a, b in P.B.items()) + ". Decisions: `" + DEC + "`, `" + TXT + "`.\n")
    w("## Counts per rule\n")
    w("| Rule | Planned | Lines | Files | Plan estimate |\n|---|---|---|---|---|")
    for r in RULES:
        c = plan["counts"][r]
        w(f"| {r} | {c['planned']} | {c['lines'] if not r.startswith('MV') else '-'} | {c['files']} | {c['estimate']} |")
    w("")
    if getattr(P, "doc_pattern_count", None):
        w("D-doc changes per pattern: " + ", ".join(f"{k} {v}" for k, v in P.doc_pattern_count.most_common()) + ".\n")
    w(f"## Problems ({len(P.problems)})\n")
    for p in P.problems or ["none"]:
        w(f"- {p}")
    w("")
    if P.done:
        w(f"## Done already ({len(P.done)})\n")
        for p in P.done:
            w(f"- {p}")
        w("")
    w("## Moves\n")
    w("| Rule | From | To | Files | Ignored files moving along |\n|---|---|---|---|---|")
    for m in P.moves:
        w(f"| {m['rule']} | `{m['from']}` | `{m['to']}` | {m['files']} | {len(m.get('ignored') or [])} |")
    w("")
    for kind, title in (("edits", "Edits (--apply-edits)"), ("docs", "Doc edits (--apply-docs)")):
        files = [f for f in built.values() if (f["kind"] == "md") == (kind == "docs")]
        w(f"## {title}: {sum(len(f['changes']) for f in files)} changes in {len(files)} files\n")
        for f in sorted(files, key=lambda f: f["base"]):
            mv = f" (now `{f['path']}` after the moves)" if f["path"] != f["base"] else ""
            w(f"### `{f['base']}`{mv}: " + ", ".join(f"{r} {n}" for r, n in f["rules"].items()) +
              f"; {f['eol']}\n")
            old_lines = P.plans[f["base"]].text.split("\n")
            new_lines = f["_new"].split("\n")
            for ln in sorted({c["line"] for c in f["changes"]}):
                whats = "; ".join(dict.fromkeys(f"{c['rule']} {c['what']}" for c in f["changes"] if c["line"] == ln))
                w(f"- l.{ln} ({whats})")
                w(f"  - `{old_lines[ln - 1].strip()[:300]}`")
                w(f"  - `{new_lines[ln - 1].strip()[:300]}`")
            w("")
    if P.flags:
        w("## T-emit length (KiCad 10 stroke font at 1.27 mm; growth in mm)\n")
        w("| File | At | Old mm | New mm | Growth | Flag |\n|---|---|---|---|---|---|")
        for e, a, b in sorted(P.flags, key=lambda q: q[2] - q[1], reverse=True):
            w(f"| `{e['file']}` | {e['at']} | {a} | {b} | {round(b - a, 2)} | {e.get('flag', '')} |")
        w("")
    w("## Residual scan of the renamed tree (as planned)\n")
    w("Kept classes (counted, not listed):\n")
    for k, n in sc.kept.most_common():
        w(f"- {k}: {n}" + (f" ({sc.kept_files[k]} files)" if k in sc.kept_files else ""))
    w("")
    w(f"Hits outside the kept classes: {len(sc.listed)}\n")
    by = defaultdict(list)
    for h in sc.listed:
        by[h["place"]].append(h)
    for place, hs in sorted(by.items()):
        w(f"### {place} ({len(hs)})\n")
        for h in hs:
            st = f" [{h['strong']}]" if h["strong"] else ""
            nt = f" ({h['note']})" if h["note"] else ""
            w(f"- `{h['file']}:{h['line']}`{nt}{st}: `{h['text'][:200]}`")
        w("")
    if sc.doc_prose:
        w("### Doc prose per doc and section (kept here; D1b agents rewrite the live sections)\n")
        for path, c in sorted(sc.doc_prose.items()):
            w(f"- `{path}` {sum(c.values())}: " + "; ".join(f"{h or '(top)'} {n}" for h, n in c.most_common(12)) +
              ("; ..." if len(c) > 12 else ""))
        w("")
    return "\n".join(o) + "\n"


# =========================================================================================== candidates
def text_candidates(args):
    dec, texts = load_decisions()
    P = Planner(dec, texts)
    L = "".join(P.B)
    tok = re.compile(rf"(?<![A-Za-z0-9_])[{L}](?![A-Za-z0-9_])")
    fps = [(re.compile(str(x["re"])), str(x["why"])) for x in dec.get("not_board_ids") or []]
    listed = {(e.get("file"), e.get("at")) for e in texts if isinstance(e, dict)}
    n = 0
    for here in P.files:
        base = P._base_of(here)
        if not base.endswith(".yaml"):
            continue
        emitted = [re.compile(kp) for fr, kp in EMITTED if re.search(fr, base)]
        if not emitted:
            continue
        text = read(here)
        for path, node, is_key in scalars(text):
            ps = path_str(path)
            if is_key or not any(rx.fullmatch(ps) for rx in emitted):
                continue
            v = str(node.value)
            real = [m for m in tok.finditer(v) if not any(a.start() <= m.start() < a.end() for rx, _ in fps
                                                          for a in rx.finditer(v))]
            fpo = [m for m in tok.finditer(v) if m not in real]
            if not real and not (args.all and fpo):
                continue
            n += 1
            mark = "LISTED" if (base, ps) in listed else "new"
            print(f"- {{file: {base}, at: {json.dumps(ps)}, old: {json.dumps(v, ensure_ascii=False)}}}  # {mark}; "
                  f"{len(real)} hit(s){' + false positives' if fpo else ''}")
    print(f"# {n} candidates")


# =========================================================================================== lint preview
def kesc(s):
    """A string as KiCad writes it inside quotes."""
    return s.replace("\\", "\\\\").replace('"', '\\"')


def lint_preview(args):
    """Report only: the published schematics (the board folders, the pair folders: tools/paths.py; the old A-D letters
    have no place there any more) copied to a temporary folder, the planned
    emitted texts and (pairs) the new ref prefixes / names written into the copy, then tools/schcheck.py's Drawing
    lint on the copy before / after: new findings = places that may need re-spacing or rewording. The pair overview's
    Differences frame is also laid out again from the renamed role map (tools/sch.py's wrap rules) and every line is
    measured against its column. An approximation: sch.py's real rebuild (rn1) decides."""
    import shutil
    import tempfile
    sys.path.insert(0, str(ROOT / "tools"))
    import sch as S                                                          # noqa: E402
    import schcheck as SC                                                    # noqa: E402
    dec, texts = load_decisions()
    P = Planner(dec, texts)
    P.plan_moves()
    P.plan_pairs()
    P.plan_texts()
    built = P.build()
    fps = [re.compile(str(x["re"])) for x in dec.get("not_board_ids") or []]
    tok = re.compile(rf"(?<![A-Za-z0-9_])[{''.join(P.B)}](?![A-Za-z0-9_])")
    tsubs = [(e["old"], e["new"]) for e in texts if isinstance(e, dict) and e.get("old") != e.get("new")]
    out = []
    w = out.append
    import paths                                                             # noqa: E402
    projects = [(b, paths.board_out(b) / f"{b}.kicad_sch", None) for b in list(P.B) + P.sensors]
    pair_maps = {}
    for f in P.files:
        b0 = P._base_of(f)
        m = re.fullmatch(r"schematic_common/pairs/(.+)\.yaml", b0)
        if m:
            spec_old = yaml.safe_load(read(f))
            spec_new = yaml.safe_load(built[b0]["_new"]) if b0 in built else spec_old
            pair_maps[m.group(1)] = (spec_old, spec_new)
            stem = m.group(1).replace("+", "_")
            projects.append((stem, paths.pair_out(stem) / f"{stem}.kicad_sch", m.group(1)))

    def tokens_new(s, mp):
        spans = [(q.start(), q.end()) for rx in fps for q in rx.finditer(s)]
        return tok.sub(lambda q: q.group(0) if any(a <= q.start() < b for a, b in spans) else mp.get(q.group(0),
                                                                                                    q.group(0)), s)

    w("# Lint preview of the rename (tools/board_rename.py --lint-preview)\n")
    w("Published schematics at BASE, copied; the planned texts / pair prefixes / names written into the copy; "
      "tools/schcheck.py's Drawing lint before and after. New findings = places to re-space or reword after rn1.\n")
    total_new = 0
    changed_lines_total = {}
    with tempfile.TemporaryDirectory() as td:
        for name, root, pair in projects:
            if not root.is_file():
                w(f"## {name}: {rel_(root)} not found (not built?)\n")
                continue
            a_dir, b_dir = Path(td) / name / "before", Path(td) / name / "after"
            a_dir.mkdir(parents=True)
            b_dir.mkdir(parents=True)
            mp = {}
            if pair:
                spec_old, spec_new = pair_maps[pair]
                main = pair.split("+")[1]
                old_pre = str(((spec_old.get("boards") or {}).get(main) or {}).get("prefix") or f"{main}_")
                new_pre = P.prefix.get(P.B.get(main, main), f"{P.B.get(main, main)}_")
                mp = dict(P.B)
            for f in root.parent.glob("*.kicad_sch"):
                t = f.read_text(encoding="utf-8")
                shutil.copy(f, a_dir / f.name)
                for o, n in tsubs:
                    t = t.replace(f'"{kesc(o)}"', f'"{kesc(n)}"').replace(f'(title "{kesc(o)}', f'(title "{kesc(n)}')
                if pair:
                    t = re.sub(rf'"{re.escape(old_pre)}(?![^"]*\.kicad_sch")', f'"{new_pre}', t)
                    if f.name == root.name:
                        def fix(q):
                            s = q.group(2)
                            s = re.sub(rf"(?<![A-Za-z0-9_]){re.escape(old_pre)}", new_pre, s)
                            s = s.replace(f"schematic_common/pairs/{pair}.yaml",
                                          f"schematic_common/pairs/{pair.split('+')[0]}+{P.B.get(main, main)}.yaml")
                            return q.group(1) + tokens_new(s, mp) + q.group(3)
                        t = re.sub(r'(\((?:text|property "Sheetname") ")((?:[^"\\]|\\.)*)(")', fix, t)
                (b_dir / f.name).write_text(t, encoding="utf-8")
                nchg = sum(1 for x, y in zip(f.read_text(encoding="utf-8").split("\n"), t.split("\n")) if x != y)
                changed_lines_total[name] = changed_lines_total.get(name, 0) + nchg
            res = {}
            for tag, d in (("before", a_dir), ("after", b_dir)):
                try:
                    F, st = SC.lint(SC.load_hierarchy(d / root.name))
                except Exception as e:                                       # a copy that does not load
                    res[tag] = None
                    w(f"## {name}: lint of the {tag} copy failed: {e}\n")
                    continue
                res[tag] = F
            if res.get("before") is None or res.get("after") is None:
                continue

            def key(x, conv):
                return (x["file"], x["kind"], conv(x["what"]))
            conv_old = (lambda s: re.sub(rf"(?<![A-Za-z0-9_]){re.escape(old_pre)}", new_pre, s)) if pair else (lambda s: s)
            before = Counter(key(x, conv_old) for x in res["before"])
            after = Counter(key(x, lambda s: s) for x in res["after"])
            new = after - before
            gone = before - after
            total_new += sum(new.values())
            w(f"## {name}: {changed_lines_total.get(name, 0)} file lines changed in the copy; lint "
              f"{len(res['before'])} -> {len(res['after'])} findings; new {sum(new.values())}, gone "
              f"{sum(gone.values())}\n")
            for (f, k, what), n in sorted(new.items()):
                xs = [x for x in res["after"] if (x["file"], x["kind"], x["what"]) == (f, k, what)]
                at = ", ".join(f"({x['x']}, {x['y']})" for x in xs[:3])
                w(f"- NEW `{f}` {k} at {at}: {what[:220]}")
            for (f, k, what), n in sorted(gone.items()):
                w(f"- gone `{f}` {k}: {what[:160]}")
            if pair:
                # the pair root's texts against the right edge of the frame they start in (sch.py does not wrap them)
                t = (b_dir / root.name).read_text(encoding="utf-8")
                rects = [tuple(map(float, q.groups())) for q in re.finditer(
                    r"\(rectangle\s+\(start ([-\d.]+) ([-\d.]+)\)\s+\(end ([-\d.]+) ([-\d.]+)\)", t)]
                tops = sorted(rects, key=lambda r: (r[2] - r[0]) * (r[3] - r[1]))
                n_over = 0
                for q in re.finditer(r'\(text "((?:[^"\\]|\\.)*)"[\s\S]*?\(at ([-\d.]+) ([-\d.]+) [-\d.]+\)[\s\S]*?'
                                     r'\(size ([\d.]+) [\d.]+\)', t):
                    s, x, y, h = q.group(1).replace('\\"', '"'), float(q.group(2)), float(q.group(3)), float(q.group(4))
                    box = next((r for r in tops if r[0] <= x <= r[2] and r[1] <= y <= r[3]), None)
                    if box is None:
                        continue
                    wd = S.kicad_text_w(s, h)
                    if x + wd > box[2] - 0.5:
                        n_over += 1
                        w(f"- PAIR ROOT text past its frame's right edge by {round(x + wd - box[2], 1)} mm: `{s[:120]}`")
                total_new += n_over
            w("")
        # the pair overview's Differences frame, laid out again (sch.py pair_root's rules)
        w("## Pair overview: Differences frame laid out with the new names\n")
        w("| Pair | Rows before -> after | Columns | Lines wider than their column (mm over) |\n|---|---|---|---|")
        for pair, (spec_old, spec_new) in sorted(pair_maps.items()):
            sensor, main = pair.split("+")
            r = []
            for spec, mainb in ((spec_old, main), (spec_new, P.B.get(main, main))):
                pre = {sensor: str(((spec.get("boards") or {}).get(sensor) or {}).get("prefix") or "S_"),
                       mainb: str(((spec.get("boards") or {}).get(mainb) or {}).get("prefix") or f"{mainb}_")}
                comp = str(spec.get("complete") or "?")
                dl = [str(k.get("note") or "") for k in spec.get("known") or [] if k.get("note")]
                for b in (sensor, mainb):
                    for refs, note in S.pair_ref_groups((spec.get("extra") or {}).get(b)):
                        dl += S.pair_wrap(f"Not on {comp}:", [pre[b] + x for x in refs])
                        if note:
                            dl[-1] += f": {note}" if len(dl[-1]) + len(note) < 98 else ""
                            if not dl[-1].endswith(note):
                                dl.append(f"    {note}")
                for refs, note in S.pair_ref_groups((spec.get("absent") or {}).get(comp)):
                    dl += S.pair_wrap(f"{comp} parts not in the pair:", refs)
                    if note:
                        dl[-1] += f": {note}" if len(dl[-1]) + len(note) < 98 else ""
                        if not dl[-1].endswith(note):
                            dl.append(f"    {note}")
                rows = len(dl) if len(dl) <= 14 else (len(dl) + 1) // 2
                while rows < len(dl) and dl[rows].startswith("    "):
                    rows += 1
                cols = 1 if rows >= len(dl) else 2
                colw = (5300 if cols == 2 else 10600) * 0.0254 - 1.0           # mm, 1 mm air before the next column
                over = [(s, round(S.kicad_text_w(s) - colw, 1)) for s in dl if S.kicad_text_w(s) > colw]
                r.append((rows, cols, over, len(dl)))
            (r0, c0, o0, n0), (r1, c1, o1, n1) = r
            w(f"| {pair} | {r0} -> {r1} ({n0} -> {n1} lines){' **past 16 rows**' if r1 > 16 else ''} | {c0} -> {c1} | "
              + ("; ".join(f"`{s[:70]}...` +{d}" for s, d in o1) if o1 else "none") + " |")
            total_new += len(o1)
        w("")
    w(f"Total: {total_new} new lint findings / over-wide lines.")
    text = "\n".join(out) + "\n"
    if args.out:
        Path(args.out).write_text(text, encoding="utf-8")
    print(text)
    return 0


def rel_(p):
    try:
        return Path(p).resolve().relative_to(ROOT).as_posix()
    except ValueError:
        return str(p)


# =========================================================================================== apply
def load_plan(path):
    p = Path(path)
    if not p.is_absolute():
        p = ROOT / p
    if not p.is_file():
        die(f"no plan {path}")
    return yaml.safe_load(p.read_text(encoding="utf-8"))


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
    moved = {}
    for m in plan["moves"]:
        if m["kind"] == "folder":
            for f in a:
                if f.startswith(m["from"] + "/"):
                    moved[f] = m["to"] + f[len(m["from"]):]
        else:
            moved[m["from"]] = m["to"]
    allowed_changed = set()
    if mode == "apply-docs":
        allowed_changed = {e["path"] for e in plan["edits"]}
    bad = []
    for f, blob in a.items():
        tgt = moved.get(f, f)
        if tgt not in b:
            bad.append(f"{f} -> {tgt}: missing in HEAD")
        elif b[tgt] != blob and tgt not in allowed_changed:
            bad.append(f"{tgt}: changed since BASE outside the plan")
        if f in moved and f in b:
            bad.append(f"{f}: still at its old place (moves not committed?)")
    if bad:
        die(f"--{mode}: HEAD is not BASE + the plan's earlier steps ({len(bad)}): " + "; ".join(bad[:5]))


def apply_files(entries, mode):
    # all checks first, then the writes
    news = []
    for e in entries:
        p = e["path"]
        if not (ROOT / p).is_file():
            die(f"--{mode}: {p} not found (moves done and committed?)")
        t = read(p)
        if sha(t) != e["sha256"]:
            die(f"--{mode}: {p} differs from the plan (sha256): made from another state; make a new dry run")
        try:
            new = apply_changes(t, e["changes"])
        except ValueError as x:
            die(f"--{mode}: {p}: {x}")
        if sha(new) != e["sha256_after"]:
            die(f"--{mode}: {p}: the plan's changes do not give the planned text (sha256)")
        err = verify(e["kind"], t, new, e["changes"])
        if err:
            die(f"--{mode}: {p}: read-back failed: {err}")
        news.append((e, t, new))
    for e, t, new in news:
        write_atomic(e["path"], new)
    bad = 0
    for e, t, new in news:
        back = read(e["path"])
        ok = sha(back) == e["sha256_after"] and not verify(e["kind"], t, back, e["changes"])
        bad += not ok
        print(f"  {'ok ' if ok else 'BAD'} {e['path']}: {len(e['changes'])} changes ({', '.join(f'{r} {n}' for r, n in e['rules'].items())})")
    print(f"--{mode}: {len(news)} files written, {sum(len(e['changes']) for e, _, _ in news)} changes, "
          f"{bad} failed the read-back")
    return 1 if bad else 0


def apply_moves(plan):
    check_tree(plan, "apply-moves")
    for m in plan["moves"]:
        if not (ROOT / m["from"]).exists():
            die(f"--apply-moves: {m['from']} not found")
        if (ROOT / m["to"]).exists():
            die(f"--apply-moves: {m['to']} exists already")
    done = []
    for m in plan["moves"]:
        r = subprocess.run(["git", "mv", m["from"], m["to"]], cwd=ROOT, capture_output=True, encoding="utf-8")
        if r.returncode:
            print(f"--apply-moves: git mv {m['from']} {m['to']} FAILED: {r.stderr.strip()} (open handles? close "
                  f"KiCad / Explorer / shells inside the folder); done so far: {len(done)}", file=sys.stderr)
            return 2
        done.append(m)
        print(f"  git mv {m['from']} {m['to']}")
    bad = 0
    files = set(tracked())
    for m in plan["moves"]:
        if m["kind"] == "folder":
            n = sum(1 for f in files if f.startswith(m["to"] + "/"))
            lost = [f for f in m.get("ignored") or [] if not (ROOT / (m["to"] + f[len(m["from"]):])).is_file()]
            ok = n == m["files"] and not lost and not (ROOT / m["from"]).exists()
            print(f"  {'ok ' if ok else 'BAD'} {m['to']}/: {n} tracked files (plan {m['files']}), ignored files "
                  f"moved {len(m.get('ignored') or []) - len(lost)} / {len(m.get('ignored') or [])}")
        else:
            ok = m["to"] in files and m["from"] not in files
        bad += not ok
    print(f"--apply-moves: {len(done)} moves; {bad} failed the check. Next: commit 1 (moves only), then "
          f"--apply-edits")
    return 1 if bad else 0


# =========================================================================================== main
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--dry-run", action="store_true", help="plan only (default)")
    g.add_argument("--apply-moves", metavar="PLAN")
    g.add_argument("--apply-edits", metavar="PLAN")
    g.add_argument("--apply-docs", metavar="PLAN")
    g.add_argument("--text-candidates", action="store_true")
    g.add_argument("--scan", action="store_true")
    g.add_argument("--lint-preview", action="store_true")
    ap.add_argument("--all", action="store_true", help="--text-candidates: also scalars with false positives only")
    ap.add_argument("--out", help="--scan: write the listed hits as YAML to this file; --lint-preview: the report")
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
    if a.text_candidates:
        return text_candidates(a)
    if a.scan:
        return scan_tree(a)
    if a.lint_preview:
        return lint_preview(a)
    dry_run(a)


def scan_tree(a):
    """The residual scan of the working tree as it is (V3 after the rename)."""
    dec, texts = load_decisions()
    P = Planner(dec, texts)
    tree = [(p, read(p), p) for p in text_files(P.files)]
    sc = run_scan(P, tree)
    print("kept:")
    for k, n in sc.kept.most_common():
        print(f"  {k}: {n}")
    print(f"listed: {len(sc.listed)}")
    for h in sc.listed:
        print(f"  {h['file']}:{h['line']} [{h['place']}{', ' + h['strong'] if h['strong'] else ''}] {h['text'][:160]}")
    if a.out:
        Path(a.out).write_text(yaml.safe_dump({"kept": dict(sc.kept), "listed": sc.listed}, sort_keys=False,
                                              allow_unicode=True, width=200), encoding="utf-8")
    return 0


if __name__ == "__main__":
    main()
