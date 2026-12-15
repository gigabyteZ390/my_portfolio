import type { ThreeElements } from "@react-three/fiber";

/** Sizes in metres, close to a real turntable. */
const PLINTH = { width: 0.45, height: 0.08, depth: 0.35 } as const;
const FOOT = { radius: 0.025, height: 0.015 } as const;
const PLATTER = { radius: 0.15, height: 0.025, x: -0.06 } as const;
const MAT = 0.003;
const SPINDLE = { radius: 0.0035, height: 0.02 } as const;
/** Finishes: gloss black plinth, aluminium platter, black felt, chrome. */
const LOOK = {
  plinth: { color: "#141414", roughness: 0.3 },
  platter: { color: "#c8c9cb", roughness: 0.35, metalness: 0.5 },
  mat: { color: "#1d1d1f", roughness: 1 },
  // Half metallic: with no environment map to reflect, full metal renders black.
  arm: { color: "#d9dadc", roughness: 0.2, metalness: 0.5 },
} as const;

/** Tone arm pivot, at the back right of the plinth. */
const PIVOT = { x: 0.15, z: -0.1, radius: 0.022, height: 0.035 } as const;
const ARM = { length: 0.23, radius: 0.004, height: 0.03 } as const;

/**
 * A turntable built from simple shapes: plinth on feet, platter and mat,
 * spindle, tone arm on its pivot with a counterweight, headshell and rest.
 * The arm lies on its rest, along the right edge, pointing to the front.
 */
export function Turntable(props: ThreeElements["group"]) {
  const top = FOOT.height + PLINTH.height;
  const platterTop = top + PLATTER.height;
  const armY = top + ARM.height;
  const footX = PLINTH.width / 2 - 0.05;
  const footZ = PLINTH.depth / 2 - 0.05;

  return (
    <group {...props}>
      {[
        [-footX, -footZ],
        [footX, -footZ],
        [-footX, footZ],
        [footX, footZ],
      ].map(([x = 0, z = 0]) => (
        <mesh
          key={`${String(x)}:${String(z)}`}
          position={[x, FOOT.height / 2, z]}
          castShadow
        >
          <cylinderGeometry
            args={[FOOT.radius, FOOT.radius, FOOT.height, 24]}
          />
          <meshStandardMaterial {...LOOK.arm} />
        </mesh>
      ))}

      <mesh
        position-y={FOOT.height + PLINTH.height / 2}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[PLINTH.width, PLINTH.height, PLINTH.depth]} />
        <meshStandardMaterial {...LOOK.plinth} />
      </mesh>

      <group position-x={PLATTER.x}>
        <mesh position-y={top + PLATTER.height / 2} castShadow receiveShadow>
          <cylinderGeometry
            args={[PLATTER.radius, PLATTER.radius, PLATTER.height, 64]}
          />
          <meshStandardMaterial {...LOOK.platter} />
        </mesh>
        <mesh position-y={platterTop + MAT / 2} receiveShadow>
          <cylinderGeometry
            args={[PLATTER.radius - 0.004, PLATTER.radius - 0.004, MAT, 64]}
          />
          <meshStandardMaterial {...LOOK.mat} />
        </mesh>
        <mesh position-y={platterTop + MAT + SPINDLE.height / 2} castShadow>
          <cylinderGeometry
            args={[SPINDLE.radius, SPINDLE.radius, SPINDLE.height, 16]}
          />
          <meshStandardMaterial {...LOOK.arm} />
        </mesh>
      </group>

      {/* Tone arm: pivot, tube towards the front, headshell, counterweight. */}
      <group position={[PIVOT.x, 0, PIVOT.z]}>
        <mesh position-y={top + PIVOT.height / 2} castShadow>
          <cylinderGeometry
            args={[PIVOT.radius, PIVOT.radius, PIVOT.height, 32]}
          />
          <meshStandardMaterial {...LOOK.arm} />
        </mesh>
        <mesh
          position={[0, armY, ARM.length / 2]}
          rotation-x={Math.PI / 2}
          castShadow
        >
          <cylinderGeometry args={[ARM.radius, ARM.radius, ARM.length, 16]} />
          <meshStandardMaterial {...LOOK.arm} />
        </mesh>
        <mesh position={[0, armY - 0.004, ARM.length + 0.015]} castShadow>
          <boxGeometry args={[0.018, 0.008, 0.035]} />
          <meshStandardMaterial {...LOOK.plinth} />
        </mesh>
        <mesh position={[0, armY, -0.035]} rotation-x={Math.PI / 2} castShadow>
          <cylinderGeometry args={[0.014, 0.014, 0.03, 24]} />
          <meshStandardMaterial {...LOOK.arm} />
        </mesh>
      </group>

      {/* Arm rest, under the arm near the front. */}
      <mesh
        position={[
          PIVOT.x,
          top + (ARM.height - ARM.radius) / 2,
          PIVOT.z + 0.18,
        ]}
        castShadow
      >
        <cylinderGeometry args={[0.004, 0.004, ARM.height - ARM.radius, 12]} />
        <meshStandardMaterial {...LOOK.arm} />
      </mesh>
    </group>
  );
}
