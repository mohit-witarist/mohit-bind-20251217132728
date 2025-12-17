import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Building2, Layers, Maximize2 } from 'lucide-react'
import { useStore } from '../../store/useStore'

export function BuildingInfo() {
  const selectedBuilding = useStore((state) => state.selectedBuilding)
  const setSelectedBuilding = useStore((state) => state.setSelectedBuilding)
  
  return (
    <AnimatePresence>
      {selectedBuilding && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed top-20 right-4 w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold">{selectedBuilding.type}</h3>
                <p className="text-blue-200 text-sm">Building #{selectedBuilding.id}</p>
              </div>
              <button
                onClick={() => setSelectedBuilding(null)}
                className="p-1 hover:bg-white/20 rounded-full transition"
              >
                <X size={20} />
              </button>
            </div>
          </div>
          
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Building2 className="text-blue-600" size={20} />
              </div>
              <div>
                <p className="text-gray-500 text-xs">Height</p>
                <p className="font-semibold text-gray-800">{selectedBuilding.height.toFixed(1)}m</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Layers className="text-green-600" size={20} />
              </div>
              <div>
                <p className="text-gray-500 text-xs">Floors</p>
                <p className="font-semibold text-gray-800">{selectedBuilding.floors}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Maximize2 className="text-purple-600" size={20} />
              </div>
              <div>
                <p className="text-gray-500 text-xs">Dimensions</p>
                <p className="font-semibold text-gray-800">
                  {selectedBuilding.width.toFixed(1)}m × {selectedBuilding.depth.toFixed(1)}m
                </p>
              </div>
            </div>
            
            <div className="pt-2 border-t">
              <p className="text-gray-500 text-xs">Location</p>
              <p className="font-mono text-sm text-gray-700">
                X: {selectedBuilding.x.toFixed(1)}, Z: {selectedBuilding.z.toFixed(1)}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
