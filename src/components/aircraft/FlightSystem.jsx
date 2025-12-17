import React, { useMemo } from 'react'
import { Plane } from './Plane'
import { Helicopter } from './Helicopter'
import { generateFlightPaths } from '../../utils/cityGenerator'

export function FlightSystem({ cityRadius = 200 }) {
  const flightPaths = useMemo(() => {
    return generateFlightPaths(2, 2, cityRadius)
  }, [cityRadius])
  
  return (
    <group>
      {flightPaths.map((flight) => (
        flight.type === 'plane' ? (
          <Plane key={flight.id} flightData={flight} />
        ) : (
          <Helicopter key={flight.id} flightData={flight} />
        )
      ))}
    </group>
  )
}
