/** Namespace `pair`, Romanian (ro). Translated from ../../locales/en/pair.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Nu există perechea `{pair}`. <home>Pagina principală</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "placă de senzor",
  "card.main": "placă principală",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Randare KiCad a plăcii {board}",

  "join.title": "Unde se conectează",
  "join.text":
    "Faceți clic pe un rând al hărții conexiunilor sau pe un pad al conectorului: pinul pe ambele plăci, rețeaua lui pe fiecare și rețeaua din schema perechii, mai jos.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Conexiune prin conector: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Pin {ref}",
  "connector.net": "Rețea {board}",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "neconectat",
  "contacts.title": "Contacte care nu se conectează",

  "schematic.title": "Schema perechii",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Ambele plăci ca un singur circuit; referințele poartă prefixul plăcii ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF-ul ({size}): <open>deschideți</open>.",
  "schematic.pdfOnly": "Ambele plăci ca un singur circuit ({size}). <open>Deschideți PDF-ul</open>",
  "schematic.pdfFallback": "Deschideți PDF-ul schemei perechii",
  "schematic.none": "Acest build nu conține schema perechii.",

  "download.title": "Descărcare",
  /* The pair's zip, as the data names it (matched by its English words; another wording shows as it is). */
  "dl.pairZip": "Această pereche: proiectul schemei perechii, cu ambele plăci",
} satisfies Translation<"pair", "ro">;
