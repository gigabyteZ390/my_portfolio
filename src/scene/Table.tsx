import type { ThreeElements } from "@react-three/fiber";

/** Table size in metres. `height` is the height of the top surface. */
export const TABLE = {
  width: 1.6,
  depth: 0.7,
  height: 0.75,
  top: 0.04,
} as const;

/** Walnut. */
const WOOD = { color: "#6b4a32", roughness: 0.6 } as const;

const LEG = 0.05;
const LEG_INSET = 0.06;

/** A plain wooden table: a top on four square legs. */
export function Table(props: ThreeElements["group"]) {
  const legHeight = TABLE.height - TABLE.top;
  const legX = TABLE.width / 2 - LEG_INSET;
  const legZ = TABLE.depth / 2 - LEG_INSET;
  return (
    <group {...props}>
      <mesh position-y={TABLE.height - TABLE.top / 2} castShadow receiveShadow>
        <boxGeometry args={[TABLE.width, TABLE.top, TABLE.depth]} />
        <meshStandardMaterial {...WOOD} />
      </mesh>
      {[
        [-legX, -legZ],
        [legX, -legZ],
        [-legX, legZ],
        [legX, legZ],
      ].map(([x = 0, z = 0]) => (
        <mesh
          key={`${String(x)}:${String(z)}`}
          position={[x, legHeight / 2, z]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[LEG, legHeight, LEG]} />
          <meshStandardMaterial {...WOOD} />
        </mesh>
      ))}
    </group>
  );
}
