// Ported from seek-thermal-firmware-toolkit packages/web/src/components/LanguageSwitch.tsx (MIT, the same owner); the
// icons are inline SVG and the styles in styles.css (.lang-sw), as this site has no icon library and no Tailwind.
/**
 * The language switch, beside the light / dark button in the header.
 *
 * A native `<select>`: the phone's own picker, and the keyboard and screen-reader behaviour of a real form control
 * everywhere, with nothing to position. It sits invisible over a pill drawn like the theme button — a translate icon,
 * the language's own name from 720 px up, a caret — so the header keeps one look; on a phone the pill is the icon
 * alone, which keeps the header's rows inside 360 px. (The toolkit shows the name from 640 px; this header is wider
 * (the release badge), and from 640 to 720 px the name would push the links and buttons to a second row in English.)
 * Its `<label>` (screen-reader only) says "Language" in the language in use, and each option is the language's own
 * name, marked with its own `lang` so a screen reader pronounces it right. No flags: a flag is a country, not a
 * language.
 *
 * A pick loads the language first and then switches (src/i18n/store.ts), keeps the choice in localStorage and drops
 * `?lang=` from the address. A language that fails to load leaves the page as it was. While a pick loads, the select
 * shows the pick, not the language in use, so picking the old language back during a slow load is a change event, and
 * that later pick wins (store.ts drops the overtaken load).
 *
 * Hidden while English is the only language offered (a select with one choice does nothing): it appears with the
 * first translated folder (src/i18n/languages.ts), with no change here.
 */
import { useState, type ChangeEvent } from "react";
import { useLanguageSwitch, useT, type LanguageCode } from "../i18n";

export default function LanguageSwitch() {
  const { t } = useT();
  const { lang, languages, choose } = useLanguageSwitch();
  const [pending, setPending] = useState<LanguageCode | null>(null);
  if (languages.length < 2) return null;
  const current = languages.find((entry) => entry.code === lang);

  const onChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const picked = languages.find((entry) => entry.code === event.target.value);
    if (!picked) return;
    setPending(picked.code);
    choose(picked.code)
      .catch(() => { /* The chunk could not be fetched (offline): the page stays as it was. */ })
      .finally(() => setPending((shown) => (shown === picked.code ? null : shown)));
  };

  return (
    <span className="lang-sw">
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3"
           strokeLinecap="round" strokeLinejoin="round">
        <path d="M1.5 3.5h7M5 1.8v1.7M7.2 3.5c-.5 2.6-2.1 4.7-4.7 6.1M3.9 5.6c.9 1.6 2.2 2.8 3.8 3.5M8.6 14.2l3-7.2 3 7.2M9.7 11.6h3.8" />
      </svg>
      <span className="lang-name" aria-hidden="true">{current?.name ?? lang}</span>
      <svg className="lang-caret" viewBox="0 0 10 10" width="10" height="10" aria-hidden="true" fill="none" stroke="currentColor"
           strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 4l2.5 2.5L7.5 4" />
      </svg>
      <label htmlFor="language-switch" className="sr-only">{t("app:language.label")}</label>
      <select id="language-switch" title={t("app:language.label")} value={pending ?? lang} onChange={onChange}>
        {languages.map((entry) => (
          <option key={entry.code} value={entry.code} lang={entry.htmlLang ?? entry.code}>{entry.name}</option>
        ))}
      </select>
    </span>
  );
}
