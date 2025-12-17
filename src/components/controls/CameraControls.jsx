import React, { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, PointerLockControls } from '@react-three/drei'
import { useStore } from '../../store/useStore'
import * as THREE from 'three'

function FirstPersonControls() {
  const { camera } = useThree()
  const controlsRef = useRef()
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const keys = useRef({})
  
  useEffect(() => {
    camera.position.set(0, 5, 0)
    
    const handleKeyDown = (e) => { keys.current[e.code] = true }
    const handleKeyUp = (e) => { keys.current[e.code] = false }
    
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [camera])
  
  useFrame((state, delta) => {
    if (!controlsRef.current?.isLocked) return
    
    const speed = 50
    const damping = 10
    
    direction.current.z = Number(keys.current['KeyW']) - Number(keys.current['KeyS'])
    direction.current.x = Number(keys.current['KeyD']) - Number(keys.current['KeyA'])
    direction.current.normalize()
    
    velocity.current.x -= velocity.current.x * damping * delta
    velocity.current.z -= velocity.current.z * damping * delta
    
    if (keys.current['KeyW'] || keys.current['KeyS']) {
      velocity.current.z -= direction.current.z * speed * delta
    }
    if (keys.current['KeyA'] || keys.current['KeyD']) {
      velocity.current.x -= direction.current.x * speed * delta
    }
    
    controlsRef.current.moveRight(-velocity.current.x * delta)
    controlsRef.current.moveForward(-velocity.current.z * delta)
  })
  
  return <PointerLockControls ref={controlsRef} />
}

function DroneControls() {
  const { camera } = useThree()
  const controlsRef = useRef()
  const keys = useRef({})
  const altitude = useRef(100)
  
  useEffect(() => {
    camera.position.set(0, 100, 100)
    camera.lookAt(0, 0, 0)
    
    const handleKeyDown = (e) => { keys.current[e.code] = true }
    const handleKeyUp = (e) => { keys.current[e.code] = false }
    const handleWheel = (e) => {
      altitude.current = Math.max(20, Math.min(300, altitude.current + e.deltaY * 0.1))
    }
    
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('wheel', handleWheel)
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('wheel', handleWheel)
    }
  }, [camera])
  
  useFrame((state, delta) => {
    const speed = 80
    
    if (keys.current['KeyW']) camera.position.z -= speed * delta
    if (keys.current['KeyS']) camera.position.z += speed * delta
    if (keys.current['KeyA']) camera.position.x -= speed * delta
    if (keys.current['KeyD']) camera.position.x += speed * delta
    
    camera.position.y = altitude.current
    camera.lookAt(camera.position.x, 0, camera.position.z - 50)
  })
  
  return null
}

export function CameraControls() {
  const cameraMode = useStore((state) => state.cameraMode)
  const { camera } = useThree()
  
  useEffect(() => {
    if (cameraMode === 'orbit') {
      camera.position.set(150, 100, 150)
    }
  }, [cameraMode, camera])
  
  if (cameraMode === 'firstPerson') {
    return <FirstPersonControls />
  }
  
  if (cameraMode === 'drone') {
    return <DroneControls />
  }
  
  return (
    <OrbitControls
      enableDamping
      dampingFactor={0.05}
      minDistance={20}
      maxDistance={500}
      maxPolarAngle={Math.PI / 2 - 0.1}
      target={[0, 0, 0]}
    />
  )
}
