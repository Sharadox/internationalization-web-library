# @sharadox/internationalization-web-library

Languages for websites, defined once. One locale configuration gives every helper a multilingual Next.js site needs, so adding a language is one entry in a list, plus its translations.

## Install

```sh
pnpm add @sharadox/internationalization-web-library
```

## Use

```ts
// content/locale.ts
import { defineLocales } from "@sharadox/internationalization-web-library/locale";

export const LOCALES = defineLocales({ locales: ["en", "pt"], defaultLocale: "en" });
export type Locale = (typeof LOCALES.locales)[number];
```

```ts
// next.config.ts: `/` opens in the remembered language, then the browser's, then the default
import { localeRedirects } from "@sharadox/internationalization-web-library/locale-redirect";
export default { redirects: async () => localeRedirects(LOCALES) };
```

```tsx
// src/app/[locale]/layout.tsx
export const generateStaticParams = () => LOCALES.staticParams();
// <html lang={LOCALES.languageTag(locale)}>, and `if (!LOCALES.isLocale(locale)) notFound();`
// In <head>: <LocaleTransitionStyle /> (how text animates when the language switches)
```

```tsx
// A language switch: unstyled links that remember the choice and switch in place (scroll kept, no entrance
// replays, changed text animates to the new language)
import { LocaleLink } from "@sharadox/internationalization-web-library/locale-link";

{
  LOCALES.locales.map((other) => (
    <LocaleLink key={other} locale={other} current={other === locale} cookie={LOCALES.cookie} className={styles.link}>
      {other.toUpperCase()}
    </LocaleLink>
  ));
}
```

```ts
import { translate } from "@sharadox/internationalization-web-library/translate";
translate({ en: "Contact", pt: "Contacto" }, locale);
```

## API

| Import                      | Export                                                                                               | Description                                                                                                                                                                                                                       |
| --------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `…/language-switch`         | `<LanguageSwitch locales locale path? label cookie? element? className?>`                            | EN / PT links in a labelled group, the shown one marked current; unstyled                                                                                                                                                         |
| `…/locale`                  | `defineLocales({ locales, defaultLocale, cookie?, regionalTags?, openGraphLocales? })`               | Returns `{ locales, defaultLocale, cookie, isLocale, languageTag, regionalTag, openGraphLocale, resolveLocale, splitPath, staticParams, localePath, alternates }`                                                                 |
| `…/language-tag`            | `regionalTag(tag)`, `resolveLocale(tag, locales, defaultLocale)`                                     | A tag with a region for `Intl` (`pt` → `pt-PT`, `en` → `en-US`); any tag to a published locale (exact, then base language, then default)                                                                                          |
| `…/locale/type`             | `Translated<Locale>`, `LocaleOptions`, `Locales`                                                     | Types                                                                                                                                                                                                                             |
| `…/translate`               | `translate(value, locale)`                                                                           | Picks the copy for a locale                                                                                                                                                                                                       |
| `…/locale-redirect`         | `localeRedirects(locales)`, `pathWithoutLocale(locales)`                                             | next.config redirects for `/` and every path without a locale (files, `_next`, `api` and root icons excepted): cookie, then Accept-Language, then default (temporary)                                                             |
| `…/locale-preference`       | `rememberLocale(locale, cookie?)`                                                                    | Remembers a manual choice for a year                                                                                                                                                                                              |
| `…/locale-link`             | `<LocaleLink locale current? href? cookie? …anchor>`                                                 | Unstyled next/link that remembers the choice and switches in place (`hrefLang`, `aria-current`; new-tab clicks stay normal links)                                                                                                 |
| `…/locale-switch`           | `switchLocale({ href, navigate, timeoutMilliseconds? })`, `LOCALE_TEXT_CLASS`, `LOCALE_CANVAS_CLASS` | Switches language in place: keeps the reader on the same text (scroll anchored on it), raises web-library's soft-navigation signal (entrance effects skip), and with view transitions animates only the visible text that changes |
| `…/locale-transition-style` | `<LocaleTransitionStyle css? />`, `LOCALE_TRANSITION_CSS`                                            | The default animation: changed text blurs out and in, canvases cross-fade, everything else holds still                                                                                                                            |

`splitPath(address)` gives an address's language and the rest of it (the default locale and `/` when it has none), for pages without route parameters such as 404s. `alternates(path)` returns hreflang links with `x-default`, ready for Next.js `metadata.alternates.languages`. Locales are bare languages (`en`, `pt`): `languageTag` (for `<html lang>`, hreflang and structured data) is the locale itself. Where a region can't be avoided, `regionalTag` gives the usual one (`pt-PT`, `en-US` for American English, `es-ES`…) for `Intl` numbers and dates, and `openGraphLocale` the same as `pt_PT`, `en_US`; both take your own (`regionalTags`, `openGraphLocales`). `resolveLocale` turns any tag into a published locale, so a regional one falls back to its language and then to the default: `pt-PT` → `pt` → `en`.

## Develop

`pnpm verify` runs formatting, lint, type-check, tests with 100% coverage and the build. Branches follow `<feature>.development` → `development` → `index`, and releases are `v<version>` tags on `index`.

## License

Licença de Código Aberto Sharadox (Sharadox Open Source License), versão 0.3.0. See [LICENSE.md](LICENSE.md): the [Portuguese text](source/license/portuguese.md) is the binding one, the [English translation](source/license/english.md) is for convenience.
