import { isString } from "@sharadox/web-library/type-guard/is-string";
import { regionalTag, resolveLocale } from "@sharadox/internationalization-web-library/language-tag";
import type { LocaleOptions, Locales } from "@sharadox/internationalization-web-library/locale/type";

/**
 * Defines a site's languages once and returns every helper built on them. Adding a language is one more entry in
 * `locales` (and its translations).
 *
 * @example
 * export const LOCALES = defineLocales({ locales: ["en", "pt"], defaultLocale: "en" });
 * LOCALES.isLocale("pt"); // true
 * LOCALES.languageTag("pt"); // "pt" (for <html lang> and hreflang)
 * LOCALES.regionalTag("pt"); // "pt-PT" (for Intl numbers and dates)
 * LOCALES.resolveLocale("pt-PT"); // "pt"
 * LOCALES.alternates("/contact"); // { en: "/en/contact", pt: "/pt/contact", "x-default": "/en/contact" }
 */
export function defineLocales<const Locale extends string>(options: LocaleOptions<Locale>): Locales<Locale> {
  const { locales, defaultLocale, cookie = "locale", regionalTags = {}, openGraphLocales = {} } = options;
  if (!locales.includes(defaultLocale)) throw new Error(`defaultLocale "${defaultLocale}" is not one of the locales`);
  const regional = regionalTags as Partial<Record<Locale, string>>;
  const openGraph = openGraphLocales as Partial<Record<Locale, string>>;
  const localePath = (locale: Locale, path = "") => `/${locale}${path === "/" ? "" : path}`;
  return {
    locales,
    defaultLocale,
    cookie,
    isLocale: (value: unknown): value is Locale => isString(value) && (locales as readonly string[]).includes(value),
    languageTag: (locale) => locale,
    regionalTag: (locale) => regional[locale] ?? regionalTag(locale),
    openGraphLocale: (locale) => openGraph[locale] ?? (regional[locale] ?? regionalTag(locale)).replace("-", "_"),
    resolveLocale: (tag) => resolveLocale(tag, locales, defaultLocale),
    staticParams: () => locales.map((locale) => ({ locale })),
    localePath,
    splitPath: (address) => {
      const [, first = "", ...rest] = address.split("/");
      if (!(locales as readonly string[]).includes(first)) return { locale: defaultLocale, path: "/" };
      return { locale: first as Locale, path: rest.length ? `/${rest.join("/")}` : "/" };
    },
    alternates: (path = "") => ({
      ...Object.fromEntries(locales.map((locale) => [locale, localePath(locale, path)])),
      "x-default": localePath(defaultLocale, path),
    }),
  };
}
