/**
 * Namespace `pair`, Español (es). Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may
 * translate them). The pair's own notes are data of the pair maps and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "No existe el par `{pair}`. <home>Inicio</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "placa de sensor",
  "card.main": "placa principal",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Renderizado de KiCad de {board}",

  "join.title": "Dónde se conectan",
  "join.text":
    "Haz clic en una fila del mapa de conexión o en un pad de un conector para ver el pin en las dos placas, su red en cada una y la red en el esquema del par, más abajo.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Conexión de conectores: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Pin {ref}",
  "connector.net": "Red en {board}",
  /* A badge on a pin that is open (not connected) on one board. */
  "connector.open": "abierto",
  "contacts.title": "Contactos que no se conectan",

  "schematic.title": "Esquema del par",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text":
    "Las dos placas como un solo circuito; las referencias llevan el prefijo de su placa ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "El PDF ({size}): <open>abrir</open>.",
  "schematic.pdfOnly": "Las dos placas como un solo circuito ({size}). <open>Abrir el PDF</open>",
  "schematic.pdfFallback": "Abrir el PDF del esquema del par",
  "schematic.none": "No hay esquema del par en esta compilación.",

  "download.title": "Descarga",
  /* The pair's zip, as the data names it (matched by the English words). */
  "dl.pairZip": "Este par: el proyecto del esquema del par con las dos placas",
} satisfies Translation<"pair", "es">;
