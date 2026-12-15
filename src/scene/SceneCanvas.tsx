import { Canvas } from "@react-three/fiber";
import { NeutralToneMapping } from "three";
import { Studio } from "./Studio";

/**
 * Fixed camera on the table at the back of the room. Provisional: the final
 * framing (turntable and crate) is set with the arrival shot (#27).
 */
const CAMERA_POSITION = [0, 1.45, -1.2] as const;
const CAMERA_TARGET = [0, 0.8, -3.2] as const;

interface SceneCanvasProps {
  /** Called once the WebGL renderer is created. */
  onReady: () => void;
}

/**
 * The 3D canvas. Hidden from assistive technologies and never focusable: the
 * HTML layer in `App` carries everything a visitor can read or do.
 */
export default function SceneCanvas({ onReady }: SceneCanvasProps) {
  return (
    <Canvas
      aria-hidden="true"
      style={{ position: "fixed", inset: 0 }}
      shadows="percentage"
      dpr={[1, 2]}
      camera={{ position: CAMERA_POSITION, fov: 50, near: 0.1, far: 30 }}
      onCreated={({ camera, gl }) => {
        // Keeps white surfaces white, where the default (ACES) greys them.
        gl.toneMapping = NeutralToneMapping;
        camera.lookAt(...CAMERA_TARGET);
        onReady();
      }}
    >
      <Studio />
    </Canvas>
  );
}
