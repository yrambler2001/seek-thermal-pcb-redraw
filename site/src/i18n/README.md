# Translations (site/src/i18n)

Ported from seek-thermal-firmware-toolkit `packages/web/src/i18n` (MIT, the same owner), without its grammatical-case
machinery: this site has no declined names. docs/SITE.md section 45 has the design and the decisions.

The site's text lives in dictionaries, one file per namespace per language. English is the source: it is bundled, it
defines every key, and every other language is checked against it. A language is offered once its folder exists
(`locales/<code>/`); until then the site is English-only and the language switch is hidden.

```
src/i18n/
  index.ts        public API: t, rich, useT, useLanguage, useLanguageSwitch, dataText, formatNumber, ...
  store.ts        the language in use, t(), dataText(), loading and switching
  rich.tsx        rich(): mini-markup and slots to React nodes; listNodes()
  react.ts        useT(), useLanguage(), useLanguageSwitch()
  detect.ts       ?lang= → saved choice → navigator.languages → en
  format.ts       {param} interpolation, Intl.PluralRules, numbers
  languages.ts    the 20-language table (the switcher's order); offered = English + the folders that exist
  extra.ts        test languages (window.__siteI18nTest) and the dev server's ?i18n=pseudo
  pseudo.ts       the pseudo language (tests, dev server; not in the production bundle)
  types.ts        key, param and translation types derived from English
  locales/en/<namespace>.ts
```

## Using it

```tsx
import { useT } from "../i18n";

export function Downloads({ index }: { index: SiteIndex }) {
  const { t, rich, num } = useT();
  return (
    <>
      <h2>{t("board:dl.fromRelease", { tag: index.release.tag })}</h2>
      <p>{rich("board:dl.licences", { params: { hardware, photos }, slots: { licences: (s) => <a href="#/about">{s}</a> } })}</p>
      <td>{t("board:facts.sizeValue", { w: num(16.38), h: num(18.41) })}</td>
    </>
  );
}
```

- `t(key, params?)` returns a string. Use it for attributes (`title`, `aria-label`, `alt`), button labels, and anything
  that is not a sentence with markup in it.
- `rich(key, { params?, slots? })` returns React nodes with the markup rendered. Put the result inside the element that
  holds the sentence: `<p>{rich("about:untested")}</p>`.
- `num(n, digits?)` (`formatNumber`) writes a number the language's way: its decimal sign, no grouping (16.38, German
  16,38). Pass measurements through it before they go into a param. English gets exactly `String(n)` /
  `n.toFixed(digits)`.
- Keys are typed. A key that does not exist, a missing param or an unknown param is a compile error (`npm run build`
  runs `tsc`). A key from a table needs the table typed narrowly: `as const satisfies Record<Tab, MessageKey>`
  (`TAB_LABEL` in pages/Board.tsx), or `t()` cannot tell which params it needs.

## Adding a key

1. Add the English string to `locales/en/<your namespace>.ts`, near the keys for the same part of the page, with a
   comment where a translator needs one (what a param holds, which words to keep).
2. Use it with `t("<namespace>:<key>")` or `rich(...)`.
3. Keep the English text exactly as it was. The Playwright tests assert English. Paste the old text into the
   dictionary; don't reword it while you move it.

Key names:

- Dotted, camelCase segments named for the place on the page and the meaning: `facts.caption`, `dl.fromRelease`,
  `pairs.splitOf`. Don't name a key after its English words. Don't put `:` in a key.
- One sentence or label per key. Never build a sentence from fragments (`t("a") + name + t("b")`): use a param.
- If the same English word means two different things, use two keys (the 3D tab's "3D render" button and a caption
  "3D render, top" are different keys).
- A list of values is one key with params (`home:tile.facts` is `{layers}, {size}, {parts}`), each value its own key.

## Namespaces and owners

Edit your own namespace files and the source files assigned to you. Any agent may **add** a shared word to `common`
when several areas need it; never rename, reword or remove a key that is there.

| Namespace   | Owner                                 | Source files                                                                                       |
| ----------- | ------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `common`    | phase 1; any agent adds, none renames | shared words: loading, "no net", list joins, counts, sizes (data.ts `mb()`), Panels.tsx, Fullscreen.tsx |
| `app`       | phase 1                               | App.tsx (page titles, the data error, not found), main.tsx, Layout.tsx (header, theme button, footer), LanguageSwitch.tsx; the names that never translate (the project's, the licence ids) are in src/site.ts |
| `home`      | phase 1                               | pages/Home.tsx                                                                                     |
| `board`     | phase 1                               | pages/Board.tsx: the head, the tab names, the 3D tab's mode buttons, Overview, the PDF schematic, Downloads, `DownloadList` |
| `pair`      | phase 1                               | pages/Pair.tsx                                                                                     |
| `about`     | phase 1                               | pages/About.tsx                                                                                    |
| `boards`    | phase 1 (data)                        | each board's `title` / `text`, keyed by board id, English from site/content/boards.yaml            |
| `pairs`     | phase 2 (data)                        | each pair map's lead sentence, notes and contacts' notes (pages/Pair.tsx), keyed by pair id, English from pair.json |
| `viewer`    | phase 2                               | the words the viewers share: side, orientation, zoom, the info line (src/viewxf.ts `orientNote`), the photo credit (src/data.ts `photoCredit`), the links to the other tabs, a part's rows, the pins table, the selection panel |
| `layers`    | phase 2                               | components/Layers.tsx, LayerView.tsx (the fallback without WebGL 2: `fallback.*`)                  |
| `model3d`   | phase 2                               | components/Model3D.tsx (with the Customise drawer), looks.ts (the looks' names), turn.ts's axis legend (both 3D views) |
| `stack3d`   | phase 2                               | components/Stack3D.tsx                                                                             |
| `boardview` | phase 2                               | components/Boardview.tsx                                                                           |
| `schematic` | phase 2                               | components/Schematic.tsx (the board's Schematic tab and the pair page)                             |
| `boardMini` | phase 2                               | components/BoardMini.tsx (the pair page's board previews)                                          |

A viewer's own words are in its namespace; a word two viewers say with the same meaning is in `viewer` (one key, so
they say it alike), and a viewer may use another area's key for the same meaning (Boardview's loading line is
`board:loading.boardview`, BoardMini's "no net" `common:noNet`). A new namespace needs a file in `locales/en/` and a
line in `locales/en/index.ts`; every translated folder then needs the file too (the types say so).

Phase 3 (the translations) runs several agents at once, one language each: each writes only `locales/<code>/`.

## Params and plurals

Placeholders are named, in braces: `{count}`, `{board}`, `{tag}`. The types read the names from the English string.

```ts
// locales/en/common.ts
"count.parts": { one: "{count} part", other: "{count} parts" },
"size.mm": "{w} x {h} mm",

t("common:count.parts", { count: 49 });                    // count is required for a plural
t("common:size.mm", { w: num(16.38), h: num(18.41) });
```

- A number is inserted as `String(n)`. Format measurements with `num()` first and pass the string; counts that pick a
  plural form go in as numbers.
- An English plural has `one` and `other`. A translation gives the forms its language needs (`Intl.PluralRules`):
  ru/uk/pl/cs/sk/lt `one, few, many, other`; es/fr/it/pt `one, many, other` (`many` is for millions); ro
  `one, few, other`; sr `one, few, other`; sl `one, two, few, other`; lv `zero, one, other`; de/et/hu/bg `one, other`;
  zh-Hans `other` only. A form that is missing falls back to the same language's `other`.
- A translated file names its language, `satisfies Translation<"common", "lv">`, and its plural entries must then give
  exactly that language's categories (`PluralCategoriesOf` in `types.ts`): a missing `zero` in Latvian, or a `few`
  Latvian never picks, does not compile. The parity test reports both too.
- Don't put a literal `{` or `}` in a string: pass it as a param.

## Markup and slots

Strings may carry mini-markup: `**bold**`, `*em*`, `` `code` ``. `t()` returns the markup unchanged; `rich()` renders
it. Don't put a literal `*` or `` ` `` in a string that goes through `rich()`.

To put a link or a component inside a sentence, use a slot: `<name>text</name>` wraps the text, and `<name/>` places
an element on its own. The translator can move the slot anywhere in the sentence.

```tsx
// "The site's <view>3D view</view> in this board's default look"
rich("board:renders.3dNote", { slots: { view: (text) => <a href={boardHref(id, "3d")}>{text}</a> } });
// "Details: <method/>, <sensors/>, <schematic/>."  (the links' text is the file name: not in the dictionary)
rich("about:what.text", { slots: { method: () => <a href={...}>docs/METHOD.md</a>, ... } });
// "used with <boards/>"  (a list of links, joined as common:list.comma joins: listNodes())
rich("board:head.usedWith", { slots: { boards: () => listNodes(ids.map((u) => <a href={boardHref(u)}>{u}</a>)) } });
```

Rules:

- The markup is parsed before the params are filled in, so a param value is always plain text (a path such as
  `photo/<board>/` stays as it is).
- Markup inside a slot's text works. Markup that crosses a slot's edge, nested slots, and nested markup do not.
- If a slot is not passed, its text is rendered without the wrapper.
- Name slots after their role (`home`, `open`, `licences`, `view`), not by number.

## `t` outside React

Libs import the plain function: `import { t } from "../i18n"`. It reads the language in use when it is called.

- Call it when the text is about to be shown, not once at module load. `const LABEL = t("…")` at the top of a module
  is fixed in English forever. Keep a table of KEYS (`TAB_LABEL`, `CAPTION` in pages/Board.tsx) and translate at
  render time.
- App calls `useLanguage()`, so the whole page re-renders on a switch, and `t()` called during render is always
  current. A string stored in React state stays in the language it was made in: store the key and params (or the
  data) and translate at render time.
- Memoised text needs the language in its deps: `const { lang } = useT(); useMemo(() => build(), [data, lang])`.
- A string handed to a canvas, a WebGL label or a DOM node made outside React (phase 2's viewers) must be rebuilt when
  the language changes: put `lang` in the effect's deps. The viewers' only such strings are the 3D axis legend's
  `aria-label` and `title` (turn.ts `AxisGizmo.label()`, called again by Model3D and Stack3D in an effect on `lang`);
  their canvases draw data only (refs, pin numbers, the axis letters X / Y / Z). The hover tooltips of Layers and
  Boardview are made on hover; a switch hides them.
- A status line set from an effect (Model3D's "Loading the model (1.4 MB)...") is kept as a function that makes the
  text (`setStatus(() => t(...))`), so it re-renders in the new language; a search's miss keeps the query, a copy's
  result its key.

## Text the data carries

Some English comes from the data (tools/site_data.py), not from a component:

- **Each board's title and text** (site/content/boards.yaml) are the `boards` namespace, keyed by board id
  (`boards:<id>.title`, `boards:<id>.text`). The page shows them with `dataText(key, english)` (`boardText()` in
  pages/Board.tsx): the translation where the dictionary's English still says exactly what the data says, else the
  data's English. So a board the dictionary lacks, or a text edited in boards.yaml and not yet in `en/boards.ts`, shows
  the data's English, never a stale translation. `i18n_dict.spec.ts` fails on any difference: when boards.yaml
  changes, copy the new English into `locales/en/boards.ts` (the translators then update theirs).
- **Each pair map's sentences** (schematic_common/pairs/*.yaml, shared with the KiCad pair projects, into pair.json by
  tools/site_data.py) are the `pairs` namespace, keyed by pair id: `pairs:<id>.split` (the lead sentence),
  `pairs:<id>.note1` … (the notes under it), `pairs:<id>.contact1` … (the contacts' notes, in the data's order; also the
  tooltip of a pin marked "open" in the join map). The same rule (`pairText()` in pages/Pair.tsx, `dataText`): the
  translation while the dictionary's English is the data's, else the data's English, marked `lang="en"`. The dictionary
  test fails on any difference: copy the new English into `locales/en/pairs.ts`.
- **The photos' credit** ("Photo: <owner>, CC BY-SA 4.0, aligned to the board", tools/site_data.py `CREDIT`, in the
  viewers' info line) is matched by its form (`photoCredit()` in src/data.ts, `viewer:photoCredit` with the name and the
  licence as params); another wording shows as it is, and the dictionary test fails on a credit of another form.
- **The release files' labels** (`downloads[].label`: "This board: KiCad project, …") are matched by their English
  (`downloadLabel()` in pages/Board.tsx: `board:dl.boardZip`, `board:dl.allZip`, `pair:dl.pairZip`); another label
  shows as it is, and the dictionary test fails on a label without its key.
- **KiCad's silkscreen colour name** ("White") goes through `board:facts.colourWhite`; another colour shows as KiCad
  names it.
- Everything else the data says stays as it is: see below.

## What stays English

In every language, never in a dictionary (passed as params, or shown straight from the data):

- references (U2, J3, P3), net names, pin names and numbers, part values, part numbers (MPN), manufacturers, part
  descriptions (KiCad's / the makers' words: shown with `lang="en"` on the Overview, in the viewers' part panels and the
  3D view's part card), footprint names, schematic sheet names (the top sheet's name, "root", translates:
  `schematic:root`);
- layer names (F.Cu, In1.Cu, B.Mask, F.SilkS, Edge.Cuts) and the photos' names (F.Cu / F.Mask, X-ray 2 global, and the
  Layers list's "X-ray 1 raw" beside them);
- the 3D looks' codes (`L2-PB-E0-…`, URL tokens), colour values (#E9C577), the axis letters X / Y / Z;
- board ids (Mosaic_PCB604_REV_B), markings (PCB604 Rev B), release tags, commits, dates;
- file names and repository paths (docs/METHOD.md, LICENSE, pcb/<board>/, photo/<board>/), URLs and URL tokens (the
  routes `#/b/<board>/layers`, the query params, the `?lang=` codes);
- product and program names: Seek Thermal, Compact, CompactPRO, Nano, Mosaic, KiCad, kicad-cli, OpenBoardView, FlexBV,
  GitHub, React, three.js, deck.gl, Vite; formats and standards: GLB, SVG, PDF, AVIF, YAML, IPC-D-356, ENIG; licence ids
  (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT); the project's name, seek-thermal-pcb-redraw;
- the schematic SVGs and the KiCad renders (images: KiCad's own text in them);
- `docs/` (the repository's documents, linked from the site);
- index.html's static text: the title before the app runs, the meta description, the no-JavaScript line.

Translate the words around them. If such a name sits inside a sentence of the dictionary (KiCad in "the KiCad
project"), keep it as it is; the comment at the top of each namespace file lists the names to keep.

There is no "machine translation" label and no English shown under translated text (the toolkit's owner declined both).

## How to add a language

Written for the agent that translates one language. You work from the English dictionaries alone; the code is there
when a comment is not enough. **You add one folder, `locales/<code>/`, and edit nothing else**: the registry finds the
folder (languages.ts, `import.meta.glob`), the switch then shows the language at its place, and every check covers it.

1. **Copy English.** `cp -R src/i18n/locales/en src/i18n/locales/<code>`, where `<code>` is one of the table's:
   `bg`, `cs`, `de`, `es`, `et`, `fr`, `hu`, `it`, `lt`, `lv`, `pl`, `pt`, `ro`, `ru`, `sk`, `sl`, `sr`, `uk`, `zh-Hans`.
2. **Translate each namespace file.** Change the type lines and translate every value; keep every key and every
   comment's meaning (you may translate the comments or leave them):
   ```ts
   import type { Translation } from "../../types";
   export default {
     "nav.boards": "Platinen" /* every key */,
   } satisfies Translation<"app", "de">;
   ```
   A missing key, an extra key, or plural forms other than your language's are compile errors. Every namespace has
   English now (phase 2 filled the viewers' and added `viewer` and `pairs`).
3. **`locales/<code>/index.ts`:**
   ```ts
   import type { Dictionary } from "../../types";
   // the same imports as en/index.ts
   const de: Dictionary<"de"> = { common, app, home, board, pair, about, boards, pairs, viewer, layers, model3d, stack3d, boardview, schematic, boardMini };
   export default de;
   ```
4. **Nothing to register.** `<html lang>` and the option's `lang` come from the table (`pt` is `pt-PT`, `sr` is
   `sr-Latn`); detection matches `?lang=`, the saved choice and `navigator.languages` by exact tag, then by primary
   subtag (`pt-BR` → `pt`, `sr-Cyrl-RS` → `sr`, `zh-TW` → `zh-Hans`); the switch's order is the table's (English, then
   the native names in Latin script alphabetically, then Cyrillic, then Chinese: English, Čeština, Deutsch, Eesti,
   Español, Français, Italiano, Latviešu, Lietuvių, Magyar, Polski, Português, Română, Slovenčina, Slovenščina,
   Srpski, Български, Русский, Українська, 简体中文); the plural categories are in `PluralCategoriesOf` already.
5. **Check it:** `cd site && npm run build` (the types), then `PW_CHANNEL=msedge npx playwright test
   tests/i18n_dict.spec.ts tests/i18n.spec.ts tests/i18n_phone.spec.ts tests/i18n_desktop.spec.ts` (parity: keys,
   params, slots, plural forms; no value left in English; the switch; your language at 360, 390 and 1440 px: no
   overflow, nothing cut, the header's links and buttons in one row). The Linux runner's font (DejaVu Sans) is wider
   than Windows' and macOS': a long word that fits here may not fit there, so these tests run in CI too, and
   `LINUX_FONTS=<a folder with DejaVuSans.ttf, DejaVuSans-Bold.ttf, DejaVuSansMono.ttf>` before `npx playwright test`
   draws the phone and desktop tests' pages in those fonts here. Look at your pages with `?lang=<code>` (before the
   `#`): `npm run build && npm run preview`, then `http://localhost:5179/seek-thermal-pcb-redraw/?lang=<code>#/`.
   Several translators at once: each in a checkout of its own (a git worktree; Vite refuses a second preview server
   of one checkout), with `SITE_PORT=<a free port>` before `npx playwright test`, so each runs against its own build.

The language loads only when someone picks it (a dynamic `import()`, its own chunk), so a new language adds nothing
to the English page.

### Conventions

- **Plain words.** The site is for people who repair, study or reuse these boards: say it the way a careful
  electronics manual in your language would. Keep sentences short, as the English does.
- **KiCad's own words.** KiCad is translated into most of these languages: where KiCad has a term (layer, footprint,
  pad, via, net, silkscreen, solder mask, copper, board setup), use KiCad's term in your language, so the site and the
  program say the same.
- **Keep as they are:** everything under "What stays English", and anything in `` `code` ``.
- **Tab and button names in a sentence** ("open it in Layers", "under Photos or X-ray") use the tab's or button's own
  translation, word for word (`board:tab.*`, `layers:group.*`, `viewer:side.*`). Where a viewer's sentence names one of
  its own buttons, the button's word comes as a param (`{bottom}`, `{render}`, `{photos}`, `{customise}`): put it in
  quotation marks the way your language quotes a button.
- **Capitals:** keep the English's. A value that starts lower case is said inside another sentence or after a label
  (`board:mode.parts` "the board with its parts" is a button pair said as a phrase); one that starts upper case stands
  alone.
- **Quotes:** use your language's quotation marks (`board:head.marking` 'marking "{marking}"': „…“, «…», "…").
- **Units:** mm, kB and MB, Hz, FPS: write the units your language writes (Russian, Ukrainian and Bulgarian мм, КБ,
  МБ; French ko, Mo), keep FPS. Numbers arrive already written the language's way (`num()`): don't add separators.
- **Plurals:** give the forms your language uses (see "Params and plurals"); which numbers get which form:
  cs, sk: `one` 1, `few` 2–4, `many` a fraction, `other` 0 and 5 up. lt: `one` 1, 21, 31 … (not 11), `few` 2–9,
  22–29 … (not 12–19), `many` a fraction, `other` 0, 10–20, 30 …. lv: `zero` 0, 10–20, 30 …, `one` 1, 21 … (not 11),
  `other` the rest. sl: `one` 1, 101 …, `two` 2, 102 …, `few` 3, 4, 103 … and fractions, `other` the rest. sr: `one`
  1, 21 … (not 11), `few` 2–4, 22–24 … (not 12–14), `other` the rest. ro: `one` 1, `few` 0, 2–19 and numbers ending in
  01–19, `other` 20 and up. ru, uk: `one` 1, 21 … (not 11), `few` 2–4, 22–24 … (not 12–14), `many` 0, 5–20, 25–30 …,
  `other` fractions; pl the same, but `one` is 1 only (21 is `many`). The boards here have 2, 4 or 6 copper layers and 18 to 400 parts and pads.
  A net has 1 to 65 pads and 0 to 50 vias, a schematic 3 to 11 sheets. Four English entries give the same text in
  `one` and `other` (`layers:count.pads`, `layers:count.vias` "1 vias", `boardview:net.pads`, `boardview:net.vias`
  "1 pad(s)"): English has always said them so; give your language's real forms.
- **Serbian** is in Latin script (`sr-Latn`), the ekavian standard; **Portuguese** is European (`pt-PT`).
- **Fonts:** the site uses the system's own fonts (`system-ui`, Segoe UI, Roboto…), which cover every letter these
  languages use. Nothing to do.

### Glossary

The site's own terms. "Translate" means: your language's usual word (KiCad's term where KiCad has one); "keep" means
the English word stays, in every language.

| English | Means here | In your language |
| --- | --- | --- |
| board, PCB | a printed circuit board | translate |
| camera board, main board | the board with the camera's processor, USB and memory (four of them: Mosaic, Compact, CompactPRO, Nano) | translate |
| sensor board | the small board with the thermal sensor die and the shutter, which plugs into a main board (five of them) | translate |
| pair | a sensor board and the main board it plugs into, shown as one circuit | translate |
| redraw | the board drawn again in KiCad from photographs of the original (the project's product) | translate (a "drawing made again", not "re-render") |
| copper, copper layer | the conducting layers of the board (2, 4 or 6) | translate |
| layer | one sheet of the board as KiCad draws it (copper, mask, silkscreen, outline) | translate; layer NAMES keep |
| solder mask, mask | the coloured coating over the copper | translate |
| silkscreen | the printed white text and outlines on the board | translate |
| via | a plated hole joining copper layers | translate where KiCad does; many keep "via" |
| pad | a copper area a part's pin is soldered to | translate |
| net | a set of connected pins and copper (GND, VBUS) | translate; net NAMES keep |
| footprint | the copper pads and outlines of one part on the board (KiCad's term) | translate as KiCad does |
| part | a component on the board (resistor, chip, connector) | translate |
| reference (Ref) | a part's label (U2, R8) | translate the word; the references keep |
| X-ray | the X-ray images of the sensor boards | translate; the photos' names ("X-ray 2 global") keep |
| photo, photo of the original | a photograph of the real board, under a microscope | translate |
| render, 3D render, KiCad render | an image drawn from the 3D model (the site's own, or KiCad's) | translate; "KiCad" keeps |
| boardview | a file format and kind of viewer for repair work (which pin is which net) | keep "Boardview" |
| schematic | the circuit diagram | translate |
| 3D, 3D model | the board's 3D model | keep "3D" |
| stack-up | the board's layer build (KiCad's term) | translate as KiCad does |
| outline | the board's edge (KiCad's Edge.Cuts) | translate |
| release | a numbered version of the project's files on GitHub | translate |
| DNP | "do not populate": a part that is not fitted | keep, or your language's usual abbreviation |
| MPN | manufacturer part number | keep, or your language's usual abbreviation |
| track, zone | a copper line; a copper area poured round the parts (KiCad's terms) | translate as KiCad does |
| drawing (KiCad drawing) | a layer as KiCad draws it, beside its photo | translate |
| swipe line | a line across the view: the photo on one side, KiCad's drawing on the other | translate |
| look | a 3D render's settings (lighting, colours, outline): "Customise" changes it | translate; the look codes keep |
| field of view, orthographic | the 3D camera's angle; no perspective (KiCad's renders) | translate |
| layer stack | the 3D view of the board's layers pulled apart | translate |
| sheet, symbol, wire, label, sheet pin, sheet block | the schematic's parts (KiCad's terms; "root" is the top sheet) | translate as KiCad does |
| order code | a part's maker and part number, as you order it | translate |

## How the language is chosen

The first match wins:

1. `?lang=xx` in the URL, for that visit only. It goes before the hash (the routes live in the hash):
   `…/seek-thermal-pcb-redraw/?lang=uk#/b/Mosaic_PCB604_REV_B`.
2. The choice saved from the switch (`localStorage["seek-thermal-pcb-redraw:lang"]`, beside the theme's
   `seek-thermal-pcb-redraw:theme`; storage that throws counts as no choice).
3. The first entry of `navigator.languages` that matches an offered language: by its exact tag, then by its primary
   subtag (`pt-BR` → `pt`, `sr-Cyrl-RS` → `sr`, `zh-TW` → `zh-Hans`, `en-GB` → `en`).
4. English.

Only offered languages match: a `?lang=` for a language without a folder falls through. `main.tsx` renders only after
`initI18n()` (an async start: no top-level await, which would re-chunk the bundle), so English never flashes first. A
switch loads the language first, then re-renders; one that fails to load (offline) leaves the page as it was.
`<html lang>` always matches the language in use: its code, or the more specific tag the table names (`htmlLang`: `pt`
is `pt-PT`, `sr` is `sr-Latn`). A pick in the switch is saved and removes `?lang=` from the address (the hash stays). A
pick in one tab is followed by the site's other open tabs (`followLanguageChoice()`), which drop their own `?lang=`;
the theme does the same.

## Checks

All Playwright (`site/tests/`), run with the rest of the suite (`PW_CHANNEL=msedge npx playwright test`):

- `i18n_dict.spec.ts` (Node only): every translated folder against English (keys, `{params}`, `<slots>`, the plural
  categories of its language), a folder name that is no code of the table; the table's order and its plural
  categories against `Intl.PluralRules`; every English key used and every key the source names defined (the `boards:`
  and `pairs:` keys are built from the data); the `boards` and `pairs` namespaces against the data; the release
  labels; the photos' credits; the types (`@ts-expect-error` lines `tsc` checks); no value identical to English but
  for the technical names (`TECHNICAL`) and the words its language keeps (`KEPT`: a short, commented list per
  language: pin, pad, via, footprint, auto ...).
- `i18n.spec.ts`: the switch (shown only with a second language, the order, each option's `lang`, the label), `?lang=`,
  the saved choice, `navigator.languages`, `<html lang>`, plurals and numbers, no English flash, a failing load, a
  later pick over a slow one, two tabs; the real languages' chunks (an English first load fetches none, a pick only
  its own, once).
- `i18n_pseudo.spec.ts`: the pages (`PAGES`) and the viewer tabs (`VIEWS`: 3D with a picked part and the Customise
  drawer open, the layer stack, Layers with a part, a net, a search, turned and flipped, Boardview's panels with a
  part, a clicked pad, a net it lacks and two searches, schematic sheets with a part, a net, the path of sheets and a
  search, a pair with a join row clicked) and the Layers fallback without WebGL 2, in the pseudo language; it fails on
  English that is neither data (every string of the JSON the page shows: board, parts, pair, schematic, boardview,
  the copper's nets) nor in its short, commented allowlist (`ALLOW`); `SKIP` leaves out the no-JavaScript line and the
  languages' own names.
- `i18n_layout.ts`: the layout check of the next two (`findLayoutProblems`, in the page): no page overflow, nothing
  past the window's edge, no panel scrolling sideways (but the tables built to scroll), no text cut or spilling out of
  its box (buttons, labels, headings, table headers, tabs, a grid cell's label; in the panels too), no select option
  or placeholder wider than its room, on desktop no tab or segmented button on two lines, the header's links and
  buttons together in one row (the rows are not counted: the release badge of an unreleased build takes a row of its
  own with a wide font, in English too).
- `i18n_phone.spec.ts`: every offered language and the pseudo one at 360 and 390 px, on the pages and the viewer tabs;
  the phone's 3D tab past its tap-to-load gate with the Customise drawer open, in every language by the switch.
- `i18n_desktop.spec.ts`: 1440 px, nine views (the viewers' panels, the drawer, the tab row, the tables), each loaded
  once and shown in every offered language by the switch.
- `playwright.config.ts` sets `locale: "en-US"`, so the other tests run in English on any machine; so do the scripts
  that open a browser (`scripts/screens.mjs`, `screens3d.mjs`, `shot.mjs`, `shots.mjs`).

The second languages of these tests are fakes handed to the page before it starts: Playwright sets
`window.__siteI18nTest = { languages: [{ code, name?, dict, delayMs?, fail? }] }` with `addInitScript`
(`tests/i18n_helpers.ts`), and `src/i18n/extra.ts` offers them for that page load. A visitor's page never has them.
On the dev server, `?i18n=pseudo` (before the `#`) offers the pseudo language as "Pseudo (en-XA)", so the switch and
long, foreign-looking text can be looked at before any translation exists; the production build leaves that code out.
