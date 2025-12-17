import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export function Plane({ flightData }) {
  const groupRef = useRef()
  const propellerRef = useRef()
  
  useFrame((state) => {
    if (!groupRef.current) return
    
    const { radius, height, speed, phase } = flightData
    const time = state.clock.elapsedTime
    const angle = time * speed + phase
    
    groupRef.current.position.x = Math.cos(angle) * radius
    groupRef.current.position.z = Math.sin(angle) * radius
    groupRef.current.position.y = height + Math.sin(time * 0.5) * 3
    groupRef.current.rotation.y = -angle + Math.PI / 2
    
    // Bank during turns
    groupRef.current.rotation.z = Math.sin(angle) * 0.1
    
    if (propellerRef.current) {
      propellerRef.current.rotation.z += 0.5
    }
  })
  
  return (
    <group ref={groupRef}>
      {/* Fuselage */}
      <mesh castShadow>
        <capsuleGeometry args={[1.5, 8, 8, 16]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Cockpit */}
      <mesh position={[0, 0.5, 4]}>
        <sphereGeometry args={[1.2, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Wings */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[18, 0.3, 3]} />
        <meshStandardMaterial color="#cbd5e0" metalness={0.5} roughness={0.4} />
      </mesh>
      
      {/* Tail wing horizontal */}
      <mesh position={[0, 0.5, -5]} castShadow>
        <boxGeometry args={[6, 0.2, 1.5]} />
        <meshStandardMaterial color="#cbd5e0" metalness={0.5} roughness={0.4} />
      </mesh>
      
      {/* Tail wing vertical */}
      <mesh position={[0, 2, -5]} castShadow>
        <boxGeometry args={[0.2, 3, 2]} />
        <meshStandardMaterial color="#cbd5e0" metalness={0.5} roughness={0.4} />
      </mesh>
      
      {/* Engines */}
      {[-5, 5].map((x, i) => (
        <group key={i} position={[x, -0.5, 1]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.8, 0.8, 3, 16]} />
            <meshStandardMaterial color="#4a5568" metalness={0.6} roughness={0.4} />
          </mesh>
          {/* Engine glow */}
          <mesh position={[0, -1.6, 0]}>
            <circleGeometry args={[0.6, 16]} />
            <meshStandardMaterial color="#ff6b00" emissive="#ff6b00" emissiveIntensity={1} />
          </mesh>
        </group>
      ))}
      
      {/* Wing lights */}
      <pointLight position={[-9, 0, 0]} color="#ff0000" intensity={5} distance={10} />
      <pointLight position={[9, 0, 0]} color="#00ff00" intensity={5} distance={10} />
      <pointLight position={[0, 0, -6]} color="#ffffff" intensity={5} distance={15} />
    </group>
  )
}
