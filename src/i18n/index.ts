import type { Dictionary } from "./dictionary";
import { en } from "./en";
import { fr } from "./fr";

export type { Dictionary } from "./dictionary";

export const languages = ["fr", "en"] as const;

export type Language = (typeof languages)[number];

export const dictionaries = { fr, en } satisfies Record<Language, Dictionary>;

/** Picks the site language from a BCP 47 tag such as `navigator.language`. */
export function pickLanguage(browserLanguage: string): Language {
  return browserLanguage.toLowerCase().startsWith("fr") ? "fr" : "en";
}
