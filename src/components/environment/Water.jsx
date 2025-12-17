import React, { useRef, useMemo } from 'react'
import { useFrame, extend } from '@react-three/fiber'
import * as THREE from 'three'

// Simple animated water shader
class WaterMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      uniforms: {
        time: { value: 0 },
        color: { value: new THREE.Color('#2b6cb0') },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        uniform float time;
        
        void main() {
          vUv = uv;
          vPosition = position;
          
          vec3 pos = position;
          pos.z += sin(pos.x * 0.1 + time) * 0.5;
          pos.z += sin(pos.y * 0.1 + time * 0.8) * 0.3;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float time;
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          float wave = sin(vPosition.x * 0.2 + time * 2.0) * 0.5 + 0.5;
          wave += sin(vPosition.y * 0.15 + time * 1.5) * 0.5 + 0.5;
          wave *= 0.5;
          
          vec3 finalColor = mix(color, color * 1.3, wave);
          gl_FragColor = vec4(finalColor, 0.8);
        }
      `,
      transparent: true,
    })
  }
}

extend({ WaterMaterial })

export function Water({ position = [0, -1, 0], size = [100, 100] }) {
  const materialRef = useRef()
  
  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime
    }
  })
  
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={size} />
      <waterMaterial ref={materialRef} />
    </mesh>
  )
}

export function River({ startX, endX, z, width = 15 }) {
  return (
    <Water 
      position={[(startX + endX) / 2, 0.1, z]} 
      size={[Math.abs(endX - startX), width]} 
    />
  )
}
