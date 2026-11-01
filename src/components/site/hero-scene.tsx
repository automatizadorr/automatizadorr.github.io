import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import type { Group } from "three"

const navy = "#16294a"
const navySoft = "#24406e"
const gold = "#c6a15b"
const cream = "#f5efdf"
const pine = "#3d5a4a"

function House() {
  return (
    <group position={[0, -0.55, 0]}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.7, 1, 1.4]} />
        <meshStandardMaterial color={cream} flatShading roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.35, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.45, 0.85, 4]} />
        <meshStandardMaterial color={gold} flatShading roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.35, 0.72]}>
        <boxGeometry args={[0.34, 0.62, 0.06]} />
        <meshStandardMaterial color={navy} flatShading />
      </mesh>
      <mesh position={[-0.55, 0.72, 0.72]}>
        <boxGeometry args={[0.36, 0.36, 0.06]} />
        <meshStandardMaterial
          color={gold}
          emissive={gold}
          emissiveIntensity={0.55}
          flatShading
        />
      </mesh>
      <mesh position={[0.55, 0.72, 0.72]}>
        <boxGeometry args={[0.36, 0.36, 0.06]} />
        <meshStandardMaterial
          color={gold}
          emissive={gold}
          emissiveIntensity={0.55}
          flatShading
        />
      </mesh>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[2.1, 2.25, 0.14, 7]} />
        <meshStandardMaterial color={navy} flatShading roughness={0.9} />
      </mesh>
      <mesh position={[-1.55, 0.25, 0.35]}>
        <cylinderGeometry args={[0.05, 0.07, 0.55, 6]} />
        <meshStandardMaterial color={navySoft} flatShading />
        <mesh position={[0, 0.45, 0]}>
          <coneGeometry args={[0.32, 0.7, 6]} />
          <meshStandardMaterial color={pine} flatShading />
        </mesh>
      </mesh>
      <mesh position={[1.6, 0.2, -0.2]}>
        <cylinderGeometry args={[0.05, 0.07, 0.5, 6]} />
        <meshStandardMaterial color={navySoft} flatShading />
        <mesh position={[0, 0.4, 0]}>
          <coneGeometry args={[0.28, 0.62, 6]} />
          <meshStandardMaterial color={pine} flatShading />
        </mesh>
      </mesh>
    </group>
  )
}

function FloatingShapes() {
  return (
    <>
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.6}>
        <mesh position={[-2.2, 1.1, -0.6]}>
          <icosahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color={gold} flatShading roughness={0.4} />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[2.4, 1.5, -1]}>
          <torusGeometry args={[0.24, 0.09, 8, 24]} />
          <meshStandardMaterial color={cream} flatShading roughness={0.5} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[-1.7, 2, -1.4]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial color={navySoft} flatShading roughness={0.4} />
        </mesh>
      </Float>
      <Float speed={2.4} rotationIntensity={0.6} floatIntensity={1.8}>
        <mesh position={[1.9, -0.9, 0.6]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color={gold} flatShading roughness={0.4} />
        </mesh>
      </Float>
    </>
  )
}

function Scene() {
  const group = useRef<Group>(null)

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    g.rotation.y += delta * 0.18
    const targetX = state.pointer.y * 0.12
    const targetZ = -state.pointer.x * 0.08
    g.rotation.x += (targetX - g.rotation.x) * 0.05
    g.rotation.z += (targetZ - g.rotation.z) * 0.05
  })

  return (
    <group ref={group} position={[0, -0.1, 0]}>
      <House />
      <FloatingShapes />
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.6, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 3]} intensity={2.4} />
      <pointLight
        position={[-4, 2, -2]}
        intensity={10}
        color={gold}
        distance={14}
      />
      <Scene />
    </Canvas>
  )
}
