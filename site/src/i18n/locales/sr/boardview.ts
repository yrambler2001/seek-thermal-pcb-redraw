/**
 * Namespace `boardview`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/boardview.ts (its
 * comments kept): the Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN,
 * `.brd` and `.d356`, the key names, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "U ovoj verziji sajta nema podataka za Boardview.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and its genitive for the tooltip
   * "prikaži panel {name}" (common:panel.*Title). */
  "panel.label": "Kontrole za Boardview",
  "panel.view": "Prikaz",
  "panel.viewInSentence": "prikaza",
  /* The search field (Enter: the key). */
  "search.placeholder": "komponenta, mreža, MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "vije",
  "show.other": "druga strana, bledo",
  "show.labels": "oznake (komponente, brojevi pinova)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "rotiraj (R)",
  "orient.cwTitle": "rotiraj (r)",
  "orient.flipH": "Preslikaj levo-desno",
  "orient.flipV": "Preslikaj gore-dole",
  "orient.rotationLabel": "Rotacija, stepeni",
  "zoom.fitTitle": "uklopi (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Boje",
  "key.padTop": "pad (gore)",
  "key.padBottom": "pad (dole)",
  "key.noNet": "bez mreže",
  "key.selNet": "izabrana mreža",
  "key.selPart": "izabrana komponenta / pad",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Datoteke",
  "files.text":
    "Datoteka `.brd` se otvara u programima OpenBoardView, FlexBV i drugim Boardview prikazivačima; `.d356` je IPC-D-356 lista mreža ploče, izvezena iz KiCada.",
  keys: "Prevucite za pomeranje, točkić ili štipanje za zum. Tasteri: Space strana, 0 uklapanje, r / R rotacija, h / v preslikavanje, + / -, strelice, / pretraga, Esc poništavanje, F ceo ekran.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview ploče {board}, gornja strana",
  "view.bottom": "Boardview ploče {board}, donja strana",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Prikaži donju stranu (Space)",
  "flip.toTop": "Prikaži gornju stranu (Space)",
  "flip.toBottomTitle": "prikaži donju stranu (Space)",
  "flip.toTopTitle": "prikaži gornju stranu (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "pogled odozdo (gledano odozdo, preslikano)",
  "info.source": "Boardview ponovnog crteža u KiCadu",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "vija  {net}",

  /* The right panel: its name on its collapsed strip, its genitive for the tooltip, its name for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "informacija",
  "panel.infoLabel": "Boardview informacije",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Mreže koje odgovaraju upitu „{query}“",
  "found.none": "Nije pronađeno",
  "found.noneText": "Nijedna komponenta, mreža ili MPN na ploči {board} ne odgovara upitu „{query}“.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "kliknuto: pad {pad} komponente <part/>",
  "net.clickedName": "kliknuto: pad {pad} ({name}) komponente <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (real Serbian forms). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} pad", few: "{count} pada", other: "{count} padova" },
  "net.vias": { one: "{count} vija", few: "{count} vije", other: "{count} vija" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "gore",
  "side.bottomShort": "dole",
  /* A part: after its reference when it is not fitted; its rows (value, order code: the maker and the part number);
   * the side with "(through-hole)" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(nije ugrađena)",
  "part.value": "vrednost",
  "part.orderCode": "šifra za poručivanje",
  "part.sideTht": "{side} (montaža kroz rupe)",
  "part.pins": "pinovi",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Nije na ovoj ploči: mreža {net}.",
  "notHere.part": "Nije na ovoj ploči: komponenta {part}.",
  /* Nothing selected: the help, then the board's size ({parts} common:count.parts, {pads} common:count.pads, {nets}
   * boardview:count.nets, {vias} boardview:count.vias). */
  hint:
    "Kliknite na pad ili viju: mreža kojoj pripada (njeni padovi na drugoj strani prikazani su isprekidanim prstenovima). Kliknite na komponentu: njeni podaci i pinovi. Pogled odozdo je kako se ploča vidi odozdo (preslikan levo-desno). Pokazivač: šta je ispod njega.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} mreža", few: "{count} mreže", other: "{count} mreža" },
  "count.vias": { one: "{count} vija", few: "{count} vije", other: "{count} vija" },
} satisfies Translation<"boardview", "sr">;
