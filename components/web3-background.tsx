"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Grid, Line, Text } from "@react-three/drei"
import { useRef, useState, useMemo } from "react"
import * as THREE from "three"

interface BlockProps {
  position: [number, number, number]
  color: string
  speed: number
}

function Block({ position, color, speed }: BlockProps) {
  const ref = useRef<THREE.Mesh>(null!)
  const [hovered, hover] = useState(false)

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x += 0.005 * speed
      ref.current.rotation.y += 0.005 * speed
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.5
    }
  })

  return (
    <mesh
      position={position}
      ref={ref}
      scale={hovered ? 1.1 : 1}
      onPointerOver={() => hover(true)}
      onPointerOut={() => hover(false)}
    >
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <meshStandardMaterial
        color={hovered ? "#a78bfa" : color}
        emissive={color}
        emissiveIntensity={hovered ? 0.8 : 0.4}
      />
    </mesh>
  )
}

interface DataFlowProps {
  start: [number, number, number]
  end: [number, number, number]
  color: string
  randomOffset: number
}

function DataFlow({ start, end, color, randomOffset }: DataFlowProps) {
  const points = useMemo(() => {
    // Defensive check for NaN values in input props
    const allInputsAreNumbers =
      start.every((val) => typeof val === "number" && !isNaN(val)) &&
      end.every((val) => typeof val === "number" && !isNaN(val)) &&
      typeof randomOffset === "number" &&
      !isNaN(randomOffset)

    if (!allInputsAreNumbers) {
      console.error("DataFlow received non-numeric input values:", { start, end, randomOffset })
      return [] // Return empty array to prevent NaN propagation
    }

    const p1 = new THREE.Vector3(start[0], start[1], start[2])
    const p2 = new THREE.Vector3(
      (start[0] + end[0]) / 2,
      (start[1] + end[1]) / 2 + randomOffset,
      (start[2] + end[2]) / 2,
    )
    const p3 = new THREE.Vector3(end[0], end[1], end[2])

    // Check if any of the control points are NaN after creation
    if (
      isNaN(p1.x) ||
      isNaN(p1.y) ||
      isNaN(p1.z) ||
      isNaN(p2.x) ||
      isNaN(p2.y) ||
      isNaN(p2.z) ||
      isNaN(p3.x) ||
      isNaN(p3.y) ||
      isNaN(p3.z)
    ) {
      console.error("DataFlow control point has NaN:", { p1, p2, p3 })
      return []
    }

    // Changed to QuadraticBezierCurve3 for potentially better stability
    const curve = new THREE.QuadraticBezierCurve3(p1, p2, p3)
    const generatedPoints = curve.getPoints(50)

    // Check if any generated points are NaN
    const hasNaN = generatedPoints.some((p) => isNaN(p.x) || isNaN(p.y) || isNaN(p.z))
    if (hasNaN) {
      console.error("DataFlow generated points contain NaN:", generatedPoints)
      return []
    }

    return generatedPoints
  }, [start, end, randomOffset])

  // Only render Line if points are valid
  if (points.length === 0) {
    return null
  }

  return <Line points={points} color={color} lineWidth={1} transparent opacity={0.6} />
}

function HashingText({ position, text }: { position: [number, number, number]; text: string }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.2
      ref.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })
  return (
    <Text
      ref={ref}
      position={position}
      fontSize={0.3}
      color="#60a5fa"
      anchorX="center"
      anchorY="middle"
      // Ensure this font file exists in public/fonts/
      // If the font file is missing, the Text component might fall back to a default font or log a warning,
      // but it should not cause the NaN error related to LineSegmentsGeometry.
      font="/fonts/GeistMono-Regular.ttf"
    >
      {text}
    </Text>
  )
}

export default function Web3Background() {
  // Use useRef to ensure data arrays are created only once
  const blocks = useRef([
    { position: [-3, 0, -5], color: "#60a5fa", speed: 1 },
    { position: [3, 2, -7], color: "#a78bfa", speed: 1.2 },
    { position: [-5, -2, -3], color: "#60a5fa", speed: 0.8 },
    { position: [0, -3, -9], color: "#a78bfa", speed: 1.1 },
    { position: [4, -1, -4], color: "#60a5fa", speed: 0.9 },
  ]).current

  const dataFlows = useRef([
    { start: [-3, 0, -5], end: [3, 2, -7], color: "#60a5fa", randomOffset: Math.random() * 2 - 1 },
    { start: [3, 2, -7], end: [-5, -2, -3], color: "#a78bfa", randomOffset: Math.random() * 2 - 1 },
    { start: [-5, -2, -3], end: [0, -3, -9], color: "#60a5fa", randomOffset: Math.random() * 2 - 1 },
    { start: [0, -3, -9], end: [4, -1, -4], color: "#a78bfa", randomOffset: Math.random() * 2 - 1 },
    { start: [4, -1, -4], end: [-3, 0, -5], color: "#60a5fa", randomOffset: Math.random() * 2 - 1 },
  ]).current

  const hashingTexts = useRef([
    { position: [-2, 1, -4], text: "0xabc123..." },
    { position: [2, -1, -6], text: "01010101" },
    { position: [-4, -0.5, -2], text: "HASHING..." },
  ]).current

  return (
    <div className="absolute inset-0 -z-20">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#60a5fa" />
        <pointLight position={[-10, -10, -10]} intensity={0.6} color="#a78bfa" />

        {/* Grid for network feel */}
        <Grid
          renderOrder={-1}
          position={[0, -1.5, 0]}
          infiniteGrid
          cellSize={0.6}
          sectionSize={3}
          fadeDistance={25}
          followCamera
          material-color="#4a4a4a"
          sectionColor="#60a5fa"
          sectionStrength={1.5}
          cellColor="#4a4a4a"
          cellStrength={0.6}
          opacity={0.3}
        />

        {/* Animated Blocks */}
        {blocks.map((block, i) => (
          <Block key={i} {...block} />
        ))}

        {/* Data Flow Lines */}
        {dataFlows.map((flow, i) => (
          <DataFlow key={i} {...flow} />
        ))}

        {/* Hashing/Code Text */}
        {hashingTexts.map((text, i) => (
          <HashingText key={i} {...text} />
        ))}

        {/* OrbitControls for subtle camera movement */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.2}
          minPolarAngle={Math.PI / 2.5} // Limit vertical rotation
          maxPolarAngle={Math.PI / 1.5} // Limit vertical rotation
          minAzimuthAngle={-Math.PI / 4} // Limit horizontal rotation
          maxAzimuthAngle={Math.PI / 4} // Limit horizontal rotation
          dampingFactor={0.05}
          rotateSpeed={0.1}
        />
      </Canvas>
    </div>
  )
}
