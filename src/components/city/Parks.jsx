import React from 'react'
import { Trees } from './Trees'

function ParkBench({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Seat */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.5, 0.1, 0.5]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      {/* Back */}
      <mesh position={[0, 0.8, -0.2]} castShadow>
        <boxGeometry args={[1.5, 0.5, 0.1]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      {/* Legs */}
      {[-0.6, 0.6].map((x, i) => (
        <mesh key={i} position={[x, 0.25, 0]} castShadow>
          <boxGeometry args={[0.1, 0.5, 0.4]} />
          <meshStandardMaterial color="#4a4a4a" metalness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

function Fountain({ position }) {
  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[3, 3.5, 0.6, 32]} />
        <meshStandardMaterial color="#718096" roughness={0.5} />
      </mesh>
      {/* Water */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[2.8, 2.8, 0.3, 32]} />
        <meshStandardMaterial 
          color="#4299e1" 
          transparent 
          opacity={0.7}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>
      {/* Center pillar */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.4, 2.4, 16]} />
        <meshStandardMaterial color="#a0aec0" roughness={0.4} />
      </mesh>
      {/* Top */}
      <mesh position={[0, 2.8, 0]} castShadow>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#a0aec0" roughness={0.4} />
      </mesh>
    </group>
  )
}

export function Park({ x, z, size }) {
  return (
    <group position={[x, 0, z]}>
      {/* Grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial color="#4caf50" roughness={0.9} />
      </mesh>
      
      {/* Path */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2, size * 0.8]} />
        <meshStandardMaterial color="#bcaaa4" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} receiveShadow>
        <planeGeometry args={[2, size * 0.8]} />
        <meshStandardMaterial color="#bcaaa4" roughness={0.8} />
      </mesh>
      
      {/* Fountain in center */}
      <Fountain position={[0, 0, 0]} />
      
      {/* Benches */}
      <ParkBench position={[size / 3, 0, size / 3]} rotation={Math.PI / 4} />
      <ParkBench position={[-size / 3, 0, -size / 3]} rotation={-Math.PI * 3 / 4} />
      <ParkBench position={[size / 3, 0, -size / 3]} rotation={-Math.PI / 4} />
      <ParkBench position={[-size / 3, 0, size / 3]} rotation={Math.PI * 3 / 4} />
      
      {/* Trees around edges */}
      {[
        [size / 2 - 2, 0, size / 2 - 2],
        [-size / 2 + 2, 0, size / 2 - 2],
        [size / 2 - 2, 0, -size / 2 + 2],
        [-size / 2 + 2, 0, -size / 2 + 2],
        [0, 0, size / 2 - 2],
        [0, 0, -size / 2 + 2],
        [size / 2 - 2, 0, 0],
        [-size / 2 + 2, 0, 0],
      ].map((pos, i) => (
        <group key={i} position={pos}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.25, 3, 8]} />
            <meshStandardMaterial color="#5d4037" roughness={0.9} />
          </mesh>
          <mesh position={[0, 3.5, 0]} castShadow>
            <sphereGeometry args={[1.5, 16, 16]} />
            <meshStandardMaterial color="#2e7d32" roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function Parks({ parks }) {
  return (
    <group>
      {parks.map((park, i) => (
        <Park key={i} {...park} />
      ))}
    </group>
  )
}
