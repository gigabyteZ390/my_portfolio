import { Canvas } from "@react-three/fiber";
import { NeutralToneMapping } from "three";
import { Studio } from "./Studio";

/** Final framing of the arrival shot: the table at the back of the room. */
const CAMERA_POSITION = [0, 1.6, 1.2] as const;
const CAMERA_TARGET = [0, 1.0, -3] as const;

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
