import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export function Helicopter({ flightData }) {
  const groupRef = useRef()
  const mainRotorRef = useRef()
  const tailRotorRef = useRef()
  
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    const { radius, height, speed, phase } = flightData
    const time = state.clock.elapsedTime
    const angle = time * speed + phase
    
    // Hover movement with slight wobble
    groupRef.current.position.x = Math.cos(angle) * radius
    groupRef.current.position.z = Math.sin(angle) * radius
    groupRef.current.position.y = height + Math.sin(time * 2) * 0.5
    
    // Face direction of travel with slight tilt
    groupRef.current.rotation.y = -angle + Math.PI / 2
    groupRef.current.rotation.x = Math.sin(time * 3) * 0.05
    groupRef.current.rotation.z = Math.cos(time * 2.5) * 0.05
    
    // Rotate rotors
    if (mainRotorRef.current) {
      mainRotorRef.current.rotation.y += delta * 25
    }
    if (tailRotorRef.current) {
      tailRotorRef.current.rotation.x += delta * 30
    }
  })
  
  return (
    <group ref={groupRef}>
      {/* Main body */}
      <mesh castShadow>
        <capsuleGeometry args={[1, 3, 8, 16]} />
        <meshStandardMaterial color="#2d3748" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Cockpit glass */}
      <mesh position={[0, 0.3, 1.8]}>
        <sphereGeometry args={[1, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial 
          color="#1a202c" 
          metalness={0.9} 
          roughness={0.1} 
          transparent 
          opacity={0.8} 
        />
      </mesh>
      
      {/* Tail boom */}
      <mesh position={[0, 0.5, -3]} castShadow>
        <boxGeometry args={[0.5, 0.8, 4]} />
        <meshStandardMaterial color="#2d3748" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Tail fin */}
      <mesh position={[0, 1.2, -4.5]} castShadow>
        <boxGeometry args={[0.1, 1.5, 1]} />
        <meshStandardMaterial color="#e53e3e" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Main rotor hub */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.5, 16]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} />
      </mesh>
      
      {/* Main rotor blades */}
      <group ref={mainRotorRef} position={[0, 1.8, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
            <boxGeometry args={[8, 0.05, 0.4]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        ))}
      </group>
      
      {/* Tail rotor */}
      <group ref={tailRotorRef} position={[0.4, 1, -4.5]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[(i * Math.PI * 2) / 3, 0, 0]}>
            <boxGeometry args={[0.05, 1.2, 0.15]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        ))}
      </group>
      
      {/* Landing skids */}
      {[-0.8, 0.8].map((x, i) => (
        <group key={i} position={[x, -1.2, 0]}>
          <mesh>
            <boxGeometry args={[0.1, 0.1, 3]} />
            <meshStandardMaterial color="#4a5568" metalness={0.7} />
          </mesh>
          {/* Skid supports */}
          <mesh position={[0, 0.4, 0.8]}>
            <boxGeometry args={[0.08, 0.8, 0.08]} />
            <meshStandardMaterial color="#4a5568" metalness={0.7} />
          </mesh>
          <mesh position={[0, 0.4, -0.8]}>
            <boxGeometry args={[0.08, 0.8, 0.08]} />
            <meshStandardMaterial color="#4a5568" metalness={0.7} />
          </mesh>
        </group>
      ))}
      
      {/* Navigation lights */}
      <pointLight position={[-1.5, 0, 0]} color="#ff0000" intensity={3} distance={8} />
      <pointLight position={[1.5, 0, 0]} color="#00ff00" intensity={3} distance={8} />
      <pointLight position={[0, -0.5, 2]} color="#ffffff" intensity={5} distance={15} />
    </group>
  )
}
