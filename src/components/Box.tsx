import { useCompoundBody } from "@react-three/cannon"
import { useMemo } from "react"

const wallMaterial = { friction: 0.1, restitution: 0.8 }

export function Box({ position = [0, 0, 0] as [number, number, number], size = [10, 10, 10] }) {
  const [width, height, depth] = size
  const thickness = 1

  const [ref] = useCompoundBody(() => ({
    mass: 0, // Static
    position,
    material: wallMaterial,
    shapes: [
      // Floor
      { type: "Box", args: [width, thickness, depth], position: [0, -height / 2, 0] },
      // Left Wall
      { type: "Box", args: [thickness, height, depth], position: [-width / 2 - thickness / 2, 0, 0] },
      // Right Wall
      { type: "Box", args: [thickness, height, depth], position: [width / 2 + thickness / 2, 0, 0] },
      // Back Wall
      { type: "Box", args: [width, height, thickness], position: [0, 0, -depth / 2 - thickness / 2] },
      // Front Wall (Invisible or with a hole? User said "balls stay inside", assuming open top or just visually clear)
      { type: "Box", args: [width, height, thickness], position: [0, 0, depth / 2 + thickness / 2] },
    ],
  }))

  const glassMaterial = useMemo(() => <meshPhysicalMaterial transmission={1} roughness={0} thickness={1} envMapIntensity={1} />, [])

  return (
    <group ref={ref as any}>
      {/* Floor Visual */}
      <mesh position={[0, -height / 2, 0]} receiveShadow>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color="#444" roughness={0.2} />
      </mesh>

      {/* Walls Visual - Glass */}
      <mesh position={[-width / 2 - thickness / 2, 0, 0]}>
        <boxGeometry args={[thickness, height, depth]} />
        {glassMaterial}
      </mesh>
      <mesh position={[width / 2 + thickness / 2, 0, 0]}>
        <boxGeometry args={[thickness, height, depth]} />
        {glassMaterial}
      </mesh>
      <mesh position={[0, 0, -depth / 2 - thickness / 2]}>
        <boxGeometry args={[width, height, thickness]} />
        {glassMaterial}
      </mesh>
      <mesh position={[0, 0, depth / 2 + thickness / 2]}>
        <boxGeometry args={[width, height, thickness]} />
        {glassMaterial}
      </mesh>
    </group>
  )
}
