# Site review, checkpoint 8 (v1.3.0 91d8634 .. a448b62: the language switch and 20 languages) - independent reviewer

**Verdict: ready for v1.4.0 after one dictionary fix (M1).** M1 is a sentence of About in 9 languages. The other
findings can follow in a later release. The switch, the language detection and the lazy loading work as specified,
with the real languages, on desktop and phone. All 19 languages are complete and render with no broken params, slots
or markup, and with no untranslated UI text. The tests pass on Windows and in the Linux container. The web job has a
wide margin under its 90 min limit.

- **M1 (must-fix):** `about:credits.models` reads "except the KiCad libraries" in pl, uk, bg, sr, es, it, pt, de and
  hu. The English means the KiCad libraries' licence exception. Each fix is one phrase per language (below). fr and ru
  are ambiguous (S6).
- **S1-S3 (layout, should-fix):**
  - S1: the Layers / Boardview left panel's zoom row (fit / reset) is too wide for the panel. With the Windows font
    this happens in Bulgarian only (+10 px). With the Linux font (DejaVu Sans) it happens in 11 languages (up to
    +30 px). The panel then gets a sideways scrollbar and the last button is cut.
  - S2: the Customise drawer's selects cut their option. In its default state this shows in English and 13 languages
    with DejaVu, and in Slovak with the Windows font. On phones, 10 languages' slider labels overrun their column.
  - S3: the search placeholders are cut in 5 languages (DejaVu) and in Italian (Windows, by a letter).
- **S4:** the tests would not catch any of S1-S3. The phone test exempts everything inside a scrolling panel, never
  opens the drawer, checks the 3D tab only behind its "Load" gate, and runs no desktop width. Nothing compares the
  real languages with English. Details in "The checks themselves".
- **S5:** SITE.md section 45 has no record of phase 3 (the translations).
- **S6:** about 40 translation fixes in 15 languages (wrong term, ambiguity, grammar), grouped by language below.

The owner's requirements are met. The language switch is the toolkit's, ported line for line. The 20 languages are
the toolkit's, in its order. Technical names stay English: refs, nets, pins, layer names, part values, file names,
board ids, the look codes and the schematic drawings. I checked this by script on the pages and in the dictionaries.
There is no machine-translation note.

**Tests and runs:**

| Run | Passed | Skipped | Failed | Flaky | Time |
| --- | --- | --- | --- | --- | --- |
| Windows (Edge), normal, a448b62 (the coordinator's run) | 263 | 103 | 0 | - | 3.2 min |
| Windows (Edge), `CI=1`, a448b62 (the coordinator's run) | 263 | 103 | 0 | 0 | 10.7 min |
| Linux container (`playwright:v1.66.0-noble`, DejaVu Sans, 4 CPUs, `CI=1`), 5129331 (a448b62 changes only README.md) | 263 | 103 | 0 | 0 | 35.2 min, memory peak 3.76 GB |
| My build of a448b62 (`tsc` + `vite build`) | ok | | | | 2.3 s + 13 s data copy |
| `tools/ci_checks.py` | OK (yaml 856, python 43, links 23 docs, photos 77, leaks 2115 files, names) | | | | |
| My behaviour script, real languages (no test fakes) | 16 detection cases, 20 `<html lang>` / label rows, keyboard, tabs, deep link, persistence, lazy chunks: all as specified | | | | |
| My layout crawl: 20 languages x 21 looks (14 views + clicks / searches / the drawer) | 1440 px DejaVu 420 looks, 1440 px Windows font 420, 360 px DejaVu 420, 1920 px (8 languages) 168, 1440 px light theme (6 languages) 126: 0 page overflows, 0 params / slots / markup showing; panel / select / placeholder findings in S1-S3 | | | | |
| 6 translation reviewer agents, every entry of the 19 languages (+ my check of their findings and of M1 in all 19) | must: M1 (one sentence, 9 languages); ~40 should; ~110 nice | | | | |

## Where I am

- Done. This report is written. My preview servers (5179, 5191) are stopped. I ran no containers of my own: I used the
  coordinator's Linux run, which had ended ("docker exit 0").

## Must-fix

### M1. The KiCad library licence sentence says "except the KiCad libraries" in nine languages

**Where:** `about:credits.models` (About, "Credits"). English: "Standard part models in the 3D views come from the
KiCad library (CC-BY-SA-4.0 with the KiCad libraries' exception for designs and generated files)."

**What is wrong:** the English names the library licence's exception clause (the "KiCad Libraries Exception": designs
made with the libraries are not bound by the share-alike). Most translations used the possessive "of", which in these
languages is the idiom for "except". The sentence then says the CC-BY-SA licence applies "except the KiCad libraries
for designs and generated files". That is wrong, and it is a licence statement.

**Evidence:** the dictionaries (`site/src/i18n/locales/<code>/about.ts`); the pl reviewer agent and I found it
independently. In each language the phrase in parentheses is quoted below. Replace only that phrase; the rest of the
entry stays.

| Lang | Now | Fix |
| --- | --- | --- |
| pl | `(CC-BY-SA-4.0 z wyjątkiem bibliotek KiCad dla projektów i plików wygenerowanych)` | `(CC-BY-SA-4.0 z klauzulą wyjątku bibliotek KiCad dla projektów i plików wygenerowanych)` |
| uk | `(CC-BY-SA-4.0 з винятком бібліотек KiCad для проєктів і згенерованих файлів)` | `(CC-BY-SA-4.0 з ліцензійним винятком бібліотек KiCad для проєктів і згенерованих файлів)` |
| bg | `(CC-BY-SA-4.0 с изключението на библиотеките на KiCad за проекти и генерирани файлове)` | `(CC-BY-SA-4.0 с лицензионното изключение на библиотеките на KiCad за проекти и генерирани файлове)` |
| sr | `(CC-BY-SA-4.0, uz izuzetak KiCad biblioteka za dizajne i generisane datoteke)` | `(CC-BY-SA-4.0, sa licencnim izuzetkom KiCad biblioteka za dizajne i generisane datoteke)` |
| es | `(CC-BY-SA-4.0 con la excepción de las bibliotecas de KiCad para diseños y archivos generados)` | `(CC-BY-SA-4.0 con la cláusula de excepción de las bibliotecas de KiCad para diseños y archivos generados)` |
| it | `(CC-BY-SA-4.0 con l’eccezione delle librerie di KiCad per i progetti e i file generati)` | `(CC-BY-SA-4.0 con la clausola di eccezione delle librerie di KiCad per i progetti e i file generati)` |
| pt | `(CC-BY-SA-4.0 com a exceção das bibliotecas do KiCad para projetos e ficheiros gerados)` | `(CC-BY-SA-4.0 com a cláusula de exceção das bibliotecas do KiCad para projetos e ficheiros gerados)` |
| de | `(CC-BY-SA-4.0 mit der Ausnahme der KiCad-Bibliotheken für Designs und erzeugte Dateien)` | `(CC-BY-SA-4.0 mit der Ausnahmeklausel der KiCad-Bibliotheken für Designs und erzeugte Dateien)` |
| hu | `(CC-BY-SA-4.0, a KiCad-könyvtárak tervekre és generált fájlokra vonatkozó kivételével)` | `(CC-BY-SA-4.0, a KiCad-könyvtárak tervekre és generált fájlokra vonatkozó kivételi záradékával)` (medium confidence: a Hungarian reader should confirm) |

The other eight say it unambiguously and need nothing: cs, sk, sl "doplněná o výjimku …" ("supplemented with the
exception"); et, lt, lv "with the libraries' exception" (genitive before the noun); ro "cu clauza de excepție"; zh
"例外条款". fr and ru are ambiguous, so they are in S6.

## Should-fix

### S1. Layers / Boardview: the left panel's zoom row is wider than the panel (bg on Windows; 11 languages with the Linux font)

**Where:** `components/Layers.tsx:578-583` (and `LayerView.tsx:309-312`, `Boardview.tsx:687-690`). The row is
`.seg` with "+", "-", `viewer:zoom.fit` and `viewer:orient.reset`. `.seg button` is `flex: 1; white-space: nowrap`
(`styles.css:153`). The buttons cannot shrink below their words. The panel's inner width is 248 px, and the panel is
`overflow-y: auto`, so overflow-x is auto too.

**Steps:** open `?lang=bg#/b/Mosaic_PCB604_REV_B/layers?part=U2` at 1440 px and scroll the left panel to its end.

**Evidence:** I measured the panel's scrollWidth and the elements past its inner edge (work/site/review_cp8/widest_*.json).
- Windows font: bg Layers is 258 in 248 px. The "нулиране" (reset) button and the flip button run 10 px past the
  edge, and the panel shows a sideways scrollbar. This is the only language affected with this font. Crop:
  `crops/m_zoomrow_bg_win1440.png`.
- DejaVu Sans (the Linux runner's font, and that of some Linux desktops):

  | Language | Layers | Boardview |
  | --- | --- | --- |
  | bg | +30 | +20 |
  | hu | +17 | 0 |
  | es | +14 | +4 |
  | fr | +14 | +4 |
  | ru | +13 | +3 |
  | uk | +12 | +2 |
  | lv | +11 | +7 |
  | lt | +11 | 0 |
  | ro | +11 | 0 |
  | pt | +5 | 0 |
  | de | +4 | 0 |

  The bg crop with DejaVu (`crops/m_zoomrow_bg_dv1440.png`) shows "нулиран" cut and the ⇅ button half gone. English
  fits (`crops/m_zoomrow_en_dv1440.png`). Every other row of the panel stretches to the same width as the zoom row.

**Why it matters beyond bg:** the translators already shortened these words to fit (cs "vše", sk "všetko" /
"pôvodná", sl "vse" / "privzeto"; ROUND2_NOTES). The layout, not the words, is the limit.

**Fix (one CSS rule):** let these buttons shrink and wrap. For example, `.lv-panel .seg button { min-width: 0;
white-space: normal; overflow-wrap: anywhere; line-height: 1.2; }`. Or give "+" / "-" a fixed `flex: 0 0 34px` so fit
and reset get the rest. After that, the translators' shortened words could go back to the full ones.

### S2. The Customise drawer: selects cut their option, and on phones long slider labels overrun their column

**Where:** `site/src/looks.css:16-19, 64-65`. `.lk-field` is `grid-template-columns: 7.5em 1fr` (phones `6.5em 1fr`).
The selects get 194 px (phones 188 px). `.lk-slider` labels have a 7.5em / 6.5em column.

**Evidence** (crawl; option widths measured with the select's own font):

- **The default state shows a cut option.** "Colours" shows the board's palette, "Start from" the board's default:
  - Windows font: Slovak `model3d:pal.PG` "Zelená (predvolená pre zelené dosky)", 217 px in 194 (crop
    `crops/s_drawer_sk_win1440.png`: "Zelená (predvolená pre zelené do").
  - DejaVu: English "Green (the green boards' default)" (222 in 194), and cs, de, es, it, lv, lt, hu, sk, sl, sr, bg,
    ru, uk. es, sk, sr, bg and ru also cut `model3d:start.default` (up to 213 px).
- **Options cut when picked**, Windows font: English "Orthographic camera (as KiCad's renders)" (241 px). Also cs, es,
  fr, pt, sk, sl, zh (their `model3d:start.orthographic`, 199-264 px), and cs / sk / sl `pal.PB`.
- **Phones (360 px, DejaVu): the slider labels' longest word is wider than the 6.5em column**, so it overlaps the
  slider by 2-14 px:
  - ro "Luminozitatea componentelor" (100 in 86), bg "Яркост на компонентите" (100 in 86), et "Komponentide
    heledus", ru "Яркость компонентов", sr "Svetlina komponenata", es / pt "Claridad / Claridade dos componentes",
    lv "Apgaismojums", it "Illuminazione";
  - de "Ausgangspunkt" (`model3d:drawer.start`) and the colour row "Bestückungsdruck" (`model3d:colour.si`, 121 in 99).

**Fix (layout, fixes English too):** put each `.lk-field` label above its select (`grid-template-columns: 1fr`, the
label on its own row). The select then gets the drawer's full ~334 px. Also give the labels `overflow-wrap: anywhere`
(or `hyphens: auto` with the page's `lang`). ROUND2_NOTES asked for this too. If the layout stays, shorten the shown
defaults: sk `pal.PG` "Zelená (pre zelené dosky)", and English "Green (green boards' default)".

### S3. The search placeholders are cut (5 languages with DejaVu, Italian with the Windows font)

**Where:** the Layers / Boardview / Schematic search fields (`.lv-search input`, 194 px of text at 1440 px;
`styles.css:181`).

**Evidence** (crawl):
- DejaVu, Layers and Boardview:
  - bg "означ., MPN, верига; Enter" 207 in 194;
  - it "parte, MPN o collegamento" 204;
  - sk "súčiastka, MPN, spoj; Enter" 203;
  - sr "oznaka, MPN, mreža; Enter" 202;
  - cs 195 (by a pixel).
- English, Schematic: "reference or text; Enter" 176 in 174 (DejaVu); de "Referenz oder Text; Enter" 190 in 174.
- Windows font: it "parte, MPN o collegament" (the last letter cut; crop `crops/s_search_it_win1440.png`).
- Crops: `crops/s_search_sk_dv1440.png`, `crops/s_search_en_sch_dv1440.png`.

The translators already dropped "; Enter" in et, hu, it, lt, ru, sl, uk, and six languages use a shorter, inconsistent
word for "part" (fr pièce, es pieza, it parte, pt peça, lt detalė, lv detaļa; S6 / N2). The field is the limit.

**Fix:** move the "Enter" hint out of the placeholder (it is the form's submit key; a `title` or the help line can say
it). Or let the placeholder shrink: `font-size: 0.85em` and `text-overflow: ellipsis` on `.lv-search input::placeholder`.
Then the full words can come back.

### S4. The checks would not catch S1-S3, and nothing compares the real languages with English

What the tests check well (I read all four files):
- `i18n_dict` parity is real. It fails on a missing or extra key, a dropped param or slot, and a wrong plural set,
  and `tsc` refuses the same at build.
- The key-usage and data tests are real.
- `i18n.spec` covers every behaviour of the switch, with test fakes.
- The pseudo test catches hard-coded English (its self-check plants some).

Gaps, in order of value:
1. **`i18n_phone.spec.ts` exempts everything inside a scrolling ancestor** (`inScroller`: any ancestor with
   overflow-x auto / scroll / hidden / clip). Every viewer panel is `overflow-y: auto` (so overflow-x is auto), which
   means the panels' buttons and labels are never checked. It does not check select options or placeholders, it never
   opens the Customise drawer, and on a phone it sees the 3D tab only behind its "Load the 3D model" gate (it does
   not tap it). Its `settle` is networkidle + 300 ms, with no viewer-ready wait. Evidence: in the Linux container (the
   DejaVu font) the phone test passed for all 19 languages, while my crawl found S2's phone label spills in 10
   languages.
2. **No desktop width in any real language.** S1 and S3 are 1440 px findings. In CI the font is DejaVu, so a 1440 px
   pass would have caught S1 in 11 languages.
   - Suggestion: run the phone test's `findProblems` also at 1440 x 900 per language.
   - Count a panel whose scrollWidth exceeds its clientWidth as a problem, except `.scroll-x` tables and the tab row.
   - Measure each select's shown option and each placeholder against its box (canvas `measureText`, as
     work/site/review_cp8/scripts/crawl.mjs does).
   - Open the drawer and tap the phone 3D gate.

   Time: my crawl takes ~28 s per language at 1440 px on Windows. In the container, with software WebGL, expect
   ~2-3 min per language, which fits the margin below.
3. **No check of real languages against English.** A value a translator left in English passes every test. Two cheap
   checks:
   - in `i18n_dict`, list each language's values identical to English minus a commented allowlist. Today it would
     list 11-46 per language, all accepted loanwords and param-only strings (work/site/review_cp8/ident.txt);
   - parity of `**`, `*` and backticks (the parity test compares params and slots only). Today all 19 agree, by my
     script.
4. **No test of the real lazy chunks:** that the first load fetches no language chunk and a pick fetches exactly one.
   `i18n.spec` uses fakes from `window.__siteI18nTest`, which never touch `import.meta.glob`. A test could watch
   `page.on("request")` for `/assets/<code>-*.js`. My script found it right today (Behaviour, below).

### S5. SITE.md section 45 has no record of phase 3 (the translations)

Section 45 ends with the notes "For the translators of round 2". It does not record:
- that 19 languages went live (b5e865c..5129331);
- the six translator groups and their staging-then-move method;
- the runs at a448b62 (263 / 103 / 0 on Windows and Linux);
- the entry chunk's size now (272.00 kB, 86.45 kB gzip) and the 19 chunks (29-47 kB, 10-12 kB gzip);
- the layout limits the translators worked around (ROUND2_NOTES: the drawer selects, the search field, the zoom row,
  the selection panel's nets).

The title still says "phase 1" while the section also holds phase 2. **Fix:** a "Phase 3" sub-section with the above,
and the title "Languages: the i18n system, the switch, the dictionaries and 19 translations".

### S6. Translation fixes (should-level), by language

The full lists, with the NICE items, are in "Translation fixes by language" below. The should-level ones:

- **cs:** label is "návěští" in `schematic:keys` / `schematic:hint`; KiCad 10's Czech says "označení".
- **de:** `model3d:keys` says "zwei Finger" for both pan and pinch.
- **et:**
  - `viewer:link.layers` / `schematic:pair.inLayers` "kihtides" do not name the tab „Kihid“;
  - the five `*InSentence` panel names are lower case inside quotes.
- **es:** `board:dl.releaseText` "el CI" reads "the integrated circuit".
- **fr:**
  - `model3d:colour.default` "défaut" (defect);
  - `model3d:drawer.reset` "rétablir le défaut";
  - M1's sentence is ambiguous: `avec l’exception des bibliothèques KiCad` -> `avec la clause d’exception des
    bibliothèques KiCad`.
- **hu:**
  - "csípés" (a sting) for pinch in four keys-help lines;
  - `pair:join.title` "Ahol csatlakoznak" is a bare relative clause.
- **it:** `board:dl.allZip` "Tutte le nove schede" -> "Tutte e nove le schede".
- **lv:** two `boards:*.text` read as the board doing the using ("…, izmanto kopā ar …" -> "…, ko izmanto kopā ar …").
- **pl:** `layers:fallback.help.photos` / `.bottom` "Użyj „{bottom}”" is ungrammatical -> "użyj przycisku „{bottom}”".
- **ro:** "o via" (feminine) in `stack3d:order` / `boardview:hint`; the rest of the site says "un via".
- **ru:**
  - the clauses of `schematic:hint` / `schematic:keys` run together;
  - M1's sentence is ambiguous: `с исключением библиотек KiCad` -> `с лицензионным исключением библиотек KiCad`.
- **uk:** the clauses of `schematic:hint` / `schematic:keys` run together.
- **sr:** `model3d:keys` "desno prevlačenje" reads "drag to the right".
- **bg:** `pairs:S304_18FPS+Mosaic_PCB604_REV_B.contact1-4` "се среща с" (meets) -> "се свързва с".
- **zh-Hans:**
  - `about:what.text` "底层照片" reads "bottom-layer photos";
  - `model3d:slider.light` "光照" is the same label as the Lighting list;
  - `model3d:partsGloss.title` ends "更亮" (brighter).

## Nice-to-have

- **N1. de, 3D tab:** with DejaVu the mode button "die Platine mit ihren Bauteilen" wraps to two lines at 1440 px.
  `.tab-mode { max-width: 460px }` splits 460 px between the two buttons. With the Windows font it fits (crop
  `crops/n_mode_de_win1440.png`). Fix: `max-width: none` from 720 px up, or `flex: none` on the buttons.
- **N2. "part" in the search placeholders:** fr / es / it / pt / lt / lv use a shorter word there than everywhere else
  (pièce / componente, pieza / componente, parte / componente, peça / componente, detalė / komponentas, detaļa /
  komponents). Restore it once S3 frees room.
- **N3. A non-English first visit loads the language chunk after the entry.** That is one more round trip; the page
  is blank until then (by design: no English first). The chunk is small (de 10.7 kB gzip). With a 1.5 s delay on the
  chunk, the first render came at 1.57 s, in German. If it ever matters, theme.js (already run before the app) could
  read `?lang=` and the saved choice and add a `<link rel="modulepreload">`. That needs the hashed chunk names in
  index.html, so it is not worth it now.
- **N4. README.md** says the schematic sheets "stay as they are". It means the drawings: the top sheet's name "root"
  translates in the viewer (`schematic:root`). Suggest "the schematic drawings".
- **N5. Outside this checkpoint, seen in passing (English too, data, not i18n):**
  - the schematic search hits show escaped arrows `-&gt;` ("+2V8 -&gt; L6 -&gt; U2 USB0 supply") in Mosaic's
    schematic text;
  - a KiCad net name shows `Net-(U2E-P1_1{slash}BOOT0)` with KiCad's `{slash}` escape;
  - S304_Nano_27FPS's die description says "(the user's list: …)";
  - the selection panel's pins table cuts long net names at 288 px (ROUND2_NOTES; English too).
- **N6.** ArrowDown on the focused, closed select switches the language at once (Windows' native select; the toolkit
  behaves the same). The choice is saved, so a keyboard user can change language by accident. No change proposed; the
  owner may want to know.
- **N7. The translation NICE items** (~110), in the per-language lists below.

## Translation fixes by language

How the 19 were checked:
- **Six reviewer agents** read every entry of every language (509 English strings with the plural forms), each in a
  file of its own (work/site/review_cp8/tr_*.md, not in git), against the README's rules and KiCad 10's own
  catalogues. I checked their must and should items.
- **The licence sentence (M1)** I checked myself, in all 19.
- **Mechanics, by script** (dicts.json):
  - every `{param}`, `<slot>`, `**`, `*` and backtick as in English, in all 19;
  - one quotation style per language and no straight quotes: de / cs / sk / et / lt / lv / sr / bg „…“; pl / ro /
    hu „…”; sl »…«; es / it / pt «…»; fr « … » with no-break spaces; ru / uk «…»; zh “…”;
  - units: kB / MB in Latin script, fr ko / Mo, ru / uk / bg КБ / МБ and мм, zh KB / MB;
  - one form of address per language;
  - Serbian: Latin script only, ekavian;
  - Portuguese: European (no Brazilian form; pt-PT plural rules in format.ts);
  - zh-Hans: every Han character in GB2312;
  - the Layers group names and the tab name in `board:photos.text` are the tab / group labels' own words, in all 19
    (consistency_layers.txt);
  - every plural entry read for 0 / 1 / 2 / 5 / 21 / 22 (and 3 / 4 for sl; 11-20 for lt / lv / ro): no wrong form.
- **On the pages** (crawl, all views): no text identical to English where Chinese translates it, except accepted
  loanwords:
  - "commit": cs es fr it pl pt ro sk sl;
  - "pin": de es it pl ro sr;
  - "Download(s)": de it;
  - "footprint": hu pl pt;
  - "Photos", "Net", "Orientation", "rotation", "vias", "Licences", "auto": fr;
  - "Datasheet": it;
  - "Contrast": ro;
  - "3D render" / "KiCad render": sr;
  - "Ref": cs sk;
  - "Copyright": 9 languages, a coordinator decision.

Each line: key, the current value (quoted) -> the replacement. Medium-confidence items are marked (m).

**pl.** Must: M1. Should:
- `layers:fallback.help.photos`: "… użyj „{bottom}”, aby zobaczyć je jak od spodu." -> "… użyj przycisku „{bottom}”, aby
  zobaczyć je jak od spodu."
- `layers:fallback.help.bottom`: "Użyj „{bottom}”, aby zobaczyć ją jak od spodu." -> "Użyj przycisku „{bottom}”, aby
  zobaczyć ją jak od spodu."

Nice:
- `common:fullscreen.leave` -> "Wyjdź z pełnego ekranu (Esc)";
- `about:untested` "zanim na nim polegasz" -> "zanim zaczniesz na nim polegać" (m);
- `model3d:keys` "prawy przycisk / dwa palce" -> "przeciągnij prawym przyciskiem / dwoma palcami";
- `pairs:S206_32FPS+…` / `S206_8FPS+….contact1` "jego jednopolowa sieć P3_7" -> "jego sieć P3_7 z jednym polem
  lutowniczym" (m).

**cs.** Should:
- `schematic:keys` and `schematic:hint`: "návěští" -> "označení" (KiCad 10 cs) (m).

Nice:
- `common:fullscreen.leave` -> "Ukončit režim celé obrazovky (Esc)";
- `layers:fallback.help.photos` "Jedna fotografie originálu samotná" -> "Samotná fotografie originálu";
- `model3d:partsGloss.title` "jak modely přicházejí" -> "jak jsou modely dodány";
- `boardview:zoom.fitTitle` "přizpůsobit (0)" -> "celá deska (0)";
- `viewer:link.stack` "ve 3D skladbě vrstev" -> "ve 3D s oddálenými vrstvami" (m).

**sk.** OK. Nice:
- `common:fullscreen.leave` -> "Ukončiť režim celej obrazovky (Esc)";
- `layers:keys` / `boardview:hint` "Ukázanie:" -> "Ukázanie myšou:" (m);
- `layers:fallback.help.photos` "Jedna fotografia originálu samotná" -> "Samotná fotografia originálu";
- `model3d:partsGloss.title` "ako modely prichádzajú" -> "ako sú modely dodané";
- `boardview:zoom.fitTitle` -> "celá doska (0)";
- `viewer:link.stack` -> "v 3D s oddialenými vrstvami" (m);
- `boards:Nano_PCB5070_REV_8.text` "s konektorom USB-C" -> "so zástrčkou USB-C";
- S2: `model3d:pal.PG` is cut in the drawer even with the Windows font.

**de.** Must: M1. Should:
- `model3d:keys` "Rad / zwei Finger = zoomen" -> "Rad / Pinch-Geste = zoomen".

Nice:
- "Pinch-Geste" also in `layers:fallback.keys`, `schematic:keys`, `boardview:keys`;
- `layers:keys` "deren Netz" -> "das Netz";
- `viewer:orient.reset` "zurück" -> "Standard";
- `model3d:edge.none` "Keiner" -> "Ohne";
- `model3d:colour.si` "Bestückungsdruck" spills on phones (S2): "Druck" if not fixed by layout.

**et.** Should:
- `viewer:link.layers` "kihtides" -> "vahekaardil „Kihid“";
- `schematic:pair.inLayers` "{ref} kihtides ({board})" -> "{ref} vahekaardil „Kihid“ ({board})". Both are longer:
  check the selection panel;
- quoted panel names in `common:panel.hideTitle` / `showTitle`: `layers:panel.layersInSentence` "kihid" -> "Kihid",
  `viewer:panel.selectionInSentence` "valik" -> "Valik", `boardview:panel.viewInSentence` "vaade" -> "Vaade",
  `boardview:panel.infoInSentence` "teave" -> "Teave", `schematic:panel.sheetsInSentence` "lehed" -> "Lehed".

Nice:
- `model3d:drawer.reset` "lähtesta vaikimisi" -> "taasta vaikesätted" (m);
- `boardview:keys` "ratas või näpistus suumimiseks" -> "suumimiseks kasutage ratast või näpistust";
- `board:dl.d356` / `boardview:files.text` "IPC-D-356 võrguloend" -> "IPC-D-356-võrguloend";
- `board:facts.finish` "Pinnaviimistlus" -> "Viimistlus".

**hu.** Must: M1. Should:
- "csípés" -> "csippentés" in `layers:fallback.keys`, `model3d:keys`, `boardview:keys` ("csípéssel" ->
  "csippentéssel"), `schematic:keys`;
- `pair:join.title` "Ahol csatlakoznak" -> "Hol csatlakoznak?" (m).

Nice:
- `home:intro.text` "a Boardview nézetet" -> "a Boardview-nézetet";
- `viewer:orient.reset` "vissza" -> "alaphelyzet";
- `model3d:drawer.reset` "alapértelmezés visszaállítása" -> "alaphelyzet" (m);
- `model3d:drawer.copyBlocked` -> "másolás letiltva".

**es.** Must: M1. Should:
- `board:dl.releaseText` "el CI los genera" -> "la integración continua (CI) los genera".

Nice:
- `layers:keys` "clic en un pad / pista / vía / zona" -> "clic en un pad / una pista / una vía / una zona";
- `model3d:axes.label` "para mirar a lo largo de ella" -> "para mirar a lo largo de su eje";
- `viewer:sel.zoomTo` "acercar" -> "encuadrar" (m);
- `layers:help.inner` / `layers:fallback.help.inner` "~2-3 mil" -> "~2-3 mil (milésimas de pulgada)" (optional);
- the placeholders' "pieza" (N2).

**fr.** Should:
- `model3d:colour.default` "défaut" -> "par défaut";
- `model3d:drawer.reset` "rétablir le défaut" -> "rétablir par défaut";
- M1's sentence: `(CC-BY-SA-4.0 avec l’exception des bibliothèques KiCad …)` -> `(CC-BY-SA-4.0 avec la clause d’exception
  des bibliothèques KiCad …)` (m).

Nice:
- `model3d:start.default` "Par défaut de cette carte" -> "Apparence par défaut" (m);
- `model3d:keys` "glisser clic droit" -> "glisser avec le clic droit";
- `model3d:partsGloss.title` "plus = plus brillants" -> "au-delà = plus brillants";
- `board:dl.releaseText` "la CI" -> "l’intégration continue (CI)";
- the placeholders' "pièce" (N2).

**it.** Must: M1. Should:
- `board:dl.allZip` "Tutte le nove schede e le cinque coppie" -> "Tutte e nove le schede e le cinque coppie".

Nice:
- `about:licences.intro` "coprono il lavoro dell’autore" -> "coprono solo il lavoro dell’autore";
- `boardview:notHere.net` / `.part` "Non su questa scheda: …" -> "Non presente su questa scheda: …";
- S3: `layers:search.placeholder` is cut even with the Windows font: keep it short until S3's fix.

**pt** (European; no Brazilian form found). Must: M1. Nice:
- `home:intro.hover` "um mosaico" -> "um cartão" (the board "Mosaic" is on the same page) (m);
- `viewer:sel.zoomTo` "aproximar" -> "enquadrar" (m);
- `model3d:axes.label` "ao longo dela" -> "ao longo do seu eixo";
- `layers:fallback.help.photos` "Uma fotografia do original sozinha" -> "Só uma fotografia do original";
- `about:site.text` "sem análises" -> "sem estatísticas de visitas";
- `pairs:S304_18FPS+Mosaic_PCB604_REV_B.contact1-4` "em nível baixo" -> "no nível baixo" (m);
- the placeholders' "peça" (N2).

**ro.** Should:
- `stack3d:order` "Faceți clic pe o via sau pe cupru pentru rețeaua lui." -> "Faceți clic pe un via sau pe cupru pentru
  rețeaua lui.";
- `boardview:hint` "Faceți clic pe un pad sau pe o via: rețeaua lor (…" -> "Faceți clic pe un pad sau pe un via:
  rețeaua lui (…".

Nice:
- `boardview:found.none` "Nimic găsit" -> "Niciun rezultat";
- `model3d:gloss.title` -> "Luciul măștii (la iluminarea „Mat moale” și „Satinat”)" (m);
- "Mască de lipire" -> KiCad's "Mască de lipit" (`layers:group.mask`, `board:facts.maskSilk`, `home:intro.text`),
  optional.

**lt.** OK. Nice:
- the placeholders' "detalė" (N2; the reviewer suggests "nuoroda", which needs S3's room);
- `board:dl.glb` "suglaudintas meshopt" -> "suglaudintas su meshopt".

**lv.** Should:
- `boards:Mosaic_PCB604_REV_B.text` "…, izmanto kopā ar četrām no sensora platēm." -> "…, ko izmanto kopā ar četrām no
  sensora platēm.";
- `boards:Nano_PCB5070_REV_8.text` "…, izmanto kopā ar sensora plati S304_Nano_27FPS." -> "…, ko izmanto kopā ar sensora
  plati S304_Nano_27FPS.".

Nice:
- `home:tile.usedWith` / `board:head.usedWith` "izmanto kopā ar" -> "izmantota kopā ar" (m);
- `viewer:info.asDrawn` "kā zīmēts KiCad" -> "kā zīmēts KiCad vidē";
- `model3d:drawer.reset` "atiestatīt noklusējumu" -> "atjaunot noklusējumu" (m);
- the placeholders' "detaļa" (N2).

**sl.** OK. Nice:
- `board:photos.text` "pod Fotografije ali Rentgen" -> "v skupini Fotografije ali Rentgen";
- `viewer:link.stack` "v 3D-zgradbi slojev" -> "v 3D-pogledu razmaknjenih slojev" (m);
- `layers:outlines.title` "kot v Boardview" -> "kot v zavihku Boardview";
- `layers:opacity` "neprosojnost KiCada {pct} %" -> "neprosojnost risbe {pct} %";
- `model3d:rig.L2` "Mehka, mat" -> "Mehka mat";
- `model3d:start.orthographic` -> "Ortografska kamera (kot KiCad)" (S2).

**sr** (Latin only, ekavian: checked). Must: M1. Should:
- `model3d:keys` "desno prevlačenje / dva prsta = pomeranje" -> "prevlačenje desnim tasterom / dva prsta = pomeranje".

Nice:
- `layers:help.inner` / `layers:fallback.help.inner` "pomak" -> "pomeraj";
- `layers:outlines.title` "kao u Boardview" -> "kao u Boardviewu";
- `viewer:link.layers` / `schematic:pair.inLayers` -> "u kartici Slojevi" (optional);
- "3D render" / "KiCad render" kept as loanwords (accepted).

**bg.** Must: M1. Should:
- `pairs:S304_18FPS+Mosaic_PCB604_REV_B.contact1` to `contact4`: "се среща с" / "се среща със" -> "се свързва с" / "се
  свързва със" (the rest unchanged) (m).

Nice:
- `layers:opacity` "непрозрачност на KiCad {pct}%" -> "непрозрачност на чертежа {pct}%";
- `layers:fallback.help.photos` "Една снимка на оригинала самостоятелно" -> "Само снимката на оригинала";
- `home:pairs.splitOf` / `pairs:*.split` "разделен на две вариант" -> "разделен вариант" (m);
- S1: `viewer:zoom.fit` "побиране" + `viewer:orient.reset` "нулиране" are the widest pair; until S1's fix, "побир." /
  "нул." would fit.

**ru.** Should:
- `schematic:hint` -> "Щёлкните символ, чтобы увидеть его компонент; вывод, провод или метку — чтобы увидеть их цепь;
  блок листа — чтобы открыть его лист. Поиск по обозначению или тексту.";
- `schematic:keys` the same split ("…его компонент; вывод, провод или метку — чтобы увидеть их цепь; блок листа — чтобы
  открыть его лист. F — весь экран.");
- M1's sentence: `с исключением библиотек KiCad` -> `с лицензионным исключением библиотек KiCad`.

Nice:
- `boardview:keys` "Esc — сброс" -> "Esc — очистить";
- `model3d:start.orthographic` "Ортогональная (как в KiCad)" -> "Ортогональная камера (KiCad)".

**uk** (no Russianisms found). Must: M1. Should:
- `schematic:hint` -> "Клацніть символ, щоб побачити його компонент; вивід, провід або мітку — щоб побачити їхнє коло;
  блок аркуша — щоб відкрити його аркуш. Пошук за позначенням або текстом.";
- `schematic:keys` the same split.

Nice:
- `boardview:keys` "Esc — скинути" -> "Esc — очистити";
- `model3d:start.orthographic` -> "Ортогональна камера (KiCad)";
- `about:site.text` "Зібрано GitHub Actions" -> "Зібрано за допомогою GitHub Actions";
- `board:pdf.text` "Схема у PDF" -> "Схема в PDF";
- `layers:what.photoAndDrawing` "фото і креслення" -> "фото й креслення".

**zh-Hans** (simplified only; mainland terms). Should:
- `about:what.text` "作者在 KiCad 中对照底层照片审查了每一块电路板" -> "作者在 KiCad 中以照片为底图审查了每一块电路板";
- `model3d:slider.light` "光照" -> "光照强度";
- `model3d:partsGloss.title` "元件的光亮程度：…，更高 = 更亮）" -> "元件的光泽程度：…，更高 = 光泽更强）".

Nice:
- `layers:outlines.title` "庭院" (courtyard): keep if it is KiCad zh_CN's word, else "占位区" (m).

## Behaviour (my script, the real dictionaries, no test fakes)

All on the HEAD build (`vite preview`, Edge), work/site/review_cp8/behave.json.

- **The switch.**
  - At 1440 / 720 px: the pill is 84 x 28 px beside the theme button, with the name shown. At 719 / 360 px: 42 x 28
    px, icon only (the toolkit: 640 px; decision 4). The invisible select covers the pill (82 x 26 px) at 16 px.
  - The header's links and buttons stay in one row (equal middles).
  - The accessible name is "Language" in the language in use (Jazyk, Sprache, Мова, 语言 …), from the sr-only label
    (`title` too).
  - The 20 options are in the toolkit's order, each with its own `lang` (pt-PT, sr-Latn).
  - Tab reaches it after the theme button (7th stop on About), with a 2 px focus ring on the pill.
- **Detection**, 16 cases, all as specified:
  - `?lang=de` before the `#`. `?lang=pt-BR` gives pt with `<html lang="pt-PT">`. `ZH-HANS` (case) and `zh` (primary)
    give zh-Hans. `?lang=xx` falls through to the browser's fr-CA, giving fr. `#/about?lang=de` (after the `#`) is
    ignored, by design.
  - A saved uk wins over the browser's fr; `?lang=de` wins over a saved uk.
  - Browser languages: pt-BR -> pt-PT, sr-Cyrl-RS -> sr-Latn, zh-TW -> zh-Hans, ja + de-AT -> de, en-GB + de -> en,
    ja + ko -> en, nb-NO + sl-SI -> sl.
- **`<html lang>`, label, title**: right for all 20 (e.g. sr: `sr-Latn`, "Jezik", "O projektu - …").
- **No English first**, with the real German chunk delayed by 1.5 s: the first render (1.57 s) has "Platinen", no
  "Boards", and `lang="de"`. The page is blank until then (N3).
- **Tabs, deep links, persistence:**
  - `?lang=de#/b/Mosaic_PCB604_REV_B/layers?part=U2&l=F.Cu` opens in German with its query.
  - A pick (pl) there saves pl, drops `?lang=` and keeps `#/b/…/layers?part=U2&l=F.Cu`.
  - A second tab opened with `?lang=it` follows the pick to pl and drops its `?lang=`.
  - The theme toggled in one tab follows in the other.
  - A reload keeps both pl and dark.
- **Lazy chunks:**
  - The first load fetches no language chunk.
  - A pick (lt) fetches `lt-*.js` (11.1 kB) and nothing else; a pick back and again fetches nothing.
  - `?lang=de` on the first load fetches the entry and `de-*.js` (10.7 kB) only.
- **First-load bytes**, home page, gzip transfer, v1.3.0 build vs HEAD build:
  - code (HTML, theme.js, CSS, JS): 81,221 -> 92,997 B (+11.8 kB, +14.5 %);
  - everything the home page fetches (with the images and data): 874,935 -> 886,711 B (+1.3 %).
- **The production bundle** has no pseudo text (no "⟦", no "en-XA"). It keeps the `window.__siteI18nTest` hook, by
  decision 7. That is harmless: only a script already running in the page could set it.

## Build and CI

- **Bundle:**
  - the entry chunk is 236.86 -> 272.00 kB (74.82 -> 86.45 kB gzip, +11.6 kB);
  - one chunk per language, 19 in all: zh-Hans 29.2 kB, Latin 30.8-33.8 kB, Cyrillic 45.4-46.7 kB (10.3-12.2 kB gzip);
  - the viewer chunks are unchanged in number (Layers 874.9 kB, fitView 607.6 kB, Model3D 114.0 kB, as at v1.3.0).
- **pages.yml** is unchanged since v1.3.0. The web job's estimate:
  - v1.3.0's Pages run: web job 42.5 min, of which the smoke test took 33.6 min, against 31.0 min for the same suite
    in the Linux container (x 1.08);
  - the suite now takes 35.2 min in the container, so the smoke step will take ~38 min on the runner and the web job
    ~47 min, against its 90 min limit (~43 min margin);
  - the i18n tests themselves take ~3.5 min of it (phone + pseudo, Linux).
- **`tools/ci_checks.py`:** OK. The new files carry no local paths or e-mails, the leaks check covers them, and
  `src/i18n/README.md`'s backtick paths pass the links check.

## The checks themselves

See S4. In short:
- parity, types, key usage and the data tests would fail on a missing key, a wrong param, slot or plural form, or a
  stale English text;
- `i18n.spec` tests every behaviour (with fakes);
- the pseudo test would fail on hard-coded English in the views it opens;
- the phone test would fail on page overflow, the header wrapping, and a spilling button or label outside a
  scrolling panel.

None of them would fail on:
- a translator's value left in English;
- a cut select option or placeholder;
- a button cut inside a viewer panel;
- the drawer;
- anything at desktop width.

## Docs

- **docs/SITE.md section 45:** accurate on the design, the decisions, phase 2 and its runs. What is missing is
  phase 3 (S5).
- **site/src/i18n/README.md:** accurate. It covers the API, the namespaces and owners, the plurals and the rules per
  language, the conventions and glossary, detection, and the checks.
- **README.md's paragraph:** accurate. It lists the 20 names, says `?lang=` goes before the `#` with the 20 codes, and
  says the switch is next to the theme switch. One wording: N4.

## Evidence and scripts (work/site/review_cp8/, not in git)

- **Scripts** (`scripts/`):
  - `behave.mjs`: the behaviour checks;
  - `crawl.mjs`: the layout and text crawl (`node crawl.mjs <width> <win|dv> [theme] [langs]`);
  - `analyze.mjs` / `leftover.mjs`: per language, the problems not in English / the texts identical to English;
  - `widest.mjs`: which element widens a panel;
  - `evidence.mjs`: the crops;
  - `ident.py`, `units.py`, `dump.ts`: the dictionary checks over `dicts.json`.
- **Results:**
  - `crawl_*.json` and `analyze_*.txt`: per language, the problems only it has;
  - `leftover_*.txt`: the texts identical to English;
  - `ident.txt`: the values identical to English;
  - `consistency_layers.txt`: tab and group names against `board:photos.text`.
- **Images:** crops in `crops/`; full screenshots per language and look in `shots/<font>_<width>/`.
- **Translation reviews:** `tr_*.md`, from `TR_BRIEF.md`; `side/<code>.txt` has English and the language side by side.

## Plan

1. Read SITE.md 45, the i18n README, the briefs, ROUND2_NOTES and the terms lists.
2. Read the code: the switch against the toolkit's, detect / store / main, the styles, the four test files.
3. Build HEAD, and v1.3.0 in a clone. Compare the bundles and the first-load bytes.
4. Behaviour with the real languages (script).
5. A layout and text crawl of the 20 languages x 21 looks, at 1440 and 360 px (DejaVu and the Windows font), plus
   1920 px and light theme samples.
6. Dictionary checks by script. Translation quality: six reviewer agents, one brief, all 19 languages; their must
   and should items checked.
7. The Linux results, the CI estimate, ci_checks, the docs.

## Progress

- Steps 1-7 done; the findings are above.
- The phone crawl at first stalled on the 3D tab's tap-to-load gate (a race in my script). I fixed the script and re-ran
  those six languages' phone views.
- My preview servers are stopped.
