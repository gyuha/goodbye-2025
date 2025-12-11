import { useSphere } from "@react-three/cannon"
import { Text } from "@react-three/drei"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"

// Random colors for balls
const COLORS = ["#ff5f5f", "#5fafff", "#5fff5f", "#ffff5f", "#ff5fff", "#5fffff"]

export function Ball({ position, name, onWin }: { position: [number, number, number], name: string, onWin?: (name: string) => void }) {
    const [ref] = useSphere(() => ({
        mass: 1,
        position,
        args: [0.8], // Radius
        restitution: 0.7,
        friction: 0.3,
    }))

    const color = useRef(COLORS[Math.floor(Math.random() * COLORS.length)])

    // Simple win check logic: if strictly inside the box zone and low velocity?
    // We can do this from App.tsx or use a subscriber here.
    // For now, let's just make sure the ball exists.

    useFrame(() => {
        if (!ref.current || !onWin) return
        const pos = ref.current.position
        // If inside box (roughly, box y is -4, height 8 -> bottom -8, top 0)
        if (pos.y < -6 && Math.abs(pos.x) < 5 && Math.abs(pos.z) < 5) {
            // Check velocity to ensure it's settled? or just entered?
            // Prompt: "falls into box... 1st place". Immediate effect is fine.
            onWin(name)
        }
    })

    return (
        <mesh ref={ref as any} castShadow receiveShadow>
            <sphereGeometry args={[0.8, 32, 32]} />
            <meshStandardMaterial color={color.current} metalness={0.1} roughness={0.2} />
            <Text
                position={[0, 0, 0.85]} // Slightly in front
                fontSize={0.5}
                color="black"
                anchorX="center"
                anchorY="middle"
            >
                {name}
            </Text>
            {/* Add text on other sides for visibility? */}
            <Text
                rotation={[0, Math.PI, 0]}
                position={[0, 0, -0.85]}
                fontSize={0.5}
                color="black"
                anchorX="center"
                anchorY="middle"
            >
                {name}
            </Text>
        </mesh>
    )
}
