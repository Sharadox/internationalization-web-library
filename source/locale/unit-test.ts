import { describe, expect, test } from "vitest";
import { defineLocales } from "@sharadox/internationalization-web-library/locale";

const LOCALES = defineLocales({ locales: ["en", "pt"], defaultLocale: "en" });

describe("defineLocales", () => {
  test("keeps the configuration with a default cookie", () => {
    expect(LOCALES).toMatchObject({ locales: ["en", "pt"], defaultLocale: "en", cookie: "locale" });
    expect(defineLocales({ locales: ["en"], defaultLocale: "en", cookie: "language" }).cookie).toBe("language");
  });

  test("rejects a default locale that isn't published", () => {
    expect(() => defineLocales({ locales: ["en"], defaultLocale: "pt" as "en" })).toThrow(
      'defaultLocale "pt" is not one of the locales',
    );
  });

  test.each([
    ["pt", true],
    ["en", true],
    ["es", false],
    [undefined, false],
    [1, false],
  ])("isLocale(%j) is %s", (value, expected) => {
    expect(LOCALES.isLocale(value)).toBe(expected);
  });

  test("gives bare language tags, regional tags for formatting and Open Graph locales", () => {
    expect(LOCALES.languageTag("pt")).toBe("pt");
    expect(LOCALES.languageTag("en")).toBe("en");
    expect(LOCALES.regionalTag("pt")).toBe("pt-PT");
    expect(LOCALES.regionalTag("en")).toBe("en-US");
    expect(LOCALES.openGraphLocale("pt")).toBe("pt_PT");
    expect(LOCALES.openGraphLocale("en")).toBe("en_US");
    const custom = defineLocales({
      locales: ["en", "pt", "xx"],
      defaultLocale: "en",
      regionalTags: { pt: "pt-BR" },
      openGraphLocales: { en: "en_GB" },
    });
    expect(custom.regionalTag("pt")).toBe("pt-BR");
    expect(custom.openGraphLocale("pt")).toBe("pt_BR");
    expect(custom.openGraphLocale("en")).toBe("en_GB");
    expect(custom.openGraphLocale("xx")).toBe("xx");
  });

  test("resolves any language tag to a published locale: exact, then its base language, then the default", () => {
    expect(LOCALES.resolveLocale("pt-PT")).toBe("pt");
    expect(LOCALES.resolveLocale("en-GB")).toBe("en");
    expect(LOCALES.resolveLocale("fr")).toBe("en");
    const regional = defineLocales({ locales: ["en", "pt", "pt-PT"], defaultLocale: "en" });
    expect(regional.resolveLocale("pt-PT")).toBe("pt-PT");
    expect(regional.languageTag("pt-PT")).toBe("pt-PT");
    expect(regional.regionalTag("pt-PT")).toBe("pt-PT");
  });

  test("builds static params, localized paths and hreflang alternates", () => {
    expect(LOCALES.staticParams()).toEqual([{ locale: "en" }, { locale: "pt" }]);
    expect(LOCALES.localePath("pt")).toBe("/pt");
    expect(LOCALES.localePath("pt", "/")).toBe("/pt");
    expect(LOCALES.localePath("pt", "/contact")).toBe("/pt/contact");
    expect(LOCALES.alternates()).toEqual({ en: "/en", pt: "/pt", "x-default": "/en" });
    expect(LOCALES.alternates("/contact")).toEqual({
      en: "/en/contact",
      pt: "/pt/contact",
      "x-default": "/en/contact",
    });
  });
});

test("splits an address into its language and the rest, falling back to the default", () => {
  const sites = defineLocales({ locales: ["en", "pt"], defaultLocale: "en" });
  expect(sites.splitPath("/pt/services")).toEqual({ locale: "pt", path: "/services" });
  expect(sites.splitPath("/pt/portfolio/project")).toEqual({ locale: "pt", path: "/portfolio/project" });
  expect(sites.splitPath("/pt")).toEqual({ locale: "pt", path: "/" });
  expect(sites.splitPath("/missing/page")).toEqual({ locale: "en", path: "/" });
  expect(sites.splitPath("")).toEqual({ locale: "en", path: "/" });
});
