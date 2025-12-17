import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useStore } from '../../store/useStore'
import * as THREE from 'three'

export function Lighting() {
  const timeOfDay = useStore((state) => state.timeOfDay)
  const directionalLightRef = useRef()
  
  const lightConfig = useMemo(() => {
    switch (timeOfDay) {
      case 'golden':
        return {
          sunColor: '#ff8c00',
          sunIntensity: 1.5,
          ambientColor: '#ffa500',
          ambientIntensity: 0.4,
          sunPosition: [100, 30, 50],
        }
      case 'night':
        return {
          sunColor: '#4a5568',
          sunIntensity: 0.1,
          ambientColor: '#1a202c',
          ambientIntensity: 0.2,
          sunPosition: [0, -50, 0],
        }
      default: // day
        return {
          sunColor: '#ffffff',
          sunIntensity: 1.2,
          ambientColor: '#87ceeb',
          ambientIntensity: 0.5,
          sunPosition: [100, 150, 100],
        }
    }
  }, [timeOfDay])
  
  return (
    <>
      <ambientLight 
        color={lightConfig.ambientColor} 
        intensity={lightConfig.ambientIntensity} 
      />
      <directionalLight
        ref={directionalLightRef}
        color={lightConfig.sunColor}
        intensity={lightConfig.sunIntensity}
        position={lightConfig.sunPosition}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={500}
        shadow-camera-left={-200}
        shadow-camera-right={200}
        shadow-camera-top={200}
        shadow-camera-bottom={-200}
      />
      {timeOfDay === 'night' && (
        <hemisphereLight
          color="#1a1a2e"
          groundColor="#0a0a0a"
          intensity={0.3}
        />
      )}
    </>
  )
}
