// KiCad's overbar (and sub- / superscript) markup in pin names, "~{OE}", as text: every letter with a combining overline (U+0305), so it reads
// as an overbar in tables, tooltips and lists alike (site review 2, S3).
export function pinName(s: string | undefined | null): string {
  if (!s || s === "~") return "";
  const SUB = "₀₁₂₃₄₅₆₇₈₉", SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  return s.replace(/~\{([^}]*)\}/g, (_, x: string) => [...x].map((c) => c + "\u0305").join(""))
    .replace(/_\{([^}]*)\}/g, (_, x: string) => [...x].map((c) => (/\d/.test(c) ? SUB[+c] : c)).join(""))     // IO_{2}
    .replace(/\^\{([^}]*)\}/g, (_, x: string) => [...x].map((c) => (/\d/.test(c) ? SUP[+c] : c)).join(""));
}
