import { describe, expect, it } from "vitest";
import { dictionaries, languages, pickLanguage } from ".";

describe("dictionaries", () => {
  const referenceKeys = Object.keys(dictionaries.en).sort();

  it.each(languages)("%s has the same keys as en", (language) => {
    expect(Object.keys(dictionaries[language]).sort()).toEqual(referenceKeys);
  });

  it.each(languages)("%s has no empty label", (language) => {
    for (const [key, label] of Object.entries(dictionaries[language])) {
      expect(label.trim(), `${language}.${key}`).not.toBe("");
    }
  });
});

describe("pickLanguage", () => {
  it.each([
    ["fr", "fr"],
    ["fr-FR", "fr"],
    ["FR-ca", "fr"],
    ["en-US", "en"],
    ["de-DE", "en"],
    ["", "en"],
  ] as const)("maps %j to %s", (browserLanguage, expected) => {
    expect(pickLanguage(browserLanguage)).toBe(expected);
  });
});
