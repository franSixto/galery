import React, { useRef } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { trackGalleryEvent } from './GoogleAnalytics';

export default function SponsorshipBillboard({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }) {
  const logoRef = useRef();

  // Cargar logo de Vidal
  const logoTexture = useLoader(THREE.TextureLoader, '/white-logo-vidal.png');

  // Handler para click en el logo
  const handleClick = () => {
    if (trackGalleryEvent) {
      trackGalleryEvent.sponsorshipInterest();
    }
  };

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    // Pulsación muy sutil del logo
    if (logoRef.current) {
      logoRef.current.scale.setScalar(1 + Math.sin(t * 1.0) * 0.03);
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Luz dedicada para iluminar el logo */}
      <pointLight 
        position={[0, 0, 1]} 
        intensity={2} 
        color="white" 
        distance={8} 
      />
      
      <Billboard
        follow={true}
        lockX={false}
        lockY={false}
        lockZ={false}
      >
        <group ref={logoRef}>
          {/* Logo de Vidal que siempre mira a la cámara */}
          <mesh 
            position={[0, 0, 0]}
            onClick={handleClick}
            onPointerOver={(e) => (document.body.style.cursor = 'pointer')}
            onPointerOut={(e) => (document.body.style.cursor = 'auto')}
          >
            <planeGeometry args={[4, 2]} />
            <meshStandardMaterial 
              map={logoTexture}
              transparent={true}
              alphaTest={.1}
              side={THREE.DoubleSide}
              emissive="#ffffff"
              emissiveIntensity={0.75}
            />
          </mesh>
          
          {/* URL del sitio web */}
          <Text
            position={[-.7, -.5, 0]}
            fontSize={0.2}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            font="/PixelifySans-Regular.ttf"
            onClick={handleClick}
            onPointerOver={(e) => (document.body.style.cursor = 'pointer')}
            onPointerOut={(e) => (document.body.style.cursor = 'auto')}
          >
            vidalherrerav.com
          </Text>
        </group>
      </Billboard>
    </group>
  );
}
