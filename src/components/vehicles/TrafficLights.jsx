import React, { useState, useEffect } from 'react'
import { BLOCK_SIZE, ROAD_WIDTH } from '../../utils/cityGenerator'

function TrafficLight({ position, rotation = 0 }) {
  const [state, setState] = useState('green') // 'red', 'yellow', 'green'
  
  useEffect(() => {
    const cycle = () => {
      setState('green')
      setTimeout(() => setState('yellow'), 4000)
      setTimeout(() => setState('red'), 5000)
      setTimeout(cycle, 8000)
    }
    const randomDelay = Math.random() * 3000
    const timeout = setTimeout(cycle, randomDelay)
    return () => clearTimeout(timeout)
  }, [])
  
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Pole */}
      <mesh position={[0, 2.5, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 5, 8]} />
        <meshStandardMaterial color="#4a5568" metalness={0.7} />
      </mesh>
      
      {/* Light housing */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[0.4, 1.2, 0.4]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Red light */}
      <mesh position={[0.21, 5.5, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial 
          color={state === 'red' ? '#ff0000' : '#4a0000'}
          emissive={state === 'red' ? '#ff0000' : '#000000'}
          emissiveIntensity={state === 'red' ? 2 : 0}
        />
      </mesh>
      
      {/* Yellow light */}
      <mesh position={[0.21, 5.2, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial 
          color={state === 'yellow' ? '#ffff00' : '#4a4a00'}
          emissive={state === 'yellow' ? '#ffff00' : '#000000'}
          emissiveIntensity={state === 'yellow' ? 2 : 0}
        />
      </mesh>
      
      {/* Green light */}
      <mesh position={[0.21, 4.9, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial 
          color={state === 'green' ? '#00ff00' : '#004a00'}
          emissive={state === 'green' ? '#00ff00' : '#000000'}
          emissiveIntensity={state === 'green' ? 2 : 0}
        />
      </mesh>
    </group>
  )
}

export function TrafficLights({ gridSize = 5 }) {
  const lights = []
  
  for (let x = -gridSize; x <= gridSize; x++) {
    for (let z = -gridSize; z <= gridSize; z++) {
      const blockX = x * (BLOCK_SIZE + ROAD_WIDTH)
      const blockZ = z * (BLOCK_SIZE + ROAD_WIDTH)
      const intersectionX = blockX - BLOCK_SIZE / 2 - ROAD_WIDTH / 2
      const intersectionZ = blockZ - BLOCK_SIZE / 2 - ROAD_WIDTH / 2
      
      // Four corners of intersection
      lights.push(
        { position: [intersectionX - 4, 0, intersectionZ - 4], rotation: Math.PI / 4 },
        { position: [intersectionX + 4, 0, intersectionZ - 4], rotation: -Math.PI / 4 },
        { position: [intersectionX - 4, 0, intersectionZ + 4], rotation: Math.PI * 3 / 4 },
        { position: [intersectionX + 4, 0, intersectionZ + 4], rotation: -Math.PI * 3 / 4 }
      )
    }
  }
  
  // Limit number of traffic lights for performance
  const limitedLights = lights.slice(0, 100)
  
  return (
    <group>
      {limitedLights.map((light, i) => (
        <TrafficLight key={i} {...light} />
      ))}
    </group>
  )
}
