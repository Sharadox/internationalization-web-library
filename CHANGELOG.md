# Changelog

What changed in each version of `@sharadox/internationalization-web-library`, newest first.

## 0.5.0

Bare language tags: languageTag is the locale itself (`pt`, `en`) and the languageTags option is gone. New regionalTag (`pt-PT`, `en-US`: American English) for Intl numbers and dates, openGraphLocale from it (`pt_PT`, `en_US`), and resolveLocale for any tag (exact, then base language, then default: `pt-PT` → `pt` → `en`), also as `/language-tag`.

## 0.4.2

Addresses under /.well-known/ are never sent to a locale, so standard discovery documents without an extension work.

## 0.4.1

Workflows from git-hub-action-library v0.2.2: npm Trusted Publishing only

## 0.4.0

LanguageSwitch: the EN / PT group of LocaleLinks both client sites wrote
