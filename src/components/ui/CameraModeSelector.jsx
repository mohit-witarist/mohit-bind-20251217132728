import React from 'react'
import { motion } from 'framer-motion'
import { Eye, User, Plane } from 'lucide-react'
import { useStore } from '../../store/useStore'

export function CameraModeSelector() {
  const cameraMode = useStore((state) => state.cameraMode)
  const setCameraMode = useStore((state) => state.setCameraMode)
  
  const modes = [
    { id: 'orbit', label: 'Orbit', icon: Eye, desc: 'Click and drag to rotate' },
    { id: 'firstPerson', label: 'First Person', icon: User, desc: 'Click to lock, WASD to move' },
    { id: 'drone', label: 'Drone', icon: Plane, desc: 'WASD + scroll wheel' },
  ]
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed top-20 left-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-4"
    >
      <p className="text-xs text-gray-500 mb-3 font-medium">Camera Mode</p>
      <div className="space-y-2">
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => setCameraMode(mode.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${
              cameraMode === mode.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <mode.icon size={18} />
            <div>
              <p className="font-medium text-sm">{mode.label}</p>
              <p className={`text-xs ${cameraMode === mode.id ? 'text-blue-200' : 'text-gray-500'}`}>
                {mode.desc}
              </p>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
