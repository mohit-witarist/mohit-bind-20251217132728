import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { seededRandom, BLOCK_SIZE, ROAD_WIDTH } from '../../utils/cityGenerator'

function Tree({ position, scale = 1, seed }) {
  const trunkHeight = 2 + seededRandom(seed) * 1.5
  const foliageRadius = 1.5 + seededRandom(seed + 1) * 1
  
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, trunkHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, trunkHeight, 8]} />
        <meshStandardMaterial color="#5d4037" roughness={0.9} />
      </mesh>
      
      {/* Foliage layers */}
      <mesh position={[0, trunkHeight + foliageRadius * 0.5, 0]} castShadow>
        <coneGeometry args={[foliageRadius, foliageRadius * 2, 8]} />
        <meshStandardMaterial color="#2e7d32" roughness={0.8} />
      </mesh>
      <mesh position={[0, trunkHeight + foliageRadius * 1.2, 0]} castShadow>
        <coneGeometry args={[foliageRadius * 0.7, foliageRadius * 1.5, 8]} />
        <meshStandardMaterial color="#388e3c" roughness={0.8} />
      </mesh>
    </group>
  )
}

export function Trees({ gridSize = 5, density = 0.3 }) {
  const trees = useMemo(() => {
    const positions = []
    let seed = 12345
    
    for (let x = -gridSize; x <= gridSize; x++) {
      for (let z = -gridSize; z <= gridSize; z++) {
        const blockX = x * (BLOCK_SIZE + ROAD_WIDTH)
        const blockZ = z * (BLOCK_SIZE + ROAD_WIDTH)
        
        // Trees along sidewalks
        const numTrees = Math.floor(seededRandom(seed++) * 4) + 2
        
        for (let i = 0; i < numTrees; i++) {
          if (seededRandom(seed++) > density) continue
          
          const side = seededRandom(seed++) > 0.5 ? 1 : -1
          const alongRoad = seededRandom(seed++) > 0.5
          
          if (alongRoad) {
            positions.push({
              pos: [
                blockX + (seededRandom(seed++) - 0.5) * BLOCK_SIZE * 0.8,
                0,
                blockZ + side * (BLOCK_SIZE / 2 + ROAD_WIDTH + 1)
              ],
              scale: 0.8 + seededRandom(seed++) * 0.4,
              seed: seed
            })
          } else {
            positions.push({
              pos: [
                blockX + side * (BLOCK_SIZE / 2 + ROAD_WIDTH + 1),
                0,
                blockZ + (seededRandom(seed++) - 0.5) * BLOCK_SIZE * 0.8
              ],
              scale: 0.8 + seededRandom(seed++) * 0.4,
              seed: seed
            })
          }
        }
      }
    }
    
    return positions
  }, [gridSize, density])
  
  return (
    <group>
      {trees.map((tree, i) => (
        <Tree key={i} position={tree.pos} scale={tree.scale} seed={tree.seed} />
      ))}
    </group>
  )
}
