import React from 'react'
import { BuildingInfo } from './BuildingInfo'
import { TimeWeatherControls } from './TimeWeatherControls'
import { CameraModeSelector } from './CameraModeSelector'
import { useStore } from '../../store/useStore'
import { motion } from 'framer-motion'
import { Building, Car } from 'lucide-react'

export function UIOverlay() {
  const hoveredVehicle = useStore((state) => state.hoveredVehicle)
  
  return (
    <>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl px-6 py-3 flex items-center gap-3"
      >
        <Building className="text-blue-600" size={24} />
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          3D City Visualization
        </h1>
      </motion.div>
      
      {/* Camera controls */}
      <CameraModeSelector />
      
      {/* Building info panel */}
      <BuildingInfo />
      
      {/* Time and weather controls */}
      <TimeWeatherControls />
      
      {/* Hovered vehicle info */}
      {hoveredVehicle && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-xl shadow-lg px-4 py-2 flex items-center gap-2"
        >
          <Car className="text-orange-500" size={16} />
          <span className="text-sm font-medium text-gray-700">
            {hoveredVehicle.type === 'bus' ? 'Bus' : 'Car'} #{hoveredVehicle.id}
          </span>
          <span className="text-xs text-gray-500">
            Speed: {(hoveredVehicle.speed * 100).toFixed(0)} km/h
          </span>
        </motion.div>
      )}
      
      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-20 right-4 text-right text-sm text-gray-500"
      >
        <p>Click buildings for info</p>
        <p>Hover vehicles to highlight</p>
      </motion.div>
    </>
  )
}
