import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { CityScene } from './components/city/CityScene'
import { UIOverlay } from './components/ui/UIOverlay'
import { Loader } from '@react-three/drei'

function LoadingScreen() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#4a5568" />
    </mesh>
  )
}

export default function App() {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [150, 100, 150], fov: 60, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor('#87ceeb')
        }}
      >
        <Suspense fallback={<LoadingScreen />}>
          <CityScene />
        </Suspense>
      </Canvas>
      
      <UIOverlay />
      <Loader />
    </div>
  )
}
