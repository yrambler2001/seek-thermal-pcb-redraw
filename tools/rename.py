"""rename.py BOARD [--nets MAP.yaml] [--refs MAP.yaml] [--parts MAP.yaml] [--dry-run] [--dir DIR] [--diff FILE]
-- rename nets and / or refs in ALL of a board's decision files, in place, keeping each file's text as it is;
--parts sets the parts' fields (value, mpn, manufacturer, replacement_mpn, replacement_manufacturer, datasheet,
description) in the parts files.

The maps (schematic stage, 2026-12-04): `{OLD: NEW}` (one per line; a list of one-pair mappings also works). A ref
whose designator is PRINTED (a labels/*.yaml entry without `hide: true`) is renamed only when its map entry says so:
`OLD: {ref: NEW, printed: true}` (the silk text then changes too); otherwise it is reported and left.

Every name is replaced only where the decision files hold that kind of name (exact tokens: net CLK0 never touches
CLK01; a ref R3 never touches R30 or a BGA ball C3):
  net  nets.yaml net; tracks/** net; vias net; zones net; rules / rules/*.yaml and variants add_rules conditions:
       the quoted name in `A.NetName == '...'` / `B.NetName != '...'`
  ref  parts ref; labels ref; variants mask ref; fab.yaml assembly not_placed; a pad name REF.NUM (a real pad of the
       board) in nets.yaml pads, track paths, zone / graphic points and holes, joins / teardrops at, exclusions item
       (also in variants: track_paths, zones, graphics, exclusions); conditions: `memberOfFootprint('...')`,
       `Reference == '...'`
Notes (`note`, `source`) keep their history as written (never changed, only counted). Any other place where an old
name appears (an unknown key, a free text such as fab.yaml notes or a footprint description, a condition literal
of another kind) is REPORTED and not changed. Generated names follow by themselves (a part's own library variant
`<land type>__<ref>`, the mask polygons `mask xy REF.NUM`).

--parts MAP.yaml: `- {ref: C8, value: 100nF, description: "Capacitor ..."}` per part (only the keys that change;
null removes the key; the ref as before or after --refs). A key the entry has gets its new value in its own style;
a new key goes after the last of ref, fp, side, at, rot, value, mpn, manufacturer, replacement_mpn,
replacement_manufacturer, datasheet, description before it (so before `note`; decisions.PART_FIELDS' order: a
replacement part's keys right after manufacturer); one-line entries only.

Each file is edited in place (only the changed scalars' characters; line ends, quotes, comments and the one-line
style stay), then read again: its structure must be the same and exactly the planned values changed (parts files
after --parts: every entry as before except the planned fields), else the file is not written. Every changed line is listed. --dry-run: list only, write nothing. --dir: edit a copy of the
board folder instead (tests); --diff FILE: a unified diff of all changes. Nothing is decided here: the maps decide.
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

import yaml

import decisions
import fa
import paths

NOTE_KEYS = {"note", "source"}
PART_KEYS = ["value"] + [k for k, _ in decisions.PART_FIELDS]  # --parts: the part fields it sets (in this order)
NAME_CHARS = r"A-Za-z0-9_+\-~/{}"  # characters a net name may hold: a token ends where they end

# where whole-scalar names live: (file kind, key path) -> "net" | "ref" | "pad"; '[]' = any list item
PLACES = {
    ("nets", ("[]", "net")): "net",
    ("tracks", ("[]", "net")): "net",
    ("vias", ("[]", "net")): "net",
    ("zones", ("[]", "net")): "net",
    ("parts", ("[]", "ref")): "ref",
    ("labels", ("[]", "ref")): "ref",
    ("variants", ("mask", "[]", "ref")): "ref",
    ("fab", ("assembly", "not_placed", "[]")): "ref",
    ("nets", ("[]", "pads", "[]")): "pad",
    ("tracks", ("[]", "path", "[]")): "pad",
    ("zones", ("[]", "pts", "[]")): "pad",
    ("zones", ("[]", "holes", "[]", "[]")): "pad",
    ("graphics", ("[]", "holes", "[]", "[]")): "pad",
    ("joins", ("[]", "at")): "pad",
    ("teardrops", ("[]", "at")): "pad",
    ("exclusions", ("[]", "item")): "pad",
    ("variants", ("track_paths", "[]", "path", "[]")): "pad",
    ("variants", ("zones", "[]", "pts", "[]")): "pad",
    ("variants", ("zones", "[]", "holes", "[]", "[]")): "pad",
    ("variants", ("graphics", "[]", "holes", "[]", "[]")): "pad",
    ("variants", ("exclusions", "[]", "item")): "pad",
}
CONDITIONS = {("rules", ("[]", "condition")), ("variants", ("add_rules", "[]", "condition"))}
# places that hold other kinds of names (pad numbers, land types, ids): never names of nets or refs
OTHER = {("footprints", ("pads", "[]", "num")), ("footprints", ("name",)), ("parts", ("[]", "fp")),
         ("variants", ("pads", "[]", "fp")), ("variants", ("pads", "[]", "pad")), ("variants", ("mask", "[]", "fp")),
         ("variants", ("mask", "[]", "pads", "[]"))}
NET_LIT = re.compile(r"(\b[AB]\.NetName\s*(?:==|!=)\s*)'([^']*)'")
REF_LIT = re.compile(r"(\b[AB]\.memberOfFootprint\(\s*'|\b[AB]\.Reference\s*(?:==|!=)\s*')([^']*)(')")
ANY_LIT = re.compile(r"'([^']*)'")


def read(f):
    """A file's text exactly as stored (line ends kept)."""
    with open(f, encoding="utf-8", newline="") as fh:
        return fh.read()


def kind_of(rel: str) -> str:
    """decisions-relative path -> file kind: nets, tracks, vias, zones, rules, variants, fab, ... (KIND.yaml and
    KIND/**.yaml are the same kind)."""
    first = rel.split("/")[0]
    return first[:-5] if first.endswith(".yaml") else first


def load_map(path, kind):
    """A rename map {OLD: NEW} (or a list of one-pair mappings) -> {old: (new, printed)}; refuses duplicates."""
    text = Path(path).read_text(encoding="utf-8")
    node = yaml.compose(text)
    pairs = []
    if node is None:
        return {}
    if isinstance(node, yaml.MappingNode):
        pairs = node.value
    elif isinstance(node, yaml.SequenceNode):
        for it in node.value:
            if not isinstance(it, yaml.MappingNode):
                fa.die(f"{path}: a list entry must be a one-pair mapping {{OLD: NEW}}")
            pairs += it.value
    else:
        fa.die(f"{path}: a rename map is a mapping {{OLD: NEW}}")
    out = {}
    for k, v in pairs:
        old = str(yaml.safe_load(yaml.serialize(k)))
        val = yaml.safe_load(yaml.serialize(v))
        printed = False
        if isinstance(val, dict):
            if kind != "ref" or set(val) - {"ref", "printed", "note"} or "ref" not in val:
                fa.die(f"{path}: {old}: a mapping value is {{ref: NEW, printed: true}} (refs only)")
            printed, val = bool(val.get("printed")), val["ref"]
        if old in out:
            fa.die(f"{path}: {old} is given twice")
        out[old] = (str(val), printed)
    return out


def plain_ok(s: str) -> bool:
    """True if s can stay an unquoted YAML scalar (flow list, flow mapping and block contexts) and reads back as s."""
    if not s or s != s.strip() or "\n" in s:
        return False
    try:
        return (yaml.safe_load(f"[{s}]") == [s] and yaml.safe_load(f"{{k: {s}}}") == {"k": s}
                and yaml.safe_load(f"- {s}") == [s])
    except yaml.YAMLError:
        return False


def quote(node, new):
    """The new value written in the scalar's own style (plain if it can stay plain, else double quotes)."""
    if node.style == "'":
        return "'" + new.replace("'", "''") + "'"
    if node.style is None and plain_ok(new):
        return new
    return json.dumps(new, ensure_ascii=False)


def walk(node, path, out, is_key=False):
    """All scalar nodes with their key path ('[]' for list items); mapping keys flagged."""
    if isinstance(node, yaml.MappingNode):
        for k, v in node.value:
            walk(k, path, out, is_key=True)
            walk(v, path + (str(k.value),), out)
    elif isinstance(node, yaml.SequenceNode):
        for v in node.value:
            walk(v, path + ("[]",), out)
    elif isinstance(node, yaml.ScalarNode):
        out.append((path, node, is_key))


def scalars(text):
    out = []
    walk(yaml.compose(text), (), out)
    return out


class Renamer:
    def __init__(self, board, bdir, nets_map, refs_map):
        self.board, self.dir = board, bdir
        self.ddir = bdir / "decisions"
        rel = bdir.resolve().relative_to(fa.ROOT.resolve()).as_posix()
        self.D = decisions.Design(rel)
        self.nets = {str(n["net"]) for n in self.D.nets}
        self.refs = {str(p["ref"]) for p in self.D.parts}
        self.pads = set(self.D.pad_index)
        self.report = []      # problems / refusals / unknown places
        self.skipped = []     # schematic decision files (never renamed)
        self.texts = []       # free-text mentions (not changed)
        self.notes = Counter()
        self.net_map = self._check_nets(nets_map or {})
        self.ref_map = self._check_refs(refs_map or {})
        self.edits = defaultdict(list)  # rel -> [(start, end, new source, node, new value, what)]

    # ---- the maps against the board -----------------------------------------------------------------------
    def _settle(self, ok, have, what):
        """Drop renames whose new name is one the board keeps (two items would share it), until none is left (a
        refused rename can make another one a merge)."""
        while True:
            keep = have - set(ok)
            bad = [o for o, n in ok.items() if n in keep]
            if not bad:
                return ok
            for o in bad:
                self.report.append(f"{what} {o} -> {ok[o]}: {ok[o]} is a {what} of the board already, kept by the "
                                   f"map (two would share the name): skipped")
                del ok[o]

    def _check_nets(self, m):
        ok = {}
        targets = Counter(new for new, _ in m.values())
        for old, (new, _) in m.items():
            if old == new:
                continue
            if old not in self.nets:
                self.report.append(f"net {old}: not a net of {self.board} (nets.yaml): skipped")
            elif not new or re.search(r"[\s'\"]", new):
                self.report.append(f"net {old} -> {new!r}: a net name without spaces or quotes is needed: skipped")
            elif targets[new] > 1:
                self.report.append(f"net {old} -> {new}: {targets[new]} nets would get this name: skipped")
            else:
                ok[old] = new
        return self._settle(ok, self.nets, "net")

    def _check_refs(self, m):
        ok = {}
        targets = Counter(new for new, _ in m.values())
        printed = {str(e["ref"]) for e in self.D.labels if not e.get("hide")}
        for old, (new, may_print) in m.items():
            if old == new:
                continue
            if old not in self.refs:
                self.report.append(f"ref {old}: not a part of {self.board}: skipped")
            elif not re.fullmatch(r"[A-Za-z][A-Za-z0-9_]*", new):
                self.report.append(f"ref {old} -> {new!r}: a ref is letters, digits, '_' (no '.'): skipped")
            elif targets[new] > 1:
                self.report.append(f"ref {old} -> {new}: {targets[new]} parts would get this ref: skipped")
            elif old in printed and not may_print:
                self.report.append(f"ref {old} -> {new}: {old} is PRINTED on the board (labels, not hidden): left "
                                   f"(write `{old}: {{ref: {new}, printed: true}}` to rename it and its silk text)")
            else:
                ok[old] = new
        return self._settle(ok, self.refs, "ref")

    # ---- planning ---------------------------------------------------------------------------------------------
    def files(self):
        out = []
        for f in sorted(self.ddir.rglob("*.yaml")):
            rel = f.relative_to(self.ddir).as_posix()
            if rel.split("/")[0] == "schematic":
                # schematic decisions are skipped on purpose: labels hold the bare names, KiCad derives the net
                # names (/<sheet>/NAME, Net-(..)) that a schematic sync renames the PCB to (13a)
                self.skipped.append(rel)
                continue
            out.append((rel, f))
        return out

    def plan(self):
        for rel, f in self.files():
            text = read(f)
            try:
                sc = scalars(text)
            except yaml.YAMLError as e:
                self.report.append(f"{rel}: not readable as YAML, not changed ({str(e).splitlines()[0]})")
                continue
            kind = kind_of(rel)
            for path, node, is_key in sc:
                self._scalar(rel, text, kind, path, node, is_key)

    def _add(self, rel, text, node, new_src, new_val, what):
        self.edits[rel].append((node.start_mark.index, node.end_mark.index, new_src, node, new_val, what))

    def _pad(self, v):
        """A pad name REF.NUM of a renamed ref -> the new pad name, else None."""
        if "." not in v:
            return None
        r, n = v.split(".", 1)
        if r in self.ref_map and v in self.pads:
            return f"{self.ref_map[r]}.{n}"
        return None

    def _scalar(self, rel, text, kind, path, node, is_key):
        v = node.value
        src = text[node.start_mark.index:node.end_mark.index]
        place = (kind, path)
        if path and path[-1] in NOTE_KEYS or any(p in NOTE_KEYS for p in path):
            if self._mentions(v):
                self.notes[rel.split("/")[0]] += 1
            return
        if is_key or place in OTHER:
            return
        what = PLACES.get(place)
        if what == "net" and v in self.net_map:
            self._add(rel, text, node, self._subst(node, src, v, self.net_map[v]), self.net_map[v],
                      f"net {v} -> {self.net_map[v]}")
            return
        if what == "ref" and v in self.ref_map:
            self._add(rel, text, node, self._subst(node, src, v, self.ref_map[v]), self.ref_map[v],
                      f"ref {v} -> {self.ref_map[v]}")
            return
        if what == "pad":
            new = self._pad(v)
            if new:
                self._add(rel, text, node, self._subst(node, src, v, new), new, f"pad {v} -> {new}")
                return
        if place in CONDITIONS:
            self._condition(rel, text, node, src, v)
            return
        hit = self._mentions(v)
        if hit:
            where = f"{rel} line {node.start_mark.line + 1} ({'.'.join(path) or 'top'})"
            if " " in v.strip():
                self.texts.append(f"{where}: a text mentions {', '.join(sorted(hit))}: not changed: {v[:120]!r}")
            else:
                self.report.append(f"{where}: {v!r} holds {', '.join(sorted(hit))} at a place this tool does not "
                                   f"know: not changed")

    @staticmethod
    def _subst(node, src, old, new):
        """The scalar's new source: the new value in the scalar's own style (plain stays plain where it can)."""
        return quote(node, new)

    def _mentions(self, v):
        """Old names that appear in v as whole tokens (refs also as REF.NUM)."""
        hit = set()
        for old, before in [(n, "") for n in self.net_map] + [(r, ".") for r in self.ref_map]:
            # a ref after a '.' is a pad number (U2.H1: ball H1 of U2), not the ref H1
            if old in v and re.search(rf"(?<![{NAME_CHARS}{before}]){re.escape(old)}(?![{NAME_CHARS}])", v):
                hit.add(old)
        return hit

    def _condition(self, rel, text, node, src, v):
        changes = []

        def net_sub(m, log=True):
            if m.group(2) in self.net_map:
                if log:
                    changes.append(f"net {m.group(2)} -> {self.net_map[m.group(2)]}")
                return f"{m.group(1)}'{self.net_map[m.group(2)]}'"
            return m.group(0)

        def ref_sub(m, log=True):
            if m.group(2) in self.ref_map:
                if log:
                    changes.append(f"ref {m.group(2)} -> {self.ref_map[m.group(2)]}")
                return f"{m.group(1)}{self.ref_map[m.group(2)]}{m.group(3)}"
            return m.group(0)

        new = REF_LIT.sub(ref_sub, NET_LIT.sub(net_sub, v))
        # literals not at a known place: reported (e.g. A.Name == 'X' is a zone's name, a wildcard pattern 'R*')
        known = {m.span(2): self.net_map for m in NET_LIT.finditer(v)}
        known.update({m.span(2): self.ref_map for m in REF_LIT.finditer(v)})
        for m in ANY_LIT.finditer(v):
            lit = m.group(1)
            if m.span(1) in known:
                # a wildcard (KiCad: * and ?) that matches an old name but not its new one, or the other way round
                if any(ch in lit for ch in "*?"):
                    rx = re.compile("".join(".*" if c == "*" else "." if c == "?" else re.escape(c) for c in lit))
                    odd = [o for o, n in known[m.span(1)].items() if bool(rx.fullmatch(o)) != bool(rx.fullmatch(n))]
                    if odd:
                        self.report.append(f"{rel} line {node.start_mark.line + 1}: wildcard {lit!r} matches "
                                           f"{', '.join(odd)} before the rename but not after (or the reverse): "
                                           f"not changed")
                continue
            if lit in self.net_map or lit in self.ref_map or self._pad(lit):
                self.report.append(f"{rel} line {node.start_mark.line + 1}: condition literal {lit!r} at a place this "
                                   f"tool does not know: not changed ({v[max(0, m.start() - 30):m.end() + 5]!r})")
        if new == v:
            return
        # in the scalar's own text: the same substitutions where the literal is written as is (double-quoted /
        # plain YAML: 'X'; single-quoted YAML: ''X''), else requoted
        if node.style in (None, '"'):
            s2 = REF_LIT.sub(lambda m: ref_sub(m, False), NET_LIT.sub(lambda m: net_sub(m, False), src))
        else:
            s2 = quote(node, new)
        self._add(rel, text, node, s2, new, "condition: " + ", ".join(changes))

    # ---- part fields (--parts) ----------------------------------------------------------------------------
    def _check_parts(self, entries):
        """--parts entries [{ref, value / mpn / manufacturer / replacement_mpn / replacement_manufacturer / datasheet /
        description: text or null}] -> {ref (after the ref renames): {key: text | None}}."""
        out = {}
        for i, e in enumerate(entries or []):
            if not isinstance(e, dict) or "ref" not in e:
                self.report.append(f"--parts entry {i + 1}: must be {{ref, <field>: text | null, ...}}: skipped")
                continue
            ref = self.ref_map.get(str(e["ref"]), str(e["ref"]))
            bad = set(e) - {"ref"} - set(PART_KEYS)
            if bad:
                self.report.append(f"--parts {e['ref']}: unknown key(s) {', '.join(sorted(bad))} (allowed: "
                                   f"{', '.join(PART_KEYS)}): those skipped")
            ch = {k: (None if e[k] is None else str(e[k])) for k in PART_KEYS if k in e}
            if any(v is not None and (not v.strip() or "\n" in v) for v in ch.values()):
                self.report.append(f"--parts {e['ref']}: a field is one line of text (null removes it): skipped")
                continue
            if ref not in {self.ref_map.get(r, r) for r in self.refs}:
                self.report.append(f"--parts {e['ref']}: not a part of {self.board}: skipped")
            elif ref in out:
                self.report.append(f"--parts {e['ref']}: given twice: the second entry skipped")
            elif ch:
                out[ref] = ch
        return out

    def _parts(self, texts, parts_map):
        """Field edits in the parts files (texts: rel -> [old text, new text], new = after the renames). A field
        that exists gets its new value in its own style; a new one is inserted after the last field before it in
        the order value, mpn, manufacturer, replacement_mpn, replacement_manufacturer, datasheet, description (or
        after rot); null removes `, key: value`."""
        done = set()
        for rel, f in self.files():
            if kind_of(rel) != "parts":
                continue
            if rel not in texts:
                t = read(f)
                texts[rel] = [t, t]
            text = texts[rel][1]
            root = yaml.compose(text)
            if not isinstance(root, yaml.SequenceNode):
                continue
            eds, want = [], {}
            for ent in root.value:
                if not isinstance(ent, yaml.MappingNode):
                    continue
                kv = {str(k.value): (k, v) for k, v in ent.value}
                ref = kv.get("ref", (None, None))[1]
                if ref is None or ref.value not in parts_map:
                    continue
                ref = ref.value
                done.add(ref)
                if not ent.flow_style:
                    self.report.append(f"{rel} line {ent.start_mark.line + 1}: {ref} is not a one-line entry: its "
                                       f"fields not changed")
                    continue
                keys = [str(k.value) for k, _ in ent.value]
                line = ent.start_mark.line + 1
                for k, new in sorted(parts_map[ref].items(), key=lambda kv_: PART_KEYS.index(kv_[0])):
                    if k in kv:
                        kn, vn = kv[k]
                        old = vn.value
                        if new is None:  # ', key: value' out (from the end of the item before it)
                            j = keys.index(k)
                            prev_end = ent.value[j - 1][1].end_mark.index
                            eds.append((prev_end, vn.end_mark.index, "", f"{ref} {k} removed (was {old!r})", line))
                        elif new != old or vn.tag != "tag:yaml.org,2002:str":
                            eds.append((vn.start_mark.index, vn.end_mark.index, quote(vn, new),
                                        f"{ref} {k} {old!r} -> {new!r}", line))
                    elif new is not None:  # inserted after the last key before it in the usual order
                        order = ["ref", "fp", "side", "at", "rot"] + PART_KEYS
                        before = [q for q in order[:order.index(k)] if q in kv]
                        after = kv[before[-1]][1] if before else ent.value[0][1]
                        txt = f", {k}: {new if plain_ok(new) and ' ' not in new else json.dumps(new, ensure_ascii=False)}"
                        eds.append((after.end_mark.index, after.end_mark.index, txt, f"{ref} {k} added {new!r}", line))
                want[ref] = parts_map[ref]
            if not eds:
                continue
            new_text = text
            # from the end; several keys inserted at one place keep the order they were planned in (PART_KEYS)
            for i, (s, e, t, _, _) in sorted(enumerate(eds), key=lambda q: (q[1][0], q[0]), reverse=True):
                new_text = new_text[:s] + t + new_text[e:]
            # read back: every entry as before except the planned fields
            a_, b_ = yaml.safe_load(text), yaml.safe_load(new_text)
            exp = []
            for ent in a_:
                ent = dict(ent)
                for k, v in want.get(str(ent.get("ref")), {}).items():
                    if v is None:
                        ent.pop(k, None)
                    else:
                        ent[k] = v
                exp.append(ent)
            if exp != b_:
                self.report.append(f"{rel}: the field edits do not read back as planned: fields NOT changed there")
                continue
            texts[rel][1] = new_text
            for s, e, t, what, line in sorted(eds, key=lambda q: q[0]):
                self.lines[(rel, line)].append(what)
        for ref in sorted(set(parts_map) - done):
            self.report.append(f"--parts {ref}: no entry found in the parts files: not changed")

    # ---- applying ---------------------------------------------------------------------------------------------
    def apply(self, write, diff_out=None, parts_map=None):
        bad_files = []
        texts = {}  # rel -> [old text, new text]
        self.lines = defaultdict(list)  # (rel, line) -> what changed
        n_vals = 0
        for rel in sorted(self.edits):
            text = read(self.ddir / rel)
            eds = sorted(self.edits[rel], key=lambda e: e[0])
            new = text
            for start, end, s2, node, val, what in reversed(eds):
                new = new[:start] + s2 + new[end:]
            # read back: the same structure, exactly the planned values changed
            err = verify(text, new, {(e[3].start_mark.index): e[4] for e in eds})
            if err:
                bad_files.append(rel)
                self.report.append(f"{rel}: the edited text does not read back as planned ({err}): file NOT changed")
                continue
            texts[rel] = [text, new]
            n_vals += len(eds)
            for start, end, s2, node, val, what in eds:
                self.lines[(rel, node.start_mark.line + 1)].append(what)
        if parts_map:
            n0 = sum(len(w) for w in self.lines.values())
            self._parts(texts, parts_map)
            n_vals += sum(len(w) for w in self.lines.values()) - n0
        for (rel, ln), whats in sorted(self.lines.items()):
            c = Counter(whats)
            print(f"  {rel}:{ln}: " + "; ".join(f"{w}" + (f" (x{k})" if k > 1 else "") for w, k in c.items()))
        diffs = []
        changed = [rel for rel in sorted(texts) if texts[rel][0] != texts[rel][1]]
        for rel in changed:
            old, new = texts[rel]
            if diff_out is not None:
                diffs += list(difflib.unified_diff(old.splitlines(keepends=True), new.splitlines(keepends=True),
                                                   f"a/{rel}", f"b/{rel}", n=0))
            if write:
                f = self.ddir / rel
                tmp = f.with_suffix(".yaml.tmp")
                with open(tmp, "w", encoding="utf-8", newline="") as fh:
                    fh.write(new)
                tmp.replace(f)
        if diff_out is not None:
            Path(diff_out).parent.mkdir(parents=True, exist_ok=True)
            Path(diff_out).write_text("".join(diffs), encoding="utf-8", newline="")
        return len(self.lines), n_vals, len(changed), bad_files


def verify(old_text, new_text, planned):
    """'' if new_text has old_text's structure with exactly the planned scalar values changed (planned: old start
    index -> new value), else what differs."""
    try:
        a, b = yaml.compose(old_text), yaml.compose(new_text)
    except yaml.YAMLError as e:
        return f"not YAML: {str(e).splitlines()[0]}"

    def rec(x, y):
        if type(x) is not type(y):
            return f"line {x.start_mark.line + 1}: node kind changed"
        if isinstance(x, yaml.ScalarNode):
            if x.start_mark.index in planned:  # the planned new value, still a text
                got = yaml.safe_load(yaml.serialize(y))
                ok = isinstance(got, str) and got == planned[x.start_mark.index]
            else:
                ok = x.tag == y.tag and x.value == y.value
            return "" if ok else f"line {x.start_mark.line + 1}: {x.value!r} became {y.value!r}"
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
    return rec(a, b)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--nets", metavar="MAP.yaml", help="net renames {OLD: NEW}")
    ap.add_argument("--refs", metavar="MAP.yaml", help="ref renames {OLD: NEW} (printed refs: {ref: NEW, printed: true})")
    ap.add_argument("--dry-run", action="store_true", help="list the planned changes, write nothing")
    ap.add_argument("--dir", metavar="DIR", help="the board folder to edit (default: the board's own; tests: a copy)")
    ap.add_argument("--diff", metavar="FILE", help="write a unified diff of the changes")
    ap.add_argument("--parts", metavar="MAP.yaml",
                    help="part fields to set: [{ref, value / mpn / manufacturer / datasheet / description: text, or null "
                         "= remove the key}] (refs as before or after --refs)")
    a = ap.parse_args()
    if not a.nets and not a.refs and not a.parts:
        fa.die("give --nets, --refs and / or --parts")
    bdir = Path(a.dir).resolve() if a.dir else paths.board_dir(a.board)
    if not (bdir / "decisions").is_dir():
        fa.die(f"no decisions folder in {bdir}")
    R = Renamer(a.board, bdir, load_map(a.nets, "net") if a.nets else {}, load_map(a.refs, "ref") if a.refs else {})
    parts_map = R._check_parts(fa.load_yaml(Path(a.parts))) if a.parts else {}
    before = list(R.D.problems)
    print(f"{a.board} ({bdir.relative_to(fa.ROOT) if bdir.is_relative_to(fa.ROOT) else bdir}): "
          f"{len(R.net_map)} net renames, {len(R.ref_map)} ref renames, {len(parts_map)} parts' fields to apply"
          f"{' (dry run: nothing written)' if a.dry_run else ''}")
    own = {str(p["ref"]): p for p in R.D.parts}
    for old, new in R.ref_map.items():
        pt = own[old]
        if pt.get("mask") is not None or pt.get("mask_pads"):
            print(f"  ref {old} -> {new}: its own library variant {pt['fp']}__{old} becomes {pt['fp']}__{new}")
        elif R.D.board.get("mask_via_trim"):
            print(f"  ref {old} -> {new}: if its lands are trimmed (mask_via_trim), its library variant follows")
    R.plan()
    print("changed lines:")
    n_lines, n_vals, n_files, bad = R.apply(write=not a.dry_run, diff_out=a.diff, parts_map=parts_map)
    print(f"{n_vals} values on {n_lines} lines in {n_files} files{' would change' if a.dry_run else ' changed'}")
    if R.texts:
        print(f"texts that mention an old name (not changed; check them by hand): {len(R.texts)}")
        for t in R.texts:
            print("  TEXT:", t)
    if R.notes:
        print("notes / sources that mention an old name (history, left as written): " +
              ", ".join(f"{k} {n}" for k, n in sorted(R.notes.items())))
    if R.skipped:
        print(f"skipped (schematic decisions, never renamed: their labels keep the bare names): {len(R.skipped)} files")
    for m in dict.fromkeys(R.report):
        print("PROBLEM:", m)
    if not a.dry_run and n_vals:  # the renamed board must load as before, with the new names
        D2 = decisions.Design(bdir.resolve().relative_to(fa.ROOT.resolve()).as_posix())
        nets2 = {str(n["net"]) for n in D2.nets}
        refs2 = {str(p["ref"]) for p in D2.parts}
        want_n = {R.net_map.get(n, n) for n in R.nets}
        want_r = {R.ref_map.get(r, r) for r in R.refs}
        p2 = {str(p["ref"]): p for p in D2.parts}
        fields_ok = all((str(p2[r][k]) if p2[r].get(k) is not None else None) == v
                        for r, ch in parts_map.items() for k, v in ch.items())
        print(f"reload: nets as planned {nets2 == want_n}, refs as planned {refs2 == want_r}"
              f"{f', part fields as planned {fields_ok}' if parts_map else ''}, decision problems "
              f"{len(before)} before, {len(D2.problems)} after")
        rn = {**R.net_map, **R.ref_map}
        mapped = Counter(re.sub(rf"(?<![{NAME_CHARS}])({'|'.join(map(re.escape, rn))})(?![{NAME_CHARS}])",
                                lambda m: rn[m.group(1)], p) for p in before) if rn else Counter(before)
        for p in (Counter(D2.problems) - mapped):
            print("PROBLEM after the rename:", p)
    sys.exit(1 if bad else 0)  # 1: a file's edit did not read back as planned (that file was left)


if __name__ == "__main__":
    main()
