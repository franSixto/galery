import React, { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

export default function SponsorshipBillboard({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }) {
  const groupRef = useRef();
  const iconsRef = useRef();
  const logoRef = useRef();

  // Cargar imagen de ejemplo para el logo
  const logoTexture = useLoader(THREE.TextureLoader, '/1.webp');

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    // Flotación muy sutil del cartel completo
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.4) * 0.05;
    }

    // Rotación lenta de los iconos decorativos
    if (iconsRef.current) {
      iconsRef.current.rotation.z = t * 0.2;
    }

    // Pulsación sutil del logo
    if (logoRef.current) {
      logoRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.05);
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Marco exterior blanco con bordes redondeados - MÁS GRANDE */}
      <mesh>
        <boxGeometry args={[10, 5, 0.15]} />
        <meshStandardMaterial 
          color="#ffffff"
          metalness={0.2}
          roughness={0.2}
        />
      </mesh>

      {/* Fondo interior negro - MÁS GRANDE */}
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[9.2, 4.2, 0.08]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.05}
          roughness={0.9}
        />
      </mesh>

      {/* Líneas decorativas en las esquinas - AJUSTADAS */}
      {[
        [-4.2, 1.8, 0.1], [4.2, 1.8, 0.1],
        [-4.2, -1.8, 0.1], [4.2, -1.8, 0.1]
      ].map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.5, 0.08, 0.02]} />
          <meshStandardMaterial color="#4a9eff" emissive="#4a9eff" emissiveIntensity={0.3} />
        </mesh>
      ))}

      {/* Iconos decorativos giratorios - AJUSTADOS */}
      <group ref={iconsRef}>
        {[
          [-4.0, 1.6, 0.11], [4.0, 1.6, 0.11],
          [-4.0, -1.6, 0.11], [4.0, -1.6, 0.11]
        ].map((pos, i) => (
          <mesh key={i} position={pos}>
            <boxGeometry args={[0.15, 0.15, 0.03]} />
            <meshStandardMaterial 
              color="#ffd700" 
              emissive="#ffd700" 
              emissiveIntensity={0.4}
            />
          </mesh>
        ))}
      </group>

      {/* Título principal bilingüe - MÁS GRANDE */}
      <Text
        position={[0, 1.8, 0.1]}
        fontSize={0.4}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/PixelifySans-Bold.ttf"
        outlineColor="#4a9eff"
        outlineWidth={0.02}
      >
        🎨 SPONSORSHIP • PATROCINIO 🎨
      </Text>

      {/* Línea decorativa superior - MÁS GRANDE */}
      <mesh position={[0, 1.3, 0.11]}>
        <boxGeometry args={[6, 0.04, 0.02]} />
        <meshStandardMaterial 
          color="#4a9eff" 
          emissive="#4a9eff" 
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* LOGO DE EJEMPLO - ÁREA CENTRAL */}
      <group ref={logoRef}>
        {/* Fondo del logo */}
        <mesh position={[0, 0.4, 0.12]}>
          <boxGeometry args={[3, 1.2, 0.02]} />
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.2}
          />
        </mesh>
        
        {/* Logo de ejemplo */}
        <mesh position={[0, 0.4, 0.13]}>
          <boxGeometry args={[2.6, 0.8, 0.01]} />
          <meshStandardMaterial 
            map={logoTexture}
            transparent={true}
            opacity={0.9}
          />
        </mesh>

        {/* Texto "EXAMPLE LOGO" */}
        <Text
          position={[0, -0.1, 0.13]}
          fontSize={0.15}
          color="#666666"
          anchorX="center"
          anchorY="middle"
          font="/PixelifySans-Regular.ttf"
        >
          EXAMPLE LOGO
        </Text>
      </group>

      {/* Texto de versatilidad bilingüe - AJUSTADO */}
      <Text
        position={[0, -0.6, 0.1]}
        fontSize={0.24}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
        font="/PixelifySans-Regular.ttf"
      >
        Your Brand Here • Tu Marca Aquí
      </Text>

      {/* Texto de opciones bilingüe - AJUSTADO */}
      <Text
        position={[0, -0.95, 0.1]}
        fontSize={0.18}
        color="#cccccc"
        anchorX="center"
        anchorY="middle"
        font="/PixelifySans-Regular.ttf"
      >
        Logos • Videos • Animations • Animaciones
      </Text>

      {/* Texto de formato bilingüe - AJUSTADO */}
      <Text
        position={[0, -1.25, 0.1]}
        fontSize={0.16}
        color="#4a9eff"
        anchorX="center"
        anchorY="middle"
        font="/PixelifySans-Regular.ttf"
      >
        Any Format • Cualquier Formato
      </Text>

      {/* Call to action bilingüe - AJUSTADO */}
      <Text
        position={[0, -1.65, 0.1]}
        fontSize={0.15}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
        font="/PixelifySans-Bold.ttf"
      >
        ✨ Premium Space Available • Espacio Premium ✨
      </Text>

      {/* Puntos decorativos en los laterales - AJUSTADOS */}
      {Array.from({ length: 8 }, (_, i) => {
        const y = 1.2 - (i * 0.34);
        return [
          <mesh key={`left-${i}`} position={[-4.4, y, 0.11]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial 
              color="#4a9eff" 
              emissive="#4a9eff" 
              emissiveIntensity={0.6}
            />
          </mesh>,
          <mesh key={`right-${i}`} position={[4.4, y, 0.11]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial 
              color="#ffd700" 
              emissive="#ffd700" 
              emissiveIntensity={0.6}
            />
          </mesh>
        ];
      }).flat()}

    </group>
  );
}
