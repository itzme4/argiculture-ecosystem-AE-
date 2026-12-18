'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FloatingLeaf({
  position,
  scale,
  speed,
}: {
  position: [number, number, number]
  scale: number
  speed: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  const baseY = position[1]

  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.y = baseY + Math.sin(state.clock.elapsedTime * speed) * 0.35
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * speed * 0.7) * 0.25
    ref.current.rotation.y += 0.005
  })

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <planeGeometry args={[0.3, 0.5]} />
      <meshStandardMaterial color="#2d9e2d" side={THREE.DoubleSide} roughness={0.75} transparent opacity={0.85} />
    </mesh>
  )
}

export default function FloatingAgriElements({ count = 10 }: { count?: number }) {
  const positions: [number, number, number][] = [
    [-3, 1, 0],
    [-1, 2.5, 1],
    [2, 0.8, -1],
    [1, 2, 2],
    [-2, 0.5, 2],
    [3, 1.5, -2],
    [0, 2, -3],
    [-3, 3, -1],
    [4, 1.2, 1],
    [-1, 0.8, 3],
  ]

  return (
    <>
      {positions.slice(0, count).map((pos, i) => (
        <FloatingLeaf
          key={i}
          position={pos}
          scale={0.5 + (i % 3) * 0.25}
          speed={0.3 + (i % 4) * 0.12}
        />
      ))}
    </>
  )
}
