import React, { useMemo } from 'react'
import { Buildings } from './Buildings'
import { Roads } from './Roads'
import { StreetLights } from './StreetLights'
import { Trees } from './Trees'
import { Parks } from './Parks'
import { VehicleSystem } from '../vehicles/VehicleSystem'
import { FlightSystem } from '../aircraft/FlightSystem'
import { Lighting } from '../environment/Lighting'
import { Sky } from '../environment/Sky'
import { Ground } from '../environment/Ground'
import { River } from '../environment/Water'
import { CameraControls } from '../controls/CameraControls'
import { generateCityLayout } from '../../utils/cityGenerator'
import { useStore } from '../../store/useStore'

export function CityScene() {
  const citySeed = useStore((state) => state.citySeed)
  
  const cityLayout = useMemo(() => {
    return generateCityLayout(4, citySeed)
  }, [citySeed])
  
  const { buildings, roads, intersections, parks } = cityLayout
  
  return (
    <>
      {/* Environment */}
      <Sky />
      <Lighting />
      <Ground size={800} />
      
      {/* Water features */}
      <River startX={-300} endX={300} z={150} width={20} />
      
      {/* City elements */}
      <Buildings buildings={buildings} />
      <Roads roads={roads} intersections={intersections} />
      <Parks parks={parks} />
      <Trees gridSize={4} density={0.4} />
      <StreetLights gridSize={4} />
      
      {/* Vehicles and aircraft */}
      <VehicleSystem roads={roads} numVehicles={25} />
      <FlightSystem cityRadius={180} />
      
      {/* Camera controls */}
      <CameraControls />
    </>
  )
}
