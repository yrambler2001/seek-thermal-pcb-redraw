"""camera_rename.py -- the camera-board rename of 2026-12-12 ("Full rename": Mosaic -> Mosaic_PCB604_REV_B, Compact ->
Compact_PN_297_REV_2, Compact_Pro -> Compact_Pro_PN_714_REV_D, Nano -> Nano_PCB5070_REV_8). One-off tool: it executes
schematic/rename/camera.yaml, it decides nothing. Report: schematic/reviews/rename3_tooling_cr1.md; precedent:
tools/sensor_rename.py (plan / apply / read-back) and tools/board_rename.py (context rules for ambiguous names).

  camera_rename.py [--dry-run]            plan only: work/rename3/plan.yaml + plan.md (every move, every edit with its
                                          rule, the read-back of each edited file, the residual scan of the tree as
                                          planned); nothing else is written
  camera_rename.py --apply-moves PLAN     git mv exactly the plan's moves (commit 1 is the orchestrator's)
  camera_rename.py --apply-edits PLAN     the plan's edits of every live file that is not a .md doc (commit 2)
  camera_rename.py --apply-docs PLAN      the plan's .md doc edits + the mapping notes (commit 3)
  camera_rename.py --scan [--out FILE]    the residual scan of the working tree as it is (V3 after the rename)
  camera_rename.py --text-candidates [--out FILE]
                                          every short-name token of the live files with its class: renamed (data rule,
                                          instruction pattern, title, override) or kept (product / firmware / model /
                                          sensor / prefix / record / prose), for a reviewer to check the split; also
                                          the emitted texts that change with their stroke-font growth
  camera_rename.py --old-outputs [--sh | --move]
                                          the generated files / folders under output/ that carry an old name (R5):
                                          explicit list (--sh: as `mv` lines; --move: moved into
                                          work/rename3/old_output/<same path>, listed in work/rename3/old_outputs.txt;
                                          nothing deleted). fab/<set>/ is left out: fab.py replaces it whole
  camera_rename.py --overview-check [--keep]
                                          BEFORE the moves: the five pair projects drawn again with --work (old names)
                                          and their root sheets compared with output/'s (the proof that tools/sch.py's
                                          known-note wrap leaves the old names' overview unchanged; cr0_baseline.sh)
  camera_rename.py --prl-copies [--apply] the user's .kicad_prl of the old projects (from work/rename3/old_output/) ->
                                          the new project names (board, variants, pairs); the rebuilt one kept as
                                          <name>.kicad_prl.generated

The names are ALSO product / firmware names ("Seek Compact", "Compact Pro", "Nano 200", "Compact 1.3.0.8"), "Nano" is
inside the sensor board S304_Nano_27FPS and Compact is a prefix of Compact_Pro, so a token is renamed by its PLACE:
  data    YAML scalars (keys and values, emitted texts included), Python code and non-docstring strings, other text
          files, a doc's first-line title: every token not inside a keep span -> the new name ("name" rule; the
          spaced pair-folder form "S206 32FPS + Mosaic" -> "... + Mosaic PCB604 REV B")
  prose   .md docs below the title, YAML comments, non-emitted YAML note scalars, Python comments and docstrings: only
          the instruction patterns of camera.yaml (commands, paths, file / pair / land names) -> new ("doc" rule);
          the rest is the nickname (R2), kept and counted
  kept    keep spans (camera.yaml: product / firmware / model names, S304_Nano_27FPS, the pair ref prefixes, records)
A token = an old name not inside a longer word ('_' allowed on both sides), never inside its new name (old + "_..."),
Compact never inside Compact_Pro. camera.yaml `texts` overrides single YAML scalars, `code` adds line edits.
Moves: the four board folders (git mv; git-ignored files inside move along) and every other tracked path with a token
(rename maps, pair maps, land types); review reports outside the board folders keep their names.
Read-back of every edited file (dry run and apply): only the planned lines change (+ the note lines in docs), line
ends kept; YAML: the same structure, every scalar (keys too) equals the rule for its place applied to its old value
(data rule / prose rule / override: an independent check of the raw-text edit); Python: it parses and its code tokens
(not strings / comments) are unchanged. A file that fails is not planned (a problem). The apply modes refuse a dirty
tree, a plan from another BASE, a file whose sha256 differs from the plan, a changed camera.yaml; after writing they
read every file back.
"""
from __future__ import annotations

import argparse
import ast
import datetime
import io
import re
import sys
import tokenize
from collections import Counter, defaultdict
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import board_rename as BR  # noqa: E402  (git / file / YAML helpers of the A-D rename tool)
import sensor_rename as SR  # noqa: E402  (plan entry / insert / read-back helpers of the sensor rename tool)

ROOT = BR.ROOT
DEC = "schematic/rename/camera.yaml"
OUT_DIR = "work/rename3"
TEXT_EXT = {".yaml", ".yml", ".md", ".py", ".html", ".json", ".txt", ".sh", ".js", ".css"}
RULES = ["MV-board", "MV-file", "name", "title", "doc", "text", "C-code", "keep-column", "note"]
NAME_RE = r"[A-Za-z][A-Za-z0-9_]*"
SPACE = r"(?:[ \t]+|[ \t]*\r?\n[ \t#>]*)"      # a space in a keep span: also a line break (wrapped docs / comments)


def die(msg):
    print(f"camera_rename: {msg}", file=sys.stderr)
    sys.exit(2)


def spaces_tolerant(rx):
    """A keep-span regex whose literal spaces (outside [...] classes) also match a line break with the comment /
    quote markers of wrapped docs and YAML comments."""
    out, i, cls = [], 0, False
    while i < len(rx):
        c = rx[i]
        if c == "\\" and i + 1 < len(rx):
            out.append(rx[i:i + 2])
            i += 2
            continue
        if c == "[" and not cls:
            cls = True
        elif c == "]" and cls:
            cls = False
        out.append(SPACE if c == " " and not cls else c)
        i += 1
    return "".join(out)


def spaced(s):
    return str(s).replace("_", " ")


def load_decisions():
    if not (ROOT / DEC).is_file():
        die(f"no {DEC}")
    dec = yaml.safe_load(BR.read(DEC)) or {}
    for k in ("mapping", "sensors", "land_types", "keep_files", "keep_spans", "instruction_patterns", "mapping_note"):
        if k not in dec:
            die(f"{DEC}: key {k} missing")
    M = {str(k): str(v) for k, v in dec["mapping"].items()}
    for o, n in M.items():
        if not re.fullmatch(NAME_RE, o) or not re.fullmatch(NAME_RE, n):
            die(f"{DEC}: mapping {o}: {n}: letters / digits / '_' only")
        if not n.startswith(o + "_"):
            die(f"{DEC}: {n} does not start with {o}_ (the token guard assumes it)")
    news = list(M.values())
    if len(set(news)) != len(news) or set(news) & set(M):
        die(f"{DEC}: new names must be unique and differ from the old ones")
    for k, v in (dec.get("land_types") or {}).items():
        m = re.fullmatch(r"(.+)_([A-Za-z0-9_]+)", str(k))
        if not any(str(k).endswith("_" + o) and str(v) == str(k)[:-len(o)] + M[o] for o in M):
            die(f"{DEC}: land_types {k}: {v}: want <name>_<old> -> <name>_<new>")
    return dec


# =========================================================================================== the rule
class Rules:
    """Tokens, keep spans, instruction patterns and the place rule of camera.yaml (also used by rename_check.py)."""

    def __init__(self, dec=None, identity=False, files=None):
        dec = dec if dec is not None else load_decisions()
        self.dec = dec
        self.M0 = {str(k): str(v) for k, v in dec["mapping"].items()}
        self.M = {k: k for k in self.M0} if identity else dict(self.M0)
        self.identity = identity
        self.sensors = [str(s) for s in dec.get("sensors") or []]
        self.lands = {str(k): (str(k) if identity else str(v)) for k, v in (dec.get("land_types") or {}).items()}
        self.tok = re.compile(r"(?<![A-Za-z0-9])" + self.alternation(self.M0, guard=True) + r"(?![A-Za-z0-9])")
        self.tok_new = re.compile(r"(?<![A-Za-z0-9])" + self.alternation(list(self.M0.values()), guard=False)
                                  + r"(?![A-Za-z0-9])")
        self.keep_files = [(re.compile(str(x["re"])), str(x["why"])) for x in dec.get("keep_files") or []]
        prod_old = "Mosaic|Compact|Nano"
        prod_new = "|".join(re.escape(self.M0[p]) for p in ("Mosaic", "Compact", "Nano") if p in self.M0)
        old_alt = self.alternation(self.M0, guard=False, capture=False)
        new_alt = self.alternation(list(self.M0.values()), guard=False, capture=False)
        lit = re.compile(r"(?<![A-Za-z0-9\\])(" + "|".join(sorted(map(re.escape, self.M0), key=len, reverse=True))
                         + r")(?![A-Za-z0-9])")
        self.keep = []      # (name, class, regex with the OLD names, regex with the NEW names or None, why)
        for x in dec.get("keep_spans") or []:
            r = spaces_tolerant(str(x["re"]))
            ro = r.replace("{OLD}", old_alt).replace("{PROD}", prod_old)
            # the same span with the NEW names (a kept product / firmware / record name renamed after all)
            rn = lit.sub(lambda m: re.escape(self.M0[m.group(1)]), r).replace("{OLD}", new_alt) \
                .replace("{PROD}", prod_new)
            self.keep.append((str(x["name"]), str(x.get("class") or "kept"), re.compile(ro),
                              None if x.get("new_ok") else re.compile(rn), str(x["why"])))
        self.files = files if files is not None else BR.tracked()
        self.pats = self._patterns(dec)

    # ------------------------------------------------------------------ builders
    def alternation(self, names, guard=True, capture=True):
        """Longest first; a name that is the prefix of another never matches inside the longer one; with guard, an
        old name never matches at the start of its own new name (old + '_...')."""
        names = list(names)
        parts = []
        for o in sorted(names, key=len, reverse=True):
            tails = [p[len(o):] for p in names if p != o and p.startswith(o)]
            if guard and o in self.M0:
                tails.append(self.M0[o][len(o):])
            g = re.escape(o) + (f"(?!{'|'.join(map(re.escape, sorted(set(tails), key=len, reverse=True)))})"
                                if tails else "")
            parts.append(g)
        return ("(" if capture else "(?:") + "|".join(parts) + ")"

    def _patterns(self, dec):
        files = self.files
        tools_ = sorted({Path(f).stem for f in files if re.fullmatch(r"tools/[^/]+\.py", f)})
        kids = set()
        for o, n in self.M0.items():
            for f in files:
                if f.startswith((o + "/", n + "/")):
                    kids.add(f.split("/")[1])
        kids |= {"<", r"\*", r"\*\*"}
        K = "|".join(sorted(kids, key=len, reverse=True))
        maps = set()
        for f in files:
            m = re.fullmatch(r"schematic/rename/([A-Za-z0-9_]+)\.yaml", f)
            if m:
                for o in sorted(list(self.M0) + list(self.M0.values()) + self.sensors, key=len, reverse=True):
                    if m.group(1).startswith(o + "_"):
                        maps.add(m.group(1)[len(o) + 1:])
                        break
        sheets = {Path(f).stem for f in files if re.fullmatch(r"[^/]+/decisions/schematic/sheets/[^/]+\.yaml", f)}
        sheets.discard("root")
        Xbody = self.alternation(self.M0, guard=True, capture=False)[3:]
        XS = self.alternation(self.M0, guard=True, capture=False)
        S = "|".join(sorted(map(re.escape, self.sensors), key=len, reverse=True))
        SX = "|".join(sorted((re.escape(spaced(s)) for s in self.sensors), key=len, reverse=True))
        out = []
        for p in dec.get("instruction_patterns") or []:
            r = str(p["re"])
            k = 0
            while "{X}" in r:                   # each {X} its own group: b, b1, b2 ... (one name per group)
                r = r.replace("{X}", f"(?P<b{k or ''}>" + Xbody, 1)
                k += 1
            for k, v in (("{XS}", XS), ("{SX}", SX), ("{S}", S), ("{TOOLS}", "|".join(tools_)),
                         ("{KIDS}", K), ("{MAPS}", "|".join(sorted(maps, key=len, reverse=True)) or "(?!)"),
                         ("{SHEETS}", "|".join(sorted(sheets, key=len, reverse=True)) or "(?!)")):
                r = r.replace(k, v)
            out.append((str(p["name"]), re.compile(r), str(p.get("form") or "")))
        return out

    # ------------------------------------------------------------------ queries
    def keep_file(self, path):
        for rx, why in self.keep_files:
            if rx.search(path):
                return why
        return None

    def keep_spans(self, text, new=False):
        """[(start, end, name, class)] sorted."""
        out = []
        for name, cls, rx_old, rx_new, why in self.keep:
            rx = rx_new if new else rx_old
            if rx is None:
                continue
            for m in rx.finditer(text):
                if m.end() > m.start():
                    out.append((m.start(), m.end(), name, cls))
        return sorted(out)

    @staticmethod
    def inside(spans, i):
        for a, b, name, cls in spans:
            if a <= i < b:
                return name, cls
            if a > i:
                break
        return None

    def new_of(self, old, form=""):
        n = self.M[old]
        return spaced(n) if form == "spaced" else n

    def tokens(self, text, lo=0, hi=None):
        hi = len(text) if hi is None else hi
        return [(m.start(), m.end(), m.group(0)) for m in self.tok.finditer(text, lo, hi)]

    def pattern_hits(self, text, spans):
        """{token start: (end, old, new, pattern name, form)} of the instruction patterns (first pattern wins)."""
        out = {}
        if not self.tok.search(text):
            return out
        for name, rx, form in self.pats:
            gs = [g for g in rx.groupindex if re.fullmatch(r"b\d*", g)]
            for m in rx.finditer(text):
                if gs:
                    toks = [(m.start(g), m.end(g), m.group(g)) for g in gs if m.group(g) is not None]
                else:
                    toks = self.tokens(text, m.start(), m.end())
                for a, b, o in toks:
                    if a in out or self.inside(spans, a):
                        continue
                    out[a] = (b, o, self.new_of(o, form), name, form)
        return out

    def hits(self, text, places, default="prose: doc"):
        """Every token of a text classified by its place. places: [(lo, hi, place)], the smallest range holding a
        token wins; place 'data...' | 'title' (data rule) | 'prose...' (instruction patterns) | 'skip' (an
        overridden scalar); a token outside every range has the `default` place. Returns (changes, kept):
        changes [(start, end, old, new, rule, what)], kept [(start, end, old, class, what)]."""
        toks = self.tokens(text)
        if not toks:
            return [], []
        spans = self.keep_spans(text)

        def place_of(i):
            best = None
            for lo, hi, pl in places:
                if lo <= i < hi and (best is None or hi - lo < best[1] - best[0]):
                    best = (lo, hi, pl)
            return best[2] if best else default
        pats = self.pattern_hits(text, spans)
        changes, kept = [], []
        for a, b, o in toks:
            pl = place_of(a)
            if pl == "skip":
                continue
            k = self.inside(spans, a)
            if k:
                kept.append((a, b, o, k[1], k[0]))
                continue
            if pl.startswith(("data", "title")):
                if a in pats and pats[a][4] == "spaced":
                    e, o2, n, name, form = pats[a]
                    changes.append((a, e, o, n, "name", f"{name} (spaced)"))
                elif self.M[o] != o:
                    changes.append((a, b, o, self.M[o], "title" if pl == "title" else "name", pl))
            elif a in pats:
                e, o2, n, name, form = pats[a]
                if n != o:
                    changes.append((a, e, o, n, "doc", name))
            else:
                kept.append((a, b, o, "prose", pl.split(":", 1)[-1].strip()))
        return changes, kept

    def apply(self, s, places, default):
        ch, _ = self.hits(s, places, default)
        for a, b, o, n, r, w in sorted(ch, reverse=True):
            s = s[:a] + n + s[b:]
        return s

    def sub(self, s):
        """The data rule applied to a string (keep spans respected; the spaced pair-folder form spaced)."""
        return self.apply(s, [], "data") if self.tok.search(s) else s

    def sub_prose(self, s):
        """The prose rule applied to a string (instruction patterns only)."""
        return self.apply(s, [], "prose") if self.tok.search(s) else s

    def sub_path(self, p):
        """A tracked path's target (every token, keep spans respected)."""
        return self.sub(p)


# =========================================================================================== places per file kind
def yaml_places(text, base, overrides):
    """(places, scalar info) of a YAML file: data for keys / values / emitted texts, prose for comments and note
    scalars that are not emitted, skip for overridden scalars. info: [(node, path str, is_key, place)]."""
    try:
        sc = BR.scalars(text)
    except yaml.YAMLError:
        return None, None
    emitted = [re.compile(kp) for fr, kp in BR.EMITTED if re.search(fr, base)]
    places, info = [], []
    for path, node, is_key in sc:
        ps = BR.path_str(path)
        if (base, ps) in overrides and not is_key:
            pl = "skip"
        elif not is_key and any(rx.fullmatch(ps) for rx in emitted):
            pl = "data: emitted text"
        elif any(isinstance(q, str) and q in BR.NOTE_KEYS for q in path):
            pl = "prose: YAML note"
        else:
            pl = "data: YAML key" if is_key else "data: YAML value"
        places.append((node.start_mark.index, node.end_mark.index, pl))
        info.append((node, ps, is_key, pl))
    return places, info


YAML_DEFAULT = "prose: YAML comment"
PY_DEFAULT = "data: Python"
MD_DEFAULT = "prose: doc"
TXT_DEFAULT = "data: text file"


def default_place(kind):
    return {"yaml": YAML_DEFAULT, "py": PY_DEFAULT, "md": MD_DEFAULT}.get(kind, TXT_DEFAULT)


def py_places(text):
    """data for code and strings, prose for comments and real docstrings (ast)."""
    try:
        tree = ast.parse(text)
    except SyntaxError:
        return None
    docs = set()
    for n in ast.walk(tree):
        if isinstance(n, (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)) and n.body:
            e = n.body[0]
            if isinstance(e, ast.Expr) and isinstance(getattr(e, "value", None), ast.Constant) and \
                    isinstance(e.value.value, str):
                docs.add((e.value.lineno, e.value.col_offset))
    starts = BR.line_starts(text)
    places = []                                         # outside them: PY_DEFAULT (code and strings: data)
    try:
        for t in tokenize.generate_tokens(io.StringIO(text).readline):
            a = starts[t.start[0] - 1] + t.start[1]
            b = starts[t.end[0] - 1] + t.end[1]
            if t.type == tokenize.COMMENT:
                places.append((a, b, "prose: Python comment"))
            elif t.type == tokenize.STRING and t.start in docs:
                places.append((a, b, "prose: Python docstring"))
    except (tokenize.TokenError, IndentationError):
        return None
    return places


def md_places(text):
    """A doc: the first-line title (# ...) is data ('title'), the rest prose (MD_DEFAULT)."""
    first = text.split("\n", 1)[0]
    if first.startswith("# "):
        return [(0, len(first), "title")]
    return []


def kind_of(path):
    return SR.kind_of(path)


apply_entry = SR.apply_entry            # rename_check.py V2 (a plan entry's changes + inserts on BASE's blob)


# =========================================================================================== read-back
def yaml_check(old, new, R, base, overrides):
    """'' when new has old's structure and every scalar equals its place's rule applied to its old value."""
    try:
        a, b = yaml.compose(old), yaml.compose(new)
    except yaml.YAMLError as e:
        return f"not YAML: {str(e).splitlines()[0]}"
    if a is None or b is None:
        return "" if a is b else "empty file"
    _, info = yaml_places(old, base, overrides)
    want = {}                       # scalar position in the old text -> its expected new value
    for node, ps, is_key, pl in info:
        v = str(node.value)
        if pl == "skip":
            w = overrides[(base, ps)]
        elif pl.startswith("prose"):
            w = R.sub_prose(v)
        else:
            w = R.sub(v)
        want[(node.start_mark.index, node.end_mark.index)] = w

    def rec(x, y):
        if type(x) is not type(y):
            return f"line {x.start_mark.line + 1}: node kind changed"
        if isinstance(x, yaml.ScalarNode):
            w = want.get((x.start_mark.index, x.end_mark.index), x.value)
            if y.value != w or x.tag != y.tag:
                return f"line {x.start_mark.line + 1}: {x.value[:60]!r} became {y.value[:60]!r}, want {w[:60]!r}"
            return ""
        xs = x.value if isinstance(x, yaml.SequenceNode) else [q for kv in x.value for q in kv]
        ys = y.value if isinstance(y, yaml.SequenceNode) else [q for kv in y.value for q in kv]
        if len(xs) != len(ys):
            return f"line {x.start_mark.line + 1}: {len(xs)} items became {len(ys)}"
        for p, q in zip(xs, ys):
            e = rec(p, q)
            if e:
                return e
        return ""
    return rec(a, b)


def verify(kind, old, new, entry, R, overrides):
    """'' when new = old + exactly the entry's changes / inserts and it reads back; else what fails."""
    changes, inserts = entry.get("changes") or [], entry.get("inserts") or []
    try:
        mid = BR.apply_changes(old, changes)
    except ValueError as e:
        return str(e)
    cl = BR.changed_lines(old, mid)
    if cl is None:
        return "the line count or a line end changed"
    if cl != {c["line"] for c in changes}:
        return f"changed lines {sorted(cl ^ {c['line'] for c in changes})[:5]} differ from the planned ones"
    if SR.apply_inserts(mid, inserts) != new:
        return "the changes and inserts do not give the planned text"
    if inserts and kind != "md":
        return "inserts in a file that is not a doc"
    if kind == "yaml":
        return yaml_check(old, new, R, entry["base"], overrides)
    if kind == "py":
        try:
            ast.parse(new)
        except SyntaxError as e:
            return f"not Python: {e}"
        try:
            if SR.code_tokens(old) != SR.code_tokens(new):
                return "the code changed (only strings / comments may)"
        except (tokenize.TokenError, IndentationError) as e:
            return f"tokenize: {e}"
    return ""


def overrides_of(dec):
    return {(str(t["file"]), str(t["at"])): str(t["new"]) for t in dec.get("texts") or []}


# =========================================================================================== planner
class Planner:
    def __init__(self, dec):
        self.dec = dec
        self.files = BR.tracked()
        self.fileset = set(self.files)
        self.R = Rules(dec, files=self.files)
        self.ovr = overrides_of(dec)
        self.problems, self.done = [], []
        self.moves = []
        self.fmap = {}
        self.entries = {}
        self.kept = Counter()           # class -> tokens kept
        self.kept_names = Counter()     # (class, span / place) -> tokens
        self.kept_files = Counter()
        self.kept_file_n = Counter()
        self.lands = Counter()
        self.long_lines = []
        self.rule_files = defaultdict(set)
        self.records = []               # every token: {file, line, col, token, status, class, what, text}
        self.ovr_seen = set()

    def problem(self, m):
        self.problems.append(m)

    # ------------------------------------------------------------------ moves
    def new_path(self, rel):
        return self.fmap.get(rel, rel)

    def plan_moves(self):
        for o, n in self.R.M0.items():
            inside = [f for f in self.files if f.startswith(o + "/")]
            if inside:
                if (ROOT / n).exists():
                    self.problem(f"MV-board: {n}/ exists already beside {o}/")
                    continue
                ign = BR.ignored_in(o)
                self.moves.append({"rule": "MV-board", "from": o, "to": n, "kind": "folder", "files": len(inside),
                                   "ignored": ign})
                for f in inside:
                    self.fmap[f] = n + f[len(o):]
                    rest = f[len(o) + 1:]
                    if not self.R.keep_file(f) and self.R.sub_path(rest) != rest:
                        self.problem(f"{f}: an old name inside a board folder's file name (not a review): a second "
                                     f"move would be needed (not planned)")
            elif any(f.startswith(n + "/") for f in self.files):
                self.done.append(f"MV-board {o} -> {n}: done already")
            else:
                self.problem(f"MV-board: neither {o}/ nor {n}/ holds tracked files")
        for f in self.files:
            if f in self.fmap or self.R.keep_file(f):
                continue
            t = self.R.sub_path(f)
            if t == f:
                continue
            if t in self.fileset or (ROOT / t).exists():
                self.problem(f"MV-file: {t} exists already ({f} not moved)")
                continue
            self.moves.append({"rule": "MV-file", "from": f, "to": t, "kind": "file", "files": 1})
            self.fmap[f] = t
            self.rule_files["MV-file"].add(f)
        for t, c in Counter(self.fmap.values()).items():
            if c > 1:
                self.problem(f"moves: {c} files go to {t}")

    # ------------------------------------------------------------------ edits
    def places(self, here, text, kind):
        if kind == "yaml":
            pl, _ = yaml_places(text, here, self.ovr)
            if pl is None:
                self.problem(f"{here}: not YAML: not planned")
            return pl
        if kind == "py":
            pl = py_places(text)
            if pl is None:
                self.problem(f"{here}: not Python: not planned")
            return pl
        if kind == "md":
            return md_places(text)
        return []

    def plan_edits(self):
        for here in self.files:
            if Path(here).suffix.lower() not in TEXT_EXT and Path(here).name != ".gitignore":
                continue
            why = self.R.keep_file(here)
            try:
                text = BR.read(here)
            except (UnicodeDecodeError, OSError) as e:
                self.problem(f"{here}: unreadable as UTF-8 text ({e}): not scanned")
                continue
            if why:
                n = len(self.R.tokens(text))
                if n:
                    self.kept_files[why] += n
                    self.kept_file_n[why] += 1
                continue
            kind = kind_of(here)
            places = self.places(here, text, kind)
            if places is None:
                continue
            ch, kept = self.R.hits(text, places, default_place(kind))
            starts = BR.line_starts(text)
            lines = text.split("\n")
            for a, b, o, cls, what in kept:
                self.kept[cls] += 1
                self.kept_names[(cls, what)] += 1
                ln, col = BR.line_col(starts, a)
                self.records.append({"file": here, "line": ln, "col": col, "token": o, "status": "kept",
                                     "class": cls, "what": what, "text": lines[ln - 1].strip()[:240]})
            changes = []
            for a, b, o, n, r, w in ch:
                ln, col = BR.line_col(starts, a)
                changes.append({"line": ln, "col": col, "old": text[a:b], "new": n, "rule": r, "what": w})
                self.records.append({"file": here, "line": ln, "col": col, "token": o, "status": "renamed",
                                     "class": r, "what": w, "text": lines[ln - 1].strip()[:240]})
                lw = re.search(r"[A-Za-z0-9_.]*$", text[max(0, a - 40):a]).group(0) + text[a:b]
                if re.search(r"ARRAY\d", lw):
                    self.lands[lw] += 1
                    if lw.split(".")[-1] not in self.R.lands and not lw.endswith("_" + o):
                        self.problem(f"{here}:{ln}: land name {lw} not in {DEC} land_types")
            if kind == "yaml":
                changes += self.text_overrides(here, text, starts)
            for c in self.dec.get("code") or []:
                if str(c.get("file")) == here:
                    cc = SR.Planner.code_change(self, text, c)
                    if cc:
                        changes.append(cc)
            if kind == "md" and changes:
                changes += SR.Planner.keep_columns(self, text, starts, changes)
            inserts = []
            if kind == "md" and changes:
                inserts = self.note_insert(text, here)
            if not changes and not inserts:
                continue
            self.add_entry(here, text, kind, changes, inserts)
        for k in self.ovr:
            if k not in self.ovr_seen:
                self.problem(f"{DEC} texts: {k[0]} {k[1]}: scalar not found / not as `old`")

    def text_overrides(self, here, text, starts):
        out = []
        for t in self.dec.get("texts") or []:
            if str(t["file"]) != here:
                continue
            root = yaml.compose(text)
            _k, node = BR.node_at(root, BR.path_parse(str(t["at"])))
            n2 = node                           # done already? the new value there (the key path maybe renamed)
            if n2 is None:
                _k2, n2 = BR.node_at(root, BR.path_parse(self.R.sub(str(t["at"]))))
            if n2 is not None and isinstance(n2, yaml.ScalarNode) and str(n2.value) == str(t["new"]):
                self.done.append(f"texts {here} {t['at']}: done already")
                self.ovr_seen.add((here, str(t["at"])))
                continue
            if node is None or not isinstance(node, yaml.ScalarNode) or str(node.value) != str(t["old"]):
                self.problem(f"{DEC} texts {here} {t['at']}: found {getattr(node, 'value', None)!r}, want {t['old']!r}")
                continue
            a, b = node.start_mark.index, node.end_mark.index
            if "\n" in text[a:b]:
                self.problem(f"{DEC} texts {here} {t['at']}: a multi-line scalar (not supported)")
                continue
            ln, col = BR.line_col(starts, a)
            out.append({"line": ln, "col": col, "old": text[a:b], "new": BR.quote(node, str(t["new"])),
                        "rule": "text", "what": f"{t['at']}: {t['old']} -> {t['new']}"})
            self.ovr_seen.add((here, str(t["at"])))
            self.records.append({"file": here, "line": ln, "col": col, "token": str(t["old"]), "status": "renamed",
                                 "class": "text", "what": f"override {t['at']}", "text": text[a:b]})
        return out

    def note_insert(self, text, here):
        note = self.dec.get("mapping_note") or {}
        if not note.get("text"):
            return []
        lines = text.split("\n")
        if any(re.match(r"> 2026-12-12: the camera boards were renamed", s) for s in lines[:80]):
            self.done.append(f"note {here}: there already")
            return []
        if not lines or not lines[0].startswith("#"):
            self.problem(f"{here}: no title line: mapping note not planned")
            return []
        # after the last note block below the title (title, then `>` blocks separated by blank lines)
        k, last = 1, None
        while k < len(lines):
            if lines[k].strip() == "":
                k += 1
                continue
            if lines[k].startswith(">"):
                while k < len(lines) and lines[k].startswith(">"):
                    k += 1
                last = k
                continue
            break
        after = last if last is not None else 1
        cr = "\r" if lines[after - 1].endswith("\r") else ""
        w = int(note.get("width") or 118)
        import textwrap
        body = textwrap.wrap(" ".join(str(note["text"]).split()), width=w - 2, break_long_words=False,
                             break_on_hyphens=False)
        return [{"after": after, "lines": [cr] + [f"> {x}{cr}" for x in body]}]

    def add_entry(self, here, text, kind, changes, inserts):
        changes.sort(key=lambda c: (c["line"], c["col"]))
        for p, q in zip(changes, changes[1:]):
            if p["line"] == q["line"] and q["col"] < p["col"] + len(p["old"]):
                self.problem(f"{here} line {p['line']}: overlapping changes: file not planned")
                return
        entry = {"path": self.new_path(here), "base": here, "kind": kind, "sha256": BR.sha(text),
                 "eol": SR.eol_of(text), "changes": changes, "inserts": inserts}
        try:
            new = SR.apply_entry(text, entry)
        except ValueError as e:
            self.problem(f"{here}: {e}: file not planned")
            return
        err = verify(kind, text, new, entry, self.R, self.ovr)
        if err:
            self.problem(f"{here}: read-back failed ({err}): file not planned")
            return
        entry["sha256_after"] = BR.sha(new)
        entry["rules"] = dict(Counter(c["rule"] for c in changes) + Counter({"note": len(inserts)}))
        entry["_new"] = new
        entry["_old"] = text
        for r in entry["rules"]:
            self.rule_files[r].add(here)
        ol, nl = text.split("\n"), BR.apply_changes(text, changes).split("\n")
        for c in {c["line"] for c in changes}:
            a, b = len(ol[c - 1].rstrip("\r")), len(nl[c - 1].rstrip("\r"))
            if b > 120 >= a:
                self.long_lines.append((here, c, b))
        self.entries[here] = entry


# =========================================================================================== residual scan
class Scan:
    """The tree as it is (or as planned): tokens that the rule would still rename (listed), kept tokens (counted per
    class), keep-span forms holding a NEW name (a kept name renamed after all: listed)."""

    def __init__(self, R, ovr):
        self.R = R
        self.ovr = ovr
        self.kept = Counter()
        self.listed = []
        self.renamed_kept = []

    def scan(self, path, text, base=None):
        why = self.R.keep_file(base or path) or self.R.keep_file(path)
        if why:
            n = len(self.R.tokens(text))
            if n:
                self.kept[f"file: {why[:60]}"] += n
            return
        kind = kind_of(path)
        if kind == "yaml":
            places, _ = yaml_places(text, base or path, {})        # an overridden scalar: by the data rule
        elif kind == "py":
            places = py_places(text)
        elif kind == "md":
            places = md_places(text)
        else:
            places = []
        if places is None:
            self.listed.append({"file": path, "line": 0, "rule": "parse", "token": "", "text": "unreadable"})
            return
        ch, kept = self.R.hits(text, places, default_place(kind))
        for a, b, o, cls, what in kept:
            self.kept[cls] += 1
        starts = BR.line_starts(text)
        lines = text.split("\n")
        for a, b, o, n, r, w in ch:
            ln, col = BR.line_col(starts, a)
            self.listed.append({"file": path, "line": ln, "col": col, "rule": f"{r}: {w}", "token": o,
                                "text": lines[ln - 1].strip()[:200]})
        if self.R.identity:
            return
        for a, b, name, cls in self.R.keep_spans(text, new=True):
            ln, col = BR.line_col(starts, a)
            self.renamed_kept.append({"file": path, "line": ln, "span": name, "text": text[a:b][:160]})


def run_scan(R, tree, ovr):
    sc = Scan(R, ovr)
    for path, text, base in tree:
        sc.scan(path, text, base)
    return sc


def text_files(paths):
    return [p for p in paths if Path(p).suffix.lower() in TEXT_EXT or Path(p).name == ".gitignore"]


# =========================================================================================== dry run / reports
def dry_run(a):
    dec = load_decisions()
    P = Planner(dec)
    base = BR.head()
    d = BR.dirty()
    P.plan_moves()
    P.plan_edits()
    tree = []
    for here in text_files(P.files):
        e = P.entries.get(here)
        tree.append((P.new_path(here), e["_new"] if e else BR.read(here), here))
    # the scan of the tree as planned uses the paths after the moves but the BASE paths for the place rules
    sc = run_scan(P.R, [(base_, text, base_) for _p, text, base_ in tree], P.ovr)
    write_plan(P, sc, base, d)
    write_candidates(P, ROOT / OUT_DIR / "text_candidates.md")


def emitted_changes(P):
    """Emitted YAML scalars (board_rename EMITTED places) that change, with the KiCad stroke-font growth."""
    out = []
    for here, e in P.entries.items():
        if e["kind"] != "yaml":
            continue
        em = [re.compile(kp) for fr, kp in BR.EMITTED if re.search(fr, here)]
        if not em:
            continue
        try:
            sc = BR.scalars(e["_old"])
        except yaml.YAMLError:
            continue
        for path, node, is_key in sc:
            ps = BR.path_str(path)
            if is_key or not any(rx.fullmatch(ps) for rx in em):
                continue
            v = str(node.value)
            nv = P.ovr.get((here, ps), P.R.sub(v))
            if nv != v:
                out.append({"file": here, "at": ps, "old": v, "new": nv, "w_old": BR.text_w(v), "w_new": BR.text_w(nv)})
    return out


def write_plan(P, sc, base, dirty_):
    out = ROOT / OUT_DIR
    out.mkdir(parents=True, exist_ok=True)
    ent = [{k: v for k, v in e.items() if not k.startswith("_")} for e in P.entries.values()]
    edits = [e for e in ent if e["kind"] != "md"]
    docs = [e for e in ent if e["kind"] == "md"]
    cnt, lines_per = Counter(), Counter()
    for m in P.moves:
        cnt[m["rule"]] += 1
    for e in P.entries.values():
        for c in e["changes"]:
            cnt[c["rule"]] += 1
        cnt["note"] += len(e["inserts"])
        for r, ln in {(c["rule"], c["line"]) for c in e["changes"]}:
            lines_per[r] += 1
    plan = {
        "made": datetime.datetime.now().isoformat(timespec="seconds"),
        "base": base,
        "dirty_at_dry_run": dirty_,
        "decisions": {DEC: BR.sha(BR.read(DEC))},
        "mapping": P.R.M,
        "counts": {r: {"planned": cnt.get(r, 0), "lines": lines_per.get(r, 0),
                       "files": (sum(m["files"] for m in P.moves if m["rule"] == r) if r.startswith("MV")
                                 else len(P.rule_files[r]))} for r in RULES},
        "problems": P.problems,
        "done_already": P.done,
        "moves": P.moves,
        "edits": edits,
        "docs": docs,
        "kept": {"classes": dict(P.kept.most_common()), "files": dict(P.kept_files.most_common()),
                 "files_n": dict(P.kept_file_n)},
        "lands": dict(P.lands.most_common()),
        "residual": {"listed": len(sc.listed), "renamed_kept": len(sc.renamed_kept), "kept": dict(sc.kept)},
    }
    with open(out / "plan.yaml", "w", encoding="utf-8", newline="\n") as fh:
        yaml.safe_dump(plan, fh, sort_keys=False, allow_unicode=True, width=200)
    (out / "plan.md").write_text(plan_md(P, sc, plan), encoding="utf-8", newline="\n")
    print(f"plan: {OUT_DIR}/plan.yaml + plan.md (BASE {base[:7]})")
    if dirty_:
        print(f"  WARNING: {len(dirty_)} tracked changes in the tree ({dirty_[:3]}): commit them, then make the dry run "
              f"again (the apply modes refuse a dirty tree / another BASE)")
    for r in RULES:
        c = plan["counts"][r]
        print(f"  {r:11s} {c['planned']:6d} planned ({c['lines']} lines, {c['files']} files)")
    print(f"  edits: {len(edits)} files, docs: {len(docs)} files; kept tokens: " +
          ", ".join(f"{k} {n}" for k, n in P.kept.most_common()) + f"; whole files {sum(P.kept_files.values())}")
    print(f"  problems: {len(P.problems)}; done already: {len(P.done)}; residual hits: {len(sc.listed)}; kept forms "
          f"renamed: {len(sc.renamed_kept)}")
    for p in P.problems:
        print("  PROBLEM:", p)


def plan_md(P, sc, plan):
    o = []
    w = o.append
    w("# Camera-board rename: the dry-run plan (tools/camera_rename.py)\n")
    w(f"Made {plan['made']} at BASE `{plan['base']}`. Mapping: " +
      ", ".join(f"{a} -> {b}" for a, b in P.R.M.items()) + f". Decisions: `{DEC}`.\n")
    if plan["dirty_at_dry_run"]:
        w(f"**Tracked changes in the tree at the dry run ({len(plan['dirty_at_dry_run'])}):** "
          + ", ".join(f"`{x}`" for x in plan["dirty_at_dry_run"][:12]) +
          ". The apply modes refuse a dirty tree: commit them, then make the dry run again (that commit = BASE).\n")
    w("## Counts per rule\n")
    w("| Rule | Planned | Lines | Files |\n|---|---|---|---|")
    for r in RULES:
        c = plan["counts"][r]
        w(f"| {r} | {c['planned']} | {c['lines'] if not r.startswith('MV') else '-'} | {c['files']} |")
    ed, dc = plan["edits"], plan["docs"]
    w(f"\nEdits (--apply-edits): {sum(len(e['changes']) for e in ed)} changes in {len(ed)} files; docs (--apply-docs): "
      f"{sum(len(e['changes']) for e in dc)} changes + {sum(len(e['inserts']) for e in dc)} mapping notes in {len(dc)} "
      f"files.\n")
    w(f"## Problems ({len(P.problems)})\n")
    for p in P.problems or ["none"]:
        w(f"- {p}")
    w("")
    if P.done:
        w(f"## Done already ({len(P.done)})\n")
        for p in P.done:
            w(f"- {p}")
        w("")
    w("## Kept as written\n")
    w("Tokens kept per class (keep spans of camera.yaml; `prose` = the nickname in docs / comments / docstrings, R2):\n")
    for (cls, what), n in sorted(P.kept_names.items(), key=lambda q: (q[0][0], -q[1])):
        w(f"- {cls}: {what}: {n}")
    w("\nWhole files (camera.yaml keep_files):\n")
    for k, n in P.kept_files.most_common():
        w(f"- {k}: {n} tokens in {P.kept_file_n[k]} files")
    w("\nLand names changed: " + (", ".join(f"`{k}` {n}" for k, n in P.lands.most_common()) or "none") + ".\n")
    if P.long_lines:
        w(f"Lines that grow past 120 columns ({len(P.long_lines)}): " +
          ", ".join(f"`{f}:{ln}` ({n})" for f, ln, n in P.long_lines[:60]) + (" ..." if len(P.long_lines) > 60 else "")
          + "\n")
    w("## Moves (--apply-moves)\n")
    w("| Rule | From | To | Files | Ignored files moving along |\n|---|---|---|---|---|")
    for m in P.moves:
        w(f"| {m['rule']} | `{m['from']}` | `{m['to']}` | {m['files']} | {len(m.get('ignored') or [])} |")
    w("")
    em = emitted_changes(P)
    w(f"## Emitted texts that change ({len(em)}; KiCad 10 stroke font at 1.27 mm, growth in mm)\n")
    w("| File | At | Growth mm | New text |\n|---|---|---|---|")
    for c in sorted(em, key=lambda c: c["w_new"] - c["w_old"], reverse=True):
        w(f"| `{c['file']}` | {c['at']} | {round(c['w_new'] - c['w_old'], 2)} | {c['new'][:170]} |")
    w("")
    for kind, title in (("edits", "Edits (--apply-edits)"), ("docs", "Doc edits (--apply-docs)")):
        es = sorted((e for e in P.entries.values() if (e["kind"] == "md") == (kind == "docs")), key=lambda e: e["base"])
        w(f"## {title}: {sum(len(e['changes']) for e in es)} changes in {len(es)} files\n")
        for e in es:
            mv = f" (now `{e['path']}` after the moves)" if e["path"] != e["base"] else ""
            w(f"### `{e['base']}`{mv}: " + ", ".join(f"{r} {n}" for r, n in e["rules"].items()) + f"; {e['eol']}\n")
            ol = e["_old"].split("\n")
            nl = BR.apply_changes(e["_old"], e["changes"]).split("\n")
            for ln in sorted({c["line"] for c in e["changes"]}):
                w(f"- l.{ln}")
                w(f"  - `{ol[ln - 1].strip()[:300]}`")
                w(f"  - `{nl[ln - 1].strip()[:300]}`")
            for ins in e["inserts"]:
                w(f"- note after l.{ins['after']}: " + " ".join(x.strip() for x in ins["lines"])[:400])
            w("")
    w("## Residual scan of the renamed tree (as planned)\n")
    w("Kept (counted): " + "; ".join(f"{k} {n}" for k, n in sorted(sc.kept.items(), key=lambda q: -q[1])) + "\n")
    w(f"Hits the rule would still rename: {len(sc.listed)}\n")
    for h in sc.listed[:200]:
        w(f"- `{h['file']}:{h['line']}` [{h['rule']} {h['token']}]: `{h['text'][:200]}`")
    w(f"\nKept forms holding a NEW name (a product / firmware / record name renamed after all): {len(sc.renamed_kept)}\n")
    for h in sc.renamed_kept[:100]:
        w(f"- `{h['file']}:{h['line']}` [{h['span']}]: `{h['text']}`")
    return "\n".join(o) + "\n"


def write_candidates(P, path):
    """Every short-name token of the live files with its class (deliverable 2: the identifier / prose split)."""
    recs = P.records
    o = []
    w = o.append
    w("# Camera-board rename: every short-name token and its class (tools/camera_rename.py --text-candidates)\n")
    w(f"Made {datetime.datetime.now().isoformat(timespec='seconds')} at `{BR.head()[:7]}` from `{DEC}`. Live files only "
      f"(review reports and the earlier renames' records are kept whole: " +
      ", ".join(f"{k[:40]} {n}" for k, n in P.kept_files.most_common()) + ").\n")
    st = Counter((r["status"], r["class"]) for r in recs)
    w("| Status | Class | Tokens |\n|---|---|---|")
    for (s, c), n in sorted(st.items()):
        w(f"| {s} | {c} | {n} |")
    w("")
    w("Classes: renamed `name` = data place (YAML scalar / Python string / other file: every token), `title` = a doc's "
      "first-line title, `doc` = an instruction pattern in prose (command, path, file / pair / land name), `text` = a "
      "camera.yaml override; kept `product` / `firmware` / `model` / `sensor` / `prefix` / `record` = keep spans, "
      "`prose` = the nickname in docs, YAML comments, Python comments / docstrings (R2).\n")
    by = defaultdict(list)
    for r in recs:
        by[(r["status"], r["class"])].append(r)
    order = sorted(by, key=lambda k: (k[0] != "renamed", k[1]))
    for key in order:
        rs = by[key]
        w(f"## {key[0]} / {key[1]} ({len(rs)})\n")
        sub = Counter(r["what"] for r in rs)
        w("By rule / span / place: " + ", ".join(f"{k} {n}" for k, n in sub.most_common()) + "\n")
        files = defaultdict(list)
        for r in rs:
            files[r["file"]].append(r)
        for f in sorted(files):
            w(f"### `{f}` ({len(files[f])})\n")
            seen = set()
            for r in sorted(files[f], key=lambda r: (r["line"], r["col"])):
                k = (r["line"], r["token"], r["what"])
                if k in seen:
                    continue
                seen.add(k)
                n = sum(1 for x in files[f] if (x["line"], x["token"], x["what"]) == k)
                w(f"- l.{r['line']} `{r['token']}`{' x' + str(n) if n > 1 else ''} [{r['what']}]: {r['text'][:200]}")
            w("")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(o) + "\n", encoding="utf-8", newline="\n")
    print(f"text candidates: {path.relative_to(ROOT).as_posix()} ({len(recs)} tokens: " +
          ", ".join(f"{s} {c} {n}" for (s, c), n in sorted(st.items())) + ")")


# =========================================================================================== old outputs (R5)
def old_outputs():
    """Generated files / folders under output/ that carry an old board name as a generated file name (explicit list):
    inside the camera board folders (they keep their names) and the old pair folders."""
    import paths as PT
    dec = load_decisions()
    R = Rules(dec)
    lay = PT.layout()
    fab = lay["inner"]["fab"]
    out = []
    # a generated file name of board o: <o> + . / - / _<lower case or placeholder> (never <new>..., never
    # Compact_Pro... for Compact: the next character after "_" is upper case there)
    rx = {o: re.compile(rf"^{re.escape(o)}(?:[.-]|_[a-z]|$)") for o in R.M0}
    for o, n in R.M0.items():
        key = n if n in lay["boards"] else (o if o in lay["boards"] else None)
        if key is None:
            continue
        d = PT.board_out(key)
        if not d.is_dir():
            continue
        stack = [d]
        while stack:
            cur = stack.pop()
            for p in sorted(cur.iterdir()):
                if p.is_dir() and p.parent == d and p.name == fab:
                    continue                    # fab.py replaces fab/<set>/ whole (rmtree) on every run
                if rx[o].match(p.name):
                    out.append(p)
                elif p.is_dir():
                    stack.append(p)
    # the old pair folders: the layout's pair name with the OLD pair_name of the main board (camera.yaml texts)
    old_pn = {o: spaced(o) for o in R.M0}
    for t in dec.get("texts") or []:
        m = re.fullmatch(r"boards\.([A-Za-z0-9_]+)\.pair_name", str(t["at"]))
        if m and str(t["file"]) == "schematic/output_layout.yaml":
            old_pn[m.group(1)] = str(t["old"])
    pd = PT.pairs_out()
    for s, m in (dec.get("pairs") or {}).items():
        spn = (lay["boards"].get(s) or {}).get("pair_name") or spaced(s)
        p = pd / lay["pairs"]["name"].format(sensor=spn, main=old_pn[m])
        if p.is_dir():
            out.append(p)
    return sorted(out)


QUARANTINE = "work/rename3/old_output"      # R5: the old-name outputs, kept until the user's OK


def quarantine_of(p):
    """work/rename3/old_output/<the path relative to the project root> (an output root outside the project: its
    path relative to that root under old_output/<root folder name>/)."""
    import paths as PT
    r = PT.rel(p)
    if Path(r).is_absolute():
        r = Path(p).resolve().relative_to(PT.out_root().parent).as_posix()
    return ROOT / QUARANTINE / r


def cmd_old_outputs(a):
    """List (default), --sh (mv lines) or --move (moves them into work/rename3/old_output/, nothing deleted; the
    list written to work/rename3/old_outputs.txt)."""
    import shutil
    import paths as PT
    lst = old_outputs()
    if a.move:
        done = []
        for p in lst:
            q = quarantine_of(p)
            if q.exists():
                die(f"--old-outputs --move: {PT.rel(q)} exists already (an earlier move?)")
        for p in lst:
            q = quarantine_of(p)
            q.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(p), str(q))
            done.append(f"{PT.rel(p)} -> {PT.rel(q)}")
        (ROOT / OUT_DIR).mkdir(parents=True, exist_ok=True)
        with open(ROOT / OUT_DIR / "old_outputs.txt", "a", encoding="utf-8", newline="\n") as fh:
            fh.write(f"# moved {datetime.datetime.now().isoformat(timespec='seconds')} ({len(done)})\n")
            fh.write("".join(x + "\n" for x in done))
        for x in done:
            print("moved", x)
        print(f"--old-outputs --move: {len(done)} paths moved to {QUARANTINE}/ (listed in {OUT_DIR}/old_outputs.txt; "
              f"delete only after the user's OK)")
    elif a.sh:
        print(f"# generated with old names under output/ -> {QUARANTINE}/ (R5; tools/camera_rename.py --old-outputs "
              f"--sh)")
        for p in lst:
            r, q = PT.rel(p), PT.rel(quarantine_of(p))
            print(f'mkdir -p "{Path(q).parent.as_posix()}" && mv "{r}" "{q}"')
    else:
        for p in lst:
            print(PT.rel(p) + ("/" if p.is_dir() else ""))
        print(f"# {len(lst)} paths")
    return 0


def prl_copies():
    """[(src, dst)]: the user's KiCad view settings of the old projects (now in the quarantine) -> the new project
    names: <board folder>[/<variant>]/<old>.kicad_prl -> <new>.kicad_prl, the pairs' <S>_<old>.kicad_prl -> the new
    pair folder's <S>_<new>.kicad_prl."""
    import paths as PT
    dec = load_decisions()
    R = Rules(dec)
    lay = PT.layout()
    out = []
    old_pn = {o: spaced(o) for o in R.M0}
    for t in dec.get("texts") or []:
        m = re.fullmatch(r"boards\.([A-Za-z0-9_]+)\.pair_name", str(t["at"]))
        if m and str(t["file"]) == "schematic/output_layout.yaml":
            old_pn[m.group(1)] = str(t["old"])
    for o, n in R.M0.items():
        if n not in lay["boards"]:
            continue
        for v in (None, "jlcpcb", "pcbway"):
            d = PT.build_out(n, v)
            out.append((quarantine_of(d / f"{o}.kicad_prl"), d / f"{n}.kicad_prl"))
    for s, m in (dec.get("pairs") or {}).items():
        n = R.M0[m]
        if n not in lay["boards"]:
            continue
        spn = (lay["boards"].get(s) or {}).get("pair_name") or spaced(s)
        old_dir = PT.pairs_out() / lay["pairs"]["name"].format(sensor=spn, main=old_pn[m])
        out.append((quarantine_of(old_dir) / f"{s}_{m}.kicad_prl", PT.pair_out(f"{s}+{n}") / f"{s}_{n}.kicad_prl"))
    return out


def cmd_prl_copies(a):
    """List (default) or --apply: copy byte for byte; the rebuilt file kept as <name>.kicad_prl.generated."""
    import shutil
    import paths as PT
    n = 0
    for src, dst in prl_copies():
        if not src.is_file():
            print(f"prl: no {PT.rel(src)} (nothing to copy)")
            continue
        if not dst.parent.is_dir():
            print(f"prl: no folder {PT.rel(dst.parent)} (not built?)")
            continue
        if not a.apply:
            print(f"prl: {PT.rel(src)} -> {PT.rel(dst)}")
            continue
        gen = dst.with_name(dst.name + ".generated")
        if dst.is_file() and not gen.exists():
            dst.replace(gen)
        shutil.copy2(src, dst)
        n += 1
        print(f"prl: {PT.rel(src)} -> {PT.rel(dst)}")
    if a.apply:
        print(f"--prl-copies --apply: {n} copied")
    return 0


# =========================================================================================== overview check
def cmd_overview_check(a):
    """cr0_baseline.sh's proof that a changed tools/sch.py (cr1: the overview's known notes wrapped by width) draws
    the OLD names' pair projects exactly as the output/ rebuild did: each pair of schematic_common/pairs/ drawn again
    (sch.py --pair --work cr0ov_<k>: work/pairs/ only) and its root sheet compared with output/'s (UUIDs numbered in
    order). Exit 0 when all are equal."""
    import shutil
    import subprocess
    import paths as PT
    uu = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")

    def norm(s):
        seen = {}
        return uu.sub(lambda m: seen.setdefault(m.group(0), f"U{len(seen)}"), s.replace("\r\n", "\n"))
    bad = 0
    for k, f in enumerate(sorted((ROOT / "schematic_common" / "pairs").glob("*.yaml"))):
        pair, stem, name = f.stem, f.stem.replace("+", "_"), f"cr0ov_{k}"
        r = subprocess.run([sys.executable, str(ROOT / "tools" / "sch.py"), "--pair", pair, "--work", name],
                           cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
        mine = ROOT / "work" / "pairs" / name / f"{stem}.kicad_sch"
        ref = PT.pair_out(pair) / f"{stem}.kicad_sch"
        if r.returncode or not mine.is_file() or not ref.is_file():
            print(f"{pair}: NOT COMPARED (sch.py exit {r.returncode}, drawn {mine.is_file()}, {PT.rel(ref)} "
                  f"{ref.is_file()})")
            bad += 1
            continue
        same = norm(mine.read_text(encoding="utf-8")) == norm(ref.read_text(encoding="utf-8"))
        print(f"{pair}: root sheet {'EQUAL' if same else 'DIFFERS'} ({PT.rel(ref)})")
        bad += not same
        if not a.keep:
            shutil.rmtree(ROOT / "work" / "pairs" / name, ignore_errors=True)
    print(f"--overview-check: {'all equal' if not bad else f'{bad} not equal'}")
    return 1 if bad else 0


# =========================================================================================== apply
def apply_files(entries, mode, R, ovr):
    news = []
    for e in entries:
        p = e["path"]
        if not (ROOT / p).is_file():
            die(f"--{mode}: {p} not found (moves done and committed?)")
        t = BR.read(p)
        if BR.sha(t) != e["sha256"]:
            die(f"--{mode}: {p} differs from the plan (sha256): made from another state; make a new dry run")
        try:
            new = SR.apply_entry(t, e)
        except ValueError as x:
            die(f"--{mode}: {p}: {x}")
        if BR.sha(new) != e["sha256_after"]:
            die(f"--{mode}: {p}: the plan's changes do not give the planned text (sha256)")
        err = verify(e["kind"], t, new, e, R, ovr)
        if err:
            die(f"--{mode}: {p}: read-back failed: {err}")
        news.append((e, t, new))
    for e, t, new in news:
        BR.write_atomic(e["path"], new)
    bad = 0
    for e, t, new in news:
        back = BR.read(e["path"])
        ok = BR.sha(back) == e["sha256_after"] and not verify(e["kind"], t, back, e, R, ovr)
        bad += not ok
        print(f"  {'ok ' if ok else 'BAD'} {e['path']}: {len(e['changes'])} changes, {len(e.get('inserts') or [])} "
              f"notes")
    print(f"--{mode}: {len(news)} files written, {sum(len(e['changes']) for e, _, _ in news)} changes, {bad} failed "
          f"the read-back")
    return 1 if bad else 0


def load_plan(path):
    plan = BR.load_plan(path)
    if plan.get("decisions", {}).get(DEC) != BR.sha(BR.read(DEC)):
        die(f"{DEC} changed since the dry run: make a new dry run")
    return plan


def scan_tree(a):
    dec = load_decisions()
    R = Rules(dec)
    tree = [(p, BR.read(p), p) for p in text_files(BR.tracked())]
    sc = run_scan(R, tree, overrides_of(dec))
    print("kept:")
    for k, n in sorted(sc.kept.items(), key=lambda q: -q[1]):
        print(f"  {k}: {n}")
    print(f"listed: {len(sc.listed)}")
    for h in sc.listed:
        print(f"  {h['file']}:{h['line']} [{h['rule']} {h['token']}] {h['text'][:160]}")
    print(f"kept forms holding a new name: {len(sc.renamed_kept)}")
    for h in sc.renamed_kept:
        print(f"  {h['file']}:{h['line']} [{h['span']}] {h['text']}")
    if a.out:
        Path(a.out).write_text(yaml.safe_dump({"kept": dict(sc.kept), "listed": sc.listed,
                                               "renamed_kept": sc.renamed_kept}, sort_keys=False,
                                              allow_unicode=True, width=200), encoding="utf-8")
    return 0


def text_candidates(a):
    P = Planner(load_decisions())
    P.plan_edits()
    write_candidates(P, Path(a.out) if a.out else ROOT / OUT_DIR / "text_candidates.md")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--dry-run", action="store_true", help="plan only (default)")
    g.add_argument("--apply-moves", metavar="PLAN")
    g.add_argument("--apply-edits", metavar="PLAN")
    g.add_argument("--apply-docs", metavar="PLAN")
    g.add_argument("--scan", action="store_true")
    g.add_argument("--text-candidates", action="store_true")
    g.add_argument("--old-outputs", action="store_true")
    g.add_argument("--prl-copies", action="store_true")
    g.add_argument("--overview-check", action="store_true")
    ap.add_argument("--out", help="--scan: the listed hits as YAML; --text-candidates: the report (default "
                                  "work/rename3/text_candidates.md)")
    ap.add_argument("--sh", action="store_true", help="--old-outputs: as mv lines")
    ap.add_argument("--move", action="store_true", help="--old-outputs: move them into work/rename3/old_output/")
    ap.add_argument("--apply", action="store_true", help="--prl-copies: copy (default: list)")
    ap.add_argument("--keep", action="store_true", help="--overview-check: keep work/pairs/cr0ov_*")
    a = ap.parse_args()
    if a.apply_moves:
        sys.exit(BR.apply_moves(load_plan(a.apply_moves)))
    if a.apply_edits or a.apply_docs:
        mode = "apply-edits" if a.apply_edits else "apply-docs"
        plan = load_plan(a.apply_edits or a.apply_docs)
        BR.check_tree(plan, mode)
        dec = load_decisions()
        sys.exit(apply_files(plan["edits"] if a.apply_edits else plan["docs"], mode, Rules(dec), overrides_of(dec)))
    if a.scan:
        return scan_tree(a)
    if a.text_candidates:
        return text_candidates(a)
    if a.old_outputs:
        return cmd_old_outputs(a)
    if a.prl_copies:
        return cmd_prl_copies(a)
    if a.overview_check:
        sys.exit(cmd_overview_check(a))
    dry_run(a)


if __name__ == "__main__":
    main()
