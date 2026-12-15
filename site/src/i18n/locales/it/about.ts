/**
 * Namespace `about`, Italiano (it). Translated from ../../locales/en/about.ts (keep its comments' meaning; you may
 * translate them). Kept as they are: product names, program and library names, licence ids, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Informazioni",

  "what.title": "Che cos’è",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md. */
  "what.text":
    "Ridisegni in KiCad 10 di nove circuiti stampati di termocamere Seek Thermal: quattro schede della termocamera (principali) e cinque schede sensore. Ogni scheda è stata ridisegnata a partire da fotografie dell’originale, strato per strato. Le schede originali sono state fotografate al microscopio, poi levigate strato per strato per mettere a nudo ogni strato di rame interno; le schede sensore sono state anche radiografate ai raggi X. Agenti di IA hanno letto le foto e scritto ogni decisione di progetto in file YAML, con la relativa prova fotografica; degli script trasformano quei file nei progetti KiCad; agenti revisori indipendenti hanno controllato ogni parte; il DRC di KiCad non segnala errori; l’autore ha esaminato ogni scheda in KiCad con le foto sotto. Dettagli: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Non fabbricato né collaudato.** Da questi file non è ancora stata prodotta nessuna scheda. I ridisegni da foto possono contenere errori di lettura: controlla un dettaglio prima di farvi affidamento.",

  "affiliation.title": "Nessuna affiliazione con Seek Thermal",
  "affiliation.text":
    "Questo progetto non è affiliato a Seek Thermal, Inc., né approvato o sponsorizzato da essa. «Seek Thermal», «Compact», «CompactPRO», «Nano», «Mosaic» e gli altri nomi di prodotti sono marchi dei rispettivi proprietari e sono usati qui solo per indicare quali schede descrivono questi ridisegni. I progetti originali delle schede sono di Seek Thermal; i ridisegni sono pubblicati a scopo di documentazione, riparazione e interoperabilità.",

  "licences.title": "Licenze",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. Le licenze coprono solo il lavoro dell’autore:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardware: i progetti KiCad e tutto ciò che questo sito ne ricava (disegni degli strati, rendering, modelli 3D, geometria, schemi): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Foto e documentazione: **{licence}**. Le foto di questo sito sono allineate alla scheda (ricampionate una sola volta sulla griglia della scheda), un adattamento delle foto pubblicate; gli originali, con la loro striscia della didascalia, sono nel repository (`{path}`).",
  "licences.code": "Strumenti e codice di questo sito: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder. */
  "licences.full": "Testi completi: <licence/> e <licences/>.",

  "credits.title": "Riconoscimenti",
  "credits.models":
    "I modelli dei componenti standard nelle viste 3D provengono dalla libreria di KiCad (CC-BY-SA-4.0 con la clausola di eccezione delle librerie di KiCad per i progetti e i file generati). I die dei sensori, l’otturatore, i connettori, i filtri e gli array di ferriti sono modelli dell’autore, disegnati a partire dai datasheet dei componenti.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Realizzato con KiCad {kicad}. Il sito usa React, three.js, deck.gl (con luma.gl, loaders.gl, math.gl, earcut) e Vite (MIT / ISC): <notices>le loro note di licenza</notices>.",
  "credits.datasheets": "I datasheet rimandano ai siti dei rispettivi produttori; non sono ospitati qui.",

  "site.title": "Questo sito",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository. */
  "site.text":
    "Generato da GitHub Actions dalla versione `{tag}` (commit `{commit}`, {built}). Niente cookie, niente statistiche, nessuna richiesta ad altri siti. Codice sorgente e segnalazioni: <repo/>.",

  "cite.title": "Come citare",
} satisfies Translation<"about", "it">;
