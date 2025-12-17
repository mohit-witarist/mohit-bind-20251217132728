// Procedural city generation utilities
export const BLOCK_SIZE = 40
export const ROAD_WIDTH = 8
export const SIDEWALK_WIDTH = 2

export const BUILDING_TYPES = {
  SKYSCRAPER: { minHeight: 60, maxHeight: 120, color: '#4a5568', name: 'Skyscraper' },
  APARTMENT: { minHeight: 20, maxHeight: 40, color: '#718096', name: 'Apartment' },
  SHOP: { minHeight: 8, maxHeight: 15, color: '#a0aec0', name: 'Shop' },
  OFFICE: { minHeight: 30, maxHeight: 60, color: '#2d3748', name: 'Office Building' },
}

// Seeded random number generator
export function seededRandom(seed) {
  const x = Math.sin(seed++) * 10000
  return x - Math.floor(x)
}

export function generateCityLayout(gridSize = 5, seed = 42) {
  const buildings = []
  const roads = []
  const intersections = []
  const parks = []
  
  let buildingId = 0
  
  for (let x = -gridSize; x <= gridSize; x++) {
    for (let z = -gridSize; z <= gridSize; z++) {
      const blockX = x * (BLOCK_SIZE + ROAD_WIDTH)
      const blockZ = z * (BLOCK_SIZE + ROAD_WIDTH)
      
      // Create intersection
      intersections.push({
        x: blockX - BLOCK_SIZE / 2 - ROAD_WIDTH / 2,
        z: blockZ - BLOCK_SIZE / 2 - ROAD_WIDTH / 2,
      })
      
      // Randomly decide if this block is a park (10% chance)
      const randomVal = seededRandom(seed + x * 100 + z)
      if (randomVal < 0.1) {
        parks.push({ x: blockX, z: blockZ, size: BLOCK_SIZE - 4 })
        continue
      }
      
      // Generate buildings in the block
      const numBuildings = Math.floor(seededRandom(seed + x * 50 + z) * 4) + 2
      
      for (let i = 0; i < numBuildings; i++) {
        const localSeed = seed + x * 1000 + z * 100 + i
        
        // Determine building type based on distance from center
        const distFromCenter = Math.sqrt(x * x + z * z)
        let type
        if (distFromCenter < 2) {
          type = seededRandom(localSeed) > 0.3 ? BUILDING_TYPES.SKYSCRAPER : BUILDING_TYPES.OFFICE
        } else if (distFromCenter < 4) {
          type = seededRandom(localSeed) > 0.5 ? BUILDING_TYPES.OFFICE : BUILDING_TYPES.APARTMENT
        } else {
          type = seededRandom(localSeed) > 0.6 ? BUILDING_TYPES.APARTMENT : BUILDING_TYPES.SHOP
        }
        
        const height = type.minHeight + seededRandom(localSeed + 1) * (type.maxHeight - type.minHeight)
        const width = 6 + seededRandom(localSeed + 2) * 10
        const depth = 6 + seededRandom(localSeed + 3) * 10
        
        // Position within block
        const offsetX = (seededRandom(localSeed + 4) - 0.5) * (BLOCK_SIZE - width - 4)
        const offsetZ = (seededRandom(localSeed + 5) - 0.5) * (BLOCK_SIZE - depth - 4)
        
        buildings.push({
          id: buildingId++,
          x: blockX + offsetX,
          z: blockZ + offsetZ,
          width,
          depth,
          height,
          type: type.name,
          color: type.color,
          floors: Math.floor(height / 3.5),
        })
      }
    }
  }
  
  // Generate roads
  for (let i = -gridSize; i <= gridSize; i++) {
    const pos = i * (BLOCK_SIZE + ROAD_WIDTH)
    // Horizontal roads
    roads.push({
      x: 0,
      z: pos - BLOCK_SIZE / 2 - ROAD_WIDTH / 2,
      length: (gridSize * 2 + 1) * (BLOCK_SIZE + ROAD_WIDTH),
      direction: 'horizontal',
    })
    // Vertical roads
    roads.push({
      x: pos - BLOCK_SIZE / 2 - ROAD_WIDTH / 2,
      z: 0,
      length: (gridSize * 2 + 1) * (BLOCK_SIZE + ROAD_WIDTH),
      direction: 'vertical',
    })
  }
  
  return { buildings, roads, intersections, parks }
}

export function generateVehiclePaths(roads, numCars = 20, seed = 42) {
  const paths = []
  
  for (let i = 0; i < numCars; i++) {
    const road = roads[Math.floor(seededRandom(seed + i) * roads.length)]
    const startOffset = (seededRandom(seed + i + 100) - 0.5) * road.length * 0.8
    
    paths.push({
      id: i,
      road,
      offset: startOffset,
      speed: 0.1 + seededRandom(seed + i + 200) * 0.15,
      type: seededRandom(seed + i + 300) > 0.7 ? 'bus' : 'car',
    })
  }
  
  return paths
}

export function generateFlightPaths(numPlanes = 3, numHelicopters = 2, cityRadius = 200) {
  const flights = []
  
  // Planes - large circular paths
  for (let i = 0; i < numPlanes; i++) {
    flights.push({
      id: `plane-${i}`,
      type: 'plane',
      radius: cityRadius + 50 + i * 30,
      height: 80 + i * 20,
      speed: 0.003 + i * 0.001,
      phase: (i / numPlanes) * Math.PI * 2,
    })
  }
  
  // Helicopters - smaller paths, hover behavior
  for (let i = 0; i < numHelicopters; i++) {
    flights.push({
      id: `heli-${i}`,
      type: 'helicopter',
      radius: 50 + i * 40,
      height: 40 + i * 15,
      speed: 0.005,
      phase: (i / numHelicopters) * Math.PI * 2,
    })
  }
  
  return flights
}
