import { expect, test } from "vitest";
import { regionalTag, resolveLocale } from "@sharadox/internationalization-web-library/language-tag";

test.each([
  ["en", "en-US"],
  ["pt", "pt-PT"],
  ["es", "es-ES"],
  ["fr", "fr-FR"],
  ["de", "de-DE"],
  ["it", "it-IT"],
  ["nl", "nl-NL"],
  ["pt-BR", "pt-BR"],
  ["en-GB", "en-GB"],
  ["xx", "xx"],
])("regionalTag(%j) is %j", (tag, expected) => {
  expect(regionalTag(tag)).toBe(expected);
});

test.each([
  ["pt", "pt"],
  ["en", "en"],
  ["PT", "pt"],
  ["pt-PT", "pt"],
  ["pt_BR", "pt"],
  ["en-US", "en"],
  ["fr-FR", "en"],
  ["", "en"],
  [undefined, "en"],
])("resolveLocale(%j) among en and pt is %j", (tag, expected) => {
  expect(resolveLocale(tag, ["en", "pt"], "en")).toBe(expected);
});

test("an exact regional locale wins over its base language, which wins over the default", () => {
  const locales = ["en", "pt", "pt-PT"] as const;
  expect(resolveLocale("pt-PT", locales, "en")).toBe("pt-PT");
  expect(resolveLocale("pt-pt", locales, "en")).toBe("pt-PT");
  expect(resolveLocale("pt-BR", locales, "en")).toBe("pt");
  expect(resolveLocale("pt-PT", ["en", "pt-BR"], "en")).toBe("en");
});
