/**
 * Namespace `boardview`, Français (fr). Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you
 * may translate them): the Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND,
 * MPN, `.brd` and `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "Aucune donnée boardview dans ce build.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Commandes du Boardview",
  "panel.view": "Vue",
  "panel.viewInSentence": "vue",
  /* The search field (Enter: the key). */
  "search.placeholder": "composant, net ou MPN ; Enter",
  /* Show: three checkboxes. */
  "show.vias": "vias",
  "show.other": "l’autre face, estompée",
  "show.labels": "étiquettes (composants, numéros de broche)",
  /* Orientation: the rotate buttons' tooltips, the flip buttons' names, the rotation slider's name, the fit tooltip. */
  "orient.ccwTitle": "tourner (R)",
  "orient.cwTitle": "tourner (r)",
  "orient.flipH": "Retourner gauche-droite",
  "orient.flipV": "Retourner haut-bas",
  "orient.rotationLabel": "Rotation, degrés",
  "zoom.fitTitle": "ajuster (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Couleurs",
  "key.padTop": "pad (dessus)",
  "key.padBottom": "pad (dessous)",
  "key.noNet": "pas de net",
  "key.selNet": "net sélectionné",
  "key.selPart": "composant / pad sélectionné",
  /* The boardview's files (their names are links). */
  "files.label": "Fichiers",
  "files.text":
    "Le `.brd` s’ouvre dans OpenBoardView, FlexBV et d’autres visionneuses boardview ; le `.d356` est la netliste IPC-D-356 de la carte exportée par KiCad.",
  keys: "Glisser pour déplacer, molette ou pincement pour zoomer. Touches : Space face, 0 ajuster, r / R tourner, h / v retourner, + / -, flèches, / recherche, Esc désélectionner, F plein écran.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview de {board}, face supérieure",
  "view.bottom": "Boardview de {board}, face inférieure",
  /* The button on the view that shows the other side (Space: the key): its name and its tooltip. */
  "flip.toBottom": "Afficher la face inférieure (Space)",
  "flip.toTop": "Afficher la face supérieure (Space)",
  "flip.toBottomTitle": "afficher la face inférieure (Space)",
  "flip.toTopTitle": "afficher la face supérieure (Space)",
  /* The info line: the bottom side as seen, then what this view is. */
  "info.bottom": "vue de dessous (vue d’en bas, en miroir)",
  "info.source": "boardview du redessin KiCad",
  /* The tooltip of a via under the pointer ({net}: its net); two spaces, as the pads' tooltip. */
  "tip.via": "via  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Infos",
  "panel.infoInSentence": "infos",
  "panel.infoLabel": "Infos du Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Nets correspondant à « {query} »",
  "found.none": "Introuvable",
  "found.noneText": "Aucun composant, net ou MPN de {board} ne correspond à « {query} ».",
  /* A clicked pad's line over its net: {pad} (U2.A1), {name} its pin's name, <part/> the part's reference (a link). */
  "net.clicked": "cliqué : pad {pad} de <part/>",
  "net.clickedName": "cliqué : pad {pad} ({name}) de <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real forms here). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} pad", many: "{count} de pads", other: "{count} pads" },
  "net.vias": { one: "{count} via", many: "{count} de vias", other: "{count} vias" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "dessus",
  "side.bottomShort": "dessous",
  /* A part: after its reference when not fitted; its rows; the side with "(through-hole)"; the pins table's heading. */
  "part.dnp": "(non monté)",
  "part.value": "valeur",
  "part.orderCode": "référence de commande",
  "part.sideTht": "{side} (traversant)",
  "part.pins": "broches",
  /* A net or part the link asked for that this board lacks. */
  "notHere.net": "Absent de cette carte : net {net}.",
  "notHere.part": "Absent de cette carte : composant {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Cliquez sur un pad ou un via : son net (ses pads de l’autre face apparaissent en anneaux pointillés). Cliquez sur un composant : ses données et ses broches. La vue de dessous est vue d’en bas (en miroir gauche-droite). Survol : ce qui est sous le pointeur.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} net", many: "{count} de nets", other: "{count} nets" },
  "count.vias": { one: "{count} via", many: "{count} de vias", other: "{count} vias" },
} satisfies Translation<"boardview", "fr">;
