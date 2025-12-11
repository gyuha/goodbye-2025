import { Canvas } from "@react-three/fiber"
import { Physics } from "@react-three/cannon"
import { Environment, OrbitControls } from "@react-three/drei"
import { EffectComposer, N8AO, Bloom } from "@react-three/postprocessing"
import { Box } from "./Box"

type SceneProps = {
    children?: React.ReactNode
}

export function Scene({ children }: SceneProps) {
    return (
        <Canvas shadows camera={{ position: [0, 15, 25], fov: 45 }}>
            <color attach="background" args={["#f0f0f0"]} />
            <ambientLight intensity={0.5} />
            <spotLight position={[20, 30, 10]} angle={0.2} penumbra={1} intensity={1} castShadow shadow-mapSize={1024} />

            <Physics gravity={[0, -9.81, 0]}>
                {/* <Debug> */}
                <Box size={[12, 8, 12]} position={[0, -4, 0]} />
                {children}
                {/* </Debug> */}
            </Physics>

            <Environment preset="city" />
            <OrbitControls makeDefault />

            <EffectComposer>
                <N8AO intensity={2} aoRadius={2} />
                <Bloom intensity={0.5} luminanceThreshold={1} />
            </EffectComposer>
        </Canvas>
    )
}
