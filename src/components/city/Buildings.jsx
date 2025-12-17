import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

function Building({ data, onClick }) {
  const meshRef = useRef()
  const timeOfDay = useStore((state) => state.timeOfDay)
  const selectedBuilding = useStore((state) => state.selectedBuilding)
  
  const isSelected = selectedBuilding?.id === data.id
  
  // Window material with emissive for night mode
  const windowEmissive = useMemo(() => {
    if (timeOfDay === 'night') return new THREE.Color('#ffaa44').multiplyScalar(0.5)
    if (timeOfDay === 'golden') return new THREE.Color('#ffcc66').multiplyScalar(0.2)
    return new THREE.Color('#000000')
  }, [timeOfDay])
  
  const buildingColor = useMemo(() => {
    if (isSelected) return '#3182ce'
    return data.color
  }, [data.color, isSelected])
  
  return (
    <group position={[data.x, 0, data.z]}>
      {/* Main building body */}
      <mesh
        ref={meshRef}
        position={[0, data.height / 2, 0]}
        onClick={(e) => {
          e.stopPropagation()
          onClick(data)
        }}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[data.width, data.height, data.depth]} />
        <meshStandardMaterial 
          color={buildingColor} 
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
      
      {/* Windows - instanced for performance */}
      <Windows 
        width={data.width} 
        height={data.height} 
        depth={data.depth}
        floors={data.floors}
        emissive={windowEmissive}
      />
      
      {/* Rooftop details */}
      {data.height > 40 && (
        <mesh position={[0, data.height + 2, 0]} castShadow>
          <boxGeometry args={[data.width * 0.3, 4, data.depth * 0.3]} />
          <meshStandardMaterial color="#2d3748" roughness={0.8} />
        </mesh>
      )}
    </group>
  )
}

function Windows({ width, height, depth, floors, emissive }) {
  const windowsPerFloor = Math.max(2, Math.floor(width / 3))
  const windowsPerSide = Math.max(2, Math.floor(depth / 3))
  
  const windowGeometry = useMemo(() => {
    const positions = []
    const windowWidth = 1.5
    const windowHeight = 2
    const floorHeight = height / floors
    
    for (let floor = 0; floor < floors; floor++) {
      const y = floor * floorHeight + floorHeight / 2
      
      // Front and back windows
      for (let w = 0; w < windowsPerFloor; w++) {
        const x = (w - (windowsPerFloor - 1) / 2) * (width / windowsPerFloor)
        positions.push({ x, y, z: depth / 2 + 0.1, rotY: 0 })
        positions.push({ x, y, z: -depth / 2 - 0.1, rotY: Math.PI })
      }
      
      // Side windows
      for (let w = 0; w < windowsPerSide; w++) {
        const z = (w - (windowsPerSide - 1) / 2) * (depth / windowsPerSide)
        positions.push({ x: width / 2 + 0.1, y, z, rotY: Math.PI / 2 })
        positions.push({ x: -width / 2 - 0.1, y, z, rotY: -Math.PI / 2 })
      }
    }
    
    return positions
  }, [width, height, depth, floors, windowsPerFloor, windowsPerSide])
  
  return (
    <>
      {windowGeometry.slice(0, 100).map((pos, i) => (
        <mesh 
          key={i} 
          position={[pos.x, pos.y, pos.z]} 
          rotation={[0, pos.rotY, 0]}
        >
          <planeGeometry args={[1.2, 1.8]} />
          <meshStandardMaterial 
            color="#1a202c" 
            emissive={emissive}
            emissiveIntensity={1}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
      ))}
    </>
  )
}

export function Buildings({ buildings }) {
  const setSelectedBuilding = useStore((state) => state.setSelectedBuilding)
  
  return (
    <group>
      {buildings.map((building) => (
        <Building 
          key={building.id} 
          data={building} 
          onClick={setSelectedBuilding}
        />
      ))}
    </group>
  )
}
