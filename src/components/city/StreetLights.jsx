import React, { useMemo } from 'react'
import { useStore } from '../../store/useStore'
import { BLOCK_SIZE, ROAD_WIDTH } from '../../utils/cityGenerator'

function StreetLight({ position }) {
  const timeOfDay = useStore((state) => state.timeOfDay)
  const isOn = timeOfDay === 'night' || timeOfDay === 'golden'
  
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 3, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 6, 8]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Arm */}
      <mesh position={[0.8, 5.8, 0]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.05, 0.05, 1.8, 8]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Light fixture */}
      <mesh position={[1.5, 5.5, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color={isOn ? '#ffd700' : '#718096'}
          emissive={isOn ? '#ffa500' : '#000000'}
          emissiveIntensity={isOn ? 2 : 0}
        />
      </mesh>
      
      {/* Point light */}
      {isOn && (
        <pointLight
          position={[1.5, 5.5, 0]}
          color="#ffa500"
          intensity={15}
          distance={20}
          decay={2}
          castShadow
        />
      )}
    </group>
  )
}

export function StreetLights({ gridSize = 5 }) {
  const lights = useMemo(() => {
    const positions = []
    
    for (let x = -gridSize; x <= gridSize; x++) {
      for (let z = -gridSize; z <= gridSize; z++) {
        const blockX = x * (BLOCK_SIZE + ROAD_WIDTH)
        const blockZ = z * (BLOCK_SIZE + ROAD_WIDTH)
        
        // Place lights at corners of blocks
        positions.push([blockX - BLOCK_SIZE / 2 - 1, 0, blockZ - BLOCK_SIZE / 2 - ROAD_WIDTH - 1])
        positions.push([blockX + BLOCK_SIZE / 2 + 1, 0, blockZ - BLOCK_SIZE / 2 - ROAD_WIDTH - 1])
      }
    }
    
    return positions
  }, [gridSize])
  
  return (
    <group>
      {lights.map((pos, i) => (
        <StreetLight key={i} position={pos} />
      ))}
    </group>
  )
}
