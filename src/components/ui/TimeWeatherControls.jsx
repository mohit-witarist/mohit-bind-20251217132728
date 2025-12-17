import React from 'react'
import { motion } from 'framer-motion'
import { Sun, Sunset, Moon, CloudSun, CloudRain, CloudFog } from 'lucide-react'
import { useStore } from '../../store/useStore'

export function TimeWeatherControls() {
  const timeOfDay = useStore((state) => state.timeOfDay)
  const setTimeOfDay = useStore((state) => state.setTimeOfDay)
  const weather = useStore((state) => state.weather)
  const setWeather = useStore((state) => state.setWeather)
  
  const timeOptions = [
    { id: 'day', label: 'Day', icon: Sun },
    { id: 'golden', label: 'Golden Hour', icon: Sunset },
    { id: 'night', label: 'Night', icon: Moon },
  ]
  
  const weatherOptions = [
    { id: 'sunny', label: 'Sunny', icon: CloudSun },
    { id: 'rain', label: 'Rain', icon: CloudRain },
    { id: 'fog', label: 'Fog', icon: CloudFog },
  ]
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-4"
    >
      <div className="flex gap-6">
        {/* Time of Day */}
        <div>
          <p className="text-xs text-gray-500 mb-2 font-medium">Time of Day</p>
          <div className="flex gap-2">
            {timeOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setTimeOfDay(option.id)}
                className={`p-3 rounded-xl transition-all ${
                  timeOfDay === option.id
                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title={option.label}
              >
                <option.icon size={20} />
              </button>
            ))}
          </div>
        </div>
        
        {/* Weather */}
        <div>
          <p className="text-xs text-gray-500 mb-2 font-medium">Weather</p>
          <div className="flex gap-2">
            {weatherOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setWeather(option.id)}
                className={`p-3 rounded-xl transition-all ${
                  weather === option.id
                    ? 'bg-green-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title={option.label}
              >
                <option.icon size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
