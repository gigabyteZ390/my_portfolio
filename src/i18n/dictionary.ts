/**
 * Shape shared by every language. Each language file declares its labels with
 * `satisfies Dictionary`, so a missing or unknown key fails `pnpm typecheck`.
 */
export interface Dictionary {
  /** Text of `document.title`. */
  pageTitle: string;
  /** Main heading of the waiting page. */
  heading: string;
  /** Sentence telling the visitor the site is not ready yet. */
  underConstruction: string;
}
