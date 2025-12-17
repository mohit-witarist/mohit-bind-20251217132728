import { create } from 'zustand'

export const useStore = create((set, get) => ({
  // Time of day: 'day', 'golden', 'night'
  timeOfDay: 'day',
  setTimeOfDay: (time) => set({ timeOfDay: time }),
  
  // Weather: 'sunny', 'rain', 'fog'
  weather: 'sunny',
  setWeather: (weather) => set({ weather }),
  
  // Camera mode: 'orbit', 'firstPerson', 'drone'
  cameraMode: 'orbit',
  setCameraMode: (mode) => set({ cameraMode: mode }),
  
  // Selected building info
  selectedBuilding: null,
  setSelectedBuilding: (building) => set({ selectedBuilding: building }),
  
  // Hovered vehicle
  hoveredVehicle: null,
  setHoveredVehicle: (vehicle) => set({ hoveredVehicle: vehicle }),
  
  // City generation seed
  citySeed: 42,
  
  // Performance settings
  quality: 'high',
  setQuality: (quality) => set({ quality }),
}))
