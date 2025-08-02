'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, useGLTF, Text, PerspectiveCamera } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

interface ModelViewerProps {
  characterModel?: string
  headModel?: string | null
  pose?: string
  material?: string
  color?: string
  className?: string
}

// Loading placeholder component
function LoadingPlaceholder() {
  return (
    <mesh>
      <boxGeometry args={[1, 2, 0.5]} />
      <meshStandardMaterial color="#8b5cf6" />
      <Text
        position={[0, 0, 0.26]}
        fontSize={0.1}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        Loading...
      </Text>
    </mesh>
  )
}

// Realistic Character Model Component
function CharacterModel({ 
  characterModel = 'superhero', 
  headModel, 
  pose = 'heroic',
  material = 'pla',
  color = '#1e40af'
}: {
  characterModel?: string
  headModel?: string | null
  pose?: string
  material?: string
  color?: string
}) {
  const groupRef = useRef<THREE.Group>(null)

  // For now, we'll create a more realistic placeholder
  // In production, you'd load actual GLTF files like:
  // const { scene } = useGLTF(`/models/characters/${characterModel}-${pose}.glb`)

  const getMaterialProperties = (material: string) => {
    switch (material) {
      case 'resin':
        return {
          metalness: 0.1,
          roughness: 0.2,
          clearcoat: 0.8,
          clearcoatRoughness: 0.1
        }
      case 'premium':
        return {
          metalness: 0.3,
          roughness: 0.1,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05
        }
      default: // PLA
        return {
          metalness: 0.0,
          roughness: 0.8,
          clearcoat: 0.0
        }
    }
  }

  const materialProps = getMaterialProperties(material)
  const baseColor = new THREE.Color(color)

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Torso - More anatomically correct */}
      <mesh position={[0, 0.5, 0]}>
        <capsuleGeometry args={[0.4, 0.8, 8, 16]} />
        <meshPhysicalMaterial 
          color={baseColor}
          {...materialProps}
        />
      </mesh>

      {/* Head - More realistic proportions */}
      <group position={[0, 1.2, 0]}>
        {headModel ? (
          // In production, load the actual AI-generated head:
          // <primitive object={useGLTF(headModel).scene} scale={0.3} />
                     <mesh>
             <sphereGeometry args={[0.22, 32, 32]} />
             <meshPhysicalMaterial 
               color="#ffdbac"
               roughness={0.6}
               metalness={0.0}
             />
           </mesh>
        ) : (
          <mesh>
            <sphereGeometry args={[0.22, 32, 32]} />
            <meshPhysicalMaterial 
              color="#ffdbac"
              roughness={0.6}
              metalness={0.0}
            />
          </mesh>
        )}
      </group>

      {/* Arms - Articulated */}
      <group>
        {/* Left Arm */}
        <group position={[-0.5, 0.3, 0]} rotation={[0, 0, pose === 'flying' ? -0.5 : pose === 'power' ? -0.8 : -0.2]}>
          <mesh position={[0, -0.3, 0]}>
            <capsuleGeometry args={[0.12, 0.6, 8, 16]} />
            <meshPhysicalMaterial color={baseColor} {...materialProps} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.7, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshPhysicalMaterial color="#ffdbac" roughness={0.6} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.5, 0.3, 0]} rotation={[0, 0, pose === 'flying' ? 0.5 : pose === 'power' ? 0.8 : 0.2]}>
          <mesh position={[0, -0.3, 0]}>
            <capsuleGeometry args={[0.12, 0.6, 8, 16]} />
            <meshPhysicalMaterial color={baseColor} {...materialProps} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.7, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshPhysicalMaterial color="#ffdbac" roughness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Legs */}
      <group>
        {/* Left Leg */}
        <group position={[-0.2, -0.5, 0]}>
          <mesh position={[0, -0.5, 0]}>
            <capsuleGeometry args={[0.15, 1.0, 8, 16]} />
            <meshPhysicalMaterial color={baseColor} {...materialProps} />
          </mesh>
          {/* Foot */}
          <mesh position={[0, -1.1, 0.1]}>
            <boxGeometry args={[0.2, 0.1, 0.3]} />
            <meshPhysicalMaterial color="#333333" {...materialProps} />
          </mesh>
        </group>

        {/* Right Leg */}
        <group position={[0.2, -0.5, 0]}>
          <mesh position={[0, -0.5, 0]}>
            <capsuleGeometry args={[0.15, 1.0, 8, 16]} />
            <meshPhysicalMaterial color={baseColor} {...materialProps} />
          </mesh>
          {/* Foot */}
          <mesh position={[0, -1.1, 0.1]}>
            <boxGeometry args={[0.2, 0.1, 0.3]} />
            <meshPhysicalMaterial color="#333333" {...materialProps} />
          </mesh>
        </group>
      </group>

      {/* Cape (for superhero) */}
      {characterModel === 'superhero' && (
        <mesh position={[0, 0.2, -0.3]} rotation={[0.1, 0, 0]}>
          <planeGeometry args={[0.8, 1.2]} />
          <meshPhysicalMaterial 
            color="#dc2626" 
            side={THREE.DoubleSide}
            {...materialProps}
            transmission={0.1}
          />
        </mesh>
      )}

      {/* Chest Emblem */}
      {characterModel === 'superhero' && (
        <mesh position={[0, 0.7, 0.41]}>
          <cylinderGeometry args={[0.15, 0.15, 0.02, 8]} />
          <meshPhysicalMaterial 
            color="#ffd700" 
            metalness={0.8}
            roughness={0.1}
            emissive="#ffd700"
            emissiveIntensity={0.2}
          />
        </mesh>
      )}
    </group>
  )
}

export default function ModelViewer({ 
  characterModel = 'superhero',
  headModel = null,
  pose = 'heroic',
  material = 'pla',
  color = '#1e40af',
  className = ''
}: ModelViewerProps) {
  return (
    <div className={`w-full h-96 rounded-lg overflow-hidden bg-gradient-to-b from-blue-50 to-purple-50 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        gl={{ 
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2
        }}
      >
        {/* Enhanced Lighting Setup */}
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[5, 5, 5]} 
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight 
          position={[-5, 5, -5]} 
          intensity={0.8}
          color="#74a9ff"
        />
        
        {/* Environment for realistic reflections */}
        <Environment preset="studio" />
        
        {/* Camera Controls */}
        <OrbitControls 
          enablePan={false}
          minDistance={2}
          maxDistance={8}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 1.8}
          autoRotate
          autoRotateSpeed={0.5}
        />
        
        {/* 3D Model */}
        <Suspense fallback={<LoadingPlaceholder />}>
          <CharacterModel 
            characterModel={characterModel}
            headModel={headModel}
            pose={pose}
            material={material}
            color={color}
          />
        </Suspense>
        
        {/* Ground Shadows */}
        <ContactShadows 
          position={[0, -2.1, 0]} 
          opacity={0.6} 
          scale={3} 
          blur={2} 
          far={2.1} 
        />
      </Canvas>
    </div>
  )
} 