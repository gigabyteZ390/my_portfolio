import { ContactShadows } from "@react-three/drei";
import { useMemo } from "react";
import { Object3D } from "three";
import { TABLE, Table } from "./Table";
import { Turntable } from "./Turntable";

/** Room size in metres. */
const ROOM = { width: 6, depth: 8, height: 3 } as const;

const WALL_COLOR = "#f3f1ed";
const PANEL_COLOR = "#fbfaf8";
const FLOOR_COLOR = "#d9d4cc";
const LIGHT_COLOR = "#fff6ea";

/** Acoustic slats: height, width, depth and spacing, in metres. */
const SLAT = { height: 2.1, width: 0.045, depth: 0.04, step: 0.09 } as const;

/** One wall: where it stands, which way it faces, and how wide it is. */
interface Wall {
  position: [number, number, number];
  rotationY: number;
  width: number;
}

// No panels on the wall behind the camera: the door goes there (mission 10).
const walls: Wall[] = [
  { position: [0, 0, -ROOM.depth / 2], rotationY: 0, width: ROOM.width },
  {
    position: [-ROOM.width / 2, 0, 0],
    rotationY: Math.PI / 2,
    width: ROOM.depth,
  },
  {
    position: [ROOM.width / 2, 0, 0],
    rotationY: -Math.PI / 2,
    width: ROOM.depth,
  },
];

/** Where the table stands: 0.8 m in front of the back wall. */
const TABLE_Z = -ROOM.depth / 2 + 0.8;

/** Evenly spaced positions along a length, centred, keeping a margin. */
function spread(length: number, step: number, margin: number): number[] {
  const count = Math.floor((length - 2 * margin) / step);
  const start = -((count - 1) * step) / 2;
  return Array.from({ length: count }, (_, i) => start + i * step);
}

interface SlatsProps {
  width: number;
  /** Only the back wall casts shadows: side slats would darken it. */
  castShadow: boolean;
}

/** Vertical acoustic slats in relief along one wall. */
function Slats({ width, castShadow }: SlatsProps) {
  return spread(width, SLAT.step, 0.3).map((x) => (
    <mesh
      key={x}
      position={[x, 0.5 + SLAT.height / 2, SLAT.depth / 2]}
      castShadow={castShadow}
      receiveShadow
    >
      <boxGeometry args={[SLAT.width, SLAT.height, SLAT.depth]} />
      <meshStandardMaterial color={PANEL_COLOR} roughness={0.9} />
    </mesh>
  ));
}

/** An object a light aims at. It has to be in the scene for the light to follow it. */
function useTarget(x: number, y: number, z: number) {
  return useMemo(() => {
    const target = new Object3D();
    target.position.set(x, y, z);
    return target;
  }, [x, y, z]);
}

/** Two ceiling spots near the back wall wash it from above. */
function WallWashers() {
  const backZ = -ROOM.depth / 2;
  const left = useTarget(-1.5, 0, backZ + 0.1);
  const right = useTarget(1.5, 0, backZ + 0.1);
  return [left, right].map((target) => (
    <group key={target.uuid}>
      <primitive object={target} />
      <spotLight
        position={[target.position.x, ROOM.height - 0.05, backZ + 0.7]}
        target={target}
        angle={0.9}
        penumbra={1}
        intensity={14}
        decay={1}
        color={LIGHT_COLOR}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={6}
        shadow-intensity={0.45}
      />
    </group>
  ));
}

/** The studio: floor, walls, ceiling, acoustic slats, light and furniture. */
export function Studio() {
  return (
    <>
      <color attach="background" args={[WALL_COLOR]} />
      <hemisphereLight args={["#ffffff", "#e6e1d9", 1.7]} />
      <WallWashers />

      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[ROOM.width, ROOM.depth]} />
        <meshStandardMaterial color={FLOOR_COLOR} roughness={0.8} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position-y={ROOM.height}>
        <planeGeometry args={[ROOM.width, ROOM.depth]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={1} />
      </mesh>

      {walls.map((wall) => (
        <group
          key={wall.rotationY}
          position={wall.position}
          rotation-y={wall.rotationY}
        >
          <mesh position-y={ROOM.height / 2} receiveShadow>
            <planeGeometry args={[wall.width, ROOM.height]} />
            <meshStandardMaterial color={WALL_COLOR} roughness={1} />
          </mesh>
          <Slats width={wall.width} castShadow={wall.rotationY === 0} />
        </group>
      ))}

      {/* The table against the back wall, the turntable at its centre. */}
      <group position-z={TABLE_Z}>
        <Table />
        <Turntable position-y={TABLE.height} />
      </group>

      {/* Light contact shadows under the furniture. */}
      <ContactShadows
        position-y={0.001}
        scale={[ROOM.width, ROOM.depth]}
        opacity={0.35}
        blur={2.5}
        far={1.5}
      />
    </>
  );
}
