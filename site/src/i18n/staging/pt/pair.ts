/**
 * Namespace `pair`, Português europeu (pt). Translated from ../../locales/en/pair.ts (keep its comments' meaning;
 * you may translate them). The pair's own notes are data of the pair maps and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Não existe o par `{pair}`. <home>Início</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "placa de sensor",
  "card.main": "placa principal",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Renderização do KiCad de {board}",

  "join.title": "Onde se ligam",
  "join.text":
    "Clique numa linha do mapa de ligação ou numa ilha de um conector para ver o pino nas duas placas, a sua rede em cada uma e a rede no esquema do par, mais abaixo.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Ligação dos conectores: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Pino {ref}",
  "connector.net": "Rede em {board}",
  /* A badge on a pin (o pino: masculine) that is open (not connected) on one board. */
  "connector.open": "aberto",
  "contacts.title": "Contactos que não se ligam",

  "schematic.title": "Esquema do par",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text":
    "As duas placas como um só circuito; as referências levam o prefixo da sua placa ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "O PDF ({size}): <open>abrir</open>.",
  "schematic.pdfOnly": "As duas placas como um só circuito ({size}). <open>Abrir o PDF</open>",
  "schematic.pdfFallback": "Abrir o PDF do esquema do par",
  "schematic.none": "Não há esquema do par nesta compilação.",

  "download.title": "Transferência",
  /* The pair's zip, as the data names it (matched by the English words). */
  "dl.pairZip": "Este par: o projeto do esquema do par com as duas placas",
} satisfies Translation<"pair", "pt">;
