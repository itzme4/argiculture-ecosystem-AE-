'use client'

import { useRef, useState, Suspense, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sky, Grid, PerspectiveCamera, Html, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import type { CropZone, FarmStructure } from '@/types'

interface Farm3DSceneProps {
  farmName?: string
  soilType?: string | null
  cropZones?: CropZone[]
  structures?: FarmStructure[]
  isNight?: boolean
}

function FarmGround({ soilType }: { soilType?: string | null }) {
  const color =
    soilType === 'Black Cotton'
      ? '#241710'
      : soilType === 'Red Soil'
      ? '#7a2c10'
      : soilType === 'Sandy'
      ? '#c8a974'
      : '#4a3524'

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[46, 46]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  )
}

function CropPlant({
  position,
  cropType,
  offset,
}: {
  position: [number, number, number]
  cropType: string
  offset: number
}) {
  const groupRef = useRef<THREE.Group>(null)
  const leafColor =
    cropType === 'Rice'
      ? '#4caf50'
      : cropType === 'Cotton'
      ? '#c8e6c9'
      : cropType === 'Chilli'
      ? '#e53935'
      : '#66bb6a'

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.1 + offset) * 0.06
    }
  })

  return (
    <group ref={groupRef} position={position}>
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.02, 0.03, 0.44, 5]} />
        <meshStandardMaterial color="#3e6b2c" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0, 0.48, 0]}>
        <coneGeometry args={[0.09, 0.22, 5]} />
        <meshStandardMaterial color={leafColor} roughness={0.65} />
      </mesh>
    </group>
  )
}

function CropZone3D({
  zone,
  onSelect,
}: {
  zone: CropZone
  onSelect?: (z: CropZone) => void
}) {
  const [hovered, setHovered] = useState(false)

  const plants = useMemo(() => {
    const pts: [number, number, number][] = []
    const cols = 4
    const rows = 4
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const px = zone.x - zone.width / 2 + ((i + 0.5) * zone.width) / cols
        const pz = zone.z - zone.depth / 2 + ((j + 0.5) * zone.depth) / rows
        pts.push([px, 0.08, pz])
      }
    }
    return pts
  }, [zone])

  return (
    <group>
      <mesh
        position={[zone.x, 0.05, zone.z]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => onSelect?.(zone)}
      >
        <boxGeometry args={[zone.width, 0.1, zone.depth]} />
        <meshStandardMaterial
          color={zone.color || '#2d9e2d'}
          transparent
          opacity={hovered ? 0.9 : 0.65}
          roughness={0.8}
        />
      </mesh>
      {hovered && (
        <Html position={[zone.x, 1.3, zone.z]} center>
          <div className="px-2.5 py-1 rounded bg-brand-950/90 text-white text-xs whitespace-nowrap border border-brand-500">
            {zone.name} &bull; {zone.cropType}
          </div>
        </Html>
      )}
      {plants.map((pos, idx) => (
        <CropPlant key={idx} position={pos} cropType={zone.cropType} offset={idx * 0.4} />
      ))}
    </group>
  )
}

function Structure3D({ s }: { s: FarmStructure }) {
  const rot = (s.rotation * Math.PI) / 180
  if (s.type === 'building') {
    return (
      <group position={[s.x, 0, s.z]} rotation={[0, rot, 0]}>
        <mesh castShadow receiveShadow position={[0, 1.2, 0]}>
          <boxGeometry args={[4.2, 2.4, 3.2]} />
          <meshStandardMaterial color="#e8dcc4" roughness={0.85} />
        </mesh>
        <mesh castShadow position={[0, 3, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[3.6, 1.6, 4]} />
          <meshStandardMaterial color="#9c3b25" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.8, 1.61]}>
          <boxGeometry args={[0.9, 1.6, 0.05]} />
          <meshStandardMaterial color="#5a3a1e" />
        </mesh>
        <mesh position={[1.2, 1.5, 1.61]}>
          <boxGeometry args={[0.8, 0.7, 0.05]} />
          <meshStandardMaterial color="#9fd3ee" emissive="#9fd3ee" emissiveIntensity={0.15} />
        </mesh>
      </group>
    )
  }
  if (s.type === 'tree') {
    return (
      <group position={[s.x, 0, s.z]}>
        <mesh castShadow position={[0, 1, 0]}><cylinderGeometry args={[0.2, 0.3, 2, 6]} /><meshStandardMaterial color="#5a3a1e" /></mesh>
        <mesh castShadow position={[0, 2.8, 0]}><sphereGeometry args={[1.5, 10, 8]} /><meshStandardMaterial color="#2f8a3e" roughness={0.8} /></mesh>
      </group>
    )
  }
  if (s.type === 'well') {
    return (
      <group position={[s.x, 0, s.z]}>
        <mesh castShadow position={[0, 0.4, 0]}><cylinderGeometry args={[0.9, 0.9, 0.8, 14]} /><meshStandardMaterial color="#8c8c8c" roughness={0.9} /></mesh>
        <mesh position={[0, 0.82, 0]}><cylinderGeometry args={[0.65, 0.65, 0.04, 14]} /><meshStandardMaterial color="#2a6f97" /></mesh>
      </group>
    )
  }
  if (s.type === 'pump') {
    return (
      <group position={[s.x, 0, s.z]}>
        <mesh castShadow position={[0, 0.45, 0]}><boxGeometry args={[0.9, 0.9, 0.9]} /><meshStandardMaterial color="#c8283a" roughness={0.6} /></mesh>
        <mesh castShadow position={[0, 1.1, 0]}><cylinderGeometry args={[0.12, 0.12, 0.5, 8]} /><meshStandardMaterial color="#555" /></mesh>
      </group>
    )
  }
  return (
    <group position={[s.x, 0, s.z]} rotation={[0, rot, 0]}>
      <mesh castShadow position={[0, 0.8, 0]}><boxGeometry args={[2.2, 1, 1.2]} /><meshStandardMaterial color="#2f9a50" roughness={0.6} /></mesh>
      <mesh castShadow position={[-0.9, 0.4, 0.7]}><cylinderGeometry args={[0.4, 0.4, 0.2, 12]} /><meshStandardMaterial color="#222" /></mesh>
      <mesh castShadow position={[0.9, 0.4, 0.7]}><cylinderGeometry args={[0.4, 0.4, 0.2, 12]} /><meshStandardMaterial color="#222" /></mesh>
    </group>
  )
}

export default function Farm3DScene({
  soilType = 'Red Soil',
  cropZones = [],
  structures = [],
  isNight = false,
}: Farm3DSceneProps) {
  const [dpr, setDpr] = useState<[number, number]>([1, 2])
  const [selectedZone, setSelectedZone] = useState<CropZone | null>(null)

  // No fabricated fallback zones: only the user's own zones are drawn (empty farm = bare soil).
  const zones = cropZones

  return (
    <div className="relative w-full h-[500px] rounded-ae overflow-hidden border border-[var(--border-color)] three-canvas">
      <Canvas shadows dpr={dpr}>
        <PerformanceMonitor onDecline={() => setDpr([1, 1])} onIncline={() => setDpr([1, 2])} />
        <PerspectiveCamera makeDefault position={[22, 16, 22]} fov={45} />
        <Sky sunPosition={isNight ? [-100, -10, 100] : [80, 30, 80]} />
        <ambientLight intensity={isNight ? 0.25 : 0.7} />
        <directionalLight
          position={[15, 22, 12]}
          intensity={isNight ? 0.3 : 1.1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        {isNight && <pointLight position={[0, 6, 0]} intensity={1.4} color="#efb62e" distance={25} />}

        <Suspense fallback={null}>
          <FarmGround soilType={soilType} />
          {zones.map((z) => (
            <CropZone3D key={z.id} zone={z} onSelect={setSelectedZone} />
          ))}
          {structures.map((st) => (
            <Structure3D key={st.id} s={st} />
          ))}
          <Grid
            args={[46, 46]}
            position={[0, 0.02, 0]}
            cellColor="#2f9a50"
            sectionColor="#d9a014"
            fadeDistance={45}
            cellSize={2}
            sectionSize={10}
          />
        </Suspense>

        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          maxPolarAngle={Math.PI / 2.1}
          minDistance={6}
          maxDistance={55}
        />
      </Canvas>

      {selectedZone && (
        <div className="absolute bottom-4 left-4 p-3 rounded-ae-sm bg-black/80 text-white text-xs border border-brand-600/50">
          <div className="font-bold">{selectedZone.name}</div>
          <div className="text-brand-300">Crop: {selectedZone.cropType}</div>
        </div>
      )}
    </div>
  )
}
