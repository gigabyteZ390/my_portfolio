/**
 * Whether the browser can create a WebGL 2 context, which three.js requires.
 * Checked before loading the scene chunk, so a browser without WebGL gets the
 * message at once instead of a failed download and a render error.
 */
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return canvas.getContext("webgl2") !== null;
  } catch {
    return false;
  }
}
