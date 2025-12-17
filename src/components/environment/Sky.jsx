import React, { useMemo } from 'react'
import { Sky as DreiSky, Stars, Cloud } from '@react-three/drei'
import { useStore } from '../../store/useStore'

export function Sky() {
  const timeOfDay = useStore((state) => state.timeOfDay)
  const weather = useStore((state) => state.weather)
  
  const skyConfig = useMemo(() => {
    switch (timeOfDay) {
      case 'golden':
        return {
          sunPosition: [100, 20, 50],
          turbidity: 8,
          rayleigh: 3,
          mieCoefficient: 0.005,
          mieDirectionalG: 0.8,
        }
      case 'night':
        return {
          sunPosition: [0, -50, 0],
          turbidity: 10,
          rayleigh: 0,
          mieCoefficient: 0.001,
          mieDirectionalG: 0.9,
        }
      default:
        return {
          sunPosition: [100, 100, 100],
          turbidity: 3,
          rayleigh: 0.5,
          mieCoefficient: 0.005,
          mieDirectionalG: 0.8,
        }
    }
  }, [timeOfDay])
  
  return (
    <>
      <DreiSky {...skyConfig} />
      
      {timeOfDay === 'night' && (
        <Stars 
          radius={300} 
          depth={60} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1}
        />
      )}
      
      {weather !== 'sunny' && timeOfDay !== 'night' && (
        <>
          <Cloud 
            position={[0, 80, 0]} 
            opacity={weather === 'fog' ? 0.8 : 0.5}
            speed={0.2}
            width={200}
            depth={50}
            segments={40}
          />
          <Cloud 
            position={[100, 70, -50]} 
            opacity={weather === 'fog' ? 0.8 : 0.5}
            speed={0.3}
            width={150}
            depth={30}
          />
          <Cloud 
            position={[-100, 90, 50]} 
            opacity={weather === 'fog' ? 0.8 : 0.5}
            speed={0.25}
            width={180}
            depth={40}
          />
        </>
      )}
      
      {weather === 'fog' && (
        <fog attach="fog" args={['#a0aec0', 50, 300]} />
      )}
    </>
  )
}
