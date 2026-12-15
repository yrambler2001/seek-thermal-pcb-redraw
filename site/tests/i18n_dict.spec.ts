// The dictionaries (docs/SITE.md section 45; ported from seek-thermal-firmware-toolkit packages/web/src/i18n's
// locales.test.ts, key-usage.test.ts and languages.test.tsx, MIT, the same owner). No browser: Node reads
// site/src/i18n. Run once (the desktop project).
//  - parity: every locale folder against English (every key and no other, the {params}, the <slots>, and exactly the
//    plural categories its language's Intl.PluralRules uses), and the folder's name a code of the table;
//  - the registry: the table's order (English, then Latin, Cyrillic, Chinese names, each by its native name), its
//    twenty codes, and their plural categories as the runtime gives them (PluralCategoriesOf in types.ts);
//  - key usage: every English key is named in the source, and every "ns:key" the source names exists;
//  - the data's English: the boards namespace says exactly what the data says (site/content/boards.yaml via
//    index.json), the pairs namespace what the pair maps say (schematic_common/pairs via pair.json), every release file
//    label of the data has its key, every photo credit has the form viewer:photoCredit translates;
//  - the types: a missing / extra key, a missing param, a wrong plural form do not compile (tsc in `npm run build`).
import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { en } from "../src/i18n/locales/en";
import { LANGUAGE_TABLE } from "../src/i18n/languages";
import { pluralCategories } from "../src/i18n/format";
import type {
  LooseDictionary, Message, MessageKey, PluralCategoriesOf, PluralCategory, PluralLanguage, TArgs, Translation,
} from "../src/i18n/types";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(here, "..", "src");
const LOCALES = path.join(SRC, "i18n", "locales");
const ENGLISH: LooseDictionary = en;

test.skip(({ isMobile }) => isMobile, "Node only: once is enough");

function texts(message: Message): readonly string[] {
  return typeof message === "string" ? [message] : Object.values(message);
}
function names(message: Message, pattern: RegExp): string {
  const found = new Set<string>(typeof message === "string" ? [] : ["count"]);
  for (const text of texts(message)) for (const match of text.matchAll(pattern)) found.add(match[1] ?? "");
  return [...found].sort().join(", ");
}
const PLACEHOLDER = /\{([A-Za-z_]\w*)\}/g;
const SLOT_TAG = /<([A-Za-z][\w-]*)\s*\/?>/g;

/** Every way `dict` (in language `code`) differs from English, as readable lines. */
function parityProblems(code: string, dict: LooseDictionary): string[] {
  const problems: string[] = [];
  const needed = pluralCategories(code);
  for (const [namespace, messages] of Object.entries(ENGLISH)) {
    if (dict[namespace] === undefined) problems.push(`namespace ${namespace} is missing`);
    for (const [key, english] of Object.entries(messages ?? {})) {
      const id = `${namespace}:${key}`;
      const own = dict[namespace]?.[key];
      if (own === undefined) { problems.push(`${id} is missing`); continue; }
      if (typeof own !== typeof english) {
        problems.push(`${id} should be ${typeof english === "string" ? "a string" : "plural forms"}`);
        continue;
      }
      if (typeof own === "object") {
        for (const category of needed) if (own[category] === undefined) problems.push(`${id} lacks the "${category}" form`);
        for (const category of Object.keys(own))
          if (!(needed as readonly string[]).includes(category)) problems.push(`${id} has a "${category}" form, which ${code} never picks`);
      }
      for (const [what, pattern] of [["params", PLACEHOLDER], ["slots", SLOT_TAG]] as const) {
        const want = names(english, pattern), have = names(own, pattern);
        if (want !== have) problems.push(`${id} has ${what} [${have}], English has [${want}]`);
      }
    }
  }
  for (const [namespace, messages] of Object.entries(dict))
    for (const key of Object.keys(messages ?? {}))
      if (ENGLISH[namespace]?.[key] === undefined) problems.push(`${namespace}:${key} is not in English`);
  return problems;
}

/* A value left as English (site review 8, S4): every value of a translated folder identical to English must hold no
 * word but the technical names that stay English in every language (src/i18n/README.md "What stays English") and the
 * words its language keeps (KEPT). The params, the <slots> and `code` are not words. */
const TECHNICAL = [
  "KiCad", "Boardview", "3D", "MPN", "DNP", "PDF", "GLB", "SVG", "IPC-D-356", "ENIG", "GitHub", "OpenBoardView", "FlexBV",
  "mm", "kB", "MB", "mil", "hex",       // units and the colour field's "hex", as Latin-script languages write them
  "x",                                  // the size's sign ("16.38 x 18.41 mm")
];
/* The words a language keeps as they are in English: its own word too, or the electronics term its KiCad uses. From
 * site review 8 (work/site/review_cp8/ident.txt and the translation reviews). Case and a plural "s" do not count. Keep
 * it short: a word not listed here, in a value identical to English, fails the check. */
const KEPT: Record<string, string[]> = {
  cs: ["Copyright", "Ref", "Info"],     // the notice; the parts table's "Ref" column; Boardview's "Info" panel
  de: ["Copyright", "Downloads", "Download", "Pin", "Name", "in", "R", "auto", "Info"], // German words; R = rendered
  es: ["Copyright", "pad", "pin", "auto"],                                // KiCad es: pad, pin
  et: ["R", "auto"],                                                       // R = rendered (the Layers list's marker)
  fr: ["Copyright", "pad", "net", "via", "photo", "site", "description", "licence", "orientation", "rotation", "zone",
       "P", "auto"],                                                       // French words; KiCad fr: pad, net, via
  hu: ["Copyright", "footprint", "via", "R", "auto", "info"],             // KiCad hu: footprint, via
  it: ["Copyright", "datasheet", "pin", "download", "via", "in", "auto", "info"],
  lt: ["auto"],
  lv: ["licences", "auto"],                                                // Latvian: licences (licences)
  pl: ["footprint", "pin", "R", "auto", "info"],                          // KiCad pl: footprint, pin
  pt: ["Copyright", "footprint", "via", "site", "auto"],                  // KiCad pt: footprint, via
  ro: ["pad", "pin", "via", "site", "contrast", "auto", "info"],          // KiCad ro: pad, pin, via
  sk: ["Copyright", "Ref", "Info"],
  sl: ["Copyright", "R"],
  sr: ["pad", "pin", "render", "auto", "info"],                           // KiCad sr: pad, pin; "3D render"
};

/** Every value of `dict` identical to English with a word left that is neither technical nor kept by `code`. */
function leftInEnglish(code: string, dict: LooseDictionary): string[] {
  const kept = new Set((KEPT[code] ?? []).map((w) => w.toLowerCase()));
  const keeps = (word: string) => { const w = word.toLowerCase(); return kept.has(w) || (w.endsWith("s") && kept.has(w.slice(0, -1))); };
  const technical = new RegExp(`(?<![\\p{L}\\d])(?:${TECHNICAL.map((n) => n.replace(/[.]/g, "\\.")).join("|")})(?![\\p{L}\\d])`, "gu");
  const out: string[] = [];
  for (const [namespace, messages] of Object.entries(ENGLISH)) {
    for (const [key, english] of Object.entries(messages ?? {})) {
      const own = dict[namespace]?.[key];
      if (own === undefined) continue;
      const pairs: [string, string, string][] = typeof english === "string"
        ? [[`${namespace}:${key}`, english, own as string]]
        : Object.entries(own as Record<string, string>).map(([category, text]) =>
            [`${namespace}:${key}#${category}`, (english as Record<string, string>)[category] ?? english.other, text]);
      for (const [id, en, text] of pairs) {
        if (text !== en) continue;
        const rest = text.replace(PLACEHOLDER, " ").replace(SLOT_TAG, " ").replace(/<\/[A-Za-z][\w-]*>/g, " ")
          .replace(/`[^`]*`/g, " ").replace(technical, " ");
        const words = (rest.match(/\p{L}+/gu) ?? []).filter((w) => !keeps(w));
        if (words.length) out.push(`${id} = ${JSON.stringify(text)} (${words.join(", ")})`);
      }
    }
  }
  return out;
}

/** The translated folders on disk (every folder of locales/ but en). */
function folders(): string[] {
  return fs.readdirSync(LOCALES, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "en").map((d) => d.name);
}

test.describe("i18n dictionaries", () => {
  test("every translated folder matches English (keys, params, slots, its language's plural forms)", async () => {
    const codes = LANGUAGE_TABLE.map((entry) => entry.code as string);
    const found = folders();
    for (const code of found) {
      expect(codes, `locales/${code}/ is no language of the table (languages.ts LANGUAGE_TABLE)`).toContain(code);
      const file = path.join(LOCALES, code, "index.ts");
      expect(fs.existsSync(file), `locales/${code}/index.ts`).toBe(true);
      const dict = ((await import(`../src/i18n/locales/${code}/index.ts`)) as { default: LooseDictionary }).default;
      expect(parityProblems(code, dict), code).toEqual([]);
    }
    console.log(`translated folders: ${found.length ? found.join(", ") : "none (English only)"}`);
    expect(parityProblems("en", ENGLISH)).toEqual([]);
  });

  test("no translated value is left in English, but technical names and the words its language keeps", async () => {
    const found: string[] = [];
    for (const code of folders()) {
      const dict = ((await import(`../src/i18n/locales/${code}/index.ts`)) as { default: LooseDictionary }).default;
      found.push(...leftInEnglish(code, dict).map((line) => `${code} ${line}`));
    }
    expect(found, "values identical to English: translate them, or (a loanword the language uses) add the word to KEPT").toEqual([]);
    /* the check itself: an untranslated value fails, a technical one and a kept word pass */
    const fake: LooseDictionary = { ...ENGLISH, layers: { ...ENGLISH.layers, "group.copper": "Copper", "mode.render": "KiCad" },
      model3d: { ...ENGLISH.model3d, "colour.auto": "auto" } };
    expect(leftInEnglish("de", fake)).toEqual(expect.arrayContaining(['layers:group.copper = "Copper" (Copper)']));
    const at = (lines: string[], ...keys: string[]) => lines.filter((l) => keys.some((k) => l.startsWith(`${k} =`)));
    expect(at(leftInEnglish("de", fake), "layers:mode.render", "model3d:colour.auto")).toEqual([]);
    expect(at(leftInEnglish("ru", fake), "layers:mode.render", "model3d:colour.auto")).toEqual(['model3d:colour.auto = "auto" (auto)']);
  });

  test("the parity check itself finds a missing key, a dropped param or slot, a plural form, an extra key", () => {
    const fake: LooseDictionary = {
      ...ENGLISH,
      app: { ...ENGLISH.app, "nav.boards": undefined as unknown as string, "tag.built": "built", notFound: "Nothing here", invented: "x" },
      common: { ...ENGLISH.common, "count.parts": { one: "{count} деталь", other: "{count} деталі" } },
    };
    const problems = parityProblems("uk", fake);
    expect(problems).toEqual(expect.arrayContaining([
      "app:nav.boards is missing",
      "app:tag.built has params [], English has [commit, date]",
      "app:notFound has params [], English has [path]",
      "app:notFound has slots [], English has [home]",
      'common:count.parts lacks the "few" form',
      'common:count.parts lacks the "many" form',
      "app:invented is not in English",
    ]));
    const lv = parityProblems("lv", { ...ENGLISH, common: { ...ENGLISH.common, "count.parts": { one: "x", few: "y", other: "z" } } });
    expect(lv.filter((line) => line.startsWith("common:count.parts"))).toEqual([
      'common:count.parts lacks the "zero" form',
      'common:count.parts has a "few" form, which lv never picks',
    ]);
  });

  test("the registry: twenty languages in the switcher's order, with the plural categories the runtime gives them", () => {
    /* The agreed order: English, then the native names in Latin script, Cyrillic, Chinese, each alphabetically. */
    const PLANNED = [
      ["en", "English"], ["cs", "Čeština"], ["de", "Deutsch"], ["et", "Eesti"], ["es", "Español"], ["fr", "Français"],
      ["it", "Italiano"], ["lv", "Latviešu"], ["lt", "Lietuvių"], ["hu", "Magyar"], ["pl", "Polski"], ["pt", "Português", "pt-PT"],
      ["ro", "Română"], ["sk", "Slovenčina"], ["sl", "Slovenščina"], ["sr", "Srpski", "sr-Latn"], ["bg", "Български"],
      ["ru", "Русский"], ["uk", "Українська"], ["zh-Hans", "简体中文"],
    ];
    expect(LANGUAGE_TABLE.map((e) => [e.code, e.name, ...(e.htmlLang ? [e.htmlLang] : [])])).toEqual(PLANNED);
    const rank = (name: string) => (/^\p{Script=Latin}/u.test(name) ? 0 : /^\p{Script=Cyrillic}/u.test(name) ? 1 : 2);
    const collator = new Intl.Collator("und");
    const rest = LANGUAGE_TABLE.slice(1);
    expect([...rest].sort((a, b) => rank(a.name) - rank(b.name) || collator.compare(a.name, b.name))).toEqual(rest);

    /* PluralCategoriesOf (types.ts) as values; the types make this table list every category of it, and only those. */
    const TABLE = {
      en: ["one", "other"], bg: ["one", "other"], cs: ["one", "few", "many", "other"], de: ["one", "other"],
      es: ["one", "many", "other"], et: ["one", "other"], fr: ["one", "many", "other"], hu: ["one", "other"],
      it: ["one", "many", "other"], lt: ["one", "few", "many", "other"], lv: ["zero", "one", "other"],
      pl: ["one", "few", "many", "other"], pt: ["one", "many", "other"], ro: ["one", "few", "other"],
      ru: ["one", "few", "many", "other"], sk: ["one", "few", "many", "other"], sl: ["one", "two", "few", "other"],
      sr: ["one", "few", "other"], uk: ["one", "few", "many", "other"], "zh-Hans": ["other"],
    } as const satisfies { readonly [L in PluralLanguage]: readonly PluralCategoriesOf[L][] };
    type Unlisted = { [L in PluralLanguage]: Exclude<PluralCategoriesOf[L], (typeof TABLE)[L][number]> }[PluralLanguage];
    const complete: [Unlisted] extends [never] ? true : false = true;
    expect(complete).toBe(true);
    for (const [code, categories] of Object.entries(TABLE)) expect([code, pluralCategories(code)]).toEqual([code, categories]);
    expect(Object.keys(TABLE).sort()).toEqual(LANGUAGE_TABLE.map((e) => e.code).sort());
  });

  test("every English key is used, and every key the source names exists", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, d.name);
        if (d.isDirectory()) { if (p !== LOCALES) walk(p); } else if (/\.tsx?$/.test(d.name)) files.push(p);
      }
    };
    walk(SRC);
    const source = files.map((f) => fs.readFileSync(f, "utf-8")).join("\n");
    expect(files.length).toBeGreaterThan(30);
    expect(source).toContain('t("app:nav.boards")');
    /* Keys the code builds from the data: boards:<id>.title / .text (boardText() in pages/Board.tsx), pairs:<id>.split /
     * .noteN / .contactN (pairText() in pages/Pair.tsx); the data tests below check them against the data. */
    const dynamic = (key: string) => key.startsWith("boards:") || key.startsWith("pairs:");
    expect(source).toContain("dataText(`boards:${id}.${field}`, english)");
    expect(source).toContain("dataText(`pairs:${id}.${field}`, english)");
    const keys = Object.entries(ENGLISH).flatMap(([ns, messages]) => Object.keys(messages ?? {}).map((k) => `${ns}:${k}`));
    const dead = keys.filter((key) => !dynamic(key) && !new RegExp(`["'\`]${key.replace(/[.$]/g, "\\$&")}["'\`]`).test(source));
    expect(dead, "English keys no source file names").toEqual([]);
    const all = new Set(keys);
    const pattern = new RegExp(`["'\`]((?:${Object.keys(ENGLISH).join("|")}):[A-Za-z][\\w.]*)["'\`]`, "g");
    const named = [...new Set([...source.matchAll(pattern)].map((m) => m[1]!))];
    expect(named.filter((key) => !all.has(key)), "keys the source names that English lacks").toEqual([]);
  });

  test("the boards namespace says what the data says; every release file label has its key", async ({ request }) => {
    const index = await (await request.get("data/index.json")).json();
    const ids: string[] = index.boards.map((b: { id: string }) => b.id);
    for (const b of index.boards) {
      expect(ENGLISH.boards?.[`${b.id}.title`], `boards:${b.id}.title (site/content/boards.yaml)`).toBe(b.title);
      expect(ENGLISH.boards?.[`${b.id}.text`], `boards:${b.id}.text (site/content/boards.yaml)`).toBe(b.text);
    }
    expect(Object.keys(ENGLISH.boards ?? {}).sort()).toEqual(ids.flatMap((id) => [`${id}.text`, `${id}.title`]).sort());
    /* the labels tools/site_data.py gives the release files: each must be one of the keys downloadLabel() matches */
    const known = new Set<string>([en.board["dl.boardZip"], en.board["dl.allZip"], en.pair["dl.pairZip"]]);
    const labels = new Set<string>();
    for (const id of ids) for (const d of (await (await request.get(`data/boards/${id}/board.json`)).json()).downloads) labels.add(d.label);
    for (const p of index.pairs) for (const d of (await (await request.get(`data/pairs/${p.slug}/pair.json`)).json()).downloads) labels.add(d.label);
    expect([...labels].filter((l) => !known.has(l))).toEqual([]);
    expect(labels.size).toBe(3);
  });

  test("the pairs namespace says what the pair maps say", async ({ request }) => {
    const index = await (await request.get("data/index.json")).json();
    const want: Record<string, string> = {};
    for (const p of index.pairs) {
      const d = await (await request.get(`data/pairs/${p.slug}/pair.json`)).json();
      want[`${d.id}.split`] = d.split;
      (d.notes as string[]).forEach((n, i) => { want[`${d.id}.note${i + 1}`] = n; });
      (d.contacts as { note: string }[]).forEach((c, i) => { want[`${d.id}.contact${i + 1}`] = c.note; });
    }
    /* a difference: copy the pair map's new English into locales/en/pairs.ts (keys in the data's order) */
    expect({ ...ENGLISH.pairs }, "locales/en/pairs.ts against pair.json (schematic_common/pairs)").toEqual(want);
    expect(Object.keys(want).length).toBeGreaterThan(10);
  });

  test("every photo credit of the data has the form viewer:photoCredit translates", async ({ request }) => {
    /* src/data.ts photoCredit(): "Photo: <owner>, <licence>, aligned to the board" (tools/site_data.py CREDIT); another
     * wording would show in English in every language */
    const index = await (await request.get("data/index.json")).json();
    const credits = new Set<string>();
    for (const b of index.boards)
      for (const p of (await (await request.get(`data/boards/${b.id}/board.json`)).json()).photos) credits.add(p.credit);
    expect(credits.size).toBeGreaterThan(0);
    for (const c of credits) {
      const m = /^Photo: (.+), (CC BY-SA [\d.]+), aligned to the board$/.exec(c);
      expect(m, c).not.toBeNull();
      expect(en.viewer.photoCredit.replace("{owner}", m![1]!).replace("{licence}", m![2]!)).toBe(c);
    }
  });

  test("the types refuse a missing or extra key, a missing param and a wrong plural form (tsc checks this file)", () => {
    // @ts-expect-error -- every English key is required
    const missing: Translation<"app"> = {};
    const extra: Translation<"pair"> = {
      ...en.pair,
      // @ts-expect-error -- a key English does not have
      invented: "y",
    };
    const plural: Translation<"common">["count.parts"] = { one: "x", other: "y" };
    // @ts-expect-error -- plural forms need `other`
    const noOther: Translation<"common">["count.parts"] = { one: "x" };
    // @ts-expect-error -- Latvian needs `zero`
    const noZero: Translation<"common", "lv">["count.parts"] = { one: "o", other: "x" };
    // @ts-expect-error -- Latvian never picks `few`
    const lvFew: Translation<"common", "lv">["count.parts"] = { zero: "z", one: "o", few: "f", other: "x" };
    const sl: Translation<"common", "sl">["count.parts"] = { one: "o", two: "t", few: "f", other: "x" };
    const key: MessageKey = "app:nav.boards";
    // @ts-expect-error -- no such key
    const noKey: MessageKey = "app:nav.boardz";
    const noParams: TArgs<"app:nav.boards"> = [];
    // @ts-expect-error -- tag.built needs {commit} and {date}
    const someParams: TArgs<"app:tag.built"> = [{ commit: "abc" }];
    // @ts-expect-error -- an unknown param
    const badParam: TArgs<"app:skip"> = [{ x: 1 }];
    const categories = Object.keys(sl) as PluralCategory[];
    expect([missing, extra, plural, noOther, noZero, lvFew, sl, key, noKey, noParams, someParams, badParam, categories]).toHaveLength(13);
  });
});
