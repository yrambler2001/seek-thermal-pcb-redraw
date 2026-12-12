"""sensor_rename.py -- the sensor-board rename of 2026-12-12 (one-off tool; it executes schematic/rename/sensors.yaml,
it decides nothing). Report: schematic/reviews/rename2_tooling_sr1.md; precedent: tools/board_rename.py (A-D rename).

  sensor_rename.py [--dry-run]            plan only: writes work/rename2/plan.yaml + plan.md (every move, every edit
                                          with counts per rule and file, the read-back of each edited file, the
                                          residual scan of the renamed tree as it would be); nothing else is written
  sensor_rename.py --apply-moves PLAN     git mv exactly the plan's moves (commit 1 is the orchestrator's)
  sensor_rename.py --apply-edits PLAN     the plan's edits of every live file that is not a .md doc (commit 2)
  sensor_rename.py --apply-docs PLAN      the plan's .md doc edits + the mapping notes (commit 3)
  sensor_rename.py --scan [--out FILE]    report: the residual scan of the working tree as it is (V3 after the rename)
  sensor_rename.py --text-candidates      report: emitted scalars that name a sensor board (by its name: changed by the
                                          plan; by the words full / half: N4, listed only) and doc lines with the words

The names are unambiguous tokens, so ONE rule changes them everywhere in the live files (no rule lists per place as
in the A-D rename):
  name   an old board name (sensors.yaml mapping) not inside a longer word: before it no letter / digit, after it no
         letter / digit ('_' allowed on both sides: glued forms such as review_sch_<old>_Mosaic, rp2_<old>, <old>_draw);
         an old name that is the prefix of another never matches inside the longer one
  land   a land-type abbreviation suffix `_<abbr>` (sensors.yaml land_abbreviations) -> `_<new board name>`; every land
         name changed must be one of sensors.yaml land_types (else: a problem, file not planned)
Kept as written: keep_files (whole files: review reports, the A-D rename's decision files, sensors.yaml) and
keep_spans (a token inside a match is kept: read-only input paths, the user's own folders, git-ignored files that are
not renamed, old trees, the mapping note); each kept token is counted per class in the plan.
Moves (N2): the board folders <old>/ (git mv of the folder: git-ignored files inside move along) and every other
tracked file whose path holds an old name / a land abbreviation, review reports excepted.
Docs (.md): the same rule + a mapping note (sensors.yaml mapping_note) inserted after the A-D note block (else after
the title line) of every edited doc; in a fenced code block the text after a longer name keeps its column (the next
run of 2+ spaces gives up the growth, one space stays).

Read-back of every edited file (dry run and apply): only the planned lines change (+ the inserted note lines), line
ends kept; YAML: the same structure, and every scalar (keys too) equals the rule applied to its old value (an
independent check of the raw-text edit; comments may change); Python: it parses and its token stream is unchanged
except strings and comments. A file that fails is not planned (listed as a problem). The apply modes refuse a dirty
tree, a plan from another BASE (HEAD must be BASE for --apply-moves; for the others BASE + exactly the plan's earlier
steps), a file whose sha256 differs from the plan; after writing they read every file back.
"""
from __future__ import annotations

import argparse
import ast
import datetime
import io
import re
import subprocess
import sys
import textwrap
import tokenize
from collections import Counter, defaultdict
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import board_rename as BR  # noqa: E402  (git / file / YAML helpers of the A-D rename tool)

ROOT = BR.ROOT
DEC = "schematic/rename/sensors.yaml"
OUT_DIR = "work/rename2"
TEXT_EXT = {".yaml", ".yml", ".md", ".py", ".html", ".json", ".txt", ".sh", ".js", ".css"}
RULES = ["MV-board", "MV-file", "name", "land", "keep-column", "note", "C-code"]
NAME_RE = r"[A-Za-z][A-Za-z0-9_]*"


def die(msg):
    print(f"sensor_rename: {msg}", file=sys.stderr)
    sys.exit(2)


# =========================================================================================== decisions + rule
class Rules:
    """The token rule, the land rule and the keep spans of sensors.yaml (also used by rename_check.py --map)."""

    def __init__(self, dec=None, identity=False):
        dec = dec if dec is not None else load_decisions()
        self.dec = dec
        self.M = {str(k): str(v) for k, v in dec["mapping"].items()}
        if identity:
            self.M = {k: k for k in self.M}
        self.identity = identity
        self.mains = [str(b) for b in dec.get("main_boards") or []]
        self.pairs = {str(k): str(v) for k, v in (dec.get("pairs") or {}).items()}
        self.abbr = {str(k): str(v) for k, v in (dec.get("land_abbreviations") or {}).items()}
        self.lands = {str(k): str(v) for k, v in (dec.get("land_types") or {}).items()}
        if identity:
            self.lands = {k: k for k in self.lands}
        self.tok = re.compile(r"(?<![A-Za-z0-9])" + self.alternation(self.M) + r"(?![A-Za-z0-9])")
        self.tok_new = re.compile(r"(?<![A-Za-z0-9])" + self.alternation({v: v for v in self.M.values()})
                                  + r"(?![A-Za-z0-9])")
        ab = "|".join(sorted(map(re.escape, self.abbr), key=len, reverse=True))
        self.land_rx = re.compile(rf"(?<=_)(?:{ab})(?![A-Za-z0-9])") if ab else None
        self.keep_files = [(re.compile(str(x["re"])), str(x["why"])) for x in dec.get("keep_files") or []]
        self.keep = []                       # (name, regex with the OLD names, regex with the NEW names, why)
        alt_old = self.alternation(self.M, capture=False)
        alt_new = self.alternation({v: v for v in self.M.values()}, capture=False)
        for x in dec.get("keep_spans") or []:
            r = str(x["re"])
            # the same span with a NEW name in it = a kept reference renamed after all (residual scan); a span that
            # names both spellings on purpose (new_ok: the mapping note) is not checked
            self.keep.append((str(x["name"]), re.compile(r.replace("{OLD}", alt_old)),
                              None if x.get("new_ok") else re.compile(r.replace("{OLD}", alt_new)), str(x["why"])))

    @staticmethod
    def alternation(names, capture=True):
        """Longest first; a name that is the prefix of another never matches inside the longer one."""
        parts = []
        for o in sorted(names, key=len, reverse=True):
            tails = [p[len(o):] for p in names if p != o and p.startswith(o)]
            g = re.escape(o) + (f"(?!{'|'.join(map(re.escape, tails))})" if tails else "")
            parts.append(g)
        return ("(" if capture else "(?:") + "|".join(parts) + ")"

    def keep_file(self, path):
        for rx, why in self.keep_files:
            if rx.search(path):
                return why
        return None

    def keep_spans(self, text, new=False):
        out = []
        for name, rx_old, rx_new, why in self.keep:
            rx = rx_new if new else rx_old
            if rx is None:
                continue
            for m in rx.finditer(text):
                if m.end() > m.start():
                    out.append((m.start(), m.end(), name))
        return sorted(out)

    def land_new(self, abbr):
        return abbr if self.identity else self.M[self.abbr[abbr]]

    def hits(self, text):
        """([(start, end, old, new, rule, word)], Counter of kept tokens per keep span name)."""
        spans = self.keep_spans(text)
        kept = Counter()
        out = []

        def inside(i):
            for a, b, name in spans:
                if a <= i < b:
                    return name
                if a > i:
                    break
            return None
        for m in self.tok.finditer(text):
            k = inside(m.start())
            if k:
                kept[k] += 1
            elif self.M[m.group(0)] != m.group(0):               # identity mode (a test): nothing changes
                out.append((m.start(), m.end(), m.group(0), self.M[m.group(0)], "name", m.group(0)))
        if self.land_rx:
            for m in self.land_rx.finditer(text):
                k = inside(m.start())
                if k:
                    kept[k] += 1
                    continue
                if self.land_new(m.group(0)) == m.group(0):
                    continue
                w = re.search(r"[A-Za-z0-9_.]*$", text[max(0, m.start() - 80):m.start()]).group(0) + m.group(0)
                out.append((m.start(), m.end(), m.group(0), self.land_new(m.group(0)), "land", w))
        return sorted(out), kept

    def sub(self, s):
        """The rule applied to a string (keep spans respected)."""
        if not self.tok.search(s) and not (self.land_rx and self.land_rx.search(s)):
            return s
        hs, _ = self.hits(s)
        for a, b, old, new, rule, w in reversed(hs):
            s = s[:a] + new + s[b:]
        return s

    def land_word_ok(self, w):
        """A changed land word must be a listed land type (or an abbreviated mention `_<abbr>.yaml`
        after the full name in the same sentence)."""
        w = w.lstrip(".")
        return w.startswith("_") or w in self.lands


def load_decisions():
    if not (ROOT / DEC).is_file():
        die(f"no {DEC}")
    dec = yaml.safe_load(BR.read(DEC)) or {}
    for k in ("mapping", "main_boards", "land_abbreviations", "land_types", "keep_files", "keep_spans",
              "mapping_note"):
        if k not in dec:
            die(f"{DEC}: key {k} missing")
    M = {str(k): str(v) for k, v in dec["mapping"].items()}
    for o, n in M.items():
        if not re.fullmatch(NAME_RE, o) or not re.fullmatch(NAME_RE, n):
            die(f"{DEC}: mapping {o}: {n}: letters / digits / '_' only (no '-', '+', '.', ':' or space: variant / pair "
                f"/ file separators)")
    news = list(M.values())
    if len(set(news)) != len(news) or set(news) & set(M):
        die(f"{DEC}: new names must be unique and differ from the old ones")
    for n in news:
        for o in M:
            if re.search(rf"(?<![A-Za-z0-9]){re.escape(o)}(?![A-Za-z0-9])", n):
                die(f"{DEC}: the new name {n} holds the old name {o} (a re-run would rename it again)")
    for n in news + list(M):
        if n in (dec.get("main_boards") or []):
            die(f"{DEC}: {n} is a main board's name")
    ab = {str(k): str(v) for k, v in dec["land_abbreviations"].items()}
    for a, b in ab.items():
        if b not in M:
            die(f"{DEC}: land_abbreviations {a}: {b} is not an old board name")
    for k, v in (dec.get("land_types") or {}).items():
        m = re.fullmatch(r"(.+)_([A-Za-z0-9]+)", str(k))
        if not m or m.group(2) not in ab or str(v) != f"{m.group(1)}_{M[ab[m.group(2)]]}":
            die(f"{DEC}: land_types {k}: {v}: want <name>_<abbr> -> <name>_<new board name>")
    return dec


# =========================================================================================== edits / read-back
def apply_inserts(text, inserts):
    lines = text.split("\n")
    for ins in sorted(inserts, key=lambda q: q["after"], reverse=True):
        lines[ins["after"]:ins["after"]] = list(ins["lines"])
    return "\n".join(lines)


def apply_entry(text, entry):
    """A plan entry's changes and inserts applied to a text (raises ValueError when a change is not at its place)."""
    return apply_inserts(BR.apply_changes(text, entry.get("changes") or []), entry.get("inserts") or [])


def code_tokens(text):
    """Python tokens that are not strings / comments (the code itself)."""
    skip = {tokenize.STRING, tokenize.COMMENT, tokenize.NL, tokenize.NEWLINE}
    for n in ("FSTRING_MIDDLE",):
        if hasattr(tokenize, n):
            skip.add(getattr(tokenize, n))
    return [(t.type, t.string) for t in tokenize.generate_tokens(io.StringIO(text).readline) if t.type not in skip]


def yaml_check(old, new, R):
    """'' when new has old's structure and every scalar (keys too) equals the rule applied to its old value."""
    try:
        a, b = yaml.compose(old), yaml.compose(new)
    except yaml.YAMLError as e:
        return f"not YAML: {str(e).splitlines()[0]}"
    if a is None or b is None:
        return "" if a is b else "empty file"

    def rec(x, y):
        if type(x) is not type(y):
            return f"line {x.start_mark.line + 1}: node kind changed"
        if isinstance(x, yaml.ScalarNode):
            want = R.sub(str(x.value))
            if y.value != want or x.tag != y.tag:
                return f"line {x.start_mark.line + 1}: {x.value[:60]!r} became {y.value[:60]!r}, want {want[:60]!r}"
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


def verify(kind, old, new, entry, R):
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
    if apply_inserts(mid, inserts) != new:
        return "the changes and inserts do not give the planned text"
    if inserts and kind != "md":
        return "inserts in a file that is not a doc"
    if kind == "yaml":
        return yaml_check(old, new, R)
    if kind == "py":
        try:
            ast.parse(new)
        except SyntaxError as e:
            return f"not Python: {e}"
        try:
            if code_tokens(old) != code_tokens(new):
                return "the code changed (only strings / comments may)"
        except (tokenize.TokenError, IndentationError) as e:
            return f"tokenize: {e}"
    return ""


def kind_of(path):
    return "yaml" if path.endswith((".yaml", ".yml")) else "py" if path.endswith(".py") else \
        "md" if path.endswith(".md") else "text"


def eol_of(text):
    return "crlf" if "\r\n" in text else "lf"


# =========================================================================================== planner
class Planner:
    def __init__(self, dec):
        self.dec = dec
        self.R = Rules(dec)
        self.files = BR.tracked()
        self.fileset = set(self.files)
        self.problems, self.done = [], []
        self.moves = []                 # {rule, from, to, kind, files, ignored}
        self.fmap = {}                  # BASE path -> path after the moves
        self.entries = {}               # BASE path -> plan entry
        self.kept = Counter()           # keep span name -> tokens kept
        self.kept_files = Counter()     # keep file class -> tokens
        self.kept_file_n = Counter()
        self.lands = Counter()          # land word -> count
        self.long_lines = []            # (file, line, length) lines that grow past 120 columns
        self.rule_files = defaultdict(set)

    def problem(self, m):
        self.problems.append(m)

    # ------------------------------------------------------------------ paths
    def new_path(self, rel):
        """A BASE path's place after the moves (folder moves, then the file's own name)."""
        if rel in self.fmap:
            return self.fmap[rel]
        return rel

    def path_target(self, rel):
        """Where a tracked path should end: the board folder's new name + (unless kept) the rule on the rest."""
        top, _, rest = rel.partition("/")
        if rest and top in self.R.M:
            return self.R.M[top] + "/" + rest      # names inside a board folder: reviews only (kept)
        if self.R.keep_file(rel):
            return rel
        return self.R.sub(rel)

    # ------------------------------------------------------------------ moves
    def plan_moves(self):
        for o, n in self.R.M.items():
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
                    if not self.R.keep_file(f) and self.R.sub(rest) != rest:
                        self.problem(f"{f}: an old name inside a board folder's file name (not a review): a second "
                                     f"move would be needed (not planned)")
            elif any(f.startswith(n + "/") for f in self.files):
                self.done.append(f"MV-board {o} -> {n}: done already")
            else:
                self.problem(f"MV-board: neither {o}/ nor {n}/ holds tracked files")
        for f in self.files:
            if f in self.fmap:
                continue
            t = self.path_target(f)
            if t == f:
                continue
            if t in self.fileset or (ROOT / t).exists():
                self.problem(f"MV-file: {t} exists already ({f} not moved)")
                continue
            self.moves.append({"rule": "MV-file", "from": f, "to": t, "kind": "file", "files": 1})
            self.fmap[f] = t
            self.rule_files["MV-file"].add(f)
        news = Counter(self.fmap.values())
        for t, c in news.items():
            if c > 1:
                self.problem(f"moves: {c} files go to {t}")

    # ------------------------------------------------------------------ edits
    def plan_edits(self):
        note = self.dec.get("mapping_note") or {}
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
                n = len(self.R.tok.findall(text)) + (len(self.R.land_rx.findall(text)) if self.R.land_rx else 0)
                if n:
                    self.kept_files[why] += n
                    self.kept_file_n[why] += 1
                continue
            hs, kept = self.R.hits(text)
            self.kept.update(kept)
            kind = kind_of(here)
            changes = []
            starts = BR.line_starts(text)
            bad_land = [w for a, b, o, nn, r, w in hs if r == "land" and not self.R.land_word_ok(w)]
            if bad_land:
                self.problem(f"{here}: land name(s) not in {DEC} land_types: {sorted(set(bad_land))[:4]}: file not "
                             f"planned")
                continue
            for a, b, o, nn, r, w in hs:
                ln, col = BR.line_col(starts, a)
                changes.append({"line": ln, "col": col, "old": o, "new": nn, "rule": r,
                                "what": w if r == "land" else f"{o} -> {nn}"})
                if r == "land":
                    self.lands[w] += 1
            if kind == "md" and changes:
                changes += self.keep_columns(text, starts, changes)
            for c in self.dec.get("code") or []:
                if str(c.get("file")) == here:
                    cc = self.code_change(text, c)
                    if cc:
                        changes.append(cc)
            inserts = []
            if kind == "md" and changes:
                inserts = self.note_insert(text, here, note)
            if not changes and not inserts:
                continue
            self.add_entry(here, text, kind, changes, inserts)

    def keep_columns(self, text, starts, changes):
        """In a fenced code block of a doc: the next run of 2+ spaces after a longer name gives up the growth."""
        out = []
        lines = text.split("\n")
        fenced, inside = set(), False
        for i, s in enumerate(lines):
            if s.lstrip().startswith("```"):
                inside = not inside
            elif inside:
                fenced.add(i + 1)
        by = defaultdict(list)
        for c in changes:
            if c["line"] in fenced:
                by[c["line"]].append(c)
        for ln, cs in by.items():
            s = lines[ln - 1]
            cs = sorted(cs, key=lambda c: c["col"])
            grow = 0
            for k, c in enumerate(cs):
                grow += len(c["new"]) - len(c["old"])
                e = c["col"] + len(c["old"])
                nxt = cs[k + 1]["col"] if k + 1 < len(cs) else len(s.rstrip("\r"))
                for m in re.finditer(r" {2,}", s[e:nxt]):
                    if grow <= 0:
                        break
                    take = min(grow, len(m.group(0)) - 1)
                    if take > 0:
                        out.append({"line": ln, "col": e + m.start(), "old": " " * take, "new": "",
                                    "rule": "keep-column", "what": "keep the column (code block)"})
                        grow -= take
        return out

    def code_change(self, text, c):
        lines = text.split("\n")
        ln = int(c["line"])
        if not 1 <= ln <= len(lines) or lines[ln - 1].count(str(c["old"])) != 1:
            self.problem(f"{DEC} code {c}: not found exactly once in its line")
            return None
        return {"line": ln, "col": lines[ln - 1].index(str(c["old"])), "old": str(c["old"]), "new": str(c["new"]),
                "rule": "C-code", "what": f"{c['file']}:{ln}"}

    def note_insert(self, text, here, note):
        if not note.get("text"):
            return []
        lines = text.split("\n")
        if any(re.match(r"> 2026-12-12: the sensor boards were renamed", s) for s in lines[:40]):
            self.done.append(f"note {here}: there already")
            return []
        after = None
        rx = re.compile(str(note.get("after") or r"^\Z.")) if note.get("after") else None
        for i, s in enumerate(lines[:40]):
            if rx and rx.search(s.rstrip("\r")):
                j = i
                while j + 1 < len(lines) and lines[j + 1].startswith(">"):
                    j += 1
                after = j + 1
                break
        if after is None:
            if not lines or not lines[0].startswith("#"):
                self.problem(f"{here}: no title line and no A-D note: mapping note not planned")
                return []
            after = 1
        cr = "\r" if lines[after - 1].endswith("\r") else ""
        w = int(note.get("width") or 118)
        body = textwrap.wrap(" ".join(str(note["text"]).split()), width=w - 2, break_long_words=False,
                             break_on_hyphens=False)
        return [{"after": after, "lines": [cr] + [f"> {x}{cr}" for x in body]}]

    def add_entry(self, here, text, kind, changes, inserts):
        changes.sort(key=lambda c: (c["line"], c["col"]))
        for p, q in zip(changes, changes[1:]):
            if p["line"] == q["line"] and q["col"] < p["col"] + len(p["old"]):
                self.problem(f"{here} line {p['line']}: overlapping changes: file not planned")
                return
        entry = {"path": self.new_path(here), "base": here, "here": here, "kind": kind, "sha256": BR.sha(text),
                 "eol": eol_of(text), "changes": changes, "inserts": inserts}
        try:
            new = apply_entry(text, entry)
        except ValueError as e:
            self.problem(f"{here}: {e}: file not planned")
            return
        err = verify(kind, text, new, entry, self.R)
        if err:
            self.problem(f"{here}: read-back failed ({err}): file not planned")
            return
        entry["sha256_after"] = BR.sha(new)
        entry["rules"] = dict(Counter(c["rule"] for c in changes) + Counter({"note": len(inserts)}))
        entry["_new"] = new
        entry["_old"] = text
        for r in entry["rules"]:
            self.rule_files[r].add(here)
        ol, nl = text.split("\n"), new.split("\n") if not inserts else BR.apply_changes(text, changes).split("\n")
        for c in {c["line"] for c in changes}:
            a, b = len(ol[c - 1].rstrip("\r")), len(nl[c - 1].rstrip("\r"))
            if b > 120 >= a:
                self.long_lines.append((here, c, b))
        self.entries[here] = entry


# =========================================================================================== residual scan
class Scan:
    """Old names / land abbreviations in a tree (path, text, base): kept classes counted, the rest listed; and the
    keep-span forms with a NEW name (a kept reference that was renamed after all) listed."""

    def __init__(self, R):
        self.R = R
        self.kept = Counter()
        self.listed = []
        self.renamed_kept = []

    def scan(self, path, text, base=None):
        why = self.R.keep_file(base or path) or self.R.keep_file(path)
        if why:
            n = len(self.R.tok.findall(text))
            if n:
                self.kept[f"file: {why}"] += n
            return
        hs, kept = self.R.hits(text)
        for k, n in kept.items():
            self.kept[f"span: {k}"] += n
        starts = BR.line_starts(text)
        for a, b, o, nn, r, w in hs:
            ln, col = BR.line_col(starts, a)
            e = starts[ln] - 1 if ln < len(starts) else len(text)
            self.listed.append({"file": path, "line": ln, "col": col, "rule": r, "token": w,
                                "text": text[starts[ln - 1]:e].strip()[:200]})
        for a, b, name in ([] if self.R.identity else self.R.keep_spans(text, new=True)):
            if self.R.tok_new.search(text, a, b):
                ln, col = BR.line_col(starts, a)
                self.renamed_kept.append({"file": path, "line": ln, "span": name, "text": text[a:b][:160]})


def run_scan(R, tree):
    sc = Scan(R)
    for path, text, base in tree:
        sc.scan(path, text, base)
    return sc


def text_files(paths):
    return [p for p in paths if Path(p).suffix.lower() in TEXT_EXT or Path(p).name == ".gitignore"]


# =========================================================================================== dry run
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
    sc = run_scan(P.R, tree)
    cand = candidates(P.R, P.files)
    write_plan(P, sc, base, d, cand)


def candidates(R, files):
    """Emitted scalars (tools/board_rename.py EMITTED places) that name a sensor board: by name (changed by the plan,
    with the text width growth) and by the words full / half (N4: listed only); doc lines with full / half board
    wording (info)."""
    fh = re.compile(r"(?i)\b(full|half)\b")
    board_words = re.compile(r"(?i)\b(boards?|sensor|S206|S304|206|304|die|27)\b")
    named, words, docs = [], [], []
    for f in files:
        if R.keep_file(f):
            continue
        if f.endswith(".yaml"):
            em = [re.compile(kp) for fr, kp in BR.EMITTED if re.search(fr, f)]
            if not em:
                continue
            try:
                sc = BR.scalars(BR.read(f))
            except yaml.YAMLError:
                continue
            for path, node, is_key in sc:
                ps = BR.path_str(path)
                if is_key or not any(rx.fullmatch(ps) for rx in em):
                    continue
                v = str(node.value)
                nv = R.sub(v)
                if nv != v:
                    named.append({"file": f, "at": ps, "old": v, "new": nv, "w_old": BR.text_w(v),
                                  "w_new": BR.text_w(nv)})
                if fh.search(v) and board_words.search(v):
                    words.append({"file": f, "at": ps, "text": v})
        elif f.endswith(".md"):
            for i, s in enumerate(BR.read(f).split("\n")):
                if re.search(r"(?i)\b(full|half)[ -](sensor )?boards?\b|\b(S206|S304) (full|half)\b|the (full|half)s\b",
                             s):
                    docs.append({"file": f, "line": i + 1, "text": s.strip()[:200]})
    return {"named": named, "words": words, "docs": docs}


def write_plan(P, sc, base, dirty_, cand):
    out = ROOT / OUT_DIR
    out.mkdir(parents=True, exist_ok=True)
    ent = [{k: v for k, v in e.items() if not k.startswith("_") and k != "here"} for e in P.entries.values()]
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
        "kept": {"spans": dict(P.kept.most_common()), "files": dict(P.kept_files.most_common()),
                 "files_n": dict(P.kept_file_n)},
        "lands": dict(P.lands.most_common()),
        "residual": {"listed": len(sc.listed), "renamed_kept": len(sc.renamed_kept), "kept": dict(sc.kept)},
    }
    with open(out / "plan.yaml", "w", encoding="utf-8", newline="\n") as fh:
        yaml.safe_dump(plan, fh, sort_keys=False, allow_unicode=True, width=200)
    (out / "plan.md").write_text(plan_md(P, sc, plan, cand), encoding="utf-8", newline="\n")
    print(f"plan: {OUT_DIR}/plan.yaml + plan.md (BASE {base[:7]})")
    if dirty_:
        print(f"  WARNING: {len(dirty_)} tracked changes in the tree ({dirty_[:3]}): commit them, then make the dry run "
              f"again (the apply modes refuse a dirty tree / another BASE)")
    for r in RULES:
        c = plan["counts"][r]
        print(f"  {r:11s} {c['planned']:6d} planned ({c['lines']} lines, {c['files']} files)")
    print(f"  edits: {len(edits)} files, docs: {len(docs)} files; kept tokens: spans {sum(P.kept.values())}, whole "
          f"files {sum(P.kept_files.values())}")
    print(f"  problems: {len(P.problems)}; done already: {len(P.done)}; residual hits: {len(sc.listed)}; kept forms "
          f"renamed: {len(sc.renamed_kept)}")
    for p in P.problems:
        print("  PROBLEM:", p)


def plan_md(P, sc, plan, cand):
    o = []
    w = o.append
    w("# Sensor-board rename: the dry-run plan (tools/sensor_rename.py)\n")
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
    groups = Counter()
    for e in P.entries.values():
        g = e["base"].split("/")[0] if "/" in e["base"] else "(root)"
        groups[g] += len(e["changes"])
    w("Changes per top folder: " + ", ".join(f"{g} {n}" for g, n in groups.most_common()) + ".\n")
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
    w("Tokens inside keep spans (sensors.yaml keep_spans):\n")
    for k, n in P.kept.most_common():
        w(f"- {k}: {n}")
    w("\nWhole files (sensors.yaml keep_files):\n")
    for k, n in P.kept_files.most_common():
        w(f"- {k}: {n} tokens in {P.kept_file_n[k]} files")
    w("\nLand names changed (rule `land`): " + ", ".join(f"`{k}` {n}" for k, n in P.lands.most_common()) + ".\n")
    mains = sorted({e["base"] for e in P.entries.values() if e["base"].split("/")[0] in P.R.mains})
    w("Main-board files edited (their schematics / fab staleness, see the report): " +
      (", ".join(f"`{x}`" for x in mains) or "none") + ".\n")
    if P.long_lines:
        w(f"Lines that grow past 120 columns ({len(P.long_lines)}): " +
          ", ".join(f"`{f}:{ln}` ({n})" for f, ln, n in P.long_lines[:40]) + (" ..." if len(P.long_lines) > 40 else "")
          + "\n")
    w("## Moves (--apply-moves)\n")
    w("| Rule | From | To | Files | Ignored files moving along |\n|---|---|---|---|---|")
    for m in P.moves:
        w(f"| {m['rule']} | `{m['from']}` | `{m['to']}` | {m['files']} | {len(m.get('ignored') or [])} |")
    w("")
    w("## Emitted texts that change (N4; KiCad 10 stroke font at 1.27 mm, growth in mm)\n")
    w("| File | At | Growth mm | New text |\n|---|---|---|---|")
    for c in sorted(cand["named"], key=lambda c: c["w_new"] - c["w_old"], reverse=True):
        w(f"| `{c['file']}` | {c['at']} | {round(c['w_new'] - c['w_old'], 2)} | {c['new'][:160]} |")
    w("")
    w(f"Emitted texts naming a sensor board by the words full / half (N4, not changed): {len(cand['words'])}\n")
    for c in cand["words"]:
        w(f"- `{c['file']}` {c['at']}: {c['text'][:200]}")
    w(f"\nDoc lines with full / half board wording (info, not changed): {len(cand['docs'])}\n")
    for c in cand["docs"]:
        w(f"- `{c['file']}:{c['line']}`: {c['text'][:200]}")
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
    w(f"Hits outside the kept classes: {len(sc.listed)}\n")
    for h in sc.listed[:200]:
        w(f"- `{h['file']}:{h['line']}` [{h['rule']} {h['token']}]: `{h['text'][:200]}`")
    w(f"\nKept forms holding a NEW name (a kept reference renamed after all): {len(sc.renamed_kept)}\n")
    for h in sc.renamed_kept[:100]:
        w(f"- `{h['file']}:{h['line']}` [{h['span']}]: `{h['text']}`")
    return "\n".join(o) + "\n"


# =========================================================================================== apply
def apply_files(entries, mode, R):
    news = []
    for e in entries:
        p = e["path"]
        if not (ROOT / p).is_file():
            die(f"--{mode}: {p} not found (moves done and committed?)")
        t = BR.read(p)
        if BR.sha(t) != e["sha256"]:
            die(f"--{mode}: {p} differs from the plan (sha256): made from another state; make a new dry run")
        try:
            new = apply_entry(t, e)
        except ValueError as x:
            die(f"--{mode}: {p}: {x}")
        if BR.sha(new) != e["sha256_after"]:
            die(f"--{mode}: {p}: the plan's changes do not give the planned text (sha256)")
        err = verify(e["kind"], t, new, e, R)
        if err:
            die(f"--{mode}: {p}: read-back failed: {err}")
        news.append((e, t, new))
    for e, t, new in news:
        BR.write_atomic(e["path"], new)
    bad = 0
    for e, t, new in news:
        back = BR.read(e["path"])
        ok = BR.sha(back) == e["sha256_after"] and not verify(e["kind"], t, back, e, R)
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
    R = Rules(load_decisions())
    tree = [(p, BR.read(p), p) for p in text_files(BR.tracked())]
    sc = run_scan(R, tree)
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
    R = Rules(load_decisions())
    c = candidates(R, BR.tracked())
    print(f"# emitted scalars naming a sensor board (changed by the plan): {len(c['named'])}")
    for x in c["named"]:
        print(f"- {{file: {x['file']}, at: {x['at']}, growth_mm: {round(x['w_new'] - x['w_old'], 2)}}}  # {x['new'][:140]}")
    print(f"# emitted scalars with the words full / half (N4, not changed): {len(c['words'])}")
    for x in c["words"]:
        print(f"- {{file: {x['file']}, at: {x['at']}}}  # {x['text'][:160]}")
    print(f"# doc lines with full / half board wording (info): {len(c['docs'])}")
    for x in c["docs"]:
        print(f"- {x['file']}:{x['line']}: {x['text'][:160]}")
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
    ap.add_argument("--out", help="--scan: write the listed hits as YAML to this file")
    a = ap.parse_args()
    if a.apply_moves:
        sys.exit(BR.apply_moves(load_plan(a.apply_moves)))
    if a.apply_edits or a.apply_docs:
        mode = "apply-edits" if a.apply_edits else "apply-docs"
        plan = load_plan(a.apply_edits or a.apply_docs)
        BR.check_tree(plan, mode)
        sys.exit(apply_files(plan["edits"] if a.apply_edits else plan["docs"], mode, Rules(load_decisions())))
    if a.scan:
        return scan_tree(a)
    if a.text_candidates:
        return text_candidates(a)
    dry_run(a)


if __name__ == "__main__":
    main()
