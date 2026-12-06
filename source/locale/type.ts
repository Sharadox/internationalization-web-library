/** Copy in every locale of a site: `{ en: "Contact", pt: "Contacto" }`. */
export type Translated<Locale extends string> = Readonly<Record<Locale, string>>;

/** Everything a site needs to know about its languages. Adding a language is one more entry in `locales`. */
export interface LocaleOptions<Locale extends string> {
  /** Every published locale (route segment), for example `["en", "pt"]`. */
  locales: readonly Locale[];
  /** The locale for visitors whose language isn't published, and the `x-default` alternate. */
  defaultLocale: NoInfer<Locale>;
  /** Cookie that remembers a manual choice; `"locale"` by default. */
  cookie?: string;
  /**
   * The tag with a region per locale, for `Intl` numbers and dates, when the usual one isn't right, for example
   * `{ pt: "pt-BR" }`; `pt-PT` and `en-US` (American English) by default (see `regionalTag`).
   */
  regionalTags?: Partial<Record<NoInfer<Locale>, string>>;
  /** Open Graph locale per locale (`og:locale`), for example `{ en: "en_GB" }`; the regional tag's by default (`pt_PT`, `en_US`). */
  openGraphLocales?: Partial<Record<NoInfer<Locale>, string>>;
}

/** A site's locales with the helpers built on them (see `defineLocales`). */
export interface Locales<Locale extends string> {
  readonly locales: readonly Locale[];
  readonly defaultLocale: Locale;
  readonly cookie: string;
  /** Narrows an untrusted value (a route segment, a form field) to a published locale. */
  isLocale(value: unknown): value is Locale;
  /** The BCP 47 tag for `<html lang>`, hreflang and structured data: the locale itself (`pt`, `en`). */
  languageTag(locale: Locale): string;
  /** The tag with a region, for `Intl` numbers and dates: `pt-PT`, `en-US` (see `regionalTag`). */
  regionalTag(locale: Locale): string;
  /** The published locale for any language tag: exact, else its base language (`pt-PT` → `pt`), else the default. */
  resolveLocale(tag: string | undefined): Locale;
  /** The Open Graph locale (`og:locale`). */
  openGraphLocale(locale: Locale): string;
  /**
   * An address's language and the rest of it: the first segment when it's a published locale (`/pt/services` is
   * `pt` and `/services`), otherwise the default locale and `/` (for pages without route parameters, such as 404s).
   */
  splitPath(address: string): { locale: Locale; path: string };
  /** `[{ locale: "en" }, …]` for Next.js `generateStaticParams`. */
  staticParams(): { locale: Locale }[];
  /** The localized path of a page: `localePath("pt", "/contact")` → `/pt/contact`. */
  localePath(locale: Locale, path?: string): string;
  /** hreflang alternates of a page, with `x-default`: `{ en: "/en/contact", pt: "/pt/contact", "x-default": "/en/contact" }`. */
  alternates(path?: string): Record<string, string>;
}
