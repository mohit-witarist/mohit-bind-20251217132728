import React, { useMemo } from 'react'
import * as THREE from 'three'
import { ROAD_WIDTH, SIDEWALK_WIDTH } from '../../utils/cityGenerator'

function Road({ data }) {
  const isHorizontal = data.direction === 'horizontal'
  
  return (
    <group position={[data.x, 0.01, data.z]}>
      {/* Main road surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={isHorizontal ? [data.length, ROAD_WIDTH] : [ROAD_WIDTH, data.length]} />
        <meshStandardMaterial color="#2d2d2d" roughness={0.9} />
      </mesh>
      
      {/* Road markings */}
      <RoadMarkings length={data.length} direction={data.direction} />
      
      {/* Sidewalks */}
      <Sidewalk 
        length={data.length} 
        direction={data.direction} 
        side={1} 
      />
      <Sidewalk 
        length={data.length} 
        direction={data.direction} 
        side={-1} 
      />
    </group>
  )
}

function RoadMarkings({ length, direction }) {
  const isHorizontal = direction === 'horizontal'
  const markingCount = Math.floor(length / 8)
  
  return (
    <group position={[0, 0.02, 0]}>
      {/* Center line - dashed */}
      {Array.from({ length: markingCount }).map((_, i) => (
        <mesh 
          key={i} 
          position={isHorizontal ? 
            [(i - markingCount / 2) * 8 + 2, 0, 0] : 
            [0, 0, (i - markingCount / 2) * 8 + 2]
          }
          rotation={[-Math.PI / 2, 0, isHorizontal ? 0 : Math.PI / 2]}
        >
          <planeGeometry args={[4, 0.2]} />
          <meshStandardMaterial color="#f7fafc" />
        </mesh>
      ))}
      
      {/* Edge lines - solid */}
      <mesh 
        position={isHorizontal ? [0, 0, ROAD_WIDTH / 2 - 0.5] : [ROAD_WIDTH / 2 - 0.5, 0, 0]}
        rotation={[-Math.PI / 2, 0, isHorizontal ? 0 : Math.PI / 2]}
      >
        <planeGeometry args={[length, 0.15]} />
        <meshStandardMaterial color="#f7fafc" />
      </mesh>
      <mesh 
        position={isHorizontal ? [0, 0, -ROAD_WIDTH / 2 + 0.5] : [-ROAD_WIDTH / 2 + 0.5, 0, 0]}
        rotation={[-Math.PI / 2, 0, isHorizontal ? 0 : Math.PI / 2]}
      >
        <planeGeometry args={[length, 0.15]} />
        <meshStandardMaterial color="#f7fafc" />
      </mesh>
    </group>
  )
}

function Sidewalk({ length, direction, side }) {
  const isHorizontal = direction === 'horizontal'
  const offset = (ROAD_WIDTH / 2 + SIDEWALK_WIDTH / 2) * side
  
  return (
    <mesh 
      position={isHorizontal ? [0, 0.05, offset] : [offset, 0.05, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={isHorizontal ? [length, SIDEWALK_WIDTH] : [SIDEWALK_WIDTH, length]} />
      <meshStandardMaterial color="#a0aec0" roughness={0.8} />
    </mesh>
  )
}

function Intersection({ x, z }) {
  return (
    <group position={[x, 0.01, z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[ROAD_WIDTH, ROAD_WIDTH]} />
        <meshStandardMaterial color="#2d2d2d" roughness={0.9} />
      </mesh>
      
      {/* Crosswalk markings */}
      {[-1, 1].map((dx) => (
        [-1, 1].map((dz) => (
          <group key={`${dx}-${dz}`} position={[dx * ROAD_WIDTH / 2, 0.02, dz * ROAD_WIDTH / 2]}>
            {Array.from({ length: 5 }).map((_, i) => (
              <mesh 
                key={i}
                position={[0, 0, (i - 2) * 0.6 * dz]}
                rotation={[-Math.PI / 2, 0, 0]}
              >
                <planeGeometry args={[0.5, 2]} />
                <meshStandardMaterial color="#f7fafc" />
              </mesh>
            ))}
          </group>
        ))
      ))}
    </group>
  )
}

export function Roads({ roads, intersections }) {
  return (
    <group>
      {roads.map((road, i) => (
        <Road key={i} data={road} />
      ))}
      {intersections.map((intersection, i) => (
        <Intersection key={i} {...intersection} />
      ))}
    </group>
  )
}
