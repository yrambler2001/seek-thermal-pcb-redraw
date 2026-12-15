/**
 * Namespace `about`, Español (es). Translated from ../../locales/en/about.ts (keep its comments' meaning; you may
 * translate them). Kept as they are: product names, program and library names, licence ids, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Acerca de",

  "what.title": "Qué es esto",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md. */
  "what.text":
    "Redibujos en KiCad 10 de nueve placas de circuito impreso de cámaras térmicas de Seek Thermal: cuatro placas de cámara (principales) y cinco placas de sensor. Cada placa se redibujó a partir de fotografías del original, capa por capa. Las placas originales se fotografiaron al microscopio y después se desbastaron capa a capa para dejar al descubierto cada capa interna de cobre; las placas de sensor, además, se radiografiaron con rayos X. Agentes de IA leyeron las fotos y anotaron cada decisión de diseño en archivos YAML junto con su prueba fotográfica; unos scripts convierten esos archivos en los proyectos de KiCad; agentes revisores independientes comprobaron cada área; el DRC de KiCad no da errores; el autor revisó cada placa en KiCad con las fotos debajo. Detalles: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Sin fabricar ni probar.** Todavía no se ha fabricado ninguna placa con estos archivos. Un redibujo a partir de fotos puede contener errores de lectura: comprueba un detalle antes de confiar en él.",

  "affiliation.title": "Sin relación con Seek Thermal",
  "affiliation.text":
    "Este proyecto no está afiliado a Seek Thermal, Inc., ni cuenta con su respaldo ni con su patrocinio. «Seek Thermal», «Compact», «CompactPRO», «Nano», «Mosaic» y otros nombres de productos son marcas comerciales de sus propietarios y aquí se usan solo para indicar qué placas describen estos redibujos. Los diseños originales de las placas son de Seek Thermal; los redibujos se publican con fines de documentación, reparación e interoperabilidad.",

  "licences.title": "Licencias",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. Las licencias cubren el trabajo propio del autor:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardware: los proyectos de KiCad y todo lo que este sitio deriva de ellos (dibujos de las capas, renderizados, modelos 3D, geometría, esquemas): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotos y documentación: **{licence}**. Las fotos de este sitio están alineadas con la placa (remuestreadas una sola vez sobre la cuadrícula de la placa), una adaptación de las fotos publicadas; los originales, con su franja de leyenda, están en el repositorio (`{path}`).",
  "licences.code": "Herramientas y código de este sitio: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder. */
  "licences.full": "Textos completos: <licence/> y <licences/>.",

  "credits.title": "Créditos",
  "credits.models":
    "Los modelos de componentes estándar de las vistas 3D proceden de la biblioteca de KiCad (CC-BY-SA-4.0 con la cláusula de excepción de las bibliotecas de KiCad para diseños y archivos generados). Los chips de los sensores, el obturador, los conectores, los filtros y las matrices de ferritas son modelos propios del autor, dibujados a partir de las hojas de datos de los componentes.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Hecho con KiCad {kicad}. El sitio usa React, three.js, deck.gl (con luma.gl, loaders.gl, math.gl, earcut) y Vite (MIT / ISC): <notices>sus avisos de licencia</notices>.",
  "credits.datasheets": "Las hojas de datos enlazan a los sitios de sus fabricantes; no se alojan aquí.",

  "site.title": "Este sitio",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository. */
  "site.text":
    "Generado por GitHub Actions a partir de la versión `{tag}` (commit `{commit}`, {built}). Sin cookies, sin analítica, sin peticiones a otros sitios. Código fuente e incidencias: <repo/>.",

  "cite.title": "Cómo citar",
} satisfies Translation<"about", "es">;
