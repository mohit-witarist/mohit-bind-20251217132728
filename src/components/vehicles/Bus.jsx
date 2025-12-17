import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useStore } from '../../store/useStore'

export function Bus({ pathData }) {
  const groupRef = useRef()
  const wheelRefs = [useRef(), useRef(), useRef(), useRef()]
  const hoveredVehicle = useStore((state) => state.hoveredVehicle)
  const setHoveredVehicle = useStore((state) => state.setHoveredVehicle)
  
  const isHovered = hoveredVehicle?.id === pathData.id
  
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    const { road, offset, speed } = pathData
    const time = state.clock.elapsedTime
    const progress = ((time * speed * 40 + offset) % road.length) - road.length / 2
    
    const isHorizontal = road.direction === 'horizontal'
    
    if (isHorizontal) {
      groupRef.current.position.x = road.x + progress
      groupRef.current.position.z = road.z - 2
      groupRef.current.rotation.y = Math.PI
    } else {
      groupRef.current.position.x = road.x - 2
      groupRef.current.position.z = road.z + progress
      groupRef.current.rotation.y = -Math.PI / 2
    }
    
    wheelRefs.forEach((ref) => {
      if (ref.current) {
        ref.current.rotation.x += delta * speed * 80
      }
    })
  })
  
  return (
    <group 
      ref={groupRef} 
      position={[0, 0.5, 0]}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHoveredVehicle(pathData)
      }}
      onPointerOut={() => setHoveredVehicle(null)}
    >
      {/* Bus body */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[8, 2.2, 2.2]} />
        <meshStandardMaterial 
          color={isHovered ? '#ffffff' : '#d69e2e'} 
          metalness={0.3} 
          roughness={0.5} 
        />
      </mesh>
      
      {/* Windows */}
      {Array.from({ length: 6 }).map((_, i) => (
        <React.Fragment key={i}>
          <mesh position={[-2.5 + i * 1.2, 1, 1.11]}>
            <boxGeometry args={[0.8, 0.8, 0.02]} />
            <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[-2.5 + i * 1.2, 1, -1.11]}>
            <boxGeometry args={[0.8, 0.8, 0.02]} />
            <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
          </mesh>
        </React.Fragment>
      ))}
      
      {/* Windshield */}
      <mesh position={[4.01, 1, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[2, 1.2, 0.02]} />
        <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Wheels */}
      {[
        [2.5, 0, 1.1],
        [2.5, 0, -1.1],
        [-2.5, 0, 1.1],
        [-2.5, 0, -1.1],
      ].map((pos, i) => (
        <mesh key={i} ref={wheelRefs[i]} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.5, 0.5, 0.4, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
        </mesh>
      ))}
      
      {/* Route number display */}
      <mesh position={[4.01, 1.5, 0]}>
        <boxGeometry args={[0.6, 0.3, 0.02]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  )
}
