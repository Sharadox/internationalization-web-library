/** The region a language is formatted for when a tag names none (American English for English). */
const DEFAULT_REGIONS: Record<string, string> = {
  en: "US",
  pt: "PT",
  es: "ES",
  fr: "FR",
  de: "DE",
  it: "IT",
  nl: "NL",
};

/** The base language of a tag, lowercase: `pt` for `pt-PT`, `pt_BR` or `PT`. */
const baseLanguage = (tag: string) => tag.split(/[-_]/)[0]!.toLowerCase();

/**
 * A language tag with a region, for what can't be written without one: `Intl` numbers and dates and Open Graph's
 * `og:locale`. A bare language gets its usual region (`pt` → `pt-PT`, `en` → `en-US`); a tag that already names a
 * region, or a language without a usual one, is kept.
 *
 * @example
 * new Intl.NumberFormat(regionalTag("pt"), { style: "currency", currency: "EUR" }).format(12.5); // "12,50 €"
 * regionalTag("en"); // "en-US"
 * regionalTag("pt-BR"); // "pt-BR"
 */
export function regionalTag(tag: string): string {
  const region = DEFAULT_REGIONS[tag];
  return region === undefined ? tag : `${tag}-${region}`;
}

/**
 * The published locale for any language tag (a browser's, a cookie's, a request's): the exact tag when it is
 * published (case ignored), else its base language (`pt-PT` → `pt`), else the default locale.
 *
 * @example
 * resolveLocale("pt-PT", ["en", "pt"], "en"); // "pt"
 * resolveLocale("fr-FR", ["en", "pt"], "en"); // "en"
 */
export function resolveLocale<Locale extends string>(
  tag: string | undefined,
  locales: readonly Locale[],
  defaultLocale: Locale,
): Locale {
  const wanted = (tag ?? "").replace("_", "-").toLowerCase();
  const exact = locales.find((locale) => locale.toLowerCase() === wanted);
  const base = locales.find((locale) => locale.toLowerCase() === baseLanguage(wanted));
  return exact ?? base ?? defaultLocale;
}
