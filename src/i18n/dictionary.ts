/**
 * Shape shared by every language. Each language file declares its labels with
 * `satisfies Dictionary`, so a missing or unknown key fails `pnpm typecheck`.
 */
export interface Dictionary {
  /** Text of `document.title`. */
  pageTitle: string;
  /** Main heading of the page (visually hidden, read by screen readers). */
  heading: string;
  /** Short description of the room shown in the 3D scene, for screen readers. */
  sceneDescription: string;
  /** Status announced while the 3D scene loads. */
  sceneLoading: string;
  /** Status announced once the 3D scene is shown. */
  sceneReady: string;
  /** Message shown when the 3D scene cannot be displayed (no WebGL). */
  sceneUnavailable: string;
}
