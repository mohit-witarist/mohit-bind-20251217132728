import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const CAR_COLORS = ['#e53e3e', '#3182ce', '#38a169', '#d69e2e', '#805ad5', '#ed8936', '#2d3748']

export function Car({ pathData, color }) {
  const groupRef = useRef()
  const wheelRefs = [useRef(), useRef(), useRef(), useRef()]
  const hoveredVehicle = useStore((state) => state.hoveredVehicle)
  const setHoveredVehicle = useStore((state) => state.setHoveredVehicle)
  
  const isHovered = hoveredVehicle?.id === pathData.id
  
  const carColor = useMemo(() => {
    return color || CAR_COLORS[pathData.id % CAR_COLORS.length]
  }, [pathData.id, color])
  
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    const { road, offset, speed } = pathData
    const time = state.clock.elapsedTime
    const progress = ((time * speed * 50 + offset) % road.length) - road.length / 2
    
    const isHorizontal = road.direction === 'horizontal'
    
    if (isHorizontal) {
      groupRef.current.position.x = road.x + progress
      groupRef.current.position.z = road.z + 2
      groupRef.current.rotation.y = 0
    } else {
      groupRef.current.position.x = road.x + 2
      groupRef.current.position.z = road.z + progress
      groupRef.current.rotation.y = Math.PI / 2
    }
    
    // Rotate wheels
    wheelRefs.forEach((ref) => {
      if (ref.current) {
        ref.current.rotation.x += delta * speed * 100
      }
    })
  })
  
  return (
    <group 
      ref={groupRef} 
      position={[0, 0.4, 0]}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHoveredVehicle(pathData)
      }}
      onPointerOut={() => setHoveredVehicle(null)}
    >
      {/* Car body */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[3.5, 0.6, 1.6]} />
        <meshStandardMaterial 
          color={isHovered ? '#ffffff' : carColor} 
          metalness={0.6} 
          roughness={0.3} 
        />
      </mesh>
      
      {/* Cabin */}
      <mesh position={[0.2, 0.8, 0]} castShadow>
        <boxGeometry args={[1.8, 0.7, 1.4]} />
        <meshStandardMaterial 
          color={isHovered ? '#ffffff' : carColor}
          metalness={0.6} 
          roughness={0.3} 
        />
      </mesh>
      
      {/* Windows */}
      <mesh position={[0.2, 0.8, 0.71]}>
        <boxGeometry args={[1.6, 0.5, 0.02]} />
        <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.2, 0.8, -0.71]}>
        <boxGeometry args={[1.6, 0.5, 0.02]} />
        <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Windshield */}
      <mesh position={[1.1, 0.8, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[1.3, 0.5, 0.02]} />
        <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Headlights */}
      {[-0.5, 0.5].map((z, i) => (
        <mesh key={i} position={[1.76, 0.3, z]}>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial color="#f7fafc" emissive="#ffffff" emissiveIntensity={0.5} />
        </mesh>
      ))}
      
      {/* Taillights */}
      {[-0.5, 0.5].map((z, i) => (
        <mesh key={i} position={[-1.76, 0.3, z]}>
          <boxGeometry args={[0.05, 0.2, 0.3]} />
          <meshStandardMaterial color="#e53e3e" emissive="#e53e3e" emissiveIntensity={0.3} />
        </mesh>
      ))}
      
      {/* Wheels */}
      {[
        [1, -0.1, 0.8],
        [1, -0.1, -0.8],
        [-1, -0.1, 0.8],
        [-1, -0.1, -0.8],
      ].map((pos, i) => (
        <group key={i} position={pos}>
          <mesh ref={wheelRefs[i]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.35, 0.35, 0.25, 16]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
          </mesh>
          {/* Hubcap */}
          <mesh position={[0, 0, pos[2] > 0 ? 0.13 : -0.13]}>
            <circleGeometry args={[0.2, 16]} />
            <meshStandardMaterial color="#a0aec0" metalness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
