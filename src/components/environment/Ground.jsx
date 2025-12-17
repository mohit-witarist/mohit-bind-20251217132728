import React from 'react'

export function Ground({ size = 600 }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[size, size]} />
      <meshStandardMaterial color="#3d5a3d" roughness={0.9} />
    </mesh>
  )
}
