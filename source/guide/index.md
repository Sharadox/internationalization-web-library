Languages for websites, defined once. One locale configuration gives every helper a multilingual Next.js site needs, so adding a language is one entry in a list, plus its translations.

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
