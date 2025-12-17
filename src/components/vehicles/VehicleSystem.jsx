import React, { useMemo } from 'react'
import { Car } from './Car'
import { Bus } from './Bus'
import { TrafficLights } from './TrafficLights'
import { generateVehiclePaths } from '../../utils/cityGenerator'

export function VehicleSystem({ roads, numVehicles = 30 }) {
  const vehiclePaths = useMemo(() => {
    return generateVehiclePaths(roads, numVehicles, 42)
  }, [roads, numVehicles])
  
  return (
    <group>
      {vehiclePaths.map((path) => (
        path.type === 'bus' ? (
          <Bus key={path.id} pathData={path} />
        ) : (
          <Car key={path.id} pathData={path} />
        )
      ))}
      <TrafficLights gridSize={3} />
    </group>
  )
}
