# Changelog

What changed in each version of `@sharadox/internationalization-web-library`, newest first.

## 0.6.1

Documentation from its JSDoc: documentation.json, llms.txt and a short README, written by documentation-generate; a shorter agent guide.

## 0.6.0

LocaleTransitionStyle takes an optional nonce, put on its style element, for sites with a nonce-based Content-Security-Policy; without it the output is unchanged.

## 0.5.2

switchLocale keeps the reader on the same text when a pinned menu, open at the click, is gone from the new page (anchors count only the page's own text).

## 0.5.1

Uses web-library 0.12.1-development.75, so the Luis Pires Decor sites install one copy of it.

## 0.5.0

Bare language tags: languageTag is the locale itself (`pt`, `en`) and the languageTags option is gone. New regionalTag (`pt-PT`, `en-US`: American English) for Intl numbers and dates, openGraphLocale from it (`pt_PT`, `en_US`), and resolveLocale for any tag (exact, then base language, then default: `pt-PT` → `pt` → `en`), also as `/language-tag`.

## 0.4.2

Addresses under /.well-known/ are never sent to a locale, so standard discovery documents without an extension work.

## 0.4.1

Workflows from git-hub-action-library v0.2.2: npm Trusted Publishing only

## 0.4.0

LanguageSwitch: the EN / PT group of LocaleLinks both client sites wrote

## 0.3.1

- No side effects declared (#23)

## 0.3.0

- splitPath: an address's language and the rest of it (0.3.0) (#21)

## 0.2.4

- Workflows from the shared source (#17)
- Workflows from the shared source (#18)
- Latest Sharadox libraries: web-library ^0.8.0 (#20)

## 0.2.3

- English shares as en_US (0.2.3) (#13)

## 0.2.2

- Language switch keeps the reader on the same text (0.2.2) (#11)

## 0.2.1

- The language switch waits with timers (0.2.1) (#9)

## 0.2.0

- Security policy; shared actions 0.1.6 (third-party actions pinned) (#5)
- Switch language in place, with the text animating (0.2.0) (#7)

## 0.1.2

- American English; engines follows the Node.js LTS (#3)

## 0.1.1

- Every address without a locale gets one (0.1.1) (#1)

## 0.1.0

- Start internationalization-web-library (0.1.0)
